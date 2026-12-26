(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bl="170",Bf=0,ec=1,qf=2,sh=1,rh=2,Ri=3,so=0,Pn=1,$e=2,gi=0,fs=1,Ui=2,nc=3,ic=4,ah=5,bo=100,Hf=101,Gf=102,Wf=103,Xf=104,Yf=200,lh=201,Zf=202,$f=203,S0=204,Qr=205,jf=206,Kf=207,Jf=208,Qf=209,td=210,ed=211,nd=212,id=213,od=214,b0=0,A0=1,E0=2,gs=3,T0=4,C0=5,R0=6,P0=7,ch=0,sd=1,rd=2,zi=0,ad=1,ld=2,cd=3,ud=4,hd=5,fd=6,dd=7,oc="attached",pd="detached",uh=300,xs=301,vs=302,L0=303,I0=304,aa=306,Js=1e3,ti=1001,D0=1002,Bn=1003,md=1004,cr=1005,Rn=1006,Aa=1007,Ii=1008,xi=1009,hh=1010,fh=1011,Qs=1012,Al=1013,Oi=1014,kn=1015,Vi=1016,El=1017,Tl=1018,_s=1020,dh=35902,ph=1021,mh=1022,Sn=1023,gh=1024,xh=1025,ds=1026,Ms=1027,Cl=1028,la=1029,vh=1030,Rl=1031,Pl=1033,Gr=33776,Wr=33777,Xr=33778,Yr=33779,U0=35840,z0=35841,N0=35842,F0=35843,O0=36196,V0=37492,k0=37496,B0=37808,q0=37809,H0=37810,G0=37811,W0=37812,X0=37813,Y0=37814,Z0=37815,$0=37816,j0=37817,K0=37818,J0=37819,Q0=37820,tl=37821,Zr=36492,el=36494,nl=36495,_h=36283,il=36284,ol=36285,sl=36286,gd=3200,xd=3201,Mh=0,vd=1,Pi="",nn="srgb",bs="srgb-linear",ca="linear",Ue="srgb",Oo=7680,sc=519,_d=512,Md=513,yd=514,yh=515,wd=516,Sd=517,bd=518,Ad=519,rc=35044,ac="300 es",Di=2e3,ta=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const Ws=Math.PI/180,ys=180/Math.PI;function ro(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Ll(i,t){return(i%t+t)%t}function Ed(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function Td(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Cd(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Rd(i,t=1){return t-Math.abs(Ll(i,t*2)-t)}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dd(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(lc=i);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(i){return i*Ws}function Fd(i){return i*ys}function Od(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),m=r((n-t)/2);switch(o){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:Ws,RAD2DEG:ys,generateUUID:ro,clamp:sn,euclideanModulo:Ll,mapLinear:Ed,inverseLerp:Td,lerp:Xs,damp:Cd,pingpong:Rd,smoothstep:Pd,smootherstep:Ld,randInt:Id,randFloat:Dd,randFloatSpread:Ud,seededRandom:zd,degToRad:Nd,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:Vd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Bd,normalize:An,denormalize:is};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,n,o,s,r,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c)}set(t,e,n,o,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=o[0],p=o[3],g=o[6],y=o[1],w=o[4],M=o[7],L=o[2],R=o[5],P=o[8];return s[0]=r*x+a*y+l*L,s[3]=r*p+a*w+l*R,s[6]=r*g+a*M+l*P,s[1]=c*x+h*y+u*L,s[4]=c*p+h*w+u*R,s[7]=c*g+h*M+u*P,s[2]=f*x+d*y+m*L,s[5]=f*p+d*w+m*R,s[8]=f*g+d*M+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+o*s*c-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*s,d=c*s-r*l,m=e*u+n*f+o*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(o*c-h*n)*x,t[2]=(a*n-o*r)*x,t[3]=f*x,t[4]=(h*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new ve;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){const i=tr("canvas");return i.style.display="block",i}const cc={};function qs(i){i in cc||(cc[i]=!0,console.warn(i))}function Hd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Gd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],hc=[.2126,.7152,.0722],fc=[.3127,.329],dc=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[bs]:{primaries:uc,whitePoint:fc,transfer:ca,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:hc,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:uc,whitePoint:fc,transfer:Ue,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:hc,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let Vo;class Xd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vo===void 0&&(Vo=tr("canvas")),Vo.width=t.width,Vo.height=t.height;const n=Vo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yd=0;class Sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Ta(o[r].image)):s.push(Ta(o[r]))}else s=Ta(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class xn extends As{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=ti,o=ti,s=Rn,r=Ii,a=Sn,l=xi,c=xn.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ro(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case D0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case D0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=uh;xn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,o=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(d+1)/2,L=(g+1)/2,R=(h+f)/4,P=(u+x)/4,T=(m+p)/4;return w>M&&w>L?w<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(w),o=R/n,s=P/n):M>L?M<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(M),n=R/o,s=T/o):L<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(L),n=P/s,o=T/s),this.set(n,o,s,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new xn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends $d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bh extends xn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends xn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],c=n[o+1],h=n[o+2],u=n[o+3];const f=s[r+0],d=s[r+1],m=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let p=1-a;const g=l*f+c*d+h*m+u*x,y=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){const L=Math.sqrt(w),R=Math.atan2(L,g*y);p=Math.sin(p*R)/L,a=Math.sin(a*R)/L}const M=a*y;if(l=l*p+f*M,c=c*p+d*M,h=h*p+m*M,u=u*p+x*M,p===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],h=n[o+3],u=s[r],f=s[r+1],d=s[r+2],m=s[r+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(o/2),u=a(s/2),f=l(n/2),d=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-o)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-o)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+o*c-s*l,this._y=o*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-o*a,this._w=r*h-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=o*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*n),h=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=o+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new W,mc=new Wn;class ei{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(s,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),hr.subVectors(this.max,Ps),ko.subVectors(t.a,Ps),Bo.subVectors(t.b,Ps),qo.subVectors(t.c,Ps),Yi.subVectors(Bo,ko),Zi.subVectors(qo,Bo),uo.subVectors(ko,qo);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-uo.z,uo.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,uo.z,0,-uo.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-uo.y,uo.x,0];return!Ra(e,ko,Bo,qo,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,ko,Bo,qo,hr))?!1:(fr.crossVectors(Yi,Zi),e=[fr.x,fr.y,fr.z],Ra(e,ko,Bo,qo,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,ur=new ei,ko=new W,Bo=new W,qo=new W,Yi=new W,Zi=new W,uo=new W,Ps=new W,hr=new W,fr=new W,ho=new W;function Ra(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ho.fromArray(i,s);const a=o.x*Math.abs(ho.x)+o.y*Math.abs(ho.y)+o.z*Math.abs(ho.z),l=t.dot(ho),c=e.dot(ho),h=n.dot(ho);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kd=new ei,Ls=new W,Pa=new W;class qn{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Ls,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Pa)),this.expandByPoint(Ls.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new W,La=new W,dr=new W,$i=new W,Ia=new W,pr=new W,Da=new W;class Il{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){La.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(La);const s=t.distanceTo(e)*.5,r=-this.direction.dot(dr),a=$i.dot(this.direction),l=-$i.dot(dr),c=$i.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*l-a,f=r*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(La).addScaledVector(dr,f),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),o=wi.dot(wi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,o=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,o=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,o,s){Ia.subVectors(e,t),pr.subVectors(n,t),Da.crossVectors(Ia,pr);let r=this.direction.dot(Da),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$i.subVectors(this.origin,t);const l=a*this.direction.dot(pr.crossVectors($i,pr));if(l<0)return null;const c=a*this.direction.dot(Ia.cross($i));if(c<0||l+c>r)return null;const h=-a*$i.dot(Da);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,o,s,r,a,l,c,h,u,f,d,m,x,p){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c,h,u,f,d,m,x,p)}set(t,e,n,o,s,r,a,l,c,h,u,f,d,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=o,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Ho.setFromMatrixColumn(t,0).length(),s=1/Ho.setFromMatrixColumn(t,1).length(),r=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=r*h,d=r*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-r*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=r*h,e[9]=x-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*l,d=r*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Qd)}lookAt(t,e,n){const o=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ji.crossVectors(n,On),ji.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ji.crossVectors(n,On)),ji.normalize(),mr.crossVectors(On,ji),o[0]=ji.x,o[4]=mr.x,o[8]=On.x,o[1]=ji.y,o[5]=mr.y,o[9]=On.y,o[2]=ji.z,o[6]=mr.z,o[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],w=n[7],M=n[11],L=n[15],R=o[0],P=o[4],T=o[8],A=o[12],S=o[1],D=o[5],Y=o[9],z=o[13],Z=o[2],et=o[6],H=o[10],gt=o[14],V=o[3],ot=o[7],at=o[11],I=o[15];return s[0]=r*R+a*S+l*Z+c*V,s[4]=r*P+a*D+l*et+c*ot,s[8]=r*T+a*Y+l*H+c*at,s[12]=r*A+a*z+l*gt+c*I,s[1]=h*R+u*S+f*Z+d*V,s[5]=h*P+u*D+f*et+d*ot,s[9]=h*T+u*Y+f*H+d*at,s[13]=h*A+u*z+f*gt+d*I,s[2]=m*R+x*S+p*Z+g*V,s[6]=m*P+x*D+p*et+g*ot,s[10]=m*T+x*Y+p*H+g*at,s[14]=m*A+x*z+p*gt+g*I,s[3]=y*R+w*S+M*Z+L*V,s[7]=y*P+w*D+M*et+L*ot,s[11]=y*T+w*Y+M*H+L*at,s[15]=y*A+w*z+M*gt+L*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+s*l*u-o*c*u-s*a*f+n*c*f+o*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*r*f-o*r*d+o*c*h-s*l*h)+p*(+e*c*u-e*a*d-s*r*u+n*r*d+s*a*h-n*c*h)+g*(-o*a*h-e*l*u+e*a*f+o*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=u*p*c-x*f*c+x*l*d-a*p*d-u*l*g+a*f*g,w=m*f*c-h*p*c-m*l*d+r*p*d+h*l*g-r*f*g,M=h*x*c-m*u*c+m*a*d-r*x*d-h*a*g+r*u*g,L=m*u*l-h*x*l-m*a*f+r*x*f+h*a*p-r*u*p,R=e*y+n*w+o*M+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=y*P,t[1]=(x*f*s-u*p*s-x*o*d+n*p*d+u*o*g-n*f*g)*P,t[2]=(a*p*s-x*l*s+x*o*c-n*p*c-a*o*g+n*l*g)*P,t[3]=(u*l*s-a*f*s-u*o*c+n*f*c+a*o*d-n*l*d)*P,t[4]=w*P,t[5]=(h*p*s-m*f*s+m*o*d-e*p*d-h*o*g+e*f*g)*P,t[6]=(m*l*s-r*p*s-m*o*c+e*p*c+r*o*g-e*l*g)*P,t[7]=(r*f*s-h*l*s+h*o*c-e*f*c-r*o*d+e*l*d)*P,t[8]=M*P,t[9]=(m*u*s-h*x*s-m*n*d+e*x*d+h*n*g-e*u*g)*P,t[10]=(r*x*s-m*a*s+m*n*c-e*x*c-r*n*g+e*a*g)*P,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*d-e*a*d)*P,t[12]=L*P,t[13]=(h*x*o-m*u*o+m*n*f-e*x*f-h*n*p+e*u*p)*P,t[14]=(m*a*o-r*x*o-m*n*l+e*x*l+r*n*p-e*a*p)*P,t[15]=(r*u*o-h*a*o+h*n*l-e*u*l-r*n*f+e*a*f)*P,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+n,h*l-o*r,0,c*l-o*a,h*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,f=s*c,d=s*h,m=s*u,x=r*h,p=r*u,g=a*u,y=l*c,w=l*h,M=l*u,L=n.x,R=n.y,P=n.z;return o[0]=(1-(x+g))*L,o[1]=(d+M)*L,o[2]=(m-w)*L,o[3]=0,o[4]=(d-M)*R,o[5]=(1-(f+g))*R,o[6]=(p+y)*R,o[7]=0,o[8]=(m+w)*P,o[9]=(p-y)*P,o[10]=(1-(f+x))*P,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Ho.set(o[0],o[1],o[2]).length();const r=Ho.set(o[4],o[5],o[6]).length(),a=Ho.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],si.copy(this);const c=1/s,h=1/r,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Di){const l=this.elements,c=2*s/(e-t),h=2*s/(n-o),u=(e+t)/(e-t),f=(n+o)/(n-o);let d,m;if(a===Di)d=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===ta)d=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Di){const l=this.elements,c=1/(e-t),h=1/(n-o),u=1/(r-s),f=(e+t)*c,d=(n+o)*h;let m,x;if(a===Di)m=(r+s)*u,x=-2*u;else if(a===ta)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ho=new W,si=new ee,Jd=new W(0,0,0),Qd=new W(1,1,1),ji=new W,mr=new W,On=new W,gc=new ee,xc=new Wn;class an{constructor(t=0,e=0,n=0,o=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],u=o[2],f=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const vc=new W,Go=new Wn,Si=new ee,gr=new W,Is=new W,ep=new W,np=new Wn,_c=new W(1,0,0),Mc=new W(0,1,0),yc=new W(0,0,1),wc={type:"added"},ip={type:"removed"},Wo={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Ne extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new W,e=new an,n=new Wn,o=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ee},normalMatrix:{value:new ve}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Is,gr,this.up):Si.lookAt(gr,Is,this.up),this.quaternion.setFromRotationMatrix(Si),o&&(Si.extractRotation(o.matrixWorld),Go.setFromRotationMatrix(Si),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=o,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ne.DEFAULT_UP=new W(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new W,bi=new W,za=new W,Ai=new W,Xo=new W,Yo=new W,Sc=new W,Na=new W,Fa=new W,Oa=new W,Va=new Te,ka=new Te,Ba=new Te;class ci{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ri.subVectors(t,e),o.cross(ri);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ri.subVectors(o,e),bi.subVectors(n,e),za.subVectors(t,e);const r=ri.dot(ri),a=ri.dot(bi),l=ri.dot(za),c=bi.dot(bi),h=bi.dot(za),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(r*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return Va.setScalar(0),ka.setScalar(0),Ba.setScalar(0),Va.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Va,s.x),r.addScaledVector(ka,s.y),r.addScaledVector(Ba,s.z),r}static isFrontFacing(t,e,n,o){return ri.subVectors(n,e),bi.subVectors(t,e),ri.cross(bi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ri.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return ci.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Xo.subVectors(o,n),Yo.subVectors(s,n),Na.subVectors(t,n);const l=Xo.dot(Na),c=Yo.dot(Na);if(l<=0&&c<=0)return e.copy(n);Fa.subVectors(t,o);const h=Xo.dot(Fa),u=Yo.dot(Fa);if(h>=0&&u<=h)return e.copy(o);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Xo,r);Oa.subVectors(t,s);const d=Xo.dot(Oa),m=Yo.dot(Oa);if(m>=0&&d<=m)return e.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Yo,a);const p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Sc.subVectors(s,o),a=(u-h)/(u-h+(d-m)),e.copy(o).addScaledVector(Sc,a);const g=1/(p+x+f);return r=x*g,a=f*g,e.copy(n).addScaledVector(Xo,r).addScaledVector(Yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},xr={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Ae.workingColorSpace){if(t=Ll(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=qa(r,s,t+1/3),this.g=qa(r,s,t),this.b=qa(r,s,t-1/3)}return Ae.toWorkingColorSpace(this,o),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ae.fromWorkingColorSpace(yn.copy(this),t),Math.round(sn(yn.r*255,0,255))*65536+Math.round(sn(yn.g*255,0,255))*256+Math.round(sn(yn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(yn.copy(this),e);const n=yn.r,o=yn.g,s=yn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=nn){Ae.fromWorkingColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,o=yn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(xr);const n=Xs(Ki.h,xr.h,e),o=Xs(Ki.s,xr.s,e),s=Xs(Ki.l,xr.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Kt;Kt.NAMES=Eh;let op=0;class Es extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ro(),this.name="",this.blending=fs,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S0,this.blendDst=Qr,this.blendEquation=bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==so&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==S0&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==bo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Po extends Es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Li=sp();function sp(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,o[l]=24,o[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,o[l]=-c-1,o[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,o[l]=13,o[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,o[l]=24,o[l|256]=24):(n[l]=31744,n[l|256]=64512,o[l]=13,o[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function rp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=sn(i,-65504,65504),Li.floatView[0]=i;const t=Li.uint32View[0],e=t>>23&511;return Li.baseTable[e]+((t&8388607)>>Li.shiftTable[e])}function ap(i){const t=i>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[t]+(i&1023)]+Li.exponentTable[t],Li.floatView[0]}const lp={toHalfFloat:rp,fromHalfFloat:ap},Je=new W,vr=new Ot;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),o=An(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),o=An(o,this.array),s=An(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Th extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ch extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cp=0;const $n=new ee,Ha=new Ne,Zo=new W,Vn=new ei,Ds=new ei,dn=new W;class Ee extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Ch:Th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ve().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,o=e.count;n<o;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Vn.min,Ds.min),Vn.expandByPoint(dn),dn.addVectors(Vn.max,Ds.max),Vn.expandByPoint(dn)):(Vn.expandByPoint(Ds.min),Vn.expandByPoint(Ds.max))}Vn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)dn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(dn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(t,c),dn.add(Zo)),o=Math.max(o,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new W,l[T]=new W;const c=new W,h=new W,u=new W,f=new Ot,d=new Ot,m=new Ot,x=new W,p=new W;function g(T,A,S){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[T].add(x),a[A].add(x),a[S].add(x),l[T].add(p),l[A].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,A=y.length;T<A;++T){const S=y[T],D=S.start,Y=S.count;for(let z=D,Z=D+Y;z<Z;z+=3)g(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const w=new W,M=new W,L=new W,R=new W;function P(T){L.fromBufferAttribute(o,T),R.copy(L);const A=a[T];w.copy(A),w.sub(L.multiplyScalar(L.dot(A))).normalize(),M.crossVectors(R,A);const D=M.dot(l[T])<0?-1:1;r.setXYZW(T,w.x,w.y,w.z,D)}for(let T=0,A=y.length;T<A;++T){const S=y[T],D=S.start,Y=S.count;for(let z=D,Z=D+Y;z<Z;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new W,s=new W,r=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(o[l]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const c in o){const h=o[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new ee,fo=new Il,_r=new qn,Ac=new W,Mr=new W,yr=new W,wr=new W,Ga=new W,Sr=new W,Ec=new W,br=new W;class Ie extends Ne{constructor(t=new Ee,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Ga.fromBufferAttribute(u,t),r?Sr.addScaledVector(Ga,h):Sr.addScaledVector(Ga.sub(e),h))}e.add(Sr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),fo.copy(t.ray).recast(t.near),!(_r.containsPoint(fo.origin)===!1&&(fo.intersectSphere(_r,Ac)===null||fo.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(bc.copy(s).invert(),fo.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&fo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fo)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=r[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,L=w;M<L;M+=3){const R=a.getX(M),P=a.getX(M+1),T=a.getX(M+2);o=Ar(this,g,t,n,c,h,u,R,P,T),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const y=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);o=Ar(this,r,t,n,c,h,u,y,w,M),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=r[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,L=w;M<L;M+=3){const R=M,P=M+1,T=M+2;o=Ar(this,g,t,n,c,h,u,R,P,T),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const y=p,w=p+1,M=p+2;o=Ar(this,r,t,n,c,h,u,y,w,M),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function up(i,t,e,n,o,s,r,a){let l;if(t.side===Pn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===so,a),l===null)return null;br.copy(a),br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function Ar(i,t,e,n,o,s,r,a,l,c){i.getVertexPosition(a,Mr),i.getVertexPosition(l,yr),i.getVertexPosition(c,wr);const h=up(i,t,e,n,Mr,yr,wr,Ec);if(h){const u=new W;ci.getBarycoord(Ec,Mr,yr,wr,u),o&&(h.uv=ci.getInterpolatedAttribute(o,a,l,c,u,new Ot)),s&&(h.uv1=ci.getInterpolatedAttribute(s,a,l,c,u,new Ot)),r&&(h.normal=ci.getInterpolatedAttribute(r,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new W,materialIndex:0};ci.getNormal(Mr,yr,wr,f.normal),h.face=f,h.barycoord=u}return h}class Ye extends Ee{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,o,r,2),m("x","z","y",1,-1,t,n,-e,o,r,3),m("x","y","z",1,-1,t,e,n,o,s,4),m("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(x,p,g,y,w,M,L,R,P,T,A){const S=M/P,D=L/T,Y=M/2,z=L/2,Z=R/2,et=P+1,H=T+1;let gt=0,V=0;const ot=new W;for(let at=0;at<H;at++){const I=at*D-z;for(let $=0;$<et;$++){const vt=$*S-Y;ot[x]=vt*y,ot[p]=I*w,ot[g]=Z,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[p]=0,ot[g]=R>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push($/P),u.push(1-at/T),gt+=1}}for(let at=0;at<T;at++)for(let I=0;I<P;I++){const $=f+I+et*at,vt=f+I+et*(at+1),_=f+(I+1)+et*(at+1),U=f+(I+1)+et*at;l.push($,vt,U),l.push(vt,_,U),V+=6}a.addGroup(d,V,A),d+=V,f+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function En(i){const t={};for(let e=0;e<i.length;e++){const n=ws(i[e]);for(const o in n)t[o]=n[o]}return t}function hp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const fp={clone:ws,merge:En};var dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new W,Tc=new Ot,Cc=new Ot;class Dn extends Ph{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Cc),e.subVectors(Cc,Tc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $o=-90,jo=1;class mp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Dn($o,jo,t,e);o.layers=this.layers,this.add(o);const s=new Dn($o,jo,t,e);s.layers=this.layers,this.add(s);const r=new Dn($o,jo,t,e);r.layers=this.layers,this.add(r);const a=new Dn($o,jo,t,e);a.layers=this.layers,this.add(a);const l=new Dn($o,jo,t,e);l.layers=this.layers,this.add(l);const c=new Dn($o,jo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lh extends xn{constructor(t,e,n,o,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,o,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gp extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new Lh(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ye(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:gi});s.uniforms.tEquirect.value=e;const r=new Ie(o,s),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Rn),new mp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}const Wa=new W,xp=new W,vp=new ve;class wo{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Wa.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wa),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vp.getNormalMatrix(t),o=this.coplanarPoint(Wa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const po=new qn,Er=new W;class ua{constructor(t=new wo,e=new wo,n=new wo,o=new wo,s=new wo,r=new wo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],h=o[5],u=o[6],f=o[7],d=o[8],m=o[9],x=o[10],p=o[11],g=o[12],y=o[13],w=o[14],M=o[15];if(n[0].setComponents(l-s,f-c,p-d,M-g).normalize(),n[1].setComponents(l+s,f+c,p+d,M+g).normalize(),n[2].setComponents(l+r,f+h,p+m,M+y).normalize(),n[3].setComponents(l-r,f-h,p-m,M-y).normalize(),n[4].setComponents(l-a,f-u,p-x,M-w).normalize(),e===Di)n[5].setComponents(l+a,f+u,p+x,M+w).normalize();else if(e===ta)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(t){return po.center.set(0,0,0),po.radius=.7071067811865476,po.applyMatrix4(t.matrixWorld),this.intersectsSphere(po)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(Er.x=o.normal.x>0?t.max.x:t.min.x,Er.y=o.normal.y>0?t.max.y:t.min.y,Er.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ih(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function _p(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}class bn extends Ee{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const y=g*f-r;for(let w=0;w<c;w++){const M=w*u-s;m.push(M,-y,0),x.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const w=y+c*g,M=y+c*(g+1),L=y+1+c*(g+1),R=y+1+c*g;d.push(w,M,R),d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,z1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,j1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Mp,alphahash_pars_fragment:yp,alphamap_fragment:wp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:Ap,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Ip,iridescence_fragment:Dp,bumpmap_pars_fragment:Up,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Vp,color_pars_fragment:kp,color_pars_vertex:Bp,color_vertex:qp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Yp,emissivemap_fragment:Zp,emissivemap_pars_fragment:$p,colorspace_fragment:jp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:om,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:um,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:vm,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:ym,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Am,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Im,morphcolor_vertex:Dm,morphnormal_vertex:Um,morphtarget_pars_vertex:zm,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Vm,normal_pars_vertex:km,normal_vertex:Bm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:$m,project_vertex:jm,dithering_fragment:Km,dithering_pars_fragment:Jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:o1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:a1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:u1,tonemapping_fragment:h1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:v1,background_vert:_1,background_frag:M1,backgroundCube_vert:y1,backgroundCube_frag:w1,cube_vert:S1,cube_frag:b1,depth_vert:A1,depth_frag:E1,distanceRGBA_vert:T1,distanceRGBA_frag:C1,equirect_vert:R1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:I1,meshbasic_vert:D1,meshbasic_frag:U1,meshlambert_vert:z1,meshlambert_frag:N1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:V1,meshnormal_frag:k1,meshphong_vert:B1,meshphong_frag:q1,meshphysical_vert:H1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:Y1,points_frag:Z1,shadow_vert:$1,shadow_frag:j1,sprite_vert:K1,sprite_frag:J1},Yt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},pi={basic:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:En([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:En([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:En([Yt.points,Yt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:En([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:En([Yt.common,Yt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:En([Yt.sprite,Yt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:En([Yt.common,Yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:En([Yt.lights,Yt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};pi.physical={uniforms:En([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Tr={r:0,b:0,g:0},mo=new an,Q1=new ee;function tg(i,t,e,n,o,s,r){const a=new Kt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function x(y){let w=!1;const M=m(y);M===null?g(a,l):M&&M.isColor&&(g(M,1),w=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,w){const M=m(w);M&&(M.isCubeTexture||M.mapping===aa)?(h===void 0&&(h=new Ie(new Ye(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ws(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),mo.copy(w.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(mo)),h.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Ue,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ie(new bn(2,2),new vn({name:"BackgroundMaterial",uniforms:ws(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,w){y.getRGB(Tr,Rh(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),l=w,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:x,addToRenderList:p}}function eg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(S,D,Y,z,Z){let et=!1;const H=u(z,Y,D);s!==H&&(s=H,c(s.object)),et=d(S,z,Y,Z),et&&m(S,z,Y,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||r)&&(r=!1,M(S,D,Y,z),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,Y){const z=Y.wireframe===!0;let Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let et=Z[D.id];et===void 0&&(et={},Z[D.id]=et);let H=et[z];return H===void 0&&(H=f(l()),et[z]=H),H}function f(S){const D=[],Y=[],z=[];for(let Z=0;Z<e;Z++)D[Z]=0,Y[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,D,Y,z){const Z=s.attributes,et=D.attributes;let H=0;const gt=Y.getAttributes();for(const V in gt)if(gt[V].location>=0){const at=Z[V];let I=et[V];if(I===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(I=S.instanceColor)),at===void 0||at.attribute!==I||I&&at.data!==I.data)return!0;H++}return s.attributesNum!==H||s.index!==z}function m(S,D,Y,z){const Z={},et=D.attributes;let H=0;const gt=Y.getAttributes();for(const V in gt)if(gt[V].location>=0){let at=et[V];at===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const I={};I.attribute=at,at&&at.data&&(I.data=at.data),Z[V]=I,H++}s.attributes=Z,s.attributesNum=H,s.index=z}function x(){const S=s.newAttributes;for(let D=0,Y=S.length;D<Y;D++)S[D]=0}function p(S){g(S,0)}function g(S,D){const Y=s.newAttributes,z=s.enabledAttributes,Z=s.attributeDivisors;Y[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),Z[S]!==D&&(i.vertexAttribDivisor(S,D),Z[S]=D)}function y(){const S=s.newAttributes,D=s.enabledAttributes;for(let Y=0,z=D.length;Y<z;Y++)D[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function w(S,D,Y,z,Z,et,H){H===!0?i.vertexAttribIPointer(S,D,Y,Z,et):i.vertexAttribPointer(S,D,Y,z,Z,et)}function M(S,D,Y,z){x();const Z=z.attributes,et=Y.getAttributes(),H=D.defaultAttributeValues;for(const gt in et){const V=et[gt];if(V.location>=0){let ot=Z[gt];if(ot===void 0&&(gt==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),gt==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){const at=ot.normalized,I=ot.itemSize,$=t.get(ot);if($===void 0)continue;const vt=$.buffer,_=$.type,U=$.bytesPerElement,X=_===i.INT||_===i.UNSIGNED_INT||ot.gpuType===Al;if(ot.isInterleavedBufferAttribute){const Q=ot.data,st=Q.stride,ut=ot.offset;if(Q.isInstancedInterleavedBuffer){for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let xt=0;xt<V.locationSize;xt++)w(V.location+xt,I/V.locationSize,_,at,st*U,(ut+I/V.locationSize*xt)*U,X)}else{if(ot.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q,ot.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Q=0;Q<V.locationSize;Q++)w(V.location+Q,I/V.locationSize,_,at,I*U,I/V.locationSize*Q*U,X)}}else if(H!==void 0){const at=H[gt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(V.location,at);break;case 3:i.vertexAttrib3fv(V.location,at);break;case 4:i.vertexAttrib4fv(V.location,at);break;default:i.vertexAttrib1fv(V.location,at)}}}}y()}function L(){T();for(const S in n){const D=n[S];for(const Y in D){const z=D[Y];for(const Z in z)h(z[Z].object),delete z[Z];delete D[Y]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const Y in D){const z=D[Y];for(const Z in z)h(z[Z].object),delete z[Z];delete D[Y]}delete n[S.id]}function P(S){for(const D in n){const Y=n[D];if(Y[S.id]===void 0)continue;const z=Y[S.id];for(const Z in z)h(z[Z].object),delete z[Z];delete Y[S.id]}}function T(){A(),r=!0,s!==o&&(s=o,c(s.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function ng(i,t,e){let n;function o(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ig(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(P){return!(P!==Sn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const T=P===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==xi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==kn&&!T)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:L,maxSamples:R}}function og(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new wo,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||o;return o=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!o||m===null||m.length===0||s&&!p)s?h(null):c();else{const y=s?0:n,w=y*4;let M=g.clippingState||null;l.value=M,M=h(m,f,w,d);for(let L=0;L!==w;++L)M[L]=e[L];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=d;w!==x;++w,M+=4)r.copy(u[w]).applyMatrix4(y,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function sg(i){let t=new WeakMap;function e(r,a){return a===L0?r.mapping=xs:a===I0&&(r.mapping=vs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===L0||a===I0)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new gp(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",o),e(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ha extends Ph{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,Rc=[.125,.215,.35,.446,.526,.582],Ao=20,Xa=new ha,Pc=new Kt;let Ya=null,Za=0,$a=0,ja=!1;const So=(1+Math.sqrt(5))/2,Ko=1/So,Lc=[new W(-So,Ko,0),new W(So,Ko,0),new W(-Ko,0,So),new W(Ko,0,So),new W(0,So,-Ko),new W(0,So,Ko),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100){Ya=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,Za,$a),this._renderer.xr.enabled=ja,t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Vi,format:Sn,colorSpace:bs,depthBuffer:!1},o=Dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(s)),this._blurMaterial=ag(s,t,e)}return o}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,n,o){const a=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Pc),h.toneMapping=zi,h.autoClear=!1;const d=new Po({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new Ie(new Ye,d);let x=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Pc),x=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const w=this._cubeSize;Cr(o,y*w,g>2?w:0,w,w),h.setRenderTarget(o),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===xs||t.mapping===vs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lc[(o-s-1)%Lc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ie(this._lodPlanes[o],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ao-1),x=s/m,p=isFinite(s)?1+Math.floor(h*x):Ao;p>Ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ao}`);const g=[];let y=0;for(let P=0;P<Ao;++P){const T=P/x,A=Math.exp(-T*T/2);g.push(A),P===0?y+=A:P<p&&(y+=2*A)}for(let P=0;P<g.length;P++)g[P]=g[P]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-n;const M=this._sizeLods[o],L=3*M*(o>w-os?o-w+os:0),R=4*(this._cubeSize-M);Cr(e,L,R,3*M,2*M),l.setRenderTarget(e),l.render(u,Xa)}}function rg(i){const t=[],e=[],n=[];let o=i;const s=i-os+1+Rc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-os?l=Rc[r-i+os-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,p=2,g=1,y=new Float32Array(x*m*d),w=new Float32Array(p*m*d),M=new Float32Array(g*m*d);for(let R=0;R<d;R++){const P=R%3*2/3-1,T=R>2?0:-1,A=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];y.set(A,x*m*R),w.set(f,p*m*R);const S=[R,R,R,R,R,R];M.set(S,g*m*R)}const L=new Ee;L.setAttribute("position",new ie(y,x)),L.setAttribute("uv",new ie(w,p)),L.setAttribute("faceIndex",new ie(M,g)),t.push(L),o>os&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dc(i,t,e){const n=new vi(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function ag(i,t,e){const n=new Float32Array(Ao),o=new W(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Ao,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Uc(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zc(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function lg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===L0||l===I0,h=l===xs||l===vs;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ic(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&o(d)?(e===null&&(e=new Ic(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function cg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function ug(i,t,e,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let w=0,M=y.length;w<M;w+=3){const L=y[w+0],R=y[w+1],P=y[w+2];f.push(L,R,R,P,P,L)}}else if(m!==void 0){const y=m.array;x=m.version;for(let w=0,M=y.length/3-1;w<M;w+=3){const L=w+0,R=w+1,P=w+2;f.push(L,R,R,P,P,L)}}else return;const p=new(wh(f)?Ch:Th)(f,1);p.version=x;const g=s.get(u);g&&t.remove(g),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*r,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,n,1)}function u(f,d,m,x){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/r,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let g=0;for(let y=0;y<m;y++)g+=d[y]*x[y];e.update(g,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function dg(i,t,e){const n=new WeakMap,o=new Te;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let A=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*L*4*u),P=new bh(R,M,L,u);P.type=kn,P.needsUpdate=!0;const T=w*4;for(let S=0;S<u;S++){const D=p[S],Y=g[S],z=y[S],Z=M*L*4*S;for(let et=0;et<D.count;et++){const H=et*T;d===!0&&(o.fromBufferAttribute(D,et),R[Z+H+0]=o.x,R[Z+H+1]=o.y,R[Z+H+2]=o.z,R[Z+H+3]=0),m===!0&&(o.fromBufferAttribute(Y,et),R[Z+H+4]=o.x,R[Z+H+5]=o.y,R[Z+H+6]=o.z,R[Z+H+7]=0),x===!0&&(o.fromBufferAttribute(z,et),R[Z+H+8]=o.x,R[Z+H+9]=o.y,R[Z+H+10]=o.z,R[Z+H+11]=z.itemSize===4?o.w:1)}}f={count:u,texture:P,size:new Ot(M,L)},n.set(a,f),a.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function pg(i,t,e,n){let o=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(o.get(u)!==c&&(t.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Ul extends xn{constructor(t,e,n,o,s,r,a,l,c,h=ds){if(h!==ds&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Oi),n===void 0&&h===Ms&&(n=_s),super(null,o,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Dh=new xn,Nc=new Ul(1,1),Uh=new bh,zh=new jd,Nh=new Lh,Fc=[],Oc=[],Vc=new Float32Array(16),kc=new Float32Array(9),Bc=new Float32Array(4);function Ts(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=Fc[o];if(s===void 0&&(s=new Float32Array(o),Fc[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),cn(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),cn(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),cn(e,n)}}function wg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Pg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Nc.compareFunction=yh,s=Nc):s=Dh,e.setTexture2D(t||s,o)}function Lg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||zh,o)}function Ig(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||Nh,o)}function Dg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Uh,o)}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return vg;case 35674:return _g;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Tg;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function zg(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){const e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Fg(i,t){const e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Og(i,t){const e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){const e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kg(i,t){const e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Wg(i,t){i.uniform4iv(this.addr,t)}function Xg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function Zg(i,t){i.uniform3uiv(this.addr,t)}function $g(i,t){i.uniform4uiv(this.addr,t)}function jg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||Dh,s[r])}function Kg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||zh,s[r])}function Jg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||Nh,s[r])}function Qg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Uh,s[r])}function tx(i){switch(i){case 5126:return zg;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return Vg;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return qg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return Yg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class nx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}}class ix{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){const n=i.name,o=n.length;for(Ka.lastIndex=0;;){const s=Ka.exec(n),r=Ka.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){qc(e,c===void 0?new ex(a,i,t):new nx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ix(a),qc(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);ox(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function Hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sx=37297;let rx=0;function ax(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Gc=new ve;function lx(i){Ae._getMatrix(Gc,Ae.workingColorSpace,i);const t=`mat3( ${Gc.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+ax(i.getShaderSource(t),r)}else return o}function cx(i,t){const e=lx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ux(i,t){let e;switch(t){case ad:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case ud:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new W;function hx(){Ae.getLuminanceCoefficients(Rr);const i=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function dx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Hs(i){return i!==""}function Xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(mx,xx)}const gx=new Map;function xx(i,t){let e=he[t];if(e===void 0){const n=gx.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(vx,_x)}function _x(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function $c(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function yx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function Sx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function bx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Mx(e),c=yx(e),h=wx(e),u=Sx(e),f=bx(e),d=fx(e),m=dx(s),x=o.createProgram();let p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hs).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hs).join(`
`),g.length>0&&(g+=`
`)):(p=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?he.tonemapping_pars_fragment:"",e.toneMapping!==zi?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),r=rl(r),r=Xc(r,e),r=Yc(r,e),a=rl(a),a=Xc(a,e),a=Yc(a,e),r=Zc(r),a=Zc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=y+p+r,M=y+g+a,L=Hc(o,o.VERTEX_SHADER,w),R=Hc(o,o.FRAGMENT_SHADER,M);o.attachShader(x,L),o.attachShader(x,R),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){const Y=o.getProgramInfoLog(x).trim(),z=o.getShaderInfoLog(L).trim(),Z=o.getShaderInfoLog(R).trim();let et=!0,H=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,L,R);else{const gt=Wc(o,L,"vertex"),V=Wc(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+gt+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||Z==="")&&(H=!1);H&&(D.diagnostics={runnable:et,programLog:Y,vertexShader:{log:z,prefix:p},fragmentShader:{log:Z,prefix:g}})}o.deleteShader(L),o.deleteShader(R),T=new $r(o,x),A=px(o,x)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(x,sx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=R,this}let Ex=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Cx(t),e.set(t,n)),n}}class Cx{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}}function Rx(i,t,e,n,o,s,r){const a=new Ah,l=new Tx,c=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function p(A,S,D,Y,z){const Z=Y.fog,et=z.geometry,H=A.isMeshStandardMaterial?Y.environment:null,gt=(A.isMeshStandardMaterial?e:t).get(A.envMap||H),V=gt&&gt.mapping===aa?gt.image.height:null,ot=m[A.type];A.precision!==null&&(d=o.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const at=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,I=at!==void 0?at.length:0;let $=0;et.morphAttributes.position!==void 0&&($=1),et.morphAttributes.normal!==void 0&&($=2),et.morphAttributes.color!==void 0&&($=3);let vt,_,U,X;if(ot){const re=pi[ot];vt=re.vertexShader,_=re.fragmentShader}else vt=A.vertexShader,_=A.fragmentShader,l.update(A),U=l.getVertexShaderID(A),X=l.getFragmentShaderID(A);const Q=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ut=z.isInstancedMesh===!0,xt=z.isBatchedMesh===!0,Mt=!!A.map,rt=!!A.matcap,ct=!!gt,B=!!A.aoMap,It=!!A.lightMap,Et=!!A.bumpMap,Ft=!!A.normalMap,G=!!A.displacementMap,lt=!!A.emissiveMap,C=!!A.metalnessMap,E=!!A.roughnessMap,b=A.anisotropy>0,O=A.clearcoat>0,q=A.dispersion>0,v=A.iridescence>0,k=A.sheen>0,tt=A.transmission>0,mt=b&&!!A.anisotropyMap,bt=O&&!!A.clearcoatMap,Ut=O&&!!A.clearcoatNormalMap,yt=O&&!!A.clearcoatRoughnessMap,Ct=v&&!!A.iridescenceMap,nt=v&&!!A.iridescenceThicknessMap,it=k&&!!A.sheenColorMap,ht=k&&!!A.sheenRoughnessMap,Lt=!!A.specularMap,Wt=!!A.specularColorMap,Vt=!!A.specularIntensityMap,F=tt&&!!A.transmissionMap,Rt=tt&&!!A.thicknessMap,_t=!!A.gradientMap,Pt=!!A.alphaMap,zt=A.alphaTest>0,kt=!!A.alphaHash,Gt=!!A.extensions;let Ce=zi;A.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const Pe={shaderID:ot,shaderType:A.type,shaderName:A.name,vertexShader:vt,fragmentShader:_,defines:A.defines,customVertexShaderID:U,customFragmentShaderID:X,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:xt,batchingColor:xt&&z._colorsTexture!==null,instancing:ut,instancingColor:ut&&z.instanceColor!==null,instancingMorph:ut&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:bs,alphaToCoverage:!!A.alphaToCoverage,map:Mt,matcap:rt,envMap:ct,envMapMode:ct&&gt.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:It,bumpMap:Et,normalMap:Ft,displacementMap:f&&G,emissiveMap:lt,normalMapObjectSpace:Ft&&A.normalMapType===vd,normalMapTangentSpace:Ft&&A.normalMapType===Mh,metalnessMap:C,roughnessMap:E,anisotropy:b,anisotropyMap:mt,clearcoat:O,clearcoatMap:bt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:yt,dispersion:q,iridescence:v,iridescenceMap:Ct,iridescenceThicknessMap:nt,sheen:k,sheenColorMap:it,sheenRoughnessMap:ht,specularMap:Lt,specularColorMap:Wt,specularIntensityMap:Vt,transmission:tt,transmissionMap:F,thicknessMap:Rt,gradientMap:_t,opaque:A.transparent===!1&&A.blending===fs&&A.alphaToCoverage===!1,alphaMap:Pt,alphaTest:zt,alphaHash:kt,combine:A.combine,mapUv:Mt&&x(A.map.channel),aoMapUv:B&&x(A.aoMap.channel),lightMapUv:It&&x(A.lightMap.channel),bumpMapUv:Et&&x(A.bumpMap.channel),normalMapUv:Ft&&x(A.normalMap.channel),displacementMapUv:G&&x(A.displacementMap.channel),emissiveMapUv:lt&&x(A.emissiveMap.channel),metalnessMapUv:C&&x(A.metalnessMap.channel),roughnessMapUv:E&&x(A.roughnessMap.channel),anisotropyMapUv:mt&&x(A.anisotropyMap.channel),clearcoatMapUv:bt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:it&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:ht&&x(A.sheenRoughnessMap.channel),specularMapUv:Lt&&x(A.specularMap.channel),specularColorMapUv:Wt&&x(A.specularColorMap.channel),specularIntensityMapUv:Vt&&x(A.specularIntensityMap.channel),transmissionMapUv:F&&x(A.transmissionMap.channel),thicknessMapUv:Rt&&x(A.thicknessMap.channel),alphaMapUv:Pt&&x(A.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Ft||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!et.attributes.uv&&(Mt||Pt),fog:!!Z,useFog:A.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:st,skinning:z.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Mt&&A.map.isVideoTexture===!0&&Ae.getTransfer(A.map.colorSpace)===Ue,decodeVideoTextureEmissive:lt&&A.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(A.emissiveMap.colorSpace)===Ue,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===$e,flipSided:A.side===Pn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Gt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&A.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(A){const S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(const D in A.defines)S.push(D),S.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(y(S,A),w(S,A),S.push(i.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function w(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){const S=m[A.type];let D;if(S){const Y=pi[S];D=fp.clone(Y.uniforms)}else D=A.uniforms;return D}function L(A,S){let D;for(let Y=0,z=h.length;Y<z;Y++){const Z=h[Y];if(Z.cacheKey===S){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new Ax(i,S,A,s),h.push(D)),D}function R(A){if(--A.usedTimes===0){const S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function P(A){l.remove(A)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:L,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:T}}function Px(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kc(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,f,d,m,x,p){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function a(u,f,d,m,x,p){const g=r(u,f,d,m,x,p);d.transmission>0?n.push(g):d.transparent===!0?o.push(g):e.push(g)}function l(u,f,d,m,x,p){const g=r(u,f,d,m,x,p);d.transmission>0?n.unshift(g):d.transparent===!0?o.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(f||jc),o.length>1&&o.sort(f||jc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:h,sort:c}}function Ix(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Kc,i.set(n,[r])):o>=s.length?(r=new Kc,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Kt};break;case"SpotLight":e={position:new W,direction:new W,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Ux(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zx=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){const t=new Dx,e=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const o=new W,s=new ee,r=new ee;function a(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,y=0,w=0,M=0,L=0,R=0,P=0;c.sort(Nx);for(let A=0,S=c.length;A<S;A++){const D=c[A],Y=D.color,z=D.intensity,Z=D.distance,et=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*z,u+=Y.g*z,f+=Y.b*z;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],z);P++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const gt=D.shadow,V=e.get(D);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=H,d++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(Y).multiplyScalar(z),H.distance=Z,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[x]=H;const gt=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,gt.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=gt.matrix,D.castShadow){const V=e.get(D);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=et,M++}x++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(Y).multiplyScalar(z),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=H,p++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const gt=D.shadow,V=e.get(D);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,V.shadowCameraNear=gt.camera.near,V.shadowCameraFar=gt.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=H,m++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(z),H.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[g]=H,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==p||T.hemiLength!==g||T.numDirectionalShadows!==y||T.numPointShadows!==w||T.numSpotShadows!==M||T.numSpotMaps!==L||T.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=p,T.hemiLength=g,T.numDirectionalShadows=y,T.numPointShadows=w,T.numSpotShadows=M,T.numSpotMaps=L,T.numLightProbes=P,n.version=zx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const p=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const w=c[g];if(w.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(p),u++}else if(w.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(p),d++}else if(w.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),r.identity(),s.copy(w.matrixWorld),s.premultiply(p),r.extractRotation(s),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),m++}else if(w.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Jc(i){const t=new Fx(i),e=[],n=[];function o(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Ox(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Jc(i),t.set(o,[a])):s>=r.length?(a=new Jc(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Vx extends Es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kx extends Es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`;function Hx(i,t,e){let n=new ua;const o=new Ot,s=new Ot,r=new Te,a=new Vx({depthPacking:xd}),l=new kx,c={},h=e.maxTextureSize,u={[so]:Pn,[Pn]:so,[$e]:$e},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Bx,fragmentShader:qx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ie(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let g=this.type;this.render=function(R,P,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(gi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const z=g!==Ri&&this.type===Ri,Z=g===Ri&&this.type!==Ri;for(let et=0,H=R.length;et<H;et++){const gt=R[et],V=gt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",gt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const ot=V.getFrameExtents();if(o.multiply(ot),s.copy(V.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/ot.x),o.x=s.x*ot.x,V.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/ot.y),o.y=s.y*ot.y,V.mapSize.y=s.y)),V.map===null||z===!0||Z===!0){const I=this.type!==Ri?{minFilter:Bn,magFilter:Bn}:{};V.map!==null&&V.map.dispose(),V.map=new vi(o.x,o.y,I),V.map.texture.name=gt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const at=V.getViewportCount();for(let I=0;I<at;I++){const $=V.getViewport(I);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),Y.viewport(r),V.updateMatrices(gt,I),n=V.getFrustum(),M(P,T,V.camera,gt,this.type)}V.isPointLightShadow!==!0&&this.type===Ri&&y(V,T),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,S,D)};function y(R,P){const T=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vi(o.x,o.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,T,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,T,d,x,null)}function w(R,P,T,A){let S=null;const D=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)S=D;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const Y=S.uuid,z=P.uuid;let Z=c[Y];Z===void 0&&(Z={},c[Y]=Z);let et=Z[z];et===void 0&&(et=S.clone(),Z[z]=et,P.addEventListener("dispose",L)),S=et}if(S.visible=P.visible,S.wireframe=P.wireframe,A===Ri?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Y=i.properties.get(S);Y.light=T}return S}function M(R,P,T,A,S){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Ri)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);const z=t.update(R),Z=R.material;if(Array.isArray(Z)){const et=z.groups;for(let H=0,gt=et.length;H<gt;H++){const V=et[H],ot=Z[V.materialIndex];if(ot&&ot.visible){const at=w(R,ot,A,S);R.onBeforeShadow(i,R,P,T,z,at,V),i.renderBufferDirect(T,null,z,at,R,V),R.onAfterShadow(i,R,P,T,z,at,V)}}}else if(Z.visible){const et=w(R,Z,A,S);R.onBeforeShadow(i,R,P,T,z,et,null),i.renderBufferDirect(T,null,z,et,R,null),R.onAfterShadow(i,R,P,T,z,et,null)}}const Y=R.children;for(let z=0,Z=Y.length;z<Z;z++)M(Y[z],P,T,A,S)}function L(R){R.target.removeEventListener("dispose",L);for(const T in c){const A=c[T],S=R.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}const Gx={[b0]:A0,[E0]:R0,[T0]:P0,[gs]:C0,[A0]:b0,[R0]:E0,[P0]:T0,[C0]:gs};function Wx(i,t){function e(){let F=!1;const Rt=new Te;let _t=null;const Pt=new Te(0,0,0,0);return{setMask:function(zt){_t!==zt&&!F&&(i.colorMask(zt,zt,zt,zt),_t=zt)},setLocked:function(zt){F=zt},setClear:function(zt,kt,Gt,Ce,Pe){Pe===!0&&(zt*=Ce,kt*=Ce,Gt*=Ce),Rt.set(zt,kt,Gt,Ce),Pt.equals(Rt)===!1&&(i.clearColor(zt,kt,Gt,Ce),Pt.copy(Rt))},reset:function(){F=!1,_t=null,Pt.set(-1,0,0,0)}}}function n(){let F=!1,Rt=!1,_t=null,Pt=null,zt=null;return{setReversed:function(kt){if(Rt!==kt){const Gt=t.get("EXT_clip_control");Rt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=zt;zt=null,this.setClear(Ce)}Rt=kt},getReversed:function(){return Rt},setTest:function(kt){kt?Q(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(kt){_t!==kt&&!F&&(i.depthMask(kt),_t=kt)},setFunc:function(kt){if(Rt&&(kt=Gx[kt]),Pt!==kt){switch(kt){case b0:i.depthFunc(i.NEVER);break;case A0:i.depthFunc(i.ALWAYS);break;case E0:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case T0:i.depthFunc(i.EQUAL);break;case C0:i.depthFunc(i.GEQUAL);break;case R0:i.depthFunc(i.GREATER);break;case P0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=kt}},setLocked:function(kt){F=kt},setClear:function(kt){zt!==kt&&(Rt&&(kt=1-kt),i.clearDepth(kt),zt=kt)},reset:function(){F=!1,_t=null,Pt=null,zt=null,Rt=!1}}}function o(){let F=!1,Rt=null,_t=null,Pt=null,zt=null,kt=null,Gt=null,Ce=null,Pe=null;return{setTest:function(re){F||(re?Q(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(re){Rt!==re&&!F&&(i.stencilMask(re),Rt=re)},setFunc:function(re,Ze,Ke){(_t!==re||Pt!==Ze||zt!==Ke)&&(i.stencilFunc(re,Ze,Ke),_t=re,Pt=Ze,zt=Ke)},setOp:function(re,Ze,Ke){(kt!==re||Gt!==Ze||Ce!==Ke)&&(i.stencilOp(re,Ze,Ke),kt=re,Gt=Ze,Ce=Ke)},setLocked:function(re){F=re},setClear:function(re){Pe!==re&&(i.clearStencil(re),Pe=re)},reset:function(){F=!1,Rt=null,_t=null,Pt=null,zt=null,kt=null,Gt=null,Ce=null,Pe=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,y=null,w=null,M=null,L=null,R=null,P=new Kt(0,0,0),T=0,A=!1,S=null,D=null,Y=null,z=null,Z=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,gt=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=gt>=1):V.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=gt>=2);let ot=null,at={};const I=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),vt=new Te().fromArray(I),_=new Te().fromArray($);function U(F,Rt,_t,Pt){const zt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(F,kt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<_t;Gt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Rt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return kt}const X={};X[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),r.setFunc(gs),Et(!1),Ft(ec),Q(i.CULL_FACE),B(gi);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function st(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ut(F,Rt){return u[F]!==Rt?(i.bindFramebuffer(F,Rt),u[F]=Rt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function xt(F,Rt){let _t=d,Pt=!1;if(F){_t=f.get(Rt),_t===void 0&&(_t=[],f.set(Rt,_t));const zt=F.textures;if(_t.length!==zt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,Gt=zt.length;kt<Gt;kt++)_t[kt]=i.COLOR_ATTACHMENT0+kt;_t.length=zt.length,Pt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(_t)}function Mt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const rt={[bo]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};rt[Wf]=i.MIN,rt[Xf]=i.MAX;const ct={[Yf]:i.ZERO,[lh]:i.ONE,[Zf]:i.SRC_COLOR,[S0]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[jf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,Rt,_t,Pt,zt,kt,Gt,Ce,Pe,re){if(F===gi){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),F!==ah){if(F!==p||re!==A){if((g!==bo||M!==bo)&&(i.blendEquation(i.FUNC_ADD),g=bo,M=bo),re)switch(F){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,w=null,L=null,R=null,P.set(0,0,0),T=0,p=F,A=re}return}zt=zt||Rt,kt=kt||_t,Gt=Gt||Pt,(Rt!==g||zt!==M)&&(i.blendEquationSeparate(rt[Rt],rt[zt]),g=Rt,M=zt),(_t!==y||Pt!==w||kt!==L||Gt!==R)&&(i.blendFuncSeparate(ct[_t],ct[Pt],ct[kt],ct[Gt]),y=_t,w=Pt,L=kt,R=Gt),(Ce.equals(P)===!1||Pe!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Pe),P.copy(Ce),T=Pe),p=F,A=!1}function It(F,Rt){F.side===$e?st(i.CULL_FACE):Q(i.CULL_FACE);let _t=F.side===Pn;Rt&&(_t=!_t),Et(_t),F.blending===fs&&F.transparent===!1?B(gi):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const Pt=F.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Ft(F){F!==Bf?(Q(i.CULL_FACE),F!==D&&(F===ec?i.cullFace(i.BACK):F===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),D=F}function G(F){F!==Y&&(H&&i.lineWidth(F),Y=F)}function lt(F,Rt,_t){F?(Q(i.POLYGON_OFFSET_FILL),(z!==Rt||Z!==_t)&&(i.polygonOffset(Rt,_t),z=Rt,Z=_t)):st(i.POLYGON_OFFSET_FILL)}function C(F){F?Q(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function E(F){F===void 0&&(F=i.TEXTURE0+et-1),ot!==F&&(i.activeTexture(F),ot=F)}function b(F,Rt,_t){_t===void 0&&(ot===null?_t=i.TEXTURE0+et-1:_t=ot);let Pt=at[_t];Pt===void 0&&(Pt={type:void 0,texture:void 0},at[_t]=Pt),(Pt.type!==F||Pt.texture!==Rt)&&(ot!==_t&&(i.activeTexture(_t),ot=_t),i.bindTexture(F,Rt||X[F]),Pt.type=F,Pt.texture=Rt)}function O(){const F=at[ot];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function v(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(F){vt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),vt.copy(F))}function ht(F){_.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),_.copy(F))}function Lt(F,Rt){let _t=c.get(Rt);_t===void 0&&(_t=new WeakMap,c.set(Rt,_t));let Pt=_t.get(F);Pt===void 0&&(Pt=i.getUniformBlockIndex(Rt,F.name),_t.set(F,Pt))}function Wt(F,Rt){const Pt=c.get(Rt).get(F);l.get(Rt)!==Pt&&(i.uniformBlockBinding(Rt,Pt,F.__bindingPointIndex),l.set(Rt,Pt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,at={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,y=null,w=null,M=null,L=null,R=null,P=new Kt(0,0,0),T=0,A=!1,S=null,D=null,Y=null,z=null,Z=null,vt.set(0,0,i.canvas.width,i.canvas.height),_.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Q,disable:st,bindFramebuffer:ut,drawBuffers:xt,useProgram:Mt,setBlending:B,setMaterial:It,setFlipSided:Et,setCullFace:Ft,setLineWidth:G,setPolygonOffset:lt,setScissorTest:C,activeTexture:E,bindTexture:b,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:v,texImage2D:Ct,texImage3D:nt,updateUBOMapping:Lt,uniformBlockBinding:Wt,texStorage2D:Ut,texStorage3D:yt,texSubImage2D:k,texSubImage3D:tt,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:it,viewport:ht,reset:Vt}}function Qc(i,t,e,n){const o=Xx(n);switch(e){case ph:return i*t;case gh:return i*t;case xh:return i*t*2;case Cl:return i*t/o.components*o.byteLength;case la:return i*t/o.components*o.byteLength;case vh:return i*t*2/o.components*o.byteLength;case Rl:return i*t*2/o.components*o.byteLength;case mh:return i*t*3/o.components*o.byteLength;case Sn:return i*t*4/o.components*o.byteLength;case Pl:return i*t*4/o.components*o.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case z0:case F0:return Math.max(i,16)*Math.max(t,8)/4;case U0:case N0:return Math.max(i,8)*Math.max(t,8)/2;case O0:case V0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case k0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case B0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case q0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case H0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case G0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case W0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case X0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Y0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Z0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case j0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case K0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case J0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Q0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(i){switch(i){case xi:case hh:return{byteLength:1,components:1};case Qs:case fh:case Vi:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Oi:case Al:case kn:return{byteLength:4,components:1};case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return d?new OffscreenCanvas(E,b):tr("canvas")}function x(E,b,O){let q=1;const v=C(E);if((v.width>O||v.height>O)&&(q=O/Math.max(v.width,v.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const k=Math.floor(q*v.width),tt=Math.floor(q*v.height);u===void 0&&(u=m(k,tt));const mt=b?m(k,tt):u;return mt.width=k,mt.height=tt,mt.getContext("2d").drawImage(E,0,0,k,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+k+"x"+tt+")."),mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),E;return E}function p(E){return E.generateMipmaps}function g(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,b,O,q,v=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let k=b;if(b===i.RED&&(O===i.FLOAT&&(k=i.R32F),O===i.HALF_FLOAT&&(k=i.R16F),O===i.UNSIGNED_BYTE&&(k=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(k=i.R8UI),O===i.UNSIGNED_SHORT&&(k=i.R16UI),O===i.UNSIGNED_INT&&(k=i.R32UI),O===i.BYTE&&(k=i.R8I),O===i.SHORT&&(k=i.R16I),O===i.INT&&(k=i.R32I)),b===i.RG&&(O===i.FLOAT&&(k=i.RG32F),O===i.HALF_FLOAT&&(k=i.RG16F),O===i.UNSIGNED_BYTE&&(k=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(k=i.RG8UI),O===i.UNSIGNED_SHORT&&(k=i.RG16UI),O===i.UNSIGNED_INT&&(k=i.RG32UI),O===i.BYTE&&(k=i.RG8I),O===i.SHORT&&(k=i.RG16I),O===i.INT&&(k=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(k=i.RGB8UI),O===i.UNSIGNED_SHORT&&(k=i.RGB16UI),O===i.UNSIGNED_INT&&(k=i.RGB32UI),O===i.BYTE&&(k=i.RGB8I),O===i.SHORT&&(k=i.RGB16I),O===i.INT&&(k=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),O===i.UNSIGNED_INT&&(k=i.RGBA32UI),O===i.BYTE&&(k=i.RGBA8I),O===i.SHORT&&(k=i.RGBA16I),O===i.INT&&(k=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),b===i.RGBA){const tt=v?ca:Ae.getTransfer(q);O===i.FLOAT&&(k=i.RGBA32F),O===i.HALF_FLOAT&&(k=i.RGBA16F),O===i.UNSIGNED_BYTE&&(k=tt===Ue?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function M(E,b){let O;return E?b===null||b===Oi||b===_s?O=i.DEPTH24_STENCIL8:b===kn?O=i.DEPTH32F_STENCIL8:b===Qs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===_s?O=i.DEPTH_COMPONENT24:b===kn?O=i.DEPTH_COMPONENT32F:b===Qs&&(O=i.DEPTH_COMPONENT16),O}function L(E,b){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bn&&E.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function R(E){const b=E.target;b.removeEventListener("dispose",R),T(b),b.isVideoTexture&&h.delete(b)}function P(E){const b=E.target;b.removeEventListener("dispose",P),S(b)}function T(E){const b=n.get(E);if(b.__webglInit===void 0)return;const O=E.source,q=f.get(O);if(q){const v=q[b.__cacheKey];v.usedTimes--,v.usedTimes===0&&A(E),Object.keys(q).length===0&&f.delete(O)}n.remove(E)}function A(E){const b=n.get(E);i.deleteTexture(b.__webglTexture);const O=E.source,q=f.get(O);delete q[b.__cacheKey],r.memory.textures--}function S(E){const b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let v=0;v<b.__webglFramebuffer[q].length;v++)i.deleteFramebuffer(b.__webglFramebuffer[q][v]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=E.textures;for(let q=0,v=O.length;q<v;q++){const k=n.get(O[q]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),r.memory.textures--),n.remove(O[q])}n.remove(E)}let D=0;function Y(){D=0}function z(){const E=D;return E>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+o.maxTextures),D+=1,E}function Z(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function et(E,b){const O=n.get(E);if(E.isVideoTexture&&G(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_(O,E,b);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function H(E,b){const O=n.get(E);if(E.version>0&&O.__version!==E.version){_(O,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function gt(E,b){const O=n.get(E);if(E.version>0&&O.__version!==E.version){_(O,E,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function V(E,b){const O=n.get(E);if(E.version>0&&O.__version!==E.version){U(O,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const ot={[Js]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[D0]:i.MIRRORED_REPEAT},at={[Bn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},I={[_d]:i.NEVER,[Ad]:i.ALWAYS,[Md]:i.LESS,[yh]:i.LEQUAL,[yd]:i.EQUAL,[bd]:i.GEQUAL,[wd]:i.GREATER,[Sd]:i.NOTEQUAL};function $(E,b){if(b.type===kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===Aa||b.magFilter===cr||b.magFilter===Ii||b.minFilter===Rn||b.minFilter===Aa||b.minFilter===cr||b.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ot[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ot[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ot[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,I[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==cr&&b.minFilter!==Ii||b.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function vt(E,b){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R));const q=b.source;let v=f.get(q);v===void 0&&(v={},f.set(q,v));const k=Z(b);if(k!==E.__cacheKey){v[k]===void 0&&(v[k]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),v[k].usedTimes++;const tt=v[E.__cacheKey];tt!==void 0&&(v[E.__cacheKey].usedTimes--,tt.usedTimes===0&&A(b)),E.__cacheKey=k,E.__webglTexture=v[k].texture}return O}function _(E,b,O){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const v=vt(E,b),k=b.source;e.bindTexture(q,E.__webglTexture,i.TEXTURE0+O);const tt=n.get(k);if(k.version!==tt.__version||v===!0){e.activeTexture(i.TEXTURE0+O);const mt=Ae.getPrimaries(Ae.workingColorSpace),bt=b.colorSpace===Pi?null:Ae.getPrimaries(b.colorSpace),Ut=b.colorSpace===Pi||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let yt=x(b.image,!1,o.maxTextureSize);yt=lt(b,yt);const Ct=s.convert(b.format,b.colorSpace),nt=s.convert(b.type);let it=w(b.internalFormat,Ct,nt,b.colorSpace,b.isVideoTexture);$(q,b);let ht;const Lt=b.mipmaps,Wt=b.isVideoTexture!==!0,Vt=tt.__version===void 0||v===!0,F=k.dataReady,Rt=L(b,yt);if(b.isDepthTexture)it=M(b.format===Ms,b.type),Vt&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,it,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,it,yt.width,yt.height,0,Ct,nt,null));else if(b.isDataTexture)if(Lt.length>0){Wt&&Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,it,Lt[0].width,Lt[0].height);for(let _t=0,Pt=Lt.length;_t<Pt;_t++)ht=Lt[_t],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,Ct,nt,ht.data):e.texImage2D(i.TEXTURE_2D,_t,it,ht.width,ht.height,0,Ct,nt,ht.data);b.generateMipmaps=!1}else Wt?(Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,it,yt.width,yt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Ct,nt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,it,yt.width,yt.height,0,Ct,nt,yt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,it,Lt[0].width,Lt[0].height,yt.depth);for(let _t=0,Pt=Lt.length;_t<Pt;_t++)if(ht=Lt[_t],b.format!==Sn)if(Ct!==null)if(Wt){if(F)if(b.layerUpdates.size>0){const zt=Qc(ht.width,ht.height,b.format,b.type);for(const kt of b.layerUpdates){const Gt=ht.data.subarray(kt*zt/ht.data.BYTES_PER_ELEMENT,(kt+1)*zt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,kt,ht.width,ht.height,1,Ct,Gt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ht.width,ht.height,yt.depth,Ct,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,it,ht.width,ht.height,yt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ht.width,ht.height,yt.depth,Ct,nt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,it,ht.width,ht.height,yt.depth,0,Ct,nt,ht.data)}else{Wt&&Vt&&e.texStorage2D(i.TEXTURE_2D,Rt,it,Lt[0].width,Lt[0].height);for(let _t=0,Pt=Lt.length;_t<Pt;_t++)ht=Lt[_t],b.format!==Sn?Ct!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,it,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?F&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,Ct,nt,ht.data):e.texImage2D(i.TEXTURE_2D,_t,it,ht.width,ht.height,0,Ct,nt,ht.data)}else if(b.isDataArrayTexture)if(Wt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,it,yt.width,yt.height,yt.depth),F)if(b.layerUpdates.size>0){const _t=Qc(yt.width,yt.height,b.format,b.type);for(const Pt of b.layerUpdates){const zt=yt.data.subarray(Pt*_t/yt.data.BYTES_PER_ELEMENT,(Pt+1)*_t/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,yt.width,yt.height,1,Ct,nt,zt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ct,nt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,yt.width,yt.height,yt.depth,0,Ct,nt,yt.data);else if(b.isData3DTexture)Wt?(Vt&&e.texStorage3D(i.TEXTURE_3D,Rt,it,yt.width,yt.height,yt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ct,nt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,it,yt.width,yt.height,yt.depth,0,Ct,nt,yt.data);else if(b.isFramebufferTexture){if(Vt)if(Wt)e.texStorage2D(i.TEXTURE_2D,Rt,it,yt.width,yt.height);else{let _t=yt.width,Pt=yt.height;for(let zt=0;zt<Rt;zt++)e.texImage2D(i.TEXTURE_2D,zt,it,_t,Pt,0,Ct,nt,null),_t>>=1,Pt>>=1}}else if(Lt.length>0){if(Wt&&Vt){const _t=C(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,it,_t.width,_t.height)}for(let _t=0,Pt=Lt.length;_t<Pt;_t++)ht=Lt[_t],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ct,nt,ht):e.texImage2D(i.TEXTURE_2D,_t,it,Ct,nt,ht);b.generateMipmaps=!1}else if(Wt){if(Vt){const _t=C(yt);e.texStorage2D(i.TEXTURE_2D,Rt,it,_t.width,_t.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,nt,yt)}else e.texImage2D(i.TEXTURE_2D,0,it,Ct,nt,yt);p(b)&&g(q),tt.__version=k.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function U(E,b,O){if(b.image.length!==6)return;const q=vt(E,b),v=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);const k=n.get(v);if(v.version!==k.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const tt=Ae.getPrimaries(Ae.workingColorSpace),mt=b.colorSpace===Pi?null:Ae.getPrimaries(b.colorSpace),bt=b.colorSpace===Pi||tt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let Pt=0;Pt<6;Pt++)!Ut&&!yt?Ct[Pt]=x(b.image[Pt],!0,o.maxCubemapSize):Ct[Pt]=yt?b.image[Pt].image:b.image[Pt],Ct[Pt]=lt(b,Ct[Pt]);const nt=Ct[0],it=s.convert(b.format,b.colorSpace),ht=s.convert(b.type),Lt=w(b.internalFormat,it,ht,b.colorSpace),Wt=b.isVideoTexture!==!0,Vt=k.__version===void 0||q===!0,F=v.dataReady;let Rt=L(b,nt);$(i.TEXTURE_CUBE_MAP,b);let _t;if(Ut){Wt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Lt,nt.width,nt.height);for(let Pt=0;Pt<6;Pt++){_t=Ct[Pt].mipmaps;for(let zt=0;zt<_t.length;zt++){const kt=_t[zt];b.format!==Sn?it!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt,0,0,kt.width,kt.height,it,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt,Lt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt,0,0,kt.width,kt.height,it,ht,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt,Lt,kt.width,kt.height,0,it,ht,kt.data)}}}else{if(_t=b.mipmaps,Wt&&Vt){_t.length>0&&Rt++;const Pt=C(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Lt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(yt){Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Ct[Pt].width,Ct[Pt].height,it,ht,Ct[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,Ct[Pt].width,Ct[Pt].height,0,it,ht,Ct[Pt].data);for(let zt=0;zt<_t.length;zt++){const Gt=_t[zt].image[Pt].image;Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt+1,0,0,Gt.width,Gt.height,it,ht,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt+1,Lt,Gt.width,Gt.height,0,it,ht,Gt.data)}}else{Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,it,ht,Ct[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,it,ht,Ct[Pt]);for(let zt=0;zt<_t.length;zt++){const kt=_t[zt];Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt+1,0,0,it,ht,kt.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt+1,Lt,it,ht,kt.image[Pt])}}}p(b)&&g(i.TEXTURE_CUBE_MAP),k.__version=v.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function X(E,b,O,q,v,k){const tt=s.convert(O.format,O.colorSpace),mt=s.convert(O.type),bt=w(O.internalFormat,tt,mt,O.colorSpace),Ut=n.get(b),yt=n.get(O);if(yt.__renderTarget=b,!Ut.__hasExternalTextures){const Ct=Math.max(1,b.width>>k),nt=Math.max(1,b.height>>k);v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?e.texImage3D(v,k,bt,Ct,nt,b.depth,0,tt,mt,null):e.texImage2D(v,k,bt,Ct,nt,0,tt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,v,yt.__webglTexture,0,Et(b)):(v===i.TEXTURE_2D||v>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&v<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,v,yt.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(E,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){const q=b.depthTexture,v=q&&q.isDepthTexture?q.type:null,k=M(b.stencilBuffer,v),tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Et(b);Ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,k,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,k,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,k,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,E)}else{const q=b.textures;for(let v=0;v<q.length;v++){const k=q[v],tt=s.convert(k.format,k.colorSpace),mt=s.convert(k.type),bt=w(k.internalFormat,tt,mt,k.colorSpace),Ut=Et(b);O&&Ft(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,bt,b.width,b.height):Ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,bt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,bt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),et(b.depthTexture,0);const v=q.__webglTexture,k=Et(b);if(b.depthTexture.format===ds)Ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,v,0);else if(b.depthTexture.format===Ms)Ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,v,0);else throw new Error("Unknown depthTexture format")}function ut(E){const b=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const v=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",v)};q.addEventListener("dispose",v),b.__depthDisposeCallback=v}b.__boundDepthTexture=q}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");st(b.__webglFramebuffer,E)}else if(O){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),Q(b.__webglDepthbuffer[q],E,!1);else{const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,v,i.RENDERBUFFER,k)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Q(b.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,v=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,v),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,v)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(E,b,O){const q=n.get(E);b!==void 0&&X(q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ut(E)}function Mt(E){const b=E.texture,O=n.get(E),q=n.get(b);E.addEventListener("dispose",P);const v=E.textures,k=E.isWebGLCubeRenderTarget===!0,tt=v.length>1;if(tt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,r.memory.textures++),k){O.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[mt]=[];for(let bt=0;bt<b.mipmaps.length;bt++)O.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else O.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)O.__webglFramebuffer[mt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(tt)for(let mt=0,bt=v.length;mt<bt;mt++){const Ut=n.get(v[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&Ft(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let mt=0;mt<v.length;mt++){const bt=v[mt];O.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[mt]);const Ut=s.convert(bt.format,bt.colorSpace),yt=s.convert(bt.type),Ct=w(bt.internalFormat,Ut,yt,bt.colorSpace,E.isXRRenderTarget===!0),nt=Et(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,O.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),$(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)X(O.__webglFramebuffer[mt][bt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else X(O.__webglFramebuffer[mt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let mt=0,bt=v.length;mt<bt;mt++){const Ut=v[mt],yt=n.get(Ut);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),$(i.TEXTURE_2D,Ut),X(O.__webglFramebuffer,E,Ut,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),p(Ut)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(mt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,q.__webglTexture),$(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)X(O.__webglFramebuffer[bt],E,b,i.COLOR_ATTACHMENT0,mt,bt);else X(O.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,mt,0);p(b)&&g(mt),e.unbindTexture()}E.depthBuffer&&ut(E)}function rt(E){const b=E.textures;for(let O=0,q=b.length;O<q;O++){const v=b[O];if(p(v)){const k=y(E),tt=n.get(v).__webglTexture;e.bindTexture(k,tt),g(k),e.unbindTexture()}}}const ct=[],B=[];function It(E){if(E.samples>0){if(Ft(E)===!1){const b=E.textures,O=E.width,q=E.height;let v=i.COLOR_BUFFER_BIT;const k=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(E),mt=b.length>1;if(mt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(v|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(v|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[bt]);const Ut=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,v,i.NEAREST),l===!0&&(ct.length=0,B.length=0,ct.push(i.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ct.push(k),B.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[bt]);const Ut=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Et(E){return Math.min(o.maxSamples,E.samples)}function Ft(E){const b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function G(E){const b=r.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function lt(E,b){const O=E.colorSpace,q=E.format,v=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==bs&&O!==Pi&&(Ae.getTransfer(O)===Ue?(q!==Sn||v!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function C(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=Y,this.setTexture2D=et,this.setTexture2DArray=H,this.setTexture3D=gt,this.setTextureCube=V,this.rebindTextures=xt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Ft}function Zx(i,t){function e(n,o=Pi){let s;const r=Ae.getTransfer(o);if(n===xi)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Sn)return i.RGBA;if(n===gh)return i.LUMINANCE;if(n===xh)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===la)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===Yr)if(r===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===U0||n===z0||n===N0||n===F0)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===U0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===z0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===N0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===F0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===O0||n===V0||n===k0)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===O0||n===V0)return r===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===k0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===B0||n===q0||n===H0||n===G0||n===W0||n===X0||n===Y0||n===Z0||n===$0||n===j0||n===K0||n===J0||n===Q0||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===B0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===q0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===H0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===G0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===W0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===X0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Y0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Z0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===j0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===K0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===J0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Q0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===el||n===nl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zr)return r===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===il||n===ol||n===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class $x extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qn extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jx={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`;class Qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new xn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:Kx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends As{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new Qx,p=e.getContextAttributes();let g=null,y=null;const w=[],M=[],L=new Ot;let R=null;const P=new Dn;P.viewport=new Te;const T=new Dn;T.viewport=new Te;const A=[P,T],S=new $x;let D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_){let U=w[_];return U===void 0&&(U=new Ja,w[_]=U),U.getTargetRaySpace()},this.getControllerGrip=function(_){let U=w[_];return U===void 0&&(U=new Ja,w[_]=U),U.getGripSpace()},this.getHand=function(_){let U=w[_];return U===void 0&&(U=new Ja,w[_]=U),U.getHandSpace()};function z(_){const U=M.indexOf(_.inputSource);if(U===-1)return;const X=w[U];X!==void 0&&(X.update(_.inputSource,_.frame,c||r),X.dispatchEvent({type:_.type,data:_.inputSource}))}function Z(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",et);for(let _=0;_<w.length;_++){const U=M[_];U!==null&&(M[_]=null,w[_].disconnect(U))}D=null,Y=null,x.reset(),t.setRenderTarget(g),d=null,f=null,u=null,o=null,y=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_){s=_,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_){a=_,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(_){c=_},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(_){if(o=_,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",et),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),o.renderState.layers===void 0){const U={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,U),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let U=null,X=null,Q=null;p.depth&&(Q=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=p.stencil?Ms:ds,X=p.stencil?_s:Oi);const st={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};u=new XRWebGLBinding(o,e),f=u.createProjectionLayer(st),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new vi(f.textureWidth,f.textureHeight,{format:Sn,type:xi,depthTexture:new Ul(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),vt.setContext(o),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(_){for(let U=0;U<_.removed.length;U++){const X=_.removed[U],Q=M.indexOf(X);Q>=0&&(M[Q]=null,w[Q].disconnect(X))}for(let U=0;U<_.added.length;U++){const X=_.added[U];let Q=M.indexOf(X);if(Q===-1){for(let ut=0;ut<w.length;ut++)if(ut>=M.length){M.push(X),Q=ut;break}else if(M[ut]===null){M[ut]=X,Q=ut;break}if(Q===-1)break}const st=w[Q];st&&st.connect(X)}}const H=new W,gt=new W;function V(_,U,X){H.setFromMatrixPosition(U.matrixWorld),gt.setFromMatrixPosition(X.matrixWorld);const Q=H.distanceTo(gt),st=U.projectionMatrix.elements,ut=X.projectionMatrix.elements,xt=st[14]/(st[10]-1),Mt=st[14]/(st[10]+1),rt=(st[9]+1)/st[5],ct=(st[9]-1)/st[5],B=(st[8]-1)/st[0],It=(ut[8]+1)/ut[0],Et=xt*B,Ft=xt*It,G=Q/(-B+It),lt=G*-B;if(U.matrixWorld.decompose(_.position,_.quaternion,_.scale),_.translateX(lt),_.translateZ(G),_.matrixWorld.compose(_.position,_.quaternion,_.scale),_.matrixWorldInverse.copy(_.matrixWorld).invert(),st[10]===-1)_.projectionMatrix.copy(U.projectionMatrix),_.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const C=xt+G,E=Mt+G,b=Et-lt,O=Ft+(Q-lt),q=rt*Mt/E*C,v=ct*Mt/E*C;_.projectionMatrix.makePerspective(b,O,q,v,C,E),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}function ot(_,U){U===null?_.matrixWorld.copy(_.matrix):_.matrixWorld.multiplyMatrices(U.matrixWorld,_.matrix),_.matrixWorldInverse.copy(_.matrixWorld).invert()}this.updateCamera=function(_){if(o===null)return;let U=_.near,X=_.far;x.texture!==null&&(x.depthNear>0&&(U=x.depthNear),x.depthFar>0&&(X=x.depthFar)),S.near=T.near=P.near=U,S.far=T.far=P.far=X,(D!==S.near||Y!==S.far)&&(o.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,Y=S.far),P.layers.mask=_.layers.mask|2,T.layers.mask=_.layers.mask|4,S.layers.mask=P.layers.mask|T.layers.mask;const Q=_.parent,st=S.cameras;ot(S,Q);for(let ut=0;ut<st.length;ut++)ot(st[ut],Q);st.length===2?V(S,P,T):S.projectionMatrix.copy(P.projectionMatrix),at(_,S,Q)};function at(_,U,X){X===null?_.matrix.copy(U.matrixWorld):(_.matrix.copy(X.matrixWorld),_.matrix.invert(),_.matrix.multiply(U.matrixWorld)),_.matrix.decompose(_.position,_.quaternion,_.scale),_.updateMatrixWorld(!0),_.projectionMatrix.copy(U.projectionMatrix),_.projectionMatrixInverse.copy(U.projectionMatrixInverse),_.isPerspectiveCamera&&(_.fov=ys*2*Math.atan(1/_.projectionMatrix.elements[5]),_.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(_){l=_,f!==null&&(f.fixedFoveation=_),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=_)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let I=null;function $(_,U){if(h=U.getViewerPose(c||r),m=U,h!==null){const X=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Q=!1;X.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let ut=0;ut<X.length;ut++){const xt=X[ut];let Mt=null;if(d!==null)Mt=d.getViewport(xt);else{const ct=u.getViewSubImage(f,xt);Mt=ct.viewport,ut===0&&(t.setRenderTargetTextures(y,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(y))}let rt=A[ut];rt===void 0&&(rt=new Dn,rt.layers.enable(ut),rt.viewport=new Te,A[ut]=rt),rt.matrix.fromArray(xt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(xt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ut===0&&(S.matrix.copy(rt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(rt)}const st=o.enabledFeatures;if(st&&st.includes("depth-sensing")){const ut=u.getDepthInformation(X[0]);ut&&ut.isValid&&ut.texture&&x.init(t,ut,o.renderState)}}for(let X=0;X<w.length;X++){const Q=M[X],st=w[X];Q!==null&&st!==void 0&&st.update(Q,U,c||r)}I&&I(_,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),m=null}const vt=new Ih;vt.setAnimationLoop($),this.setAnimationLoop=function(_){I=_},this.dispose=function(){}}}const go=new an,ev=new ee;function nv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function o(p,g,y,w,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=t.get(g),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,go.copy(M),go.x*=-1,go.y*=-1,go.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),p.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(go)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function iv(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const M=w.program;n.uniformBlockBinding(y,M)}function c(y,w){let M=o[y.id];M===void 0&&(m(y),M=h(y),o[y.id]=M,y.addEventListener("dispose",p));const L=w.program;n.updateUBOMapping(y,L);const R=t.render.frame;s[y.id]!==R&&(f(y),s[y.id]=R)}function h(y){const w=u();y.__bindingPointIndex=w;const M=i.createBuffer(),L=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const w=o[y.id],M=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,P=M.length;R<P;R++){const T=Array.isArray(M[R])?M[R]:[M[R]];for(let A=0,S=T.length;A<S;A++){const D=T[A];if(d(D,R,A,L)===!0){const Y=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let Z=0;for(let et=0;et<z.length;et++){const H=z[et],gt=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,Y+Z,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,Z),Z+=gt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,w,M,L){const R=y.value,P=w+"_"+M;if(L[P]===void 0)return typeof R=="number"||typeof R=="boolean"?L[P]=R:L[P]=R.clone(),!0;{const T=L[P];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return L[P]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function m(y){const w=y.uniforms;let M=0;const L=16;for(let P=0,T=w.length;P<T;P++){const A=Array.isArray(w[P])?w[P]:[w[P]];for(let S=0,D=A.length;S<D;S++){const Y=A[S],z=Array.isArray(Y.value)?Y.value:[Y.value];for(let Z=0,et=z.length;Z<et;Z++){const H=z[Z],gt=x(H),V=M%L,ot=V%gt.boundary,at=V+ot;M+=ot,at!==0&&L-at<gt.storage&&(M+=L-at),Y.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=gt.storage}}}const R=M%L;return R>0&&(M+=L-R),y.__size=M,y.__cache={},this}function x(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){const w=y.target;w.removeEventListener("dispose",p);const M=r.indexOf(w.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(o[w.id]),delete o[w.id],delete s[w.id]}function g(){for(const y in o)i.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:l,update:c,dispose:g}}class ov{constructor(t={}){const{canvas:e=qd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const m=new Uint32Array(4),x=new Int32Array(4);let p=null,g=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=zi,this.toneMappingExposure=1;const M=this;let L=!1,R=0,P=0,T=null,A=-1,S=null;const D=new Te,Y=new Te;let z=null;const Z=new Kt(0);let et=0,H=e.width,gt=e.height,V=1,ot=null,at=null;const I=new Te(0,0,H,gt),$=new Te(0,0,H,gt);let vt=!1;const _=new ua;let U=!1,X=!1;const Q=new ee,st=new ee,ut=new W,xt=new Te,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ct(){return T===null?V:1}let B=n;function It(N,ft){return e.getContext(N,ft)}try{const N={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),B===null){const ft="webgl2";if(B=It(ft,N),B===null)throw It(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Et,Ft,G,lt,C,E,b,O,q,v,k,tt,mt,bt,Ut,yt,Ct,nt,it,ht,Lt,Wt,Vt,F;function Rt(){Et=new cg(B),Et.init(),Wt=new Zx(B,Et),Ft=new ig(B,Et,t,Wt),G=new Wx(B,Et),Ft.reverseDepthBuffer&&f&&G.buffers.depth.setReversed(!0),lt=new fg(B),C=new Px,E=new Yx(B,Et,G,C,Ft,Wt,lt),b=new sg(M),O=new lg(M),q=new _p(B),Vt=new eg(B,q),v=new ug(B,q,lt,Vt),k=new pg(B,v,q,lt),it=new dg(B,Ft,E),yt=new og(C),tt=new Rx(M,b,O,Et,Ft,Vt,yt),mt=new nv(M,C),bt=new Ix,Ut=new Ox(Et),nt=new tg(M,b,O,G,k,d,l),Ct=new Hx(M,k,Ft),F=new iv(B,lt,Ft,G),ht=new ng(B,Et,lt),Lt=new hg(B,Et,lt),lt.programs=tt.programs,M.capabilities=Ft,M.extensions=Et,M.properties=C,M.renderLists=bt,M.shadowMap=Ct,M.state=G,M.info=lt}Rt();const _t=new tv(M,B);this.xr=_t,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const N=Et.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Et.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(H,gt,!1))},this.getSize=function(N){return N.set(H,gt)},this.setSize=function(N,ft,St=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=N,gt=ft,e.width=Math.floor(N*V),e.height=Math.floor(ft*V),St===!0&&(e.style.width=N+"px",e.style.height=ft+"px"),this.setViewport(0,0,N,ft)},this.getDrawingBufferSize=function(N){return N.set(H*V,gt*V).floor()},this.setDrawingBufferSize=function(N,ft,St){H=N,gt=ft,V=St,e.width=Math.floor(N*St),e.height=Math.floor(ft*St),this.setViewport(0,0,N,ft)},this.getCurrentViewport=function(N){return N.copy(D)},this.getViewport=function(N){return N.copy(I)},this.setViewport=function(N,ft,St,At){N.isVector4?I.set(N.x,N.y,N.z,N.w):I.set(N,ft,St,At),G.viewport(D.copy(I).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,ft,St,At){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,ft,St,At),G.scissor(Y.copy($).multiplyScalar(V).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(N){G.setScissorTest(vt=N)},this.setOpaqueSort=function(N){ot=N},this.setTransparentSort=function(N){at=N},this.getClearColor=function(N){return N.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(N=!0,ft=!0,St=!0){let At=0;if(N){let dt=!1;if(T!==null){const Ht=T.texture.format;dt=Ht===Pl||Ht===Rl||Ht===la}if(dt){const Ht=T.texture.type,Zt=Ht===xi||Ht===Oi||Ht===Qs||Ht===_s||Ht===El||Ht===Tl,Qt=nt.getClearColor(),te=nt.getClearAlpha(),ae=Qt.r,K=Qt.g,j=Qt.b;Zt?(m[0]=ae,m[1]=K,m[2]=j,m[3]=te,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=ae,x[1]=K,x[2]=j,x[3]=te,B.clearBufferiv(B.COLOR,0,x))}else At|=B.COLOR_BUFFER_BIT}ft&&(At|=B.DEPTH_BUFFER_BIT),St&&(At|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),bt.dispose(),Ut.dispose(),C.dispose(),b.dispose(),O.dispose(),k.dispose(),Vt.dispose(),F.dispose(),tt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Mi),_t.removeEventListener("sessionend",Yn),_n.stop()};function Pt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const N=lt.autoReset,ft=Ct.enabled,St=Ct.autoUpdate,At=Ct.needsUpdate,dt=Ct.type;Rt(),lt.autoReset=N,Ct.enabled=ft,Ct.autoUpdate=St,Ct.needsUpdate=At,Ct.type=dt}function kt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Gt(N){const ft=N.target;ft.removeEventListener("dispose",Gt),Ce(ft)}function Ce(N){Pe(N),C.remove(N)}function Pe(N){const ft=C.get(N).programs;ft!==void 0&&(ft.forEach(function(St){tt.releaseProgram(St)}),N.isShaderMaterial&&tt.releaseShaderCache(N))}this.renderBufferDirect=function(N,ft,St,At,dt,Ht){ft===null&&(ft=Mt);const Zt=dt.isMesh&&dt.matrixWorld.determinant()<0,Qt=Fo(N,ft,St,At,dt);G.setMaterial(At,Zt);let te=St.index,ae=1;if(At.wireframe===!0){if(te=v.getWireframeAttribute(St),te===void 0)return;ae=2}const K=St.drawRange,j=St.attributes.position;let J=K.start*ae,wt=(K.start+K.count)*ae;Ht!==null&&(J=Math.max(J,Ht.start*ae),wt=Math.min(wt,(Ht.start+Ht.count)*ae)),te!==null?(J=Math.max(J,0),wt=Math.min(wt,te.count)):j!=null&&(J=Math.max(J,0),wt=Math.min(wt,j.count));const Nt=wt-J;if(Nt<0||Nt===1/0)return;Vt.setup(dt,At,Qt,St,te);let Xt,qt=ht;if(te!==null&&(Xt=q.get(te),qt=Lt,qt.setIndex(Xt)),dt.isMesh)At.wireframe===!0?(G.setLineWidth(At.wireframeLinewidth*ct()),qt.setMode(B.LINES)):qt.setMode(B.TRIANGLES);else if(dt.isLine){let Bt=At.linewidth;Bt===void 0&&(Bt=1),G.setLineWidth(Bt*ct()),dt.isLineSegments?qt.setMode(B.LINES):dt.isLineLoop?qt.setMode(B.LINE_LOOP):qt.setMode(B.LINE_STRIP)}else dt.isPoints?qt.setMode(B.POINTS):dt.isSprite&&qt.setMode(B.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)qt.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))qt.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{const Bt=dt._multiDrawStarts,me=dt._multiDrawCounts,le=dt._multiDrawCount,un=te?q.get(te).bytesPerElement:1,Wi=C.get(At).currentProgram.getUniforms();for(let hn=0;hn<le;hn++)Wi.setValue(B,"_gl_DrawID",hn),qt.render(Bt[hn]/un,me[hn])}else if(dt.isInstancedMesh)qt.renderInstances(J,Nt,dt.count);else if(St.isInstancedBufferGeometry){const Bt=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,me=Math.min(St.instanceCount,Bt);qt.renderInstances(J,Nt,me)}else qt.render(J,Nt)};function re(N,ft,St){N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=Pn,N.needsUpdate=!0,gn(N,ft,St),N.side=so,N.needsUpdate=!0,gn(N,ft,St),N.side=$e):gn(N,ft,St)}this.compile=function(N,ft,St=null){St===null&&(St=N),g=Ut.get(St),g.init(ft),w.push(g),St.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ft.layers)&&(g.pushLight(dt),dt.castShadow&&g.pushShadow(dt))}),N!==St&&N.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ft.layers)&&(g.pushLight(dt),dt.castShadow&&g.pushShadow(dt))}),g.setupLights();const At=new Set;return N.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;const Ht=dt.material;if(Ht)if(Array.isArray(Ht))for(let Zt=0;Zt<Ht.length;Zt++){const Qt=Ht[Zt];re(Qt,St,dt),At.add(Qt)}else re(Ht,St,dt),At.add(Ht)}),w.pop(),g=null,At},this.compileAsync=function(N,ft,St=null){const At=this.compile(N,ft,St);return new Promise(dt=>{function Ht(){if(At.forEach(function(Zt){C.get(Zt).currentProgram.isReady()&&At.delete(Zt)}),At.size===0){dt(N);return}setTimeout(Ht,10)}Et.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ze=null;function Ke(N){Ze&&Ze(N)}function Mi(){_n.stop()}function Yn(){_n.start()}const _n=new Ih;_n.setAnimationLoop(Ke),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(N){Ze=N,_t.setAnimationLoop(N),N===null?_n.stop():_n.start()},_t.addEventListener("sessionstart",Mi),_t.addEventListener("sessionend",Yn),this.render=function(N,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(ft),ft=_t.getCamera()),N.isScene===!0&&N.onBeforeRender(M,N,ft,T),g=Ut.get(N,w.length),g.init(ft),w.push(g),st.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),_.setFromProjectionMatrix(st),X=this.localClippingEnabled,U=yt.init(this.clippingPlanes,X),p=bt.get(N,y.length),p.init(),y.push(p),_t.enabled===!0&&_t.isPresenting===!0){const Ht=M.xr.getDepthSensingMesh();Ht!==null&&lo(Ht,ft,-1/0,M.sortObjects)}lo(N,ft,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ot,at),rt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,rt&&nt.addToRenderList(p,N),this.info.render.frame++,U===!0&&yt.beginShadows();const St=g.state.shadowsArray;Ct.render(St,N,ft),U===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const At=p.opaque,dt=p.transmissive;if(g.setupLights(),ft.isArrayCamera){const Ht=ft.cameras;if(dt.length>0)for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const te=Ht[Zt];co(At,dt,N,te)}rt&&nt.render(N);for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const te=Ht[Zt];qi(p,N,te,te.viewport)}}else dt.length>0&&co(At,dt,N,ft),rt&&nt.render(N),qi(p,N,ft);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(M,N,ft),Vt.resetDefaultState(),A=-1,S=null,w.pop(),w.length>0?(g=w[w.length-1],U===!0&&yt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function lo(N,ft,St,At){if(N.visible===!1)return;if(N.layers.test(ft.layers)){if(N.isGroup)St=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ft);else if(N.isLight)g.pushLight(N),N.castShadow&&g.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||_.intersectsSprite(N)){At&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(st);const Zt=k.update(N),Qt=N.material;Qt.visible&&p.push(N,Zt,Qt,St,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||_.intersectsObject(N))){const Zt=k.update(N),Qt=N.material;if(At&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),xt.copy(Zt.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(st)),Array.isArray(Qt)){const te=Zt.groups;for(let ae=0,K=te.length;ae<K;ae++){const j=te[ae],J=Qt[j.materialIndex];J&&J.visible&&p.push(N,Zt,J,St,xt.z,j)}}else Qt.visible&&p.push(N,Zt,Qt,St,xt.z,null)}}const Ht=N.children;for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++)lo(Ht[Zt],ft,St,At)}function qi(N,ft,St,At){const dt=N.opaque,Ht=N.transmissive,Zt=N.transparent;g.setupLightsView(St),U===!0&&yt.setGlobalState(M.clippingPlanes,St),At&&G.viewport(D.copy(At)),dt.length>0&&Hi(dt,ft,St),Ht.length>0&&Hi(Ht,ft,St),Zt.length>0&&Hi(Zt,ft,St),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function co(N,ft,St,At){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[At.id]===void 0&&(g.state.transmissionRenderTarget[At.id]=new vi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Vi:xi,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const Ht=g.state.transmissionRenderTarget[At.id],Zt=At.viewport||D;Ht.setSize(Zt.z,Zt.w);const Qt=M.getRenderTarget();M.setRenderTarget(Ht),M.getClearColor(Z),et=M.getClearAlpha(),et<1&&M.setClearColor(16777215,.5),M.clear(),rt&&nt.render(St);const te=M.toneMapping;M.toneMapping=zi;const ae=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),g.setupLightsView(At),U===!0&&yt.setGlobalState(M.clippingPlanes,At),Hi(N,St,At),E.updateMultisampleRenderTarget(Ht),E.updateRenderTargetMipmap(Ht),Et.has("WEBGL_multisampled_render_to_texture")===!1){let K=!1;for(let j=0,J=ft.length;j<J;j++){const wt=ft[j],Nt=wt.object,Xt=wt.geometry,qt=wt.material,Bt=wt.group;if(qt.side===$e&&Nt.layers.test(At.layers)){const me=qt.side;qt.side=Pn,qt.needsUpdate=!0,zo(Nt,St,At,Xt,qt,Bt),qt.side=me,qt.needsUpdate=!0,K=!0}}K===!0&&(E.updateMultisampleRenderTarget(Ht),E.updateRenderTargetMipmap(Ht))}M.setRenderTarget(Qt),M.setClearColor(Z,et),ae!==void 0&&(At.viewport=ae),M.toneMapping=te}function Hi(N,ft,St){const At=ft.isScene===!0?ft.overrideMaterial:null;for(let dt=0,Ht=N.length;dt<Ht;dt++){const Zt=N[dt],Qt=Zt.object,te=Zt.geometry,ae=At===null?Zt.material:At,K=Zt.group;Qt.layers.test(St.layers)&&zo(Qt,ft,St,te,ae,K)}}function zo(N,ft,St,At,dt,Ht){N.onBeforeRender(M,ft,St,At,dt,Ht),N.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),dt.onBeforeRender(M,ft,St,At,N,Ht),dt.transparent===!0&&dt.side===$e&&dt.forceSinglePass===!1?(dt.side=Pn,dt.needsUpdate=!0,M.renderBufferDirect(St,ft,At,dt,N,Ht),dt.side=so,dt.needsUpdate=!0,M.renderBufferDirect(St,ft,At,dt,N,Ht),dt.side=$e):M.renderBufferDirect(St,ft,At,dt,N,Ht),N.onAfterRender(M,ft,St,At,dt,Ht)}function gn(N,ft,St){ft.isScene!==!0&&(ft=Mt);const At=C.get(N),dt=g.state.lights,Ht=g.state.shadowsArray,Zt=dt.state.version,Qt=tt.getParameters(N,dt.state,Ht,ft,St),te=tt.getProgramCacheKey(Qt);let ae=At.programs;At.environment=N.isMeshStandardMaterial?ft.environment:null,At.fog=ft.fog,At.envMap=(N.isMeshStandardMaterial?O:b).get(N.envMap||At.environment),At.envMapRotation=At.environment!==null&&N.envMap===null?ft.environmentRotation:N.envMapRotation,ae===void 0&&(N.addEventListener("dispose",Gt),ae=new Map,At.programs=ae);let K=ae.get(te);if(K!==void 0){if(At.currentProgram===K&&At.lightsStateVersion===Zt)return No(N,Qt),K}else Qt.uniforms=tt.getUniforms(N),N.onBeforeCompile(Qt,M),K=tt.acquireProgram(Qt,te),ae.set(te,K),At.uniforms=Qt.uniforms;const j=At.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(j.clippingPlanes=yt.uniform),No(N,Qt),At.needsLights=zn(N),At.lightsStateVersion=Zt,At.needsLights&&(j.ambientLightColor.value=dt.state.ambient,j.lightProbe.value=dt.state.probe,j.directionalLights.value=dt.state.directional,j.directionalLightShadows.value=dt.state.directionalShadow,j.spotLights.value=dt.state.spot,j.spotLightShadows.value=dt.state.spotShadow,j.rectAreaLights.value=dt.state.rectArea,j.ltc_1.value=dt.state.rectAreaLTC1,j.ltc_2.value=dt.state.rectAreaLTC2,j.pointLights.value=dt.state.point,j.pointLightShadows.value=dt.state.pointShadow,j.hemisphereLights.value=dt.state.hemi,j.directionalShadowMap.value=dt.state.directionalShadowMap,j.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,j.spotShadowMap.value=dt.state.spotShadowMap,j.spotLightMatrix.value=dt.state.spotLightMatrix,j.spotLightMap.value=dt.state.spotLightMap,j.pointShadowMap.value=dt.state.pointShadowMap,j.pointShadowMatrix.value=dt.state.pointShadowMatrix),At.currentProgram=K,At.uniformsList=null,K}function Zn(N){if(N.uniformsList===null){const ft=N.currentProgram.getUniforms();N.uniformsList=$r.seqWithValue(ft.seq,N.uniforms)}return N.uniformsList}function No(N,ft){const St=C.get(N);St.outputColorSpace=ft.outputColorSpace,St.batching=ft.batching,St.batchingColor=ft.batchingColor,St.instancing=ft.instancing,St.instancingColor=ft.instancingColor,St.instancingMorph=ft.instancingMorph,St.skinning=ft.skinning,St.morphTargets=ft.morphTargets,St.morphNormals=ft.morphNormals,St.morphColors=ft.morphColors,St.morphTargetsCount=ft.morphTargetsCount,St.numClippingPlanes=ft.numClippingPlanes,St.numIntersection=ft.numClipIntersection,St.vertexAlphas=ft.vertexAlphas,St.vertexTangents=ft.vertexTangents,St.toneMapping=ft.toneMapping}function Fo(N,ft,St,At,dt){ft.isScene!==!0&&(ft=Mt),E.resetTextureUnits();const Ht=ft.fog,Zt=At.isMeshStandardMaterial?ft.environment:null,Qt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:bs,te=(At.isMeshStandardMaterial?O:b).get(At.envMap||Zt),ae=At.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,K=!!St.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),j=!!St.morphAttributes.position,J=!!St.morphAttributes.normal,wt=!!St.morphAttributes.color;let Nt=zi;At.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Nt=M.toneMapping);const Xt=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,qt=Xt!==void 0?Xt.length:0,Bt=C.get(At),me=g.state.lights;if(U===!0&&(X===!0||N!==S)){const fn=N===S&&At.id===A;yt.setState(At,N,fn)}let le=!1;At.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==me.state.version||Bt.outputColorSpace!==Qt||dt.isBatchedMesh&&Bt.batching===!1||!dt.isBatchedMesh&&Bt.batching===!0||dt.isBatchedMesh&&Bt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Bt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Bt.instancing===!1||!dt.isInstancedMesh&&Bt.instancing===!0||dt.isSkinnedMesh&&Bt.skinning===!1||!dt.isSkinnedMesh&&Bt.skinning===!0||dt.isInstancedMesh&&Bt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Bt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Bt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Bt.instancingMorph===!1&&dt.morphTexture!==null||Bt.envMap!==te||At.fog===!0&&Bt.fog!==Ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==yt.numPlanes||Bt.numIntersection!==yt.numIntersection)||Bt.vertexAlphas!==ae||Bt.vertexTangents!==K||Bt.morphTargets!==j||Bt.morphNormals!==J||Bt.morphColors!==wt||Bt.toneMapping!==Nt||Bt.morphTargetsCount!==qt)&&(le=!0):(le=!0,Bt.__version=At.version);let un=Bt.currentProgram;le===!0&&(un=gn(At,ft,dt));let Wi=!1,hn=!1,Xi=!1;const Fe=un.getUniforms(),Nn=Bt.uniforms;if(G.useProgram(un.program)&&(Wi=!0,hn=!0,Xi=!0),At.id!==A&&(A=At.id,hn=!0),Wi||S!==N){G.buffers.depth.getReversed()?(Q.copy(N.projectionMatrix),Gd(Q),Wd(Q),Fe.setValue(B,"projectionMatrix",Q)):Fe.setValue(B,"projectionMatrix",N.projectionMatrix),Fe.setValue(B,"viewMatrix",N.matrixWorldInverse);const ni=Fe.map.cameraPosition;ni!==void 0&&ni.setValue(B,ut.setFromMatrixPosition(N.matrixWorld)),Ft.logarithmicDepthBuffer&&Fe.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&Fe.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),S!==N&&(S=N,hn=!0,Xi=!0)}if(dt.isSkinnedMesh){Fe.setOptional(B,dt,"bindMatrix"),Fe.setOptional(B,dt,"bindMatrixInverse");const fn=dt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Fe.setValue(B,"boneTexture",fn.boneTexture,E))}dt.isBatchedMesh&&(Fe.setOptional(B,dt,"batchingTexture"),Fe.setValue(B,"batchingTexture",dt._matricesTexture,E),Fe.setOptional(B,dt,"batchingIdTexture"),Fe.setValue(B,"batchingIdTexture",dt._indirectTexture,E),Fe.setOptional(B,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Fe.setValue(B,"batchingColorTexture",dt._colorsTexture,E));const Fn=St.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&it.update(dt,St,un),(hn||Bt.receiveShadow!==dt.receiveShadow)&&(Bt.receiveShadow=dt.receiveShadow,Fe.setValue(B,"receiveShadow",dt.receiveShadow)),At.isMeshGouraudMaterial&&At.envMap!==null&&(Nn.envMap.value=te,Nn.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),At.isMeshStandardMaterial&&At.envMap===null&&ft.environment!==null&&(Nn.envMapIntensity.value=ft.environmentIntensity),hn&&(Fe.setValue(B,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&Gi(Nn,Xi),Ht&&At.fog===!0&&mt.refreshFogUniforms(Nn,Ht),mt.refreshMaterialUniforms(Nn,At,V,gt,g.state.transmissionRenderTarget[N.id]),$r.upload(B,Zn(Bt),Nn,E)),At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&($r.upload(B,Zn(Bt),Nn,E),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&Fe.setValue(B,"center",dt.center),Fe.setValue(B,"modelViewMatrix",dt.modelViewMatrix),Fe.setValue(B,"normalMatrix",dt.normalMatrix),Fe.setValue(B,"modelMatrix",dt.matrixWorld),At.isShaderMaterial||At.isRawShaderMaterial){const fn=At.uniformsGroups;for(let ni=0,ii=fn.length;ni<ii;ni++){const tc=fn[ni];F.update(tc,un),F.bind(tc,un)}}return un}function Gi(N,ft){N.ambientLightColor.needsUpdate=ft,N.lightProbe.needsUpdate=ft,N.directionalLights.needsUpdate=ft,N.directionalLightShadows.needsUpdate=ft,N.pointLights.needsUpdate=ft,N.pointLightShadows.needsUpdate=ft,N.spotLights.needsUpdate=ft,N.spotLightShadows.needsUpdate=ft,N.rectAreaLights.needsUpdate=ft,N.hemisphereLights.needsUpdate=ft}function zn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,ft,St){C.get(N.texture).__webglTexture=ft,C.get(N.depthTexture).__webglTexture=St;const At=C.get(N);At.__hasExternalTextures=!0,At.__autoAllocateDepthBuffer=St===void 0,At.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),At.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,ft){const St=C.get(N);St.__webglFramebuffer=ft,St.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(N,ft=0,St=0){T=N,R=ft,P=St;let At=!0,dt=null,Ht=!1,Zt=!1;if(N){const te=C.get(N);if(te.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(B.FRAMEBUFFER,null),At=!1;else if(te.__webglFramebuffer===void 0)E.setupRenderTarget(N);else if(te.__hasExternalTextures)E.rebindTextures(N,C.get(N.texture).__webglTexture,C.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const j=N.depthTexture;if(te.__boundDepthTexture!==j){if(j!==null&&C.has(j)&&(N.width!==j.image.width||N.height!==j.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(N)}}const ae=N.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Zt=!0);const K=C.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(K[ft])?dt=K[ft][St]:dt=K[ft],Ht=!0):N.samples>0&&E.useMultisampledRTT(N)===!1?dt=C.get(N).__webglMultisampledFramebuffer:Array.isArray(K)?dt=K[St]:dt=K,D.copy(N.viewport),Y.copy(N.scissor),z=N.scissorTest}else D.copy(I).multiplyScalar(V).floor(),Y.copy($).multiplyScalar(V).floor(),z=vt;if(G.bindFramebuffer(B.FRAMEBUFFER,dt)&&At&&G.drawBuffers(N,dt),G.viewport(D),G.scissor(Y),G.setScissorTest(z),Ht){const te=C.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ft,te.__webglTexture,St)}else if(Zt){const te=C.get(N.texture),ae=ft||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,te.__webglTexture,St||0,ae)}A=-1},this.readRenderTargetPixels=function(N,ft,St,At,dt,Ht,Zt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=C.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Zt!==void 0&&(Qt=Qt[Zt]),Qt){G.bindFramebuffer(B.FRAMEBUFFER,Qt);try{const te=N.texture,ae=te.format,K=te.type;if(!Ft.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(K)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=N.width-At&&St>=0&&St<=N.height-dt&&B.readPixels(ft,St,At,dt,Wt.convert(ae),Wt.convert(K),Ht)}finally{const te=T!==null?C.get(T).__webglFramebuffer:null;G.bindFramebuffer(B.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(N,ft,St,At,dt,Ht,Zt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=C.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Zt!==void 0&&(Qt=Qt[Zt]),Qt){const te=N.texture,ae=te.format,K=te.type;if(!Ft.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(K))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=N.width-At&&St>=0&&St<=N.height-dt){G.bindFramebuffer(B.FRAMEBUFFER,Qt);const j=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,j),B.bufferData(B.PIXEL_PACK_BUFFER,Ht.byteLength,B.STREAM_READ),B.readPixels(ft,St,At,dt,Wt.convert(ae),Wt.convert(K),0);const J=T!==null?C.get(T).__webglFramebuffer:null;G.bindFramebuffer(B.FRAMEBUFFER,J);const wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hd(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,j),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ht),B.deleteBuffer(j),B.deleteSync(wt),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,ft=null,St=0){N.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,N=arguments[1]);const At=Math.pow(2,-St),dt=Math.floor(N.image.width*At),Ht=Math.floor(N.image.height*At),Zt=ft!==null?ft.x:0,Qt=ft!==null?ft.y:0;E.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,St,0,0,Zt,Qt,dt,Ht),G.unbindTexture()},this.copyTextureToTexture=function(N,ft,St=null,At=null,dt=0){N.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),At=arguments[0]||null,N=arguments[1],ft=arguments[2],dt=arguments[3]||0,St=null);let Ht,Zt,Qt,te,ae,K,j,J,wt;const Nt=N.isCompressedTexture?N.mipmaps[dt]:N.image;St!==null?(Ht=St.max.x-St.min.x,Zt=St.max.y-St.min.y,Qt=St.isBox3?St.max.z-St.min.z:1,te=St.min.x,ae=St.min.y,K=St.isBox3?St.min.z:0):(Ht=Nt.width,Zt=Nt.height,Qt=Nt.depth||1,te=0,ae=0,K=0),At!==null?(j=At.x,J=At.y,wt=At.z):(j=0,J=0,wt=0);const Xt=Wt.convert(ft.format),qt=Wt.convert(ft.type);let Bt;ft.isData3DTexture?(E.setTexture3D(ft,0),Bt=B.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(E.setTexture2DArray(ft,0),Bt=B.TEXTURE_2D_ARRAY):(E.setTexture2D(ft,0),Bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ft.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ft.unpackAlignment);const me=B.getParameter(B.UNPACK_ROW_LENGTH),le=B.getParameter(B.UNPACK_IMAGE_HEIGHT),un=B.getParameter(B.UNPACK_SKIP_PIXELS),Wi=B.getParameter(B.UNPACK_SKIP_ROWS),hn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,te),B.pixelStorei(B.UNPACK_SKIP_ROWS,ae),B.pixelStorei(B.UNPACK_SKIP_IMAGES,K);const Xi=N.isDataArrayTexture||N.isData3DTexture,Fe=ft.isDataArrayTexture||ft.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Nn=C.get(N),Fn=C.get(ft),fn=C.get(Nn.__renderTarget),ni=C.get(Fn.__renderTarget);G.bindFramebuffer(B.READ_FRAMEBUFFER,fn.__webglFramebuffer),G.bindFramebuffer(B.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Qt;ii++)Xi&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,C.get(N).__webglTexture,dt,K+ii),N.isDepthTexture?(Fe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,C.get(ft).__webglTexture,dt,wt+ii),B.blitFramebuffer(te,ae,Ht,Zt,j,J,Ht,Zt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Fe?B.copyTexSubImage3D(Bt,dt,j,J,wt+ii,te,ae,Ht,Zt):B.copyTexSubImage2D(Bt,dt,j,J,wt+ii,te,ae,Ht,Zt);G.bindFramebuffer(B.READ_FRAMEBUFFER,null),G.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fe?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Bt,dt,j,J,wt,Ht,Zt,Qt,Xt,qt,Nt.data):ft.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,dt,j,J,wt,Ht,Zt,Qt,Xt,Nt.data):B.texSubImage3D(Bt,dt,j,J,wt,Ht,Zt,Qt,Xt,qt,Nt):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,dt,j,J,Ht,Zt,Xt,qt,Nt.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,dt,j,J,Nt.width,Nt.height,Xt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,dt,j,J,Ht,Zt,Xt,qt,Nt);B.pixelStorei(B.UNPACK_ROW_LENGTH,me),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),B.pixelStorei(B.UNPACK_SKIP_PIXELS,un),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,hn),dt===0&&ft.generateMipmaps&&B.generateMipmap(Bt),G.unbindTexture()},this.copyTextureToTexture3D=function(N,ft,St=null,At=null,dt=0){return N.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),St=arguments[0]||null,At=arguments[1]||null,N=arguments[2],ft=arguments[3],dt=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,ft,St,At,dt)},this.initRenderTarget=function(N){C.get(N).__webglFramebuffer===void 0&&E.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?E.setTextureCube(N,0):N.isData3DTexture?E.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?E.setTexture2DArray(N,0):E.setTexture2D(N,0),G.unbindTexture()},this.resetState=function(){R=0,P=0,T=null,G.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class zl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const tu=new W,eu=new Te,nu=new Te,sv=new W,iu=new ee,Pr=new W,Qa=new qn,ou=new ee,t0=new Il;class rv extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oc,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pr),this.boundingBox.expandByPoint(Pr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pr),this.boundingSphere.expandByPoint(Pr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(o),t.ray.intersectsSphere(Qa)!==!1&&(ou.copy(o).invert(),t0.copy(t.ray).applyMatrix4(ou),!(this.boundingBox!==null&&t0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,t0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,o=e.count;n<o;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,o=this.geometry;eu.fromBufferAttribute(o.attributes.skinIndex,t),nu.fromBufferAttribute(o.attributes.skinWeight,t),tu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=nu.getComponent(s);if(r!==0){const a=eu.getComponent(s);iu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sv.copy(tu).applyMatrix4(iu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Fh extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fi extends xn{constructor(t=null,e=1,n=1,o,s,r,a,l,c=Bn,h=Bn,u,f){super(null,r,a,l,c,h,o,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const su=new ee,av=new ee;class Fl{constructor(t=[],e=[]){this.uuid=ro(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:av;su.multiplyMatrices(a,e[s]),su.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new Fl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Fi(e,t,t,Sn,kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const o=this.bones[e];if(o.name===t)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,o=t.bones.length;n<o;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Fh),this.bones.push(r),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let o=0,s=e.length;o<s;o++){const r=e[o];t.bones.push(r.uuid);const a=n[o];t.boneInverses.push(a.toArray())}return t}}class al extends ie{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jo=new ee,ru=new ee,Lr=[],au=new ei,lv=new ee,Us=new Ie,zs=new qn;class To extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new al(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,lv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),au.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union(au)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),zs.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Jo),ru.multiplyMatrices(n,Jo),Us.matrixWorld=ru,Us.raycast(t,Lr);for(let r=0,a=Lr.length;r<a;r++){const l=Lr[r];l.instanceId=s,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(o*this.count),o,this.count,Cl,kn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function e0(i,t){return i-t}function cv(i,t){return i.z-t.z}function uv(i,t){return t.z-i.z}class hv{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,o){const s=this.pool,r=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const a=s[this.index];r.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=o}reset(){this.list.length=0,this.index=0}}const In=new ee,fv=new Kt(1,1,1),n0=new ua,Ir=new ei,xo=new qn,Ns=new W,lu=new W,dv=new W,i0=new hv,wn=new Ie,Dr=[];function pv(i,t,e=0){const n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){const o=i.count;for(let s=0;s<o;s++)for(let r=0;r<n;r++)t.setComponent(s+e,r,i.getComponent(s,r))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function vo(i,t){if(i.constructor!==t.constructor){const e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{const e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}class Oh extends Ie{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,o){super(new Ee,o),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Fi(e,t,t,Sn,kn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Fi(e,t,t,la,Oi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Fi(e,t,t,Sn,kn);n.colorSpace=Ae.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,o=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in t.attributes){const r=t.getAttribute(s),{array:a,itemSize:l,normalized:c}=r,h=new a.constructor(n*l),u=new ie(h,l,c);e.setAttribute(s,u)}if(t.getIndex()!==null){const s=n>65535?new Uint32Array(o):new Uint16Array(o);e.setIndex(new ie(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const o=t.getAttribute(n),s=e.getAttribute(n);if(o.itemSize!==s.itemSize||o.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingBoxAt(s,Ir).applyMatrix4(In),t.union(Ir)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingSphereAt(s,xo).applyMatrix4(In),t.union(xo)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let o=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(e0),o=this._availableInstanceIds.shift(),this._instanceInfo[o]=n):(o=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;In.identity().toArray(s.image.data,o*16),s.needsUpdate=!0;const r=this._colorsTexture;return r&&(fv.toArray(r.image.data,o*4),r.needsUpdate=!0),this._visibilityChanged=!0,o}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const o={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;o.vertexStart=this._nextVertexStart,o.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const r=t.getIndex();if(r!==null&&(o.indexStart=this._nextIndexStart,o.reservedIndexCount=n===-1?r.count:n),o.indexStart!==-1&&o.indexStart+o.reservedIndexCount>this._maxIndexCount||o.vertexStart+o.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(e0),l=this._availableGeometryIds.shift(),s[l]=o):(l=this._geometryCount,this._geometryCount++,s.push(o)),this.setGeometryAt(l,t),this._nextIndexStart=o.indexStart+o.reservedIndexCount,this._nextVertexStart=o.vertexStart+o.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,o=n.getIndex()!==null,s=n.getIndex(),r=e.getIndex(),a=this._geometryInfo[t];if(o&&r.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const h in n.attributes){const u=e.getAttribute(h),f=n.getAttribute(h);pv(u,f,l);const d=u.itemSize;for(let m=u.count,x=c;m<x;m++){const p=l+m;for(let g=0;g<d;g++)f.setComponent(p,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(o){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<r.count;f++)s.setX(h+f,l+r.getX(f));for(let f=r.count,d=u;f<d;f++)s.setX(h+f,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=o?a.indexStart:a.vertexStart,a.count=o?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let o=0,s=n.length;o<s;o++)n[o].geometryIndex===t&&this.deleteInstance(o);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0;const n=this._geometryInfo,o=n.map((r,a)=>a).sort((r,a)=>n[r].vertexStart-n[a].vertexStart),s=this.geometry;for(let r=0,a=n.length;r<a;r++){const l=o[r],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==e){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=s.index,m=d.array,x=t-u;for(let p=h;p<h+f;p++)m[p]=m[p]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){const{vertexStart:h,reservedVertexCount:u}=c,f=s.attributes;for(const d in f){const m=f[d],{array:x,itemSize:p}=m;x.copyWithin(t*p,h*p,(h+u)*p),m.addUpdateRange(t*p,u*p)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingBox===null){const s=new ei,r=n.index,a=n.attributes.position;for(let l=o.start,c=o.start+o.count;l<c;l++){let h=l;r&&(h=r.getX(h)),s.expandByPoint(Ns.fromBufferAttribute(a,h))}o.boundingBox=s}return e.copy(o.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingSphere===null){const s=new qn;this.getBoundingBoxAt(t,Ir),Ir.getCenter(s.center);const r=n.index,a=n.attributes.position;let l=0;for(let c=o.start,h=o.start+o.count;c<h;c++){let u=c;r&&(u=r.getX(u)),Ns.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(Ns))}s.radius=Math.sqrt(l),o.boundingSphere=s}return e.copy(o.boundingSphere),e}setMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture,s=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(s,t*16),o.needsUpdate=!0,this)}getMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(o,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,o=this._colorsTexture.image.data,s=this._instanceInfo;return t>=s.length||s[t].active===!1?this:(e.toArray(o,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const n=this._colorsTexture.image.data,o=this._instanceInfo;return t>=o.length||o[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){const n=this._instanceInfo,o=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=o.length||o[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(e0);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const o=new Int32Array(t),s=new Int32Array(t);vo(this._multiDrawCounts,o),vo(this._multiDrawStarts,s),this._multiDrawCounts=o,this._multiDrawStarts=s,this._maxInstanceCount=t;const r=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;r.dispose(),this._initIndirectTexture(),vo(r.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),vo(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),vo(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ee,this._initializeGeometry(s));const r=this.geometry;s.index&&vo(s.index.array,r.index.array);for(const a in s.attributes)vo(s.attributes[a].array,r.attributes[a].array)}raycast(t,e){const n=this._instanceInfo,o=this._geometryInfo,s=this.matrixWorld,r=this.geometry;wn.material=this.material,wn.geometry.index=r.index,wn.geometry.attributes=r.attributes,wn.geometry.boundingBox===null&&(wn.geometry.boundingBox=new ei),wn.geometry.boundingSphere===null&&(wn.geometry.boundingSphere=new qn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=o[c];wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,wn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,wn.geometry.boundingBox),this.getBoundingSphereAt(c,wn.geometry.boundingSphere),wn.raycast(t,Dr);for(let u=0,f=Dr.length;u<f;u++){const d=Dr[u];d.object=this,d.batchId=a,e.push(d)}Dr.length=0}wn.material=null,wn.geometry.index=null,wn.geometry.attributes={},wn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,o,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=o.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data;f&&(In.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),n0.setFromProjectionMatrix(In,t.coordinateSystem));let x=0;if(this.sortObjects){In.copy(this.matrixWorld).invert(),Ns.setFromMatrixPosition(n.matrixWorld).applyMatrix4(In),lu.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(In);for(let y=0,w=l.length;y<w;y++)if(l[y].visible&&l[y].active){const M=l[y].geometryIndex;this.getMatrixAt(y,In),this.getBoundingSphereAt(M,xo).applyMatrix4(In);let L=!1;if(f&&(L=!n0.intersectsSphere(xo)),!L){const R=u[M],P=dv.subVectors(xo.center,Ns).dot(lu);i0.push(R.start,R.count,P,y)}}const p=i0.list,g=this.customSort;g===null?p.sort(s.transparent?uv:cv):g.call(this,p,n);for(let y=0,w=p.length;y<w;y++){const M=p[y];c[x]=M.start*a,h[x]=M.count,m[x]=M.index,x++}i0.reset()}else for(let p=0,g=l.length;p<g;p++)if(l[p].visible&&l[p].active){const y=l[p].geometryIndex;let w=!1;if(f&&(this.getMatrixAt(p,In),this.getBoundingSphereAt(y,xo).applyMatrix4(In),w=!n0.intersectsSphere(xo)),!w){const M=u[y];c[x]=M.start*a,h[x]=M.count,m[x]=p,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,o,s,r){this.onBeforeRender(t,null,o,s,r)}}class mv extends Es{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cu=new ee,ll=new Il,Ur=new qn,zr=new W;class jr extends Ne{constructor(t=new Ee,e=new mv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(o),Ur.radius+=s,t.ray.intersectsSphere(Ur)===!1)return;cu.copy(o).invert(),ll.copy(t.ray).applyMatrix4(cu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=f,x=d;m<x;m++){const p=c.getX(m);zr.fromBufferAttribute(u,p),uu(zr,p,l,o,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=f,x=d;m<x;m++)zr.fromBufferAttribute(u,m),uu(zr,m,l,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function uu(i,t,e,n,o,s,r){const a=ll.distanceSqToPoint(i);if(a<e){const l=new W;ll.closestPointToPoint(i,l),l.applyMatrix4(n);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ol extends xn{constructor(t,e,n,o,s,r,a,l,c){super(t,e,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,d=(r-h)/f;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new Ot:new W);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,o=[],s=[],r=[],a=new W,l=new ee;for(let d=0;d<=t;d++){const m=d/t;o[d]=this.getTangentAt(m,new W)}s[0]=new W,r[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(sn(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(sn(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(o[m],d*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vl extends _i{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gv extends Vl{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let f=(r-s)/c-(a-s)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Nr=new W,o0=new kl,s0=new kl,r0=new kl;class xv extends _i{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new W){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%s]:(Nr.subVectors(o[0],o[1]).add(o[0]),c=Nr);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(Nr.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),o0.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),s0.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),r0.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(o0.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),s0.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),r0.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(o0.calc(l),s0.calc(l),r0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new W().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hu(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function vv(i,t){const e=1-i;return e*e*t}function _v(i,t){return 2*(1-i)*i*t}function Mv(i,t){return i*i*t}function Ys(i,t,e,n){return vv(i,t)+_v(i,e)+Mv(i,n)}function yv(i,t){const e=1-i;return e*e*e*t}function wv(i,t){const e=1-i;return 3*e*e*i*t}function Sv(i,t){return 3*(1-i)*i*i*t}function bv(i,t){return i*i*i*t}function Zs(i,t,e,n,o){return yv(i,t)+wv(i,e)+Sv(i,n)+bv(i,o)}class Vh extends _i{constructor(t=new Ot,e=new Ot,n=new Ot,o=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Ot){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Zs(t,o.x,s.x,r.x,a.x),Zs(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Av extends _i{constructor(t=new W,e=new W,n=new W,o=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new W){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Zs(t,o.x,s.x,r.x,a.x),Zs(t,o.y,s.y,r.y,a.y),Zs(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kh extends _i{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ev extends _i{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends _i{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ys(t,o.x,s.x,r.x),Ys(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tv extends _i{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ys(t,o.x,s.x,r.x),Ys(t,o.y,s.y,r.y),Ys(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(hu(a,l.x,c.x,h.x,u.x),hu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Ot().fromArray(o))}return this}}var cl=Object.freeze({__proto__:null,ArcCurve:gv,CatmullRomCurve3:xv,CubicBezierCurve:Vh,CubicBezierCurve3:Av,EllipseCurve:Vl,LineCurve:kh,LineCurve3:Ev,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Tv,SplineCurve:Bl});class Cv extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new cl[o.type]().fromJSON(o))}return this}}class ul extends Cv{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kh(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new Bh(this.currentPoint.clone(),new Ot(t,e),new Ot(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new Vh(this.currentPoint.clone(),new Ot(t,e),new Ot(n,o),new Ot(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const c=new Vl(t,e,n,o,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bi extends Ee{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=sn(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new W,f=new Ot,d=new W,m=new W,x=new W;let p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){const w=n+y*h*o,M=Math.sin(w),L=Math.cos(w);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*L,r.push(u.x,u.y,u.z),f.x=y/e,f.y=R/(t.length-1),a.push(f.x,f.y);const P=l[3*R+0]*M,T=l[3*R+1],A=l[3*R+0]*L;c.push(P,T,A)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){const M=w+y*t.length,L=M,R=M+t.length,P=M+t.length+1,T=M+1;s.push(L,R,T),s.push(P,T,R)}this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.points,t.segments,t.phiStart,t.phiLength)}}class ar extends Bi{constructor(t=1,e=1,n=4,o=8){const s=new ul;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new ar(t.radius,t.length,t.capSegments,t.radialSegments)}}class da extends Ee{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new W,h=new Ot;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*o;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends Ee{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],p=n/2;let g=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function y(){const M=new W,L=new W;let R=0;const P=(e-t)/n;for(let T=0;T<=s;T++){const A=[],S=T/s,D=S*(e-t)+t;for(let Y=0;Y<=o;Y++){const z=Y/o,Z=z*l+a,et=Math.sin(Z),H=Math.cos(Z);L.x=D*et,L.y=-S*n+p,L.z=D*H,u.push(L.x,L.y,L.z),M.set(et,P,H).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-S),A.push(m++)}x.push(A)}for(let T=0;T<o;T++)for(let A=0;A<s;A++){const S=x[A][T],D=x[A+1][T],Y=x[A+1][T+1],z=x[A][T+1];(t>0||A!==0)&&(h.push(S,D,z),R+=3),(e>0||A!==s-1)&&(h.push(D,Y,z),R+=3)}c.addGroup(g,R,0),g+=R}function w(M){const L=m,R=new Ot,P=new W;let T=0;const A=M===!0?t:e,S=M===!0?1:-1;for(let Y=1;Y<=o;Y++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),m++;const D=m;for(let Y=0;Y<=o;Y++){const Z=Y/o*l+a,et=Math.cos(Z),H=Math.sin(Z);P.x=A*H,P.y=p*S,P.z=A*et,u.push(P.x,P.y,P.z),f.push(0,S,0),R.x=et*.5+.5,R.y=H*.5*S+.5,d.push(R.x,R.y),m++}for(let Y=0;Y<o;Y++){const z=L+Y,Z=D+Y;M===!0?h.push(Z,Z+1,z):h.push(Z+1,Z,z),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends fe{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new er(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends Ee{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),c(n),h(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const w=new W,M=new W,L=new W;for(let R=0;R<e.length;R+=3)d(e[R+0],w),d(e[R+1],M),d(e[R+2],L),l(w,M,L,y)}function l(y,w,M,L){const R=L+1,P=[];for(let T=0;T<=R;T++){P[T]=[];const A=y.clone().lerp(M,T/R),S=w.clone().lerp(M,T/R),D=R-T;for(let Y=0;Y<=D;Y++)Y===0&&T===R?P[T][Y]=A:P[T][Y]=A.clone().lerp(S,Y/D)}for(let T=0;T<R;T++)for(let A=0;A<2*(R-T)-1;A++){const S=Math.floor(A/2);A%2===0?(f(P[T][S+1]),f(P[T+1][S]),f(P[T][S])):(f(P[T][S+1]),f(P[T+1][S+1]),f(P[T+1][S]))}}function c(y){const w=new W;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(y),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function h(){const y=new W;for(let w=0;w<s.length;w+=3){y.x=s[w+0],y.y=s[w+1],y.z=s[w+2];const M=p(y)/2/Math.PI+.5,L=g(y)/Math.PI+.5;r.push(M,1-L)}m(),u()}function u(){for(let y=0;y<r.length;y+=6){const w=r[y+0],M=r[y+2],L=r[y+4],R=Math.max(w,M,L),P=Math.min(w,M,L);R>.9&&P<.1&&(w<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),L<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,w){const M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function m(){const y=new W,w=new W,M=new W,L=new W,R=new Ot,P=new Ot,T=new Ot;for(let A=0,S=0;A<s.length;A+=9,S+=6){y.set(s[A+0],s[A+1],s[A+2]),w.set(s[A+3],s[A+4],s[A+5]),M.set(s[A+6],s[A+7],s[A+8]),R.set(r[S+0],r[S+1]),P.set(r[S+2],r[S+3]),T.set(r[S+4],r[S+5]),L.copy(y).add(w).add(M).divideScalar(3);const D=p(L);x(R,S+0,y,D),x(P,S+2,w,D),x(T,S+4,M,D)}}function x(y,w,M,L){L<0&&y.x===1&&(r[w]=y.x-1),M.x===0&&M.z===0&&(r[w]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.vertices,t.indices,t.radius,t.details)}}class ql extends ul{constructor(t){super(t),this.uuid=ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new ul().fromJSON(o))}return this}}const Rv={triangulate:function(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=qh(i,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,h,u,f,d;if(n&&(s=Uv(i,t,s,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<o;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return nr(s,r,e,a,l,d,0),r}};function qh(i,t,e,n,o){let s,r;if(o===Wv(i,t,e,n)>0)for(s=t;s<e;s+=n)r=fu(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=fu(s,i[s],i[s+1],r);return r&&ma(r,r.next)&&(or(r),r=r.next),r}function Lo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||We(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Vv(i,n,o,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Lv(i,n,o,s):Pv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),or(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Iv(Lo(i),t,e),nr(i,t,e,n,o,s,2)):r===2&&Dv(i,t,e,n,o,s):nr(Lo(i),t,e,n,o,s,1);break}}}function Pv(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=o<s?o<r?o:r:s<r?s:r,u=a<l?a<c?a:c:l<c?l:c,f=o>s?o>r?o:r:s>r?s:r,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ss(o,a,s,l,r,c,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lv(i,t,e,n){const o=i.prev,s=i,r=i.next;if(We(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,h=o.y,u=s.y,f=r.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,g=hl(d,m,t,e,n),y=hl(x,p,t,e,n);let w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=y;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=p&&w!==o&&w!==r&&ss(a,h,l,u,c,f,w.x,w.y)&&We(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==o&&M!==r&&ss(a,h,l,u,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=p&&w!==o&&w!==r&&ss(a,h,l,u,c,f,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==o&&M!==r&&ss(a,h,l,u,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Iv(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!ma(o,s)&&Hh(o,n,n.next,s)&&ir(o,s)&&ir(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),or(n),or(n.next),n=i=s),n=n.next}while(n!==i);return Lo(n)}function Dv(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&qv(r,a)){let l=Gh(r,a);r=Lo(r,r.next),l=Lo(l,l.next),nr(r,t,e,n,o,s,0),nr(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Uv(i,t,e,n){const o=[];let s,r,a,l,c;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,c=qh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),o.push(Bv(c));for(o.sort(zv),s=0;s<o.length;s++)e=Nv(o[s],e);return e}function zv(i,t){return i.x-t.x}function Nv(i,t){const e=Fv(i,t);if(!e)return t;const n=Gh(e,i);return Lo(n,n.next),Lo(e,e.next)}function Fv(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,o=e.x<e.next.x?e:e.next,f===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0,u;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&ss(r<c?s:n,r,l,c,r<c?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),ir(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ov(o,e)))&&(o=e,h=u)),e=e.next;while(e!==a);return o}function Ov(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Vv(i,t,e,n){let o=i;do o.z===0&&(o.z=hl(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,kv(o)}function kv(i){let t,e,n,o,s,r,a,l,c=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,c*=2}while(r>1);return i}function hl(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ss(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function qv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hv(i,t)&&(ir(i,t)&&ir(t,i)&&Gv(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ma(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function Hh(i,t,e,n){const o=Or(We(i,t,e)),s=Or(We(i,t,n)),r=Or(We(e,n,i)),a=Or(We(e,n,t));return!!(o!==s&&r!==a||o===0&&Fr(i,e,t)||s===0&&Fr(i,n,t)||r===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function Hv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Gv(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gh(i,t){const e=new fl(i.i,i.x,i.y),n=new fl(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function fu(i,t,e,n){const o=new fl(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Wv(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class $s{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return $s.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];du(t),pu(n,t);let r=t.length;e.forEach(du);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,pu(n,e[l]);const a=Rv.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function du(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ga extends Ee{constructor(t=new ql([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xv;let w,M=!1,L,R,P,T;g&&(w=g.getSpacedPoints(h),M=!0,f=!1,L=g.computeFrenetFrames(h,!1),R=new W,P=new W,T=new W),f||(p=0,d=0,m=0,x=0);const A=a.extractPoints(c);let S=A.shape;const D=A.holes;if(!$s.isClockWise(S)){S=S.reverse();for(let rt=0,ct=D.length;rt<ct;rt++){const B=D[rt];$s.isClockWise(B)&&(D[rt]=B.reverse())}}const z=$s.triangulateShape(S,D),Z=S;for(let rt=0,ct=D.length;rt<ct;rt++){const B=D[rt];S=S.concat(B)}function et(rt,ct,B){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ct,B)}const H=S.length,gt=z.length;function V(rt,ct,B){let It,Et,Ft;const G=rt.x-ct.x,lt=rt.y-ct.y,C=B.x-rt.x,E=B.y-rt.y,b=G*G+lt*lt,O=G*E-lt*C;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(b),v=Math.sqrt(C*C+E*E),k=ct.x-lt/q,tt=ct.y+G/q,mt=B.x-E/v,bt=B.y+C/v,Ut=((mt-k)*E-(bt-tt)*C)/(G*E-lt*C);It=k+G*Ut-rt.x,Et=tt+lt*Ut-rt.y;const yt=It*It+Et*Et;if(yt<=2)return new Ot(It,Et);Ft=Math.sqrt(yt/2)}else{let q=!1;G>Number.EPSILON?C>Number.EPSILON&&(q=!0):G<-Number.EPSILON?C<-Number.EPSILON&&(q=!0):Math.sign(lt)===Math.sign(E)&&(q=!0),q?(It=-lt,Et=G,Ft=Math.sqrt(b)):(It=G,Et=lt,Ft=Math.sqrt(b/2))}return new Ot(It/Ft,Et/Ft)}const ot=[];for(let rt=0,ct=Z.length,B=ct-1,It=rt+1;rt<ct;rt++,B++,It++)B===ct&&(B=0),It===ct&&(It=0),ot[rt]=V(Z[rt],Z[B],Z[It]);const at=[];let I,$=ot.concat();for(let rt=0,ct=D.length;rt<ct;rt++){const B=D[rt];I=[];for(let It=0,Et=B.length,Ft=Et-1,G=It+1;It<Et;It++,Ft++,G++)Ft===Et&&(Ft=0),G===Et&&(G=0),I[It]=V(B[It],B[Ft],B[G]);at.push(I),$=$.concat(I)}for(let rt=0;rt<p;rt++){const ct=rt/p,B=d*Math.cos(ct*Math.PI/2),It=m*Math.sin(ct*Math.PI/2)+x;for(let Et=0,Ft=Z.length;Et<Ft;Et++){const G=et(Z[Et],ot[Et],It);Q(G.x,G.y,-B)}for(let Et=0,Ft=D.length;Et<Ft;Et++){const G=D[Et];I=at[Et];for(let lt=0,C=G.length;lt<C;lt++){const E=et(G[lt],I[lt],It);Q(E.x,E.y,-B)}}}const vt=m+x;for(let rt=0;rt<H;rt++){const ct=f?et(S[rt],$[rt],vt):S[rt];M?(P.copy(L.normals[0]).multiplyScalar(ct.x),R.copy(L.binormals[0]).multiplyScalar(ct.y),T.copy(w[0]).add(P).add(R),Q(T.x,T.y,T.z)):Q(ct.x,ct.y,0)}for(let rt=1;rt<=h;rt++)for(let ct=0;ct<H;ct++){const B=f?et(S[ct],$[ct],vt):S[ct];M?(P.copy(L.normals[rt]).multiplyScalar(B.x),R.copy(L.binormals[rt]).multiplyScalar(B.y),T.copy(w[rt]).add(P).add(R),Q(T.x,T.y,T.z)):Q(B.x,B.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){const ct=rt/p,B=d*Math.cos(ct*Math.PI/2),It=m*Math.sin(ct*Math.PI/2)+x;for(let Et=0,Ft=Z.length;Et<Ft;Et++){const G=et(Z[Et],ot[Et],It);Q(G.x,G.y,u+B)}for(let Et=0,Ft=D.length;Et<Ft;Et++){const G=D[Et];I=at[Et];for(let lt=0,C=G.length;lt<C;lt++){const E=et(G[lt],I[lt],It);M?Q(E.x,E.y+w[h-1].y,w[h-1].x+B):Q(E.x,E.y,u+B)}}}_(),U();function _(){const rt=o.length/3;if(f){let ct=0,B=H*ct;for(let It=0;It<gt;It++){const Et=z[It];st(Et[2]+B,Et[1]+B,Et[0]+B)}ct=h+p*2,B=H*ct;for(let It=0;It<gt;It++){const Et=z[It];st(Et[0]+B,Et[1]+B,Et[2]+B)}}else{for(let ct=0;ct<gt;ct++){const B=z[ct];st(B[2],B[1],B[0])}for(let ct=0;ct<gt;ct++){const B=z[ct];st(B[0]+H*h,B[1]+H*h,B[2]+H*h)}}n.addGroup(rt,o.length/3-rt,0)}function U(){const rt=o.length/3;let ct=0;X(Z,ct),ct+=Z.length;for(let B=0,It=D.length;B<It;B++){const Et=D[B];X(Et,ct),ct+=Et.length}n.addGroup(rt,o.length/3-rt,1)}function X(rt,ct){let B=rt.length;for(;--B>=0;){const It=B;let Et=B-1;Et<0&&(Et=rt.length-1);for(let Ft=0,G=h+p*2;Ft<G;Ft++){const lt=H*Ft,C=H*(Ft+1),E=ct+It+lt,b=ct+Et+lt,O=ct+Et+C,q=ct+It+C;ut(E,b,O,q)}}}function Q(rt,ct,B){l.push(rt),l.push(ct),l.push(B)}function st(rt,ct,B){xt(rt),xt(ct),xt(B);const It=o.length/3,Et=y.generateTopUV(n,o,It-3,It-2,It-1);Mt(Et[0]),Mt(Et[1]),Mt(Et[2])}function ut(rt,ct,B,It){xt(rt),xt(ct),xt(It),xt(ct),xt(B),xt(It);const Et=o.length/3,Ft=y.generateSideWallUV(n,o,Et-6,Et-3,Et-2,Et-1);Mt(Ft[0]),Mt(Ft[1]),Mt(Ft[3]),Mt(Ft[1]),Mt(Ft[2]),Mt(Ft[3])}function xt(rt){o.push(l[rt*3+0]),o.push(l[rt*3+1]),o.push(l[rt*3+2])}function Mt(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yv(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new cl[o.type]().fromJSON(o)),new ga(n,t.options)}}const Xv={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[o*3],h=t[o*3+1];return[new Ot(s,r),new Ot(a,l),new Ot(c,h)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[o*3],d=t[o*3+1],m=t[o*3+2],x=t[s*3],p=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Ot(r,1-l),new Ot(c,1-u),new Ot(f,1-m),new Ot(x,1-g)]:[new Ot(a,1-l),new Ot(h,1-u),new Ot(d,1-m),new Ot(p,1-g)]}};function Yv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xa extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xa(t.radius,t.detail)}}class Hl extends pa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hl(t.radius,t.detail)}}class va extends Ee{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/o,d=new W,m=new Ot;for(let x=0;x<=o;x++){for(let p=0;p<=n;p++){const g=s+p/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<o;x++){const p=x*(n+1);for(let g=0;g<n;g++){const y=g+p,w=y,M=y+n+1,L=y+n+2,R=y+1;a.push(w,M,R),a.push(M,L,R)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hi extends Ee{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new W,f=new W,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const y=[],w=g/n;let M=0;g===0&&r===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const R=L/e;u.x=-t*Math.cos(o+R*s)*Math.sin(r+w*a),u.y=t*Math.cos(r+w*a),u.z=t*Math.sin(o+R*s)*Math.sin(r+w*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(R+M,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const w=h[g][y+1],M=h[g][y],L=h[g+1][y],R=h[g+1][y+1];(g!==0||r>0)&&d.push(w,M,R),(g!==n-1||l<Math.PI)&&d.push(M,L,R)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mn extends Ee{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],c=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let m=0;m<=o;m++){const x=m/o*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/o),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=o;m++){const x=(o+1)*d+m-1,p=(o+1)*(d-1)+m-1,g=(o+1)*(d-1)+m,y=(o+1)*d+m;r.push(x,p,y),r.push(p,g,y)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ui extends Es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const mu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zv{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const $v=new Zv;class Gl{constructor(t){this.manager=t!==void 0?t:$v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";class jv extends Gl{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=mu.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=tr("img");function l(){h(),mu.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),o&&o(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Kv extends Gl{constructor(t){super(t)}load(t,e,n,o){const s=new xn,r=new jv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class _a extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jv extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const a0=new ee,gu=new W,xu=new W;class Wl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),a0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(a0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(a0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qv extends Wl{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ys*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class t2 extends _a{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Qv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vu=new ee,Fs=new W,l0=new W;class e2 extends Wl{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),l0.copy(n.position),l0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(l0),n.updateMatrixWorld(),o.makeTranslation(-Fs.x,-Fs.y,-Fs.z),vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}}class Wh extends _a{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new e2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class n2 extends Wl{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i2 extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new n2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class o2 extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);const Tt={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,MEMORY:5,PULSES_PER_MEMORY:4,MUSIC:{SECONDS:11,REWIND:24,RADIUS:15},FLARE:{SECONDS:16,RADIUS:9},BOTTLE:{SPEED:13,NOISE:38},PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.5,treeCount:3600,rockCount:520,groundCover:1,shadows:!0,shadowMapSize:2048,particles:1},medium:{pixelRatio:1.15,treeCount:2900,rockCount:520,groundCover:.6,shadows:!0,shadowMapSize:1024,particles:.65},low:{pixelRatio:.85,treeCount:2200,rockCount:520,groundCover:.3,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},oo={bandage:{key:1,name:"atadura",max:3,heal:45},pills:{key:2,name:"calmante",max:3,calm:55},bottle:{key:3,name:"garrafa",max:3},flare:{key:4,name:"sinalizador",max:3},music:{key:5,name:"caixinha",max:1}},Os=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1}],s2=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close","item:use","item:break","flare:lit","music:start","music:stop","memory:lost","game:wake","creature:spotted","creature:flinch","creature:blink","creature:remember","creature:held","siren:call","cabin:knock","scare"];function r2(){const i=new Map;for(const o of s2)i.set(o,new Set);function t(o,s){if(typeof s!="function")return()=>{};let r=i.get(o);return r||(r=new Set,i.set(o,r)),r.add(s),()=>e(o,s)}function e(o,s){const r=i.get(o);r&&r.delete(s)}function n(o,s){const r=i.get(o);if(!(!r||r.size===0))for(const a of[...r])a(s)}return{on:t,off:e,emit:n}}function dl(i){const t=Math.max(0,Math.min(Tt.TOTAL_SHARDS,Math.floor(i||0)));let e=Os[0];return t>=10?e=Os[4]:t>=9?e=Os[3]:t>=6?e=Os[2]:t>=3&&(e=Os[1]),{index:e.index,name:e.name,corruption:t/Tt.TOTAL_SHARDS}}function _u(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(Tt.QUALITY_PRESETS,i)?i:"high",muted:!1,scares:!0,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:Tt.SPAWN_POS.x,y:Tt.PLAYER.EYE_HEIGHT,z:Tt.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62,killer:null},mood:{dread:0,hunt:0,gust:0,iris:1,caught:0},inventory:{items:Object.fromEntries(Object.keys(oo).map(e=>[e,0])),musicCooldown:0,musicLeft:0,hasFlashlight:!1,flashlightOn:!1,battery:Tt.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:Tt.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:Tt.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null,memory:Tt.MEMORY,pulsesUsed:0,deaths:0,remembered:[],slip:""}}}function io(i,t,e){return i<t?t:i>e?e:i}function li(i,t,e){return i+(t-i)*e}function Ge(i,t,e){const n=io((e-i)/(t-i),0,1);return n*n*(3-2*n)}function je(i=1337){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function a2(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function Mu(i){return i*i*i*(i*(i*6-15)+10)}function Vr(i,t,e,n,o){const r=a2(i,t,o)*Math.PI*2;return Math.cos(r)*e+Math.sin(r)*n}function Xh(i,t,e=1337){const n=Math.floor(i),o=Math.floor(t),s=i-n,r=t-o,a=Mu(s),l=Mu(r),c=Vr(n,o,s,r,e),h=Vr(n+1,o,s-1,r,e),u=Vr(n,o+1,s,r-1,e),f=Vr(n+1,o+1,s-1,r-1,e);return li(li(c,h,a),li(u,f,a),l)}function ms(i,t,e=4,n=2,o=.5,s=1337){let r=0,a=.5,l=1,c=0;for(let h=0;h<e;h++)r+=Xh(i*l,t*l,s+h*97)*a,c+=a,l*=n,a*=o;return c>0?r/c:0}function pl(i,t,e=3,n=2.05,o=.5,s=2027){let r=0,a=.5,l=1,c=0;for(let h=0;h<e;h++){const u=1-Math.abs(Xh(i*l,t*l,s+h*131));r+=u*u*a,c+=a,l*=n,a*=o}return c>0?r/c:0}const yu=`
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
`,l2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function c2(i){const t=new Nl,e=new ha(-1,1,1,-1,0,1),n=new Ie(new bn(2,2));n.frustumCulled=!1,t.add(n);const o=i.capabilities.getMaxAnisotropy();function s(c,{srgb:h=!1,half:u=!1,mips:f=!0,repeat:d=!0}={}){const m=Array.isArray(c)?c[0]:c,x=Array.isArray(c)?c[1]:c;return new vi(m,x,{type:u?Vi:xi,format:Sn,colorSpace:h?nn:Pi,wrapS:d?Js:ti,wrapT:d?Js:ti,minFilter:f?Ii:Rn,magFilter:Rn,generateMipmaps:f,anisotropy:f?Math.min(8,o):1,depthBuffer:!1})}function r(c,h,u={}){const f=new vn({vertexShader:l2,fragmentShader:h,uniforms:u,depthTest:!1,depthWrite:!1,blending:gi});n.material=f;const d=i.getRenderTarget();i.setRenderTarget(c),i.render(t,e),i.setRenderTarget(d),f.dispose()}function a(c,h,u){const f=s(c,{half:!0,mips:!1});r(f,`varying vec2 vUv;
${yu}
${u}
void main(){ gl_FragColor = vec4(height(vUv), 0., 0., 1.); }`);const d=s(c);r(d,`varying vec2 vUv; uniform sampler2D tH; uniform float uS; const float E = 1.0 / ${c.toFixed(1)};
      void main(){
        float h = texture2D(tH, vUv).r;
        float x = texture2D(tH, vUv + vec2(E,0.)).r - texture2D(tH, vUv - vec2(E,0.)).r;
        float y = texture2D(tH, vUv + vec2(0.,E)).r - texture2D(tH, vUv - vec2(0.,E)).r;
        vec3 n = normalize(vec3(-x * uS, -y * uS, 2.0 * E));
        gl_FragColor = vec4(n * 0.5 + 0.5, h);
      }`,{tH:{value:f.texture},uS:{value:h}});const m=s(c,{srgb:!0});return r(m,`varying vec2 vUv; uniform sampler2D tH; const float E = 1.0 / ${c.toFixed(1)};
      ${yu}
${u}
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
      }`,{tH:{value:f.texture}}),f.dispose(),{map:m.texture,normalMap:d.texture}}function l(c,h,u,f){const d=s(c,h);return r(d,u,f),d.texture}return{pbr:a,raw:l,target:s,run:r}}const u2=""+new URL("bark_d-af5p3LnR.webp",import.meta.url).href,h2=""+new URL("bark_n-DBL-kU2Y.webp",import.meta.url).href,f2=""+new URL("barks_d-DqaezK6e.webp",import.meta.url).href,d2=""+new URL("barks_n-DsY2jxJs.webp",import.meta.url).href,p2=""+new URL("deadwood_d-DeFVhEUd.webp",import.meta.url).href,m2=""+new URL("deadwood_n-BYr7hQvU.webp",import.meta.url).href,g2=""+new URL("litter_d-BpQgoiIy.webp",import.meta.url).href,x2=""+new URL("litter_n-2rS4PG4K.webp",import.meta.url).href,v2=""+new URL("masonry_d-DEXQ241J.webp",import.meta.url).href,_2=""+new URL("masonry_n-tfyPJewK.webp",import.meta.url).href,M2=""+new URL("moss_d-gOaqKBYh.webp",import.meta.url).href,y2=""+new URL("moss_n-B1ce7-3W.webp",import.meta.url).href,w2=""+new URL("mud_d-CH5yZ3Nj.webp",import.meta.url).href,S2=""+new URL("mud_n-BSaMQT7h.webp",import.meta.url).href,b2=""+new URL("planks_d-dooP0I_F.webp",import.meta.url).href,A2=""+new URL("planks_n-DPB1fuN3.webp",import.meta.url).href,E2=""+new URL("plants_d-BwIa6CAG.webp",import.meta.url).href,T2=""+new URL("plants_n-CBLFW2sJ.webp",import.meta.url).href,C2=""+new URL("props_d-CXzRU3Zu.webp",import.meta.url).href,R2=""+new URL("props_n-DUTSdoZK.webp",import.meta.url).href,P2=""+new URL("rock_d-D0bo5U3E.webp",import.meta.url).href,L2=""+new URL("rock_n-C8kawf3F.webp",import.meta.url).href,I2=""+new URL("rust_d-BIa6eHuq.webp",import.meta.url).href,D2=""+new URL("rust_n-BwGy9Oz4.webp",import.meta.url).href,U2=""+new URL("props-7DkyPyuI.json",import.meta.url).href,z2=Object.assign({"../assets/tex/bark_d.webp":u2,"../assets/tex/bark_n.webp":h2,"../assets/tex/barks_d.webp":f2,"../assets/tex/barks_n.webp":d2,"../assets/tex/deadwood_d.webp":p2,"../assets/tex/deadwood_n.webp":m2,"../assets/tex/litter_d.webp":g2,"../assets/tex/litter_n.webp":x2,"../assets/tex/masonry_d.webp":v2,"../assets/tex/masonry_n.webp":_2,"../assets/tex/moss_d.webp":M2,"../assets/tex/moss_n.webp":y2,"../assets/tex/mud_d.webp":w2,"../assets/tex/mud_n.webp":S2,"../assets/tex/planks_d.webp":b2,"../assets/tex/planks_n.webp":A2,"../assets/tex/plants_d.webp":E2,"../assets/tex/plants_n.webp":T2,"../assets/tex/props_d.webp":C2,"../assets/tex/props_n.webp":R2,"../assets/tex/rock_d.webp":P2,"../assets/tex/rock_n.webp":L2,"../assets/tex/rust_d.webp":I2,"../assets/tex/rust_n.webp":D2}),Yh={litter:{size:2048,tint:[.35,.285,.235],ground:!0},moss:{size:1024,tint:[.95,.9,.85],ground:!0},mud:{size:2048,tint:[.42,.36,.31],ground:!0},rock:{size:1024,tint:[.6,.58,.55],ground:!0},bark:{size:1024,tint:[.62,.58,.54]},planks:{size:1024,tint:[.62,.54,.47]},deadwood:{size:[512,1024],tint:[.95,.86,.76]},masonry:{size:1024,tint:[.75,.75,.75]},rust:{size:512,tint:[.6,.55,.52]},barks:{size:[3072,1024],tint:[.72,.69,.66],clampS:!0},props:{size:[4096,2048],tint:[.78,.76,.73],clampS:!0,clampT:!0}};let Eo=null;const N2=i=>new Promise((t,e)=>{const n=z2[`../assets/tex/${i}.webp`];new Kv().load(n,t,void 0,()=>e(new Error(`Não carregou: ${i}`)))});async function F2(i=()=>{}){const t=[...Object.keys(Yh).flatMap(r=>[`${r}_d`,`${r}_n`]),"plants_d","plants_n"];let e=0;const n=r=>(i(++e/(t.length+1)),r),[o,...s]=await Promise.all([fetch(U2).then(r=>{if(!r.ok)throw new Error("Não carregou: props.json");return r.json()}).then(({base64:r})=>Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer).then(n),...t.map(r=>N2(r).then(n))]);Eo={raw:Object.fromEntries(t.map((r,a)=>[r,s[a]])),pieces:O2(o)}}function O2(i){const t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,o={};for(const s of e){const r=new Ee,a=new Int16Array(i,n+s.pos,s.verts*3),l=new Int8Array(i,n+s.nor,s.verts*4),c=new Uint16Array(i,n+s.uv,s.verts*2),h=new Float32Array(s.verts*3),u=new Float32Array(s.verts*3),f=new Float32Array(s.verts*2);for(let d=0;d<s.verts;d++){for(let m=0;m<3;m++)h[d*3+m]=a[d*3+m]/32767*s.scale,u[d*3+m]=l[d*4+m]/127;f[d*2]=c[d*2]/65535,f[d*2+1]=1-c[d*2+1]/65535}r.setAttribute("position",new ie(h,3)),r.setAttribute("normal",new ie(u,3)),r.setAttribute("uv",new ie(f,2)),r.setIndex(new ie(new Uint16Array(new Uint16Array(i,n+s.idx,s.tris*3)),1)),(o[s.group]||=[]).push({geo:r,size:s.size,atlas:s.atlas})}return o}function V2(i,t,e){for(const[o,s]of Object.entries(Yh)){const r=[].concat(s.size).map(m=>Math.max(128,Math.round(m*t))),a=r.length===1?[r[0],r[0]]:r,l=Eo.raw[`${o}_d`],c=Eo.raw[`${o}_n`];l.colorSpace=nn,l.anisotropy=1;const h={tD:{value:l},tN:{value:c},uTint:{value:new W(...s.tint)}},u="varying vec2 vUv; uniform sampler2D tD; uniform sampler2D tN; uniform vec3 uTint;",f=i.raw(a,{srgb:!0},`${u}
      void main() {
        vec3 c = texture2D(tD, vUv).rgb; float x = texture2D(tN, vUv).b;
        gl_FragColor = vec4(c * uTint, ${s.ground?"mix(0.72, 0.98, x)":"clamp(x, 0.25, 1.0)"});
      }`,h),d=i.raw(a,{},`${u}
      void main() {
        vec3 t = texture2D(tN, vUv).rgb; vec2 n = t.rg * 2.0 - 1.0;
        float h = ${s.ground?"t.b":"dot(texture2D(tD, vUv).rgb, vec3(0.333))"};
        gl_FragColor = vec4(vec3(n, sqrt(max(1.0 - dot(n, n), 0.04))) * 0.5 + 0.5, h);
      }`,h);for(const m of[f,d])s.clampS&&(m.wrapS=ti),s.clampT&&(m.wrapT=ti);l.dispose(),c.dispose(),e[o]={map:f,normalMap:d}}const n=Eo.raw.plants_d;n.colorSpace=nn;for(const o of[n,Eo.raw.plants_n])o.anisotropy=4,o.wrapS=o.wrapT=ti;e.plants={map:n,normalMap:Eo.raw.plants_n}}const Ma=i=>Eo.pieces[i],wu={shingles:[1024,.09,`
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
    }`]};let eo=null;function k2(i,t=1){if(eo)return eo;eo={};for(const e of Object.keys(wu)){const[n,o,s]=wu[e];eo[e]=i.pbr(Math.max(128,Math.round(n*t)),o,s)}return V2(i,t,eo),eo}function ya(){if(!eo)throw new Error("Superfícies PBR ainda não foram geradas.");return eo}function Tn(i,t={}){const{triplanar:e=0,space:n="object",extend:o,normal:s=1,...r}=t,a=ya()[i],l=new ui({roughness:1,metalness:0,...r});e||(l.map=a.map,l.normalMap=a.normalMap,l.normalScale.setScalar(s));const c=`${i}|${e}|${n}|${s}|${o?o.key:""}`;return l.customProgramCacheKey=()=>c,l.onBeforeCompile=h=>{if(e){h.uniforms.tTriMap={value:a.map},h.uniforms.tTriNormal={value:a.normalMap};const u=n==="world";h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos; varying vec3 vTriN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            vec4 tp = vec4(position, 1.0); vec3 tn = normal;
            ${u?`#ifdef USE_INSTANCING
                   tp = instanceMatrix * tp; tn = mat3(instanceMatrix) * tn;
                   #endif
                   tp = modelMatrix * tp; tn = mat3(modelMatrix) * tn;`:""}
            vTriPos = tp.xyz * ${e.toFixed(4)}; vTriN = tn;
          }`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)}else h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(map, vMapUv).a;");o&&o.apply(h)},l}const Kr=new W(.05,.47,-.88).normalize(),Be={uTime:{value:0},uCorruption:{value:0},uWind:{value:1},uViewer:{value:new W},uPulse:{value:new Te}},Xl=`
  const vec3 MOON_DIR = vec3(${Kr.x.toFixed(5)}, ${Kr.y.toFixed(5)}, ${Kr.z.toFixed(5)});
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
`;let Su=!1;function B2(){Su||(Su=!0,he.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif`,he.fog_vertex=`
#ifdef USE_FOG
  vec4 fogWorldPos = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    fogWorldPos = batchingMatrix * fogWorldPos;
  #endif
  #ifdef USE_INSTANCING
    fogWorldPos = instanceMatrix * fogWorldPos;
  #endif
  vFogWorld = (modelMatrix * fogWorldPos).xyz;
#endif`,he.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Xl}
#endif`,he.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp(-fogOptical(cameraPosition, vFogWorld, fogDensity));
  #else
    float fogFactor = smoothstep(fogNear, fogFar, distance(cameraPosition, vFogWorld));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint(normalize(vFogWorld - cameraPosition), fogColor), fogFactor);
#endif`)}const Yl=`
  uniform float uTime; uniform float uWind;
  vec2 windAt(vec2 p) {
    float g = sin(p.x * 0.11 + uTime * 0.55) * sin(p.y * 0.09 - uTime * 0.38) * 0.5 + 0.5;
    float gust = 0.35 + g * g * 1.3;
    return vec2(sin(uTime * 1.7 + p.x * 0.7 + p.y * 0.35), cos(uTime * 1.35 + p.y * 0.8)) * gust * uWind;
  }
`;new W(0,1,0);function Un(i){let t=0;const e=i.map(r=>{const a=r.index?r.toNonIndexed():r;return a.attributes.normal||a.computeVertexNormals(),t+=a.attributes.position.count,a}),n={position:new Float32Array(t*3),normal:new Float32Array(t*3),uv:new Float32Array(t*2),color:new Float32Array(t*3).fill(1)};let o=0;for(const r of e){const a=r.attributes.position.count;n.position.set(r.attributes.position.array.subarray(0,a*3),o*3),n.normal.set(r.attributes.normal.array.subarray(0,a*3),o*3),r.attributes.uv&&n.uv.set(r.attributes.uv.array.subarray(0,a*2),o*2),r.attributes.color&&n.color.set(r.attributes.color.array.subarray(0,a*3),o*3),o+=a,r.dispose()}const s=new Ee;return s.setAttribute("position",new ie(n.position,3)),s.setAttribute("normal",new ie(n.normal,3)),s.setAttribute("uv",new ie(n.uv,2)),s.setAttribute("color",new ie(n.color,3)),s.computeBoundingSphere(),s}const bu=new ee,q2=new Wn,H2=new an,G2=new W,W2=new W;function ce(i,t=0,e=0,n=0,o=0,s=0,r=0,a=1,l=a,c=a){return bu.compose(G2.set(t,e,n),q2.setFromEuler(H2.set(o,s,r)),W2.set(a,l,c)),i.applyMatrix4(bu),i}function pt(i,t,e=0){const n=i.index?i.toNonIndexed():i,o=n.attributes.position.count,s=new Kt(t),r=new Float32Array(o*3);for(let a=0;a<o;a++){const l=e?1+Math.sin(a*12.9898)*.5*e:1;r[a*3]=s.r*l,r[a*3+1]=s.g*l,r[a*3+2]=s.b*l}return n.setAttribute("color",new ie(r,3)),n}function Co(i,t=.5,e=!1){const n=i.index?i.toNonIndexed():i;n.computeVertexNormals();const o=n.attributes.position,s=n.attributes.normal,r=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const l=Math.abs(s.getX(a)),c=Math.abs(s.getY(a)),h=Math.abs(s.getZ(a));let u,f;l>=c&&l>=h?(u=o.getZ(a),f=o.getY(a)):c>=h?(u=o.getX(a),f=o.getZ(a)):(u=o.getX(a),f=o.getY(a)),r[a*2]=(e?f:u)*t,r[a*2+1]=(e?u:f)*t}return n.setAttribute("uv",new ie(r,2)),n}function xe(i,t,e,n=.03,o=3,s=1){const r=new Ye(i,t,e,o,Math.max(1,Math.round(o*t/Math.max(i,e,.01)))||1,o),a=r.attributes.position,l=new Map,c=je(s*7919+13),h=i/2,u=t/2,f=e/2;for(let d=0;d<a.count;d++){const m=a.getX(d),x=a.getY(d),p=a.getZ(d),g=`${m.toFixed(3)},${x.toFixed(3)},${p.toFixed(3)}`;let y=l.get(g);if(!y){const w=(Math.abs(m)>h-.001)+(Math.abs(x)>u-.001)+(Math.abs(p)>f-.001),M=w>=2?n*(.6+c()*.9)*(w-1)*.5:0;y=[m-Math.sign(m)*M+(c()-.5)*n*.6,x-Math.sign(x)*M+(c()-.5)*n*.6,p-Math.sign(p)*M+(c()-.5)*n*.6],l.set(g,y)}a.setXYZ(d,y[0],y[1],y[2])}return r.computeVertexNormals(),r}function X2(i,t){const e=[];for(let n=0;n<i.length-1;n++){const o=i[Math.max(0,n-1)],s=i[n],r=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){const c=l/t,h=[0,1,2].map(u=>.5*(2*s[u]+(r[u]-o[u])*c+(2*o[u]-5*s[u]+4*r[u]-a[u])*c*c+(3*s[u]-o[u]-3*r[u]+a[u])*c*c*c));e.push([...h,s[3]+(r[3]-s[3])*c])}}return e.push(i[i.length-1]),e}function we(i,{sides:t=8,uRep:e=1,vLen:n=1,flare:o=0,cap:s=!1,seed:r=0,smooth:a=0}={}){a>1&&(i=X2(i,a));const l=[],c=[],h=[],u=[],f=new W,d=new W(1,0,0),m=new W;let x=0;const p=i.map(w=>new W(w[0],w[1],w[2]));for(let w=0;w<p.length;w++){const M=p[Math.max(0,w-1)],L=p[Math.min(p.length-1,w+1)];f.subVectors(L,M).normalize(),w===0?d.set(Math.abs(f.x)>.9?0:1,0,Math.abs(f.x)>.9?1:0):x+=p[w].distanceTo(p[w-1])/n,d.addScaledVector(f,-d.dot(f)).normalize(),m.crossVectors(f,d);const R=i[w][3];for(let P=0;P<=t;P++){const T=P/t*Math.PI*2,A=o?1+o*Math.exp(-w*1.1)*(.5+.5*Math.cos(T*5+r))*1.4:1,S=Math.cos(T),D=Math.sin(T),Y=d.x*S+m.x*D,z=d.y*S+m.y*D,Z=d.z*S+m.z*D;l.push(p[w].x+Y*R*A,p[w].y+z*R*A,p[w].z+Z*R*A),c.push(Y,z,Z),h.push(P/t*e,x)}}const g=t+1;for(let w=0;w<p.length-1;w++)for(let M=0;M<t;M++){const L=w*g+M;u.push(L,L+1,L+g,L+1,L+g+1,L+g)}if(s)for(const[w,M]of[[0,!0],[p.length-1,!1]]){const L=l.length/3,R=p[w];l.push(R.x,R.y,R.z),f.subVectors(p[Math.min(p.length-1,w+1)],p[Math.max(0,w-1)]).normalize(),M&&f.negate(),c.push(f.x,f.y,f.z),h.push(.5,.5);for(let P=0;P<t;P++){const T=w*g+P;M?u.push(L,T+1,T):u.push(L,T,T+1)}}const y=new Ee;return y.setAttribute("position",new de(l,3)),y.setAttribute("normal",new de(c,3)),y.setAttribute("uv",new de(h,2)),y.setIndex(u),y}function Xe(i,t,e,n=e,o=8,s={}){return we([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,(e+n)/2],[...t,n]],{sides:o,cap:!0,...s})}function Do(i,t){const e=i.attributes.position,n=i.attributes.normal,o=new Map;for(let s=0;s<e.count;s++){const r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,a=o.get(r)||[0,0,0];a[0]+=n.getX(s),a[1]+=n.getY(s),a[2]+=n.getZ(s),o.set(r,a)}for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),l=e.getZ(s),c=o.get(`${r.toFixed(3)},${a.toFixed(3)},${l.toFixed(3)}`),h=Math.hypot(c[0],c[1],c[2])||1,u=t(r,a,l);e.setXYZ(s,r+c[0]/h*u,a+c[1]/h*u,l+c[2]/h*u)}return i.computeVertexNormals(),i}const on={cone(i,t,e,n,o=0,s=.05){const r=t[0]-i[0],a=t[1]-i[1],l=t[2]-i[2],c=1/(r*r+a*a+l*l||1e-9);return{bone:o,k:s,d(h,u,f){const d=h-i[0],m=u-i[1],x=f-i[2];let p=(d*r+m*a+x*l)*c;p=p<0?0:p>1?1:p;const g=d-r*p,y=m-a*p,w=x-l*p;return Math.sqrt(g*g+y*y+w*w)-(e+(n-e)*p)}}},ellipsoid(i,t,e=0,n=.05,o=!1,s=0){const r=Math.cos(-s),a=Math.sin(-s);return{bone:e,k:n,sub:o,d(l,c,h){const u=l-i[0];let f=c-i[1],d=h-i[2];if(s){const p=f*r-d*a;d=f*a+d*r,f=p}const m=Math.hypot(u/t[0],f/t[1],d/t[2]),x=Math.hypot(u/(t[0]*t[0]),f/(t[1]*t[1]),d/(t[2]*t[2]));return x<1e-6?-Math.min(t[0],t[1],t[2]):m*(m-1)/x}}},box(i,t,e=.02,n=0,o=.03,s=!1){return{bone:n,k:o,sub:s,d(r,a,l){const c=Math.abs(r-i[0])-t[0]+e,h=Math.abs(a-i[1])-t[1]+e,u=Math.abs(l-i[2])-t[2]+e;return Math.hypot(Math.max(c,0),Math.max(h,0),Math.max(u,0))+Math.min(Math.max(c,h,u),0)-e}}},fn(i,t=0,e=.03,n=!1){return{bone:t,k:e,sub:n,d:i}}};function Jr(i,t,e,n){let o=1e9;for(let s=0;s<i.length;s++){const r=i[s];let a=r.d(t,e,n);const l=r.k;if(r.sub){a=-a;const c=Math.max(l-Math.abs(o-a),0)/l;o=Math.max(o,a)+c*c*l*.25}else{const c=Math.max(l-Math.abs(o-a),0)/l;o=Math.min(o,a)-c*c*l*.25}}return o}function Zl(i,t,e,n,{detail:o=null,bones:s=0,soft:r=.09,color:a=null}={}){const l=Math.ceil((e[0]-t[0])/n)+1,c=Math.ceil((e[1]-t[1])/n)+1,h=Math.ceil((e[2]-t[2])/n)+1,u=new Float32Array(l*c*h).fill(1),f=(T,A,S)=>T+l*(A+c*S),d=o?(T,A,S)=>Jr(i,T,A,S)+o(T,A,S):(T,A,S)=>Jr(i,T,A,S),m=5,x=n*m*.9+.03;for(let T=0;T<h;T+=m)for(let A=0;A<c;A+=m)for(let S=0;S<l;S+=m){const D=Jr(i,t[0]+(S+m/2)*n,t[1]+(A+m/2)*n,t[2]+(T+m/2)*n),Y=Math.abs(D)>x*1.6;for(let z=T;z<Math.min(T+m,h);z++)for(let Z=A;Z<Math.min(A+m,c);Z++)for(let et=S;et<Math.min(S+m,l);et++)u[f(et,Z,z)]=Y?D:d(t[0]+et*n,t[1]+Z*n,t[2]+z*n)}const p=new Int32Array(l*c*h).fill(-1),g=[],y=[];for(let T=0;T<h-1;T++)for(let A=0;A<c-1;A++)for(let S=0;S<l-1;S++){let D=0;for(let H=0;H<8;H++)u[f(S+(H&1),A+(H>>1&1),T+(H>>2))]<0&&(D|=1<<H);if(D===0||D===255)continue;let Y=0,z=0,Z=0,et=0;for(let H=0;H<8;H++)for(let gt=0;gt<3;gt++){if(H&1<<gt)continue;const V=H|1<<gt;if((D>>H&1)===(D>>V&1))continue;const ot=u[f(S+(H&1),A+(H>>1&1),T+(H>>2))],at=u[f(S+(V&1),A+(V>>1&1),T+(V>>2))],I=ot/(ot-at);Y+=(H&1)+(gt===0?I:0),z+=(H>>1&1)+(gt===1?I:0),Z+=(H>>2)+(gt===2?I:0),et++}p[f(S,A,T)]=g.length/3,g.push(t[0]+(S+Y/et)*n,t[1]+(A+z/et)*n,t[2]+(T+Z/et)*n)}const w=(T,A,S,D,Y)=>{T<0||A<0||S<0||D<0||(Y?y.push(T,S,A,T,D,S):y.push(T,A,S,T,S,D))};for(let T=1;T<h-1;T++)for(let A=1;A<c-1;A++)for(let S=1;S<l-1;S++){const D=u[f(S,A,T)]<0;D!==u[f(S+1,A,T)]<0&&w(p[f(S,A-1,T-1)],p[f(S,A,T-1)],p[f(S,A,T)],p[f(S,A-1,T)],!D),D!==u[f(S,A+1,T)]<0&&w(p[f(S-1,A,T-1)],p[f(S-1,A,T)],p[f(S,A,T)],p[f(S,A,T-1)],!D),D!==u[f(S,A,T+1)]<0&&w(p[f(S-1,A-1,T)],p[f(S,A-1,T)],p[f(S,A,T)],p[f(S-1,A,T)],!D)}const M=g.length/3,L=new Float32Array(M*3),R=n*.35;for(let T=0;T<M;T++){const A=g[T*3],S=g[T*3+1],D=g[T*3+2],Y=d(A+R,S,D)-d(A-R,S,D),z=d(A,S+R,D)-d(A,S-R,D),Z=d(A,S,D+R)-d(A,S,D-R),et=Math.hypot(Y,z,Z)||1;L[T*3]=Y/et,L[T*3+1]=z/et,L[T*3+2]=Z/et}const P=new Ee;if(P.setAttribute("position",new de(g,3)),P.setAttribute("normal",new ie(L,3)),P.setAttribute("uv",new ie(new Float32Array(M*2),2)),a){const T=new Float32Array(M*3);for(let A=0;A<M;A++){const S=a(g[A*3],g[A*3+1],g[A*3+2],L[A*3],L[A*3+1],L[A*3+2]);T[A*3]=S[0],T[A*3+1]=S[1],T[A*3+2]=S[2]}P.setAttribute("color",new ie(T,3))}if(P.setIndex(y),s){const T=new Uint16Array(M*4),A=new Float32Array(M*4),S=new Float32Array(s);for(let D=0;D<M;D++){S.fill(0);let Y=1e9;const z=g[D*3],Z=g[D*3+1],et=g[D*3+2],H=i.map(ot=>ot.sub?1e9:ot.d(z,Z,et));for(const ot of H)ot<Y&&(Y=ot);for(let ot=0;ot<i.length;ot++){if(i[ot].sub)continue;const at=Math.max(0,1-(H[ot]-Y)/r);S[i[ot].bone]=Math.max(S[i[ot].bone],at*at)}let gt=0;const V=[];for(let ot=0;ot<4;ot++){let at=-1;for(let I=0;I<s;I++)!V.includes(I)&&S[I]>0&&(at<0||S[I]>S[at])&&(at=I);if(at<0)break;V.push(at),gt+=S[at]}for(let ot=0;ot<V.length;ot++)T[D*4+ot]=V[ot],A[D*4+ot]=S[V[ot]]/gt}P.setAttribute("skinIndex",new ie(T,4)),P.setAttribute("skinWeight",new ie(A,4))}return P.computeBoundingSphere(),P.computeBoundingBox(),P}const{SPAWN_POS:rs,CABIN_POS:en,PORTAL_POS:mi,LANDMARKS:ea}=Tt,c0=440,u0=220;function sr(i,t,e,n,o,s){const r=o-e,a=s-n,l=io(((i-e)*r+(t-n)*a)/(r*r+a*a||1),0,1);return Math.hypot(i-e-r*l,t-n-a*l)}const Zh=[[[0,22],[-14,25],[-34,22]],[[0,22],[16,23],[38,18]],[[0,-8],[-22,-4],[-40,-14],[-58,-18]],[[0,-8],[24,-10],[44,-20],[62,-26]],[[0,-34],[-10,-50],[-24,-64]],[[0,-34],[14,-56],[32,-78]],[[-34,22],[-62,34],[-92,54]],[[38,18],[64,38],[88,64]],[[-24,-64],[-56,-72],[-86,-88]],[[62,-26],[82,-56],[94,-92]]];function to(i,t){let e=1e9;for(const n of Zh)for(let o=0;o<n.length-1;o++)e=Math.min(e,sr(i,t,n[o][0],n[o][1],n[o+1][0],n[o+1][1]));return e}function ml(i){const t=[];let e=1;for(const n of Zh){let o=i*.45;for(let s=0;s<n.length-1;s++){const[r,a]=n[s],[l,c]=n[s+1],h=Math.hypot(l-r,c-a);for(;o<h;){const u=o/h;t.push([r+(l-r)*u-(c-a)/h*1.7*e,a+(c-a)*u+(l-r)/h*1.7*e]),e=-e,o+=i}o-=h}}return t}const Y2=ea.map(i=>io(ms(i.x*.022+3.1,i.z*.022-1.7,3,2,.5,101)*2.1*.55,-.35,1.35));function tn(i,t){let e=ms(i*.02,t*.02,4,2.05,.5,101)*2.85;e+=pl(i*.036+7.2,t*.036-4.1,2,2.1,.5,404)*.9-.35,e=li(e,0,1-Ge(6,16,Math.hypot(i-rs.x,t-rs.z))),e=li(e,0,1-Ge(7.5,15.5,Math.hypot(i-en.x,t-en.z)));const n=Math.hypot(i-mi.x,t-mi.z);e=li(e,0,1-Ge(10.5,22,n)),e=li(e,0,1-Ge(3,7.5,sr(i,t,rs.x,rs.z+2,en.x,en.z+3))),e=li(e,0,1-Ge(2.6,7,sr(i,t,en.x,en.z-3.5,mi.x,mi.z+6)));for(let r=0;r<ea.length;r++){const a=ea[r],l=Math.hypot(i-a.x,t-a.z);l<13&&(e=li(e,Y2[r],1-Ge(6,12.5,l)))}const o=ms(i*.035+11.4,t*.035-8.2,2,2,.5,888)*6,s=Math.max(Math.abs(i),Math.abs(t))+o*.5;if(s>108){const r=Ge(108,139,s);e+=r*r*21*(.72+.58*pl(i*.055,t*.055,3,2,.5,909))}return Math.abs(i-en.x)<3.55&&t>en.z-3.05&&t<en.z+5.75&&(e=Math.max(e,.06*(1-Ge(en.z+5.15,en.z+5.75,t)))),n<7.8&&(e=Math.max(e,.08*(1-Ge(7.1,7.8,n)))),e}function Z2(i,t){const e=tn(i,t),n=Math.hypot(i,t);if(n<140)return e;const o=Ge(140,215,n);return e+o*(16+34*pl(i*.014+3,t*.014,4,2.1,.5,77))}function $2(){const i=u0+1,t=new bn(c0,c0,u0,u0);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(i*i*4);for(let d=0;d<e.count;d++){const m=Z2(e.getX(d),e.getZ(d));e.setY(d,m),n[d*4]=m,n[d*4+3]=1}t.computeVertexNormals();const o=new Uint16Array(i*i*4);for(let d=0;d<o.length;d++)o[d]=lp.toHalfFloat(n[d]);const s=new Fi(o,i,i,Sn,Vi);s.magFilter=s.minFilter=Rn,s.needsUpdate=!0;const r=512,a=Tt.WORLD_SIZE,l=new Uint8Array(r*r*4);for(let d=0;d<r;d++)for(let m=0;m<r;m++){const x=((m+.5)/r-.5)*a,p=((d+.5)/r-.5)*a,g=ms(x*.22,p*.22,2,2,.5,611)*1.3,y=Math.min(sr(x,p,rs.x,rs.z+2,en.x,en.z+4),sr(x,p,en.x,en.z-3.5,mi.x,mi.z+5.5));let w=1-Ge(.55,1.75,y+g);w=Math.max(w,(1-Ge(.3,1.4,to(x,p)+g*.9))*.85);let M=1-Ge(6.5,11,Math.hypot(x-mi.x,p-mi.z)+g);for(const D of ea)M=Math.max(M,(1-Ge(2,6,Math.hypot(x-D.x,p-D.z)+g))*.85);const L=Math.abs(x-en.x)<3.9&&p>en.z-3.4&&p<en.z+5.6,R=1-Ge(4.5,8,Math.hypot((x-en.x)*.9,p-en.z-1)+g),P=Ge(-.12,.42,ms(x*.055,p*.055,3,2,.5,512));let T=(1-w)*(1-M*.9)*(1-R*.8)*(.45+.55*P);L&&(T=0);const A=(d*r+m)*4;l[A]=io(Math.max(w,R*.6),0,1)*255,l[A+1]=io(M,0,1)*255;const S=.55+.6*ms(x*.31+5,p*.31,2,2,.5,717)+.3*Ge(.05,.6,w)*(1-w);l[A+2]=L?0:io(S*(1-w*.8)*(1-M*.45)+.06,.05,1)*255,l[A+3]=io(T,0,1)*255}const c=new Fi(l,r,r);c.magFilter=c.minFilter=Rn,c.needsUpdate=!0;const h=ya(),u=new ui({roughness:1,metalness:0});u.customProgramCacheKey=()=>"ecos-ground",u.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:Be.uTime,uCorruption:Be.uCorruption,tMask:{value:c},tA:{value:h.litter.map},tAn:{value:h.litter.normalMap},tB:{value:h.moss.map},tBn:{value:h.moss.normalMap},tC:{value:h.mud.map},tCn:{value:h.mud.normalMap},tD:{value:h.rock.map},tDn:{value:h.rock.normalMap}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
            float dp = length(p - vec2(${mi.x.toFixed(1)}, ${mi.z.toFixed(1)}));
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
        totalEmissiveRadiance += mix(vec3(0.95, 0.24, 0.04), vec3(0.85, 0.09, 0.045), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`)};const f=new Ie(t,u);return f.receiveShadow=!0,f.matrixAutoUpdate=!1,{mesh:f,heightTex:s,maskTex:c,maskSpan:a,size:c0}}function j2(i){const t=new vn({side:Pn,depthWrite:!1,fog:!1,uniforms:{uTime:Be.uTime,uCorruption:Be.uCorruption,uFog:{value:i.color}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime; uniform float uCorruption; uniform vec3 uFog;
      ${Xl}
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
      }`}),e=new Ie(new hi(100,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function K2(i,t,e,n,o,s){const r=t+n/2,a=34;for(let l=0;l<a;l++){const c=l/a,h=e+o-4-c*(o-14),u=n*.47*Math.sin(Math.min(1,c*1.9+.22)*Math.PI*.5)*Math.pow(1-c,.62);for(const f of[-1,1]){const d=78+s()*34+c*24;i.fillStyle=`rgb(${d*.66|0},${d|0},${d*.34|0})`;const m=11;for(let x=0;x<m;x++){const p=x/m,g=r+f*u*p,y=h-u*p*.3+p*p*5,w=7.5*(1-p*.75);i.beginPath(),i.ellipse(g,y-w*.4,2.8*(1-p*.4),w,f*.35,0,Math.PI*2),i.ellipse(g,y+w*.4,2.6*(1-p*.4),w*.8,-f*.35,0,Math.PI*2),i.fill()}}}i.strokeStyle="#46502a",i.lineWidth=3,i.beginPath(),i.moveTo(r,e+o),i.lineTo(r,e+12),i.stroke()}function J2(i){const n=document.createElement("canvas");n.width=512,n.height=1024;const o=n.getContext("2d",{willReadFrequently:!0});o.lineCap="round",K2(o,26,0,460,1024,je(90210));const s=o.getImageData(0,0,512,1024).data;for(let a=0;a<s.length;a+=4)s[a+3]<8&&(s[a]=58,s[a+1]=84,s[a+2]=30);const r=new Fi(s,512,1024);return r.flipY=!0,r.colorSpace=nn,r.generateMipmaps=!0,r.minFilter=Ii,r.magFilter=Rn,r.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,r}function Q2(i,t,e,n,o,s,r,a,l,c,h,u,f){const d=Math.cos(o),m=Math.sin(o),[x,p]=c,g=[];let y=0,w=0,M=s;for(let T=0;T<=h;T++){const A=T/h,S=a*.5*(.55+.45*Math.sin(Math.min(1,A*1.6)*Math.PI*.5));g.push([y,w,S,A]),M-=l/h,y+=Math.cos(M)*(r/h),w+=Math.sin(M)*(r/h)}const L=(T,A)=>{const[S,D,Y]=T,z=A*Y,Z=Math.abs(A)*Y*f;return[t+d*S-m*z,e+D-Z,n+m*S+d*z]},R=(T,A)=>{const S=T[0],D=T[2],Y=Math.hypot(S,D)||1,z=.55+A*.35,Z=.75,et=Math.hypot(z,Z);return[S/Y*z/et,Z/et,D/Y*z/et]},P=[[-1,0],[0,1]];for(let T=0;T<h;T++)for(const[A,S]of P){const D=[[g[T],A],[g[T],S],[g[T+1],S],[g[T],A],[g[T+1],S],[g[T+1],A]];for(const[Y,z]of D){const Z=L(Y,z),et=R(Z,Y[3]);i.pos.push(...Z),i.nor.push(...et),i.uv.push(x+(p-x)*(z*.5+.5),Y[3]*.985+.004);const H=u*(.42+.58*Y[3]);i.col.push(H,H,H)}}}function t_(i){const t=new Ee;return t.setAttribute("position",new de(i.pos,3)),t.setAttribute("normal",new de(i.nor,3)),t.setAttribute("uv",new de(i.uv,2)),t.setAttribute("color",new de(i.col,3)),t}const e_=[0,1,2].map(i=>[(i+64/1024)/3,896/1024/3]);function gl(i,t,e=0){const n=i.attributes.uv,[o,s]=e_[t];for(let r=0;r<n.count;r++)n.setXY(r,o+s*Math.min(1,n.getX(r)),n.getY(r)+e);return i}function Au(i,t,e,n,o,s){const r=[],a=[],l=[],c=[];for(const d of n){const[m,x]=i(d),[p,g]=i(d+.05);for(let y=0;y<=o;y++){const w=y/o*Math.PI*2,M=Math.cos(w),L=Math.sin(w),R=t(w,d),P=(t(w+.02,d)-t(w-.02,d))/(2*.02)/Math.max(R,.001),T=(t(w,d+.02)-t(w,d-.02))/(2*.02);let A=M+L*P,S=L-M*P,D=-T-((p-m)*M+(g-x)*L)/.05;const Y=Math.hypot(A,D,S);r.push(m+M*R,d,x+L*R),a.push(A/Y,D/Y,S/Y),l.push(1-y/o,d/s)}}const u=o+1;for(let d=0;d<n.length-1;d++)for(let m=0;m<o;m++){const x=d*u+m;c.push(x,x+u,x+1,x+1,x+u,x+u+1)}const f=new Ee;return f.setAttribute("position",new de(r,3)),f.setAttribute("normal",new de(a,3)),f.setAttribute("uv",new de(l,2)),f.setIndex(c),f}function $h(i,{H:t,r0:e,sweep:n=.5}){const o=i()*40,s=i()*6.28,r=c=>{const h=Math.max(0,c)/t;return[Math.sin(h*2.6+o)*n-Math.sin(o)*n,Math.cos(h*2.1+s)*n*.8-Math.cos(s)*n*.8]},a=4+Math.floor(i()*3);return{axis:r,radius:(c,h)=>{const u=Math.min(1,Math.max(0,h)/t),f=Math.exp(-Math.max(0,h+.1)*2.1),d=.5+.5*Math.cos(c*a+o+Math.sin(c*2+s)*.8),m=1+.055*Math.sin(c*2+h*.7+o)+.045*Math.sin(c*3-h*1.3+s)+.03*Math.sin(h*2.9+c+o);return e*(1-u*.72)*m*(1+f*(.35+1.15*d*d))}}}function n_(i,t,e,n,o){const[s,r]=no[i.kind],{axis:a,radius:l}=$h(je(s),r),c=new bn(1,1,14,8),h=c.attributes.position,u=new ee().compose(new W(i.x,i.y,i.z),new Wn().setFromEuler(new an(i.rx,i.rotY,i.rz,"YXZ")),new W(i.sx,i.sy,i.sz)),f=new W,d=Math.PI/2-t+i.rotY;for(let m=0;m<h.count;m++){const x=(e+h.getY(m)*o)/i.sy,[p,g]=a(x),y=d-h.getX(m)*n/(l(d,x)*i.sx),w=.014+Math.pow(Math.abs(h.getX(m)*h.getY(m))*4,3)*.035,M=l(y,x)+w/i.sx;f.set(p+Math.cos(y)*M,x,g+Math.sin(y)*M).applyMatrix4(u),h.setXYZ(m,f.x,f.y,f.z)}return c.computeVertexNormals(),c}function i_(i,{H:t,r0:e,col:n,sweep:o,fork:s=!1}){const r=je(i),{axis:a,radius:l}=$h(r,{H:t,r0:e,sweep:o}),c=e*6.283*1.15,h=[Au(a,l,t,[-.5,-.15,.05,.22,.42,.7,1.05,1.5,2.1,2.9,3.9,5.1,6.6,8.4,10.4,12.6,t],22,c)],u=[Au(a,l,t,[-.5,.05,.45,1.2,3,6,10,t],9,c)],f=(d,m,x,p,g,y,w)=>{const[M,L]=a(d),R=[[M,d,L,p]];let P=Math.cos(m),T=Math.sin(m),A=g,[S,D,Y]=[M,d,L];const z=y?5:8,Z=[];for(let et=1;et<=z;et++){P+=(r()-.5)*.5,T+=(r()-.5)*.5,A+=(r()-.42)*.35;const H=Math.hypot(P,A,T);S+=P/H*(x/z),D+=A/H*(x/z),Y+=T/H*(x/z),R.push([S,D,Y,p*(1-et/z*.85)+.004]),!y&&et>2&&r()<.7&&Z.push([S,D,Y,et/z])}h.push(we(R,{sides:y?4:6,uRep:.35,vLen:1.6})),w&&u.push(we(R.filter((et,H)=>H%2===0),{sides:3,uRep:.35,vLen:1.6}));for(const[et,H,gt,V]of Z){const ot=r()*6.283,at=[[et,H,gt,p*(1-V)*.6+.006]];let[I,$,vt]=[et,H,gt];const _=x*(.25+r()*.25);for(let U=1;U<=4;U++)I+=(Math.cos(ot)+(r()-.5)*.8)*_*.25,vt+=(Math.sin(ot)+(r()-.5)*.8)*_*.25,$+=(.25+r()*.5)*_*.25,at.push([I,$,vt,(p*(1-V)*.6+.006)*(1-U*.22)]);h.push(we(at,{sides:3,uRep:.2,vLen:1.6}))}};for(let d=0;d<4;d++)f(1.7+r()*3.4,r()*6.283,.35+r()*1.5,.022+r()*.018,.05+r()*.3,1,!1);for(let d=0;d<8;d++)f(5.2+d*1.15+r(),r()*6.283,2.2+r()*2.4,e*(.3-d*.018),.55+r()*.6,0,d%2===0);if(s){const d=r()*6.283;f(2.6,d,7.5,e*.62,2.6,0,!0)}return{near:gl(Un(h),n),mid:gl(Un(u),n)}}function o_(i,t,e,n){const o=je(i),s=[],r=(a,l,c,h,u)=>{const f=[[...a,h]];let[d,m,x]=a,[p,g,y]=l;const w=u?5:11,M=[];for(let L=1;L<=w;L++){p+=(o()-.5)*(u?.8:.42),y+=(o()-.5)*(u?.8:.42),g+=(o()-.35)*(u?.4:.16);const R=Math.hypot(p,g,y);p/=R,g/=R,y/=R,d+=p*c/w,m+=g*c/w,x+=y*c/w,f.push([d,m,x,h*(1-L/w*.8)+.002]),u<2&&L>(u?1:3)&&o()<.62&&M.push([[d,m,x],[p,g,y],L/w])}s.push(we(f,{sides:u===0?7:3,uRep:.3,vLen:.9}));for(const[L,R,P]of M){const T=o()*6.283;r(L,[R[0]+Math.cos(T)*1.1,R[1]*.45+o()*.35,R[2]+Math.sin(T)*1.1],c*(.22+o()*.2),h*(1-P*.6)*.5,u+1)}};return r([0,-.12,0],[.12,1,.05],t,e,0),gl(Un(s),n)}function na(i,t,e,n,{cast:o=!0}={}){let s=0,r=0;for(const p of t)s+=p.attributes.position.count,r+=p.index?p.index.count:p.attributes.position.count;const a=n.reduce((p,g)=>p+g.lod.length,0),l=new Oh(a,s,r,e);l.castShadow=o,l.receiveShadow=!0,l.frustumCulled=!1,l.sortObjects=!1;const c=t.map(p=>l.addGeometry(p)),h=new Ne,u=new Kt;for(const p of n)h.position.set(p.x,p.y,p.z),h.rotation.set(p.rx||0,p.rotY||0,p.rz||0,"YXZ"),h.scale.set(p.sx??p.scale??1,p.sy??p.scale??1,p.sz??p.scale??1),h.updateMatrix(),p.slot=p.lod.map(([g])=>{const y=l.addInstance(c[g]);return l.setMatrixAt(y,h.matrix),l.setColorAt(y,u.setScalar(p.tone??1)),l.setVisibleAt(y,!1),y}),p.on=-1;i.add(l);let f=1e9,d=1e9,m=1/0;function x(p,g,y=!1){if(!(!y&&Math.hypot(p-f,g-d)<2)){f=p,d=g;for(let w=0;w<n.length;w++){const M=n[w],L=Math.hypot(M.x-p,M.z-g);let R=-1;if(w<m)for(let P=0;P<M.lod.length;P++)L>=M.lod[P][1]&&L<M.lod[P][2]&&(R=P);R!==M.on&&(M.on>=0&&l.setVisibleAt(M.slot[M.on],!1),R>=0&&l.setVisibleAt(M.slot[R],!0),M.on=R)}}}return{mesh:l,update:x,setLimit(p){m=p,x(f===1e9?0:f,d===1e9?0:d,!0)}}}const no=[[11,{H:17,r0:.3,col:0}],[23,{H:19,r0:.4,col:1,sweep:.35}],[37,{H:16,r0:.24,col:2,sweep:.8}],[41,{H:18,r0:.34,col:0,sweep:.7,fork:!0}],[59,{H:20,r0:.46,col:2,sweep:.3}],[67,{H:15,r0:.2,col:1,sweep:1}]],jh=[[5,4.2,.03,2],[8,5.6,.04,0],[13,3,.022,2],[21,6.4,.05,1]],s_=no.length,r_=jh.length,a_=i=>no[i][1].r0*1.12,Eu=17,l_=62;function c_(i,t,e){const n=[];for(const[l,c]of no){const h=i_(l,c);n.push(h.near,h.mid)}for(const[l,c,h,u]of jh)n.push(o_(l,c,h,u));const o=Tn("barks",{normal:1.9}),s=o.onBeforeCompile;o.onBeforeCompile=l=>{s(l),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBark;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vBark = position + batchingMatrix[3].xyz * vec3(1.7, 0.0, 1.3);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.075, 0.022) * (0.4 + fine), foot * 0.7); }`)};for(const l of t)l.lod=[[l.kind*2,0,Eu],[l.kind*2+1,Eu,l_]];for(const l of e)l.lod=[[no.length*2+l.kind,0,24]];const r=na(i,n.slice(0,no.length*2),o,t);for(const l of e)l.lod[0][0]-=no.length*2;const a=na(i,n.slice(no.length*2),o,e);return{update(l,c){r.update(l,c),a.update(l,c)},setLimit:(l,c)=>{r.setLimit(l),a.setLimit(Math.floor(e.length*c))}}}function u_(i,t){const e=["rock","stump","log","branch","chip"],n={rock:46,stump:40,log:46,branch:26,chip:12},o=[],s={};for(const r of e)s[r]=o.length,o.push(...Ma(r).map(a=>a.geo));for(const r of t)r.lod=[[s[r.group]+r.piece,0,n[r.group]]];return na(i,o,Tn("props",{normal:1.2}),t)}function h_(i,t){const e=["bush","scrub","nettle"],n={bush:24,scrub:24,nettle:15},o=[],s={};for(const l of e)s[l]=o.length,o.push(...Ma(l).map(c=>c.geo));for(const l of t)l.lod=[[s[l.group]+l.piece,0,n[l.group]]];const r=ya().plants,a=new ui({map:r.map,normalMap:r.normalMap,alphaTest:.4,side:$e,roughness:.62,color:11120021});return a.customProgramCacheKey=()=>"bushes",a.onBeforeCompile=l=>{l.uniforms.uTime=Be.uTime,l.uniforms.uWind=Be.uWind,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Yl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_BATCHING
        transformed.xz += windAt(batchingMatrix[3].xz + position.xz) * position.y * 0.035;
      #endif`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`
      { vec2 nx = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0;
        normal = normalize(tbn * vec3(nx, sqrt(max(1.0 - dot(nx, nx), 0.05)))); }`)},na(i,o,a,t)}const f_=i=>Ma(i).length,Tu=(i,t)=>Ma(i)[t].size;function d_(i,{wind:t=!0,backlight:e=1,card:n=!1}={}){const o=new ui({map:i,vertexColors:!0,alphaTest:.42,side:$e,roughness:.78,metalness:0});return o.alphaToCoverage=!0,o.customProgramCacheKey=()=>`foliage${t}${e}${n}`,o.onBeforeCompile=s=>{s.uniforms.uTime=Be.uTime,s.uniforms.uWind=Be.uWind,s.uniforms.uTexSize={value:new Ot(i.image.width,i.image.height)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Yl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
        #endif`)},o}function Cu(i,t,{geo:e,count:n,span:o,mat:s,key:r,minVeg:a=0,height:l=1,seed:c,leaf:h=!1}){const u=je(c),f=new o2;for(const p of Object.keys(e.attributes))f.setAttribute(p,e.attributes[p]);e.index&&f.setIndex(e.index);const d=new Float32Array(n*4);for(let p=0;p<n;p++)d[p*4]=u()*o,d[p*4+1]=u()*o,d[p*4+2]=u()*Math.PI*2,d[p*4+3]=u();f.setAttribute("aInst",new al(d,4)),f.instanceCount=n;const m=s.onBeforeCompile;s.customProgramCacheKey=()=>`cover-${r}`,s.onBeforeCompile=p=>{m&&m(p),Object.assign(p.uniforms,{uTime:Be.uTime,uWind:Be.uWind,uViewer:Be.uViewer,tHeight:{value:t.heightTex},tMask:{value:t.maskTex}}),p.vertexShader.includes("windAt")||(p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${Yl}`)),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
          ${h?`vec4 mk = texture2D(tMask, cvBase / ${t.maskSpan.toFixed(1)} + 0.5);
          cvScale = edge * step(aInst.w, mk.b) * mix(0.065, 0.150, fract(aInst.w * 13.7)) * step(y, 9.0);`:`cvScale = edge * keep * mix(0.55, 1.25, fract(aInst.w * 13.7)) * ${l.toFixed(2)};`}
          float c = cos(aInst.z), s = sin(aInst.z); cvRot = mat2(c, s, -s, c);
        }`).replace("#include <beginnormal_vertex>",`coverSetup();
        vec3 objectNormal = normal;
        ${h?"mat3 tip = leafTip(); objectNormal = tip * objectNormal;":""}
        objectNormal.xz = cvRot * objectNormal.xz;`).replace("#include <begin_vertex>",h?`vec3 transformed = tip * (position * vec3(1.0, mix(0.3, 2.2, fract(aInst.w * 71.3)), 1.0) * cvScale);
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
varying float vTip; varying float vRnd;`)};const x=new Ie(f,s);return x.frustumCulled=!1,x.receiveShadow=!0,i.add(x),{mesh:x,setFraction:p=>{f.instanceCount=Math.floor(n*p)}}}function p_(i,t,e){const n=new bn(1,1,2,2),o=n.attributes.position;for(let f=0;f<o.count;f++){const d=o.getX(f)*2,m=o.getY(f)*2;o.setXYZ(f,o.getX(f),d*d*.16+m*m*.12+m*d*.05,o.getY(f))}n.computeVertexNormals();const s=n.attributes.normal;for(let f=0;f<s.count;f++)s.getY(f)<0&&s.setXYZ(f,-s.getX(f),-s.getY(f),-s.getZ(f));const r=new ui({map:ya().plants.map,alphaTest:.5,side:$e,roughness:.74});r.alphaToCoverage=!0,r.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`
      { float k = floor(fract(aInst.w * 57.31) * 16.0);
        vMapUv = vec2(0.5, 0.0) + (vec2(mod(k, 4.0), 3.0 - floor(k / 4.0)) + clamp(uv, 0.02, 0.98)) * 0.125; }`),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <map_fragment>",`#include <map_fragment>
      { // Most are long dead, a few still hold colour
        float a = fract(vRnd * 91.7), b = fract(vRnd * 37.9);
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(vec3(l) * vec3(1.05, 0.78, 0.55), diffuseColor.rgb * vec3(0.92, 0.76, 0.62), 0.25 + 0.75 * a * a);
        diffuseColor.rgb *= mix(0.10, 1.35, b * b * b); }`)};const a=Cu(t,e,{geo:n,count:34e3,span:20,mat:r,key:"leaf",leaf:!0,seed:71}),l=je(5),c={pos:[],nor:[],uv:[],col:[]};for(let f=0;f<9;f++)Q2(c,0,.02,0,f/9*Math.PI*2+l()*.6,1-l()*.45,.8+l()*.35,.34,1.5,[26/512,486/512],5,.7+l()*.5,.25);const h=d_(J2(i),{wind:!1}),u=Cu(t,e,{geo:t_(c),count:420,span:46,mat:h,key:"fern",minVeg:.52,height:.72,seed:133});return{setQuality(f){a.setFraction(f),u.setFraction(Math.min(1,f*1.3))}}}function m_(){const i={masonry:[],rock:[],planks:[],wood:[],shingles:[],iron:[],bone:[],cloth:[],glow:[]};let t=0,e=0,n=0,o=0;const s={at(r,a,l,c=0){return t=r,e=a,n=l,o=c,s},add(r,a,l=0,c=0,h=0,u=0,f=0,d=0,m=1){return ce(a,l,c,h,u,f,d,m),ce(a,t,e,n,0,o,0),i[r].push(a),s},world(r,a){const l=Math.cos(o),c=Math.sin(o);return[t+r*l+a*c,n-r*c+a*l]},build(r){const a={masonry:Tn("masonry",{triplanar:.42,space:"world",vertexColors:!0,normal:1}),rock:Tn("rock",{triplanar:.4,space:"world",vertexColors:!0,normal:1.1}),planks:Tn("planks",{vertexColors:!0,normal:1}),wood:Tn("deadwood",{vertexColors:!0,normal:1}),shingles:Tn("shingles",{vertexColors:!0,normal:1.1}),iron:Tn("rust",{triplanar:1.6,space:"world",vertexColors:!0,metalness:.55}),bone:Tn("bone",{triplanar:1.3,space:"world",vertexColors:!0}),cloth:Tn("cloth",{triplanar:1.1,space:"world",vertexColors:!0,side:$e}),glow:g_()},l=[];for(const d of Object.keys(i)){if(!i[d].length)continue;const m=Un(i[d]),x=new Ie(m,a[d]);x.receiveShadow=d!=="glow",x.matrixAutoUpdate=!1,x.name=`static-${d}`,r.add(x),d!=="glow"&&l.push(m.attributes.position.array)}let c=0;for(const d of l)c+=d.length;const h=new Float32Array(c);c=0;for(const d of l)h.set(d,c),c+=d.length;const u=new Ee;u.setAttribute("position",new ie(h,3));const f=new Ie(u,new Po({side:$e}));return f.castShadow=!0,f.frustumCulled=!1,f.visible=!1,r.add(f),{proxy:f}}};return s}function g_(){const i=new Po({vertexColors:!0,toneMapped:!1});return i.customProgramCacheKey=()=>"flame",i.onBeforeCompile=t=>{t.uniforms.uTime=Be.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vFl; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFl;`)},i}const Jn=(i,t,e)=>new Kt(i,t,e);function as(i,t,e,n,o=.14,s=.022){const r=new fe(s*.85,s*1.15,o,8,1);i.add("bone",pt(r,16777215),t,e+o/2,n);const a=new hi(.013,6,6);a.scale(1,2.3,1),i.add("glow",pt(a,Jn(9,3.6,.9)),t,e+o+.028,n)}function ls(i,t,e,n=.018,o=0){const s=[];for(let r=0;r<=8;r++){const a=r/8;s.push([t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a-Math.sin(a*Math.PI)*o,t[2]+(e[2]-t[2])*a,n])}i.add("cloth",pt(we(s,{sides:5}),9403484))}function ia(i,t,e,n,o,s=1){const r=Math.floor((e-n)/(.115*s));for(let a=0;a<r;a++){const l=new mn(.04*s,.011*s,5,8);l.scale(.7,1.35,1),i.add("iron",pt(l,10129288),t,e-a*.115*s,o,0,a%2*Math.PI*.5,0)}}let h0=null;function cs(){return h0||(h0=Zl([on.ellipsoid([0,.1,-.015],[.078,.082,.1],0,.02),on.ellipsoid([0,.045,.055],[.056,.055,.05],0,.03),on.box([0,-.005,.066],[.036,.03,.03],.012,0,.02),on.cone([-.058,.055,.05],[-.062,.05,-.01],.012,.01,0,.015),on.cone([.058,.055,.05],[.062,.05,-.01],.012,.01,0,.015),on.ellipsoid([-.029,.068,.102],[.02,.018,.026],0,.01,!0),on.ellipsoid([.029,.068,.102],[.02,.018,.026],0,.01,!0),on.ellipsoid([0,.036,.108],[.01,.016,.02],0,.008,!0),on.box([0,-.006,.1],[.03,.0022,.012],.001,0,.004,!0)],[-.1,-.06,-.14],[.1,.2,.13],.0165,{color:(i,t,e)=>{const n=Math.min(Math.hypot(Math.abs(i)-.029,t-.068),Math.hypot(i,t-.036)+.008),o=e>.05?ze.smoothstep(n,.01,.026)*.92+.08:1;return[o,o,o]}})),h0.clone()}const Qo=4,x_=new Kt(1,.46,.15);function v_(i,t,e,n){const o=je(n),s=tn(t,e),r=1.45+o()*.35,a=(o()-.5)*.22,l=(o()-.5)*.22;i.at(0,0,0,0);const c=[];for(let u=0;u<=7;u++){const f=u/7;c.push([t+a*f+Math.sin(f*7+n)*.012,s-.25+(r+.25)*f,e+l*f+Math.cos(f*6+n)*.012,.022-f*.005])}i.add("wood",pt(we(c,{sides:7,vLen:.8}),10519656));const h=[t+a,s+r,e+l];for(let u=0;u<4;u++){const f=new mn(.03,.016,5,9);i.add("cloth",pt(f,u>1?788486:2759698),h[0],h[1]-.1+u*.03,h[2],Math.PI/2+(o()-.5)*.5,0,o()*3)}return new W(h[0],h[1]+.02,h[2])}function __(i,t,e,n){const o=tn(t,e);i.at(t,o,e,n);const s=5.3,r=[];for(let f=0;f<=10;f++)r.push([Math.sin(f*.5)*.02+f*.008,-.4+(s+.4)*f/10,0,.115-f*.0028]);i.add("wood",pt(we(r,{sides:14,vLen:1.4,cap:!0}),9270364)),i.add("iron",pt(Xe([.06,s-.45,0],[.75,s-.05,0],.022,.02,7),6971482)),i.add("iron",pt(Xe([.75,s-.05,0],[1.42,s-.02,0],.02,.018,7),6971482)),i.add("iron",pt(Xe([.07,s-1.05,0],[.7,s-.1,0],.012,.012,5),5918794));const a=new fe(.05,.24,.14,18,1,!0);i.add("iron",pt(a,4867136),1.44,s-.1,0);const l=new hi(.062,12,10);i.add("glow",pt(l,Jn(30,19,8.5)),1.44,s-.19,0);const[c,h]=i.world(1.44,0);i.at(0,0,0,0);const u=[];for(let f=0;f<=14;f++){const d=f/14;u.push([t+-26*d,o+s-.15+d*1.5-Math.sin(d*Math.PI)*1.3,e+15*d,.006])}return i.add("iron",pt(we(u,{sides:4}),328965)),new W(c,o+s-.26,h)}function M_(i,t,e){const n=[],o=(L,R,P,T,A,S=1)=>{const D={x:L.x,y:L.y,z:L.z,color:R,power:P,range:T,flick:A,haze:S,seed:n.length*1.7,dist:0,on:!0,k:1,shown:1};return n.push(D),D},s=t.map(([L,R],P)=>{const T=v_(i,L,R,40+P*13);return o({x:T.x,y:T.y+.16,z:T.z},x_,17,17,.22).flame=!0,T}),r=__(i,e.x,e.z,e.yaw);o({x:r.x,y:r.y-.05,z:r.z},new Kt(1,.7,.4),26,22,.02,.75).bulb=!0;const a=o({x:0,y:-50,z:0},new Kt(1,1,1),0,14,.3,1);a.on=!1,a.k=0;const l=[],c=[];let h=null;const u=new ee;function f(L){for(let S=0;S<Qo;S++){const D=new Wh(16777215,0,18,1.9);D.userData.haze=1,L.add(D),l.push(D),c.push({e:null,level:0})}const R=new bn(.3,.62);R.translate(0,.27,0);const P=new vn({transparent:!0,depthWrite:!1,blending:ah,blendSrc:lh,blendDst:Qr,uniforms:{uTime:Be.uTime},vertexShader:`
        varying vec2 vUv; varying float vS;
        void main() {
          vUv = uv;
          vec3 c = instanceMatrix[3].xyz; vS = c.x * 3.7 + c.z * 1.9;
          float k = instanceMatrix[1].y;
          vec3 to = cameraPosition - c; vec3 r = normalize(vec3(to.z, 0.0, -to.x));
          gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * sqrt(k) + vec3(0.0, position.y * k, 0.0), 1.0);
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
        }`}),T=new To(R,P,s.length),A=new ee;s.forEach((S,D)=>T.setMatrixAt(D,A.makeTranslation(S.x,S.y,S.z))),T.frustumCulled=!1,L.add(T),h=T}function d(L,R){L.on=R}let m=0;function x(L,R,P,T,A,S=14,D=1){a.x=L,a.y=R,a.z=P,a.color.copy(T),a.power=A,a.range=S,a.haze=D,a.on=!0,a.k=1,m=.06}function p(L,R){for(let P=0;P<n.length;P++){const T=n[P];if(T.k>.4&&Math.hypot(T.x-L,T.z-R)<T.range*.36)return!0}return!1}const g=new Array(Qo).fill(null);let y=1e9,w=1e9;function M(L,R,P,T=0,A=0){m>0?m-=L:a.on=!1;for(let Y=0;Y<n.length;Y++){const z=n[Y],Z=z.on?1:0;z.k+=(Z-z.k)*Math.min(1,L*(z.on?1.1:7)),!z.on&&z.k<.02&&(z.k=0);const et=z.k*(1-A*.45);if(z.flame&&Math.abs(et-z.shown)>.012){z.shown=et;const H=s[Y];h.setMatrixAt(Y,u.makeScale(1,Math.max(et,1e-4),1).setPosition(H.x,et>.02?H.y:-60,H.z)),h.instanceMatrix.needsUpdate=!0}}if(P){const Y=Math.hypot(P.x-y,P.z-w)>12;y=P.x,w=P.z;for(let z=0;z<Qo;z++)g[z]=null;for(let z=0;z<n.length;z++){const Z=n[z];Z.dist=Z===a?Z.k>0?-1e6:1e9:Z.k>0?Math.hypot(Z.x-y,Z.z-w)-Z.range*.5:1e8;for(let et=0;et<Qo;et++)if(!(g[et]&&g[et].dist<=Z.dist)){for(let H=Qo-1;H>et;H--)g[H]=g[H-1];g[et]=Z;break}}for(const z of c)if(z.e===a&&a.k>0?z.level=1:z.e&&g.includes(z.e)?z.level=Math.min(1,z.level+L*1.6):z.level=Y||a.k>0?0:Math.max(0,z.level-L*2.4),!(z.level>0&&z.e)){z.e=null;for(let Z=0;Z<Qo&&!z.e;Z++){let et=!1;for(const H of c)H.e===g[Z]&&(et=!0);et||(z.e=g[Z])}z.level=Y?1:0}}const D=w<13.2&&w>6.8&&Math.abs(y)<3.8||w>13.2?1:0;for(let Y=0;Y<c.length;Y++){const{e:z,level:Z}=c[Y],et=l[Y];if(!z){et.intensity=0;continue}const H=R+z.seed,gt=Math.sin(H*7.3)*.45+Math.sin(H*17.9+1.2)*.3+Math.cos(H*27.1)*.25;et.position.set(z.x+gt*.012,z.y+gt*.02,z.z),et.color.copy(z.color),et.distance=z.range;const V=z.bulb&&Math.sin(R*1.7)+Math.sin(R*.63+2)>1.55-T*1.5&&Math.sin(R*43)*Math.sin(R*17.3)>-.1?.12:1;et.intensity=(z.indoor?D:1)*z.power*Z*z.k*V*(1-A*.35)*(1+gt*(z.flick+T*(z.flame?.16:0))),et.userData.haze=z.haze}}return{add:o,finish:f,update:M,lights:l,emitters:n,setLit:d,flash:x,isLit:p}}const kr=["Meu pai sumiu em agosto de 2004. Saiu atrás do cachorro e não voltou. Eu tinha sete anos.","Minha mãe foi atrás dele. Também não voltou.","Ontem de madrugada o telefone tocou. Era a voz dela, igualzinha. Pediu pra eu vir até o poste do fim da estrada.","Eu vim."],y_={title:"pra quem acordar aqui",body:`Não foi sonho não. Eu também achei.
Deixei a lanterna e o facão em cima da mesa. O facão aguenta uns cinco golpes, depois tem que passar na pedra.
Atrás da casa tem um arco. Faltam dez pedaços nele. Eu achei quatro.
Aqui a gente morre e acorda no poste de novo. Só que volta faltando alguma coisa na cabeça.
Dirceu`,aside:"A letra do meu pai."},w_=[{title:"primeira coisa",body:`Repara nos grilos. Quando eles param é porque tem coisa perto. Toda vez.
Apaga a luz, abaixa e fica atrás de um tronco grosso. Eles não enxergam através de pau.
Dirceu`},{title:"dia 6 ou 7",body:`O do sorriso anda quando eu ando. Eu paro, ele para. Fica lá, olhando.
Se correr ele vem. Joguei uma garrafa longe e ele foi atrás do barulho. Funciona com quase todos.
Dirceu`},{title:"",body:`Lembrei de onde eu conheço o do sorriso. É o Adilson do caminhão. O cartaz dele ficou anos no posto, ele ria daquele jeito na foto.
Então é isso. Quem fica aqui muito tempo vira um deles.
Dirceu`,aside:"Há quanto tempo meu pai está aqui?"},{title:"não responde",body:`O alto, das cornetas, hoje me chamou com a voz do meu irmão. Meu irmão morreu em 98.
Ele usa a voz de quem a gente ama. Quando ele grita, os outros vêm. Sai de perto antes.
Dirceu`,aside:"O telefone. Ontem. Não era ela."},{title:"Dirceu, achei sua letra na mesa",body:`Eu vim te buscar. O comprido não anda enquanto eu olho pra ele. Só que olhar dói, e uma hora a gente pisca.
Olha, vai andando de costas e põe uma árvore no meio.
Neide`,aside:"Ela chegou até aqui."},{title:"sobre aquela batida",body:`Dá pra ver eles atrás das árvores quando a gente solta. Só que cada vez vai embora uma coisa.
Hoje foi o nome da nossa rua. Ontem eu fiquei uma hora tentando lembrar o rosto da criança.
Se for usar, usa pouco.
D.`},{title:"achei ele",body:`Ele não tem mais os olhos. Não me conheceu. Veio pra cima de mim com a faca.
Aí eu cantei a música da criança, aquela que eu inventei. Ele parou e ficou ouvindo com a cabeça de lado.
A caixinha toca a mesma música. Tem que deixar tocar até o fim.
Neide`,aside:"Os sem olhos. Um deles é o meu pai."},{title:"o magro, que anda de quatro",body:`Não adianta esconder dele se você veio correndo. Ele segue o pé da gente na folha.
Luz na cara ele não aguenta. Fogo vermelho nenhum deles aguenta.
Quando juntar os dez vem tudo de uma vez. Não para pra nada. Corre.
Neide`},{title:"faz quanto tempo?",body:`Não lembro mais a rua nem o seu nome, meu bem. Lembro que tem sete anos e lembro da música.
Se um dia você vier, toca pra mim também. Se eu estiver sem os olhos, não precisa ter medo de mim.
Mãe`,aside:"Os dois. São os dois."},{title:"",body:`se não olha o comprido não acha
eu resolvi isso

escutar precisa. olho não precisa

neide não vem
não deixa a criança vir`}],us={dirceu:{name:"DIRCEU, 41 ANOS",face:"man",scratched:!0,seed:98,lines:["Saiu atrás do cachorro e não","voltou. Visto no poste do fim","da estrada, 3 de agosto de 2004.","","Qualquer notícia, falar com Neide."],title:"Desaparecido",aside:"É o meu pai. Fui eu que tirei essa foto. Alguém riscou os olhos."},neide:{name:"NEIDE, 38 ANOS",face:"woman",scratched:!0,seed:131,head:"DESAPARECIDA",lines:["Entrou na mata procurando o","marido, 19 de agosto de 2004.","Levou uma caixinha de música.","","A criança está com a avó."],title:"Desaparecida",aside:"Minha avó nunca me mostrou esse cartaz."},adilson:{name:"ADILSON, 52 ANOS",face:"smile",seed:77,lines:["Caminhoneiro. Parou pra ver um","barulho no mato e largou o","caminhão ligado. Março de 1999.","","Muito querido, sempre sorrindo."],title:"Desaparecido",aside:"Esse sorriso."},jonas:{name:"JONAS, 24 ANOS",face:"thin",seed:45,lines:["Entrou pra caçar no feriado e","não levou comida. A mochila foi","achada vazia. Junho de 2001.","","Recompensa pra quem achar."],title:"Desaparecido",aside:"Quanto tempo ele passou fome aqui?"},valdir:{name:"SEU VALDIR, 61",face:"old",seed:19,lines:["Do carro de som. O carro ainda","estava falando quando acharam,","na beira da mata. Outubro de 1987.","","Todo mundo conhecia a voz dele."],title:"Desaparecido",aside:"Um homem que era só voz."}},Ru=["Como era mesmo o nome da nossa rua?","O cachorro. Ele tinha um nome.","Não consigo lembrar do rosto da minha mãe.","Por que eu vim aqui?","Meu nome. Eu tenho um nome."],Pu=["o nome da sua rua","o nome do cachorro","o rosto da sua mãe","por que veio","o seu nome"],Lu={bandage:"Atadura. Tecla 1 pra usar.",pills:"Calmante. Tecla 2, se a cabeça começar a ir embora.",bottle:"Garrafa vazia. Tecla 3 joga longe. Eles vão no barulho.",flare:"Sinalizador. Tecla 4 acende no chão.",music:"É a minha caixinha. Ela levou com ela. Tecla 5 dá corda.",bark:"Um latido. Parece que é pra eu ir pra lá.",bark2:"É o Fumaça. Não pode ser. Já faz mais de vinte anos.",siren:"Não responde. Não é ela.",knock:"Tem alguém batendo na parede.",smile:"Ele parou quando eu parei."},S_={pai:"Pai?",mae:"Mãe. Sou eu."},b_={pai:"Ele não me vê, mas veio atrás.",mae:"Ela está cantando baixinho."};function A_({remembered:i,memory:t}){const e=i.includes("pai"),n=i.includes("mae");return e&&n?{title:"Os três na estrada",text:`Eles não passaram do arco. Ficaram um de cada lado, segurando o resto, até eu sair.
Cinco da manhã, um caminhão passando. No banco, do meu lado, a caixinha tocou sozinha. Eu deixei tocar até o fim.`}:t<=1?{title:"Alguém saiu",text:`Do outro lado era estrada. Cinco da manhã, um caminhão parou. O motorista perguntou meu nome.
Eu disse que já ia lembrar.`}:e||n?{title:"Você saiu",text:`${e?"Meu pai":"Minha mãe"} parou no arco e não quis passar. Virou o rosto pro lado da mata, como quem espera alguém.
Hoje fui até o poste de novo. De dia. Deixei a caixinha no chão, tocando.`}:{title:"Você saiu",text:`Do outro lado era estrada. Cinco da manhã, um caminhão passando. O motorista jurou que não tem mata nenhuma ali.
Hoje o telefone tocou. Era a voz dela. Eu não atendi.`}}function Kh(i,t,e){const n=t.getImageData(0,0,i.width,i.height);for(let o=0;o<n.data.length;o+=4){if(!n.data[o+3])continue;const s=(e()+e()-1)*15;n.data[o]+=s,n.data[o+1]+=s,n.data[o+2]+=s*.9}t.putImageData(n,0,0)}function E_(i,t,e,n=3){const o=Math.min(2,window.devicePixelRatio||1);i.width=t*o,i.height=e*o;const s=i.getContext("2d");s.scale(o,o);const r=je(n);s.beginPath(),s.moveTo(16,5),s.lineTo(t-7,3+r()*3),s.lineTo(t-5,e-26);for(let a=t-5;a>14;a-=5+r()*9)s.lineTo(a,e-16-r()*9-Math.sin(a*.012)*8);for(let a=e-26;a>8;a-=17)s.lineTo(16-r()*3,a),s.lineTo(12,a-3),s.lineTo(20+r()*3,a-5),s.lineTo(21,a-11),s.lineTo(11+r()*3,a-12);s.closePath(),s.save(),s.shadowColor="rgba(0,0,0,.75)",s.shadowBlur=26,s.shadowOffsetY=12,s.fillStyle="#cfc6ab",s.fill(),s.restore(),s.clip(),s.strokeStyle="rgba(70, 96, 128, .34)",s.lineWidth=1;for(let a=74;a<e;a+=30)s.beginPath(),s.moveTo(0,a+.5),s.lineTo(t,a+.5+(r()-.5)),s.stroke();s.strokeStyle="rgba(158, 58, 52, .42)",s.beginPath(),s.moveTo(66.5,0),s.lineTo(66.5,e),s.stroke();for(let a=0;a<9;a++){const l=r()*t,c=r()*e,h=30+r()*130,u=s.createRadialGradient(l,c,h*.1,l,c,h),f=.05+r()*.13;u.addColorStop(0,`rgba(84, 62, 34, ${f*.5})`),u.addColorStop(.86,`rgba(84, 62, 34, ${f})`),u.addColorStop(1,"rgba(84, 62, 34, 0)"),s.fillStyle=u,s.fillRect(0,0,t,e)}for(const[a,l,c,h]of[[0,e*.49,t,e*.5],[t*.53,0,t*.52,e]]){const u=c-a>h-l,f=u?s.createLinearGradient(0,l-9,0,l+9):s.createLinearGradient(a-9,0,a+9,0);f.addColorStop(0,"rgba(40,28,14,0)"),f.addColorStop(.48,"rgba(40,28,14,.24)"),f.addColorStop(.52,"rgba(255,250,228,.3)"),f.addColorStop(1,"rgba(255,250,228,0)"),s.fillStyle=f,u?s.fillRect(0,l-9,t,18):s.fillRect(a-9,0,18,e)}Kh(i,s,r)}function T_(i,t){const e=(s,r,a,l,c,h=0,u=7)=>{i.fillStyle=s,i.beginPath(),i.ellipse(r,a,l,c,0,h,u),i.fill()},n=(s,r,a,l,c)=>{i.fillStyle=s,i.fillRect(r,a,l,c)},o=t==="thin";if(t==="woman"&&e("#1c1c1c",48,58,29,42),e("#2d2d2d",48,122,o?38:47,38),n("#7f7f7f",o?41:38,72,o?14:20,18),e("#9a9a9a",48,52,o?16:t==="smile"?23:20,27),t==="old"?(e("#c9c9c9",30,46,5,12),e("#c9c9c9",66,46,5,12),e("#8a8a8a",48,31,17,9,3.1,6.3),n("#4a4a4a",33,44,13,9),n("#4a4a4a",50,44,13,9),n("#a8a8a8",35,46,9,5),n("#a8a8a8",52,46,9,5),n("#4a4a4a",45,47,6,2),n("#cfcfcf",38,63,20,5)):t==="smile"?(e("#3a3a3a",48,30,27,13,3,6.4),n("#3a3a3a",20,30,56,5)):(e("#1c1c1c",48,32,o?18:22,15,3,6.4),t==="woman"?e("#9a9a9a",48,46,16,12):(n("#1c1c1c",o?30:27,30,5,18),n("#1c1c1c",o?61:64,30,5,18))),t!=="old"&&(n("#333",35,46,10,3),n("#333",51,46,10,3)),o&&(e("#6a6a6a",37,60,4,9),e("#6a6a6a",59,60,4,9)),n("#5d5d5d",46,50,4,10),t==="smile"){e("#141414",48,62,17,11,0,3.15);for(let s=0;s<9;s++)n("#e2e2e2",34+s*3.2,62,2.4,5-Math.abs(s-4)*.5)}else n("#333",40,66,16,2),t==="man"&&e("#5d5d5d",48,72,15,8,0,3.15)}function Jh(i=512,t="dirceu"){const e=us[t]||us.dirceu,n=document.createElement("canvas"),o=Math.round(i*1.36);n.width=i,n.height=o;const s=n.getContext("2d",{willReadFrequently:!0}),r=je(e.seed),a=i/512;s.beginPath(),s.moveTo(6*a,9*a);for(let x=6;x<506;x+=9+r()*22)s.lineTo(x*a,(4+r()*7)*a);for(let x=8;x<o/a-8;x+=14+r()*40)s.lineTo((506-r()*6)*a,x*a);for(let x=504;x>8;x-=9+r()*22)s.lineTo(x*a,o-(4+r()*(x<110?22:7))*a);for(let x=o/a-20;x>8;x-=14+r()*40)s.lineTo((4+r()*6)*a,x*a);s.closePath(),s.clip(),s.fillStyle="#b9ac8c",s.fillRect(0,0,i,o),s.textAlign="center",s.fillStyle="#15120e",s.font=`900 ${80*a}px Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Black', sans-serif`,s.fillText(e.head||"DESAPARECIDO",i/2,92*a,i*.86);const[l,c,h,u]=[136*a,116*a,240*a,286*a],f=document.createElement("canvas");f.width=96,f.height=114;const d=f.getContext("2d",{willReadFrequently:!0});d.fillStyle="#b7b7b7",d.fillRect(0,0,96,114),d.filter="blur(1.2px)",T_(d,e.face);const m=d.getImageData(0,0,96,114).data;s.fillStyle="#a99d80",s.fillRect(l,c,h,u),s.fillStyle="#15120e";for(let x=0;x<114;x++)for(let p=0;p<96;p++){const g=1-m[(x*96+p)*4]/255,y=Math.sqrt(g)*1.16*(.92+r()*.16);s.fillRect(l+p/96*h,c+x/114*u,h/96*y,u/114*y)}s.strokeStyle="#15120e",s.lineWidth=2*a,s.strokeRect(l,c,h,u),s.lineCap="round";for(let x=0;e.scratched&&x<46;x++){const p=x%2?.4:.6,g=l+h*(p+(r()-.5)*.12),y=c+u*(.42+(r()-.5)*.05),w=-.9+r()*.7,M=(16+r()*34)*a;s.strokeStyle=r()>.35?"rgba(66, 12, 8, .82)":"rgba(196, 184, 152, .8)",s.lineWidth=(1+r()*2.4)*a,s.beginPath(),s.moveTo(g-Math.cos(w)*M,y-Math.sin(w)*M),s.lineTo(g+Math.cos(w)*M,y+Math.sin(w)*M*(.8+r()*.5)),s.stroke()}s.fillStyle="#1a1610",s.font=`700 ${31*a}px 'Courier New', Courier, monospace`,s.fillText(e.name,i/2,450*a),s.font=`600 ${20.5*a}px 'Courier New', Courier, monospace`,e.lines.forEach((x,p)=>s.fillText(x,i/2,(490+p*28)*a,i*.9));for(let x=0;x<7;x++){const p=r()*i,g=r()*o,y=(40+r()*150)*a,w=s.createRadialGradient(p,g,y*.3,p,g,y),M=.05+r()*.12;w.addColorStop(0,`rgba(82, 54, 24, ${M*.35})`),w.addColorStop(.9,`rgba(82, 54, 24, ${M})`),w.addColorStop(1,"rgba(82, 54, 24, 0)"),s.fillStyle=w,s.fillRect(0,0,i,o)}for(const[x,p,g,y]of[[0,o*.5,i,o*.503],[i*.497,0,i*.5,o]])s.strokeStyle="rgba(40, 28, 14, .30)",s.lineWidth=1.6*a,s.beginPath(),s.moveTo(x,p),s.lineTo(g,y),s.stroke(),s.strokeStyle="rgba(255, 246, 220, .22)",s.beginPath(),s.moveTo(x+2*a,p+2*a),s.lineTo(g+2*a,y+2*a),s.stroke();return Kh(n,s,r),n}const f0=(i,t,e=14)=>pt(new Bi(i.map(([n,o])=>new Ot(n,o)),e),t);function C_(){const i=Un([pt(new fe(.044,.044,.085,20,1),12168596),pt(ce(new mn(.03,.003,5,18),0,.043,0,Math.PI/2),9273704),pt(ce(new mn(.016,.003,5,14),0,.043,0,Math.PI/2),9273704),pt(ce(new Ye(.09,.082,.003),.045,0,.04,0,.35,0),11576459),pt(ce(new Ye(.03,.03,.002),-.03,.005,.034,0,-.72,0),8002580)]),t=Un([f0([[0,0],[.03,0],[.03,.062],[.022,.072],[.022,.078]],9062940),f0([[.027,.074],[.027,.1],[0,.102]],13222578),pt(new fe(.0308,.0308,.036,14,1,!0).translate(0,.032,0),12037527)]),e=f0([[0,.004],[.034,0],[.037,.01],[.037,.15],[.03,.18],[.014,.215],[.013,.262],[.016,.264],[.016,.276],[.01,.276],[.01,.215]],3941394,18),n=Un([pt(new fe(.016,.016,.21,14),8197904),pt(new fe(.0168,.0168,.03,14).translate(0,.095,0),12102544),pt(new fe(.0172,.0172,.012,14).translate(0,-.1,0),2762276),pt(new fe(.0165,.0165,.04,14).translate(0,-.02,0),10128756)]),o=Un([pt(xe(.15,.06,.11,.004,3,3).translate(0,.03,0),5910552),pt(ce(xe(.15,.012,.11,.003,3,4),0,.105,-.05,-1.15),5910552),pt(xe(.128,.004,.088,.001,2,5).translate(0,.0615,0),6952722),pt(ce(new fe(.014,.014,.06,14),-.018,.068,.006,0,0,Math.PI/2),11831868),pt(xe(.06,.004,.016,.001,2,6).translate(-.018,.066,.028),10130826),pt(ce(we([[0,0,0,.003],[.02,0,0,.003],[.03,.014,0,.003]],{sides:5}),.075,.028,0),11831868),pt(new er(.014,.022,10).translate(.04,.078,0),12891812),pt(new fe(.004,.005,.022,7).translate(.04,.096,0),13809308),pt(new hi(.0062,9,7).translate(.04,.112,0),13809308),pt(ce(new fe(.0016,.0016,.022,5),.048,.111,0,0,0,-.7),13809308)]);return{bandage:i,pills:t,bottle:e,flare:n,music:o}}function R_(i,t){const e=Tt.LANDMARKS,n=[{kind:"bandage",x:t.x+.1,y:t.y,z:t.z+.1,flat:!0},{kind:"bottle",x:2.05,z:16.4},{kind:"bottle",x:-2.2,z:1.4}],o=(l,...c)=>c.forEach(h=>n.push({kind:h,...i(e[l],2.7)}));o(0,"bottle"),o(1,"flare"),o(2,"music"),o(3,"bandage","bottle"),o(4,"pills","flare"),o(5,"bandage"),o(6,"pills","flare","bottle"),o(7,"bandage","bottle"),o(8,"pills","flare"),o(9,"bandage","flare");const s=["bottle","pills","bottle","flare","bottle","bandage"],r=je(77);let a=0;return ml(31).forEach(([l,c])=>{e.some(h=>Math.hypot(h.x-l,h.z-c)<14)||Math.hypot(l,c-10)<22||a>=14||n.push({kind:s[a++%s.length],x:l*.985+(r()-.5)*.5,z:c*.985+(r()-.5)*.5})}),n}const P_={bandage:"Pegar a atadura",pills:"Pegar o calmante",bottle:"Pegar a garrafa",flare:"Pegar o sinalizador",music:"Pegar a caixinha"};function L_(i,{interactables:t,free:e,cabin:n}){const o=C_(),s=R_(e,n);let r=0;for(const P of Object.values(o))r+=P.attributes.position.count;const a=new ui({vertexColors:!0,roughness:.42,metalness:.08,emissive:2759696,emissiveIntensity:.35}),l=new Oh(s.length+2,r,0,a);l.name="pocket-items",l.receiveShadow=!0,l.sortObjects=!1;const c={};for(const[P,T]of Object.entries(o)){for(const A of Object.keys(T.attributes))["position","normal","color"].includes(A)||T.deleteAttribute(A);c[P]=l.addGeometry(T)}const h=new ee,u=new Wn,f=new an,d=new W,m=new W(1,1,1),x=(P,T,A,S,D,Y,z)=>l.setMatrixAt(P,h.compose(d.set(T,A,S),u.setFromEuler(f.set(D,Y,z)),m)),p=s.map((P,T)=>{const A=l.addInstance(c[P.kind]),S=P.kind==="bottle"||P.kind==="flare"||P.kind==="bandage"&&!P.flat,D={bandage:P.flat?.043:.044,pills:0,bottle:.036,flare:.018,music:0}[P.kind],Y=P.y??tn(P.x,P.z)+.035;x(A,P.x,Y+D,P.z,S?Math.PI/2:0,T*1.7,S?0:T%3*.03);const z={id:P.kind==="music"?"music_box":`${P.kind}_${T}`,type:"pocket",kind:P.kind,label:P_[P.kind],x:P.x,y:Y+.1,z:P.z,collected:!1,mesh:null,slot:A};return t.push(z),z});i.add(l);const g=[],y={bottle:l.addInstance(c.bottle),flare:l.addInstance(c.flare)};for(const P of Object.values(y))l.setVisibleAt(P,!1);function w(P,T,A,S,D){g.length=0,g.push({kind:P,id:y[P],x:T.x,y:T.y,z:T.z,vx:A.x*S,vy:A.y*S+2.6,vz:A.z*S,spin:0,land:D}),l.setVisibleAt(y[P],!0)}function M(P,T){for(let A=g.length-1;A>=0;A--){const S=g[A],D=S.x+S.vx*P,Y=S.z+S.vz*P;S.vy-=15*P;const z=S.y+S.vy*P;S.spin+=P*14;const Z=tn(D,Y)+.05,et=T?.blocked(S.x,S.z,D,Y,.1,.04);if(z<=Z||et){g.splice(A,1),S.kind==="bottle"?l.setVisibleAt(S.id,!1):x(S.id,S.x,tn(S.x,S.z)+.05,S.z,Math.PI/2,S.spin,0),S.land(S.x,Math.max(Z,z),S.z);continue}S.x=D,S.y=z,S.z=Y,x(S.id,S.x,S.y,S.z,S.spin,S.spin*.4,0)}}function L(P){P.collected=!0,l.setVisibleAt(P.slot,!1)}function R(){g.length=0;for(const P of Object.values(y))l.setVisibleAt(P,!1);for(const P of p)P.collected=!1,l.setVisibleAt(P.slot,!0)}return{take:L,launch:w,update:M,reset:R,douse:()=>l.setVisibleAt(y.flare,!1)}}function I_(i,t,e,n,o){const s=je(4107);i.at(t,0,e);const r=(I,$,vt,_)=>n.push({type:"box",minX:t+I,maxX:t+$,minZ:e+vt,maxZ:e+_}),a=[10256227,9072728,10717808,8218194],l=I=>I[Math.floor(s()*I.length)],c=(I,$,vt,_,U,X)=>{const st=[],ut=()=>(s()-.5)*.022;for(let xt=0;xt<=5;xt++){const Mt=xt/5;st.push([I+(_-I)*Mt+ut(),$+ut(),vt+(U-vt)*Mt+ut(),X*(1.04-Mt*.08)])}i.add("wood",pt(we(st,{sides:10,uRep:1,vLen:1.7,cap:!0}),l(a)))},h=(I,$,vt,_,U,X,Q=0,st=0,ut=0,xt=16777215,Mt="x",rt=.012)=>i.add("planks",pt(Co(xe(I,$,vt,rt,3,Math.floor(s()*1e5)),.72,Mt!=="x"),xt),_,U,X,Q,st,ut),u=.158,f=.292,d=11;for(let I=0;I<d;I++){const $=.17+I*f,vt=.34+s()*.1,_=$+f*.5;if($>1.3&&$<2.25?(c(-3.5-vt,$,-3,-.72,-3,u),c(.72,$,-3,3.5+vt,-3,u)):c(-3.5-vt,$,-3,3.5+vt,-3,u),$<2.36?(c(-3.5-vt,$,3,-1.22,3,u),c(1.22,$,3,3.5+vt,3,u)):c(-3.5-vt,$,3,3.5+vt,3,u),I!==d-1)for(const U of[-1,1])_>1.35&&_<2.2?(c(U*3.5,_,-3-vt,U*3.5,U<0?-1.95:-.95,u),c(U*3.5,_,U<0?-.55:.35,U*3.5,3+vt,u)):c(U*3.5,_,-3-vt,U*3.5,3+vt,u)}r(-3.68,3.68,-3.2,-2.82),r(-3.68,-3.32,-3.2,3.2),r(3.32,3.68,-3.2,3.2),r(-3.68,-1.22,2.82,3.2),r(1.22,3.68,2.82,3.2);const m=(I,$,vt,_,U,X)=>{const Q=Math.cos(X),st=Math.sin(X),ut=(xt,Mt,rt,ct,B=0,It=.34,Et=7165508)=>h(xt,Mt,It,I+rt*Q,$+ct,vt-rt*st,0,X,B,Et);ut(_+.22,.09,0,U/2+.03),ut(_+.3,.08,0,-U/2-.03,0,.42),ut(.09,U+.1,-_/2-.04,0),ut(.09,U+.1,_/2+.04,0),ut(.035,U,0,0,0,.05),ut(_,.035,0,.02,0,.05)};m(0,1.78,-3,1.36,.92,0),m(-3.5,1.78,-1.25,1.36,.86,Math.PI/2),m(3.5,1.78,-.3,1.26,.86,Math.PI/2);for(const[I,$]of[[-1,-1.25],[1,-.3]])h(.05,.17,1.75,I*3.7,1.62,$,.16,0,0,12101780,"z"),h(.05,.15,1.7,I*3.72,1.96,$,-.11,0,0,10522752,"z");for(let I=0;I<17;I++){const $=-3.28+I*.41;h(.4,.09,6,$,.018+s()*.006,0,0,0,(s()-.5)*.008,l([10323048,9270877,11572856]),"z",.008)}for(let I=0;I<9;I++)h(7.3+s()*.12,.09,.255,(s()-.5)*.08,.015+s()*.008,3.24+I*.262,0,(s()-.5)*.008,0,l([10524038,9142901,11774104]),"x",.012);h(2.8,.12,.42,0,-.06,5.74,0,.02,0,10129280);const x=new bn(2.7,1.8,22,14),p=x.attributes.position;for(let I=0;I<p.count;I++)p.setZ(I,.075+Math.abs(Math.sin(p.getX(I)*3+p.getY(I)*4))*.012);x.rotateX(-Math.PI/2),x.computeVertexNormals();const g=new Float32Array(p.count*3);for(let I=0;I<p.count;I++){const $=Math.abs(p.getX(I))/1.35,vt=Math.abs(p.getZ(I))/.9,_=Math.max($,vt),U=_>.84?[.3,.22,.13]:_>.72?[.05,.035,.03]:[.24,.035,.028];g.set(U,I*3)}x.setAttribute("color",new ie(g,3)),i.add("cloth",x,.1,0,.62,0,.06,0);const y=.62,w=5.42,M=5.05;for(const I of[-1,1]){const $=new bn(9.6,M,24,12),vt=$.attributes.position,_=$.attributes.uv;for(let xt=0;xt<vt.count;xt++){const Mt=vt.getX(xt)/9.6,rt=.5-vt.getY(xt)/M;vt.setZ(xt,-Math.sin((Mt+.5)*Math.PI)*.09*(.4+rt)+Math.sin(Mt*23+rt*9)*.014+rt*12%1*0),_.setXY(xt,Mt*4.2,(1-rt)*2.3)}const U=$.clone(),X=U.index.array;for(let xt=0;xt<X.length;xt+=3)[X[xt],X[xt+1]]=[X[xt+1],X[xt]];U.computeVertexNormals(),$.computeVertexNormals();const Q=(xt,Mt)=>(xt.rotateZ(0),xt.translate(0,-M/2,Mt),xt.rotateX(-(Math.PI/2-y)),xt.rotateY(I*Math.PI/2),xt);i.add("shingles",pt(Q($,.06),16777215),I*0,w,1.05),i.add("planks",pt(Q(U,-.04),9075304),0,w,1.05);const st=I*Math.cos(y)*M,ut=w-Math.sin(y)*M;h(.07,.17,9.6,st,ut,1.05,0,0,0,6969932,"z");for(const xt of[-3.78,5.88])h(M,.2,.06,I*Math.cos(y)*M/2,w-Math.sin(y)*M/2-.02,xt,0,0,-I*y,6969932);for(let xt=0;xt<8;xt++){const Mt=-3.3+xt*1.24;D_(i,[0,w-.14,Mt],[st*.99,ut-.1,Mt],.055,l(a))}}c(0,w-.08,-3.9,0,6,.11);for(const I of[-1,1])c(I*3.5,3.4,-3.9,I*3.5,5.7,.13);for(const I of[-3.02,3.02])for(let $=0;$<25;$++){const vt=-3.66+$*.305,_=Math.max(.1,w-.1-Math.abs(vt)*Math.tan(y)-3.2);_<.16||h(.285,_,.05,vt,3.2+_/2,I,0,0,(s()-.5)*.012,l([10128508,8747112,11246988]),"z",.008)}for(const I of[-1.4,1.2])c(-3.5,3.08,I,3.5,I,.12);for(const I of[-3.2,3.2])i.add("wood",pt(we([[I,-.2,5.15,.14],[I+.03,1.2,5.15,.115],[I,2.85,5.15,.11]],{sides:9,vLen:1.7}),l(a))),i.add("wood",pt(Xe([I,2.25,5.15],[I-Math.sign(I)*.6,2.82,5.15],.06,.055,7),l(a))),n.push({type:"cylinder",x:t+I,z:e+5.15,r:.17}),c(I,.92,3.1,I,5.15,.055),c(I,.5,3.1,I,5.15,.045),c(I,.92,5.15,I-Math.sign(I)*1.55,5.15,.055),i.add("wood",pt(Xe([I-Math.sign(I)*1.55,0,5.15],[I-Math.sign(I)*1.55,1.02,5.15],.06,.055,7),l(a))),r(Math.min(I,I-Math.sign(I)*1.6)-.06,Math.max(I,I-Math.sign(I)*1.6)+.06,5.08,5.22),r(I-.08,I+.08,3.1,5.2);c(-3.7,2.94,5.15,3.7,5.15,.12);for(const I of[-1.24,1.24])h(.13,2.42,.4,I,1.21,3,0,0,0,7165508,"z");h(2.66,.15,.42,0,2.46,3,0,0,.012,7165508);const L=-1.18,R=3.18,P=(I,$,vt,_=0)=>ce(ce(I,$,vt,_),L,0,R,0,-1.98,.02);for(let I=0;I<5;I++)i.add("planks",pt(Co(P(xe(.215,2.22,.05,.012,2,I+60),.12+I*.222,1.16+(I===3?-.03:0)),.72,!0),l([9402982,8219482])));for(const I of[.42,1.85])i.add("iron",pt(P(new Ye(1,.07,.066),.55,I),9274752));i.add("iron",pt(P(new mn(.06,.011,6,14),.98,1.12,.05),11182746));const T=1.25,A=(I,$,vt,_,U,X,Q=0)=>i.add("masonry",pt(xe(I,$,vt,.06,5,Math.floor(s()*1e5)),16777215),_,U,X,0,Q,0);A(.98,6.1,1.5,-4.08,3,T),A(1.14,.24,1.66,-4.08,6.1,T),A(.44,1.3,.34,-3.14,.65,T-.7),A(.44,1.3,.34,-3.14,.65,T+.7),A(.52,.3,1.82,-3.12,1.4,T),A(.4,1.5,1.1,-3.18,2.3,T),A(.95,.1,1.6,-3,.08,T),i.add("iron",pt(new Ye(.03,1.2,1.1),1184016),-3.33,.7,T),h(.44,.09,1.95,-3.06,1.6,T,0,0,0,8020816,"z");for(let I=0;I<4;I++)i.add("wood",pt(Xe([-3.12+I*.03,.18+I%2*.07,T-.32+I*.05],[-2.98,.2+I%2*.08,T+.3-I*.05],.05,.045,7),2760988));for(let I=0;I<26;I++){const $=new xa(.018+s()*.03,0),vt=s();i.add("glow",pt($,Jn(2.6*vt+.1,.5*vt+.02,.05*vt)),-3.08+(s()-.5)*.26,.15+s()*.07,T+(s()-.5)*.7)}r(-3.42,-2.72,T-.95,T+.95),r(-4.7,-3.5,T-.85,T+.85);for(const[I,$]of[[-.65,.12],[-.52,.07],[.5,.16],[.63,.09]])as(i,-3,1.645,T+I,$);i.add("bone",cs(),-3.02,1.7,T-.02,-.1,Math.PI/2+.3,0,1.15);const S=-1.45;for(let I=0;I<4;I++)h(2.92,.055,.262,(s()-.5)*.04,.845,S-.4+I*.268,0,0,0,l([9269847,8086347,10190948]),"x",.01);for(const I of[-1.26,1.26]){for(const $ of[-.42,.42])h(.1,.82,.1,I,.42,S+$,0,0,0,7033922,"z");h(.05,.1,.84,I,.72,S,0,0,0,7033922,"z")}r(-1.46,1.46,S-.56,S+.56),i.add("iron",pt(new fe(.075,.095,.07,14),11569754),1.18,.905,S-.25),i.add("iron",pt(new fe(.028,.055,.05,12),11569754),1.18,.965,S-.25);const D=new hi(.02,8,8);D.scale(1,2.2,1),i.add("glow",pt(D,Jn(11,4.6,1.2)),1.18,1.03,S-.25),as(i,-1.28,.872,S-.32,.17,.028),as(i,-1.18,.872,S-.38,.08,.026),as(i,-1.33,.872,S-.2,.05,.03),[[5906200,.2],[2241594,.18],[4930076,.21]].forEach(([I,$],vt)=>i.add("cloth",pt(xe($,.035,.14,.004,1,vt+9),I),-.42+vt*.01,.89+vt*.037,S-.36,0,.3-vt*.28,0)),h(.98,.1,1.96,-2.72,.34,-1.88,0,0,0,7297350,"z"),h(.98,.72,.07,-2.72,.52,-2.82,0,0,0,7297350);for(const I of[-3.15,-2.29])for(const $ of[-2.8,-.96])h(.08,.5,.08,I,.27,$,0,0,0,6244921,"z");const z=new bn(.98,1.86,18,30),Z=z.attributes.position;for(let I=0;I<Z.count;I++){const $=Z.getX(I),vt=Z.getY(I),_=Math.exp(-(($*2.4)**2)-((vt+.1)*1.3)**2)*.17;Z.setZ(I,.12+_+Math.sin($*9+vt*5)*.013+Math.sin(vt*13-$*4)*.011-(Math.abs($)>.46?.17:0))}z.rotateX(-Math.PI/2),z.computeVertexNormals(),i.add("cloth",pt(z,6051144),-2.72,.36,-1.88);const et=new hi(.2,14,10);et.scale(1.5,.42,.85),i.add("cloth",pt(et,9142898),-2.74,.52,-2.56,.12,.08,0),r(-3.32,-2.18,-2.9,-.88);const H=2.65,gt=.6;for(let I=0;I<3;I++)h(.355,.055,1.8,H-.355+I*.36,.815,gt,0,0,0,l([9269847,10190948]),"z",.01);for(const I of[-.44,.44])for(const $ of[-.8,.8])h(.09,.8,.09,H+I,.4,gt+$,0,0,0,7033922,"z");h(.86,.04,1.6,H,.26,gt,0,0,0,8086347,"z"),r(H-.56,H+.56,gt-.92,gt+.92),U_(i,H+.08,.28,gt-.42,.42,.2,s);for(let I=0;I<5;I++)Iu(i,H-.1+s()*.4,.28,gt+.15+I*.13,.17+s()*.12,s);h(.05,.1,1.5,3.3,2.38,1.9,0,0,0,7033922,"z");for(let I=0;I<4;I++){const $=1.35+I*.36;i.add("iron",pt(new mn(.02,.005,5,8,4.2),11577503),3.25,2.32,$),I%2?ia(i,3.22,2.28,1.45+I*.1,$,.8):(i.add("wood",pt(Xe([3.24,2.28,$],[3.24,1.72,$],.014,.016,6),8019784)),i.add("iron",pt(new Ye(.02,.16,.1),12235434),3.24,1.68,$+.03,.1,0,0))}for(const[I,$]of[[2.35,1.55],[2.35,2.05]]){h(1.5,.045,.26,I,$,-2.7,0,0,0,8086347);for(let vt=0;vt<7;vt++)Iu(i,I-.62+vt*.2+s()*.05,$+.02,-2.7+(s()-.5)*.06,.12+s()*.16,s)}i.add("planks",pt(Co(new fe(.19,.18,.05,14),1.4),9269847),1.95,.25,-.55,1.35,.4,0);for(let I=0;I<3;I++){const $=I/3*6.283;i.add("wood",pt(Xe([1.95+Math.cos($)*.11,.25+Math.sin($)*.11,-.55],[2.02+Math.cos($)*.19,.27+Math.sin($)*.17,-.12],.018,.014,6),8019784))}const V=1.95,ot=3.98;ia(i,V,2.86,2.52,ot,.9),i.add("iron",pt(new fe(.02,.12,.09,8),9274752),V,2.44,ot),i.add("iron",pt(new fe(.105,.115,.03,8),9274752),V,2.12,ot);for(let I=0;I<4;I++){const $=I/4*Math.PI*2+.4;i.add("iron",pt(new fe(.007,.007,.28,5),9274752),V+Math.cos($)*.092,2.27,ot+Math.sin($)*.092)}const at=new hi(.038,10,10);at.scale(1,1.9,1),i.add("glow",pt(at,Jn(16,6,1.3)),V,2.25,ot);for(let I=0;I<5;I++)for(let $=0;$<8-I;$++){const vt=-3+$*.185+I*.09;vt>-1.65||i.add("wood",pt(Xe([vt,.15+I*.155,3.28],[vt+(s()-.5)*.03,.15+I*.155,3.7+s()*.12],.078+s()*.012,.075,8),l(a)))}r(-3.2,-1.6,3.2,3.85),z_(i,2.85,.06,4.55),n.push({type:"cylinder",x:t+2.85,z:e+4.55,r:.36}),i.add("bone",cs(),0,2.74,3.24,.25,0,0,1.7);for(const I of[-1,1]){const $=vt=>i.add("bone",pt(we(vt.map(([_,U,X,Q])=>[I*_,U,X,Q]),{sides:6}),13154458));$([[.07,2.98,3.2,.022],[.24,3.1,3.24,.02],[.42,3.32,3.3,.014],[.46,3.58,3.3,.005]]),$([[.24,3.1,3.24,.016],[.22,3.3,3.34,.004]]),$([[.36,3.24,3.28,.014],[.58,3.34,3.36,.004]])}for(const[I,$]of[[-.85,.5],[-.62,.36],[.78,.55]]){ls(i,[I,2.86,5.15],[I,2.86-$,5.15],.006);for(let vt=0;vt<3;vt++)i.add("bone",pt(Xe([I-.05,2.86-$-vt*.05,5.15],[I+.05,2.88-$-vt*.05,5.16],.008,.006,5),14208176))}i.add("wood",pt(we([[3.9,-.15,7,.42],[3.9,.12,7,.33],[3.9,.46,7,.31]],{sides:13,uRep:2,vLen:1.7,flare:.3,cap:!0}),9072728)),i.add("wood",pt(Xe([3.98,.48,7.02],[4.42,1.08,7.18],.017,.021,6),10123866)),i.add("iron",pt(xe(.05,.19,.11,.01,1,3),12630192),3.95,.5,7,0,.3,.6),n.push({type:"cylinder",x:t+3.9,z:e+7,r:.45});for(let I=0;I<9;I++)for(const $ of[-1,1]){const vt=$*(3.4+Math.sin(I*.9+$)*.35),_=9+I*1.75,U=.95+s()*.3,X=(s()-.5)*.45;if(!(s()<.18)&&(i.add("wood",pt(we([[vt,-.2,_,.062],[vt+X*.4,U*.5,_,.055],[vt+X,U,_+(s()-.5)*.15,.045]],{sides:7,vLen:1.7,cap:!0}),l(a))),I<8&&s()<.7)){const Q=s()<.3?-.55:0;i.add("wood",pt(Xe([vt,.72,_],[$*(3.4+Math.sin((I+1)*.9+$)*.35),.74+Q,_+1.8],.036,.03,6),l(a)))}}return o.add(N_(t,e)),{tableZ:S,benchX:H,benchZ:gt,lantern:new W(t+V,2.2,e+ot+.12),lamp:new W(t+.75,1.72,e+S+.35),hearth:new W(t-2.65,.55,e+T)}}function D_(i,t,e,n,o){i.add("wood",pt(Xe(t,e,n,n*.92,6),o))}function Iu(i,t,e,n,o,s){const r=.028+s()*.022,a=[new Ot(0,0),new Ot(r,0),new Ot(r,o*.6),new Ot(r*.35,o*.78),new Ot(r*.35,o),new Ot(0,o)],l=[3951158,4863008,3029570,5722175][Math.floor(s()*4)];i.add("iron",pt(new Bi(a,9),l),t,e,n)}function U_(i,t,e,n,o,s,r){const a=(l,c,h,u,f,d,m)=>i.add("planks",pt(Co(xe(l,c,h,.008,2,Math.floor(r()*1e5)),.9,m),10521200),t+u,e+f,n+d);for(const l of[-1,1])a(o,s*.46,.02,0,s*.25,l*o/2,!1),a(o,s*.46,.02,0,s*.77,l*o/2,!1),a(.02,s*.46,o,l*o/2,s*.25,0,!0),a(.02,s*.46,o,l*o/2,s*.77,0,!0)}function z_(i,t,e,n,o,s=.86){const r=[];for(let c=0;c<=8;c++)r.push(new Ot(.27+Math.sin(c/8*Math.PI)*.065,c/8*s));const a=new Bi(r,16),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getY(c)*.8,l.getX(c)*1.6);i.add("planks",pt(a,10126440),t,e,n),i.add("planks",pt(Co(new fe(.265,.265,.02,16),1),6969414),t,e+s-.04,n);for(const c of[.12,.34,.68,.9]){const h=.275+Math.sin(c*Math.PI)*.065;i.add("iron",pt(new fe(h,h,.045,16,1,!0),9274752),t,e+s*c,n)}}function N_(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024/2;const o=n.getContext("2d"),s=je(66),r=(m,x=5,p="rgba(14,11,9,0.85)")=>{for(let g=0;g<4;g++)o.strokeStyle=p,o.globalAlpha=.35+s()*.3,o.lineWidth=x*(.4+s()*.7),o.beginPath(),m.forEach(([y,w],M)=>o[M?"lineTo":"moveTo"](y+(s()-.5)*4,w+(s()-.5)*4)),o.stroke();o.globalAlpha=1};for(let m=0;m<4;m++)for(let x=0;x<5;x++){const p=30+x*74,g=40+m*74;for(let y=0;y<4;y++)r([[p+y*12,g],[p+y*12+3,g+46]],4);r([[p-7,g+38],[p+46,g+8]],4)}const a=560;r([[a,130],[a,330]],20),r([[a,330],[a-20,480]],9),r([[a,330],[a+20,480]],9),r([[a-6,165],[a-52,270],[a-46,400]],7),r([[a+6,165],[a+52,270],[a+46,400]],7),o.fillStyle="rgba(190,180,160,0.5)",o.beginPath(),o.ellipse(a,100,20,29,0,0,7),o.fill();for(const m of[430,470,655,700])r([[m,60+s()*40],[m+4,490]],11);const l=[];for(let m=0;m<150;m++)l.push([870+Math.cos(m*.21)*m*.62,180+Math.sin(m*.21)*m*.62]);r(l,5,"rgba(72,10,8,0.9)"),o.fillStyle="rgba(60,8,6,0.85)",o.font="italic 700 50px Georgia, serif",o.save(),o.translate(760,372),o.rotate(-.05),o.fillText("ELE OUVE",0,0),o.fillText("OS PASSOS",-14,62),o.restore();const c=new Ol(n);c.colorSpace=nn,c.anisotropy=4;const h=new ui({map:c,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),u=new bn(2,1);ce(u,i+2.35,1.72,t+2.815,0,Math.PI,0);const f=new bn(2,1);ce(f,i-2.35,1.72,t+2.815,0,Math.PI,0);const d=new Ie(Un([u,f]),h);return d.receiveShadow=!0,d}const Qi=[16777215,14276303,12895940,15262422];function Du(i,t,e,n,o){const s=Math.max(3,Math.round(i/.45)),r=Math.max(3,Math.round(t/.45)),a=new Ye(i,t,e,s,r,2);a.translate(0,t/2,0);const l=a.attributes.position,h=je(o)()*40;for(let u=0;u<l.count;u++){const f=l.getX(u),d=l.getY(u),m=d/t,x=n*(.5+.5*Math.sin(f*1.9+h)*Math.sin(f*.73+h*2)+.18*Math.sin(f*7+h));l.setY(u,d-x*t*m*m)}return a.computeVertexNormals(),Do(a,(u,f,d)=>(Math.sin(u*4.1+h)*Math.sin(f*3.7+h)+Math.sin(d*9+u*6))*.022)}function Br(i,t,e,n,o=0){const s=new Ye(i,t,e,6,14,5);s.translate(0,t/2,0);const r=s.attributes.position,l=je(n)()*60;for(let c=0;c<r.count;c++){const h=r.getY(c)/t,u=1-h*.34-Math.pow(h,7)*.4;r.setX(c,r.getX(c)*u+o*h*h),r.setZ(c,r.getZ(c)*u)}return s.computeVertexNormals(),Do(s,(c,h,u)=>(Math.sin(c*2.3+h*1.1+l)*.05+Math.sin(h*3.4+u*2.6+l)*.045+Math.sin(c*8+u*7+h*5)*.012)*Math.min(1,i))}function _o(i,t){const e=new xa(i,1);return Do(e,(n,o,s)=>Math.sin(n*9/i*.3+t)*Math.sin(o*8/i*.3+t*2)*Math.sin(s*7/i*.3+1)*i*.32)}function Uu(i,t,e,n,o,s,r,a=0){const l=je(s),c=Math.cos(a),h=Math.sin(a),u=Array.from({length:5},()=>[Math.round(l()*2-1)*.5,Math.round(l()*4-2)*.35]);for(let f=0;f<4;f++){const[d,m]=[u[f],u[f+1]],x=Math.hypot(m[0]-d[0],m[1]-d[1]);if(x<.05)continue;const p=new Ye((x+.05)*o,.055*o,.03);i.add("glow",pt(p,r),t+(d[0]+m[0])/2*o*c,e+(d[1]+m[1])/2*o,n-(d[0]+m[0])/2*o*h,0,a,Math.atan2(m[1]-d[1],m[0]-d[0]))}}let d0=null;function zu(){return d0||(d0=Zl([on.ellipsoid([0,0,0],[.16,.13,.15],0,.05),on.cone([0,.06,-.05],[0,.42,-.18],.06,.02,0,.07),on.cone([-.08,.02,0],[-.3,.08,-.06],.05,.02,0,.06),on.cone([.08,.02,0],[.3,.08,-.06],.05,.02,0,.06)],[-.36,-.18,-.26],[.36,.48,.2],.045)),d0.clone()}function xl(i,t,e,n,o,s){const r=(a,l,c=.012)=>i.add("wood",pt(Xe([t+a[0]*o,e+a[1]*o,n],[t+l[0]*o,e+l[1]*o,n+(s()-.5)*.03],c,c*.7,5),10126186));r([0,.5],[0,-.05]),r([-.32,.27],[.32,.3]),r([0,-.02],[-.22,-.5]),r([0,-.02],[.22,-.5]),r([-.24,.5],[0,.12]),r([.24,.5],[0,.12]);for(let a=0;a<3;a++){const l=new mn(.034*o*2,.007,5,8);i.add("cloth",pt(l,9403484),t,e+(.26+a*.02)*o,n,.4*a,0,0)}}function F_(i,t){const e=Tt.LANDMARKS,n=[],o=(f,d,m)=>{const[x,p]=i.world(f,d);t.push({type:"cylinder",x,z:p,r:m})};let s,r,a;const l=(f,d=0)=>{s=e[f],r=je(900+f*77),a=tn(s.x,s.z),i.at(s.x,a,s.z,d)},c=(f,d)=>{const[m,x]=i.world(f,d);return tn(m,x)-a},h=(f,d,m,x,p)=>{const[g,y]=i.world(f,m);n.push({x:g,y:a+d,z:y,color:new Kt(x),power:p})},u=(f,d,m,x,p="rock")=>{for(let g=0;g<f;g++){const y=r()*6.283,w=d+r()*(m-d),M=x*(.35+r()*r()*1.3);i.add(p,pt(_o(M,g+1),Qi[g%4]),Math.cos(y)*w,c(Math.cos(y)*w,Math.sin(y)*w)+M*.25,Math.sin(y)*w,r(),r()*6,0)}};for(let f=0;f<e.length;f++){l(f,f*.63),i.add("masonry",pt(xe(1.35,.26,1.35,.07,5,f+1),14276303),0,.06,0),i.add("masonry",pt(xe(1.02,.24,1.02,.06,5,f+21),15262422),0,.28,0,0,.12,0),i.add("rock",pt(Br(.62,.86,.62,f+40),16777215),0,.34,0),i.add("masonry",pt(xe(.84,.14,.84,.05,5,f+61),15262422),0,1.13,0,0,.3,0);for(let d=0;d<4;d++)Uu(i,Math.sin(d*Math.PI/2)*.29,.74,Math.cos(d*Math.PI/2)*.29,.2,f*7+d,Jn(.45,.85,1.35),d*Math.PI/2);t.push({type:"cylinder",x:s.x,z:s.z,r:.78})}l(0,.5),i.add("masonry",pt(Du(4.6,3.3,.55,.34,3),16777215),0,-.2,-4.4),o(-1.6,-4.4,.7),o(0,-4.4,.7),o(1.6,-4.4,.7);for(const[f,d,m]of[[-3.7,-3.4,4.2],[3.7,-3.4,3.5],[-3.9,1.9,2.3],[3.8,2.2,3.9]])i.add("wood",pt(we([[f,-.3,d,.2],[f+.06,m*.5,d,.17],[f+.14,m,d+.05,.07]],{sides:9,vLen:1.7,cap:!0}),2630175)),o(f,d,.24);i.add("wood",pt(Xe([-3.6,4.05,-3.4],[3.8,3.4,-3.4],.14,.12),2301467)),i.add("wood",pt(Xe([-3.6,4,-3.4],[-3.5,.2,3.6],.13,.1),2630175)),i.add("wood",pt(Xe([3.8,3.5,-3.4],[3.9,3.75,2.2],.12,.11),2301467));for(let f=0;f<22;f++){const d=(r()-.5)*3.8;as(i,d,f%3?c(d,-3.75):0+.02,-3.95+r()*.5,.05+r()*.2,.022+r()*.012)}for(let f=0;f<5;f++)i.add("bone",cs(),-1.4+f*.7,.08,-3.72+r()*.2,0,(r()-.5)*.8,0,1.15);for(const f of[-1.9,1.9])ia(i,f,3.7,2,-3.4,1.2),i.add("iron",pt(new fe(.2,.1,.14,12),9274752),f,1.93,-3.4),i.add("glow",pt(_o(.09,2),Jn(5,1.5,.25)),f,2,-3.4);h(0,1.1,-3.1,16747066,13),l(1,-.8);{const f=[[0,-.6,-4.6,1.15],[.1,.8,-4.5,.8],[-.15,2.6,-4.3,.66],[.25,4.6,-4,.56],[0,6.6,-3.9,.44],[.5,8.6,-4.1,.3],[.3,10.8,-4.6,.1]];i.add("wood",pt(we(f,{sides:16,uRep:4,vLen:2.2,flare:.9,seed:2}),8221288)),o(0,-4.6,1.05);const d=p=>i.add("wood",pt(we(p,{sides:8,uRep:2,vLen:2}),8221288)),m=[],x=[[-4.6,5.3,-1.6,4.4],[-2.6,5.9,1.9,5.2],[2.9,5.5,1.6,4.8],[5,5.8,-2,5],[-4,7.4,-5.8,6.6],[4.2,7.7,-6.4,7]];for(const[p,g,y,w]of x){d([[.05,w,-4.1,.36],[p*.35,w+.9,-4.1+(y+4.1)*.35,.24],[p*.7,g+.35,-4.1+(y+4.1)*.72,.15],[p,g,y,.05]]);for(let M=0;M<6;M++){const L=.4+r()*.6,R=[p*L,w+(g-w)*L+.3,-4.1+(y+4.1)*L];d([[...R,.06],[R[0]+(r()-.5)*1.3,R[1]+r()*.8,R[2]+(r()-.5)*1.3,.035],[R[0]+(r()-.5)*2.6,R[1]+.3+r()*1.2,R[2]+(r()-.5)*2.6,.006]])}m.push([p*.82,g+.2,-4.1+(y+4.1)*.84],[p*.55,g+.4,-4.1+(y+4.1)*.55])}m.slice(0,9).forEach(([p,g,y],w)=>{const M=1.5+r()*1.5;ls(i,[p,g,y],[p,g-M,y],.016);const L=new mn(.15,.017,6,16);if(L.scale(.8,1.3,1),w%3)i.add("cloth",pt(L,9403484),p,g-M-.18,y,0,r()*3,0);else{const R=new fe(.15,.1,1.35,12,12),P=r()*9;Do(R,(T,A,S)=>.07*Math.exp(-(((A-.32)*3.2)**2))+Math.sin(A*21+T*9+P)*.012+Math.sin(S*30)*.008),i.add("cloth",pt(R,10260344),p,g-M-.66,y)}});for(let p=0;p<9;p++){const g=p/9*6.283;d([[Math.cos(g)*.7,.35,-4.6+Math.sin(g)*.7,.28],[Math.cos(g)*1.7,.1,-4.6+Math.sin(g)*1.6,.15],[Math.cos(g+.3)*2.9,-.15,-4.6+Math.sin(g+.3)*2.7,.04]])}}h(.6,2.6,-1.4,8825048,5),l(2,.9);{for(let m=0;m<4;m++)for(let x=0;x<13;x++){const p=(x+m%2*.5)/13*6.283;i.add("masonry",pt(xe(.68,.3,.4,.07,3,m*20+x),Qi[(x+m)%4]),0+Math.cos(p)*1.32,.05+m*.29,-4.1+Math.sin(p)*1.32,0,-p+Math.PI/2,0)}i.add("iron",pt(new fe(1.15,1.15,.05,24),329223),0,.35,-4.1),o(0,-4.1,1.55);for(const m of[-1.55,1.55])i.add("wood",pt(we([[0+m,-.2,-4.1,.12],[0+m,1.5,-4.1,.1],[0+m*.98,3,-4.1,.09]],{sides:8,vLen:1.7}),9072728));i.add("wood",pt(Xe([0-1.7,2.25,-4.1],[0+1.7,2.25,-4.1],.085,.085,10),9072728)),i.add("wood",pt(Xe([0-1.8,3.35,-4.1],[0+1.8,3.35,-4.1],.06,.06,7),9072728));for(const m of[-1,1])for(let x=0;x<9;x++)r()<.2||i.add("planks",pt(Co(xe(.36,.04,1.35,.012,2,x),.8,!0),9075820),0-1.55+x*.39,3.02+(r()-.5)*.04,-4.1+m*.6,m*.58,0,(r()-.5)*.06);ls(i,[0,2.2,-4.1],[0,1.3,-4.1],.02),i.add("planks",pt(Co(new fe(.16,.13,.28,12,1,!0),1.2,!0),9072728),0,1.18,-4.1);for(const m of[1.08,1.28])i.add("iron",pt(new mn(.155,.012,5,16),9274752),0,m,-4.1,Math.PI/2);for(let m=0;m<5;m++)i.add("rock",pt(xe(.9+r()*.3,.12,.6,.08,3,m+90),Qi[m%4]),(r()-.5)*.3,.02,-2.6+m*-.02+m*0-m*.05+m*.35,0,r()*.4,0)}u(12,3.6,5.6,.28),h(0,1.9,-3.2,6266778,5),l(3,.35);{for(const g of[-1,1]){for(let M=0;M<4;M++){const L=-3+M*2;i.add("masonry",pt(xe(.55,4.6,.95,.08,4,M+5),Qi[M%4]),g*5.2/2,6.6+4.6/2,L-.55),i.add("masonry",pt(xe(.45,1.2,1.15,.08,4,M+15),Qi[M%4]),g*5.2/2,6.6+.55,L+.45),i.add("masonry",pt(xe(.45,1.5,1.15,.08,4,M+25),Qi[M%4]),g*5.2/2,6.6+4.6-.7,L+.45),i.add("glow",pt(new Ye(.06,1.75,.55),Jn(.95,.2,.07)),g*5.2/2,6.6+2.1,L+.45);for(const R of[-.6,0,.6])i.add("iron",pt(new Ye(.12,.04,.6),3353898),g*5.2/2,6.6+2.1+R,L+.45);i.add("iron",pt(new Ye(.12,1.8,.04),3353898),g*5.2/2,6.6+2.1,L+.45)}const y=new Ye(3.75,.2,8+.7,10,1,18),w=y.attributes.uv;for(let M=0;M<w.count;M++)w.setXY(M,w.getX(M)*3,w.getY(M)*2);i.add("shingles",pt(y,16777215),g*1.35,6.6-1.05,0,0,0,g*.82)}i.add("masonry",pt(xe(5.2,4.6,.5,.1,8,71),16777215),0,6.6+4.6/2,-8/2),i.add("masonry",pt(xe(1.6,4.6,.5,.1,5,72),16777215),-1.85,6.6+4.6/2,8/2),i.add("masonry",pt(xe(1.6,4.6,.5,.1,5,73),16777215),1.85,6.6+4.6/2,8/2),i.add("masonry",pt(xe(2.2,1.6,.5,.1,5,74),16777215),0,6.6+.7,8/2),i.add("rock",pt(xe(5.2+.8,.7,8+.8,.35,9,75),16777215),0,6.6+4.6+.25,0);for(let g=0;g<26;g++)i.add("rock",pt(_o(.35+r()*.75,g),16777215),(r()-.5)*5.2,6.6+4.6+.55+r()*.6,(r()-.5)*8);i.add("masonry",pt(xe(1.7,2.2,1.7,.08,5,76),16777215),0,6.6-2.1,0);const p=new er(1.15,2.9,8,6);i.add("shingles",pt(p,13684944),0,6.6-4.6+0,0,Math.PI,0,0,.92);for(let g=0;g<16;g++){const y=(r()-.5)*5.7,w=(r()-.5)*(8+.5);if(Math.abs(y)<5.2/2-.4&&Math.abs(w)<8/2-.4)continue;const M=1+r()*2.6;i.add("wood",pt(we([[y,6.6+4.6+.2,w,.07],[y*1.08+(r()-.5)*.5,6.6+4.6-M*.5,w*1.06,.04],[y*1.12+(r()-.5)*.9,6.6+4.6-M,w*1.08,.006]],{sides:5}),6969932))}for(let g=0;g<4;g++){const y=.78+g/4*6.283;ia(i,Math.cos(y)*3.1,6.6-.4,.1,Math.sin(y)*4.2,1.7),i.add("rock",pt(_o(.55,g+4),16777215),Math.cos(y)*3.1,.15,Math.sin(y)*4.2),o(Math.cos(y)*3.1,Math.sin(y)*4.2,.55)}}u(22,2.4,6.4,.42,"masonry"),h(0,5,0,16734762,13),l(4,.2),i.add("rock",pt(Br(3,10.5,1.25,8,.7),8028040),0,-.6,-4.6,.07,0,-.04),o(-.8,-4.6,.95),o(.8,-4.6,.95);for(let f=0;f<6;f++)for(let d=0;d<(f>3?1:2);d++)Uu(i,(f>3?.35:-.42+d*.86)+f*.05,1.7+f*1.12,-4.02+f*.155,.46,f*9+d+300,Jn(.35,.95,1.5));for(let f=0;f<9;f++){const d=f/9*Math.PI*1.35-.55,m=Math.cos(d)*5.5,x=Math.sin(d)*5;i.add("rock",pt(Br(.7+r()*.4,1.4+r()*1.6,.5,f+80,(r()-.5)*.4),10133670),m,c(m,x)-.3,x,0,r()*3,(r()-.5)*.2),o(m,x,.48)}h(0,3.2,-3.2,7649535,9),l(5,0);for(let f=0;f<7;f++){const d=f/7*6.283+.25,m=5+r()*.8,x=Math.cos(d)*m,p=Math.sin(d)*m,g=c(x,p),y=3+r()*1.1;for(let w=0;w<3;w++){const M=w/3*6.283+f;i.add("wood",pt(we([[x+Math.cos(M)*.85,g-.2,p+Math.sin(M)*.85,.065],[x+Math.cos(M)*.36,g+y*.55,p+Math.sin(M)*.36,.05],[x-Math.cos(M)*.25,g+y*1.12,p-Math.sin(M)*.25,.015]],{sides:6,vLen:1.7}),10126186))}if(o(x,p,.6),ls(i,[x,g+y*.98,p],[x,g+y*.64,p],.009),xl(i,x,g+y*.48,p,.85,r),f<6){const w=(f+1)/7*6.283+.25,M=[Math.cos(w)*5.3,c(Math.cos(w)*5.3,Math.sin(w)*5.3)+2.8,Math.sin(w)*5.3],L=[x,g+y*.9,p];ls(i,L,M,.01,.6);for(let R=1;R<5;R++){const P=R/5,T=L[0]+(M[0]-L[0])*P,A=L[1]+(M[1]-L[1])*P-Math.sin(P*Math.PI)*.6,S=L[2]+(M[2]-L[2])*P;R%2?i.add("bone",pt(Xe([T,A,S],[T+.03,A-.32,S],.012,.015,5),14208176)):xl(i,T,A-.3,S,.36,r)}}}for(let f=0;f<26;f++){const d=f/26*6.283;i.add("rock",pt(_o(.13+r()*.09,f),16777215),Math.cos(d)*1.9,c(Math.cos(d)*1.9,Math.sin(d)*1.9)+.04,Math.sin(d)*1.9)}h(0,2.2,-2,11060384,4),l(6,.6);{for(let m=0;m<22;m++){const x=m/22,p=x*6.283;if(x>.16&&x<.34)continue;const g=4.2+5.6*Math.pow(Math.abs(Math.sin(p*.5+2.35)),1.6)+Math.sin(m*2.7)*.8,y=Math.cos(p)*5.3,w=Math.sin(p)*5.3,M=Du(1.72,g,.95,.16,m+7),L=c(y,w);i.add("masonry",pt(M,Qi[m%4]),y,L-.4,w,0,-p+Math.PI/2,0),o(y,w,.85),m%5===2&&g>5&&i.add("glow",pt(new Ye(.16,1,1.02),Jn(.05,.08,.14)),y,L+3.2,w,0,-p+Math.PI/2,0),m>8&&m<19&&i.add("masonry",pt(xe(1.3,.24,1.15,.06,3,m),Qi[(m+1)%4]),Math.cos(p)*(5.3-1),.5+(m-8)*.58,Math.sin(p)*(5.3-1),0,-p+Math.PI/2,0)}for(const[m,x,p]of[[-2,-4.4,5.4],[1.2,-4.7,5.7]])i.add("wood",pt(Xe([m,p,x],[m+1.4,p-2.2,x+6.2],.15,.1),5917760))}u(34,1.9,7.6,.44,"masonry"),h(0,3.6,-2.6,9416928,6),l(7,-.5);for(let f=0;f<6;f++){const d=-5.2+f*1.75,m=1-Math.abs(f-2.5)*.1;for(const x of[-1,1]){const p=[];for(let g=0;g<=11;g++){const y=g/11,w=y*Math.PI*.6;p.push([x*Math.sin(w)*3.9*m+x*.12,5.7*m-(1-Math.cos(w))*4.45*m,d+y*.7,.2*(1-y*.72)+.02])}p.reverse(),i.add("bone",pt(we(p,{sides:9}),15129798)),o(x*3.75*m,d+.6,.3)}i.add("bone",zu(),0,5.75*m,d,0,0,0,1.7),i.add("bone",zu(),0,5.75*m-.05,d+.85,0,0,0,1.5)}for(let f=0;f<88;f++){const d=f<34?0:f<61?1:f<78?2:3,m=[34,27,17,10][d],p=((f-[0,34,61,78][d])/(m-1)-.5)*(6.6-d*1.4)+(r()-.5)*.08;i.add("bone",cs(),p,.05+d*.24,-5-(r()-.5)*.18,(r()-.5)*.4,(r()-.5)*.8,(r()-.5)*.4,1.5)}for(let f=0;f<40;f++){const d=r()*6.283,m=1.6+r()*3.4,x=Math.cos(d)*m,p=Math.sin(d)*m,g=r()*6.283,y=.18+r()*.16;i.add("bone",pt(we([[x-Math.cos(g)*y,c(x,p)+.05,p-Math.sin(g)*y,.045],[x-Math.cos(g)*y*.7,c(x,p)+.05,p-Math.sin(g)*y*.7,.024],[x+Math.cos(g)*y*.7,c(x,p)+.05,p+Math.sin(g)*y*.7,.024],[x+Math.cos(g)*y,c(x,p)+.05,p+Math.sin(g)*y,.045]],{sides:6}),15129798))}for(let f=0;f<12;f++)as(i,-2.8+f*.5,.02,-4.45+(r()-.5)*.25,.07+r()*.14,.026);h(0,1.4,-3.7,16756838,10),l(8,.78),i.add("rock",pt(xe(3.4,.42,1.8,.14,7,5),9076856),0,.12,-4.3),i.add("rock",pt(xe(2.5,.95,1.05,.12,6,6),8023656),0,.75,-4.35),i.add("rock",pt(xe(3,.22,1.35,.1,7,7),6044212),0,1.3,-4.35),o(-1,-4.3,.9),o(0,-4.3,.9),o(1,-4.3,.9),i.add("bone",cs(),0,1.44,-4.2,0,0,0,1.5);for(const f of[-1,1])for(const[d,m]of[[f*2.9,-3.7],[f*4.3,1.3]]){const x=c(d,m);for(let p=0;p<3;p++){const g=p/3*6.283;i.add("iron",pt(Xe([d+Math.cos(g)*.38,x,m+Math.sin(g)*.38],[d-Math.cos(g)*.12,x+1.25,m-Math.sin(g)*.12],.024,.02,6),10129544))}i.add("iron",pt(new fe(.4,.18,.28,14,1,!0),10129544),d,x+1.32,m);for(let p=0;p<9;p++){const g=.18+r()*.42,y=new er(.05+r()*.055,g,6,3),w=r();i.add("glow",pt(y,Jn(3.8+w*5,.95+w*1.7,.12+w*.2)),d+(r()-.5)*.38,x+1.38+g*.5,m+(r()-.5)*.38,(r()-.5)*.3,0,(r()-.5)*.3)}o(d,m,.42)}for(let f=0;f<15;f++){const d=Math.PI*(1.08+f/14*.84),m=Math.cos(d)*(6.1+r()*.7),x=Math.sin(d)*(6.1+r()*.7),p=2.4+r()*3;i.add("iron",pt(we([[m,c(m,x)-.3,x,.075],[m*.98,c(m,x)+p*.6,x*.98,.05],[m*.93,c(m,x)+p,x*.93,.004]],{sides:6}),9274752)),f%3===1&&i.add("bone",cs(),m*.945,c(m,x)+p*.86,x*.945,.2,Math.atan2(-m,-x),0,1.4),o(m,x,.2)}h(0,2.4,-2.6,16738852,22),l(9,.2);for(let f=0;f<30;f++){const d=f%2?1:-1,m=Math.floor(f/2)/14,x=-7+m*14,p=.42+Math.sin(m*Math.PI)*.75,g=-4.2+Math.sin(m*5)*.55+d*p,y=(1+r()*2.2)*(.5+Math.sin(m*Math.PI)*.9);i.add("rock",pt(Br(.9+r()*.6,y+.6,.7,f+130,0),5920344),x,c(x,g)-.6,g,d*(.3+r()*.25),r()*.5,(r()-.5)*.45),f%3===0&&o(x,g,.7)}for(let f=0;f<24;f++){const d=f/23,m=-6.4+d*12.8,x=_o(.38+Math.sin(d*Math.PI)*.35,f+2);x.scale(1.25,.18,.8);const p=.5+r();i.add("glow",pt(x,Jn(3.4*p,.5*p,.06)),m,c(m,-4.2)+.03,-4.2+Math.sin(d*5)*.55)}for(let f=0;f<8;f++)i.add("rock",pt(_o(.3+r()*.5,f+7),5920344),(r()-.5)*9,2.4+r()*3.2,-4.2+(r()-.5)*2.4,r(),r(),0);return h(0,1,-3.4,16726546,24),n}function O_(i,t,e){const{x:n,z:o}=Tt.PORTAL_POS,s=je(777);i.at(n,0,o);for(const[y,w,M]of[[1.1,6,1],[2.35,13,1.05],[3.6,20,1.08],[4.85,27,1.08],[6.1,34,1.08],[7.25,41,1.05]])for(let L=0;L<w;L++){const R=(L+y*7%1)/w*Math.PI*2,P=Math.PI*2*y/w*.95;y>6.8&&s()<.16||i.add("masonry",pt(xe(P,.24,M,.045,3,L+Math.floor(y*31)),[16777215,13815752,12566975][L%3]),Math.cos(R)*y,-.035+s()*.015,Math.sin(R)*y,0,-R+Math.PI/2,0)}const r=6.55;for(let y=0;y<Tt.TOTAL_SHARDS;y++){const w=(y+.5)/Tt.TOTAL_SHARDS*Math.PI*2,M=Math.sin(w)*r,L=Math.cos(w)*r,R=3.3+s()*.8,P=new Ye(.85,R,.62,5,12,4);P.translate(0,R/2,0);const T=P.attributes.position;for(let A=0;A<T.count;A++){const S=T.getY(A)/R,D=1-S*.3-Math.pow(S,8)*.45;T.setX(A,T.getX(A)*D),T.setZ(A,T.getZ(A)*D)}P.computeVertexNormals(),Do(P,(A,S,D)=>Math.sin(A*5+S*3+y)*.025+Math.sin(S*6+D*7+y*2)*.022),i.add("rock",pt(P,11054256),M,-.15,L,(s()-.5)*.1,w,(s()-.5)*.12),e.push({type:"cylinder",x:n+M,z:o+L,r:.54})}const a=15;for(let y=0;y<=a;y++){const w=y/a,M=Math.PI*(1.16-w*1.32),L=3.02,R=1.05+s()*.45;i.add("rock",pt(xe(R,.92,1.35+s()*.35,.16,4,y+400),[9409692,8159625,10527914][y%3]),Math.cos(M)*L,3+Math.sin(M)*L,0,0,0,M,1),y%2===0&&i.add("rock",pt(xe(.55,.5,.8,.14,3,y+440),7370109),Math.cos(M)*(L+.72),3+Math.sin(M)*(L+.72),(s()-.5)*.5,s(),s(),M)}for(const y of[-1,1])i.add("rock",pt(xe(1.7,1.5,1.9,.22,5,y+460),9409692),y*2.75,.55,0),e.push({type:"box",minX:n+y*2.6-.66,maxX:n+y*2.6+.66,minZ:o-.85,maxZ:o+.85});const l=new Hl(.2,0);l.scale(.8,1.7,.6);const c=new To(l,new Po({color:16777215}),Tt.TOTAL_SHARDS),h=new Ne;for(let y=0;y<Tt.TOTAL_SHARDS;y++){const w=Math.PI*(1.06-(y+.5)/Tt.TOTAL_SHARDS*1.12);h.position.set(n+Math.cos(w)*2.98,3+Math.sin(w)*2.98,o+.74),h.rotation.set(0,0,w-Math.PI/2),h.updateMatrix(),c.setMatrixAt(y,h.matrix)}const u=new Kt(.002,.002,.002),f=new Kt(.3,.35,.33);for(let y=0;y<Tt.TOTAL_SHARDS;y++)c.setColorAt(y,u);c.frustumCulled=!1,t.add(c);const d={uOpen:{value:0},uTime:Be.uTime,uGate:{value:new Ot(n,o)}},m=new da(2.72,56);m.translate(0,3,0);const x=new vn({transparent:!0,side:$e,uniforms:d,vertexShader:`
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
      }`}),p=new Ie(m,x);p.position.set(n,0,o),p.renderOrder=2,t.add(p);const g=new Wh(12900045,0,30,1.6);return g.position.set(n,3.1,o+1.6),t.add(g),{mesh:p,light:g,uniforms:d,setLit(y,w){c.setColorAt(y,w?f:u),c.instanceColor.needsUpdate=!0}}}function V_(i){const{z:t}=Tt.PORTAL_POS,e=[];for(let l=0;l<5;l++){const c=new fe(.62,.66,1.18,18,4),h=c.attributes.position;for(let u=0;u<h.count;u++){const f=Math.atan2(h.getZ(u),h.getX(u)),d=1-.07*Math.pow(Math.abs(Math.sin(f*6)),3);h.setX(u,h.getX(u)*d),h.setZ(u,h.getZ(u)*d)}c.computeVertexNormals(),Do(c,(u,f,d)=>Math.sin(u*6+l)*Math.sin(f*5+l*2)*.05*(Math.abs(f)>.5?2.4:1)),c.rotateY(l*.3),c.rotateZ((l%2?1:-1)*.04*l),c.translate(Math.sin(l*2)*.12,-2.6+l*1.27,0),e.push(pt(c,14736078))}const n=xe(1.9,.5,1.9,.12,5,3);n.translate(0,-3.5,0),e.push(pt(n,13683390));const o=30,s=new To(Un(e),Tn("masonry",{triplanar:.5,vertexColors:!0}),o);s.frustumCulled=!1,s.visible=!1,i.add(s);const r=Array.from({length:o},(l,c)=>{const h=c*2.39996,u=17+c%6*9;return{a:h,d:u,y:11+c%5*6,s:.35+c*7%10*.12,ph:c*1.17,tx:(c%5-2)*.35,tz:((c+2)%5-2)*.3}}),a=new Ne;return{update(l,c){if(s.visible=c>.01,!!s.visible){for(let h=0;h<o;h++){const u=r[h],f=u.a+l*.012;a.position.set(Math.cos(f)*u.d,ze.lerp(-14,u.y,c)+Math.sin(l*.45+u.ph)*.9,t+Math.sin(f)*u.d),a.rotation.set(u.tx+l*.03,l*.04+u.ph,u.tz),a.scale.setScalar(u.s),a.updateMatrix(),s.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function k_(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=je(313);t.fillStyle="#b9a47c",t.fillRect(0,0,256,320);for(let s=0;s<420;s++)t.fillStyle=e()>.5?"rgba(84,58,30,0.07)":"rgba(236,220,182,0.08)",t.beginPath(),t.ellipse(e()*256,e()*320,6+e()*34,4+e()*22,e()*3,0,7),t.fill();t.lineWidth=1.6;for(let s=40;s<285;s+=15){t.strokeStyle=`rgba(30,18,10,${.55+e()*.3})`,t.beginPath();let r=24;const a=150+e()*80;for(t.moveTo(r,s);r<a;)r+=3+e()*4,t.lineTo(r,s+(e()-.5)*8),e()<.16&&t.moveTo(r+=6,s);t.stroke()}const n=t.createRadialGradient(196,250,4,196,250,56);n.addColorStop(0,"rgba(78,10,8,0.75)"),n.addColorStop(.7,"rgba(78,14,8,0.5)"),n.addColorStop(1,"rgba(78,14,8,0)"),t.fillStyle=n,t.fillRect(130,180,126,140);const o=new Ol(i);return o.colorSpace=nn,o.anisotropy=4,o}function B_(i,t,e="high",n,o=1){const{x:s,z:r}=Tt.SPAWN_POS,{x:a,z:l}=Tt.CABIN_POS,{x:c,z:h}=Tt.PORTAL_POS;B2(),k2(c2(n),o);const u=new Qn;u.name="ecos-world",i.add(u);const f={fog:[new Kt(.002,.0021,.0027),new Kt(.0085,.0034,.0022),new Kt(.015,.0034,.002),new Kt(.012,.0016,.0022)],moon:[new Kt(.62,.74,1),new Kt(1,.6,.4),new Kt(1,.32,.2)],sky:[new Kt(.03,.034,.046),new Kt(.11,.03,.022)],ground:[new Kt(.012,.01,.008),new Kt(.045,.011,.006)]},d=.03;i.fog=new zl(0,d),i.fog.color.copy(f.fog[0]);const m=new Jv(16777215,16777215,1);m.color.copy(f.sky[0]),m.groundColor.copy(f.ground[0]),i.add(m);const x=.05,p=new i2(16777215,x);p.color.copy(f.moon[0]),p.position.copy(Kr).multiplyScalar(110),i.add(p,p.target),u.add(j2(i.fog));const g=$2();u.add(g.mesh);const y=[],w=[],M=Tt.WORLD_HALF-2;w.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-M},{type:"box",minX:-145,maxX:145,minZ:M,maxZ:145},{type:"box",minX:-145,maxX:-M,minZ:-145,maxZ:145},{type:"box",minX:M,maxX:145,minZ:-145,maxZ:145});const L=m_(),R=I_(L,a,l,w,u),P=F_(L,w),T=O_(L,u,w),A=(K,j,J)=>{const wt=Tt.LANDMARKS[K];return{x:wt.x+Math.cos(j)*J,z:wt.z+Math.sin(j)*J}},S=[0,2,4,6,8,9].map((K,j)=>A(K,.55+j*.9,2.95)),D=[1,3,5,7,8,9].map((K,j)=>A(K,-1.15+j*1.05,3.15)),Y=[...S,...D],z=(K,j)=>{for(let J=0;J<40;J++){const wt=Y.length*2.4+J*.37,Nt=K.x+Math.cos(wt)*(j+J%3*.35),Xt=K.z+Math.sin(wt)*(j+J%3*.35);if(!Y.some(qt=>Math.hypot(qt.x-Nt,qt.z-Xt)<1)&&!w.some(qt=>qt.type==="box"?Nt>qt.minX-.5&&Nt<qt.maxX+.5&&Xt>qt.minZ-.5&&Xt<qt.maxZ+.5:Math.hypot(qt.x-Nt,qt.z-Xt)<qt.r+.45))return Y.push({x:Nt,z:Xt}),{x:Nt,z:Xt}}return{x:K.x+j,z:K.z}},Z=Tt.LANDMARKS.map((K,j)=>{const{x:J,z:wt}=z(K,3.15),Nt=tn(J,wt),Xt=Math.atan2(J-K.x,wt-K.z);return L.at(J,Nt,wt,Xt),L.add("masonry",pt(xe(.5,.82,.42,.06,4,j+700),14276303),0,.36,0),L.add("masonry",pt(xe(.66,.1,.56,.04,4,j+710),15262422),0,.8,0,.28,0,0),w.push({type:"cylinder",x:J,z:wt,r:.42}),{x:J,y:Nt,z:wt,yaw:Xt}});{const K=je(5150);L.at(0,0,0,0),ml(19).forEach(([j,J],wt)=>{if(Math.hypot(j,J-14)<20||Tt.LANDMARKS.some(qt=>Math.hypot(j-qt.x,J-qt.z)<9))return;const Nt=tn(j,J),Xt=wt%3===0?3:1;for(let qt=0;qt<Xt;qt++){const Bt=j*1.012+(K()-.5)*1.6,me=J*1.012+(K()-.5)*1.6,le=1.75+K()*.9;ls(L,[Bt,Nt+8.5,me],[Bt,Nt+le,me],.006),(wt+qt)%4===3?(L.add("cloth",pt(xe(.075,.055,.21,.02,4,wt+qt),3812386),Bt,Nt+le-.1,me,1.1,K()*6,0),L.add("cloth",pt(xe(.07,.075,.085,.02,3,wt+qt+3),3286558),Bt,Nt+le-.02,me,1.1,K()*6,0)):xl(L,Bt,Nt+le-.24,me,.42+K()*.22,K)}})}const et=[[-2.5,24.5],[2.7,17.6],[-2.4,.5],[2.3,-9.5]];for(const[K,j]of ml(23))Tt.LANDMARKS.some(J=>Math.hypot(K-J.x,j-J.z)<11)||et.some(([J,wt])=>Math.hypot(K-J,j-wt)<13)||et.push([K,j]);const H=M_(L,et,{x:2.35,z:28.2,yaw:Math.PI*.93}),{proxy:gt}=L.build(u);H.finish(u);const V=new Kt(1,.6,.29);H.add(R.lantern,V,7,13,.14,.6),H.add(R.lamp,V,8.5,9,.08,.35).indoor=!0,H.add(R.hearth,new Kt(1,.36,.11),4.5,7,.3,.35).indoor=!0;for(const K of P)H.add(K,K.color.clone(),K.power*.55,18,.1,.6);const ot=je(202612);function at(K,j,J=0){if(Math.hypot(K-s,j-r)<3.2+J||Math.abs(K)<2.7+J&&j>3.5-J&&j<39+J||Math.abs(K-a)<7+J&&j>l-6.5-J&&j<l+8.5+J||Math.abs(K)<3.6+J&&j>h-1&&j<l-2||Math.hypot(K-c,j-h)<12.5+J||to(K,j)<1.9+J*.6)return!0;for(const wt of Tt.LANDMARKS)if(Math.hypot(K-wt.x,j-wt.z)<9+J)return!0;return!1}const I=Tt.QUALITY_PRESETS.high.treeCount,$=3,vt=new Map,_=(K,j,J)=>{const wt=Math.floor(K/$),Nt=Math.floor(j/$);for(let Xt=-1;Xt<=1;Xt++)for(let qt=-1;qt<=1;qt++)for(const Bt of vt.get(`${wt+Xt},${Nt+qt}`)||[])if(Math.hypot(Bt.x-K,Bt.z-j)<J)return!0;return!1},U=K=>{const j=`${Math.floor(K.x/$)},${Math.floor(K.z/$)}`;vt.has(j)||vt.set(j,[]),vt.get(j).push(K)},X=[],Q=(K,j,J=Math.floor(ot()*s_),wt=ot()*6.283)=>{const Nt=.72+Math.pow(ot(),1.4)*.62,Xt=ot()<.12?.22:.07,qt={x:K,y:tn(K,j)-.1,z:j,kind:J,rotY:wt,rx:(ot()-.5)*Xt,rz:(ot()-.5)*Xt,sx:Nt,sz:Nt,sy:Nt*(.92+ot()*.2),tone:.62+ot()*.55,colR:a_(J)*Nt+.04};return X.push(qt),U(qt),qt},st={x:4,z:22.4},ut=Q(st.x,st.z,1,2.2);for(const[K,j,J]of[[-4.6,27.6,0],[-5.3,21.8,4],[5.6,26,3],[-5,34.5,2],[5.2,35.8,0],[-2.2,40.2,4],[2.9,41,1]])Q(K,j,J);let xt=0;for(;X.length<I&&xt++<I*16;){const K=(ot()*2-1)*133,j=(ot()*2-1)*133;if(at(K,j))continue;const J=to(K,j),wt=Math.min(J,Math.abs(Math.hypot(K,j-6)-14));ot()>(wt<16?1:wt<34?.62:.34)||tn(K,j)>12||_(K,j,1.35+ot()*1.1)||Q(K,j)}X.sort((K,j)=>to(K.x,K.z)-to(j.x,j.z));const Mt=(K,j,J,wt,Nt)=>{const Xt=[];for(let qt=0;qt<j&&Xt.length<K;qt++){const Bt=(ot()*2-1)*124,me=(ot()*2-1)*124,le=to(Bt,me);at(Bt,me,J)||_(Bt,me,wt)||ot()>(le<9?1:.3)||Xt.push(Nt(Bt,me,tn(Bt,me)))}return Xt},rt=K=>Math.floor(ot()*f_(K)),ct=Mt(1500,2e4,-.4,.5,(K,j,J)=>({x:K,y:J,z:j,kind:Math.floor(ot()*r_),rotY:ot()*6.283,rx:(ot()-.5)*.35,rz:(ot()-.5)*.35,scale:.6+ot()*.7,tone:.7+ot()*.6})),B=c_(u,X,ct),It=p_(n,u,g),Et=Mt(Tt.QUALITY_PRESETS.high.rockCount,9e3,.1,1,(K,j,J)=>{const wt=rt("rock"),Nt=.18+Math.pow(ot(),2.2)*.62,Xt=Tu("rock",wt),qt={group:"rock",piece:wt,x:K,y:J-Xt[1]*Nt*(.12+ot()*.18),z:j,rotY:ot()*6.283,rx:(ot()-.5)*.3,rz:(ot()-.5)*.3,scale:Nt,tone:.5+ot()*.35,colR:Math.min(Xt[0],Xt[2])*.5*Nt};return U(qt),qt}),Ft=Mt(70,2500,.8,1.6,(K,j,J)=>{const wt=.8+ot()*.6,Nt={group:"stump",piece:rt("stump"),x:K,y:J-.07,z:j,rotY:ot()*6.283,scale:wt,sy:wt*(1.1+ot()*.6),tone:.55+ot()*.3,colR:.42*wt};return Nt.sx=Nt.sz=wt,U(Nt),Nt}),G=(K,j,J,wt)=>Math.atan2(tn(K+Math.cos(J)*wt,j-Math.sin(J)*wt)-tn(K-Math.cos(J)*wt,j+Math.sin(J)*wt),wt*2),lt=Mt(130,3500,1.2,1.4,(K,j,J)=>{const wt=.9+ot()*.8,Nt=ot()*6.283,Xt=rt("log");return{group:"log",piece:Xt,x:K,y:J-.05,z:j,rotY:Nt,rz:G(K,j,Nt,1.6),scale:wt,tone:.65+ot()*.4,half:Tu("log",Xt)[0]*.5*wt}}),C=Mt(1500,16e3,-1.6,.3,(K,j,J)=>{const wt=ot()<.42,Nt=wt?.8+ot()*.9:.9+Math.pow(ot(),1.5)*1.6;return{group:wt?"chip":"branch",piece:rt(wt?"chip":"branch"),x:K,y:J-(wt?.005:.03*Nt),z:j,rotY:ot()*6.283,rz:(ot()-.5)*.5,rx:(ot()-.5)*.12,scale:Nt,tone:.9+ot()*.7}}),E=u_(u,[...Et,...Ft,...lt,...C]),b=h_(u,Mt(900,12e3,-.9,.45,(K,j,J)=>{const wt=ot(),Nt=wt<.4?"bush":wt<.62?"scrub":"nettle",Xt={bush:4.5+ot()*4.5,scrub:.45+ot()*.5,nettle:2.6+ot()*2.4}[Nt];return{group:Nt,piece:rt(Nt),x:K,y:J-.02,z:j,rotY:ot()*6.283,scale:Xt,tone:.45+ot()*.5}}));for(const K of lt)for(let j=-K.half*.8;j<=K.half*.8;j+=.7)w.push({type:"cylinder",x:K.x+Math.cos(K.rotY)*j,z:K.z-Math.sin(K.rotY)*j,r:.24});for(const K of Ft)w.push({type:"cylinder",x:K.x,z:K.z,r:K.colR});const O=V_(u),q=K=>{const j=K.shadow.updateMatrices.bind(K.shadow);K.shadow.updateMatrices=(...J)=>(gt.visible=!0,j(...J))},v=[],k=new Set,tt=[],mt=[],bt=[],Ut=new ee,yt=new Wn,Ct=new W,nt=new W(1,1,1),it=new W(0,0,0),ht=new W(0,1,0),Lt=(K,j,J,wt,Nt,Xt=0)=>{Ut.compose(Ct.set(J,wt,Nt),yt.setFromAxisAngle(ht,Xt),nt),K.setMatrixAt(j,Ut)},Wt=(K={})=>new ui({vertexColors:!0,roughness:.42,metalness:.75,...K}),Vt=K=>Un(K),F=new Ie(Vt([pt(ce(new fe(.024,.024,.2,20),0,0,0,0,0,Math.PI/2),2303788),...[-.07,-.05,-.03,-.01,.01,.03].map(K=>pt(ce(new mn(.0243,.0022,6,20),K,0,0,0,Math.PI/2,0),3817543)),pt(ce(new fe(.039,.026,.055,22),.125,0,0,0,0,-Math.PI/2),2896184),pt(ce(new mn(.037,.004,8,24),.152,0,0,0,Math.PI/2,0),10134187),pt(ce(new da(.034,20),.15,0,0,0,Math.PI/2,0),16773842),pt(ce(new fe(.009,.009,.01,10),.02,.026,0),9183e3)]),Wt());F.position.set(a-.82,.9,l+R.tableZ+.08),F.rotation.y=.5;const Rt=new Ie(q_(),Tn("rust",{triplanar:5,metalness:.7,vertexColors:!0}));Rt.position.set(a+.02,.888,l+R.tableZ+.06),Rt.rotation.y=-.35,u.add(F,Rt);const _t=(K,j,J,wt)=>v.push({id:K,type:j,label:J,x:wt.position.x,y:wt.position.y,z:wt.position.z,collected:!1,mesh:wt});_t("flashlight","flashlight","Pegar a lanterna",F),_t("machete","weapon","Pegar o facão",Rt);const Pt=new bn(.24,.31,6,8),zt=Pt.attributes.position;for(let K=0;K<zt.count;K++){const j=zt.getX(K)/.12,J=zt.getY(K)/.155;zt.setZ(K,Math.pow(Math.abs(j*J),3)*.035+Math.sin(J*3+j)*.003)}Pt.rotateX(-Math.PI/2),Pt.computeVertexNormals();const kt=new To(Pt,new ui({map:k_(),roughness:.92,side:$e,emissive:2760720,emissiveIntensity:.25}),1+Z.length);kt.frustumCulled=!1;const Gt=(K,j,J,{title:wt,body:Nt,aside:Xt},qt,Bt,me,le,un)=>{yt.setFromEuler(new an(un,le,0,"YXZ")),kt.setMatrixAt(j,Ut.compose(Ct.set(qt,Bt,me),yt,nt)),v.push({id:K,type:"lore",label:J,instanceIndex:j,x:qt,y:Bt,z:me,collected:!1,mesh:new Ne,loreTitle:wt,loreBody:Nt,aside:Xt})};Gt("note_cabin",0,"Ler o bilhete",y_,a+.78,.885,l+R.tableZ+.12,.22,0),Z.forEach((K,j)=>{Gt(`note_${j}`,j+1,"Ler o papel",w_[j],K.x,K.y+.875,K.z,K.yaw,.28)}),u.add(kt);const Ce=(K,j,J,wt)=>{const Nt=n_(j,J,1.72,.44,.6),Xt=new Ol(Jh(512,K));Xt.colorSpace=nn,Xt.anisotropy=8;const qt=new Ie(Nt,new ui({map:Xt,color:10261898,roughness:.94,alphaTest:.5,side:$e}));qt.receiveShadow=!0,u.add(qt),v.push({id:wt,type:"lore",label:"Ler o cartaz",x:j.x+Math.sin(J)*j.colR,y:tn(j.x,j.z)+1.62,z:j.z+Math.cos(J)*j.colR,collected:!1,mesh:qt,loreTitle:us[K].title,loreBody:`${us[K].name}. ${us[K].lines.join(" ")}`,poster:K,aside:us[K].aside})};Ce("dirceu",ut,Math.atan2(.4-ut.x,28-ut.z),"poster");for(const[K,j,J]of[["adilson",21,16],["neide",-13,-42],["jonas",-33,-4],["valdir",40,-8]]){let wt=null,Nt=1e9;for(const Bt of X){const me=to(Bt.x,Bt.z);if(Bt.colR<.17||me>4.6||Bt===ut)continue;const le=Math.hypot(Bt.x-j,Bt.z-J)+me*1.5;le<Nt&&(Nt=le,wt=Bt)}let Xt=0,qt=1e9;for(let Bt=0;Bt<6.28;Bt+=.2){const me=to(wt.x+Math.sin(Bt)*2.5,wt.z+Math.cos(Bt)*2.5);me<qt&&(qt=me,Xt=Bt)}Ce(K,wt,Xt,`poster_${K}`)}const Pe=new To(Vt([pt(xe(.26,.06,.085,.008,3,2),9411220),pt(ce(xe(.3,.022,.11,.004,2,4),0,-.036,0),5915184)]),new ui({vertexColors:!0,roughness:.8,emissive:2373679,emissiveIntensity:.5}),1+S.length),re=new To(Vt([pt(ce(new fe(.034,.034,.085,18),0,-.022,0),1513756),pt(ce(new fe(.0345,.0345,.045,18),0,.042,0),12088362),pt(ce(new fe(.012,.012,.012,12),0,.07,0),13620182),pt(ce(new fe(.034,.034,.128,18),.075,0,.02),1513756),pt(ce(new fe(.0345,.0345,.045,18),.075,.042,.02),12088362),pt(ce(new fe(.012,.012,.012,12),.075,.07,.02),13620182)]),Wt({emissive:3809800,emissiveIntensity:.5}),1+D.length);Pe.frustumCulled=re.frustumCulled=!1;const Ze=(K,j,J)=>{J.collected=!1,J.mesh=new Ne,Lt(K,J.instanceIndex,J.x,J.y,J.z,J.rotY),v.push(J),j.push(J)},Ke="Afiar o facão",Mi="Pegar a pilha";Ze(Pe,mt,{id:"whetstone_cabin",type:"whetstone",label:Ke,instanceIndex:0,x:a+R.benchX-.12,y:.89,z:l+R.benchZ-.36,rotY:.5}),Ze(re,bt,{id:"battery_cabin",type:"battery",label:Mi,instanceIndex:0,x:a+R.benchX-.14,y:.908,z:l+R.benchZ+.38,rotY:0}),S.forEach(({x:K,z:j},J)=>{Ze(Pe,mt,{id:`whetstone_${J}`,type:"whetstone",label:Ke,instanceIndex:J+1,x:K,y:tn(K,j)+.1,z:j,rotY:J*.5})}),D.forEach(({x:K,z:j},J)=>{Ze(re,bt,{id:`battery_${J}`,type:"battery",label:Mi,instanceIndex:J+1,x:K,y:tn(K,j)+.1,z:j,rotY:J*.7})}),u.add(Pe,re);const Yn=L_(u,{interactables:v,free:z,cabin:{x:a+R.benchX-.16,y:.862,z:l+R.benchZ}}),_n=7,lo=xe(.3,.4,.21,.02,5,77),qi=K=>{const j=[];for(let J=0;J<=20;J++){const wt=J/20*Math.PI*2,Nt=Math.cos(wt),Xt=Math.sin(wt),qt=1/Math.pow(Math.pow(Math.abs(Nt),5)+Math.pow(Math.abs(Xt),5),1/5);j.push(K?[Nt*qt*.158,Xt*qt*.208,.012,.007]:[.01,Nt*qt*.208,Xt*qt*.114,.007])}return we(j,{sides:5})},co=[];for(let K=0;K<=16;K++)co.push([Math.sin(K*.9)*.012,.2+K/16*_n,Math.cos(K*1.3)*.01,.0065]);const Hi=Vt([pt(lo,12169378),pt(qi(!0),5904144),pt(qi(!1),5904144),pt(we(co,{sides:5}),5904144)]),zo=Tn("rock",{triplanar:1.5,normal:1.3,vertexColors:!0}),gn=new To(Hi,zo,Tt.LANDMARKS.length);gn.frustumCulled=!1,Tt.LANDMARKS.forEach((K,j)=>{const J=tn(K.x,K.z);Lt(gn,j,K.x,J+1.6,K.z);const wt={id:K.id,type:"shard",label:"Arrancar o pedaço",shardName:K.name,landmarkIndex:j,x:K.x,y:J+1.85,z:K.z,baseY:J+1.85,collected:!1,mesh:new Ne};v.push(wt),tt.push(wt)}),u.add(gn);const Zn={x:c,z:h,mesh:T.mesh,isOpen:!1};function No(K,j){y.length=0,y.push(...w);for(let J=0;J<K;J++)y.push({type:"cylinder",x:X[J].x,z:X[J].z,r:X[J].colR,tree:!0});for(let J=0;J<ct.length*j;J++)y.push({type:"cylinder",x:ct[J].x,z:ct[J].z,r:.1});for(const J of Et)J.colR>.3&&y.push({type:"cylinder",x:J.x,z:J.z,r:J.colR*.9})}function Fo(K){const j=typeof K=="string"?Tt.QUALITY_PRESETS[K]||Tt.QUALITY_PRESETS.high:K||Tt.QUALITY_PRESETS.high,J=Math.min(j.treeCount,X.length);B.setLimit(J,j.groundCover??1),It.setQuality(j.groundCover??1),No(J,j.groundCover??1)}Fo(e);let Gi=0,zn=0,N=0;function ft(K,j){Ut.compose(Ct.set(0,-100,0),yt.identity(),it),K.setMatrixAt(j,Ut),K.instanceMatrix.needsUpdate=!0}function St(K,j){return Math.abs(K-a)<3.4&&j>l-2.9&&j<l+2.9}function At(K,j){const J=v.find(wt=>wt.id===K);if(!J)return{ok:!1,message:"",tone:"muted",kind:"none"};if(J.type==="lore")return k.has(J.id)||(k.add(J.id),j&&j.stats&&(j.stats.notesRead=(j.stats.notesRead||0)+1)),j&&j.progression&&(j.progression.activeLore={title:J.loreTitle,body:J.loreBody,poster:J.poster,aside:J.aside}),t?.emit?.("lore:open",{id:J.id,title:J.loreTitle,body:J.loreBody}),{ok:!0,message:J.loreTitle,tone:"lore",kind:"lore"};if(J.collected)return{ok:!1,message:"",tone:"muted",kind:J.type};if(J.type==="pocket"){const wt=oo[J.kind],Nt=j.inventory.items;return Nt[J.kind]>=wt.max?{ok:!1,full:!0,message:"",tone:"muted",kind:J.kind}:(Nt[J.kind]++,Yn.take(J),t?.emit?.("item:pickup",{id:J.id,type:"pocket",kind:J.kind,label:J.label}),{ok:!0,message:"",tone:"info",kind:J.kind})}if(J.type==="flashlight")return J.collected=!0,J.mesh.visible=!1,j&&j.inventory&&(j.inventory.hasFlashlight=!0,j.inventory.flashlightOn=!0,j.inventory.battery=Tt.FLASHLIGHT_MAX_BATTERY),t?.emit?.("item:pickup",{id:J.id,type:J.type,label:J.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(J.type==="weapon")return J.collected=!0,J.mesh.visible=!1,j&&j.inventory&&(j.inventory.hasWeapon=!0,j.inventory.weaponDurability=Tt.WEAPON_MAX_DURABILITY,j.inventory.maxDurability=Tt.WEAPON_MAX_DURABILITY),t?.emit?.("item:pickup",{id:J.id,type:J.type,label:J.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${Tt.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(J.type==="whetstone"){const wt=j&&j.inventory&&j.inventory.maxDurability||Tt.WEAPON_MAX_DURABILITY;return j&&j.inventory&&j.inventory.hasWeapon&&j.inventory.weaponDurability>=wt?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(J.collected=!0,J.mesh.visible=!1,ft(Pe,J.instanceIndex),j&&j.inventory&&(j.inventory.hasWeapon=!0,j.inventory.maxDurability=wt,j.inventory.weaponDurability=wt),t?.emit?.("item:pickup",{id:J.id,type:J.type,label:J.label}),{ok:!0,message:`Facão afiado e restaurado (+${wt} Durabilidade).`,tone:"good",kind:"whetstone"})}if(J.type==="battery"){const wt=Tt.FLASHLIGHT_MAX_BATTERY;return j&&j.inventory&&j.inventory.hasFlashlight&&j.inventory.battery>=wt?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(J.collected=!0,J.mesh.visible=!1,ft(re,J.instanceIndex),j&&j.inventory&&(j.inventory.battery=Math.min(wt,(j.inventory.battery||0)+50)),t?.emit?.("item:pickup",{id:J.id,type:J.type,label:J.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(J.type==="shard"){J.collected=!0,J.mesh.visible=!1,ft(gn,J.landmarkIndex),T.setLit(J.landmarkIndex,!0);let wt=0;if(j&&j.progression){j.progression.collectedShardIds.includes(J.id)||j.progression.collectedShardIds.push(J.id),wt=Math.min(Tt.TOTAL_SHARDS,j.progression.shardsCollected+1),j.progression.shardsCollected=wt;const Nt=dl(wt);j.progression.voidCorruption=Nt.corruption,Nt.index!==j.progression.voidPhaseIndex&&(j.progression.voidPhaseIndex=Nt.index,j.progression.voidPhaseName=Nt.name,N=Nt.index,t?.emit?.("void:phase",{index:Nt.index,name:Nt.name,corruption:Nt.corruption,shardsCollected:wt}))}else{wt=tt.filter(Xt=>Xt.collected).length;const Nt=dl(wt);Nt.index!==N&&(N=Nt.index,t?.emit?.("void:phase",{index:Nt.index,name:Nt.name,corruption:Nt.corruption,shardsCollected:wt}))}return t?.emit?.("item:pickup",{id:J.id,type:"shard",label:J.label,shardName:J.shardName,shardsCollected:wt}),wt>=Tt.TOTAL_SHARDS?(Zn.isOpen=!0,j&&j.progression&&(j.progression.portalOpen=!0),t?.emit?.("portal:opened",{x:Zn.x,z:Zn.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${J.shardName} (${wt}/${Tt.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:J.type}}function dt(K,j){let J=null,wt=1/0;for(let Nt=0;Nt<tt.length;Nt++){const Xt=tt[Nt];if(Xt.collected)continue;const qt=Xt.x-K,Bt=Xt.z-j,me=qt*qt+Bt*Bt;me<wt&&(wt=me,J=Xt)}return J?{id:J.id,name:J.shardName,x:J.x,z:J.z,dist:Math.sqrt(wt)}:{id:"portal",name:"Portal do Vazio",x:c,z:h,dist:Math.hypot(c-K,h-j),isPortal:!0}}function Ht(){Yn.reset();for(const K of H.emitters)K.flame&&H.setLit(K,!0);for(const K of v)K.collected=!1,K.mesh&&(K.mesh.visible=!0);k.clear();for(const K of mt)Lt(Pe,K.instanceIndex,K.x,K.y,K.z,K.rotY);for(const K of bt)Lt(re,K.instanceIndex,K.x,K.y,K.z,K.rotY);for(const K of tt)Lt(gn,K.landmarkIndex,K.x,K.baseY,K.z);for(const K of[Pe,re,gn])K.instanceMatrix.needsUpdate=!0;for(let K=0;K<Tt.TOTAL_SHARDS;K++)T.setLit(K,!1);Zn.isOpen=!1,zn=0,Gi=0,N=0}const Zt=new Kt(10466480),Qt=new Kt(13886170),te=new an;function ae(K,j,J,wt){const Nt=Math.min(Math.max(K||0,0),.1),Xt=j||0,qt=J&&J.progression,Bt=qt?io(qt.voidCorruption>0?qt.voidCorruption:(qt.shardsCollected||0)/Tt.TOTAL_SHARDS,0,1):0;Gi=li(Gi,Bt,1-Math.exp(-Nt*1.4));const me=Gi,le=Ge(.18,.52,me),un=Ge(.48,.85,me),Wi=Ge(.8,1,me);Be.uTime.value=Xt,Be.uCorruption.value=me,Be.uWind.value=1+un*1.2+(J?.mood?.gust||0)*2.6,i.fog.color.copy(f.fog[0]).lerp(f.fog[1],le).lerp(f.fog[2],un).lerp(f.fog[3],Wi);const hn=J?.mood,Xi=J?.screen==="playing"&&hn?hn.dread:0,Fe=hn?hn.gust:0;i.fog.density=d*(1+le*.12+un*.1+Xi*.24),p.color.copy(f.moon[0]).lerp(f.moon[1],le).lerp(f.moon[2],un),p.intensity=x*(1-le*.12),m.color.copy(f.sky[0]).lerp(f.sky[1],Ge(.28,.9,me)),m.groundColor.copy(f.ground[0]).lerp(f.ground[1],Ge(.32,.92,me)),wt&&(Be.uViewer.value.copy(wt),B.update(wt.x,wt.z),E.update(wt.x,wt.z),b.update(wt.x,wt.z)),H.update(Nt,Xt,wt,Xi,Fe);for(let Fn=0;Fn<tt.length;Fn++){const fn=tt[Fn];if(fn.collected)continue;const ni=Math.sin(Xt*.83+Fn*1.9)*.012,ii=Math.cos(Xt*.71+Fn*2.7)*.012;yt.setFromEuler(te.set(ni,Fn*1.3+Math.sin(Xt*.21+Fn)*.9,ii)),Ut.compose(Ct.set(fn.x+ii*_n,fn.baseY-.25,fn.z-ni*_n),yt,nt),gn.setMatrixAt(fn.landmarkIndex,Ut)}gn.instanceMatrix.needsUpdate=!0,gn.visible=!(qt&&qt.shardsCollected>=Tt.TOTAL_SHARDS);const Nn=Zn.isOpen||qt&&qt.portalOpen?1:0;Nn&&(Zn.isOpen=!0),zn=li(zn,Nn,1-Math.exp(-Nt*1.8)),T.uniforms.uOpen.value=zn,T.mesh.visible=zn>.004,T.light.color.copy(Zt).lerp(Qt,zn),T.light.intensity=.4+me*1.5+zn*34,O.update(Xt,Ge(.46,.78,me))}return{getHeightAt:tn,colliders:y,interactables:v,consumeInteractable:At,getNearestUncollectedShard:dt,isInsideCabin:St,portal:Zn,setQuality:Fo,reset:Ht,update:ae,lights:{moon:p,pool:H.lights},emitters:H.emitters,items:Yn,lamps:H,isLit:H.isLit,window:{x:a,y:1.78,z:l-3},registerSpotShadow:q,afterRender:()=>{gt.visible=!1}}}function q_(){const i=new ql;i.moveTo(-.13,-.02),i.lineTo(.3,-.036),i.quadraticCurveTo(.44,-.038,.47,.03),i.lineTo(.3,.026),i.lineTo(-.13,.02);const t=new ga(i,{depth:.003,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:1});t.rotateX(-Math.PI/2);const e=ce(new ar(.017,.11,4,12),-.2,.003,0,0,0,Math.PI/2,1,1,1),n=[-.24,-.2,-.16].map(o=>pt(ce(new mn(.018,.003,6,14),o,.003,0,0,Math.PI/2,0),6969932));return Un([pt(t,16777215),pt(e,4863270),...n])}const H_=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ne(i,t,e){const n=Math.floor(i),o=Math.floor(t),s=Math.floor(e);let r=i-n,a=t-o,l=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a),l=l*l*(3-2*l);let c=0;for(let h=0;h<8;h++){const u=h&1,f=h>>1&1,d=h>>2;c+=H_(n+u,o+f,s+d)*(u?r:1-r)*(f?a:1-a)*(d?l:1-l)}return c*2-1}const ue=(i,t,e)=>i+(t-i)*e,jt=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},qe=(i,t,e)=>[ue(i[0],t[0],e),ue(i[1],t[1],e),ue(i[2],t[2],e)];function Cs(i){const t=Object.keys(i),e={};t.forEach((o,s)=>e[o]=s);const n=()=>{const o={};return{bones:t.map(r=>{const[a,l,c,h]=i[r],u=new Fh;if(u.name=r,h){const f=i[h];u.position.set(a-f[0],l-f[1],c-f[2]),o[h].add(u)}else u.position.set(a,l,c);return u.userData.rest=u.position.clone(),o[r]=u,u}),by:o}};return{names:t,index:e,defs:i,count:t.length,instantiate:n}}function ao(i){const t=[];function e(o,s,r){const a=o.attributes.position,l=o.attributes.normal,c=a.count,h=new Float32Array(c*3),u=new Float32Array(c*4);let f=o.attributes.skinIndex?.array,d=o.attributes.skinWeight?.array;(!f||r)&&(f=new Uint16Array(c*4),d=new Float32Array(c*4));for(let x=0;x<c;x++){const p=a.getX(x),g=a.getY(x),y=a.getZ(x),w=s(p,g,y,l.getX(x),l.getY(x),l.getZ(x));if(h.set([w[0],w[1],w[2]],x*3),u.set([w[3]??0,w[4]??1,w[5]??1,w[6]??0],x*4),r){const M=r(p,g,y);let L=0;for(let R=0;R<Math.min(4,M.length);R++)L+=M[R][1];for(let R=0;R<Math.min(4,M.length);R++)f[x*4+R]=i.index[M[R][0]],d[x*4+R]=M[R][1]/(L||1)}}const m=o.index?o.index.array:Uint32Array.from({length:c},(x,p)=>p);return t.push({pos:a.array,nor:l.array,col:h,surf:u,si:f,sw:d,idx:m,count:c}),n}const n={flesh(o,s,r,a,l,{detail:c=null,soft:h=.09}={}){const u=o.map(f=>({...f,bone:i.index[f.bone]??0}));return e(Zl(u,s,r,a,{detail:c,bones:i.count,soft:h}),l)},part(o,s,r){return e(o,typeof r=="function"?r:()=>r,typeof s=="function"?s:()=>[[s,1]])},build(){let o=0,s=0;for(const u of t)o+=u.count,s+=u.idx.length;const r=(u,f,d)=>{const m=new u(o*d);let x=0;for(const p of t)m.set(p[f],x),x+=p.count*d;return m},a=new Ee;a.setAttribute("position",new ie(r(Float32Array,"pos",3),3)),a.setAttribute("normal",new ie(r(Float32Array,"nor",3),3)),a.setAttribute("color",new ie(r(Float32Array,"col",3),3)),a.setAttribute("aSurf",new ie(r(Float32Array,"surf",4),4)),a.setAttribute("skinIndex",new ie(r(Uint16Array,"si",4),4)),a.setAttribute("skinWeight",new ie(r(Float32Array,"sw",4),4));const l=new Uint32Array(s);let c=0,h=0;for(const u of t){for(let f=0;f<u.idx.length;f++)l[c++]=u.idx[f]+h;h+=u.count}return a.setIndex(new ie(l,1)),a.computeBoundingSphere(),a}};return n}function Qh(i,t){const e=t.map(n=>i.defs[n]);return(n,o,s)=>{let r=1e9,a=0,l=0;for(let c=0;c<e.length-1;c++){const h=e[c],u=e[c+1],f=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],d=Math.min(1,Math.max(0,((n-h[0])*f[0]+(o-h[1])*f[1]+(s-h[2])*f[2])/(f[0]**2+f[1]**2+f[2]**2))),m=Math.hypot(n-h[0]-f[0]*d,o-h[1]-f[1]*d,s-h[2]-f[2]*d);m<r-1e-6&&(r=m,a=c,l=d)}return l<.5&&a>0?[[t[a],.5+l],[t[a-1],.5-l]]:l>=.5?[[t[a],1.5-l],[t[Math.min(a+1,t.length-1)],l-.5+1e-4]]:[[t[a],1]]}}function Nu(i,{folds:t=9,depth:e=.05,tear:n=.25,seed:o=1,open:s=0,seg:r=72,rows:a=26,thick:l=0}={}){const c=[],h=[],u=d=>{const m=d*(i.length-1),x=Math.min(i.length-2,Math.floor(m)),p=m-x;return i[x].map((g,y)=>ue(g,i[x+1][y],p))};for(let d=0;d<=a;d++){const m=d/a,[x,p,g,y=0]=u(m);for(let w=0;w<=r;w++){const M=w/r,L=s/2+M*(Math.PI*2-s),R=Math.sin(L),P=Math.cos(L),T=ne(R*2.2+o*7,m*1.6,P*2.2),S=1+(Math.sin(L*t+T*2.6+o)*.6+Math.sin(L*t*2.3+T*4+o*2)*.3)*e*jt(0,.5,m)/Math.max(p,.05),D=Math.max(0,ne(R*5.5+o,3.3,P*5.5)*.6+ne(R*14+o,9.1,P*14)*.4+.25);if(c.push(R*(p+l)*S,x+D*n*jt(.55,1,m),y+P*(g+l)*S),d<a&&w<r){const Y=d*(r+1)+w;h.push(Y,Y+r+1,Y+1,Y+1,Y+r+1,Y+r+2)}}}const f=new Ee;return f.setAttribute("position",new de(c,3)),f.setIndex(h),f.computeVertexNormals(),f}function vl(i,{triplanar:t=1.6,normal:e=1,metalness:n=0,wear:o=!1}={}){const s={uReveal:{value:0},uHit:{value:0},uWind2:{value:0},uGlow:{value:1},uGlowTint:{value:new Kt(1,1,1)},uTime:Be.uTime,uWear:{value:0},uFill:{value:new Kt(0,0,0)}},r=Tn(i,{triplanar:t,normal:e,metalness:n,vertexColors:!0,side:$e,extend:{key:o?"creature-wear":"creature",apply(a){Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`),o&&(a.fragmentShader=G_(a.fragmentShader,t))}}});return r.userData.u=s,r}function G_(i,t){return i.replace("#include <common>",`#include <common>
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
    }`)}const Dt=(i,t)=>i*t,W_=ze.lerp,wa=(i,t)=>({...i,bone:t}),pe=(i,t,e,n,o,s=.05)=>wa(on.cone(t,e,n,o,0,s),i),_e=(i,t,e,n=.05,o=0)=>wa(on.ellipsoid(t,e,0,n,!1,o),i),Cn=(i,t,e=.03,n=0)=>wa(on.ellipsoid(i,t,0,e,!0,n),"root"),_l=(i,t,e)=>we([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,e*.62],[...t,8e-4]],{sides:6,cap:!1}),Hn=(i,t=7)=>we(i,{sides:t,cap:!0,smooth:2});function lr(i){const t={};for(const[e,n,o,s,r]of i)for(const a of[-1,1]){const l=a<0?"L":"R";t[e+l]=[n*a,o,s,r.endsWith("*")?r.slice(0,-1)+l:r]}return t}const tf=[[[-.1,2.62,-.1],[-.36,2.98,-.34],[-.74,3.22,-.38],[-1.1,3.1,-.22],[-1.36,2.72,-.04],[-1.44,2.26,.1]],[[.1,2.62,-.1],[.34,3.02,-.36],[.66,3.38,-.44],[1.06,3.46,-.3],[1.4,3.18,-.1],[1.58,2.76,.06]],[[-.12,2.4,-.12],[-.46,2.52,-.42],[-.9,2.46,-.52],[-1.24,2.14,-.42],[-1.4,1.68,-.24],[-1.36,1.22,-.1]],[[.12,2.4,-.12],[.44,2.46,-.44],[.84,2.34,-.58],[1.18,1.98,-.5],[1.32,1.5,-.3],[1.24,1.06,-.16]]];function X_(){const i={root:[0,0,0,null],hips:[0,1.76,0,"root"],spine:[0,2.08,0,"hips"],chest:[0,2.42,0,"spine"],neck:[0,2.78,0,"chest"],head:[0,2.98,.01,"neck"],...lr([["arm",.255,2.68,0,"chest"],["fore",.325,1.96,-.03,"arm*"],["hand",.345,1.22,.05,"fore*"],["thigh",.105,1.72,0,"hips"],["shin",.125,.92,.02,"thigh*"],["foot",.13,.1,-.02,"shin*"]])};return tf.forEach((t,e)=>t.slice(0,5).forEach((n,o)=>i[`t${e}_${o}`]=[...n,o?`t${e}_${o-1}`:"chest"])),Cs(i)}function Y_(i){const t=ao(i),e=[_e("chest",[0,2.48,0],[.19,.3,.118],.05),pe("chest",[-.235,2.665,-.005],[.235,2.665,-.005],.07,.07,.12),pe("spine",[0,2.3,0],[0,1.98,0],.128,.118,.1),pe("hips",[0,1.98,0],[0,1.6,0],.125,.168,.08),_e("hips",[0,1.55,0],[.185,.1,.135],.05)];for(const a of[-1,1]){const l=a<0?"L":"R";e.push(pe(`arm${l}`,[Dt(a,.262),2.66,0],[Dt(a,.325),1.96,-.03],.066,.05,.05),pe(`fore${l}`,[Dt(a,.325),1.96,-.03],[Dt(a,.345),1.3,.04],.05,.043,.03),pe(`thigh${l}`,[Dt(a,.098),1.66,0],[Dt(a,.125),.92,.02],.088,.06,.03),pe(`shin${l}`,[Dt(a,.125),.92,.02],[Dt(a,.13),.13,-.02],.06,.056,.03),_e(`foot${l}`,[Dt(a,.135),.055,.075],[.052,.05,.165],.03))}t.flesh(e,[-.5,-.02,-.3],[.5,2.84,.34],.0205,(a,l,c,h,u,f)=>{const d=ne(a*5,l*4,c*5)*.3+1;if(l<.105&&c>-.1)return[.01,.01,.011,0,.28,.1];const m=c>.03&&l>1.5&&l<2.27&&Math.abs(a-.012)<.012?.4:1,x=c>.05&&Math.hypot(a-.035,l-2.18)<.02?3:1,p=.021*d*m*x;return[p,p*1.02,p*1.12,0,.85,1]},{detail:(a,l,c)=>{const h=Math.exp(-(((l-1.96)/.17)**2))*jt(.24,.29,Math.abs(a)),u=Math.exp(-(((l-.9)/.22)**2))*(l<1.3?1:0);return Math.sin(l*46+ne(a*9,l*5,c*9)*5)*.0055*(h+u*.8+.12)+ne(a*7,l*5,c*7)*.006}});const n=(a,l)=>{let c=.3;for(let h=0;h<40;h++){const u=Jr(e,a,l,c);if(u<.002)break;if(c-=u*.8,c<-.02)return-.02}return c},o=(a,l,c,h,u=8,f=16)=>{const d=[],m=[];for(let p=0;p<=f;p++){const g=ue(l,c,p/f),[y,w]=a(g);for(let M=0;M<=u;M++){const L=ue(y,w,M/u);if(d.push(L,g,n(L,g)+h),p<f&&M<u){const R=p*(u+1)+M;m.push(R,R+1,R+u+1,R+1,R+u+2,R+u+1)}}}const x=new Ee;return x.setAttribute("position",new de(d,3)),x.setIndex(m),x.computeVertexNormals(),x},s=a=>(a-2.27)*.17;t.part(o(a=>[-s(a),s(a)],2.27,2.785,.012),"chest",(a,l)=>{const c=.4+ne(a*20,l*9,1)*.05;return[c,c*.98,c*.93,0,.8,.25]}),t.part(o(a=>a>2.7?[-.022,.022]:[-.014-(2.7-a)*.035,.014+(2.7-a)*.035],2.285,2.78,.019,4,14),"chest",[.06,.004,.006,0,.45,.4]);for(const a of[-1,1])t.part(o(l=>{const c=[Dt(a,s(l)),Dt(a,s(l)+.012+Math.max(0,l-2.27)*.16*(l>2.62?1-(l-2.62)*3.2:1))];return a>0?c:[c[1],c[0]]},2.265,2.755,.02,5,16),"chest",(l,c)=>{const h=.03+ne(l*20,c*9,1)*.004;return[h,h,h*1.1,0,.42,.5]});t.flesh([pe("neck",[0,2.72,-.02],[0,3.02,-.022],.056,.043,.03),_e("head",[0,3.2,-.006],[.112,.15,.132],.04),_e("head",[0,3.085,.036],[.07,.105,.078],.09),Cn([-.045,3.185,.134],[.03,.024,.024],.07),Cn([.045,3.185,.134],[.03,.024,.024],.07),_e("head",[0,3.145,.11],[.012,.04,.018],.05),Cn([0,3.062,.128],[.04,.006,.013],.035),Cn([-.09,3.09,.055],[.02,.05,.04],.06),Cn([.09,3.09,.055],[.02,.05,.04],.06)],[-.17,2.72,-.18],[.17,3.42,.18],.0125,(a,l,c)=>{const h=Math.abs(ne(a*17,l*13,c*17)),u=jt(.07,0,h)*.22*jt(3.12,3.3,l),f=Math.exp(-(((Math.abs(a)-.045)/.03)**2)-((l-3.185)/.026)**2)*jt(.05,.1,c),d=Math.exp(-((a/.04)**2)-((l-3.062)/.01)**2)*jt(.05,.09,c),m=(.5+ne(a*8,l*8,c*8)*.06)*(1-u)*(1-f*.62)*(1-d*.45)*ue(.62,1,jt(2.78,2.98,l));return[m,m*.965,m*.89,.012,.46,0]},{soft:.05}),t.part(ce(we([[-.066,2.8,.01,.016],[0,2.775,.07,.018],[.066,2.8,.01,.016],[0,2.835,-.066,.016],[-.066,2.8,.01,.016]],{sides:6}),0,0,0),"chest",[.46,.45,.42,0,.8,0]);const r=(a,l)=>{const c=ue(.2,.52,jt(.8,1.22,l));return[c,c*.95,c*.87,0,.5,0]};for(const a of[-1,1]){const l=a<0?"L":"R";t.part(ce(new fe(.049,.05,.05,14),Dt(a,.345),1.285,.042),`fore${l}`,[.42,.41,.39,0,.8,0]),t.part(Hn([[Dt(a,.345),1.3,.042,.027],[Dt(a,.347),1.21,.055,.031],[Dt(a,.349),1.13,.066,.034],[Dt(a,.349),1.09,.07,.02]],10),`hand${l}`,r);for(let c=0;c<5;c++){const h=c===4,u=h?.105:.032+c*.024,f=h?.2:[.3,.36,.38,.33][c],d=h?1.18:1.115,m=Dt(a,.349),x=(c-1.5)*.02;t.part(Hn([[m,d,u,.013],[m+Dt(a,.012),d-f*.38,u+x*.7+(h?.05:0),.0105],[m+Dt(a,.004),d-f*.72,u+x+(h?.055:.01),.0085],[m-Dt(a,.02),d-f,u+x+.03,.002]]),`hand${l}`,r)}}return tf.forEach((a,l)=>{const c=we(a.map((h,u)=>[...h,.046*(1-u/5*.93)+.002]),{sides:8,cap:!0,smooth:5});t.part(c,Qh(i,[0,1,2,3,4].map(h=>`t${l}_${h}`)),(h,u,f)=>{const d=.012+Math.max(0,ne(h*12,u*12,f*12))*.015;return[d*1.25,d,d*1.1,0,.24,.15]})}),t.build()}function Z_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED"||n==="FLEEING",l=Math.min(1.3,o*.32),c=e*(s?4.6:2.3);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.03*l,i.spine.rotation.set(r?.22:a?-.24:s?.16:.03,0,Math.sin(c)*.02),i.chest.rotation.set(r?.12:.02+Math.sin(e*1.1)*.012,0,0);const h=Math.sin(e*.7)>.86?Math.sin(e*34)*.1:0;i.neck.rotation.set(a?-.35:r?-.22:.02,Math.sin(e*.45)*.14,Math.sin(e*.31)*.12),i.head.rotation.set(s?-.12:.05,Math.sin(e*.9)*.08,Math.sin(e*.55)*.2+h);for(const d of[-1,1]){const m=d<0?"L":"R",x=Math.sin(c+(d<0?0:Math.PI));i[`thigh${m}`].rotation.set(-x*.4*l,0,0),i[`shin${m}`].rotation.set(Math.max(0,Math.sin(c+(d<0?0:Math.PI)+1.9))*.75*l,0,0),i[`foot${m}`].rotation.set(x*.12*l,0,0),r?(i[`arm${m}`].rotation.set(-1.55+Math.sin(e*13+d)*.05,0,d*.42),i[`fore${m}`].rotation.set(-.45,0,-d*.3),i[`hand${m}`].rotation.set(-.55+Math.sin(e*17+d)*.12,0,0)):a?(i[`arm${m}`].rotation.set(-.5,0,d*.75),i[`fore${m}`].rotation.set(-.9,0,0),i[`hand${m}`].rotation.set(.3,0,0)):(i[`arm${m}`].rotation.set((s?-.75:0)+x*.22*l,0,d*(s?.16:.03)),i[`fore${m}`].rotation.set((s?-.55:-.1)+x*.1*l,0,0),i[`hand${m}`].rotation.set(-.06+Math.sin(e*1.3+d)*.05,0,0))}const u=r?.34:s?.27:a?.36:.14,f=r?5.5:s?3.4:a?6.5:1.15;for(let d=0;d<4;d++){const m=d%2?1:-1;for(let x=0;x<5;x++){const p=i[`t${d}_${x}`],g=e*f+d*1.7-x*.85;p.rotation.set(Math.sin(g)*u+(r?.14:0),Math.cos(g*.8)*u*.7-(r||s?m*.16:0),Math.sin(g*.63+1)*u)}}}function $_(){return Cs({root:[0,0,0,null],hips:[0,.86,-.46,"root"],spine:[0,1,-.18,"hips"],chest:[0,1.02,.12,"spine"],neck:[0,1,.36,"chest"],head:[0,.98,.54,"neck"],jaw:[0,.915,.6,"head"],...lr([["arm",.2,.98,.24,"chest"],["fore",.4,.66,0,"arm*"],["hand",.35,.115,.36,"fore*"],["thigh",.115,.84,-.46,"hips"],["shin",.28,.66,-.06,"thigh*"],["foot",.245,.13,-.46,"shin*"]])})}function j_(i){const t=ao(i),e=[_e("chest",[0,.95,.12],[.165,.15,.215],.05,.1),_e("chest",[0,.985,.26],[.15,.095,.105],.06),pe("spine",[0,.985,.02],[0,.93,-.32],.085,.062,.09),_e("hips",[0,.855,-.45],[.118,.088,.105],.07),pe("neck",[0,.995,.3],[0,.99,.5],.058,.047,.06)],n=a=>a>.3?1.055:a>-.05?1.085-(a-.12)**2*.6:1.06-(-.05-a)*.3;for(let a=0;a<15;a++){const l=.46-a*.068;e.push(_e(l>.3?"neck":l>0?"chest":l>-.32?"spine":"hips",[0,n(l)-.004,l],[.013,.027,.017],.028))}for(const a of[-1,1]){const l=a<0?"L":"R";e.push(_e("chest",[Dt(a,.105),1.06,.12],[.05,.02,.095],.045),_e(`arm${l}`,[Dt(a,.2),.985,.235],[.056,.055,.06],.05),pe(`arm${l}`,[Dt(a,.2),.98,.24],[Dt(a,.4),.66,0],.043,.028,.03),_e(`fore${l}`,[Dt(a,.404),.662,-.008],[.034,.036,.036],.03),pe(`fore${l}`,[Dt(a,.4),.66,0],[Dt(a,.372),.4,.17],.036,.027,.03),pe(`fore${l}`,[Dt(a,.372),.4,.17],[Dt(a,.35),.125,.35],.027,.021,.03),_e(`hand${l}`,[Dt(a,.348),.075,.395],[.044,.026,.056],.03),_e(`thigh${l}`,[Dt(a,.125),.845,-.455],[.066,.066,.07],.05),pe(`thigh${l}`,[Dt(a,.125),.84,-.45],[Dt(a,.28),.66,-.06],.054,.034,.04),_e(`shin${l}`,[Dt(a,.284),.665,-.045],[.038,.042,.038],.03),pe(`shin${l}`,[Dt(a,.28),.66,-.06],[Dt(a,.262),.38,-.28],.037,.028,.03),pe(`shin${l}`,[Dt(a,.262),.38,-.28],[Dt(a,.245),.12,-.47],.026,.021,.03),pe(`foot${l}`,[Dt(a,.245),.11,-.47],[Dt(a,.27),.045,-.3],.029,.023,.03))}const o=[.09,.06,.045],s=(a,l,c)=>{const h=ne(a*9,l*9,c*9),u=jt(.06,0,Math.abs(ne(a*14+5,l*14,c*14)))*.35;let f=qe([.62,.6,.565],[.5,.44,.415],jt(-.3,.5,h));f=qe(f,[.3,.2,.23],u),f=qe(f,o,jt(.5,.08,l)*.8);const d=Math.abs(a)>.05&&c>-.1&&c<.28&&l<1.03?jt(.2,-.9,Math.cos((c-l*.35)*118))*.45:0;return[...qe(f,[.17,.11,.105],d),0,.92,.85]};t.flesh(e,[-.5,0,-.62],[.5,1.16,.56],.0165,s,{soft:.07,detail:(a,l,c)=>{let h=ne(a*16,l*16,c*16)*.0035;const u=jt(.03,.09,Math.abs(a))*jt(1.04,.98,l);return c>-.1&&c<.28&&Math.abs(a)<.19&&(h+=-Math.cos((c-l*.35)*118)*.0075*u),h}}),t.flesh([_e("head",[0,1.025,.585],[.083,.088,.118],.03),_e("head",[0,.985,.675],[.058,.06,.07],.05),pe("neck",[0,.99,.46],[0,1,.55],.05,.05,.04),pe("head",[-.068,.995,.655],[.068,.995,.655],.019,.019,.03),_e("jaw",[0,.88,.66],[.05,.022,.07],.02,.36),pe("jaw",[-.056,.96,.585],[-.044,.885,.65],.015,.013,.02),pe("jaw",[.056,.96,.585],[.044,.885,.65],.015,.013,.02),Cn([-.036,1.01,.735],[.026,.021,.04],.016),Cn([.036,1.01,.735],[.026,.021,.04],.016),Cn([0,.965,.745],[.011,.013,.02],.01),Cn([0,.915,.69],[.042,.027,.075],.012)],[-.13,.81,.44],[.13,1.14,.8],.0098,(a,l,c)=>{const h=s(a,l,c),u=Math.exp(-(((Math.abs(a)-.036)/.027)**2)-((l-1.01)/.024)**2)*jt(.66,.7,c),f=Math.exp(-((a/.046)**2)-((l-.915)/.04)**2)*jt(.58,.66,c);return[...qe(qe([h[0],h[1],h[2]],[.035,.014,.014],Math.min(1,u*1.15)),[.07,.006,.006],Math.min(1,f*1.25)),0,f>.4?.35:.85,.7*(1-f)]},{soft:.03,detail:(a,l,c)=>ne(a*30,l*30,c*30)*.0018});for(const a of[-1,1]){t.part(ce(new hi(.0088,10,8),Dt(a,.036),1.009,.715),"head",[1,.72,.36,5,.2,0]);for(let h=0;h<6;h++){const u=.12+h*.24,f=Dt(a,Math.sin(u)*.043),d=.668+Math.cos(u)*.058,m=.021+h*7%3*.006+(h===1?.012:0);t.part(_l([f,.945,d],[f*.92,.945-m,d+.004],.0052),"head",[.52,.44,.28,0,.35,0]),t.part(_l([f*.94,.888,d-.012],[f*.9,.888+m*.95,d-.004],.005),"jaw",[.5,.42,.27,0,.35,0])}const l=a<0?"L":"R",c=(h,u,f)=>{const d=jt(.4,.56,f);return[ue(.15,.028,d),ue(.105,.022,d),ue(.085,.02,d),0,ue(.8,.28,d),0]};for(let h=0;h<4;h++){const u=(h-1.5)*.026,f=Dt(a,.348)+u,d=[.21,.26,.255,.2][h];t.part(Hn([[f,.078,.415,.0135],[f+u*.55,.108,.415+d*.36,.0115],[f+u*.9,.07,.415+d*.7,.0088],[f+u*1.1,.006,.415+d*1.12,.0015]]),`hand${l}`,c),t.part(Hn([[Dt(a,.268)+u*.7,.045,-.31,.0125],[Dt(a,.275)+u*1.1,.05,-.235,.01],[Dt(a,.28)+u*1.3,.008,-.165,.002]]),`foot${l}`,[.085,.058,.045,0,.7,0])}t.part(Hn([[Dt(a,.318),.085,.375,.012],[Dt(a,.268),.075,.425,.009],[Dt(a,.246),.012,.485,.0015]]),`hand${l}`,c)}return t.build()}function K_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.35,o*.36),c=e*(s?10.5:4.4),h=i.hips,u=Math.sin(e*2.6)*.02;if(r)h.position.y=h.userData.rest.y-.02,h.rotation.set(-.62,0,0),i.spine.rotation.set(-.3,0,0),i.chest.rotation.set(-.12,0,Math.sin(e*20)*.03),i.neck.rotation.set(.62,0,0),i.head.rotation.set(.42,Math.sin(e*23)*.1,Math.sin(e*17)*.12),i.jaw.rotation.x=.55;else{h.position.y=h.userData.rest.y+Math.abs(Math.sin(c))*.09*l-(a?.1:0),h.rotation.set(a?-.22:Math.sin(c)*.11*l,0,Math.sin(c*.5)*.05*l),i.spine.rotation.set(-Math.sin(c+.7)*.16*l+u,Math.sin(c*.5)*.08,0),i.chest.rotation.set(Math.sin(c+1.1)*.1*l+u,0,0),i.neck.rotation.set(a?-.5:-.08-Math.sin(c)*.08*l,Math.sin(e*1.4)*.22*(s?.2:1),0);const f=Math.sin(e*.9)>.8?Math.sin(e*41)*.12:0;i.head.rotation.set(-.06,Math.sin(e*1.1)*.12,Math.sin(e*.7)*.22+f),i.jaw.rotation.x=s?.3+Math.sin(e*9)*.1:.02+Math.max(0,Math.sin(e*1.9))*.14}for(const f of[-1,1]){const d=f<0?"L":"R",m=c+(f<0?0:s?.7:Math.PI);if(r)i[`arm${d}`].rotation.set(-.85+Math.sin(e*15+f)*.05,0,f*.75),i[`fore${d}`].rotation.set(-.85,0,f*.25),i[`hand${d}`].rotation.set(-.35,0,0),i[`thigh${d}`].rotation.set(.58,0,0),i[`shin${d}`].rotation.set(.02,0,0),i[`foot${d}`].rotation.set(.02,0,0);else{const x=Math.sin(m);i[`arm${d}`].rotation.set(-x*.55*l-(a?.5:0),0,a?f*.4:0),i[`fore${d}`].rotation.set(-Math.max(0,Math.cos(m))*.7*l,0,0),i[`hand${d}`].rotation.set(Math.max(0,Math.cos(m))*.6*l,0,0);const p=Math.sin(m+(s?2.4:Math.PI*.8));i[`thigh${d}`].rotation.set(-p*.5*l,0,0),i[`shin${d}`].rotation.set(Math.max(0,Math.cos(m+2.4))*.55*l,0,0),i[`foot${d}`].rotation.set(p*.25*l,0,0)}}t.uGlow.value=r?2.2:s?1.5:1,t.uGlowTint.value.setRGB(1,r?.35:s?.65:1,r?.2:1)}function J_(){return Cs({root:[0,0,0,null],hips:[0,3.68,0,"root"],spine:[0,4.25,.02,"hips"],chest:[0,4.95,0,"spine"],neck:[0,5.75,-.02,"chest"],head:[0,6.85,.05,"neck"],...lr([["arm",.56,5.52,0,"chest"],["fore",.76,3.92,-.1,"arm*"],["hand",.8,2.12,.14,"fore*"],["thigh",.24,3.62,0,"hips"],["shin",.33,1.92,.1,"thigh*"],["foot",.36,.2,-.06,"shin*"]])})}function Q_(i,t,e){const n=[];for(let a=0;a<=16;a++){const l=a/16;n.push(new Ot(.075+(i-.075)*Math.pow(l,2.3)+(a===16?.012:0),l*t))}for(let a=16;a>=2;a--){const l=a/16;n.push(new Ot((.075+(i-.075)*Math.pow(l,2.3))*.93-.004,l*t-.004))}n.push(new Ot(0,.12*t));const s=new Bi(n,30);s.rotateX(Math.PI/2);const r=s.attributes.position;for(let a=0;a<r.count;a++){const l=1+ne(r.getX(a)*3+e,r.getY(a)*3,r.getZ(a)*3)*.05;r.setXY(a,r.getX(a)*l,r.getY(a)*l)}return s.computeVertexNormals(),s}function tM(i){const t=ao(i),e=[_e("chest",[0,5.08,.02],[.44,.6,.3],.12),pe("chest",[-.5,5.52,-.02],[.5,5.52,-.02],.125,.125,.22),pe("spine",[0,4.6,-.03],[0,3.95,-.03],.15,.135,.22),_e("hips",[0,3.72,0],[.3,.19,.19],.16),pe("neck",[0,5.6,-.02],[0,6.05,-.02],.155,.095,.2),pe("neck",[0,6.05,-.02],[0,6.95,.04],.09,.1,.06)];for(let r=0;r<12;r++){const a=5.62-r*.155;e.push(_e(a>4.6?"chest":a>4?"spine":"hips",[0,a,a>4.55?-.27+Math.abs(a-5.05)*.1:-.17],[.04,.05,.065],.06))}for(const r of[-1,1]){const a=r<0?"L":"R";e.push(_e(`arm${a}`,[Dt(r,.56),5.5,0],[.155,.165,.15],.1),pe(`arm${a}`,[Dt(r,.57),5.5,0],[Dt(r,.76),3.92,-.1],.105,.068,.06),_e(`fore${a}`,[Dt(r,.76),3.92,-.11],[.092,.11,.095],.06),pe(`fore${a}`,[Dt(r,.76),3.92,-.1],[Dt(r,.775),3.2,0],.086,.07,.05),pe(`fore${a}`,[Dt(r,.775),3.2,0],[Dt(r,.8),2.14,.14],.066,.05,.05),_e(`hand${a}`,[Dt(r,.805),1.96,.17],[.06,.17,.11],.06),pe(`thigh${a}`,[Dt(r,.22),3.62,0],[Dt(r,.33),1.92,.1],.14,.082,.1),_e(`shin${a}`,[Dt(r,.33),1.93,.13],[.1,.125,.095],.06),pe(`shin${a}`,[Dt(r,.33),1.92,.1],[Dt(r,.345),1.2,0],.092,.08,.06),pe(`shin${a}`,[Dt(r,.345),1.2,0],[Dt(r,.36),.18,-.06],.074,.056,.06),pe(`foot${a}`,[Dt(r,.36),.12,-.1],[Dt(r,.385),.055,.4],.088,.062,.07))}const n=(r,a,l)=>{const c=ne(r*2.4,a*2,l*2.4),h=ne(r*14,a*1.8,l*14);let u=qe([.4,.255,.185],[.21,.12,.095],jt(-.4,.4,c));return u=qe(u,[.075,.04,.034],jt(.1,.55,h)*.8),u=qe(u,[.055,.04,.032],jt(1.4,.1,a)*.7),[...u,0,.95,1]};t.flesh(e,[-1,-.02,-.42],[1,7,.5],.045,n,{soft:.22,detail:(r,a,l)=>{let c=Math.sin(Math.atan2(l,r)*7+ne(r*2,a*.9,l*2)*5)*.01+ne(r*5,a*3,l*5)*.014;return a>4.5&&a<5.42&&Math.abs(r)<.5&&(c+=-Math.cos((a-Math.abs(r)*.35)*48)*.024*jt(.03,.14,Math.abs(r))*jt(4.5,4.65,a)),c}});for(let r=0;r<5;r++){const a=r*1.27,l=[];for(let c=0;c<=9;c++){const h=c/9,u=a+h*(r%2?3.4:-2.8),f=ue(.2,.115,jt(0,.35,h))+Math.sin(h*Math.PI*3+r)*.018;l.push([Math.cos(u)*f,5.55+h*1.28,-.02+h*.05+Math.sin(u)*f,.019])}t.part(we(l,{sides:6}),"neck",[.03,.026,.025,0,.5,.2])}const o=(r,a,l)=>{const c=ne(r*5,a*5,l*5)+ne(r*15,a*15,l*15)*.4;return[...qe([.215,.205,.175],[.15,.058,.026],jt(-.25,.35,c)),0,ue(.55,.95,jt(-.2,.4,c)),.25]};[{bell:.46,len:.98,m:new ee().compose(new W(-.1,7.1,.1),new Wn().setFromEuler(new an(.1,-.42,.06)),new W(1,1,1))},{bell:.4,len:.9,m:new ee().compose(new W(.12,6.78,.06),new Wn().setFromEuler(new an(-.06,.62,-.05)),new W(1,1,1))}].forEach(({bell:r,len:a,m:l},c)=>{const h=l.clone().invert(),u=new W;t.part(Q_(r,a,c*9).applyMatrix4(l),"head",(f,d,m,x,p,g)=>{u.set(f,d,m).applyMatrix4(h);const y=new W(x,p,g).transformDirection(h);if(!(y.x*u.x+y.y*u.y<0||u.z<a*.14))return o(f,d,m);const M=jt(a,a*.25,u.z);return[ue(.16,.24,M),ue(.045,.012,M),ue(.03,.008,M),M*.55,.32,.4]});for(let f=0;f<18;f++){const d=f/18*Math.PI*2+c,m=r*.9,x=.085+f*5%4*.022,p=_l([Math.cos(d)*m,Math.sin(d)*m,a-.035],[Math.cos(d)*(m-x),Math.sin(d)*(m-x),a+.02],.017);t.part(p.applyMatrix4(l),"head",[.5,.43,.29,0,.4,0])}t.part(ce(new mn(r*1.01,.018,7,34),0,0,a).applyMatrix4(l),"head",o)}),t.part(Un([ce(new fe(.135,.15,.72,14),0,6.96,.03),ce(new fe(.165,.165,.05,14),0,6.66,.03),ce(new fe(.165,.165,.05,14),0,7.3,.03),ce(new fe(.01,.022,.62,6),.03,7.6,0,.05,0,-.1)]),"head",o);for(const r of[-1,1]){const a=r<0?"L":"R",l=(c,h)=>{const u=jt(1.55,1.05,h);return[ue(.24,.035,u),ue(.14,.026,u),ue(.105,.022,u),0,ue(.9,.4,u),ue(.6,0,u)]};for(let c=0;c<4;c++){const h=.09+c*.06,u=[.8,.98,.95,.76][c],f=Dt(r,.805),d=(c-1.5)*.07;t.part(Hn([[f,1.9,h,.036],[f+Dt(r,.05),1.86-u*.38,h+d*.6+.03,.03],[f+Dt(r,.02),1.86-u*.7,h+d+.04,.024],[f-Dt(r,.07),1.86-u,h+d+.1,.003]]),`hand${a}`,l)}t.part(Hn([[Dt(r,.79),2.02,.24,.034],[Dt(r,.74),1.82,.4,.027],[Dt(r,.69),1.56,.45,.003]]),`hand${a}`,l);for(let c=0;c<3;c++){const h=(c-1)*.075;t.part(Hn([[Dt(r,.385)+h*.7,.07,.36,.045],[Dt(r,.395)+h*1.3,.09,.52,.036],[Dt(r,.4)+h*1.6,.012,.7,.004]]),`foot${a}`,[.055,.036,.03,0,.7,.3])}}return t.build()}function eM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.2,o*.34),c=e*(s?3.1:1.7);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.1*l-(r?.18:0),i.hips.rotation.set(0,Math.sin(c)*.06*l,0),i.spine.rotation.set(r?.32:a?-.2:s?.16:.08,0,Math.sin(c)*.04*l),i.chest.rotation.set(r?.26:.06+Math.sin(e*.9)*.015,Math.sin(c)*.05*l,0),i.neck.rotation.set(r?.1:-.08+Math.sin(e*.5)*.05,0,Math.sin(e*.37)*.07),r?i.head.rotation.set(.45+Math.sin(e*30)*.03,Math.sin(e*27)*.04,0):a?i.head.rotation.set(-.3,Math.sin(e*10)*.4,.3):i.head.rotation.set(s?.28:.1,Math.sin(e*(s?1.4:.42))*(s?.35:1.25),Math.sin(e*.61)*.14);for(const h of[-1,1]){const u=h<0?"L":"R",f=c+(h<0?0:Math.PI);i[`thigh${u}`].rotation.set(-Math.sin(f)*.46*l-(r?.22:0),0,0),i[`shin${u}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.8*l+(r?.36:0),0,0),i[`foot${u}`].rotation.set(Math.sin(f)*.16*l-(r?.14:0),0,0),r?(i[`arm${u}`].rotation.set(-1.25,0,h*.42),i[`fore${u}`].rotation.set(-.55,0,-h*.22),i[`hand${u}`].rotation.set(-.35,0,0)):(i[`arm${u}`].rotation.set(Math.sin(f)*.3*l-(s?.3:.04)-(a?.4:0),0,h*(a?.5:.05)),i[`fore${u}`].rotation.set(-.16-Math.max(0,-Math.sin(f))*.25*l,0,0),i[`hand${u}`].rotation.set(-.1+Math.sin(e*.8+h)*.07,0,0))}t.uGlow.value=r?9:s?3+Math.sin(e*6)*1.2:.6}function nM(){return Cs({root:[0,0,0,null],hips:[0,.86,0,"root"],chest:[0,1.34,0,"hips"],neck:[0,1.58,.05,"chest"],head:[0,1.7,.11,"neck"],...lr([["arm",.21,1.5,.01,"chest"],["fore",.33,1.1,0,"arm*"],["hand",.33,.7,.14,"fore*"]])})}function iM(i){const t=ao(i),e=(s,r,a,l,c,h)=>{const f=.026*(1+ne(s*6,r*3,a*6)*.5)*ue(.55,1,jt(0,.6,r)),d=jt(.45,.02,r)*.02;return[f+d,f*.94+d*.72,f*.98+d*.5,0,1,1,jt(.75,.05,r)*.9]},n=(s,r)=>{const a=jt(.75,1.3,r),l=jt(.65,.15,r);return[["chest",a],["hips",(1-a)*(1-l)+.001],["root",(1-a)*l]]};t.part(Nu([[1.6,.1,.09,.02],[1.53,.235,.15,0],[1.36,.265,.175,-.01],[1,.245,.185,-.01],[.55,.33,.27,-.03],[.02,.47,.4,-.05]],{folds:8,depth:.05,tear:.42,seed:3,rows:34,seg:84}),n,e),t.part(Nu([[1.63,.105,.095,.02],[1.55,.262,.172,0],[1.34,.318,.21,-.01],[1.05,.33,.235,-.02]],{folds:11,depth:.03,tear:.24,seed:8,rows:18,seg:84}),n,(s,r,a)=>{const l=.034*(1+ne(s*7,r*4,a*7)*.45);return[l,l*.93,l*.95,0,1,1,jt(1.35,1.05,r)*.35]}),t.flesh([_e("head",[0,1.755,.035],[.17,.205,.185],.04),pe("head",[0,1.86,-.03],[0,1.8,-.22],.11,.03,.1),pe("neck",[0,1.6,.02],[0,1.52,0],.125,.15,.08),Cn([0,1.735,.19],[.128,.168,.19],.02)],[-.25,1.46,-.28],[.25,2.02,.28],.0155,(s,r,a)=>{const l=e(s,r+1,a),c=jt(.142,.118,Math.hypot(s/1,(r-1.735)/1.31))*jt(0,.05,a);return[l[0]*ue(1.2,.25,c),l[1]*ue(1.2,.25,c),l[2]*ue(1.2,.25,c),0,1,1,0]},{soft:.08,detail:(s,r,a)=>Math.sin(r*34+ne(s*5,r*4,a*5)*6)*.0045+ne(s*9,r*9,a*9)*.006});const o=s=>1.628+s*s*7.4;t.flesh([_e("head",[0,1.745,.08],[.093,.128,.1],.03),_e("head",[0,1.655,.108],[.066,.068,.07],.05),_e("head",[0,1.725,.18],[.01,.03,.012],.03),_e("head",[-.052,1.705,.148],[.024,.02,.022],.03),_e("head",[.052,1.705,.148],[.024,.02,.022],.03),Cn([-.037,1.772,.182],[.023,.021,.034],.014),Cn([.037,1.772,.182],[.023,.021,.034],.014),wa(on.fn((s,r,a)=>Math.max(Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.082)**2)),Math.abs(s)-.082,.085-a),0,.006,!0),"root")],[-.13,1.56,-.04],[.13,1.9,.22],.0078,(s,r,a)=>{const l=Math.exp(-(((Math.abs(s)-.037)/.026)**2)-((r-1.772)/.025)**2)*jt(.1,.14,a),c=jt(.02,0,Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.084)**2)))*jt(.094,.08,Math.abs(s)),h=jt(.035,0,Math.abs(ne(s*22+3,r*16,4.4)))*.55;let u=qe([.66,.645,.6],[.4,.36,.34],jt(0,.6,ne(s*14,r*14,a*14)));return u=qe(u,[.1,.05,.05],h),u=qe(u,[.02,.008,.008],Math.min(1,l*1.4)),u=qe(u,[.085,.004,.005],Math.min(1,c*1.1)),[...u,.03*(1-l)*(1-c),c>.4?.3:.42,0]},{soft:.03});for(const s of[-1,1])t.part(ce(new hi(.007,10,8),Dt(s,.037),1.771,.158),"head",[1,.95,.85,6,.2,0]);for(const s of[1,-1])for(let r=0;r<15;r++){const a=ne(r*3.7,s*5.1,2.2),l=(r-7)*.0106+a*.0018,c=.029*Math.sqrt(Math.max(0,1-(l/.083)**2))*(.94+a*.22)-.001,h=.158-l*l*7.5-(s<0?.005:0),u=new fe(s>0?.0054:.0034,s>0?.0034:.0054,c,7,1);t.part(ce(u,l,o(l)+s*(c/2+6e-4),h,0,0,l*5+a*.16),"head",[.66+a*.1,.56+a*.1,.36+a*.08,.3,.25,0])}for(const s of[-1,1]){const r=s<0?"L":"R",a=Qh(i,[`arm${r}`,`fore${r}`,`hand${r}`]);t.part(we([[Dt(s,.17),1.5,0,.08],[Dt(s,.27),1.32,-.01,.078],[Dt(s,.33),1.1,0,.074],[Dt(s,.335),.94,.05,.084],[Dt(s,.335),.8,.11,.1]],{sides:14,cap:!1,smooth:3}),a,e);const l=(c,h)=>{const u=jt(.62,.36,h);return[ue(.46,.05,u),ue(.42,.036,u),ue(.38,.032,u),0,ue(.6,.3,u),0]};t.part(Hn([[Dt(s,.332),.98,.04,.026],[Dt(s,.333),.78,.115,.019],[Dt(s,.332),.69,.145,.028],[Dt(s,.332),.62,.165,.022]],9),`hand${r}`,l);for(let c=0;c<5;c++){const h=c===4,u=h?.185:.125+c*.02,f=h?.17:[.25,.31,.32,.27][c],d=h?.69:.64,m=Dt(s,.332),x=(c-1.5)*.02;t.part(Hn([[m,d,u,.0105],[m+Dt(s,.018),d-f*.36,u+x*.6+(h?.05:.012),.0085],[m+Dt(s,.006),d-f*.68,u+x+(h?.06:.03),.0066],[m-Dt(s,.028),d-f,u+x+.055,.001]],6),`hand${r}`,l)}}return t.build()}function oM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.max(0,Math.sin(e*2.7)),c=l*l*Math.sin(e*(s||r?31:17)),h=Math.min(.3,o*.07);i.root.position.y=Math.sin(e*1.9)*.035+.03,i.hips.rotation.set(a?-.28:r?.16:h,Math.sin(e*1.3)*.05,c*.03),i.chest.rotation.set(r?.2:.1+h*.6,0,c*.06),i.neck.rotation.set(r?-.3:-.1-h,c*.1,0),i.head.rotation.set(a?-.35:0,c*.12,Math.sin(e*.63)*.34+c*.22);for(const u of[-1,1]){const f=u<0?"L":"R";if(r)i[`arm${f}`].rotation.set(-1.75+Math.sin(e*19+u)*.06,0,u*.55),i[`fore${f}`].rotation.set(-.55,0,-u*.25),i[`hand${f}`].rotation.set(-.5,0,0);else{const d=s?-1.1:a?-.5:-.12;i[`arm${f}`].rotation.set(d+Math.sin(e*(s?7:1.6)+u)*.1,0,u*(a?.6:.08)),i[`fore${f}`].rotation.set(s?-.45:-.3,0,0),i[`hand${f}`].rotation.set(-.15+c*.2,0,0)}}t.uGlow.value=r?2.4:s?1.6:1}function sM(){return Cs({root:[0,0,0,null],hips:[0,.96,0,"root"],spine:[0,1.16,0,"hips"],chest:[0,1.38,0,"spine"],neck:[0,1.6,.02,"chest"],head:[0,1.7,.05,"neck"],...lr([["arm",.215,1.52,0,"chest"],["fore",.285,1.2,-.02,"arm*"],["hand",.305,.9,.05,"fore*"],["thigh",.1,.94,0,"hips"],["shin",.115,.5,.02,"thigh*"],["foot",.12,.09,-.02,"shin*"]])})}function rM(i){const t=ao(i),e=[_e("chest",[0,1.38,0],[.205,.22,.142],.06),pe("chest",[-.18,1.515,-.005],[.18,1.515,-.005],.08,.08,.12),pe("spine",[0,1.26,0],[0,1.04,0],.16,.158,.1),_e("hips",[0,.955,0],[.172,.085,.135],.05),_e("hips",[0,.885,0],[.15,.085,.12],.04)];for(const l of[-1,1]){const c=l<0?"L":"R";e.push(pe(`arm${c}`,[Dt(l,.215),1.505,0],[Dt(l,.285),1.2,-.02],.074,.06,.05),pe(`fore${c}`,[Dt(l,.285),1.2,-.02],[Dt(l,.303),.955,.038],.06,.052,.03),pe(`thigh${c}`,[Dt(l,.096),.9,0],[Dt(l,.115),.5,.02],.086,.064,.03),pe(`shin${c}`,[Dt(l,.115),.5,.02],[Dt(l,.12),.12,-.015],.064,.064,.03),_e(`foot${c}`,[Dt(l,.125),.058,.055],[.052,.058,.142],.025))}t.flesh(e,[-.45,-.02,-.26],[.45,1.64,.28],.0165,(l,c,h)=>{const u=1+ne(l*6,c*5,h*6)*.35,f=jt(.12,.45,ne(l*5+9,c*5,h*5))*jt(0,.08,h)*jt(.85,1.15,c);if(c<.115)return[.018*u,.015*u,.013*u,0,.6,.4];if(c<.955&&Math.abs(l)<.24)return[.02*u,.026*u,.042*u,0,.95,1];const d=h>.05&&Math.abs(l)<.006?3:1,m=[.036*u*d,.036*u*d,.04*u*d];return[...qe(m,[.03,.0024,.0024],f),0,ue(1,.4,f),1]},{soft:.07,detail:(l,c,h)=>{const u=Math.exp(-(((c-1.18)/.13)**2))*jt(.2,.25,Math.abs(l))+Math.exp(-(((c-.5)/.14)**2))+Math.exp(-(((c-.16)/.07)**2))+Math.exp(-(((c-1.02)/.08)**2))*.8+.18;return Math.sin(c*62+ne(l*8,c*6,h*8)*5.5)*.0062*u+ne(l*9,c*7,h*9)*.005}}),t.flesh([_e("head",[0,1.745,0],[.15,.18,.165],.04),pe("head",[0,1.8,-.06],[0,1.72,-.17],.105,.05,.08),pe("neck",[0,1.62,0],[0,1.53,0],.135,.165,.08),Cn([0,1.715,.18],[.112,.146,.165],.018)],[-.24,1.44,-.26],[.24,1.98,.22],.015,(l,c,h)=>{const u=1+ne(l*7,c*7,h*7)*.3,f=jt(.122,.1,Math.hypot(l,(c-1.715)/1.3))*jt(-.01,.04,h),d=.036*u*ue(1,.2,f);return[d,d,d*1.1,0,1,1]},{soft:.07,detail:(l,c,h)=>Math.sin(c*40+ne(l*6,c*5,h*6)*6)*.004+ne(l*9,c*9,h*9)*.005});const n=(l,c)=>Math.exp(-(((Math.abs(l)-.036)/.024)**2)-((c-1.742)/.026)**2),o=(l,c)=>{let h=0;for(const[u,f,d]of[[.03,.006,1.612],[.041,.0075,1.575],[.051,.005,1.655]]){const m=u+Math.sin(c*60+u*900)*.0018;h=Math.max(h,jt(f,f*.4,Math.abs(Math.abs(l+(l>0?.003:0))-m))*jt(d-.004,d+.006,c)*jt(1.752,1.735,c))}return h};t.flesh([_e("head",[0,1.725,.048],[.088,.12,.09],.02),_e("head",[0,1.645,.07],[.06,.058,.064],.05),_e("head",[0,1.715,.142],[.01,.032,.014],.03),pe("head",[-.062,1.782,.11],[.062,1.782,.11],.012,.012,.03),Cn([-.036,1.742,.15],[.022,.021,.046],.01),Cn([.036,1.742,.15],[.022,.021,.046],.01)],[-.12,1.56,-.05],[.12,1.87,.2],.0085,(l,c,h)=>{const u=Math.min(1,n(l,c)*1.7*jt(.05,.09,h)+o(l,c)*jt(.04,.07,h)),f=jt(.12,.42,ne(l*20,c*20,h*20)),d=qe([.03,.085,.31],[.06,.115,.225],f);return[...qe(d,[.004,.004,.005],u),.1*(1-u),ue(.4,.1,u),0]},{soft:.03,detail:(l,c,h)=>h>.05?-o(l,c)*.004:0});for(const l of[-1,1]){const c=l<0?"L":"R",h=[.022,.018,.017,0,.55,.3];t.part(Hn([[Dt(l,.303),.965,.036,.034],[Dt(l,.305),.9,.052,.036],[Dt(l,.306),.845,.064,.036],[Dt(l,.306),.815,.068,.022]],10),`hand${c}`,h);for(let u=0;u<4;u++){const f=.036+u*.0185,d=l>0?1:.35;t.part(Hn([[Dt(l,.31),.835,f,.0125],[Dt(l,.316-d*.002),.785,f+.004,.0115],[Dt(l,.3-d*.016),.758+d*.012,f+.008,.0105],[Dt(l,.284-d*.012),.748+d*.042,f+.01,.007]],7),`hand${c}`,h)}t.part(Hn([[Dt(l,.296),.875,.09,.013],[Dt(l,.284),.835,.112,.012],[Dt(l,.276),.8,.106,.008]],7),`hand${c}`,h)}const s=new ql;s.moveTo(-.02,0),s.lineTo(-.03,.3),s.quadraticCurveTo(-.032,.47,-.12,.535),s.quadraticCurveTo(.012,.53,.03,.34),s.lineTo(.024,.2),s.lineTo(.03,.17),s.lineTo(.022,0);const r=new ga(s,{depth:.004,bevelEnabled:!0,bevelThickness:.003,bevelSize:.007,bevelSegments:2,curveSegments:10});r.translate(0,.075,-.002);const a=new ee().compose(new W(.29,.8,.066),new Wn().setFromEuler(new an(Math.PI*.6,Math.PI/2,0,"XYZ")),new W(1,1,1));return t.part(r.applyMatrix4(a),"handR",(l,c,h)=>{const u=ne(l*30,c*26,h*26);return[...qe([.3,.31,.32],[.115,.04,.018],jt(-.15,.45,u+jt(.45,.15,h)*.4)),0,ue(.22,.7,jt(-.1,.4,u)),0]}),t.part(new ar(.0145,.16,4,10).applyMatrix4(a),"handR",[.05,.03,.018,0,.7,.4]),t.build()}function aM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.3,o*.36),c=e*(s?7.6:3.4);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.022*l-.015,i.hips.rotation.set(0,Math.sin(c)*.08*l,0),i.spine.rotation.set(a?-.22:s?.24:.1,Math.sin(c)*-.06*l+(r?.35:0),0),i.chest.rotation.set(s?.14:.1+Math.sin(e*1.5)*.015,r?.25:0,0),i.neck.rotation.set(s?-.26:-.02,r?-.45:0,0),i.head.rotation.set(a?-.3:.05,Math.sin(e*.7)*.12,.26+Math.sin(e*.52)*.12);for(const h of[-1,1]){const u=h<0?"L":"R",f=c+(h<0?0:Math.PI);i[`thigh${u}`].rotation.set(-Math.sin(f)*.52*l-.05,0,0),i[`shin${u}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.95*l+.1,0,0),i[`foot${u}`].rotation.set(Math.sin(f)*.18*l-.05,0,0);const d=Math.sin(f)*.34*l;i[`arm${u}`].rotation.set(d-.05,0,h*(a?.6:.1)),i[`fore${u}`].rotation.set(-.28-Math.max(0,-d)*.6,0,0),i[`hand${u}`].rotation.set(0,0,0)}r?(i.armR.rotation.set(-2.55+Math.sin(e*21)*.03,0,.35),i.foreR.rotation.set(-.75,0,0),i.armL.rotation.set(-.95,0,-.35),i.foreL.rotation.set(-.5,0,0)):s&&(i.armR.rotation.x=-.55+Math.sin(c)*.2,i.foreR.rotation.x=-.85),t.uGlow.value=r?3:s?1.8:1}const Fu={slender:{rig:X_,sculpt:Y_,anim:Z_,surface:"cloth",triplanar:2.6,bound:[1.75,3]},rake:{rig:$_,sculpt:j_,anim:K_,surface:"skin",triplanar:2.2,bound:[.8,1.7]},siren:{rig:J_,sculpt:tM,anim:eM,surface:"flesh",triplanar:.75,bound:[3.8,5.2]},smile:{rig:nM,sculpt:iM,anim:oM,surface:"cloth",triplanar:2.2,bound:[1,1.7]},eyeless:{rig:sM,sculpt:rM,anim:aM,surface:"cloth",triplanar:2.8,bound:[1,1.8]}},p0={};function ef(i){const t=Fu[i]?i:"rake",e=Fu[t];if(!p0[t]){const x=e.rig();p0[t]={skel:x,geometry:e.sculpt(x)}}const{skel:n,geometry:o}=p0[t],s=vl(e.surface,{triplanar:e.triplanar}),r=s.userData.u,a=new Qn,l=new rv(o,s),{bones:c,by:h}=n.instantiate();l.add(c[0]),l.updateMatrixWorld(!0),l.bind(new Fl(c)),l.boundingSphere=new qn(new W(0,e.bound[0],0),e.bound[1]),l.receiveShadow=!0,l.name=`creature-${t}`,a.add(l);const u=x=>p=>{x.value=Math.max(0,Math.min(1,p))};let f=0,d=-1;const m={speed:0};return{root:a,parts:h,animate(x,p,g,y=.016){m.speed=W_(m.speed,g||0,1-Math.exp(-Math.min(.2,y)*6)),d<0&&(m.speed=g||0),d=x,e.anim(h,r,x,p,m.speed)},setReveal:u(r.uReveal),setHitFlash:u(r.uHit),setWindup:u(r.uWind2),setShadow(x){f!==x&&(l.castShadow=f=x)}}}const Ml=4,nf=148,Mo=Math.ceil(nf*2/Ml);function lM(i){let t=[],e=new Int32Array(0),n=1,o=null;const s=u=>Math.min(Mo-1,Math.max(0,Math.floor((u+nf)/Ml)));function r(){const u=i.colliders,f=`${u.length}|${u[u.length-1]?.x??0}`;if(f!==o){o=f,t=Array.from({length:Mo*Mo},()=>[]),e=new Int32Array(u.length);for(let d=0;d<u.length;d++){const m=u[d],x=m.type==="box";if(x&&(m.maxX-m.minX>60||m.maxZ-m.minZ>60))continue;const p=s(x?m.minX:m.x-m.r),g=s(x?m.maxX:m.x+m.r),y=s(x?m.minZ:m.z-m.r),w=s(x?m.maxZ:m.z+m.r);for(let M=y;M<=w;M++)for(let L=p;L<=g;L++)t[M*Mo+L].push(d)}}}function a(u,f,d=1){const m=i.colliders,x=s(u.x-f-1.2),p=s(u.x+f+1.2),g=s(u.z-f-1.2),y=s(u.z+f+1.2);n++;for(let w=g;w<=y;w++)for(let M=x;M<=p;M++){const L=t[w*Mo+M];for(let R=0;R<L.length;R++){const P=L[R];if(e[P]===n)continue;e[P]=n;const T=m[P];if(T.type==="box"){const A=Math.min(T.maxX,Math.max(T.minX,u.x)),S=Math.min(T.maxZ,Math.max(T.minZ,u.z)),D=u.x-A,Y=u.z-S,z=D*D+Y*Y;if(z>=f*f)continue;if(z>1e-6){const Z=Math.sqrt(z);u.x+=D/Z*(f-Z),u.z+=Y/Z*(f-Z)}else{const Z=u.x-T.minX,et=T.maxX-u.x,H=u.z-T.minZ,gt=T.maxZ-u.z,V=Math.min(Z,et,H,gt);V===Z?u.x=T.minX-f:V===et?u.x=T.maxX+f:V===H?u.z=T.minZ-f:u.z=T.maxZ+f}}else{const A=f*d+T.r,S=u.x-T.x,D=u.z-T.z,Y=S*S+D*D;if(Y>=A*A)continue;const z=Math.sqrt(Y);z>1e-4?(u.x+=S/z*(A-z),u.z+=D/z*(A-z)):u.x+=A}}}}function l(u,f,d,m,x=.16,p=0){const g=i.colliders,y=d-u,w=m-f,M=Math.hypot(y,w);if(M<.01)return!1;const L=Math.ceil(M/(Ml*.5));n++;let R=-1;for(let P=0;P<=L;P++){const T=P/L,A=s(f+w*T)*Mo+s(u+y*T);if(A===R)continue;R=A;const S=t[A];for(let D=0;D<S.length;D++){const Y=S[D];if(e[Y]===n)continue;e[Y]=n;const z=g[Y];if(z.type==="box"){let Z=0,et=1;for(let H=0;H<2;H++){const gt=H?f:u,V=H?w:y,ot=(H?z.minZ:z.minX)-p,at=(H?z.maxZ:z.maxX)+p;if(Math.abs(V)<1e-6)(gt<ot||gt>at)&&(et=-1);else{const I=(ot-gt)/V,$=(at-gt)/V;Z=Math.max(Z,Math.min(I,$)),et=Math.min(et,Math.max(I,$))}}if(Z<et)return!0}else if(z.r>=x){const Z=((z.x-u)*y+(z.z-f)*w)/(M*M);if(Z<=0||Z>=1)continue;const et=u+y*Z-z.x,H=f+w*Z-z.z,gt=z.r+p;if(et*et+H*H<gt*gt)return!0}}}return!1}function c(u,f,d,m,x=.26){const p=Math.hypot(d-u,m-f)||1,g=-(m-f)/p*x,y=(d-u)/p*x;let w=0;return l(u,f,d,m)||w++,l(u,f,d+g,m+y)||w++,l(u,f,d-g,m-y)||w++,w/3}function h(u,f,d,m=.2,x=null){const p=i.colliders;let g=null,y=d;const w=s(u-d),M=s(u+d),L=s(f-d),R=s(f+d);for(let P=L;P<=R;P++)for(let T=w;T<=M;T++){const A=t[P*Mo+T];for(let S=0;S<A.length;S++){const D=p[A[S]];if(D.type==="box"||D.r<m||D.r>1.2)continue;const Y=Math.hypot(D.x-u,D.z-f);Y<y&&(!x||x(D))&&(y=Y,g=D)}}return g}return r(),{sync:r,push:a,blocked:l,exposure:c,cover:h}}function cM(i=90,t=1.3){const e=new Float32Array(i),n=new Float32Array(i),o=new Float32Array(i).fill(-1e9);let s=0,r=0,a=1e9,l=1e9;return{drop(c,h,u,f){Math.hypot(c-a,h-l)<t||(a=c,l=h,e[s%i]=c,n[s%i]=h,o[s%i]=f?u-24:u,s++,r=Math.min(i,r+1))},find(c,h,u,f,d){for(let m=s-1;m>=s-r;m--){const x=m%i;if(!(u-o[x]>d)&&Math.hypot(e[x]-c,n[x]-h)<f)return m}return-1},has:c=>c>=s-r&&c<s,x:c=>e[c%i],z:c=>n[c%i],clear(){s=r=0,a=l=1e9,o.fill(-1e9)}}}const Vs=(i,t,e)=>Math.max(t,Math.min(e,i));function uM(){const i={phase:"build",dread:0,hunt:0,timer:0,quiet:0,hunters:0,maxHunters:1,lastType:"",grace:70,habits:{cabin:0,parry:0,dark:0,still:0}},{habits:t}=i;function e(){i.phase="build",i.dread=i.hunt=i.timer=i.quiet=i.hunters=0,i.lastType="",i.grace=70,t.cabin=t.parry=t.dark=t.still=0}function n(s){const{dt:r}=s,a=s.shards/10;i.grace>0&&(i.grace-=r),i.maxHunters=i.grace>0?0:s.finale?5:s.shards>=7?3:s.shards>=3?2:1,i.hunters=s.hunters,i.timer+=r,t.cabin=Vs(t.cabin+(s.inCabin?r/40:-r/240),0,1),t.dark=Vs(t.dark+(s.lightOn?-r/90:r/70),0,1),t.still=Vs(t.still+(s.still?r/60:-r/120),0,1);let l=!1;s.finale?i.phase="peak":i.phase==="peak"?(s.hunters===0&&i.timer>4||i.timer>40+a*30)&&o("rest"):i.phase==="rest"?i.timer>32-a*16+(s.hurt?14:0)?o("build"):s.hunters>0&&i.timer>10&&o("peak"):(s.hunters>0&&o("peak"),i.quiet=s.nearest>26&&!s.inCabin?i.quiet+r:Math.max(0,i.quiet-r*.5),s.elapsed>50&&i.quiet>46-a*24&&(i.quiet=0,l=!0));const c=Vs(1-(s.nearest-6)/26,0,1),h=s.hunters>0?1:i.phase==="rest"?c*.35:Math.max(c*.75,Vs(i.quiet/60,0,.45));return i.dread+=(h-i.dread)*Math.min(1,r*(h>i.dread?.9:.25)),i.hunt+=((s.hunters>0?1:0)-i.hunt)*Math.min(1,r*(s.hunters>0?2.5:.5)),l}function o(s){i.phase=s,i.timer=0,i.quiet=0}return Object.assign(i,{update:n,reset:e,turn:o})}const Re=Tt.WORLD_HALF-4.5,jn=Tt.CABIN_POS?.x,Kn=Tt.CABIN_POS?.z,js=Tt.SPAWN_POS?.x,Ks=Tt.SPAWN_POS?.z,m0=jn-4.25,g0=jn+4.25,x0=Kn-3.75,v0=Kn+3.75,hM={slender:"Você olhou tempo demais.",rake:"Ele já estava embaixo de você.",siren:"A voz parecia de alguém que você conhecia.",smile:"Ele ouviu você correndo.",eyeless:"Ele não precisa enxergar."},fM={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,sight:44,hearing:.7,memory:9,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:18,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,sight:34,hearing:1,memory:5,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:14,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,sight:58,hearing:.9,memory:7,thin:.3,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:24,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,sight:30,hearing:1.55,memory:5,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:13,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,sight:0,hearing:1.3,memory:4.5,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:16,maxVisibleDist:125}},ts=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],ke=(i,t,e)=>i<t?t:i>e?e:i,_0=(i,t,e)=>i+(t-i)*e,hs=Math.PI*2,dM=i=>i-hs*Math.round(i/hs),Ou=(i,t,e)=>i+dM(t-i)*ke(e,0,1);function qr(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const Vu=[0,.42,-.42,.85,-.85,1.35,-1.35,1.9],pM={eyeless_0:"pai",eyeless_1:"mae"};function ku(i,t){let e=i,n=t;const o=e-js,s=n-Ks,r=Math.hypot(o,s);if(r<40){const h=r>.001?1/r:1,u=r>.001?o*h:1,f=r>.001?s*h:0;e=js+u*42,n=Ks+f*42}const a=e-jn,l=n-Kn,c=Math.hypot(a,l);if(c<26){const h=c>.001?1/c:1,u=c>.001?a*h:1,f=c>.001?l*h:0;e=jn+u*28,n=Kn+f*28}return{x:ke(e,-Re,Re),z:ke(n,-Re,Re)}}function mM(i,t,e){const n=[],o=lM(t),s=cM(),r=uM(),a=[],l=[],c=[],h=(_,U)=>t.getHeightAt(_,U),u={x:0,z:0,fx:0,fz:-1,vx:0,vz:0,speed:0,noise:0,light:!1,lit:!1,seen:0,cabin:!1,crouch:!1,still:0,clock:0};function f(_){const U=_.radius;if(_.x=ke(_.x,-Re+U,Re-U),_.z=ke(_.z,-Re+U,Re-U),_.x>m0-U&&_.x<g0+U&&_.z>x0-U&&_.z<v0+U){const X=_.x-(m0-U),Q=g0+U-_.x,st=_.z-(x0-U),ut=v0+U-_.z,xt=Math.min(X,Q,st,ut);xt===X?_.x=m0-U:xt===Q?_.x=g0+U:xt===st?_.z=x0-U:_.z=v0+U}o.push(_,U,_._spec.thin??1)}const d=_=>qr(_._seed+++u.clock*.37);function m(_){const U=d(_)*hs,X=10+d(_)*20;let Q=ke(_._homeX+Math.cos(U)*X,-Re+6,Re-6),st=ke(_._homeZ+Math.sin(U)*X,-Re+6,Re-6);if(Math.hypot(Q-jn,st-Kn)<16){const ut=Math.atan2(st-Kn,Q-jn);Q=jn+Math.cos(ut)*18,st=Kn+Math.sin(ut)*18}_._goalX=Q,_._goalZ=st,_._wait=1+d(_)*2.6}function x(_,U,X=0){_.state!==U&&(_.state=U,_._time=0,_._for=X,_.isWindingUp=!1,U==="PATROL"&&m(_))}for(let _=0;_<ts.length;_++){const U=ts[_],X=fM[U.type],Q=ef(U.type);Q.root.name=U.id,i.add(Q.root),n.push({id:U.id,type:U.type,name:X.name,state:"PATROL",x:0,y:0,z:0,hp:X.hp,maxHp:X.hp,radius:X.radius,height:X.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:99,mesh:Q.root,friend:!1,_spec:X,_model:Q,_index:_})}function p(){o.sync(),s.clear(),r.reset(),a.length=0;for(let _=0;_<n.length;_++){const U=n[_],X=ku(ts[_].x,ts[_].z);Object.assign(U,{x:X.x,z:X.z,hp:U.maxHp,state:"PATROL",friend:!1,isWindingUp:!1,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,aware:0,_seed:_*31+1,_yaw:qr(_+3.1)*hs,_time:0,_for:0,_wait:0,_sense:_*.011,_seen:0,_heard:!1,_watched:!1,_beam:!1,_lost:0,_knownX:X.x,_knownZ:X.z,_headX:0,_headZ:0,_heading:0,_steerIn:0,_side:_%2?1:-1,_stuck:0,_round:0,_rounds:0,_gain:0,_closest:0,_wallX:1e6,_wallZ:1e6,_stare:0,_blink:7+qr(_+23.7)*7,_flinch:0,_nerve:0,_print:-1,_left:0,_remember:0,_soothed:0,_guard:0,_hit:0,_flash:0,_tremor:qr(_+11.4)*1.1,_anim:0,_phase:_*1.73,_fromX:js,_fromZ:Ks}),f(U),U.y=h(U.x,U.z),U._homeX=U.x,U._homeZ=U.z,U.distanceToPlayer=Math.hypot(U.x-js,U.z-Ks),U.mesh.position.set(U.x,U.y,U.z),U.mesh.rotation.y=U._yaw,U.mesh.visible=!0,U._model.setReveal(0),U._model.setWindup(0),U._model.setHitFlash(0),m(U)}}function g(_,U,X,Q,st){const ut=X.player;u.clock=U,u.x=Q.x,u.z=Q.z;const xt=Math.hypot(st.x,st.z)||1;u.fx=st.x/xt,u.fz=st.z/xt,u.vx=ut.vx||0,u.vz=ut.vz||0,u.speed=Math.hypot(u.vx,u.vz),u.still=u.speed<.4?u.still+_:0,u.noise=ke(ut.noiseLevel||0,0,1.5),u.crouch=!!ut.isCrouching,u.light=!!(X.inventory.hasFlashlight&&X.inventory.flashlightOn&&X.inventory.battery>0),u.cabin=!!t.isInsideCabin(Q.x,Q.z),u.lit=t.isLit?t.isLit(Q.x,Q.z):!1,u.seen=(.34+(u.light?.5:0)+(u.lit?.3:0)+(ut.isSprinting?.15:u.speed>.6?.08:0))*(u.crouch?.6:1),!u.cabin&&ut.isGrounded!==!1&&s.drop(Q.x,Q.z,U,u.crouch)}function y(_,U,X){const Q=_._spec,st=.1,ut=u.x-_.x,xt=u.z-_.z;if(_._seen=0,_._heard=!1,U>75){_.aware=Math.max(0,_.aware-st*.2),_._watched=_._beam=!1;return}const Mt=U>.01?(-ut*u.fx-xt*u.fz)/U:1,rt=U<46&&!u.cabin?o.exposure(u.x,u.z,_.x,_.z,_.radius*.7):0;_._watched=rt>0&&Mt>.52&&(u.light?U<34:U<15),_._beam=rt>.4&&u.light&&Mt>.94&&U<26;const ct=Q.sight*u.seen;ct>0&&U<ct&&!u.cabin&&rt>0&&((U>.01?(ut*Math.sin(_._yaw)+xt*Math.cos(_._yaw))/U:1)>(_.state==="PATROL"?.15:-.3)||U<3)&&(_._seen=rt);const B=u.noise*26*Q.hearing;_._heard=!u.cabin&&(U<B||U<1.9&&u.speed>.2);const It=1+X*.6;if(_._seen>0&&(_.aware+=_._seen*(1.25-U/ct)*1.9*It*st),_._heard&&(_.aware+=(.28+(1-U/Math.max(B,2))*1.1)*It*st),!_._seen&&!_._heard&&(_.aware-=st*(_.state==="CHASE"||_.state==="STALK"?.08:.2)),_.aware=ke(_.aware,0,1),_._seen>0)w(_,u.x,u.z);else if(_._heard){const Et=_.type==="eyeless"?U*.06:U*.22;w(_,u.x+(d(_)-.5)*Et,u.z+(d(_)-.5)*Et)}}function w(_,U,X){_._knownX=U,_._knownZ=X,_._headX=u.vx,_._headZ=u.vz,_._lost=0}function M(_,U,X,Q,st){const ut=U-_.x,xt=X-_.z,Mt=Math.hypot(ut,xt);if(Mt<.08)return 0;const rt=Math.atan2(ut,xt);if(Math.hypot(U-_._wallX,X-_._wallZ)>3||Mt<_._closest-.6?(_._wallX=U,_._wallZ=X,_._closest=Mt,_._gain=0,_._round<=0&&(_._rounds=0)):_._round<=0&&(_._gain+=st)>1.6&&Mt>2&&(_._gain=0,_._side=-_._side,_._rounds=Math.min(4,_._rounds+1),_._round=.9+_._rounds*.7),_._round>0&&(_._round-=st),_._steerIn-=st,_._steerIn<=0&&(_._steerIn=.12,_._heading=rt,_.distanceToPlayer<80)){const Ft=Math.min(Mt,1.6+Q*.35),G=_.radius*(_._spec.thin??1)*.85;for(let lt=0;lt<Vu.length;lt++){const C=Vu[lt]*_._side;if(_._round>0&&C*_._side<.9)continue;const E=rt+C;if(!o.blocked(_.x,_.z,_.x+Math.sin(E)*Ft,_.z+Math.cos(E)*Ft,.06,G)){_._heading=E,C*_._side<0&&(_._side=-_._side);break}}}const ct=Math.min(Mt,Q*st),B=_.x,It=_.z;_.x+=Math.sin(_._heading)*ct,_.z+=Math.cos(_._heading)*ct,f(_);const Et=Math.hypot(_.x-B,_.z-It);return _._stuck=Et<ct*.25?_._stuck+st:0,_._stuck>.7&&(_._stuck=0,_._side=-_._side,_._heading=rt+_._side*2.2,_._steerIn=.5),_._yaw=Ou(_._yaw,_._heading,st*6.5),Et/Math.max(st,1e-4)}const L=(_,U,X,Q,st=7)=>{_._yaw=Ou(_._yaw,Math.atan2(U-_.x,X-_.z),Q*st)};function R(_,U,X,Q,st){const ut=_._seen>0||_._heard||U<3.5;let xt=_._knownX,Mt=_._knownZ;if(ut&&U>3){const rt=Math.min(1.1,U/Math.max(X,1))*(st>0?1:.45);if(xt=u.x+u.vx*rt,Mt=u.z+u.vz*rt,st>0&&U>6){const ct=st%2?1:-1,B=Math.hypot(u.x-_.x,u.z-_.z)||1;xt+=-(u.z-_.z)/B*5*ct,Mt+=(u.x-_.x)/B*5*ct}}else U<=3&&(xt=u.x,Mt=u.z);return M(_,xt,Mt,X,Q)}const P={slender(_,U,X,Q,st){return _._blink-=X,_._watched?(L(_,u.x,u.z,X,3),_._stare+=X,_._lost=0,_._stare>5.5&&U>6&&A(_,24,34,-1),0):(_._stare=Math.max(0,_._stare-X*.5),_._blink<=0&&U>17&&U<85&&st.screen==="playing"?(A(_,13+(1-st.progression.shardsCollected/10)*7,26,.2),0):R(_,U,_._spec.chaseSpeed*(U>9?1.35:1.1),X,0))},rake(_,U,X,Q,st,ut,xt){const Mt=(_.x-u.x)*u.fx+(_.z-u.z)*u.fz<U*.25;if(_._flinch>0){_._flinch-=X;const B=Math.atan2(_.x-u.x,_.z-u.z)+_._side*1.1;return M(_,_.x+Math.sin(B)*6,_.z+Math.cos(B)*6,_._spec.fleeSpeed*.9,X)}if(_._beam&&U>5.5)return _._flinch=.9+d(_)*.7,_._nerve=Math.max(0,_._nerve-1.5),e?.emit?.("creature:flinch",_),0;if(_.state==="CHASE")return R(_,U,_._spec.chaseSpeed*(U<8&&Mt?1.35:1),X,ut);if(!_._seen&&!_._heard&&U>9){const B=T(_,Q,X);if(B>=0)return B}if(_._nerve+=X*(Mt?1.3:.45),xt&&(U<5||_._nerve>5.5+d(_)*1.5))return _._nerve=0,x(_,"CHASE"),0;const rt=Math.atan2(_.x-u.x,_.z-u.z)+_._side*.55,ct=ke(U,9,13);return M(_,u.x+Math.sin(rt)*ct,u.z+Math.cos(rt)*ct,_._spec.stalkSpeed,X)},siren(_,U,X,Q,st,ut,xt){return _.state==="STALK"?(L(_,_._knownX,_._knownZ,X,2.5),_._time>2.6&&(S(_),xt?x(_,"CHASE"):x(_,"INVESTIGATE")),0):R(_,U,_._spec.chaseSpeed,X,0)},smile(_,U,X,Q,st,ut,xt){if(_.state==="CHASE")return R(_,U,_._spec.chaseSpeed*(u.speed>6?1.12:1),X,ut);if(L(_,u.x,u.z,X,9),xt&&(u.speed>6||_._nerve>13||U<3.6&&_._seen>0))return _._nerve=0,x(_,"CHASE"),0;if(u.still>.15)return _._nerve+=X*.25,u.still>7&&!u.light&&u.crouch&&U>4&&(_.aware=Math.max(0,_.aware-X*.35)),0;_._nerve+=X;const Mt=6.5-Math.min(3,_._nerve*.22);return U<Mt?0:M(_,u.x,u.z,Math.min(_._spec.chaseSpeed,u.speed*1.06+(U>Mt+5?1.2:0)),X)},eyeless(_,U,X){return Math.hypot(_._knownX-_.x,_._knownZ-_.z)<.7&&!_._heard?(_._yaw+=Math.sin(_._time*2.1+_._phase)*X*1.6,0):M(_,_._knownX,_._knownZ,_._heard||U<3?_._spec.chaseSpeed:_._spec.stalkSpeed,X)}};function T(_,U,X){if(s.has(_._print)||(_._print=s.find(_.x,_.z,U,5,34)),_._print<0)return-1;const Q=s.x(_._print),st=s.z(_._print);return Math.hypot(Q-_.x,st-_.z)<1.3&&(_._print=s.has(_._print+1)?_._print+1:-1,_._knownX=Q,_._knownZ=st,_._lost=0),M(_,Q,st,_._spec.stalkSpeed*1.1,X)}function A(_,U,X,Q){const st=Math.atan2(u.fx,u.fz);_._stare=0;for(let ut=0;ut<6;ut++){const xt=Q<0?Math.PI+(d(_)-.5)*1.8:(d(_)<.5?-1:1)*(1.15+d(_)*.9),Mt=U+d(_)*(X-U),rt=ke(u.x+Math.sin(st+xt)*Mt,-Re+5,Re-5),ct=ke(u.z+Math.cos(st+xt)*Mt,-Re+5,Re-5);if(!(Math.hypot(rt-jn,ct-Kn)<10||Math.hypot(rt-u.x,ct-u.z)<U*.7)){_.x=rt,_.z=ct,f(_),_._yaw=Math.atan2(u.x-_.x,u.z-_.z),_._knownX=u.x,_._knownZ=u.z;break}}_._blink=9+d(_)*7,_._watched=!1,e?.emit?.("creature:blink",_)}function S(_){e?.emit?.("siren:call",_);for(const U of n)U===_||U.friend||U.state==="CHASE"||U.state==="STAGGERED"||U.state==="FLEEING"||Math.hypot(U.x-_.x,U.z-_.z)>75||(U._knownX=_._knownX+(d(U)-.5)*12,U._knownZ=_._knownZ+(d(U)-.5)*12,U.aware=Math.max(U.aware,.5),x(U,"INVESTIGATE"))}function D(_){const U=d(_)*hs,X=_._knownX+_._headX*.8+Math.cos(U)*6,Q=_._knownZ+_._headZ*.8+Math.sin(U)*6,st=o.cover(X,Q,6);if(st){const ut=Math.hypot(st.x-_.x,st.z-_.z)||1;_._goalX=st.x+(st.x-_.x)/ut*(st.r+.9),_._goalZ=st.z+(st.z-_.z)/ut*(st.r+.9)}else _._goalX=X,_._goalZ=Q;_._wait=1.1+d(_)*1.4,_._time=0}function Y(_){let U=null,X=-1;for(const ut of n){if(ut.friend||ut.state!=="PATROL"&&ut.state!=="SEARCH")continue;const xt=d(ut)+(ut.type===r.lastType?-1:0)+(ut.distanceToPlayer<70?.4:0);xt>X&&(X=xt,U=ut)}if(!U)return;if(r.lastType=U.type,U.distanceToPlayer>60){const ut=Math.atan2(u.fx,u.fz)+Math.PI+(d(U)-.5)*2.6;U.x=ke(u.x+Math.sin(ut)*46,-Re+6,Re-6),U.z=ke(u.z+Math.cos(ut)*46,-Re+6,Re-6),f(U)}const Q=20-_.progression.shardsCollected,st=d(U)*hs;U._knownX=u.x+u.fx*6+Math.cos(st)*Q,U._knownZ=u.z+u.fz*6+Math.sin(st)*Q,U._homeX=ke(u.x,-Re+20,Re-20),U._homeZ=ke(u.z,-Re+20,Re-20),x(U,"INVESTIGATE")}function z(_,U,X,Q){const st=U%3,ut=jn+(st===0?1.1*_._side:st===1?-6.4:6.4),xt=Kn+(st===0?8.4:-1.2);if(_._nerve+=X,_._nerve>17+r.habits.cabin*22){_._nerve=0,_.aware=0;const rt=r.habits.cabin>.5&&U===0?o.cover(jn+7*_._side,Kn+14,8):null;return rt?(_._goalX=rt.x+_._side*(rt.r+.8),_._goalZ=rt.z+.6,x(_,"SEARCH"),_._left=0,_._wait=16):(_._homeX=jn+(d(_)-.5)*120,_._homeZ=Kn-50-d(_)*30,x(_,"PATROL"),_._wait=0),0}return Math.hypot(ut-_.x,xt-_.z)>.7?M(_,ut,xt,_._spec.stalkSpeed,X):(L(_,u.x,u.z,X,5),_._guard-=X,U===0&&_._guard<=0&&(_._guard=6+d(_)*6,e?.emit?.("cabin:knock",{x:jn+(st===1?-3.6:st===2?3.6:1.8*_._side),z:Kn+(st===0?3.1:-1.2)})),0)}function Z(_,U,X){const Q=_._spec;if(_.attackCooldown=Q.attackCooldown,u.cabin||U>Q.attackReach+.95||X.screen!=="playing")return;const st=X.player;st.health=Math.max(0,st.health-Q.damage),st.damageFlash=Math.min(1,(st.damageFlash||0)+.85),st.health<=0&&(st.killer=_.id,X.deathReason||(X.deathReason=hM[_.type]||"Você não viu o que era."));const ut=((_.x-u.x)*u.fx+(_.z-u.z)*u.fz)/Math.max(U,.01)>.45;e?.emit?.("player:damage",{amount:Q.damage,source:_.name,creatureType:_.type,x:_.x,z:_.z,inView:ut})}function et(_,U,X,Q,st){if(!X||!Q)return;const ut=ke(_,0,.05);if(ut<=0)return;o.sync(),g(ut,U,X,Q,st);const xt=!!X.progression.portalOpen,Mt=X.progression.shardsCollected/10;for(let q=a.length-1;q>=0;q--)(a[q].left-=ut)<=0&&a.splice(q,1);l.length=0,c.length=0;let rt=0,ct=1e9;for(const q of n){if(q.distanceToPlayer=Math.hypot(u.x-q.x,u.z-q.z),q.friend){c.push(q);continue}(q.state==="CHASE"||q.state==="WINDUP"||q.state==="ATTACK")&&rt++,q.state!=="FLEEING"&&q.state!=="CALM"&&(ct=Math.min(ct,q.distanceToPlayer));let v=l.length;for(;v>0&&l[v-1].distanceToPlayer>q.distanceToPlayer;)v--;l.splice(v,0,q)}r.update({dt:ut,elapsed:U,hunters:rt,nearest:ct,shards:X.progression.shardsCollected,inCabin:u.cabin,hurt:X.player.health<45,finale:xt,lightOn:u.light,still:u.still>1})&&Y(X);let It=0,Et=0,Ft=Math.max(0,(X.player.sirenRumble||0)-ut*1.65),G=0;const lt=l.length>1?l[1].distanceToPlayer+.25:1e9;for(let q=0;q<n.length;q++){const v=q<l.length?l[q]:c[q-l.length],k=v._spec,tt=v.distanceToPlayer;v._time+=ut,v.revealedTimer>0&&(v.revealedTimer=Math.max(0,v.revealedTimer-ut)),v.attackCooldown>0&&(v.attackCooldown=Math.max(0,v.attackCooldown-ut)),v._hit>0&&(v._hit=Math.max(0,v._hit-ut*4.5)),v._sense-=ut,v._sense<=0&&(v._sense+=.1,y(v,tt,Mt));const mt=v.state==="STAGGERED"||v.state==="FLEEING"||v.state==="WINDUP"||v.state==="ATTACK"||v.state==="CALM"||v.state==="GUARD",bt=v.state==="CHASE"||v.state==="STALK",Ut=xt||v.state==="CHASE"||rt<r.maxHunters&&r.phase!=="rest",yt=v.state==="CHASE"?G++:G;let Ct=0;if(v.type==="slender"&&!u.cabin&&v.state!=="FLEEING"&&v.state!=="CALM")if(v._watched&&tt<28){const it=ke(1-tt/28,0,1);It=Math.max(It,.2+it*.78),Et+=1.8+it*6.2}else tt<10&&(It=Math.max(It,.28),Et+=2);if(v.type==="siren"&&v.state!=="STAGGERED"&&v.state!=="CALM"&&(v._tremor-=ut,v._tremor<=0&&(v._tremor=v.state==="CHASE"?.92:1.38,tt<58&&(Ft=Math.max(Ft,ke(1-tt/58,0,1)*.92)))),!mt){if(v.type!=="eyeless")for(const it of a)Math.hypot(v.x-it.x,v.z-it.z)>it.r||(v._fromX=it.x,v._fromZ=it.z,v.fleeTimer=1.6+d(v),x(v,"FLEEING"));xt&&q<5&&!bt&&v.state!=="FLEEING"&&(v.aware=1,w(v,u.x,u.z),x(v,"CHASE")),r.grace>0&&!bt&&v.type!=="siren"&&tt<15&&!u.cabin&&X.screen==="playing"&&!v.friend&&(v._fromX=u.x,v._fromZ=u.z,v.fleeTimer=1.5+d(v),x(v,"FLEEING")),v.state!=="FLEEING"&&!u.cabin&&tt<=k.attackReach&&v.attackCooldown<=0&&X.screen==="playing"&&(v.type!=="slender"||!v._watched)&&(v._seen||v._heard||tt<1.5)&&(x(v,"WINDUP"),v.isWindingUp=!0,v.windupTimer=k.windupDuration*(1+(d(v)-.3)*r.habits.parry*.9))}switch(v.state){case"STAGGERED":v.staggerTimer-=ut,v.staggerTimer<=0&&(v.staggerTimer=0,v.fleeTimer<=0&&(v.fleeTimer=9),x(v,"FLEEING"));break;case"FLEEING":{v.fleeTimer-=ut;const it=v.x-v._fromX,ht=v.z-v._fromZ,Lt=Math.hypot(it,ht)||1;Ct=M(v,v.x+it/Lt*14,v.z+ht/Lt*14,k.fleeSpeed,ut),(v.fleeTimer<=0||tt>=42)&&(v.fleeTimer=0,v.hp=Math.min(v.maxHp,Math.max(v.hp,v.maxHp*.6)),v.aware=Math.min(v.aware,.6),v._homeX=v.x,v._homeZ=v.z,x(v,v.type==="rake"&&v._again?"STALK":"PATROL"),v._again=!1);break}case"WINDUP":if(v.isWindingUp=!0,L(v,u.x,u.z,ut,11),v.type==="slender"&&v._watched&&v._time>.12){v.attackCooldown=1.4,A(v,16,26,-1),x(v,"STALK");break}v.windupTimer-=ut,v.windupTimer<=0&&(x(v,"ATTACK"),v._flash=.18,Z(v,tt,X));break;case"ATTACK":if(v._flash-=ut,v._flash>0)break;v.type==="rake"&&!xt?(v._fromX=u.x,v._fromZ=u.z,v.fleeTimer=2.4+d(v)*1.4,v._again=!0,x(v,"FLEEING")):x(v,"CHASE");break;case"CALM":v._soothed-=ut,L(v,u.x,u.z,ut,2),v._soothed<=0&&(v.aware=0,v.attackCooldown=2.5,v._homeX=ke(v.x+(v.x-u.x)*3,-Re+10,Re-10),v._homeZ=ke(v.z+(v.z-u.z)*3,-Re+10,Re-10),x(v,"PATROL"),v._wait=0);break;case"GUARD":{v._guard-=ut;let it=null;if(v._guard<=0){for(const ht of l)if((ht.state==="CHASE"||ht.state==="WINDUP")&&Math.hypot(ht.x-v.x,ht.z-v.z)<9){it=ht;break}}if(it){const ht=Math.hypot(it.x-v.x,it.z-v.z);Ct=M(v,it.x,it.z,k.chaseSpeed*1.5,ut),ht<1.9+it.radius&&(it.staggerTimer=2.8,it.fleeTimer=10,it._fromX=v.x,it._fromZ=v.z,it._hit=1,it.aware=0,x(it,"STAGGERED"),v._guard=xt?5:16,e?.emit?.("creature:held",{x:it.x,z:it.z,by:v.id}))}else tt>60?A(v,20,28,-1):tt>7.5?Ct=M(v,u.x-u.fx*5+v._side*2.5,u.z-u.fz*5,tt>14?k.chaseSpeed*1.25:k.stalkSpeed,ut):L(v,u.x,u.z,ut,2);break}case"STALK":case"CHASE":{if(u.cabin&&!xt){Ct=z(v,yt,ut);break}if(v._lost+=ut,!xt&&r.phase==="rest"&&tt>9&&v.type!=="eyeless"){v.aware=0,v._homeX=ke(u.x-u.fx*55,-Re+10,Re-10),v._homeZ=ke(u.z-u.fz*55,-Re+10,Re-10),x(v,"PATROL"),v._wait=0;break}if(xt&&(v._lost=0,v._knownX=u.x,v._knownZ=u.z),v._lost>k.memory||v.aware<=.02){v._knownX+=v._headX*1.2,v._knownZ+=v._headZ*1.2,v.aware=.5,v._left=3+Math.round(Mt*3)+(r.habits.dark>.6?1:0),x(v,"SEARCH"),D(v);break}v.state==="STALK"&&Ut&&(v.type==="eyeless"||v.type==="slender"&&tt<15)&&x(v,"CHASE"),Ct=P[v.type](v,tt,ut,U,X,yt,Ut);break}case"INVESTIGATE":{if(H(v))break;Math.hypot(v._knownX-v.x,v._knownZ-v.z)>1.6&&v._time<40?Ct=M(v,v._knownX,v._knownZ,_0(k.patrolSpeed,k.stalkSpeed,.7),ut):(v._left=2+Math.round(Mt*2),x(v,"SEARCH"),D(v));break}case"SEARCH":{if(H(v))break;Math.hypot(v._goalX-v.x,v._goalZ-v.z)>.9&&v._time<12?Ct=M(v,v._goalX,v._goalZ,k.stalkSpeed*.9,ut):(v._yaw+=Math.sin(v._time*1.7+v._phase)*ut*1.9,v._wait-=ut,v._wait<=0&&(v._left-- >0?D(v):(v._homeX=_0(v._homeX,v._knownX,.5),v._homeZ=_0(v._homeZ,v._knownZ,.5),x(v,"PATROL"))));break}case"PATROL":default:{if(H(v))break;if(v.type==="rake"&&r.phase!=="rest"&&tt<60){const it=T(v,U,ut);if(it>=0){Ct=it;break}}v._wait>0?v._wait-=ut:Math.hypot(v._goalX-v.x,v._goalZ-v.z)<1.8||v._time>45?(v._time=0,m(v)):Ct=M(v,v._goalX,v._goalZ,k.patrolSpeed,ut)}}v.y=h(v.x,v.z),v.mesh.position.set(v.x,v.y,v.z),v.mesh.rotation.y=v._yaw;const nt=tt<k.maxVisibleDist||v.revealedTimer>0;if(v.mesh.visible=nt,!!nt)if(v._model.setShadow(tt<14&&tt<=lt),v._model.setReveal(v.revealedTimer>0?Math.min(1,v.revealedTimer):0),v._model.setWindup(v.isWindingUp?.55+Math.sin(U*24)*.35:0),v._model.setHitFlash(v._hit),tt>70){if(v._anim+=ut,v._anim<.08)continue;v._model.animate(U+v._phase,v.state,Ct,v._anim),v._anim=0}else{const it=v.type==="slender"&&v._watched&&bt?v._phase:U+v._phase;v._model.animate(it,v.state==="GUARD"?"PATROL":v.state,Ct,ut)}}const C=X.player,E=ct<9?(1-ct/9)*.24:0;C.staticIntensity+=(Math.max(It,E)-(C.staticIntensity||0))*Math.min(1,ut*4),Et>0&&X.screen==="playing"&&(C.sanity=Math.max(0,C.sanity-Et*ut)),C.sirenRumble=ke(Ft,0,1);const b=rt>0?44:ct<18?(1-ct/18)*32:0,O=ke(62+b+(1-C.health/C.maxHealth)*36+(1-C.sanity/C.maxSanity)*26,60,165);C.heartbeatRate+=(O-C.heartbeatRate)*Math.min(1,ut*2.5),X.mood.dread=r.dread,X.mood.hunt=r.hunt}function H(_,U){return u.cabin?!1:_.aware>=1?(_._nerve=0,x(_,"STALK"),e?.emit?.("creature:spotted",_),!0):_.aware>.4&&_.state==="PATROL"&&(_._seen>0||_._heard)?(x(_,"INVESTIGATE"),!0):!1}function gt(_,U,X=Tt.PLAYER.MELEE_RANGE,Q=!0){const st=Math.hypot(U.x,U.z)||1,ut=U.x/st,xt=U.z/st;let Mt=null,rt=1e9;for(const G of n){if(G.friend)continue;const lt=G.x-_.x,C=G.z-_.z,E=Math.hypot(lt,C);E>X+G.radius*.45||E>=rt||E>1.8&&(lt*ut+C*xt)/E<=.35||(Mt=G,rt=E)}if(!Mt)return{hit:!1};const ct=!!Mt.isWindingUp;ct&&(r.habits.parry=ke(r.habits.parry+.22,0,1)),Mt.hp=Math.max(10,Mt.hp-(Q?ct?45:30:12));const B=Mt.hp<=10,It=rt>.001?(Mt.x-_.x)/rt:ut,Et=rt>.001?(Mt.z-_.z)/rt:xt,Ft=Q?ct?5.2:3.8:1.8;return Mt.x+=It*Ft,Mt.z+=Et*Ft,f(Mt),Mt.y=h(Mt.x,Mt.z),Mt.mesh.position.set(Mt.x,Mt.y,Mt.z),Mt.staggerTimer=Q?ct?2.5:1.2:.8,Mt.fleeTimer=B?26:Q?9:3.5,Mt.attackCooldown=Q?1.85:1.2,Mt.windupTimer=0,x(Mt,"STAGGERED"),Mt._fromX=_.x,Mt._fromZ=_.z,Mt._again=!1,Mt._hit=1,Mt.distanceToPlayer=Math.hypot(Mt.x-_.x,Mt.z-_.z),Mt._model.setWindup(0),Mt._model.setHitFlash(1),Mt._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:Mt.id,creatureType:Mt.type,creatureName:Mt.name,parried:ct,beaten:B,repelled:!0,point:{x:Mt.x,y:Mt.y+Mt.height*.55,z:Mt.z},newState:Mt.state}}function V(_,U=26){for(const X of n){const Q=Math.hypot(X.x-_.x,X.z-_.z);if(X.friend||Q>U*X._spec.hearing||X.state==="STAGGERED"||X.state==="FLEEING"||X.state==="CALM")continue;const st=X.type==="eyeless"?Q*.06:Q*.2;w(X,_.x+(d(X)-.5)*st,_.z+(d(X)-.5)*st),X.aware=Math.min(1,X.aware+.22),X.state==="PATROL"&&x(X,"INVESTIGATE")}}function ot(_,U=34){let X=0;for(const Q of n){const st=Math.hypot(Q.x-_.x,Q.z-_.z);Q.friend||st>U*Math.max(1,Q._spec.hearing)||Q.type==="slender"||Q.state==="STAGGERED"||Q.state==="FLEEING"||Q.state==="CALM"||Q.state==="WINDUP"||Q._seen>.3&&Q.distanceToPlayer<9||(Q._knownX=_.x,Q._knownZ=_.z,Q._headX=Q._headZ=0,Q._lost=0,Q._print=-1,Q.aware=.3,Q.state="",x(Q,"INVESTIGATE"),X++)}return X}function at(_,U,X){a.push({x:_.x,z:_.z,r:U,left:X})}function I(_,U,X,Q){for(const st of n){if(st.friend||st.state==="STAGGERED"||Math.hypot(st.x-_.x,st.z-_.z)>U)continue;const ut=pM[st.id];Q&&!ut||(x(st,"CALM"),st._soothed=2.5,ut&&(st._remember+=X,st._remember>5&&(st.friend=!0,st.aware=0,st._guard=0,x(st,"GUARD"),e?.emit?.("creature:remember",{id:st.id,who:ut}))))}}function $(_,U=65){for(const X of n)Math.hypot(X.x-_.x,X.z-_.z)>U||(X.revealedTimer=3.5,X.mesh.visible=!0,X._model.setReveal(1))}function vt(){s.clear(),a.length=0,r.turn("rest"),r.grace=18,r.dread=r.hunt=0;for(const _ of n){if(_.friend){_.x=js+_._side*7,_.z=Ks+6,f(_);continue}const U=ku(ts[_._index].x,ts[_._index].z);_.x=U.x,_.z=U.z,f(_),_._homeX=_.x,_._homeZ=_.z,_.aware=_.staggerTimer=_.fleeTimer=0,_.attackCooldown=2,_.hp=_.maxHp,x(_,"PATROL")}}return p(),{creatures:n,director:r,solid:o,update:et,handleMeleeHit:gt,alertNoise:V,decoy:ot,ward:at,soothe:I,revealPulse:$,scatter:vt,reset:p}}const $l=Cs({root:[0,0,0,null]}),Ro=(i,t,e,n,o=.02)=>({...on.cone(i,t,e,n,0,o),bone:"root"}),oa=(i,t,e=.02,n=0)=>({...on.ellipsoid(i,t,0,e,!1,n),bone:"root"}),of=(i,t,e)=>{const n=ne(i*70,t*70,e*70)*.5+ne(i*22,t*22,e*22)*.5,o=jt(.1,0,Math.abs(ne(i*48+4,t*48,e*48))),s=qe([.074,.046,.03],[.036,.023,.017],jt(-.3,.4,n));return[...qe(s,[.014,.009,.007],o*.7),0,ue(.5,.78,jt(-.3,.3,n)),.3]},gM=(i,t,e)=>{const n=1+ne(i*26,t*26,e*26)*.35;return[.034*n,.041*n,.036*n,0,1,1]};function sf(i,t,e,n){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),s=o.length();o.normalize();const r=[],a=22;for(let u=0;u<=a;u++){const f=u/a,d=Math.sin(f*38+Math.sin(f*13+n)*2.2)*.0024*(1-f*.5),m=(u===0?.031:.0385)+f*.017+(f<.12?.002:d);r.push([t[0]+o.x*s*f,t[1]+o.y*s*f,t[2]+o.z*s*f,m])}const l=we(r,{sides:26,cap:!0}),c=l.attributes.position,h=l.attributes.normal;for(let u=0;u<c.count;u++){const f=ne(c.getX(u)*30+n,c.getY(u)*30,c.getZ(u)*30)*.0035;c.setXYZ(u,c.getX(u)+h.getX(u)*f,c.getY(u)+h.getY(u)*f,c.getZ(u)+h.getZ(u)*f)}l.computeVertexNormals(),i.part(l,"root",gM),i.part(we([0,1,2,3,4].map(u=>[t[0]-o.x*.03+o.x*u*.01,t[1]-o.y*.03+o.y*u*.01,t[2]-o.z*.03+o.z*u*.01,.0275+u%2*.0014]),{sides:22}),"root",[.026,.021,.019,0,.95,.8])}function rf(i,t,e,n,o=7){const s=[];for(let r=0;r<o;r++){const a=i(ue(t,e,r/o)),l=i(ue(t,e,(r+1)/o)),c=r===2||r===4?1.1:1;s.push(Ro(a,l,n*(1-r*.022)*c,n*(1-(r+1)*.022),.004))}return s}function xM(){const i=ao($l),t=(r,a,l)=>{const c=jt(.25,.6,ne(r*60,a*60,l*40));return[ue(.03,.12,c*.7),ue(.032,.115,c*.7),ue(.036,.11,c*.7),0,ue(.42,.3,c),.12]},e=[[0,.118],[.0175,.118],[.0195,.114],[.0195,.088],[.0215,.086],[.0225,.08],[.0225,-.07],[.024,-.078],[.025,-.092],[.033,-.118],[.0345,-.128],[.0345,-.15],[.0365,-.153],[.0365,-.176],[.0335,-.178],[.0325,-.164],[0,-.16]].map(([r,a])=>new Ot(r,a)),n=new Bi(e,34);n.rotateX(Math.PI/2),i.part(n,"root",(r,a,l)=>l<-.155&&Math.hypot(r,a)<.0338?[1,.86,.62,3.2,.2,0]:t(r,a,l));for(let r=0;r<9;r++)i.part(ce(new mn(.0226,.0013,5,30),0,0,.074-r*.0055),"root",t);for(let r=0;r<10;r++){const a=r/10*Math.PI*2;i.part(ce(new Ye(.0055,.003,.018),Math.cos(a)*.0352,Math.sin(a)*.0352,-.139,0,0,a+Math.PI/2),"root",t)}i.part(ce(new ar(.0058,.008,4,10),0,.0235,-.052,Math.PI/2,0,0),"root",[.16,.022,.014,.15,.5,0]);const o=.0325,s=[oa([-.0345,-.004,.012],[.015,.029,.044],.02),oa([-.027,.018,.03],[.016,.017,.026],.02),Ro([-.034,-.006,.04],[-.044,-.024,.09],.0235,.022,.03),Ro([-.028,.022,.03],[-.012,.0335,-.004],.0125,.0112,.012),Ro([-.012,.0335,-.004],[.001,.033,-.034],.0112,.0095,.006)];return[[-.026,.01],[-.004,.0106],[.018,.0102],[.039,.009]].forEach(([r,a],l)=>{s.push(...rf(c=>[Math.cos(c)*o,Math.sin(c)*o,r-Math.sin((c-Math.PI)*.6)*.004],Math.PI*1.02,Math.PI*(2.18-l*.03),a))}),i.flesh(s,[-.075,-.06,-.055],[.055,.055,.1],.0036,of,{soft:.02,detail:(r,a,l)=>ne(r*90,a*90,l*90)*7e-4}),sf(i,[-.044,-.026,.094],[-.115,-.15,.42],2),i.build()}const af=new ee().compose(new W(-.004,.015,-.008),new Wn().setFromEuler(new an(-.34,.12,.08)),new W(1,1,1));function vM(){const i=ao($l),t=.028,e=[oa([.029,-.01,.008],[.0145,.044,.029],.02),oa([.018,.01,.027],[.017,.027,.016],.02),Ro([.027,-.018,.024],[.033,-.052,.076],.024,.022,.03),Ro([.012,.024,.03],[-.014,.037,.022],.0125,.0112,.012),Ro([-.014,.037,.022],[-.029,.04,-.004],.0112,.0094,.006)];[[.019,.0104],[-.003,.0109],[-.025,.0104],[-.046,.0092]].forEach(([o,s],r)=>{e.push(...rf(a=>[Math.cos(a)*t,o-Math.sin(a*.5)*.004,-Math.sin(a)*t*1.08],-.08,Math.PI*(1.2-r*.02),s))}),i.flesh(e,[-.055,-.085,-.055],[.07,.065,.095],.0036,of,{soft:.02,detail:(o,s,r)=>ne(o*90,s*90,r*90)*7e-4});const n=new W(.115,-.2,.4).applyMatrix4(af.clone().invert());return sf(i,[.0335,-.055,.08],n.toArray(),5),i.build()}const Bu=.43;function qu(i){const t=.0165+i*.0035-Math.max(0,i-.8)**1.6*.42,e=-.0185-Math.sin(Math.min(1,i*1.12)*Math.PI*.62)*.0135,n=Math.max(0,(i-.86)/.14);return[t,ue(e,t-4e-4,n**2.4)]}function Hu(i=1){const t=ao($l),e=i<1?14:64,n=14;for(const r of[1,-1]){const a=[],l=[];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){const f=u/n,d=i<1?1-(.32+.32*Math.abs(ne(f*7,3.1,1))+u%3*.1):1,m=h/e*i*d,[x,p]=qu(m),g=f>.98?Math.max(0,ne(m*70,1,7))*.0016:0,y=ue(x,p,f)+g,w=.0021*(f<.68?1:1-(f-.68)/.32)*(1-m*.35),M=f>.12&&f<.34&&m<.62?7e-4:0;if(a.push(y,.068+m*Bu,r*(w-M)),h<e&&u<n){const L=h*(n+1)+u;r>0?l.push(L,L+n+1,L+1,L+1,L+n+1,L+n+2):l.push(L,L+1,L+n+1,L+1,L+n+2,L+n+1)}}const c=new Ee;c.setAttribute("position",new de(a,3)),c.setIndex(l),c.computeVertexNormals(),t.part(c,"root",(h,u,f)=>{const d=(u-.068)/Bu,[m,x]=qu(d),p=(h-m)/(x-m||1),g=ne(h*46,u*26,r*3)*.6+ne(h*130,u*90,r*5)*.4,y=jt(.66,.74,p),w=jt(-.1,.42,g+(1-y)*.24-y*.42),M=jt(.25,.42,ne(h*30+9,u*13,2))*jt(.45,.85,d)*.85;let L=qe([.105,.112,.12],[.27,.28,.29],y);return L=qe(L,[.115,.044,.018],w*.92),L=qe(L,[.06,.006,.005],M),[...L,0,ue(ue(.34,.22,y),.85,w*(1-M)),.45]})}const o=(r,a,l)=>{const c=ne(r*120,a*14,l*120);return[...qe([.105,.052,.026],[.048,.025,.014],jt(-.4,.4,c)),0,.62,.25]},s=we([[0,.068,0,.015],[5e-4,.04,0,.0158],[0,.005,0,.017],[-.001,-.035,0,.016],[-.002,-.066,0,.0172],[-.006,-.09,0,.0205],[-.008,-.101,0,.015]],{sides:18,cap:!0,smooth:3});s.scale(1,1,.78),t.part(s,"root",o);for(const r of[.044,-.012,-.07])t.part(ce(new fe(.0042,.0042,.029,10),0,r,0,Math.PI/2,0,0),"root",[.26,.19,.1,0,.35,0]);for(let r=0;r<6;r++)t.part(ce(new mn(.017,.0024,6,20).scale(1,.8,1),0,.036-r*.0046,0,Math.PI/2+.12,0,0),"root",[.05,.032,.021,0,.8,.4]);return t.part(ce(new Ye(.05,.0075,.02),-.001,.069,0),"root",[.12,.07,.045,0,.55,.6]),t.build()}function _M(){const i=new va(.13,.36,40,6,-.95,1.85),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.13)/.23,s=(Math.atan2(t.getY(n),t.getX(n))+.95)/1.85,r=Math.pow(o,2.2)*jt(1,.86,o)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,s))),1.4);e.fill(r,n*3,n*3+3)}return i.setAttribute("color",new ie(e,3)),i}function MM(){const i=new va(.03,.095,56,8),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.03)/.065;e.fill(Math.pow(o,5)*jt(1,.86,o)*1.6,n*3,n*3+3)}return i.setAttribute("color",new ie(e,3)),i}function yM(i){const t=new Qn;t.name="ViewmodelRoot",i.add(t);const e=vl("cloth",{triplanar:7}),n=vl("rust",{triplanar:5,metalness:.45,wear:!0}),o=e.userData.u.uGlow,s=n.userData.u,r=[e.userData.u,s],a=(st,ut,xt)=>{const Mt=new Ie(st,ut);return Mt.receiveShadow=!0,Mt.frustumCulled=!1,xt.add(Mt),Mt},l=new Qn;t.add(l);const c=new Qn;l.add(c),a(xM(),e,c);const h=new t2(16771535,0,46,.74,1,.85);h.position.set(-.14,-.09,-.3),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.35,h.shadow.camera.far=46,h.shadow.bias=-.0012,h.shadow.normalBias=.03,h.shadow.autoUpdate=!1,i.add(h);const u=new Ne;u.position.set(0,-.03,-15),i.add(u),h.target=u;const f=new Po({color:14261059,vertexColors:!0,transparent:!0,opacity:0,blending:Ui,depthWrite:!1,side:$e}),d=new Ie(MM(),f);d.position.set(0,.01,-.2),d.visible=!1,c.add(d);const m=new Qn;t.add(m);const x=new Qn;m.add(x);const p=new Qn;af.decompose(p.position,p.quaternion,p.scale),x.add(p),a(vM(),e,p);const g=a(Hu(1),n,p),y=a(Hu(.3),n,p);y.visible=!1;const w=new Po({color:14411506,vertexColors:!0,transparent:!0,opacity:0,blending:Ui,depthWrite:!1,side:$e}),M=new Ie(_M(),w);M.position.set(.02,-.02,-.42),M.rotation.set(.18,.05,.72),M.visible=!1,t.add(M);let L=0,R=0,P=0,T=0,A=0,S=0,D=0,Y=0,z=0,Z=0,et=!1,H=0,gt=.42,V=!0,ot=!1,at=!1;const I=new W(-.27,-.22,-.36),$=new W(.29,-.24,-.37);function vt(st){et=!0,H=0,V=!!st,gt=V?.42:.3,w.color.setHex(V?16770238:12110040)}function _(){Z=1}function U(st,ut,xt,Mt){const rt=Math.min(Math.max(st||.016,.001),.1),ct=xt.screen!=="title";if(t.visible=ct,!ct){h.intensity=0,h.shadow.autoUpdate=!1,d.visible=!1,M.visible=!1;return}const B=xt.inventory,It=xt.player,Et=Mt?Mt.moveSpeed:0,Ft=Mt?Mt.yawDelta:0,G=Mt?Mt.pitchDelta:0;B.hasFlashlight&&!ot&&(Y=0),B.hasWeapon&&!at&&(z=0),ot=!!B.hasFlashlight,at=!!B.hasWeapon,Y+=((B.hasFlashlight?1:0)-Y)*Math.min(1,rt*9),z+=((B.hasWeapon?1:0)-z)*Math.min(1,rt*9);const lt=ze.clamp(Ft*.42,-.055,.055),C=ze.clamp(G*.36,-.045,.045);L+=(lt-L)*Math.min(1,rt*12),R+=(C-R)*Math.min(1,rt*12),A+=((It.isCrouching?1:0)-A)*Math.min(1,rt*10),S+=((It.isSprinting&&Et>1?1:0)-S)*Math.min(1,rt*9);const E=ze.clamp(Et/5.5,0,1.5),b=It.isGrounded?E:E*.15;T+=(b-T)*Math.min(1,rt*10);const O=It.isSprinting?12.2:It.isCrouching?5.6:8.1;P+=rt*O*(.35+E*.85);const q=Math.sin(ut*1.15)*.0022,v=Math.cos(ut*1.65)*.0032,k=Math.sin(P)*.011*T,tt=Math.abs(Math.cos(P))*.012*T,mt=!!(B.hasFlashlight&&B.flashlightOn&&B.battery>0),bt=mt?18:14;D+=((mt?1:0)-D)*Math.min(1,rt*bt);let Ut=1;if(mt){if(B.battery<20){const zt=1-B.battery/20;Math.sin(ut*37.3)*Math.sin(ut*17.1)+Math.sin(ut*63.7)*.45>.72-zt*.42?Ut*=.25+.35*(1-zt):Ut*=.86+.14*Math.sin(ut*29)}if(It.staticIntensity>.35){const zt=(It.staticIntensity-.35)/.65;Math.sin(ut*51.7)*Math.cos(ut*23.9)>.55-zt*.38&&(Ut*=Math.max(.1,.55-zt*.45))}}const yt=Math.max(0,D*Ut),Ct=yt>.006;h.shadow.autoUpdate=Ct,h.intensity=Ct?yt*33*(xt?.mood?.iris??1):0,o.value=yt;for(const zt of r)zt.uFill.value.setRGB(.045+.3*yt,.04+.24*yt,.04+.17*yt);if(Z>0){Z=Math.max(0,Z-rt*1.9),d.visible=Z>.01,f.opacity=Z*.12;const zt=1+(1-Z)*2.4;d.scale.set(zt,zt,1)}else d.visible=!1,f.opacity=0;l.visible=B.hasFlashlight||Y>.02,l.position.set(I.x+L*.85-k*.85+q+A*.03,I.y+R*.8-tt*.9+v-A*.035-(1-Y)*.28+Z*.04,I.z+S*.03-Z*.035),c.rotation.set(.04-S*.28+Math.sin(P)*.02*T+Z*.12,-.06+S*.22-L*1.4,.03+S*.16);const nt=B.hasWeapon||z>.02,it=B.weaponDurability;g.visible=nt&&it>0,y.visible=!!(B.hasWeapon&&it<=0),s.uWear.value=Math.max(0,Math.min(4,(B.maxDurability||5)-it)),s.uWind2.value=it===1?.1+.1*Math.sin(ut*9.5):0,p.rotation.z=.08+(it===1?Math.sin(ut*26)*.01:0);let ht=0,Lt=0,Wt=0,Vt=0,F=0,Rt=0,_t=0;if(et){H+=rt;const zt=Math.min(1,H/gt);if(V)if(zt<.2){const kt=zt/.2,Gt=kt*kt;ht=.08*Gt,Lt=.16*Gt,Wt=.06*Gt,Vt=-.35*Gt,F=-.45*Gt,Rt=-.68*Gt}else if(zt<.48){const kt=(zt-.2)/.28,Gt=1-Math.pow(1-kt,3);ht=ze.lerp(.08,-.36,Gt),Lt=ze.lerp(.16,-.1,Gt),Wt=ze.lerp(.06,-.16,Math.sin(kt*Math.PI)),Vt=ze.lerp(-.35,.98,Gt),F=ze.lerp(-.45,.65,Gt),Rt=ze.lerp(-.68,1.38,Gt),_t=Math.sin(kt*Math.PI)*.44,M.rotation.z=.9-kt*1.45,M.scale.set(1+kt*.15,.72,1)}else{const kt=(zt-.48)/.52,Gt=1-Math.pow(1-kt,2);ht=ze.lerp(-.36,0,Gt),Lt=ze.lerp(-.1,0,Gt),Vt=ze.lerp(.98,0,Gt),F=ze.lerp(.65,0,Gt),Rt=ze.lerp(1.38,0,Gt)}else{const kt=zt<.35?zt/.35:1-(zt-.35)/.65,Gt=Math.sin(kt*Math.PI*.5);ht=-.11*Gt,Lt=.08*Gt,Wt=-.19*Gt,Vt=.48*Gt,F=.25*Gt,Rt=.2*Gt,zt>.15&&zt<.55&&(_t=Math.sin((zt-.15)/.4*Math.PI)*.16,M.rotation.z=.25,M.scale.set(.55,.42,1))}zt>=1&&(et=!1)}w.opacity=_t,M.visible=_t>.005;const Pt=B.hasWeapon?z:et?1:.25;m.visible=B.hasWeapon||et||z>.02,m.position.set($.x+L+k+q-A*.025+ht,$.y+R-tt+v-A*.04-(1-Pt)*.24+Lt,$.z+S*.055+Wt),x.rotation.set(.08-S*.38-Math.cos(P)*.022*T+Vt,.14-S*.22-L*1.6+F,-.16-S*.28+Rt)}function X(){et=!1,H=0,D=0,Z=0,L=0,R=0,P=0,T=0,A=0,S=0,ot=!1,at=!1,Y=0,z=0,h.intensity=0,M.visible=!1,w.opacity=0,d.visible=!1,f.opacity=0,s.uWear.value=0,s.uWind2.value=0}function Q(){i.remove(t),i.remove(h),i.remove(u),t.traverse(st=>st.geometry?.dispose());for(const st of[e,n,f,w])st.dispose()}return{root:t,flashlightSpot:h,flashlightTarget:u,setShadows(st){h.castShadow=st},update:U,triggerSwing:vt,triggerPulse:_,reset:X,dispose:Q}}const es=1.38,Gu=.0022,Wu=.0038,Xu=1.95,Yu=1.4,wM=.42,SM=.45,bM=3,Zu=.12,AM=Object.keys(oo);function EM(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function $u(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?ze.clamp(i,-1,1):0}function TM(i,t,e,n){t&&i&&!i.parent&&t.add(i),i.rotation.order="YXZ";const o=yM(i),s=new Set,r={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let a=!1,l=!1,c=!1,h=!1,u=null;const f={yaw:0,left:0};let d=0,m=!1,x=0,p=0,g=!1,y=-1,w=0,M=0,L=0,R=0,P=!1,T=0,A=0,S=0,D=Tt.PLAYER.EYE_HEIGHT,Y=!1,z=0,Z=0,et=0,H=null,gt=null,V="title";const ot=new W,at=new W,I={x:0,y:0,z:0},$={moveSpeed:0,yawDelta:0,pitchDelta:0};function vt(nt,it){n&&typeof n.emit=="function"&&n.emit(nt,it)}function _(){if(!(!e||typeof e.requestPointerLock!="function"))try{const nt=e.requestPointerLock();nt&&typeof nt.catch=="function"&&nt.catch(()=>{})}catch{}}function U(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function X(){a=!1,l=!1,c=!1,h=!1,d=0,x=0,p=0}function Q(nt){nt&&nt.progression&&nt.progression.activeLore&&(nt.progression.activeLore=null,vt("lore:close"))}function st(){m=!!(e&&document.pointerLockElement===e),m&&(g=!1,y=-1)}function ut(){m=!1}function xt(nt){const it=nt.code;if(it==="Escape"&&!nt.repeat&&H){if(H.progression.activeLore){Q(H),nt.preventDefault();return}if(H.screen==="playing"){U(),vt("game:pause"),nt.preventDefault();return}}if(EM(nt.target))return;const ht=!H||H.screen==="playing",Lt=!!(H&&H.progression.activeLore);if(ht&&(it==="Space"||it==="ArrowUp"||it==="ArrowDown"||it==="ArrowLeft"||it==="ArrowRight")&&nt.preventDefault(),s.add(it),!(nt.repeat||!H)){if(Lt){(it==="KeyE"||it==="Enter")&&(Q(H),nt.preventDefault());return}H.screen==="playing"&&(it==="KeyE"?a=!0:it==="KeyF"?l=!0:it==="KeyQ"?h=!0:/^(Digit|Numpad)[1-5]$/.test(it)?u=AM[Number(it.slice(-1))-1]:it==="Space"?d=Zu:(it==="KeyJ"||it==="Enter"&&(nt.target===document.body||nt.target===e))&&(c=!0))}}function Mt(nt){s.delete(nt.code)}function rt(nt){if(!(!H||H.screen!=="playing"||H.progression.activeLore)&&!(e&&nt.target!==e)){if(m){nt.button===0&&(c=!0);return}(nt.button===0||nt.button===2)&&(g=!0,y=nt.button,w=nt.clientX,M=nt.clientY,L=nt.clientX,R=nt.clientY,P=!1)}}function ct(nt){if(!(!H||H.screen!=="playing"||H.progression.activeLore)){if(m){x-=(nt.movementX||0)*Gu,p-=(nt.movementY||0)*Gu;return}if(g){const it=nt.clientX-w,ht=nt.clientY-M;w=nt.clientX,M=nt.clientY,Math.hypot(nt.clientX-L,nt.clientY-R)>6&&(P=!0),x-=it*Wu,p-=ht*Wu}}}function B(nt){if(!g)return;const it=nt.button===0&&y===0&&!P;g=!1,y=-1,it&&H&&H.screen==="playing"&&!H.progression.activeLore&&e&&nt.target===e&&(c=!0,_())}function It(nt){H&&H.screen==="playing"&&nt.preventDefault()}function Et(){s.clear(),g=!1,y=-1}function Ft(){document.hidden&&(s.clear(),g=!1,y=-1)}document.addEventListener("pointerlockchange",st),document.addEventListener("pointerlockerror",ut),window.addEventListener("keydown",xt),window.addEventListener("keyup",Mt),window.addEventListener("mousemove",ct),window.addEventListener("mouseup",B),window.addEventListener("blur",Et),document.addEventListener("visibilitychange",Ft),e&&(e.addEventListener("mousedown",rt),e.addEventListener("contextmenu",It));function G(nt,it,ht){const Lt=Tt.WORLD_HALF-2;I.x=ze.clamp(nt,-Lt,Lt),I.z=ze.clamp(it,-Lt,Lt),ht&&(ht.push(I,Tt.PLAYER.RADIUS),ht.push(I,Tt.PLAYER.RADIUS),I.x=ze.clamp(I.x,-Lt,Lt),I.z=ze.clamp(I.z,-Lt,Lt))}function lt(nt,it){const ht=it&&it.interactables;if(!Array.isArray(ht)||ht.length===0)return null;const Lt=nt.player,Wt=Tt.PLAYER.INTERACT_RANGE,Vt=Wt*Wt,F=ot.x,Rt=ot.y,_t=ot.z;let Pt=null,zt=-1/0;for(let kt=0;kt<ht.length;kt++){const Gt=ht[kt];if(!Gt||Gt.collected)continue;const Ce=Gt.x-Lt.x,Pe=Gt.y-(Lt.y-.35),re=Gt.z-Lt.z,Ze=Ce*Ce+Pe*Pe+re*re;if(Ze>Vt)continue;const Ke=Math.sqrt(Ze),Mi=Ke>1e-4?1/Ke:0,Yn=(Ce*F+Pe*Rt+re*_t)*Mi;if(Ke>2.1&&Yn<.22||Ke<=2.1&&Yn<-.25)continue;const _n=Yn*1.45-Ke*.42;_n>zt&&(zt=_n,Pt=Gt)}return Pt}function C(nt,it){const ht=Math.cos(it);ot.set(-Math.sin(nt)*ht,Math.sin(it),-Math.cos(nt)*ht)}function E(nt,it){const ht=nt.player,Lt=nt.inventory,Wt=nt.combat;Wt.swingCooldown=Tt.PLAYER.MELEE_COOLDOWN,Wt.isSwinging=!0,Wt.swingProgress=0;const Vt=!!(Lt.hasWeapon&&Lt.weaponDurability>0);if(o.triggerSwing(Vt),vt("weapon:swing",{hasWeapon:Vt}),ht.noiseLevel=Math.max(ht.noiseLevel,Vt?.78:.48),it&&typeof it.alertNoise=="function"&&(I.x=ht.x,I.y=ht.y,I.z=ht.z,it.alertNoise(I,Vt?14:9)),!it||typeof it.handleMeleeHit!="function")return;at.set(ht.x,ht.y,ht.z),C(T,A);const F=it.handleMeleeHit(at,ot,Tt.PLAYER.MELEE_RANGE,Vt);F&&F.hit&&(nt.stats.hitsLanded+=1,F.repelled!==!1&&(nt.stats.monstersRepelled+=1),Vt&&!F.parried&&(Lt.weaponDurability=Math.max(0,Lt.weaponDurability-1)),et=Math.min(.08,et+(F.parried?.048:.026)),vt("weapon:hit",{result:F,hasWeapon:Vt,durability:Lt.weaponDurability}),Vt&&!F.parried&&Lt.weaponDurability===0&&vt("weapon:broken",{weaponName:Lt.weaponName}))}function b(nt,it,ht){const Lt=nt.player,Wt=nt.combat;Wt.pulseCooldown=Tt.PULSE_COOLDOWN,Wt.pulseActiveTimer=3.5,Lt.sanity=Math.max(5,Lt.sanity-Tt.PULSE_SANITY_COST);const Vt=nt.progression;++Vt.pulsesUsed%Tt.PULSES_PER_MEMORY===0&&Vt.memory>1&&(Vt.memory--,vt("memory:lost",{left:Vt.memory,cause:"pulse"})),I.x=Lt.x,I.y=Lt.y-.25,I.z=Lt.z,ht&&typeof ht.revealPulse=="function"&&ht.revealPulse(I,65);let F=null;if(it&&typeof it.getNearestUncollectedShard=="function"){const Rt=it.getNearestUncollectedShard(Lt.x,Lt.z);if(Rt){const _t=typeof it.getHeightAt=="function"?it.getHeightAt(Rt.x,Rt.z)+1.4:1.4;F={x:Rt.x,y:_t,z:Rt.z,name:Rt.name,isPortal:!!Rt.isPortal}}}o.triggerPulse(),vt("void:pulse",{origin:{x:Lt.x,y:Lt.y-.25,z:Lt.z},targetPos:F})}function O(nt,it){if(nt.progression.activeLore){Q(nt);return}if(!it||typeof it.consumeInteractable!="function")return;const ht=lt(nt,it);if(!ht)return;let Lt=!1;const Wt=()=>{Lt=!0},Vt=n&&typeof n.on=="function"&&typeof n.off=="function";Vt&&n.on("item:pickup",Wt);let F;try{F=it.consumeInteractable(ht.id,nt)}finally{Vt&&n.off("item:pickup",Wt)}F?.full&&vt("item:use",{item:F.kind,ok:!1,full:!0}),F&&F.ok&&(ht.type==="lore"?!nt.progression.activeLore&&ht.loreTitle&&(nt.progression.activeLore={title:ht.loreTitle,body:ht.loreBody||"",poster:ht.poster,aside:ht.aside},vt("lore:open",nt.progression.activeLore)):Lt||vt("item:pickup",{id:ht.id,type:ht.type,kind:F.kind||ht.type,message:F.message,tone:F.tone||"neutral"}))}function q(nt,it){if(!it||typeof it.getNearestUncollectedShard!="function"){nt.combat.nearestShardBearing=0;return}const ht=it.getNearestUncollectedShard(nt.player.x,nt.player.z);if(!ht){nt.combat.nearestShardBearing=0;return}const Lt=ht.x-nt.player.x,Wt=ht.z-nt.player.z,Vt=-Math.sin(T),F=-Math.cos(T),Rt=Math.cos(T),_t=-Math.sin(T),Pt=Lt*Vt+Wt*F,zt=Lt*Rt+Wt*_t;nt.combat.nearestShardBearing=Math.atan2(zt,Pt)}function v(nt){i.position.set(nt.x,nt.y,nt.z),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=ze.clamp(A+et,-es,es)}function k(nt,it,ht,Lt,Wt){H=ht,Lt&&(gt=Lt);const Vt=Math.min(Math.max(nt||.016,.001),.1),F=ht.player,Rt=ht.inventory,_t=ht.combat;if(V==="playing"&&ht.screen!=="playing"&&(U(),g=!1,y=-1,X()),V=ht.screen,ht.screen==="title"){$.moveSpeed=0,$.yawDelta=0,$.pitchDelta=0,o.update(Vt,it,ht,$);return}if(ht.screen!=="playing"){X(),$.moveSpeed=0,$.yawDelta=0,$.pitchDelta=0,o.update(Vt,it,ht,$);return}if(et=Math.max(0,et-Vt*.24),F.damageFlash=Math.max(0,F.damageFlash-Vt*1.85),F.staticIntensity=Math.max(0,F.staticIntensity-Vt*.35),_t.swingCooldown>0&&(_t.swingCooldown=Math.max(0,_t.swingCooldown-Vt)),_t.isSwinging&&(_t.swingProgress+=Vt/Tt.PLAYER.MELEE_COOLDOWN,_t.swingProgress>=1&&(_t.swingProgress=0,_t.isSwinging=!1)),_t.pulseCooldown>0&&(_t.pulseCooldown=Math.max(0,_t.pulseCooldown-Vt)),_t.pulseActiveTimer>0&&(_t.pulseActiveTimer=Math.max(0,_t.pulseActiveTimer-Vt)),Rt.hasFlashlight&&Rt.flashlightOn&&(Rt.battery=Math.max(0,Rt.battery-wM*Vt),Rt.battery<=0&&(Rt.battery=0,Rt.flashlightOn=!1,vt("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),ht.progression.activeLore){r.interact&&(r.interact=!1,Q(ht)),ht.progression.activePrompt=null,F.vx=0,F.vz=0,F.isSprinting=!1,X(),v(F),$.moveSpeed=0,$.yawDelta=0,$.pitchDelta=0,o.update(Vt,it,ht,$);return}let Pt=x+r.yawDelta,zt=p+r.pitchDelta;if(x=0,p=0,r.yawDelta=0,r.pitchDelta=0,f.left>0){f.left-=Vt;const wt=f.yaw-T;Pt+=(wt-Math.PI*2*Math.round(wt/(Math.PI*2)))*Math.min(1,Vt*9)}s.has("ArrowLeft")&&(Pt+=Xu*Vt),s.has("ArrowRight")&&(Pt-=Xu*Vt),s.has("ArrowUp")&&(zt+=Yu*Vt),s.has("ArrowDown")&&(zt-=Yu*Vt),T+=Pt,A=ze.clamp(A+zt,-es,es),F.yaw=T,F.pitch=A,C(T,A);let kt=(s.has("KeyW")?1:0)-(s.has("KeyS")?1:0),Gt=(s.has("KeyD")?1:0)-(s.has("KeyA")?1:0);r.forward!==null&&(kt=r.forward),r.right!==null&&(Gt=r.right);const Ce=r.crouch!==null?!!r.crouch:s.has("KeyC")||s.has("ControlLeft")||s.has("ControlRight"),Pe=r.sprint!==null?!!r.sprint:s.has("ShiftLeft")||s.has("ShiftRight");r.jump?(d=Zu,r.jump=!1):d>0&&(d=Math.max(0,d-Vt));let re=Math.hypot(kt,Gt);re>1&&(kt/=re,Gt/=re,re=1),F.stamina<=.1?Y=!0:F.stamina>=12&&(Y=!1);const Ze=re>.1&&Pe&&!Ce&&!Y;if(F.isCrouching=Ce,F.isSprinting=Ze,F.isSprinting)F.stamina=Math.max(0,F.stamina-22*Vt);else{const wt=re>.1?13:20;F.stamina=Math.min(F.maxStamina,F.stamina+wt*Vt)}const Ke=F.isCrouching?Tt.PLAYER.CROUCH_HEIGHT:Tt.PLAYER.EYE_HEIGHT;D+=(Ke-D)*Math.min(1,Vt*11);const Mi=-Math.sin(T),Yn=-Math.cos(T),_n=Math.cos(T),lo=-Math.sin(T),qi=F.isCrouching?Tt.PLAYER.CROUCH_SPEED:F.isSprinting?Tt.PLAYER.SPRINT_SPEED:Tt.PLAYER.WALK_SPEED,co=(Mi*kt+_n*Gt)*qi,Hi=(Yn*kt+lo*Gt)*qi,zo=re>.05?F.isGrounded?18:6.5:F.isGrounded?14:2.5,gn=Math.min(1,Vt*zo);F.vx+=(co-F.vx)*gn,F.vz+=(Hi-F.vz)*gn;const Zn=F.x,No=F.z,Fo=F.x+F.vx*Vt,Gi=F.z+F.vz*Vt;G(Fo,Gi,Wt?.solid),F.x=I.x,F.z=I.z;const zn=Math.hypot(F.x-Zn,F.z-No),N=zn/Vt;ht.stats.distanceWalked+=zn;const ft=Lt&&typeof Lt.getHeightAt=="function"?Lt.getHeightAt(F.x,F.z):0;d>0&&F.isGrounded&&(F.vy=Tt.PLAYER.JUMP_SPEED,F.isGrounded=!1,d=0),F.isGrounded?S-ft<=.45?(S=ft,F.vy=0):F.isGrounded=!1:(F.vy-=Tt.PLAYER.GRAVITY*Vt,S+=F.vy*Vt,S<=ft&&(S=ft,F.vy=0,F.isGrounded=!0)),F.y=S+D;const St=Lt&&typeof Lt.isInsideCabin=="function"?Lt.isInsideCabin(F.x,F.z):!1;if(F.isGrounded&&N>.55){z+=zn;const wt=F.isSprinting?2.9:F.isCrouching?1.85:2.25;z>=wt&&(z-=wt,vt("player:footstep",{surface:St?"wood":"dirt",sprinting:F.isSprinting}))}const At=N<.3?F.isCrouching?.03:.05:F.isCrouching?.16:F.isSprinting?.96:.42;F.noiseLevel+=(At-F.noiseLevel)*Math.min(1,Vt*7),F.isSprinting&&N>4.5?(Z-=Vt,Z<=0&&(Z=SM,Wt&&typeof Wt.alertNoise=="function"&&(I.x=F.x,I.y=F.y,I.z=F.z,Wt.alertNoise(I,26)))):Z=Math.min(Z,.12);const dt=ht.progression.voidCorruption||0;St?F.sanity=Math.min(F.maxSanity,F.sanity+3.2*Vt):(!Rt.flashlightOn||Rt.battery<=0)&&(F.sanity=Math.max(5,F.sanity-(.28+dt*.45)*Vt));const Ht=1-F.health/Math.max(1,F.maxHealth),Zt=1-F.sanity/Math.max(1,F.maxSanity),Qt=ze.clamp(62+Ht*36+Zt*28+F.staticIntensity*34+(F.isSprinting?22:0)+dt*12,60,160);F.heartbeatRate+=(Qt-F.heartbeatRate)*Math.min(1,Vt*2.5),v(F);const te=l||r.toggleLight,ae=a||r.interact,K=c||r.attack,j=h||r.pulse;l=!1,a=!1,c=!1,h=!1,r.toggleLight=!1,r.interact=!1,r.attack=!1,r.pulse=!1,te&&Rt.hasFlashlight&&Rt.battery>0&&(Rt.flashlightOn=!Rt.flashlightOn,vt("flashlight:toggle",{on:Rt.flashlightOn,battery:Rt.battery})),ae&&O(ht,Lt),K&&_t.swingCooldown<=0&&E(ht,Wt),j&&_t.pulseCooldown<=0&&b(ht,Lt,Wt),u&&(Rt.using=u,u=null);const J=lt(ht,Lt);if(ht.progression.activePrompt=J?{id:J.id,type:J.type,label:J.label,key:"E"}:null,q(ht,Lt),ht.progression.portalOpen===!0&&Math.hypot(F.x-Tt.PORTAL_POS.x,F.z-Tt.PORTAL_POS.z)<bM){ht.screen="victory",U(),vt("game:victory",{elapsed:ht.elapsed,shards:ht.progression.shardsCollected});return}v(F),$.moveSpeed=F.isGrounded?N:N*.35,$.yawDelta=Pt,$.pitchDelta=zt,o.update(Vt,it,ht,$)}function tt(nt,it,ht=0,Lt=0){T=ht,A=ze.clamp(Lt,-es,es),et=0;const Wt=gt&&typeof gt.getHeightAt=="function"?gt.getHeightAt(nt,it):S;S=Wt,H&&(H.player.x=nt,H.player.z=it,H.player.y=Wt+D,H.player.yaw=T,H.player.pitch=A,H.player.vx=0,H.player.vy=0,H.player.vz=0,H.player.isGrounded=!0),i.position.set(nt,Wt+D,it),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=A}function mt(nt){if(!nt||nt.clear===!0){r.forward=null,r.right=null,r.sprint=null,r.crouch=null,r.jump=!1,r.yawDelta=0,r.pitchDelta=0,r.interact=!1,r.toggleLight=!1,r.attack=!1,r.pulse=!1;return}"forward"in nt&&(r.forward=nt.forward===null?null:$u(nt.forward)),"right"in nt&&(r.right=nt.right===null?null:$u(nt.right)),"sprint"in nt&&(r.sprint=nt.sprint===null?null:!!nt.sprint),"crouch"in nt&&(r.crouch=nt.crouch===null?null:!!nt.crouch),nt.jump&&(r.jump=!0),typeof nt.yawDelta=="number"&&Number.isFinite(nt.yawDelta)&&(r.yawDelta+=nt.yawDelta),typeof nt.pitchDelta=="number"&&Number.isFinite(nt.pitchDelta)&&(r.pitchDelta+=nt.pitchDelta),nt.interact&&(r.interact=!0),nt.toggleLight&&(r.toggleLight=!0),nt.attack&&(r.attack=!0),nt.pulse&&(r.pulse=!0)}function bt(nt){o.root.visible=!nt,nt&&(o.flashlightSpot.intensity=0)}const Ut=n?.on?.("player:damage",nt=>{if(nt?.inView!==!1||!H)return;const it=H.player;f.yaw=Math.atan2(it.x-nt.x,it.z-nt.z),f.left=.32});function yt(nt){if(s.clear(),X(),f.left=0,u=null,mt({clear:!0}),g=!1,y=-1,Y=!1,z=0,Z=0,et=0,T=0,A=0,S=gt&&typeof gt.getHeightAt=="function"?gt.getHeightAt(Tt.SPAWN_POS.x,Tt.SPAWN_POS.z):0,D=Tt.PLAYER.EYE_HEIGHT,nt){H=nt;const it=nt.player;it.x=Tt.SPAWN_POS.x,it.z=Tt.SPAWN_POS.z,it.y=S+Tt.PLAYER.EYE_HEIGHT,it.yaw=0,it.pitch=0,it.vx=0,it.vy=0,it.vz=0,it.isGrounded=!0,it.isSprinting=!1,it.isCrouching=!1,it.noiseLevel=0,it.damageFlash=0,it.staticIntensity=0,it.heartbeatRate=62,nt.progression.activePrompt=null,nt.progression.activeLore=null,v(it)}else i.position.set(Tt.SPAWN_POS.x,S+Tt.PLAYER.EYE_HEIGHT,Tt.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;o.reset()}function Ct(){Ut?.(),U(),document.removeEventListener("pointerlockchange",st),document.removeEventListener("pointerlockerror",ut),window.removeEventListener("keydown",xt),window.removeEventListener("keyup",Mt),window.removeEventListener("mousemove",ct),window.removeEventListener("mouseup",B),window.removeEventListener("blur",Et),document.removeEventListener("visibilitychange",Ft),e&&(e.removeEventListener("mousedown",rt),e.removeEventListener("contextmenu",It)),o.dispose()}return{flashlight:o.flashlightSpot,setShadows:o.setShadows,update:k,setPosition:tt,setExternalInput:mt,setTaken:bt,reset:yt,dispose:Ct}}const CM="modulepreload",RM=function(i,t){return new URL(i,t).href},ju={},PM=function(t,e,n){let o=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=r(e.map(h=>{if(h=RM(h,n),h in ju)return;ju[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===h&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":CM,u||(m.as="script"),m.crossOrigin="",m.href=h,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((x,p)=>{m.addEventListener("load",x),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},oe=44100,rn=Math.PI*2;function Me(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ge=i=>new Float32Array(Math.ceil(i*oe)),jl=(i,t,e)=>i<t?t:i>e?e:i,Le=(i,t,e)=>{const n=jl((e-i)/(t-i),0,1);return n*n*(3-2*n)},Se=(i,t,e)=>t+(e-t)*i();function pn(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,o]=i[e];if(t<n){const[s,r]=i[e-1];return r+(o-r)*Le(0,1,(t-s)/(n-s))}}return i[i.length-1][1]}}function Oe(i,t,e=0){const n=e?Math.max(2,Math.round(e*t)):4096,o=e?n/e:t,s=Array.from({length:n},()=>i());return r=>{const a=r*o,l=Math.floor(a),c=a-l,h=c*c*(3-2*c);return s[(l%n+n)%n]*(1-h)+s[((l+1)%n+n)%n]*h}}function ye(i,t){const e=ge(i);for(let n=0;n<e.length;n++)e[n]=t()*2-1;return e}function Uo(i,t){const e=ge(i);let n=0,o=0,s=0,r=0,a=0,l=0;for(let c=0;c<e.length;c++){const h=t()*2-1;n=.99886*n+h*.0555179,o=.99332*o+h*.0750759,s=.969*s+h*.153852,r=.8665*r+h*.3104856,a=.55*a+h*.5329522,l=-.7616*l-h*.016898,e[c]=(n+o+s+r+a+l+h*.5362)*.16}return e}function Jt(i,t,e,n=.707){const o=new Float32Array(i.length),s=typeof e=="function",r=1/n;let a=0,l=0,c=0,h=0,u=0,f=0;for(let d=0;d<i.length;d++){if(d===0||s&&(d&15)===0){const g=jl(s?e(d/oe):e,10,oe*.46);a=Math.tan(Math.PI*g/oe),l=1/(1+a*(a+r)),c=a*l,h=a*c}const m=i[d]-f,x=l*u+c*m,p=f+c*u+h*m;u=2*x-u,f=2*p-f,o[d]=t==="lp"?p:t==="bp"?x*r:i[d]-r*x-p}return o}function se(i,t){for(let e=0;e<i.length;e++)i[e]*=t(e/oe);return i}function $t(i,t,e=0,n=1){const o=Math.round(e*oe),s=Math.min(t.length,i.length-o);for(let r=Math.max(0,-o);r<s;r++)i[o+r]+=t[r]*n;return i}function Xn(i,t){const e=1/Math.tanh(t);for(let n=0;n<i.length;n++)i[n]=Math.tanh(i[n]*t)*e;return i}function Ln(i,t,e=new Float32Array(i.length)){for(const[n,o,s]of t){if(n>oe*.45)continue;const r=Math.exp(-6.91/(o*oe)),a=2*r*Math.cos(rn*n/oe),l=-r*r,c=s*(1-r)*2;let h=0,u=0,f=0,d=0;for(let m=0;m<i.length;m++){const x=c*(i[m]-f)+a*h+l*u;f=d,d=i[m],u=h,h=x,e[m]+=x}}return e}const He=(i,t=.001)=>e=>e<t?e/t:Math.exp(-6.91*(e-t)/i);function be(i,t=.9,e=.004){const n=Jt(i,"hp",22,.7);let o=1e-9;for(let r=0;r<n.length;r++)o=Math.max(o,Math.abs(n[r]));const s=Math.max(1,Math.round(e*oe));for(let r=0;r<n.length;r++)n[r]*=t/o*Math.min(1,r/Math.min(s,40),(n.length-1-r)/s);return n}function Rs(i,t=1.5){const e=Math.round(t*oe),n=i.length-e,o=i.slice(0,n);for(let s=0;s<e;s++){const r=s/e*Math.PI*.5;o[s]=i[s]*Math.sin(r)+i[n+s]*Math.cos(r)}return o}function lf(i,t){const e=i.slice(0,Math.floor(t*oe)),n=e.length;for(let o=0;o<n;o++)e[o]*=Math.min(1,(n-o)/(n*.45));return e}function cf(i,t,e=.9){const n=ge(t*1.3);let o=0;for(let s=0;s<n.length;s++){const r=s/oe;o+=rn*i*(1+e*Math.exp(-r*55))/oe,n[s]=Math.sin(o)*He(t,.002)(r)}return n}function Io(i,t){let e=0;for(let o=0;o<i.length;o++)e+=i[o]*i[o];const n=t/Math.sqrt(e/i.length+1e-12);for(let o=0;o<i.length;o++)i[o]=Math.tanh(i[o]*n*.9)/.9;return i}function Gn(i,t,{count:e,at:n,f:o,q:s=2.5,len:r=[4e-4,.002],gain:a=1,skew:l=3}){for(let c=0;c<e;c++){const h=n(t),u=a*Math.pow(t(),l)*(t()<.5?-1:1),f=Se(t,o[0],o[1]),d=rn*f/oe,m=Math.exp(-1/(Se(t,r[0],r[1])*oe*s)),x=Math.floor(h*oe);let p=u,g=t()*rn;for(let y=x;y<i.length&&Math.abs(p)>1e-5;y++)y>=0&&(i[y]+=p*Math.sin(g)*(.7+.6*t())),g+=d,p*=m}return i}function Kl(i){const t=Me(i),e=ge(.42),n=Se(t,.085,.125);for(const[o,s]of[[.002,1],[n,.55]]){const r=se(ye(.2,t),He(Se(t,.03,.05),.003)),a=Jt(r,"lp",Se(t,95,135),1.3);$t(e,a,o,9*s),$t(e,Jt(se(ye(.2,t),He(.09,.008)),"bp",Se(t,320,520),.8),o,.85*s)}return Gn(e,t,{count:210,at:o=>.004+Math.pow(o(),1.7)*.11,f:[900,5200],gain:.5}),Gn(e,t,{count:170,at:o=>n+(o()+o())*.075,f:[1500,8200],gain:.42}),Gn(e,t,{count:7,at:o=>n+o()*.13,f:[700,2400],len:[6e-4,.0016],gain:.7,skew:2}),be(Jt(e,"lp",8200),.85,.05)}const LM=[[78,.16,1],[131,.2,.9],[204,.15,.75],[318,.12,.55],[467,.09,.4],[702,.07,.28],[1130,.05,.18],[1890,.03,.1]],fi=(i,t,e=.05,n=1)=>i.map(([o,s,r])=>[o*n*(1+(t()-.5)*2*e),s*Se(t,.8,1.25),r*Se(t,.6,1.2)]);function Sa(i,t,e,n,o){const s=ge(i);let r=.005;for(;r<i-.02;){const a=Se(t,.45,1)*o(r),l=Math.floor(r*oe),c=Math.floor(Se(t,6,26));for(let h=0;h<c&&l+h<s.length;h++)s[l+h]+=a*(1-h/c)*(t()*.7+.5);r+=1/Math.max(3,e(r))*Se(t,.72,1.3)}return Ln(s,n)}function rr(i,t=1){const e=Me(i),n=Se(e,.9,1.9),o=Se(e,55,120),s=pn([[0,o*.3],[n*.35,o],[n*.6,o*.62],[n*.8,o*.9],[n,14]]),r=pn([[0,0],[n*.12,.7],[n*.5,1],[n*.8,.55],[n,0]]),a=fi([[410,.05,.6],[690,.06,1],[1060,.045,.9],[1580,.035,.6],[2350,.025,.4],[3400,.018,.22]],e,.12,t);return be(Sa(n+.15,e,s,a,r),.7,.05)}function uf(i){const t=Me(i),e=ge(.55),n=fi(LM,t,.08),o=ge(.55);for(const[r,a,l]of[[.002,1,.006],[Se(t,.09,.13),.42,.009]])$t(o,Jt(se(ye(.05,t),He(l,8e-4)),"lp",2600),r,a);Ln(o,n,e);let s=0;for(const r of e)s=Math.max(s,Math.abs(r));for(let r=0;r<e.length;r++)e[r]/=s;return Gn(e,t,{count:60,at:r=>.003+r()*.17,f:[1200,5200],gain:.09}),t()<.45&&$t(e,lf(rr(i+91,.8),.45),.06,.13),be(e,.85,.08)}function hf(i){const t=Me(i),e=ge(.7),n=3+Math.floor(t()*4);let o=.004;for(let s=0;s<n;s++){const r=se(ye(.12,t),He(Se(t,.004,.012),2e-4)),a=s===1?1:Se(t,.15,.5);$t(e,Ln(r,fi([[520,.05,1],[1240,.04,1],[2300,.025,.8],[4100,.015,.6]],t,.2)),o,a*9),$t(e,r,o,a*.5),o+=Se(t,.012,.09)}return Gn(e,t,{count:120,at:s=>.05+Math.pow(s(),2)*.5,f:[1100,6e3],gain:.16}),be(e,.85,.1)}function ff(i){const n=Me(i),o=Oe(n,.33,21),s=Oe(n,1.4,21),r=a=>jl(o(a)*.8+s(a)*.3-.08,0,1);return[0,1].map(a=>{const l=Me(i+7+a*31),c=a*.35,h=x=>r((x-c+21)%21),u=Uo(24,l),f=ye(24,l),d=se(Jt(u,"lp",x=>110+h(x)*260,.7),x=>.16+h(x)*.5);$t(d,se(Jt(u,"bp",x=>260+h(x)*430,.9),x=>.3+Math.pow(h(x),1.5)*1.9));const m=Oe(l,9);return $t(d,se(Jt(Jt(f,"hp",1500),"lp",x=>2600+h(x)*4200,.6),x=>.012+Math.pow(h(x),2.2)*(.2+.16*m(x)))),$t(d,se(Jt(Jt(u,"bp",x=>520+h(x)*330+a*40,14),"bp",x=>520+h(x)*330+a*40,6),x=>Math.pow(h(x),3)*.7)),Io(Jt(Rs(d,3),"hp",70),.13)})}function df(i){const e=ge(18),n=ge(18),o=Me(i),s=(r,a,l,c)=>{const h=e.length,u=Math.floor(a*oe),f=Math.cos(l*Math.PI*.5)*c,d=Math.sin(l*Math.PI*.5)*c,m=Math.floor((l-.5)*26);for(let x=0;x<r.length;x++)e[(u+x+Math.max(0,m)+h)%h]+=r[x]*f,n[(u+x+Math.max(0,-m)+h)%h]+=r[x]*d};for(let r=0;r<9;r++){const a=Se(o,3900,5100),l=o(),c=Math.pow(Se(o,.16,.8),2),h=18/Math.round(18/Se(o,.42,.95)),u=3+Math.floor(o()*2),f=Oe(o,.35,18);for(let d=o()*h;d<18;d+=h){if(f(d)<.32)continue;const m=ge(.024*u+.03);for(let x=0;x<u;x++){const p=Math.floor(x*.0225*oe);for(let g=0;g<.016*oe;g++){const y=g/(.016*oe),w=Math.pow(Math.sin(Math.PI*Math.pow(y,.7)),2)*(.55+.2*x);m[p+g]+=w*Math.sin(rn*(a-260*y)*(g/oe))*(.85+.3*o())}}s(m,d+(o()-.5)*.03,l,c),s(Jt(m,"lp",3600),d+.021+o()*.01,1-l*.8,c*.22)}}for(const[r,a]of[[2870,.22],[3120,.81]]){const l=Oe(o,.4,18),c=ge(18);let h=0;for(let u=0;u<c.length;u++){const f=u/oe;h+=rn*(r+14*Math.sin(rn*f*(5/18)))/oe,c[u]=Math.sin(h)*Math.pow(.5+.5*Math.sin(rn*f*Math.round(846)/18),2)*(.25+l(f))}s(c,0,a,.03)}for(const[r,a,l,c]of[[2.4,3.6,590,.12],[9.1,4.8,545,.18],[6.7,2.2,640,.9],[14.8,2.5,612,.86]]){const h=ge(a);let u=0;for(let f=0;f<h.length;f++){const d=f/oe;u+=rn*l/oe;const m=Math.pow(Math.max(0,Math.sin(rn*d*15.5)),1.5);h[f]=(Math.sin(u)+.3*Math.sin(2*u+.4))*m*Le(0,.5,d)*Le(a,a-.25,d)}s(Jt(h,"lp",1100),r,c,.075)}return[Io(e,.05),Io(n,.05)]}function pf(i){const n=Me(i),o=Oe(n,7),s=Oe(n,.8,11),r=se(Jt(Uo(12,n),"lp",l=>220+s(l)*420,.7),l=>(.4+o(l)*.8)*.5);$t(r,se(Jt(ye(12,n),"bp",3800,.5),l=>.03+.05*s(l)));const a=ge(12);Gn(a,n,{count:420,at:l=>l()*12,f:[600,6500],len:[5e-4,.003],gain:.9,skew:7});for(let l=0;l<9;l++){const c=n()*11;$t(a,Ln(se(ye(.1,n),He(.006,3e-4)),fi([[340,.05,1],[820,.04,1],[1700,.03,.7]],n,.2)),c,5),Gn(a,n,{count:24,at:h=>c+h()*h()*.35,f:[1800,7e3],gain:.3})}return $t(r,a,0,.8),Io(Jt(Rs(r,1),"hp",90),.07)}function mf(i){return[0,1].map(n=>{const o=Me(i+n*17),s=Uo(27,o),r=ge(27);[31.3,44.9,58.1,83.7,97.3,139,187,263,341,487,733,1019].forEach((h,u)=>{const f=Oe(o,.16+u*.03,24),d=Oe(o,.1,24),m=Jt(s,"bp",x=>h*(.97+.06*d(x))*(1+n*.006),26+u*3);$t(r,se(m,x=>Math.pow(f(x),2.2)),0,u<3?2.6:5.5+u*.9)});const l=Oe(o,.7,24);$t(r,se(Jt(s,"lp",75,1),h=>.35+.7*l(h)));const c=Sa(27,o,h=>7+16*l(h),[[118,.5,1],[277,.4,.8],[619,.3,.45],[1370,.2,.2]],h=>Math.pow(l(h),4));return $t(r,c,0,2.2),Io(Jt(Xn(Rs(r,3),1.2),"hp",38),.15)})}function gf(i){return[0,1].map(n=>{const o=Me(i+n*5),s=Uo(12+1.5,o),r=c=>.5+.5*Math.sin(rn*c*(8/12)+n*Math.PI*.5),a=se(Jt(s,"lp",c=>150+r(c)*420,1.3),()=>.9);$t(a,se(Jt(s,"bp",c=>420+r(c)*900,2.2),c=>.8+2*r(c)));const l=Oe(o,.5,12);for(const[c,h,u]of[[610,18,1.6],[980,20,1],[2450,16,.4]])$t(a,se(Jt(s,"bp",f=>c*(.94+.12*l(f)),h),f=>l(f)*l(f)),0,u*2.4);return Io(Jt(Rs(a,1.5),"hp",50),.18)})}function Jl(i){const n=Me(i),o=ye(7+.5,n),s=Oe(n,23),r=Oe(n,1.7,7),a=se(Jt(Jt(o,"hp",500),"lp",5200),h=>.25+.75*Le(.35,.6,s(h)));Gn(a,n,{count:700,at:h=>h()*(7+.5),f:[700,4200],gain:2.2,skew:4});let l=0;for(let h=0;h<a.length;h++){const u=h/oe;l+=rn*(500+2300*Math.pow(r(u),2))/oe,a[h]+=Math.sin(l)*.14*Le(.4,.8,r(u+1.3))}const c=ki({sec:7+.5,seed:i+3,f0:h=>105+30*r(h*2),jitter:.03,breath:.3,formants:Af(Me(i+9),7+.5),env:h=>Le(.45,.6,r(h*1.9+2))});return $t(a,Jt(c,"bp",1300,.8),0,.5),Io(Xn(Rs(a,.5),1.6),.13)}function xf(){const i=Me(5),t=ge(.62);for(const[e,n,o,s]of[[.01,48,1,.13],[.235,63,.72,.09]]){const r=ge(.3);let a=0;for(let l=0;l<r.length;l++){const c=l/oe;a+=rn*n*(1+.9*Math.exp(-c*45))/oe,r[l]=Math.sin(a)*He(s*2.4,.007)(c)}$t(r,Jt(se(ye(.3,i),He(.05,.004)),"lp",170,1),0,1.6),$t(t,r,e,o)}return be(Jt(Xn(t,5),"lp",520),.9,.05)}function sa(i,t){const e=Me(i),n=t?Se(e,.5,.62):Se(e,.62,.8),o=ye(n,e),s=pn(t?[[0,0],[n*.6,1],[n*.86,.7],[n,0]]:[[0,0],[n*.13,1],[n*.45,.5],[n,0]]),r=Oe(e,26),a=ge(n),l=t?[[850,5,.6],[1750,6,1],[3300,5,.75],[5600,3,.35]]:[[560,4,1],[1250,5,.9],[2500,5,.45],[4300,3,.16]];for(const[c,h,u]of l)$t(a,Jt(o,"bp",f=>c*(t?.92+.2*(f/n):1.08-.2*(f/n)),h),0,u);return $t(a,Jt(o,"lp",900),0,.08),be(se(Jt(a,"lp",t?5200:3600),c=>s(c)*(.75+.4*r(c))),.6,.03)}function yl(i){const t=Me(i?41:42),e=ge(.16),n=[[430,.02,.8],[1480,.014,.8],[2350,.012,1],[3900,.009,.9],[6100,.006,.6]];for(const[o,s]of i?[[.002,.35],[.031,1]]:[[.002,.8],[.024,.4]]){const r=se(ye(.05,t),He(.0022,1e-4));$t(e,Ln(r,fi(n,t,.1,i?1:.9)),o,s*8),$t(e,r,o,s*.12)}return be(e,.7,.03)}function vf(i){const t=Me(i),e=.42,n=Se(t,.13,.17),o=a=>Math.exp(-Math.pow((a-n)/.058,2)),s=ye(e,t),r=se(Jt(s,"bp",a=>240+1500*o(a),2.2),a=>Math.pow(o(a),1.6));return $t(r,se(Jt(s,"bp",a=>700+3600*o(a),5),a=>Math.pow(o(a),3)),0,.35),$t(r,se(Jt(s,"lp",300),a=>o(a-.02)),0,.6),be(r,.7,.05)}function Ql(i){const t=Me(i),e=ge(.6);$t(e,Jt(se(ye(.3,t),He(.07,.0015)),"lp",s=>900*Math.exp(-s*30)+110,1.1),.002,3.4),$t(e,cf(Se(t,74,92),.17),.002,1.1);const n=Oe(t,48),o=Oe(t,17);return $t(e,se(Jt(ye(.34,t),"bp",s=>380+1500*o(s),4),s=>Math.pow(n(s),3)*He(.3,.012)(s)),.022,1.15),Gn(e,t,{count:22,at:s=>.004+s()*.05,f:[900,3400],len:[.001,.003],gain:.8}),Ln(se(ye(.6,t),He(.004,2e-4)),[[1870,.12,.12],[3240,.09,.1],[5150,.06,.07]],e),be(Jt(Xn(e,1.8),"lp",6500),.95,.08)}const Ss=[[617,.5,.5],[1093,.8,.7],[1871,1.1,1],[2963,.9,.85],[4337,.65,.6],[6151,.45,.4],[8237,.3,.25]];function _f(){const i=Me(77),t=ge(1.9),e=se(ye(1.9,i),He(.005,1e-4));Ln(e,fi(Ss,i,.03),t);let n=0;for(const o of t)n=Math.max(n,Math.abs(o));for(let o=0;o<t.length;o++)t[o]=t[o]/n*.8;$t(t,Jt(se(ye(.2,i),He(.03,3e-4)),"lp",3200),0,1.1);for(const[o,s]of[[.46,.4],[.61,.24],[.7,.12]]){const r=se(ye(.5,i),He(.003,2e-4));$t(t,Ln(r,fi(Ss,i,.02,1.62).map(([a,l,c])=>[a,l*.16,c])),o,s*6),Gn(t,i,{count:50,at:a=>o+a()*.09,f:[900,5e3],gain:.14*s*4})}return be(t,.9,.3)}function Mf(){const i=Me(301),t=ge(2.1);for(const[e,n]of[[.03,.5],[.72,.46],[1.36,.6]]){const o=ye(n+.25,i),s=l=>Le(0,.07,l)*Le(n,n-.09,l),r=Oe(i,170),a=se(Jt(o,"bp",l=>2700+2600*(l/n),1.4),l=>s(l)*(.45+.8*r(l)));$t(t,a,e,.5),$t(t,Ln(a,fi(Ss,i,.01)),e,1.5),$t(t,Jt(a,"lp",900),e,.5)}return be(t,.6,.15)}function ra(i,t){const e=Me(i),n=t?.7:.45,o=ge(n),s=Oe(e,t?15:11),r=l=>Le(0,.04,l)*Le(n,n*.45,l);$t(o,se(Jt(ye(n,e),"bp",t?3900:1500,.6),l=>r(l)*Math.pow(s(l),2.2)),0,t?.4:.9);const a=Array.from({length:t?9:4},()=>Math.pow(e(),1.3)*n*.8);return Gn(o,e,{count:t?420:90,at:l=>a[Math.floor(l()*a.length)]+l()*l()*.08,f:t?[1700,9e3]:[500,2600],gain:t?.42:.2}),t||$t(o,Jt(se(ye(.1,e),He(.03,.002)),"lp",420),.05,1.4),be(o,.6,.06)}function yf(){const i=Me(19),t=ge(.9);$t(t,ra(20,!1),0,.5);const e=se(ye(.8,i),He(.003,2e-4));$t(t,Ln(e,Ss.map(([o,s,r])=>[o*1.04,s*.35,r])),.11,5);const n=ye(.3,i);return $t(t,Ln(se(Jt(n,"hp",2500),o=>Le(0,.05,o)*Le(.3,.1,o)),Ss.map(([o,s,r])=>[o,s*.4,r])),.17,1.2),be(t,.65,.2)}function wf(){const i=Me(88),t=ge(4.2),e=[[611,2.4,.4],[1187,3.2,1],[1193.4,3,.9],[1931,2.6,.7],[1940,2.2,.6],[2777,2,.5],[3643,1.5,.4],[5179,1,.3],[7013,.6,.2]],n=Ln(se(ye(3.4,i),He(.006,3e-4)),e);let o=0;for(const r of n)o=Math.max(o,Math.abs(r));const s=ge(.75);for(let r=0;r<s.length;r++)s[r]=n[s.length-1-r]/o*Math.pow(r/s.length,2.4);return $t(t,s,0,.5),$t(t,n,.75,.75/o),Gn(t,i,{count:90,at:r=>.75+r()*r()*.5,f:[3e3,9500],len:[.002,.006],gain:.12}),$t(t,Jt(se(ye(1.4,i),He(.9,.01)),"lp",85,1.4),.75,3),be(t,.7,.4)}function Sf(){const i=Me(9),t=ge(3.4),e=.16;$t(t,se(Jt(ye(e,i),"bp",s=>300+2400*(s/e),1.4),s=>Math.pow(s/e,3)),0,.5);const n=ge(2.4);let o=0;for(let s=0;s<n.length;s++){const r=s/oe;o+=rn*(27+60*Math.exp(-r*9))/oe,n[s]=Math.sin(o)*He(2,.004)(r)}$t(t,Xn(n,2.4),e,.8),$t(t,se(Jt(Uo(3,i),"lp",s=>140+3e3*Math.exp(-s*2.4),.8),He(2.6,.004)),e,3.6);for(let s=0;s<26;s++){const r=Math.pow(i(),.8)*1.7,a=Ln(se(ye(.12,i),He(.004,3e-4)),fi([[330,.05,1],[760,.04,.8],[1500,.02,.4]],i,.25));$t(t,a,e+.08+r,1.6*Math.exp(-r*1.5))}return be(t,.95,.5)}function wl(i,t,e){const n=Me(i),o=ge(t),s=pn([[0,0],[t*.12,.8],[t*.3,.45],[t*.52,1],[t,0]]);$t(o,se(Jt(Uo(t,n),"lp",l=>90+330*s(l),.9),l=>1.7*s(l)));const r=e?[[92,.12,1],[173,.1,1],[340,.07,.8],[690,.05,.5],[1500,.03,.25]]:[[61,.8,1],[97,.9,1],[163,.8,.9],[283,.7,.8],[457,.5,.5],[811,.4,.3],[1429,.3,.15]],a=Oe(n,1.3);return $t(o,Sa(t,n,l=>(e?26:13)+60*s(l)*a(l),r,s),0,e?11:16),e&&Gn(o,n,{count:900,at:l=>l()*t*.85,f:[300,3200],len:[.001,.004],gain:.5,skew:4}),be(Xn(o,1.5),.9,t*.2)}function bf(i){const t=Me(i),e=ge(.95);$t(e,Ql(i+1),0,.9);const n=Oe(t,130);return $t(e,se(Jt(ye(.25,t),"bp",o=>1500+5e3*o,.9),o=>(n(o)>.45?1:.1)*Le(0,.01,o)*Le(.25,.05,o)),.01,.6),$t(e,sa(i+5,!0),.27,.5),be(e,.95,.05)}function Af(i,t){const e=[[730,1090,2440],[530,1840,2480],[270,2290,3010],[570,840,2410],[300,870,2240],[640,1190,2390]],n=[[],[],[]];for(let o=0;o<t+.3;o+=Se(i,.09,.24)){const s=e[Math.floor(i()*e.length)];for(let r=0;r<3;r++)n[r].push([o,s[r]])}return[[pn(n[0]),7,1],[pn(n[1]),9,.7],[pn(n[2]),9,.35]]}function ki({sec:i,seed:t,f0:e,jitter:n=.02,rough:o=0,breath:s=.2,formants:r,env:a,open:l=.62}){const c=Me(t),h=ge(i),u=Oe(c,31),f=Oe(c,5);let d=0,m=1,x=0,p=1,g=0;for(let w=0;w<h.length;w++){const M=w/oe;d+=e(M)*p*(1+(u(M)-.5)*n*3+(f(M)-.5)*n*4)/oe,d>=1&&(d-=1,x++,p=1+(c()-.5)*2*n,m=(x&1?1-o:1)*(1-c()*n*4));const L=d<l?.5*(1-Math.cos(Math.PI*d/l)):d<l+.16?Math.cos(Math.PI*(d-l)/.32):0,R=(L-g)*m*Math.min(14,1300/Math.max(e(M),30));g=L,h[w]=(R*(1-s)+(c()*2-1)*s*(.25+.75*L))*a(M)}const y=ge(i);for(const[w,M,L]of r)$t(y,Jt(h,"bp",w,M),0,L);return y}const Sl=(i,t,e)=>{const n=Oe(i,e);return o=>Le(0,.05,o)*Le(t,t*.72,o)*(.55+.6*n(o))};function Ef(i){const t=Me(i),e=Se(t,1.15,1.6),n=Se(t,760,980),o=pn([[0,260],[.09,n*.8],[e*.4,n],[e*.62,n*.72],[e*.75,n*.95],[e,170]]),s=ki({sec:e,seed:i,f0:o,jitter:.075,rough:.55,breath:.34,env:Sl(t,e,34),open:.45,formants:[[a=>900+380*Math.sin(Math.PI*a/e),4,1],[a=>1750+500*Math.sin(Math.PI*a/e),5,.95],[3150,5,.7],[4700,4,.4]]}),r=ki({sec:e,seed:i+1,f0:a=>o(a)*.247,jitter:.12,rough:.7,breath:.2,env:Sl(t,e,21),formants:[[420,3,1],[1100,4,.7]]});return $t(s,r,.02,.8),be(Xn(be(s,1),2.6),.9,.12)}function Tf(i,t=52,e=.2){const n=Me(i),o=Se(n,1.3,2.1),s=pn([[0,t*.7],[o*.3,t],[o*.7,t*.8],[o,t*.5]]),r=ki({sec:o,seed:i,f0:s,jitter:.16,rough:.6,breath:e,env:Sl(n,o,13),open:.35,formants:[[a=>340+120*Math.sin(a*3.1),4,1],[a=>900+240*Math.sin(a*2.3+1),5,.7],[2300,5,.3],[3500,4,.12]]});return be(Jt(Xn(be(r,1),2),"lp",2900),.8,.2)}function Cf(i){const t=ge(2.9);return $t(t,ki({sec:1.25,seed:i,f0:pn([[0,34],[1.25,24]]),jitter:.2,rough:.4,breath:.72,env:pn([[0,0],[.35,.8],[1.05,1],[1.25,0]]),formants:[[620,4,.8],[1550,5,1],[2900,5,.6]]}),0),$t(t,ki({sec:1.45,seed:i+1,f0:pn([[0,47],[1.45,21]]),jitter:.22,rough:.5,breath:.5,env:pn([[0,0],[.12,1],[.7,.55],[1.45,0]]),formants:[[430,4,1],[1020,5,.85],[2350,5,.35]]}),1.4,1.25),be(Jt(Xn(be(t,1),1.7),"lp",4600),.75,.15)}function Rf(i){const t=Me(i),e=ge(2.8);let n=.03,o=Se(t,250,300),s=.215;const r=7+Math.floor(t()*3);for(let a=0;a<r;a++){const l=Se(t,.09,.14),c=o;$t(e,ki({sec:l+.05,seed:i*7+a,f0:h=>c*(1.13-1.6*h),jitter:.035,rough:a>r-4?.5:.1,breath:.5,env:h=>Le(0,.02,h)*Le(l+.05,.03,h),formants:[[560,6,1],[1900,8,.8],[2650,8,.5],[3900,5,.25]]}),n,1-a*.05),n+=s*Se(t,.85,1.12),s*=1.035,o*=.945}for(let a=0;a<6;a++)$t(e,Ln(se(ye(.06,t),He(.002,1e-4)),fi([[1750,.014,1],[2900,.011,.9],[4600,.007,.5]],t,.08)),n+.06+a*Se(t,.05,.075),1.6);return be(Jt(e,"lp",5600),.75,.1)}function Pf(i){const t=Me(i),e=1.5,n=pn([[0,90],[.5,260],[1,170],[e,60]]),o=Sa(e,t,n,fi(Ss,t,.02,1.2),s=>Le(0,.2,s)*Le(e,1,s));return be(o,.5,.2)}function Lf(i){const t=Me(i),e=3.6,n=pn([[0,0],[2.5,1],[2.72,.9],[2.76,0],[e,0]]),o=ge(e);let s=0,r=0;for(let l=0;l<o.length;l++){const c=l/oe;s+=rn*(43+5*c)/oe,r+=rn*(6900+90*Math.sin(c*2.2))/oe,o[l]=(Math.sin(s)+.7*Math.sin(s*1.057))*.5*n(c)+Math.sin(r)*.035*n(c)}const a=Oe(t,60);return $t(o,se(Jt(ye(e,t),"bp",l=>700+1100*l,1.2),l=>Math.pow(n(l),2)*(a(l)>.5?1:.12)),0,1.3),be(Xn(o,3.2),.8,.2)}function If(i,t=3){const e=ge(i.length/oe),n=Xn(be(i,1),t);for(const[o,s,r]of[[480,2.2,.8],[870,3.2,1],[1480,3.5,.8],[2300,3.5,.5],[3400,3,.22]])$t(e,Jt(n,"bp",o,s),0,r);return e}function Df(i){const t=Me(i),e=9,n=pn([[0,60],[2.9,415],[4.6,440],[5.4,428],[e,95]]),o=Oe(t,3.1),s=ge(e);let r=0,a=0;for(let l=0;l<s.length;l++){const c=l/oe,h=n(c)*(.988+.024*o(c));r=(r+h/oe)%1,a=(a+h*1.2/oe)%1;const u=f=>Le(0,.12,f)-Le(.42,.62,f);s[l]=(u(r)+.72*u(a)-.8)*Le(0,1.6,c)*Le(e,5.6,c)}return $t(s,se(ye(e,t),l=>.05*Le(0,2,l)*Le(e,6,l))),be(If(s,2.2),.9,.6)}function Uf(i){const t=Me(i),e=4.4,n=Oe(t,6),o=ki({sec:e,seed:i,f0:s=>92+46*n(s),jitter:.02,breath:.12,formants:Af(t,e),env:s=>Le(.3,.42,n(s*1.3+4))*Le(0,.2,s)*Le(e,e-.5,s)});be(o,1).forEach((s,r)=>o[r]=s);for(let s=0;s<o.length;s++){const r=s/oe;(r>.25&&r<.62||r>2.05&&r<2.9&&n(r*3)>.35)&&(o[s]=o[s]*.2+.4*(Math.sin(rn*853*r)+Math.sin(rn*960*r)))}return $t(o,Jl(i+2).subarray(0,o.length),0,.7),be(If(o,4),.85,.2)}function zf(i){const t=Me(i),e=ge(1.3);return $t(e,Jt(se(ye(1.1,t),He(.5,.006)),"lp",n=>50+240*Math.exp(-n*14),1.4),0,5),$t(e,Kl(i+2),.01,.6),$t(e,lf(rr(i+4,.55),.95),.25,.22),$t(e,cf(44,.5),.003,.9),be(Xn(e,1.6),.95,.3)}function Nf(i){const t=Me(i),e=ge(3.4);for(const[n,o,s]of[[.05,.28,395],[.62,.16,410],[.88,.16,408],[1.35,.62,388],[2.3,.45,372]]){const r=ge(o);let a=0;for(let l=0;l<r.length;l++){const c=l/oe,h=c/o;a+=rn*s*(.95+.07*Math.sin(Math.PI*h))/oe,r[l]=(Math.sin(a)+.16*Math.sin(2*a)+.05*Math.sin(3*a))*Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),1.5)}$t(r,se(Jt(ye(o,t),"bp",s*1.4,3),l=>Math.sin(Math.PI*l/o)),0,.12),$t(e,r,n)}return be(e,.6,.1)}function Ff(i){return[0,1].map(t=>{const e=Me(i+t*101),n=2.6,o=ge(n);for(let s=0;s<70;s++){const r=.012+Math.pow(e(),1.6)*.42,a=2+Math.floor(r*60),l=Math.exp(-r*7)*Se(e,.3,1)*(e()<.5?-1:1)/Math.sqrt(a),c=Math.floor(r*oe);for(let h=0;h<a;h++)o[c+h]+=l}return $t(o,se(Jt(ye(n,e),"lp",s=>400+4200*Math.exp(-s*3.2),.6),s=>.1*Le(.01,.12,s)*Math.exp(-s*2.5))),$t(o,se(Jt(ye(n,e),"lp",700),s=>.07*Math.exp(-Math.pow((s-.85)/.22,2)))),be(o,.6,.2)})}function Of(i){return[0,1].map(t=>{const e=Me(i+t*13),n=se(Jt(ye(.5,e),"lp",o=>900+5200*Math.exp(-o*16),.6),o=>Math.exp(-o*17));for(let o=0;o<14;o++)n[Math.floor(Se(e,.003,.03)*oe)]+=Se(e,-1.4,1.4);return be(n,.6,.1)})}function Vf(i){const t=Jt(Jt(i,"hp",420,.5),"lp",9e3,.5),e=Math.min(t.length,Math.floor(.125*oe));let n=0,o=1e-12;for(let s=0;s<t.length;s++)n+=t[s]*t[s]-(s>=e?t[s-e]*t[s-e]:0),s>=e-1&&(o=Math.max(o,n/e));return 10*Math.log10(o)}const Qe=(i,t)=>Array.from({length:i},(e,n)=>t(n)),IM={switchOn:()=>[yl(!0)],switchOff:()=>[yl(!1)],forestRoom:()=>[Ff(1)],cabinRoom:()=>[Of(2)],stepDirt:()=>Qe(8,i=>Kl(100+i*7)),stepWood:()=>Qe(6,i=>uf(200+i*7)),wind:()=>[ff(11)],night:()=>[df(12)],heart:()=>[xf()],rustle:()=>Qe(2,i=>ra(30+i,!1)),metal:()=>[yf()],paper:()=>Qe(2,i=>ra(50+i,!0)),swing:()=>Qe(3,i=>vf(60+i)),hit:()=>Qe(3,i=>Ql(70+i*3)),wound:()=>Qe(2,i=>bf(80+i*9)),breathIn:()=>Qe(3,i=>sa(90+i,!0)),breathOut:()=>Qe(3,i=>sa(95+i,!1)),creak:()=>Qe(4,i=>rr(400+i*3)),treeCreak:()=>Qe(3,i=>rr(430+i*3,.42)),snap:()=>Qe(3,i=>hf(450+i)),owl:()=>[Nf(460)],fire:()=>[pf(13)],pulse:()=>[Sf()],shard:()=>[wf()],broken:()=>[_f()],sharpen:()=>[Mf()],static:()=>[Jl(14)],growl:()=>Qe(3,i=>Tf(500+i*5,46+i*9)),scream:()=>Qe(3,i=>Ef(520+i*5)),rasp:()=>Qe(2,i=>Cf(540+i*5)),laugh:()=>Qe(2,i=>Rf(560+i*5)),knife:()=>Qe(2,i=>Pf(580+i)),presence:()=>[Lf(590)],siren:()=>[Df(600)],sirenSpeak:()=>Qe(2,i=>Uf(610+i*4)),heavyStep:()=>Qe(2,i=>zf(620+i*6)),void:()=>[mf(15)],rupture:()=>Qe(2,i=>wl(640+i,5.5,!1)),portalOpen:()=>[wl(650,6.5,!0)],portal:()=>[gf(16)]},DM=Object.freeze(Object.defineProperty({__proto__:null,RATE:oe,RECIPES:IM,add:$t,bladeBreak:_f,branchSnap:hf,breath:sa,buf:ge,cabinRoom:Of,creak:rr,curve:pn,drive:Xn,filt:Jt,finish:be,fireBed:pf,forestRoom:Ff,growl:Tf,heartbeat:xf,heavyStep:zf,hitFlesh:Ql,knifeDrag:Pf,laugh:Rf,loop:Rs,loudness:Vf,metalGrab:yf,modal:Ln,nightBed:df,owl:Nf,pink:Uo,portalBed:gf,presence:Lf,pulse:Sf,rakeScream:Ef,rasp:Cf,rng:Me,rupture:wl,rustle:ra,shape:se,shard:wf,sharpen:Mf,sirenSpeak:Uf,sirenWail:Df,staticBed:Jl,stepDirt:Kl,stepWood:uf,swing:vf,switchClick:yl,voice:ki,voidBed:mf,wander:Oe,white:ye,windBed:ff,wound:bf},Symbol.toStringTag,{value:"Module"})),UM=""+new URL("bag-0-B9VYRqbi.mp3",import.meta.url).href,zM=""+new URL("bark-0-B3mnqcwe.mp3",import.meta.url).href,NM=""+new URL("bark-1-DZ5_Fu9j.mp3",import.meta.url).href,FM=""+new URL("breathIn-0-D_fcHqxI.mp3",import.meta.url).href,OM=""+new URL("breathIn-1-DuGK4L5d.mp3",import.meta.url).href,VM=""+new URL("breathIn-2-Dgsd-tEI.mp3",import.meta.url).href,kM=""+new URL("breathOut-0-C0ZNCuc3.mp3",import.meta.url).href,BM=""+new URL("breathOut-1-yOqsoejc.mp3",import.meta.url).href,qM=""+new URL("breathOut-2-SfdtvYAj.mp3",import.meta.url).href,HM=""+new URL("chase-0-DGvALNbV.mp3",import.meta.url).href,GM=""+new URL("creak-0-CfVxf7LI.mp3",import.meta.url).href,WM=""+new URL("creak-1-WberzT8a.mp3",import.meta.url).href,XM=""+new URL("creak-2-DTNKeMNo.mp3",import.meta.url).href,YM=""+new URL("creak-3-BRla4v2w.mp3",import.meta.url).href,ZM=""+new URL("dread-0-Bt3o8H6d.mp3",import.meta.url).href,$M=""+new URL("fire-0-BEET55jd.mp3",import.meta.url).href,jM=""+new URL("fizz-0-BH4Eub1h.mp3",import.meta.url).href,KM=""+new URL("gate-0-CLeBbwaL.mp3",import.meta.url).href,JM=""+new URL("gate-1-DXn67wd3.mp3",import.meta.url).href,QM=""+new URL("glass-0-DbVuCe2y.mp3",import.meta.url).href,ty=""+new URL("glass-1-8D46ss0V.mp3",import.meta.url).href,ey=""+new URL("growl-0-_0E67Mgz.mp3",import.meta.url).href,ny=""+new URL("growl-1-BdH1VhOp.mp3",import.meta.url).href,iy=""+new URL("growl-2-felI7IE_.mp3",import.meta.url).href,oy=""+new URL("heart-0-Ba3aF4oj.mp3",import.meta.url).href,sy=""+new URL("hit-0-BUuZrghQ.mp3",import.meta.url).href,ry=""+new URL("hit-1-B9e06-1b.mp3",import.meta.url).href,ay=""+new URL("hit-2-OdMrMemY.mp3",import.meta.url).href,ly=""+new URL("ignite-0-LmiS_Qen.mp3",import.meta.url).href,cy=""+new URL("knife-0-BAUgLw4R.mp3",import.meta.url).href,uy=""+new URL("knife-1-B9dJLJPb.mp3",import.meta.url).href,hy=""+new URL("knife-2-CLTSaMgj.mp3",import.meta.url).href,fy=""+new URL("knock-0-COH927ZF.mp3",import.meta.url).href,dy=""+new URL("knock-1-n2rBYyFv.mp3",import.meta.url).href,py=""+new URL("knock-2-CPPzo520.mp3",import.meta.url).href,my=""+new URL("laugh-0-94hOiJag.mp3",import.meta.url).href,gy=""+new URL("laugh-1-DjDThG9M.mp3",import.meta.url).href,xy=""+new URL("laugh-2-DgtVlwdo.mp3",import.meta.url).href,vy=""+new URL("metal-0-CdsKX0jK.mp3",import.meta.url).href,_y=""+new URL("metal-1-6XY_pIlt.mp3",import.meta.url).href,My=""+new URL("musicBox-0-DPKhQWiG.mp3",import.meta.url).href,yy=""+new URL("night-0-CXOdhY3L.mp3",import.meta.url).href,wy=""+new URL("owl-0-Dr6coo7e.mp3",import.meta.url).href,Sy=""+new URL("owl-1-BTRrJA1S.mp3",import.meta.url).href,by=""+new URL("panic-0-CNSQiRmc.mp3",import.meta.url).href,Ay=""+new URL("paper-0-DxlwOr_b.mp3",import.meta.url).href,Ey=""+new URL("paper-1-CtrpNUf6.mp3",import.meta.url).href,Ty=""+new URL("rasp-0-CehTqLXC.mp3",import.meta.url).href,Cy=""+new URL("rasp-1-DmqXVFHx.mp3",import.meta.url).href,Ry=""+new URL("riser-0-Dj40_xYQ.mp3",import.meta.url).href,Py=""+new URL("rope-0-DHYAz0pS.mp3",import.meta.url).href,Ly=""+new URL("rope-1-D14zhcgJ.mp3",import.meta.url).href,Iy=""+new URL("rustle-0-dqPWz_S0.mp3",import.meta.url).href,Dy=""+new URL("rustle-1-DszdfhBl.mp3",import.meta.url).href,Uy=""+new URL("scream-0-C_eWm5Wr.mp3",import.meta.url).href,zy=""+new URL("scream-1-C3BOvQxH.mp3",import.meta.url).href,Ny=""+new URL("scream-2-BsGFJ2GF.mp3",import.meta.url).href,Fy=""+new URL("sharpen-0-BOVi2MVY.mp3",import.meta.url).href,Oy=""+new URL("siren-0-DTa4l5co.mp3",import.meta.url).href,Vy=""+new URL("siren-1-CmI1RqJU.mp3",import.meta.url).href,ky=""+new URL("snap-0-D4hx1nC-.mp3",import.meta.url).href,By=""+new URL("snap-1-PNWeWNmQ.mp3",import.meta.url).href,qy=""+new URL("snap-2-D6PK7uzm.mp3",import.meta.url).href,Hy=""+new URL("snap-3-BgkCYOWG.mp3",import.meta.url).href,Gy=""+new URL("stepDirt-0-DES6is5T.mp3",import.meta.url).href,Wy=""+new URL("stepDirt-1-B0CQBNQc.mp3",import.meta.url).href,Xy=""+new URL("stepDirt-2-BZu1e56L.mp3",import.meta.url).href,Yy=""+new URL("stepDirt-3-BxOguVr3.mp3",import.meta.url).href,Zy=""+new URL("stepDirt-4-7xcTlgwV.mp3",import.meta.url).href,$y=""+new URL("stepDirt-5-BRgXoU2G.mp3",import.meta.url).href,jy=""+new URL("stepDirt-6-D74a84wc.mp3",import.meta.url).href,Ky=""+new URL("stepDirt-7-BEyhTdiz.mp3",import.meta.url).href,Jy=""+new URL("stepWood-0-DU9k9htM.mp3",import.meta.url).href,Qy=""+new URL("stepWood-1-Bngt1C5C.mp3",import.meta.url).href,t3=""+new URL("stepWood-2-DXNxdwDl.mp3",import.meta.url).href,e3=""+new URL("stepWood-3-CqtB6SEQ.mp3",import.meta.url).href,n3=""+new URL("stepWood-4-BFFs1uNp.mp3",import.meta.url).href,i3=""+new URL("stepWood-5-Bu6e0Svt.mp3",import.meta.url).href,o3=""+new URL("sting-0-SqqFDgCV.mp3",import.meta.url).href,s3=""+new URL("sting-1-BUff2mId.mp3",import.meta.url).href,r3=""+new URL("sting-2-BOFMAImg.mp3",import.meta.url).href,a3=""+new URL("swing-0-CdRu2RIZ.mp3",import.meta.url).href,l3=""+new URL("swing-1-B36bHqpr.mp3",import.meta.url).href,c3=""+new URL("swing-2--ZdNFWzA.mp3",import.meta.url).href,u3="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAOsQAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqrAwMDAwMDAwMDV1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAUlAAAAAAAADrGDJuz0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA7l8OQUFQAKWsVjJxTQAeAAFGAC/Map558wfj88+efQ89/U8eGGVPPPzzzz6GTDP/9DDzz3/+e6HnvT8888988//q9DDG0MMMM6n//V5h57/57+Yee/5+hn//oYYY0xp555GPxFg2A2BeFhBgLgFwQx0LsG8RYtk6DweMPGIx+PywAHh4eHgAAAhArAAAAAbqPj21G76qJYF/SC1lv4yA3Bx/Z1G5IEonZ2oVHkxMCs3HAMj7WfT0GDmFn+pb9Q80ymS6R5X0N13po3Ui5fUaOsv9b/1oaW1zdOsvumtRfe+z/0KlqWzqu1l6B44PAYBFzdWtN3+YGhkUT9ky+8uIf/XqJpYUAv7zNAbjAzSf//d1lI3IKyCYm6JLjnkdZtanSYAwM1CWTQETCWVtvOROabnGH/+3LECwASMVN5uYeQEmsx62ce0ABNQE9F1ZiwbOi6EQoY1Eh0j+YWmrMPwhB65YUfXMVCx1vH6sctf51x/n4qFEZERnpEv7Z+vHgRGdj/v6v9//G46r9909LV3bV9V//s4P96tEUig1T7/+M3+P///neomd/+nvAzW+J6XrvPx/nOv/SJDZ/Sk0PZcCagHu6bmxgAEHQAAAAGoOSwYcFGvFcr7n5PGVEWM+YC8FVWZGSg2RlDuHqsumZLEkVpHSiOAwZY9B4pjgMDI2ZI1HqMY3Yol8xLxITpYaG6LroHVpnTY9QNXW7oqNTB3rQL59BIvsaHjRkDyJqTUVLuccuqlBBlufMzyCVWhd9Z2rdNSVioyfTRPN66lJOg/vpV1X/1IOu51363f///+hV2uONICkgABJAADjD5h//7cMQHABH5U2WYx4AKQaVok57wABo5oOpIcXpgZBg2jehLASOEjr8sm4kjGplquYIKsCyImfUFTM/gQcZHpJOwJ5v1G8Leq0raIqXKbt/9dfNf9602J5tVmlcy/Xx6Pv/86ywvpoj9WQtM/8n+cU1/r0z/phUzi9jvH029/E0L1rnGvj/6+c//x9SQ3u/GiP4g5Mw/XJGgdGSBbK3Uzg5SxHWQRLp1PLtSsTG0YYG98yr50qhTxFKrTpNFxYWBSiOhhFhh6P1WO4zbPGOrUeVlgQsxZK0hbjQMYzEzq24ltYtb3iWjxItWGn3CgRtVsxb88+aXzS2Pma0Wz5ma4uswWF7EoxWhVfbvWNamsWtauLZs9ruCA5IkPsnXDluvnpIeGf////cqAF3TAGJEUgTFAZiTIDKZLsr/+3LECIDPsQM2h7DWQmA9JOGEiyEW5FnU/SjFWzUxXQk7sqNbSb5TvHFSDGPYW0qBEels6bW1Kx83BjLrTR7B8qBTeyMw1VprI5FO1dIijzklJW1WBhJi6BqhjtyTfj9qXmOUbimEkcwqlkgaFCzjQiIlRCAga6vt57xEIv//7f6AH1A+CmFrCIXgQrBYpJX1hzTOrdWAc5utOQ/DLAmzug61/shryl0mHKBP61qMLGVrYdfgl+a1OAoYoUrqSlJYVLHX4pSus3OLmpvvMLET6aV3Wv9TMlWibVUpTPCZhvHY1HJ9mabpeU46pCjQrQ4kYUBIRTazGPYyGBbkRNat16Gr3LZEXXX/////rehzIqWTV0bQEFIF78oQHkAA+uzlMFOgaS1+i3vLsWkEbf6tHZfMynk1TP8+8P/7cMQQANJR7yEMDFsKSMAjVPQXIZoXVh1mNVsbSIbaG3K+8+213WwlVBOwDT41KSn5XEgIaBUCkxMpERq6UKWYOs0L9K4PJgsjAg6xlKakVwkMzIqTbbZlIChkTMRGkKUpFKpTW3a66fy//3/////UiIphbRRxaCTGO7FI5ZhaEUKuJynPooBR18mYxSGCLD+hQMxmXyXiPWeRrQk8W19BalYqIpvP21sXyEp9LEzULhHY3rRBNFg/ASONlCEgbqKSLDRi8S0ErfUhzQ3fhkonylI+6aIS3rWm3XWYmVqToe6I1ymEVSz7XZlKm6dHbu3kWtKU/Lp1///+vZWceHA4IuMD4cBzqo4Y9mUwwxREgdGEMNKWMcF5JfKY+HwuAwvbOcybTtY+OmnY2rU5dJNdLJuPQzwfRKL/+3LED4IQ3gEWBgk7icE9o6SRluByxBOlTOH0cax56DW+k6xjOMxymY1qld7mMhXddcQY1FpKJKUimM+0roQScMqpOk6ObZ/pqzZfR/k91sh3pJ1ryNozr////9/9/3jCxFZoqgWQDyBmicgT/uHUWHS51wfTTnah9mKFTzQF0jXBtsPlDWyvqxhKGMpqpq4mZcvpFKmnK/FVSIraOOEwWKhuAhoKYlB9BHrbtcihQsPIZN9LBHMr2uiO9Xdmdr619V0N/q2z+7L+nb93U3+q+T6fp+n/mUVEIqBXCA4CMNHqySuUFdyjhNDxYlWqAAFl6pE61AUMobb3R96WFeh1DCjf1dQ4kFRIocjj0nElvUDsKhcqsLKZ6IqxpldnIzJdNd5f03Z6r/6f2/X+v/629f+n/331//66IP/7cMQmAgxB8x0hhLpJuMCi1GCn4YjWHjncJnFxQy9XHgUoiQwoiOsIndsZweHWwU6rK12bx9jzmGoKaMnKuEtxHG71TdGjn7/5vrzDZXvK3vWtky/SaQt2XsMl/vZkBOza8X/WflL/oX7VQxHrrsYTl0/da+Xzdyvv+WjaXxBqA8CorI3Y0WqMFjSaF9xFZdpI6clqqycGxFUAABppADlF0Uent3MSj27vVUadqxg6AgHhcFka3sdc/msibJWf3Bs7SrJroyJ59t9z+P+pH5+DmRhjeSkZ8WeLEp85r///z8IdSOtkvPbZLP//l//8bNpxMkh9DSAA0EHJwEFBGJrXVMB8Bq3QkGNepG7kCbbbiumkZk+N4qxkrELEzHAeI0dIFVoUgTXRlCTfOFcLnwoCA2BCoXHxQYH/+3LET4AOVfsVIwTfCWcQ5LT0jThYuQC0TfLyeMe50thTBhg6jjM0eYFf6F+v//q/f7fJ2t//ijjpetA1CGKP3sGKcD3xx9J4npcSxHLDfvYtM6netjFbcXG9S0ZIV81hOTIrmODFhT1rLSFG/r/zyPQpGvken6mf58zs+JxV95V8/////P9/XznzDqv9f////3/ty2izRcsDy1MLTdrWRTYUWmSDR+UptRalU4mKgBKgKtNOWhYDBOfXeKwTBOfoKAgGDaAUEipGGxXPIMJlyfUCBu0AUQOnOaFG3B7eMQFSbIDHHHggUc921w4XTRjfNnG1XqMf/1o7LzyXoLIK7R4x//7BoKGnB/QKHgoaHnS1AUQUW1L8Qm8uJOQNUAQtGFcnn7jIczSTEAYdkZi602t17TESR1HoAP/7cMR7gA2B+xInhTuJio2jaBMkAIdh5Jx0uutW9MhQEBK3+Yxpf2Q1DOrZszq39/qX/mf5v8t/////L/l60f6St/Tdv/qn//MGxEBfhOIkBkBFqzFwwnsOJvTocKDNFxgvYUJXXzJnF9e1WGZiVzNvEJ9CfW+N1+fE8vcw+fc15CfELnMOYf4v381lNScK///5Zf+Jh/+ThhiFxM1/89////K8CowWFjiVX+GU0oPhYVVTSRUORwKjDpVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUUgAAVqvE6yokNP5EpIaZRqxzm3Tesqjt/6Kj/+3LEpgIMicUS57BPAaU/3cjwozi//6oqI7enVFRUVUOz9L//ymVUf6r//6J+6qio7f9jFGkOzsYqIqHZ2Mqt/v+VSDxUPAKEgsKChMUdn0RU1RUR2MUymERooLFhqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cMSgA8yeALEngK8IAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",h3="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAKAAANeAAuLi4uLi4uLi5FRUVFRUVFRUVFXV1dXV1dXV1dXXR0dHR0dHR0dHSLi4uLi4uLi4uLoqKioqKioqKiorq6urq6urq6urrR0dHR0dHR0dHR6Ojo6Ojo6Ojo6P////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJATbAAAAAAAADXgCKgRjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA+SEN4UNQACXzMp/ykwQuInXeB3PRETMM5hhn559Dzzz/88//8wnPmGGN/nuh58xp5+eeeeefnnnnnnnvPP/5hjdDzz3mGNMM6GVMMM//570MMaphjf+p5+ef+phhhhlT3/zyQxq/5555890MMMMIB4IsWycoFwAoAABAEcAACAQgthfkwXANg0ICRgWAVwRwRwVgZhsLhMJA6Fcc8+BtyIFCGgwnwh2uNAk91h04Xr5Pk4iHrhsYhD5uLjc3DC4FzhcwLn+eURQkjQgopgYIDBBPfppuzrFAClByyuQARn/vfhjMN/IYRAUoMuVv/QQTTTZby+blssjjJMnG//322m4+BcBBDNAnDpFyNIt//6H/88HSGJwi4zaRADRBMgZXImQ9X5evyRvMxCpZvMViMVgkD/+3LEB4ASPV+HuPaAGgSlafuesAF4HcS/5fk7JRTWzLgRULpopjgLwy1LAzBIANsYUdpYizFMJGOdxhj5kbL4FHJYoAthAMiSJM+aoqTdh7miKYczSWxIs/rJQFvI5oZl83rk02Uv+MIShoZDCDwHOX3WzpPWgl/zd5capBBMvqddaroot/8prUyy+nQYwNGMCUcaLcNjZU4AhmQAAAACX4NIgYucYg5SWQo5kSoXBIJZzbnJg7huPDuPE46H4NcFiDqWjyO10HrKGuvebTEWOkmjaO5GFH0+judp3fcKGxOSvY/iUWcXxtrlJf7qUm7t0MNjzn1/+7dLZa22zW12328ccWq7hKUUw/XCj9/7wneIK452/N+3koAAAACSsAUVeKOI6iZsaicWpn6bs98WWrlBNyRzD9WpJP/7cMQQgJI5LTUMsNaSU6Jk4ZYa0Hn6Qqh6fa0l12S2lHmB5sGQIk0lGaGhtsL1DaJXWToyf8+KZr2RPPYkS/pk2itOCiRRxqLbRMCI0SoAkVRRo0SNKSU3BUe8FovWekneDteKNnKl99Or/KeqqUbA1cBR4DMdRWWpDQM0gqIiIatWVGB2AJAAykdAS4bUcGCu4PxbJAdqJxhwp6PMuhuldqepopLVBY5DTtx9qL8OjKk5lbXFYlHiiVaFNYdWmAJVBaVpz3f8jE4yj9L1KN2etGzWgtGqr/AmAI5IqnNOuCQVs6lwodc9pJUxaspI9+1+nRlFu3nts8ueDpgkJUBoSqbEwFEjTAotQOPKuYoKWnihI0ed///89KIA5AACmYIFCJ9FygQ0NTSPu9W3+npiOxWUxC5C6Wn/+3LEDwCSTgsfDBi6yk9BYoGBn5kpMH6dqexZEnUyajf50nvjDzU9JLv66NTVNLYjTVr1uW1JaYV6O3SWNvntVWArKZFVbmtiuXpWEa1n/51Rsaqtl3kvDt3coibvVnGsJGvbqhcx3DpkSuVl2MzdCN/sqdbf0r0pr//////HowMrw6hThIVGtLi0lpiXytQ4kaT9fOrRR23ZlWdyzTXItD27ENuZKIeic1dk1uErFiTgyijk8UiV+k1LKWgitia+u+1NLpV+sa8s5crVZSEoMJGs8yUhiYUFEhVKQSyHQRhh3W3U1yFXe5bN+vdnWarV1zKVU1FTzk95o4d+Ze6Mv+b11Y+c+vR//////y4UA0SoQsLgsA4aDYfUue3VQYNsh8gNoXoVIC6hLy0sWfz1iQojC+hMKy3J5f/7cMQOABFeDxKnmVdCTcGhRPHDqHKpW7utYbrrSmbR02NLGjEmidJJG/JPgc+WjnNuYbZfUb//RV39bL4b5vM+Q+7szj7B1557eZmrOe6Po9FUw7vVZrHf6to+a31XW/N5ibIa6Wtzr//////8hIRqIFgpSoC4njIRROSjcVRcMBCkTCBhThwwnwhcTL22uuHcaS2Y0jWsxo8COxrcJlcYEZTybhPf5HLMzNuM+XcDM1beI6WtZhZjblvlrsGIMRGCZWr93djpmquXLayHfjfuvUY8iSchw/I4cKeWyT//5kf7/+5xjB6BeEbWFM8+kLMEty+VN//qbqQ+r+h0LOXUSSFjC9gsYlAWwY4dg4SiXzg5yRES8hVQJPEQXMBZXzUNxGNatLh4e+EVDw5EzOmNKu155ua4mlv/+3LEEIENcgkOJAVdSclBIaSBN3FzR1LFcmiN00btpEzzB0ZsuSsyJR5Ky1lM6lReG3Ob/wy8/pyeZkVBnvPLBLtC//Vui/R/zedrQjAqBeBehWEGBcTheBICsKw+cGACKBAJGgJB01C088E+tNFXskxcITVTNSkkH1n4qQkNW0syT21dyO6XUzH30LUZOd1dmNcxDXMte7uW1HleSv0K3vZXN/N9Ccv+6bvYj39W3Mq3Z0RKsZF////1tqb5iTx5hZjEMhgSVHOSxaJWQh2Fl5EAgiWplXrCYPZey/Yfzz2ZS1+qpshfdlhJ72GvXLwXlSYVpJWlWFZEBGRZB2ZKqPJ2alKH8Mj60v/8j//rmk5WceYmZ4OJ5Sl////9Oh5clHgIQpFoQYXIWQPmCLOFULsuPDE9rP4E2P/7cMQ0AAxuDREhhV1B2cHgwGC3MFzZ2rb4+vNQ+bD9l82f0Ezdf53ITSI7KADV3iEJqxCFmTLBZhAYAvSZJlZE64BIsCZ4jBCng0JCJk////9NBe7GLJXrq1uui1bo0kXZGowdv////6ZxAJsI2CpC8gdBKBjhxkkSQJwMMOQM5JCeCIHw0SAQAMCinlQ1SO7Ru8doctDblZBooznohUAQXZjCF2tNSOTJT3HYkCajmAQQEBBMrDBZiaG3sLiRF2ZyYnmC8M9////4ALFLJ6Y+UjZphDExmKf/1eQf//oalRmDSGoOghgFQIAbALgKoLYlBmAoF4Xb0Mxz1zUgzqoIKzSpf/+DqJYKJUMGcSriV2Hq7arDI2JU9cyL5NfuqyfaV1jHkaoOeUhsaiWMHP2i/qRHVWexqTH/+3LEWQFOGhEHAoVbgdHBoAAxtrnf///+i/r6ntW0yNk2RZ3RS9ST6T/+dPS9/1t/6Z1jpIArwRUE/HYFvCbhSicDDEMdptMq6VhWl0vXBNaV40JD56kSiJrtMxCIKmjIRhUXNRPCGmYcTRomyMKNBkeaiEYYQ0JuIeQhHsOYTrKEK/N///qrfuYv0azhkhsk5lUpJTrZqpkktX+i1H/UpH/ZNikF5EmEBEcByMAToPYXkEhHsWjDDAEgaw+I0EKhmiCFRCYRCcMwoudyoBOX9HzcpWlKVjN9Ho+nKqPlKrI6lLMZX0ehubMZymfQxnKYwYVmczfqJ///M9SlhWmMajlRDZSshqGMs1CtRNW///qLzf0UkloEkHKAugBeAoRQCfDDhOQixDHaJiJMPE2e9CMhsJNMwCENCP/7cMR4g85eDvIBhbfBz8IcABE3OCRzMn/NCNCPCI0//CRMJZNZ/+ahgTqxrP/zVrJ/KTWyw1/sMvNQwJ1zv+UsP2lL9lkP/zv/YayUjLWU1hrP/l8mWof+a0nRU7K/9fZJFS1oP2SMVs9FR81TIELSKUDbg5EVwcZEC+GVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LElwPOLgqsAI4dSAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",f3=""+new URL("tap-0-z8qGaz2b.mp3",import.meta.url).href,d3=""+new URL("thud-0-DIlr0N78.mp3",import.meta.url).href,p3=""+new URL("thud-1-DHyqrp3b.mp3",import.meta.url).href,m3=""+new URL("treeCreak-0-Db66_7Bi.mp3",import.meta.url).href,g3=""+new URL("treeCreak-1-BpWo9cE4.mp3",import.meta.url).href,x3=""+new URL("treeCreak-2-Cc0Fh9bz.mp3",import.meta.url).href,v3=""+new URL("whisper-0-C0F7yDN-.mp3",import.meta.url).href,_3=""+new URL("whisper-1-CG4JfZOe.mp3",import.meta.url).href,M3=""+new URL("whisper-2-FqF6NuL2.mp3",import.meta.url).href,y3=""+new URL("whisper-3-DUAt_ygN.mp3",import.meta.url).href,w3=""+new URL("wind-0-DgjpBMC-.mp3",import.meta.url).href,S3=""+new URL("windup-0-VJYaSZ4q.mp3",import.meta.url).href,b3=""+new URL("wound-0-BUg6yym7.mp3",import.meta.url).href,A3=""+new URL("wound-1-BwMYT5H3.mp3",import.meta.url).href,E3=Object.assign({"../assets/audio/bag-0.mp3":UM,"../assets/audio/bark-0.mp3":zM,"../assets/audio/bark-1.mp3":NM,"../assets/audio/breathIn-0.mp3":FM,"../assets/audio/breathIn-1.mp3":OM,"../assets/audio/breathIn-2.mp3":VM,"../assets/audio/breathOut-0.mp3":kM,"../assets/audio/breathOut-1.mp3":BM,"../assets/audio/breathOut-2.mp3":qM,"../assets/audio/chase-0.mp3":HM,"../assets/audio/creak-0.mp3":GM,"../assets/audio/creak-1.mp3":WM,"../assets/audio/creak-2.mp3":XM,"../assets/audio/creak-3.mp3":YM,"../assets/audio/dread-0.mp3":ZM,"../assets/audio/fire-0.mp3":$M,"../assets/audio/fizz-0.mp3":jM,"../assets/audio/gate-0.mp3":KM,"../assets/audio/gate-1.mp3":JM,"../assets/audio/glass-0.mp3":QM,"../assets/audio/glass-1.mp3":ty,"../assets/audio/growl-0.mp3":ey,"../assets/audio/growl-1.mp3":ny,"../assets/audio/growl-2.mp3":iy,"../assets/audio/heart-0.mp3":oy,"../assets/audio/hit-0.mp3":sy,"../assets/audio/hit-1.mp3":ry,"../assets/audio/hit-2.mp3":ay,"../assets/audio/ignite-0.mp3":ly,"../assets/audio/knife-0.mp3":cy,"../assets/audio/knife-1.mp3":uy,"../assets/audio/knife-2.mp3":hy,"../assets/audio/knock-0.mp3":fy,"../assets/audio/knock-1.mp3":dy,"../assets/audio/knock-2.mp3":py,"../assets/audio/laugh-0.mp3":my,"../assets/audio/laugh-1.mp3":gy,"../assets/audio/laugh-2.mp3":xy,"../assets/audio/metal-0.mp3":vy,"../assets/audio/metal-1.mp3":_y,"../assets/audio/musicBox-0.mp3":My,"../assets/audio/night-0.mp3":yy,"../assets/audio/owl-0.mp3":wy,"../assets/audio/owl-1.mp3":Sy,"../assets/audio/panic-0.mp3":by,"../assets/audio/paper-0.mp3":Ay,"../assets/audio/paper-1.mp3":Ey,"../assets/audio/rasp-0.mp3":Ty,"../assets/audio/rasp-1.mp3":Cy,"../assets/audio/riser-0.mp3":Ry,"../assets/audio/rope-0.mp3":Py,"../assets/audio/rope-1.mp3":Ly,"../assets/audio/rustle-0.mp3":Iy,"../assets/audio/rustle-1.mp3":Dy,"../assets/audio/scream-0.mp3":Uy,"../assets/audio/scream-1.mp3":zy,"../assets/audio/scream-2.mp3":Ny,"../assets/audio/sharpen-0.mp3":Fy,"../assets/audio/siren-0.mp3":Oy,"../assets/audio/siren-1.mp3":Vy,"../assets/audio/snap-0.mp3":ky,"../assets/audio/snap-1.mp3":By,"../assets/audio/snap-2.mp3":qy,"../assets/audio/snap-3.mp3":Hy,"../assets/audio/stepDirt-0.mp3":Gy,"../assets/audio/stepDirt-1.mp3":Wy,"../assets/audio/stepDirt-2.mp3":Xy,"../assets/audio/stepDirt-3.mp3":Yy,"../assets/audio/stepDirt-4.mp3":Zy,"../assets/audio/stepDirt-5.mp3":$y,"../assets/audio/stepDirt-6.mp3":jy,"../assets/audio/stepDirt-7.mp3":Ky,"../assets/audio/stepWood-0.mp3":Jy,"../assets/audio/stepWood-1.mp3":Qy,"../assets/audio/stepWood-2.mp3":t3,"../assets/audio/stepWood-3.mp3":e3,"../assets/audio/stepWood-4.mp3":n3,"../assets/audio/stepWood-5.mp3":i3,"../assets/audio/sting-0.mp3":o3,"../assets/audio/sting-1.mp3":s3,"../assets/audio/sting-2.mp3":r3,"../assets/audio/swing-0.mp3":a3,"../assets/audio/swing-1.mp3":l3,"../assets/audio/swing-2.mp3":c3,"../assets/audio/switchOff-0.mp3":u3,"../assets/audio/switchOn-0.mp3":h3,"../assets/audio/tap-0.mp3":f3,"../assets/audio/thud-0.mp3":d3,"../assets/audio/thud-1.mp3":p3,"../assets/audio/treeCreak-0.mp3":m3,"../assets/audio/treeCreak-1.mp3":g3,"../assets/audio/treeCreak-2.mp3":x3,"../assets/audio/whisper-0.mp3":v3,"../assets/audio/whisper-1.mp3":_3,"../assets/audio/whisper-2.mp3":M3,"../assets/audio/whisper-3.mp3":y3,"../assets/audio/wind-0.mp3":w3,"../assets/audio/windup-0.mp3":S3,"../assets/audio/wound-0.mp3":b3,"../assets/audio/wound-1.mp3":A3}),Ku={wind:0,night:0,fire:0,fizz:0,dread:0,chase:1.6},kf=Object.entries(E3).map(([i,t])=>{const[,e,n]=i.match(/([A-Za-z]+)-(\d+)\.mp3$/);return{name:e,index:Number(n),url:t}}),M0=[...new Set(kf.map(i=>i.name))];function T3(i,t,e){const n=Math.floor(t*.08),o=i.subarray(n,i.length-n),s=Math.floor(t*1.2);let r=o.length-s;e&&(r=Math.round(Math.floor(r/(e*t))*e*t));const a=o.slice(0,r);for(let l=0;l<s;l++){const c=l/s*(Math.PI/2);a[l]=o[l]*Math.sin(c)+o[a.length+l]*Math.cos(c)}return a}async function C3(i,t,e){const n=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new Set;await Promise.all(kf.map(async({name:s,index:r,url:a})=>{try{const l=await fetch(a);if(!l.ok)throw new Error(String(l.status));let h=(await new n(1,1,i).decodeAudioData(await l.arrayBuffer())).getChannelData(0);s in Ku&&(h=T3(h,i,Ku[s])),t({name:s,index:r,channels:[h],level:Vf(h)})}catch{o.add(s)}}));for(const s of o)e(s)}const R3={stepDirt:-31,stepWood:-31,wind:-33,night:-38,heart:-30,rustle:-30,metal:-26,paper:-29,swing:-26,hit:-17,wound:-16,breathIn:-33,breathOut:-34,creak:-30,treeCreak:-24,snap:-20,owl:-22,fire:-25,pulse:-17,shard:-22,broken:-18,sharpen:-26,static:-21,switchOn:-30,switchOff:-31,growl:-17,scream:-11,rasp:-19,laugh:-19,knife:-23,presence:-19,siren:-11,sirenSpeak:-14,heavyStep:-15,void:-31,rupture:-17,portalOpen:-15,portal:-19,knock:-16,tap:-21,whisper:-25,glass:-17,ignite:-20,fizz:-23,thud:-17,rope:-22,bark:-20,gate:-26,windup:-25,bag:-28,panic:-26,musicBox:-21,sting:-8,riser:-18,dread:-29,chase:-22},Ju=1.25,P3=26,y0={siren:{ref:26,idle:["siren","sirenSpeak"],alert:["siren"],windup:["growl"],hurt:["sirenSpeak"],every:[26,55],reach:170,step:"heavyStep",stride:3.4,rate:.82,stepRef:9},rake:{ref:5,idle:["growl"],alert:["scream"],windup:["growl"],hurt:["scream"],every:[9,20],reach:45,step:"stepDirt",stride:.85,rate:1,stepRef:3},smile:{ref:5,idle:["laugh"],alert:["laugh"],windup:["rasp"],hurt:["scream"],every:[13,28],reach:50,step:"stepDirt",stride:1.5,rate:.9,stepRef:2.4},eyeless:{ref:4,idle:["rasp","knife"],alert:["knife","growl"],windup:["rasp"],hurt:["growl"],every:[8,19],reach:38,step:"stepDirt",stride:1.4,rate:1.06,stepRef:2.6},slender:{ref:7,idle:["presence"],alert:["presence"],windup:["presence"],hurt:["presence"],every:[14,26],reach:34,step:null,stride:1,rate:1,stepRef:1}},Gs=(i,t,e)=>Math.max(t,Math.min(e,i)),Ei=(i,t,e)=>{const n=Gs((e-i)/(t-i),0,1);return n*n*(3-2*n)},di=(i,t)=>i+(t-i)*Math.random(),Qu=i=>i[Math.floor(Math.random()*i.length)];function L3(i){const t=new Map,e=new Map,n=[],o=new Map,s=[];let r=null,a=null,l=null,c=!1,h=!1;const u={x:0,y:1.7,z:0,yaw:0};let f="title",d=!1,m=null;function x({name:G,index:lt,channels:C,level:E}){t.has(G)||t.set(G,[]),t.get(G)[lt]={channels:C,level:E,buffer:null},l&&(G==="forestRoom"||G==="cabinRoom")&&R()}const p=new Set(M0);let g=-1;C3(oe,G=>{h||x(G)},G=>p.delete(G)).catch(()=>p.clear()).then(()=>{g=p.size,g<M0.length&&y()});try{r=new Worker(new URL(""+new URL("render.worker-BhjeeRQ1.js",import.meta.url).href,import.meta.url),{type:"module"}),r.onmessage=({data:G})=>{if(!G.done)return x(G);r.terminate(),r=null},r.postMessage(M0),r.onerror=()=>{r=null,y()}}catch{y()}async function y(){const{RECIPES:G,loudness:lt}=await PM(async()=>{const{RECIPES:C,loudness:E}=await Promise.resolve().then(()=>DM);return{RECIPES:C,loudness:E}},void 0,import.meta.url);for(const[C,E]of Object.entries(G)){if(h)return;t.has(C)||p.has(C)||(await new Promise(b=>setTimeout(b,30)),E().forEach((b,O)=>{const q=b instanceof Float32Array?[b]:b;x({name:C,index:O,channels:q,level:Math.max(...q.map(lt))})}))}}function w(G){return G.buffer||(G.buffer=a.createBuffer(G.channels.length,G.channels[0].length,oe),G.channels.forEach((lt,C)=>G.buffer.copyToChannel(lt,C)),G.channels=null),G.buffer}const M=(G,lt)=>{const C=a.createGain();return C.gain.value=G,lt&&C.connect(lt),C};function L(){const G=a.createDynamicsCompressor();G.threshold.value=-9,G.knee.value=6,G.ratio.value=10,G.attack.value=.003,G.release.value=.16,G.connect(a.destination);const lt=M(c?0:Ju,G),C=a.createBiquadFilter();C.type="lowpass",C.frequency.value=2e4,C.Q.value=.4;const E=M(1,C);C.connect(lt);const b=a.createConvolver(),O=a.createConvolver();b.normalize=O.normalize=!0,b.connect(E),O.connect(lt),l={master:lt,wall:C,outside:E,forest:b,cabin:O,body:M(1,lt),toForest:M(1,b),toCabin:M(0,O)},R()}function R(){for(const[G,lt]of[[l.forest,"forestRoom"],[l.cabin,"cabinRoom"]]){const C=t.get(lt)?.[0];if(C&&!G.buffer){const E=w(C);E.sampleRate===a.sampleRate?G.buffer=E:P(E).then(b=>{h||(G.buffer=b)}).catch(()=>{})}}}function P(G){const lt=new OfflineAudioContext(G.numberOfChannels,Math.ceil(G.duration*a.sampleRate),a.sampleRate),C=lt.createBufferSource();return C.buffer=G,C.connect(lt.destination),C.start(),lt.startRendering()}const T=(G,lt,C=.25)=>G.setTargetAtTime(lt,a.currentTime,C);function A(){if(!h)try{if(!a){const G=window.AudioContext||window.webkitAudioContext;if(!G)return;a=new G,L()}a.state==="suspended"&&a.resume()?.catch?.(()=>{})}catch{a=null,l=null}}function S(G){c=!!G,l&&T(l.master.gain,c?0:Ju,.05)}function D(G){const lt=t.get(G)?.filter(Boolean);if(!lt?.length)return null;let C=Qu(lt);return lt.length>1&&C===lt.last&&(C=lt[(lt.indexOf(C)+1)%lt.length]),lt.last=C,C}const Y=(G,lt)=>Math.min(3,10**(((R3[G]??-24)-lt.level)/20));function z(G,lt={}){if(!l||h||n.length>=P3)return null;const C=D(G);if(!C)return null;try{const E=a.createBufferSource();E.buffer=w(C),E.playbackRate.value=(lt.rate??1)*di(.96,1.04);const b=M(Y(G,C)*(lt.gain??1)*di(.88,1.08));E.connect(b);const O={src:E,amp:b,name:G,tag:lt.tag,at:lt.at,y:lt.y??1.4,follow:lt.follow,pan:null,air:null};let q=b,v=lt.wet??.25;if(lt.at){const tt=Math.hypot(lt.at.x-u.x,lt.at.z-u.z);O.air=a.createBiquadFilter(),O.air.type="lowpass",O.air.Q.value=.4,O.pan=a.createPanner(),O.pan.panningModel="HRTF",O.pan.distanceModel="inverse",O.pan.refDistance=lt.ref??4,O.pan.rolloffFactor=1.15,b.connect(O.air).connect(O.pan),q=O.pan,et(O,0),v=.3+.9*Ei(5,60,tt)}const k=d&&!lt.outside&&!lt.at;return q.connect(lt.at||lt.outside?l.outside:l.body),v>0&&q.connect(M(v,k?l.toCabin:l.toForest)),E.onended=()=>{const tt=n.indexOf(O);tt>=0&&n.splice(tt,1),q.disconnect()},E.start(a.currentTime+(lt.delay??0)),n.push(O),o.set(G,(o.get(G)||0)+1),O}catch{return null}}function Z(G,lt,C,E,b){G.positionX?b?(T(G.positionX,lt,b),T(G.positionY,C,b),T(G.positionZ,E,b)):(G.positionX.value=lt,G.positionY.value=C,G.positionZ.value=E):G.setPosition(lt,C,E)}function et(G,lt){const C=Math.hypot(G.at.x-u.x,G.at.z-u.z),E=900+17e3*Math.exp(-C/38);lt?T(G.air.frequency,E,lt):G.air.frequency.value=E,Z(G.pan,G.at.x,G.y,G.at.z,lt)}function H(G,lt,{outside:C=!0,at:E=null,y:b=1,ref:O=3,time:q=.6,sound:v=G}={}){let k=e.get(G);if(!k){const mt=t.get(v)?.[0];if(!mt||lt<.001)return;const bt=a.createBufferSource();bt.buffer=w(mt),bt.loop=!0;const Ut=M(0);let yt=null;bt.connect(Ut),E?(yt=a.createPanner(),yt.panningModel="HRTF",yt.distanceModel="inverse",yt.refDistance=O,yt.rolloffFactor=1.4,Z(yt,E.x,b,E.z,0),Ut.connect(yt),yt.connect(C?l.outside:l.body)):Ut.connect(C?l.outside:l.body),bt.start(0,Math.random()*bt.buffer.duration),k={src:bt,amp:Ut,pan:yt,at:E,unit:Y(v,mt),last:-1},e.set(G,k)}k.pan&&k.at!==E&&(k.at=E,Z(k.pan,E.x,b,E.z,.12));const tt=lt*k.unit;Math.abs(tt-k.last)>4e-4&&(k.last=tt,T(k.amp.gain,tt,q))}function gt(G,lt=.25){for(const C of n)if(G(C)){T(C.amp.gain,0,lt);try{C.src.stop(a.currentTime+lt*5)}catch{}}}const V=new Map;let ot=[],at=null,I=0,$=9,vt=.5,_=!0,U=0,X=6,Q=0,st={x:0,z:0};function ut(G){let lt=V.get(G);if(!lt){const C=y0[G.type];lt={state:G.state,x:G.x,z:G.z,next:di(2,C?C.every[1]:20),quiet:0},V.set(G,lt)}return lt}function xt(G,lt,C){const E=y0[G.type];if(!E||G.distanceToPlayer>E.reach)return;const b=Qu(E[C]);if(b==="siren"&&C==="idle"){if(X>0)return;X=24}C!=="idle"&&gt(q=>q.tag===G.id,.05);const O=G.type==="smile"&&b==="scream"?.72:G.type==="eyeless"&&b==="growl"?1.2:1;z(b,{at:G,y:G.type==="siren"?7:G.type==="rake"?.8:1.7,ref:E.ref,follow:!0,tag:G.id,rate:O}),lt.next=di(...E.every),lt.quiet=1.1}function Mt(G,lt){let C=1/0;X-=G;for(let E=0;E<lt.length;E++){const b=lt[E],O=y0[b.type];if(!O)continue;const q=ut(b),v=b.distanceToPlayer;if(b.state!=="FLEEING"&&!b.friend&&v<C&&(C=v),q.quiet-=G,b.state!==q.state){const tt=q.state!=="CHASE"&&q.state!=="WINDUP"&&q.state!=="ATTACK"&&q.state!=="STAGGERED";b.state==="CHASE"&&tt?xt(b,q,"alert"):b.state==="WINDUP"&&q.quiet<=0?xt(b,q,"windup"):(b.state==="STAGGERED"||b.state==="FLEEING"&&q.state!=="STAGGERED")&&xt(b,q,"hurt"),q.state=b.state}q.next-=G*(b.state==="CHASE"?2.2:b.state==="STALK"?1.3:1),q.next<=0&&(q.next=di(...O.every),b.state!=="STAGGERED"&&b.state!=="GUARD"&&b.state!=="CALM"&&xt(b,q,"idle"));const k=Math.hypot(b.x-q.x,b.z-q.z);k>O.stride&&(k<6&&O.step&&v<O.stepRef*11&&z(O.step,{at:{x:b.x,z:b.z},y:.1,ref:O.stepRef,rate:O.rate,gain:b.state==="CHASE"?1.5:1}),q.x=b.x,q.z=b.z)}return C}function rt(G){if(d&&Math.random()<.6){z("creak",{at:{x:u.x+di(-2.5,2.5),z:u.z+di(-2.5,2.5)},y:di(0,3),ref:2});return}const lt=Math.random()*Math.PI*2,C=di(9,34),E={x:u.x+Math.cos(lt)*C,z:u.z+Math.sin(lt)*C},b=Math.random();b<.22&&G<.45?z("owl",{at:E,y:9,ref:9}):b<.68?z("treeCreak",{at:E,y:6,ref:7}):z("snap",{at:E,y:.3,ref:6})}function ct(G,lt,C,E){if(!(!l||!C||h))try{const b=Gs(G||0,0,.1);I+=b;const O=C.player;m=C;const q=C.screen==="playing";C.screen!==f&&((C.screen==="gameover"||C.screen==="victory")&&gt(()=>!0,.35),C.screen==="victory"&&z("portalOpen",{gain:.6}),f=C.screen),u.x=O.x,u.y=O.y,u.z=O.z,u.yaw=O.yaw;const v=a.listener,k=-Math.sin(O.yaw),tt=-Math.cos(O.yaw);v.positionX?(T(v.positionX,O.x,.02),T(v.positionY,O.y,.02),T(v.positionZ,O.z,.02),T(v.forwardX,k,.02),T(v.forwardZ,tt,.02)):(v.setPosition(O.x,O.y,O.z),v.setOrientation(k,0,tt,0,1,0));const mt=Tt.CABIN_POS;d=q&&Math.abs(O.x-mt.x)<3.6&&Math.abs(O.z-mt.z)<3;const bt=Gs(C.progression.voidCorruption||0,0,1),Ut=C.screen==="gameover";T(l.wall.frequency,d?1100:Ut?260:f==="paused"?700:2e4,.18),T(l.outside.gain,d?.72:f==="paused"?.4:1,.2),T(l.toCabin.gain,d?.9:0,.1);const yt=q&&E?Mt(b,E):1/0;for(const Rt of n)Rt.follow&&Rt.pan&&et(Rt,.05);const Ct=Ei(9,27,yt),nt=C.mood;H("wind",(.75+bt*.5+nt.gust*1.1)*(Ut?.5:1)),H("dread",q&&!C.progression.activeLore?Ei(.25,.9,nt.dread)*(1-nt.hunt*.5):0,{outside:!1,time:1.6}),H("chase",q&&!C.progression.activeLore?Ei(.15,.8,nt.hunt)*(d?.35:1):0,{outside:!1,time:nt.hunt>.5?.35:1.4}),H("fizz",Q>0&&q?Math.min(1,Q/2):0,{at:st,y:.3,ref:2.2,time:.15}),Q>0&&(Q-=b),H("night",Ut?0:Ct*Math.pow(1-bt,1.6),{time:Ct<.5?.25:2.5}),H("fire",1,{outside:!1,at:{x:mt.x-2.65,z:mt.z+1.25},y:.5,ref:1.3});let it=null,ht=24;for(let Rt=0;Rt<ot.length;Rt++){const _t=Math.hypot(ot[Rt].x-O.x,ot[Rt].z-O.z);_t<ht&&(ht=_t,it=ot[Rt])}if(it&&(at=it),at&&H("torch",it?Ei(24,14,ht):0,{sound:"fire",at,y:1.6,ref:1.1,time:.3}),H("void",Ut?.7:bt<.05?0:.35+bt*1.5,{time:1.5}),H("portal",C.progression.portalOpen&&q?1:0,{at:Tt.PORTAL_POS,y:3,ref:7}),H("static",q?Math.pow(Gs(O.staticIntensity||0,0,1),1.3):0,{outside:!1,time:.05}),!q||C.progression.activeLore)return;$-=b,$<=0&&($=di(11,30)*(1-bt*.45),rt(bt));const Lt=O.health/O.maxHealth,Wt=O.sanity/O.maxSanity,Vt=Math.max(Ei(.6,.1,Lt),Ei(.6,.15,Wt)*.8,Ei(84,150,O.heartbeatRate||62),(O.staticIntensity||0)*.7);vt-=b,vt<=0&&(vt=60/Gs(O.heartbeatRate||62,48,170),Vt>.1&&z("heart",{gain:.35+Vt*1.3,wet:0}));const F=Math.max(Ei(.6,.12,O.stamina/O.maxStamina),Vt>.55?Vt*.7:0);U-=b,U<=0&&(F>.08&&(z(_?"breathIn":"breathOut",{gain:.35+F*1.25,rate:.92+F*.22,wet:.08}),_=!_),U=1.05-F*.5)}catch{}}const B={"player:footstep":G=>{const lt=m?.player.isCrouching;z(G?.surface==="wood"?"stepWood":"stepDirt",{gain:G?.sprinting?1.5:lt?.4:.9,rate:G?.sprinting?1.07:lt?.92:1,wet:G?.surface==="wood"?.4:.1})},"flashlight:toggle":G=>z(G?.on?"switchOn":"switchOff",{wet:.12}),"weapon:swing":()=>z("swing",{wet:.1}),"weapon:hit":G=>z("hit",{wet:.35,gain:G?.result?.parried?1.2:1})&&G?.result?.parried&&z("metal",{gain:1.6,rate:1.2}),"weapon:broken":()=>z("broken",{wet:.4,delay:.03}),"item:pickup":G=>{const lt=G?.type||G?.kind;lt==="shard"?z("shard",{wet:.6}):lt==="whetstone"?z("sharpen",{wet:.3}):lt==="weapon"?z("metal",{wet:.4}):lt==="pocket"?(z("rustle",{wet:.2}),G.kind==="music"?z("windup",{delay:.3,wet:.2}):G.kind==="bottle"&&z("tap",{delay:.12,wet:.2,rate:1.7,gain:.5})):(z("rustle",{wet:.2}),z("switchOn",{delay:.24,wet:.2,rate:.85}))},"player:damage":()=>z("wound",{wet:.15}),"void:pulse":()=>z("pulse",{wet:.7}),"void:phase":()=>z("rupture",{outside:!0,wet:.5}),"portal:opened":()=>z("portalOpen",{at:Tt.PORTAL_POS,y:3,ref:40}),"lore:open":()=>z("paper"),"lore:close":()=>z("paper",{gain:.6,rate:1.1}),"game:gameover":()=>z("rupture",{rate:.6,gain:.8}),"item:use":G=>{G?.ok&&(G.item==="bandage"?z("bag",{wet:.1}):G.item==="pills"?z("rustle",{wet:.1,rate:1.5})&&z("breathOut",{delay:.7,gain:2,wet:.1}):(G.item==="bottle"||G.item==="flare")&&z("swing",{wet:.1,rate:.9}))},"item:break":G=>z("glass",{at:G,y:.2,ref:9}),"flare:lit":G=>{z("ignite",{at:G,y:.2,ref:4}),st={x:G.x,z:G.z},Q=G.seconds},"music:start":()=>{z("windup",{wet:.15}),z("musicBox",{delay:.45,wet:.7,tag:"music",rate:.97})},"memory:lost":()=>z("whisper",{wet:.6,gain:1.2,rate:.85}),"creature:spotted":G=>G.type==="slender"&&z("presence",{at:G,ref:9,gain:.8}),"creature:flinch":G=>z("growl",{at:G,y:.8,ref:6,rate:1.25,gain:.8}),"creature:blink":G=>G.distanceToPlayer<40&&z("snap",{at:{x:G.x,z:G.z},y:.3,ref:5,gain:.7}),"creature:held":G=>z("hit",{at:G,ref:7})&&z("scream",{at:G,ref:7,rate:.8,delay:.1}),"creature:remember":()=>z("breathIn",{wet:.3,gain:2}),"siren:call":G=>{gt(lt=>lt.tag===G.id,.05),z("siren",{at:G,y:7,ref:40,gain:1.25,follow:!0,tag:G.id}),X=30},"cabin:knock":G=>z("knock",{at:G,y:1.4,ref:3.5}),scare:G=>z(G.sound,{gain:G.gain,rate:G.rate,delay:G.delay,y:G.y,ref:G.sound==="bark"?9:G.sound==="whisper"?1.6:4,wet:.35,at:G.x===void 0?void 0:{x:G.x,z:G.z}}),"game:wake":()=>{V.clear(),$=14,Q=0,z("panic",{wet:.15})},"game:restart":()=>{V.clear(),Q=0,$=9,X=6}};for(const[G,lt]of Object.entries(B)){const C=i?.on?.(G,lt);C&&s.push(C)}function It(){h||(h=!0,s.forEach(G=>G()),r?.terminate(),a?.close?.().catch?.(()=>{}),a=null,l=null)}function Et(){return{ready:t.size,rendering:!!r||g<0,recorded:g,context:a?.state??"none",voices:n.map(G=>G.name),heard:Object.fromEntries(o),beds:Object.fromEntries([...e].map(([G,lt])=>[G,+lt.last.toFixed(3)]))}}function Ft(G){ot=G}return{init:A,update:ct,setMuted:S,setFlames:Ft,dispose:It,inspect:Et}}function Ti(i,t,e){return i<t?t:i>e?e:i}const ks=380,ns=18,ai=48,th=58,I3=20;function D3(i,t,e){const n=t&&typeof t.fov=="number"?t.fov:72,o=new W,s=new W,r=new W,a=new W,l=new W,c=new W,h=new W;let u=0,f=0,d=n,m=!1,x=!1,p=0;const g=3.2;let y=!1,w=0;const M=3.6;let L=!1;const R=new Float32Array(ks*3),P=new Float32Array(ks*3),T=new Float32Array(ks);for(let C=0;C<ks;C++){const E=C*3;R[E+0]=Math.random(),R[E+1]=Math.random(),R[E+2]=Math.random(),P[E+0]=Math.random(),P[E+1]=Math.random(),P[E+2]=C/ks,T[C]=.55+Math.random()*1.15}const A=new Ee;A.setAttribute("position",new ie(R,3)),A.setAttribute("aSeed",new ie(P,3)),A.setAttribute("aScale",new ie(T,1));const S=new vn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uTime:{value:0},uPlayerPos:{value:new W(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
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

        vec3 box = vec3(${th.toFixed(1)}, ${I3.toFixed(1)}, ${th.toFixed(1)});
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
    `}),D=new jr(A,S);D.frustumCulled=!1,D.renderOrder=4,i.add(D);const Y=Be.uPulse.value.set(0,0,0,0),z=new Float32Array(ns*3),Z=new Float32Array(ns),et=new Float32Array(ns);for(let C=0;C<ns;C++){const E=1-C/(ns-1);Z[C]=C===0?44:12+E*22,et[C]=C===0?1:Math.pow(E,1.55)*.72}const H=new Ee;H.setAttribute("position",new ie(z,3)),H.setAttribute("aSize",new ie(Z,1)),H.setAttribute("aAlpha",new ie(et,1));const gt=new vn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ui,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new Kt(10406143)},uTipColor:{value:new Kt(15911033)}},vertexShader:`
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
    `}),V=new jr(H,gt);V.visible=!1,V.frustumCulled=!1,V.renderOrder=9,i.add(V);const ot=new Float32Array(ai*3),at=new Float32Array(ai*3),I=new Float32Array(ai*3),$=new Float32Array(ai),vt=new Float32Array(ai),_=new Float32Array(ai),U=new Float32Array(ai);let X=0,Q=0;const st=new Ee;st.setAttribute("position",new ie(ot,3)),st.setAttribute("aColor",new ie(I,3)),st.setAttribute("aSize",new ie(_,1)),st.setAttribute("aAlpha",new ie(U,1));const ut=new vn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uPixelRatio:{value:1}},vertexShader:`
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
    `}),xt=new jr(st,ut);xt.visible=!1,xt.frustumCulled=!1,xt.renderOrder=7,i.add(xt);function Mt(C,E,b,O,q,v,k,tt,mt,bt,Ut,yt,Ct){for(let nt=0;nt<O;nt++){const it=X;X=(X+1)%ai;const ht=it*3;ot[ht+0]=C+(Math.random()-.5)*.25,ot[ht+1]=E+(Math.random()-.5)*.25,ot[ht+2]=b+(Math.random()-.5)*.25;const Lt=Math.random()*Math.PI*2,Wt=.15+Math.random()*.85,Vt=Ut*(.45+Math.random()*.75);at[ht+0]=Math.cos(Lt)*Vt,at[ht+1]=Wt*Vt,at[ht+2]=Math.sin(Lt)*Vt;const F=Math.random();I[ht+0]=q+(tt-q)*F,I[ht+1]=v+(mt-v)*F,I[ht+2]=k+(bt-k)*F;const Rt=Ct*(.65+Math.random()*.65);$[it]=Rt,vt[it]=Rt,_[it]=yt*(.7+Math.random()*.7),U[it]=1}Q=Math.min(ai,Q+O),xt.visible=!0,st.attributes.position.needsUpdate=!0,st.attributes.aColor.needsUpdate=!0,st.attributes.aSize.needsUpdate=!0,st.attributes.aAlpha.needsUpdate=!0}function rt(C){u=Ti(u+(C||0),0,1)}function ct(C,E){const b=C&&typeof C.x=="number"?C.x:t.position.x,O=C&&typeof C.y=="number"?C.y:t.position.y-1,q=C&&typeof C.z=="number"?C.z:t.position.z;if(o.set(b,O,q),Y.set(b,q,0,0),x=!0,p=0,E&&typeof E.x=="number"&&typeof E.z=="number"){c.set(b,O+1.15,q);const v=E.x,k=E.z,tt=typeof E.y=="number"?E.y+1.2:O+1.2;a.set(v-b,tt-c.y,k-q);const mt=a.length(),bt=Math.min(mt,34);mt>.5&&a.multiplyScalar(bt/mt),s.copy(c).add(a),l.copy(c).lerp(s,.5),l.y+=3+Math.min(4,bt*.08),L=!0,y=!0,w=0,V.visible=!0}else L=!1,y=!1,V.visible=!1}function B(C,E){const b=1-C;E.x=b*b*c.x+2*b*C*l.x+C*C*s.x,E.y=b*b*c.y+2*b*C*l.y+C*C*s.y,E.z=b*b*c.z+2*b*C*l.z+C*C*s.z}const It=[];function Et(C,E){!e||typeof e.on!="function"||(e.on(C,E),It.push([C,E]))}Et("void:pulse",C=>{ct(C?.origin,C?.targetPos),rt(.28)}),Et("weapon:hit",C=>{const E=C?.result||C,b=!!E?.parried,O=E?.point;let q,v,k;O&&typeof O.x=="number"?(q=O.x,v=typeof O.y=="number"?O.y:t.position.y,k=O.z):(t.getWorldPosition(h),t.getWorldDirection(r),q=h.x+r.x*1.9,v=h.y+r.y*1.9,k=h.z+r.z*1.9),b?(Mt(q,v,k,24,1,.88,.45,1,.98,.85,6.2,26,.52),rt(.46)):(Mt(q,v,k,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),rt(.32))}),Et("weapon:broken",()=>{t.getWorldPosition(h),t.getWorldDirection(r),Mt(h.x+r.x*.95,h.y+r.y*.95-.15,h.z+r.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),rt(.65)}),Et("player:damage",()=>{t.getWorldPosition(h),t.getWorldDirection(r),Mt(h.x+r.x*.7,h.y+r.y*.7,h.z+r.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),rt(.75)}),Et("portal:opened",C=>{const E=typeof C?.x=="number"?C.x:0,b=typeof C?.z=="number"?C.z:-24;Mt(E,3.2,b,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),rt(.55)}),Et("void:phase",C=>{const E=C?.index??0;rt(.22+E*.07)});function Ft(C,E,b,O){const q=Ti(C||.016,.001,.05),v=E||0,k=Ti(b?.progression?.voidCorruption??0,0,1),tt=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let mt=1;if(b?.quality==="medium"?mt=.65:b?.quality==="low"&&(mt=.35),S.uniforms.uTime.value=v,S.uniforms.uCorruption.value=k,S.uniforms.uDensity.value=mt,S.uniforms.uPixelRatio.value=tt,O?S.uniforms.uPlayerPos.value.set(O.x,typeof O.y=="number"?O.y:1.72,O.z):t&&S.uniforms.uPlayerPos.value.copy(t.position),x){p+=q;const Ct=Ti(p/g,0,1),nt=1.5+Math.pow(Ct,.72)*72;Y.z=nt,Y.w=Ct<.12?Ct/.12:Math.pow(1-(Ct-.12)/.88,1.45),p>=g&&(x=!1,Y.w=0)}if(y&&L){w+=q;const Ct=Ti(w/M,0,1),nt=Ti(Math.pow(Ct/.72,.82),0,1),it=H.attributes.position;for(let Lt=0;Lt<ns;Lt++){const Wt=Lt*.028,Vt=Ti(nt-Wt,0,1);B(Vt,a);const F=Math.sin(v*7.5-Lt*.55)*.16*(1-Ct*.4),Rt=Math.cos(v*5.2-Lt*.4)*.14,_t=Lt*3;z[_t+0]=a.x+F,z[_t+1]=a.y+Rt+(Ct>.72?Math.sin((Ct-.72)*14)*.25:0),z[_t+2]=a.z-F*.6}it.needsUpdate=!0;const ht=Ct<.1?Ct/.1:Ct>.76?1-(Ct-.76)/.24:1;gt.uniforms.uGlobalAlpha.value=Ti(ht,0,1),gt.uniforms.uPixelRatio.value=tt,b?.progression?.portalOpen?(gt.uniforms.uColor.value.setHex(15244349),gt.uniforms.uTipColor.value.setHex(16773314)):(gt.uniforms.uColor.value.setHex(10406143),gt.uniforms.uTipColor.value.setHex(15911033)),w>=M&&(y=!1,V.visible=!1)}if(Q>0){ut.uniforms.uPixelRatio.value=tt;let Ct=0;const nt=Math.exp(-q*2.8);for(let it=0;it<ai;it++){if($[it]<=0){U[it]=0;continue}if($[it]-=q,$[it]<=0){$[it]=0,U[it]=0;continue}Ct++;const ht=it*3;at[ht+0]*=nt,at[ht+1]=at[ht+1]*nt-6.8*q,at[ht+2]*=nt,ot[ht+0]+=at[ht+0]*q,ot[ht+1]+=at[ht+1]*q,ot[ht+2]+=at[ht+2]*q,U[it]=Ti($[it]/Math.max(.05,vt[it]),0,1)}Q=Ct,st.attributes.position.needsUpdate=!0,st.attributes.aAlpha.needsUpdate=!0,Ct===0&&(xt.visible=!1)}const bt=!b||b.screen==="playing";u>0&&(u=Math.max(0,u-q*1.65));const Ut=u*u,yt=bt?Ut*5.2+(x&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(f+=(yt-f)*Math.min(1,q*14),t){const Ct=n+f;Math.abs(Ct-d)>.02?(t.fov=Ct,d=Ct,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()):Math.abs(f)<=.02&&d!==n&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()),bt&&Ut>.001?(t.rotation.z=Math.sin(v*47)*Ut*.028,m=!0):m&&(t.rotation.z=0,m=!1)}}function G(){u=0,f=0,x=!1,p=0,Y.w=0,y=!1,w=0,L=!1,V.visible=!1;for(let C=0;C<ai;C++)$[C]=0,U[C]=0;Q=0,xt.visible=!1,st.attributes.aAlpha.needsUpdate=!0,S.uniforms.uCorruption.value=0,t&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix(),t.rotation.z=0,m=!1)}function lt(){for(let C=0;C<It.length;C++){const[E,b]=It[C];e&&typeof e.off=="function"&&e.off(E,b)}It.length=0,i.remove(D),i.remove(V),i.remove(xt),A.dispose(),S.dispose(),H.dispose(),gt.dispose(),st.dispose(),ut.dispose()}return{update:Ft,triggerPulseWave:ct,addTrauma:rt,reset:G,dispose:lt}}const Ve=(i,t)=>i+(t-i)*Math.random(),Hr=i=>i[Math.floor(Math.random()*i.length)],U3={slender:{y:3.02,z:.06,near:.6,pose:"CHASE"},rake:{y:.97,z:.62,near:.36,pose:"CHASE"},siren:{y:6.33,z:.1,x:.3,near:2.15,pose:"CHASE"},smile:{y:1.72,z:.12,near:.4,pose:"CHASE"},eyeless:{y:1.72,z:.1,near:.4,pose:"CHASE"}},z3={slender:"presence",rake:"scream",siren:"siren",smile:"laugh",eyeless:"rasp"},N3=["Atrás de você","Volta","Não olha pra cima","Ela está te chamando","Já são dez","Apaga a luz"];function F3(){const i=[[.001,0],[.075,.01],[.085,.07],[.068,.14],[.095,.38],[.115,.5],[.15,.78],[.168,.92],[.14,1.08],[.178,1.26],[.205,1.38],[.17,1.46],[.078,1.53],[.072,1.56],[.1,1.62],[.112,1.71],[.098,1.8],[.05,1.86],[.001,1.875]],t=new Bl(i.map(([s,r])=>new Ot(s,r))),e=new Bi(t.getPoints(70),40);Do(e,(s,r,a)=>{const l=Math.atan2(a,s);return(Math.sin(l*7+r*5)*.5+Math.sin(l*13-r*9+Math.sin(r*6)*2)*.35)*.0085*Math.min(1,r*4)+Math.sin(r*31+l*2)*.003}),e.scale(1.16,1,.8),e.translate(0,-8.78,0);const n=[];for(let s=0;s<=14;s++)n.push([Math.sin(s*.9)*.01,-s*.517,0,.012]);const o=[[-7.235,.082],[-7.62,.176],[-8.02,.16],[-8.42,.098]].map(([s,r],a)=>pt(new mn(r,.011,5,24).rotateX(Math.PI/2+.07*(a-1)).scale(1.17,1,.82).translate(0,s,0),4009760));return Un([pt(e,7234386),pt(we(n,{sides:6}),6968892),...o])}function O3(i){const t=new Float32Array(i*6),e=new Float32Array(i*2),n=new Ee;n.setAttribute("position",new ie(t,3)),n.setAttribute("aGlow",new ie(e,1));const o=new vn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uScale:{value:600}},vertexShader:`attribute float aGlow; varying float vG; uniform float uScale;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vG = aGlow; gl_Position = projectionMatrix * mv; gl_PointSize = max(2.0, 0.055 * uScale / -mv.z); }`,fragmentShader:`varying float vG;
      void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.2, d) * vG; if (a < 0.004) discard; gl_FragColor = vec4(vec3(1.0, 0.82, 0.42) * a * 1.5, a); }`}),s=new jr(n,o);return s.frustumCulled=!1,s.visible=!1,{points:s,pos:t,glow:e,geo:n,mat:o}}function V3({scene:i,camera:t,world:e,creatures:n,eventBus:o,addTrauma:s}){const r={};for(const C of["smile","rake","slender"]){const E=ef(C);E.root.visible=!1,E.root.name=`figure-${C}`,i.add(E.root),r[C]=E}const a=new Ie(F3(),Tn("cloth",{triplanar:1.1,vertexColors:!0,side:$e}));a.visible=!1,a.receiveShadow=!0,i.add(a);const l=9,c=O3(l);i.add(c.points);const h=Array.from({length:l},()=>({x:0,y:0,z:0,level:0,on:!1,wait:Ve(4,30),blink:0})),u=new Kt(1,.78,.55),f=new W,d=new W,m=new W,x=(C,E={})=>o.emit("scare",{sound:C,...E});let p=null,g=70,y=0,w={auto:!0},M=!1,L=-1,R=!1,P=20,T=0,A=0,S=25,D=0,Y=34,z=22,Z=-1,et=[],H="",gt=0;const V={x:0,y:0,z:0,fx:0,fz:-1},ot=(C,E)=>{const b=Math.hypot(C-V.x,E-V.z)||1;return((C-V.x)*V.fx+(E-V.z)*V.fz)/b},at=C=>{C.root.visible=!1},I=(C,E,b,O,q,v="PATROL",k=0,tt=.016)=>{C.root.visible=!0,C.root.position.set(E,e.getHeightAt(E,b),b),C.root.rotation.y=O,C.animate(q,v,k,tt)},$=C=>{p=null,g=C},vt={window:{start(){return x("tap",{x:e.window.x,y:1.8,z:e.window.z}),{seen:0}},run(C,E,b){const O=e.window,q=e.isInsideCabin(V.x,V.z);if(C.out===void 0){if(I(r.smile,O.x+.12,O.z-.5,Math.sin(C.t*.7)*.05,C.t*.35),ot(O.x,O.z)>.93&&q&&t.rotation.x>-.42&&(C.seen+=E),(C.seen>.5||C.t>9&&C.seen===0||!q)&&(C.out=C.t),C.out!==void 0&&C.seen>0){for(const v of e.emitters)v.indoor&&e.lamps.setLit(v,!1);x("sting",{gain:b.scares?.5:.2,rate:1.1}),st=.02,b.player.sanity=Math.max(20,b.player.sanity-8)}}else if(C.t-C.out>.16&&(at(r.smile),C.t-C.out>1.5)){for(const v of e.emitters)v.indoor&&e.lamps.setLit(v,!0);$(40)}}},cross:{start(){const C=Ve(11,15),E=Math.random()<.5?1:-1,b=-V.fz,O=V.fx,q=V.x+V.fx*C,v=V.z+V.fz*C;if(n.solid.blocked(V.x,V.z,q,v))return null;const k=Hr(["rake","smile"]);return x("snap",{x:q+b*7*E,y:.3,z:v+O*7*E}),{g:k,x0:q+b*7.5*E,z0:v+O*7.5*E,x1:q-b*7.5*E,z1:v-O*7.5*E,step:0}},run(C,E){const b=C.t/1.55;if(b>=1){at(r[C.g]),$(Ve(45,80));return}const O=C.x0+(C.x1-C.x0)*b,q=C.z0+(C.z1-C.z0)*b;I(r[C.g],O,q,Math.atan2(C.x1-C.x0,C.z1-C.z0),C.t,"CHASE",8,E),(C.step-=E)<=0&&(C.step=.17,x("stepDirt",{x:O,y:.2,z:q,gain:2.2,rate:1.1}))}},peek:{start(){const C=Math.atan2(V.fx,V.fz)+Ve(-.4,.4),E=V.x+Math.sin(C)*11,b=V.z+Math.cos(C)*11,O=n.solid.cover(E,b,5.5,.2,q=>q.tree&&Math.hypot(q.x-V.x,q.z-V.z)>7&&!n.solid.blocked(V.x,V.z,q.x+(V.x-q.x)*.1,q.z+(V.z-q.z)*.1));return O?{g:Math.random()<.6?"smile":"slender",tree:O,side:Math.random()<.5?1:-1,stare:0,slide:0}:null},run(C,E){const{tree:b}=C,O=Math.hypot(b.x-V.x,b.z-V.z)||1,q=(b.x-V.x)/O,v=(b.z-V.z)/O;ot(b.x,b.z)>.965&&(C.stare+=E),!C.out&&(C.stare>1.3||O<6.2||C.t>16)&&(C.out=!0,x("rustle",{x:b.x,y:.4,z:b.z,gain:1.8})),C.out&&(C.slide+=E*3);const k=(b.r+.1)*C.side*(1-Math.min(1,C.slide)),tt=b.x+q*(b.r+.42)-v*k,mt=b.z+v*(b.r+.42)+q*k;I(r[C.g],tt,mt,Math.atan2(V.x-tt,V.z-mt),C.t*.4),C.slide>1.1&&(at(r[C.g]),$(Ve(40,75)))}},behind:{strong:!0,start(){return x("whisper",{x:V.x-V.fx*1.4,y:V.y,z:V.z-V.fz*1.4,gain:1.4}),{x:0,z:0}},run(C,E,b){if(C.seen===void 0){C.x=V.x-V.fx*2.2,C.z=V.z-V.fz*2.2,C.lx!==void 0&&ot(C.lx,C.lz)>.5?(C.seen=C.t,C.x=V.x+V.fx*1.9,C.z=V.z+V.fz*1.9,x("sting",{gain:.95}),s(.6),b.player.staticIntensity=1,b.player.sanity=Math.max(10,b.player.sanity-12)):(C.lx===void 0||C.t<.4)&&(C.lx=C.x,C.lz=C.z),C.t>7&&(x("breathOut",{x:C.x,y:V.y,z:C.z,gain:3}),$(Ve(50,80)));return}const O=C.t-C.seen;I(r.slender,C.x,C.z,Math.atan2(V.x-C.x,V.z-C.z),C.t*3),r.slender.root.position.y=V.y-2.95,e.lamps.flash(C.x+(V.x-C.x)*.55,V.y-.35,C.z+(V.z-C.z)*.55,u,1.7*(.6+.4*Math.sin(O*70)),6,0),O>.42&&(at(r.slender),$(Ve(80,120)))}},drop:{start(){const C=V.x+V.fx*2.9,E=V.z+V.fz*2.9;return n.solid.blocked(V.x,V.z,C,E,.08,.3)?null:(gt++,x("snap",{x:C,y:6,z:E,gain:1.6}),{x:C,z:E,y:7,v:0,sway:Ve(0,6),hit:!1})},run(C,E,b){C.v-=16*E,C.y+=C.v*E,C.y<0&&(C.y=0,C.hit||(C.hit=!0,x("sting",{gain:b.scares?.7:.25,rate:.92}),x("thud",{x:C.x,y:2,z:C.z}),x("rope",{x:C.x,y:3,z:C.z,gain:1.6,delay:.5}),s(.35)),C.v=Math.abs(C.v)>1?Math.abs(C.v)*.16:0);const O=Math.exp(-C.t*.16);a.visible=!0,a.position.set(C.x,e.getHeightAt(C.x,C.z)+9.25+C.y,C.z),a.rotation.set(Math.sin(C.t*1.25+C.sway)*.05*O,C.sway+Math.sin(C.t*.5)*1.2*O,Math.cos(C.t*1.1)*.06*O);const q=Math.hypot(C.x-V.x,C.z-V.z);C.t>12&&(q>26||ot(C.x,C.z)<.1&&q>7)&&(a.visible=!1,$(Ve(30,60)))}},torches:{start(){const C=e.emitters.filter(E=>E.flame&&E.on&&Math.hypot(E.x-V.x,E.z-V.z)<30).sort((E,b)=>Math.hypot(b.x-V.x,b.z-V.z)-Math.hypot(E.x-V.x,E.z-V.z));return C.length<1?null:(x("riser",{gain:.9}),{near:C,next:1.6})},run(C,E){if(C.next-=E,C.next>0)return;const b=C.near.shift();if(b){e.lamps.setLit(b,!1),et.push({e:b,left:Ve(24,40)}),x("swing",{x:b.x,y:1.6,z:b.z,gain:1.8,rate:.6}),C.next=.75;return}$(Ve(30,55)),Math.random()<.35&&(g=Ve(3,6))}}};function _(C,E){if(p)return!1;const b=vt[C];if(!b||b.strong&&!E.scares)return!1;const O=b.start(E);return O?(p=Object.assign(O,{kind:C,t:0}),H=C,!0):!1}function U(C){const E=C.player.sanity/C.player.maxSanity,b=["cross","peek","peek","torches"];C.progression.shardsCollected>=1&&gt<3&&b.push("drop"),(C.progression.shardsCollected>=2||E<.6)&&b.push("behind"),E<.45&&b.push("behind","cross");for(let O=0;O<4;O++){const q=Hr(b);if(q!==H&&_(q,C))return}g=6}function X(C,E,b){const O=E.player,q=O.sanity/O.maxSanity,v=Math.hypot(O.vx,O.vz),k=e.isInsideCabin(V.x,V.z);if(P-=C,v>2?R=!0:v<.3&&R&&(R=!1,P<=0&&!b&&!k&&(P=Ve(35,80)*(.4+q*.6),T=q<.5?3:2,A=.28)),T>0&&(A-=C)<=0){const tt=3.2+T*.8;x("stepDirt",{x:V.x-V.fx*tt,y:.2,z:V.z-V.fz*tt,gain:2.4}),T--,A=.42}if(q<.55&&(S-=C*(1.6-q)),S<=0){S=Ve(12,26);const tt=Ve(0,6.28);x("whisper",{x:V.x+Math.cos(tt)*1.3,y:V.y,z:V.z+Math.sin(tt)*1.3,gain:.8}),q<.45&&(E.progression.slip=Hr(N3),D=1.5)}if(D>0&&(D-=C)<=0&&(E.progression.slip=""),!b&&!k&&E.inventory.hasFlashlight&&!E.progression.portalOpen&&(Y-=C),Y<=0){const tt=e.getNearestUncollectedShard(V.x,V.z);if(tt&&tt.dist>20){const mt=Math.min(26,tt.dist)/tt.dist,bt=V.x+(tt.x-V.x)*mt,Ut=V.z+(tt.z-V.z)*mt;x("bark",{x:bt,y:.5,z:Ut}),x("bark",{x:bt,y:.5,z:Ut,delay:Ve(.7,1.1)})}Y=Ve(42,75)}if(Z<0&&(z-=C)<=0&&(Z=0,!k&&Math.random()<.4)){const tt=Ve(0,6.28);x("gate",{x:V.x+Math.cos(tt)*14,y:1.5,z:V.z+Math.sin(tt)*14,delay:1.6})}Z>=0&&(Z+=C,E.mood.gust=Math.sin(Math.min(1,Z/5.5)*Math.PI)**1.5,Z>5.5&&(Z=-1,E.mood.gust=0,z=Ve(24,55)));for(let tt=et.length-1;tt>=0;tt--){const mt=et[tt];mt.left-=C,mt.left<=0&&(ot(mt.e.x,mt.e.z)<.2||mt.left<-20)&&(e.lamps.setLit(mt.e,!0),et.splice(tt,1))}}function Q(C,E){const b=E.inventory.flashlightOn&&E.inventory.battery>0;let O=!1;for(let q=0;q<l;q++){const v=h[q],k=Math.hypot(v.x-V.x,v.z-V.z),tt=ot(v.x,v.z);if(v.on)v.blink-=C,v.blink<-.12&&(v.blink=Ve(1.5,6)),(k<13||k>40||tt>.985&&(v.stare+=C)>1.8)&&(v.on=!1,v.wait=Ve(8,34)*(1.2-E.mood.dread*.6));else if(v.level<.01&&(v.wait-=C)<=0){const nt=Math.atan2(V.fx,V.fz)+Ve(-1.1,1.1),it=Ve(17,30);v.x=V.x+Math.sin(nt)*it,v.z=V.z+Math.cos(nt)*it,v.stare=0,v.blink=Ve(1,4),v.on=!n.solid.blocked(V.x,V.z,v.x,v.z,.1,.1)&&Math.hypot(v.x-Tt.CABIN_POS.x,v.z-Tt.CABIN_POS.z)>12,v.wait=v.on?0:.8,v.y=e.getHeightAt(v.x,v.z)+Hr([.45,.6,1.1,1.68,1.7,2.9])}const mt=b?Math.max(0,(tt-.8)/.2):0,bt=v.on&&v.blink>0?Math.min(1,mt*1.3)*Math.exp(-((k*.026)**2)):0;v.level+=(bt-v.level)*Math.min(1,C*14),v.level>.004&&(O=!0);const Ut=k||1,yt=-(v.z-V.z)/Ut*.034,Ct=(v.x-V.x)/Ut*.034;c.pos[q*6]=v.x-yt,c.pos[q*6+1]=v.y,c.pos[q*6+2]=v.z-Ct,c.pos[q*6+3]=v.x+yt,c.pos[q*6+4]=v.y,c.pos[q*6+5]=v.z+Ct,c.glow[q*2]=c.glow[q*2+1]=v.level}c.points.visible=O,O&&(c.geo.attributes.position.needsUpdate=!0,c.geo.attributes.aGlow.needsUpdate=!0,c.mat.uniforms.uScale.value=e.pixelHeight||720)}let st=1;function ut(C,E){let b=1;const O=(q,v)=>{const k=Math.hypot(q-V.x,v-V.z);k<7&&ot(q,v)>.75&&(b=Math.min(b,.05+.95*(k/7)**1.5))};for(const q of n.creatures)q.mesh.visible&&O(q.x,q.z);for(const q of Object.values(r))q.root.visible&&O(q.root.position.x,q.root.position.z);a.visible&&O(a.position.x,a.position.z),st+=(b-st)*Math.min(1,C*(b<st?14:2.5)),E.mood.iris=st}function xt(C,E){const b=C.player;V.x=b.x,V.y=b.y,V.z=b.z;const O=Math.hypot(E.x,E.z)||1;V.fx=E.x/O,V.fz=E.z/O}function Mt(C,E,b){y+=C,xt(E,b);const O=E.mood.hunt>.25;if(X(C,E,O),Q(C,E),ut(C,E),L>0&&!M&&(L-=C)<=0&&(M=_("window",E)),p){p.t+=C,vt[p.kind].run(p,C,E);return}O||!w.auto||e.isInsideCabin(V.x,V.z)||(g-=C*(1+E.progression.shardsCollected*.04+(1-E.player.sanity/100)*.5),g<=0&&U(E))}const rt=1.45;let ct=null;function B(C,E){Ft(),ct={c:C,t:0,yaw:0},E.mood.caught=rt,x("sting",{gain:1.25}),x(z3[C.type],{gain:1.2})}function It(C,E){const{c:b}=ct,O=U3[b.type];ct.t+=C;const q=ct.t;E.mood.caught=Math.max(0,rt-q),t.getWorldPosition(f),m.set(b.x-f.x,0,b.z-f.z),m.lengthSq()<.01&&m.set(V.fx,0,V.fz),m.normalize(),ct.dx===void 0&&(ct.dx=m.x,ct.dz=m.z,t.getWorldDirection(d),ct.from=d.clone()),m.set(ct.dx,0,ct.dz);const v=Math.min(1,q/.14),k=.012+q*.022;d.copy(ct.from).lerp(m,v*v*(3-2*v)).normalize(),d.x+=Math.sin(q*91)*k,d.y+=Math.sin(q*77+1)*k;const tt=O.near*(1+.55*Math.max(0,1-q/.3)-Math.min(.16,q*.11)),mt=Math.atan2(-ct.dx,-ct.dz);b.mesh.visible=!0;const bt=O.x||0;b.mesh.position.set(f.x+ct.dx*(tt+O.z)-ct.dz*bt,f.y-O.y-.03+Math.sin(q*60)*.006,f.z+ct.dz*(tt+O.z)+ct.dx*bt),b.mesh.rotation.y=mt,b._model.setWindup(0),b._model.setHitFlash(0),b._model.setReveal(0),b._model.animate(q*2.4,O.pose,0,C);const Ut=Math.sin(q*83)*Math.sin(q*31)>-.35?1:.1;return e.lamps.flash(f.x+ct.dx*tt*.35,f.y-.22,f.z+ct.dz*tt*.35,u,(b.type==="siren"?1.7:.62)*Ut,7,0),t.rotation.order="YXZ",t.lookAt(f.x+d.x,f.y+d.y,f.z+d.z),t.rotation.z=Math.sin(q*53)*k*1.6,q>=rt?(ct=null,!0):!1}const Et=()=>!!(ct&&ct.t>rt-.3);function Ft(){if(p?.kind==="window")for(const C of e.emitters)C.indoor&&e.lamps.setLit(C,!0);p=null;for(const C of Object.values(r))at(C);a.visible=!1}function G(C=!0){Ft(),ct=null,g=C?70:45;for(const E of et)e.lamps.setLit(E.e,!0);et=[];for(const E of h)E.on=!1,E.level=0,E.wait=Ve(4,30);c.points.visible=!1,C&&(M=!1,L=-1,gt=0,H="",Y=34,P=20,S=25),D=T=0,st=1}const lt=[o.on("item:pickup",C=>{C?.type==="weapon"&&!M&&(L=1.2),C?.type==="shard"&&(g=Math.min(g,Ve(2.5,9)))}),o.on("player:damage",()=>{p&&Ft(),g=Math.max(g,25)})];return{update:Mt,seize:B,hold:It,blackout:Et,reset:G,begin:_,get active(){return p?.kind||(ct?"caught":null)},setAuto:C=>{w.auto=C},dispose:()=>lt.forEach(C=>C())}}function k3({camera:i,world:t,creatures:e,eventBus:n}){const o=Object.keys(oo),s=new W,r=new W,a={x:0,y:0,z:0,left:0},l=new Kt(1,.16,.06),c=(m,x,p)=>n.emit("item:use",{item:m,ok:x,...p}),h={bandage(m,x){const p=m.player;return p.health>=p.maxHealth-1?!1:(p.health=Math.min(p.maxHealth,p.health+x.heal),!0)},pills(m,x){const p=m.player;return p.sanity>=p.maxSanity-2?!1:(p.sanity=Math.min(p.maxSanity,p.sanity+x.calm),p.staticIntensity=0,!0)},bottle(m){return u(.06),t.items.launch("bottle",s,r,Tt.BOTTLE.SPEED,(x,p,g)=>{const y=e.decoy({x,z:g},Tt.BOTTLE.NOISE);n.emit("item:break",{x,y:p,z:g,fooled:y})}),m.player.noiseLevel=Math.max(m.player.noiseLevel,.3),!0},flare(){return a.left>0?!1:(u(-.25),t.items.launch("flare",s,r,4.5,(m,x,p)=>{Object.assign(a,{x:m,y:x+.12,z:p,left:Tt.FLARE.SECONDS}),e.ward(a,Tt.FLARE.RADIUS,Tt.FLARE.SECONDS),n.emit("flare:lit",{x:m,y:x,z:p,seconds:Tt.FLARE.SECONDS})}),!0)},music(m){const x=m.inventory;return x.musicLeft>0||x.musicCooldown>0?!1:(x.musicLeft=Tt.MUSIC.SECONDS,n.emit("music:start",{}),!0)}};function u(m){i.getWorldPosition(s),i.getWorldDirection(r),r.y+=m,r.normalize(),s.addScaledVector(r,.35),s.y-=.12}function f(m,x){const p=x.inventory;if(p.using){const g=p.using;p.using=null,o.includes(g)&&(p.items[g]?h[g](x,oo[g])?(g!=="music"&&p.items[g]--,c(g,!0)):c(g,!1):c(g,!1,{none:!0}))}if(p.musicCooldown>0&&(p.musicCooldown=Math.max(0,p.musicCooldown-m)),p.musicLeft>0&&(p.musicLeft-=m,e.soothe(x.player,Tt.MUSIC.RADIUS,m,x.progression.portalOpen),p.musicLeft<=0&&(p.musicLeft=0,p.musicCooldown=Tt.MUSIC.REWIND,n.emit("music:stop",{}))),a.left>0){a.left-=m;const g=a.left,y=Math.min(1,g/2.5)*Math.min(1,(Tt.FLARE.SECONDS-g)*5),w=.82+.18*Math.sin(g*61)*Math.sin(g*23);t.lamps.flash(a.x,a.y+.25,a.z,l,46*y*w,20,1.6),a.left<=0&&t.items.douse()}t.items.update(m,e.solid)}function d(){a.left=0}return{update:f,reset:d,flare:a}}const B3=1,q3=new URLSearchParams(window.location.search).has("fps"),H3=4.6,G3=.7,W3=110,X3=1,eh="Você não viu o que era.";function Y3(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function yo(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function nh(i){const t=Math.max(0,Math.floor(i||0)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Z3(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function $3(i){if(!i)return"neutral";const t=String(i).toLowerCase();return t==="amber"||t==="shard"||t==="portal"||t==="gold"?"amber":t==="danger"||t==="crimson"||t==="error"||t==="warning"?"danger":t==="lore"||t==="info"?"info":"neutral"}const ih="WASD anda, mouse olha, F lanterna, C agacha, Shift corre, E pega e lê, clique usa o facão, 1 a 5 usa o que tem no bolso, Q solta o pulso, Tab mostra o bolso, Esc para.";function j3(i,t,e={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="",i.innerHTML=`
    <div class="fx-damage" aria-hidden="true"></div>

    <div class="hud-layer is-hidden">
      <div class="hud-task"><b data-role="task"></b><span data-role="count"></span></div>
      <div class="hud-battery" data-role="battery" aria-hidden="true"><i data-role="charge"></i></div>
      <div class="hud-bearing" data-role="bearing" aria-hidden="true">
        <svg viewBox="0 0 24 30"><path d="M2 2.5 L6.5 1 L12.4 15.5 L18.8 0.6 L22 3.2 L13.6 22.8 L12.1 29 L10.4 22.4 Z"/></svg>
      </div>
      <div class="hud-fps${q3?"":" is-hidden"}" data-role="fps-badge"></div>
      <div class="hud-dot" data-role="reticle" aria-hidden="true"></div>
      <svg class="hud-pulse" data-role="pulse-box" viewBox="0 0 60 60" aria-hidden="true">
        <path data-role="pulse-fill" pathLength="1" d="M30 5.5 C43 4.6 55.2 16 54.6 30.4 C54.4 44 43.6 55 29.4 54.6 C15.6 54.4 5 43.4 5.4 29.6 C5.6 16.4 16.4 5.8 31.6 5.2"/>
      </svg>
      <div class="hud-act" data-role="prompt">
        <span data-role="prompt-text"></span>
        <div class="hud-ring"><b data-role="prompt-verb"></b><i>E</i></div>
      </div>
      <ul class="hud-pocket" data-role="pocket">
        ${Object.entries(oo).map(([at,I])=>`<li data-item="${at}" class="is-hidden"><i>${I.key}</i><span>${I.name}</span><b></b></li>`).join("")}
      </ul>
      <div class="hud-body" data-role="vitals">
        ${[["health","vida"],["stamina","fôlego"],["sanity","lucidez"],["blade","facão"]].map(([at,I])=>`<div class="stroke stroke--${at}" data-role="${at}"><span>${I}</span><i><u></u></i></div>`).join("")}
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
            <button id="scares-btn" type="button" aria-pressed="true">Sustos fortes</button>
          </div>
        </div>
      </div>
      <p class="aside">${ih}<br />Melhor de fone, com a luz apagada.</p>
    </section>

    <section class="screen pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 data-role="pause-task">Parado</h2>
      <div class="menu">
        <button id="resume-btn" type="button">Voltar</button>
        <button id="restart-btn" type="button">Começar de novo</button>
        <div data-role="pause-options"></div>
      </div>
      <p class="end-message is-hidden" data-role="forgot"></p>
      <p class="aside">${ih}</p>
    </section>

    <section id="end-overlay" class="screen is-hidden" role="dialog" aria-modal="true" aria-live="assertive">
      <h2 data-role="end-title"></h2>
      <p class="end-message" data-role="end-message"></p>
      <p class="end-tally" data-role="end-tally"></p>
      <div class="menu">
        <button id="wake-btn" type="button">Acordar no poste</button>
        <button id="play-again-btn" type="button">Começar do zero</button>
      </div>
    </section>

    <section class="intro is-hidden" data-role="intro" aria-live="polite">
      <p data-role="intro-line"></p>
      <button type="button" id="skip-intro-btn">Pular</button>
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
  `;const n=at=>i.querySelector(at),o=at=>n(`[data-role="${at}"]`),s={fxDamage:n(".fx-damage"),muteBtn:n("#mute-btn"),hudLayer:n(".hud-layer"),task:o("task"),count:o("count"),battery:o("battery"),charge:o("charge"),bearing:o("bearing"),fpsBadge:o("fps-badge"),pulseBox:o("pulse-box"),pulseFill:o("pulse-fill"),reticle:o("reticle"),prompt:o("prompt"),promptText:o("prompt-text"),promptVerb:o("prompt-verb"),toasts:o("toasts"),titleOverlay:o("title-overlay"),titleOptions:o("title-options"),pauseOverlay:o("pause-overlay"),pauseTask:o("pause-task"),pauseOptions:o("pause-options"),options:o("options"),qualitySelect:n("#quality-select"),startBtn:n("#start-game-btn"),resumeBtn:n("#resume-btn"),restartBtn:n("#restart-btn"),endOverlay:n("#end-overlay"),endTitle:o("end-title"),endMessage:o("end-message"),endTally:o("end-tally"),playAgainBtn:n("#play-again-btn"),wakeBtn:n("#wake-btn"),scaresBtn:n("#scares-btn"),forgot:o("forgot"),intro:o("intro"),introLine:o("intro-line"),skipBtn:n("#skip-intro-btn"),pocket:Object.fromEntries(Object.keys(oo).map(at=>[at,n(`[data-item="${at}"]`)])),pocketList:o("pocket"),loreOverlay:o("lore-overlay"),page:o("page"),loreTitle:o("lore-title"),loreBody:o("lore-body"),loreAside:o("lore-aside"),closeLoreBtn:n("#close-lore-btn")},r=Object.fromEntries(["health","stamina","sanity","blade"].map(at=>{const I=o(at);return[at,{el:I,fill:I.querySelector("u"),value:-1,shown:null,hold:0,low:null}]}));function a(at,I,$,{low:vt=.3,hold:_=1.8,always:U=!1,step:X=.004}={}){Math.abs(I-at.value)>=X&&(at.value>=0&&(at.hold=_),at.value=I,at.fill.style.transform=`scaleX(${I.toFixed(3)})`),at.hold=Math.max(0,at.hold-$);const Q=U||at.hold>0||I<vt;Q!==at.shown&&at.el.classList.toggle("is-shown",at.shown=Q),I<vt!==at.low&&at.el.classList.toggle("is-low",at.low=I<vt)}const l={screen:"",muted:null,quality:"",shards:-1,fps:-1,pulseReady:null,blade:-1,promptText:"",loreKey:"",endSignature:"",behind:null,portal:null,task:"",charge:-1,lamp:null},c=[];let h=0,u=0,f=!1,d=!1,m=-1,x=0,p=null;function g(){if(m++,m>=kr.length){m=-1,s.intro.classList.add("is-hidden");const at=p;p=null,at?.();return}s.introLine.textContent=kr[m],s.introLine.classList.remove("is-in"),s.introLine.offsetWidth,s.introLine.classList.add("is-in"),x=1.9+kr[m].length*.052}function y(at){p=at,m=-1,s.intro.classList.remove("is-hidden"),g()}function w(){p&&(m=kr.length,g())}const M=at=>{if(at.code==="Tab"&&(l.screen==="playing"&&at.preventDefault(),d=at.type==="keydown"),!(at.type!=="keydown"||at.repeat||!p)){if(at.code==="Escape")w();else if(at.code==="Enter"||at.code==="Space"||at.code==="KeyE")g();else return;at.preventDefault(),at.stopPropagation()}};window.addEventListener("keydown",M,!0),window.addEventListener("keyup",M,!0);let L=0;function R(at,I="neutral"){const $=typeof at=="string"?at.trim():"";if(!$)return;for(;c.length>=B3;)c.shift().el.remove();const vt=document.createElement("div");vt.className=`toast toast--${$3(I)}`,vt.textContent=$,s.toasts.appendChild(vt),c.push({el:vt,remaining:H3,leaving:!1})}function P(){for(;c.length>0;)c.pop().el.remove()}function T(at){if(c.length===0)return;const I=Math.min(Math.max(at||0,0),.25);for(let $=c.length-1;$>=0;$-=1){const vt=c[$];vt.remaining-=I,!vt.leaving&&vt.remaining<=G3&&(vt.leaving=!0,vt.el.classList.add("is-leaving")),vt.remaining<=0&&(vt.el.remove(),c.splice($,1))}}function A(at,I){if(l.screen!==at){if(l.screen=at,s.titleOverlay.classList.toggle("is-hidden",at!=="title"),s.toasts.classList.toggle("is-hidden",at!=="playing"),s.hudLayer.classList.toggle("is-hidden",at!=="playing"),s.pauseOverlay.classList.toggle("is-hidden",at!=="paused"),s.endOverlay.classList.toggle("is-hidden",at!=="gameover"&&at!=="victory"),at==="title")s.titleOptions.appendChild(s.options);else if(at==="paused"){s.pauseOptions.appendChild(s.options);const $=Tt.MEMORY-(I.progression?.memory??Tt.MEMORY);s.forgot.classList.toggle("is-hidden",$<1),s.forgot.textContent=`Você já esqueceu ${Pu.slice(0,$).join(", ")}.`}at==="title"&&(P(),l.endSignature="")}if(at==="gameover"||at==="victory"){const $=I.progression||{},vt=`${at}|${I.deathReason||""}|${$.deaths}|${$.memory}|${$.remembered.length}|${Math.floor(I.elapsed||0)}`;if(l.endSignature!==vt){l.endSignature=vt;const _=at==="victory",U=$.shardsCollected??0;s.endOverlay.classList.toggle("is-gameover",!_);const X=_?A_($):null,Q=!_&&$.memory<1;s.endTitle.textContent=_?X.title:Q?"Você ficou":"Você morreu",s.endMessage.textContent=_?X.text:Q?`${I.deathReason||eh}
Você acorda no poste e não lembra o que veio fazer. Então senta e espera alguém passar.`:I.deathReason||eh,s.endTally.textContent=_?`Levou ${nh(I.elapsed)}. ${$.deaths?`Morreu ${$.deaths} ${$.deaths>1?"vezes":"vez"}.`:"Sem morrer nenhuma vez."}`:`Durou ${nh(I.elapsed)}. Achou ${U} de ${Tt.TOTAL_SHARDS}.${Q?"":` Vai acordar sem lembrar ${Pu[Tt.MEMORY-$.memory-1]}.`}`,s.wakeBtn.classList.toggle("is-hidden",_||Q),s.playAgainBtn.textContent=_?"Jogar outra vez":"Começar do zero"}}}function S(at,I){if(!I)return;const $=Math.min(Math.max(at||0,0),.25),vt=I.screen||"title",_=I.player||{},U=I.inventory||{},X=I.combat||{},Q=I.progression||{};A(vt,I),I.quality&&l.quality!==I.quality&&(l.quality=I.quality,s.qualitySelect.value=I.quality);const st=!!I.muted;l.muted!==st&&(l.muted=st,s.muteBtn.setAttribute("aria-pressed",String(st)),s.muteBtn.textContent=st?"Som desligado":"Som ligado");const ut=(I.mood?.caught||0)>0;ut!==l.caught&&i.classList.toggle("is-caught",l.caught=ut),l.scares!==I.scares&&(l.scares=I.scares,s.scaresBtn.setAttribute("aria-pressed",String(I.scares)),s.scaresBtn.textContent=I.scares?"Sustos fortes":"Sustos leves"),p&&(x-=$)<=0&&g();const xt=Q.activeLore,Mt=xt?`${xt.title||""}|${xt.body||""}`:"";if(l.loreKey!==Mt){l.loreKey=Mt;const yt=!!xt;if(s.loreOverlay.classList.toggle("is-hidden",!yt),yt){s.loreTitle.textContent=xt.title||"",s.loreBody.textContent=xt.body||"";const Ct=s.page.parentElement,nt=xt.poster;if(Ct.classList.toggle("page--poster",!!nt),s.loreAside.textContent=xt.aside||"",nt){const it=Jh(760,nt);s.page.width=it.width,s.page.height=it.height,s.page.getContext("2d").drawImage(it,0,0)}else E_(s.page,Ct.offsetWidth||480,Ct.offsetHeight||320,(xt.body||"").length)}}const rt=vt==="playing",ct=yo((_.sanity??100)/(_.maxSanity||100)),B=yo((_.health??100)/(_.maxHealth||100)),It=rt?yo((_.damageFlash??0)*.6+(B<.35?(.35-B)*.95:0)):0;if(s.fxDamage.style.opacity=It.toFixed(3),h>0&&(h=Math.max(0,h-$),h===0&&s.reticle.classList.remove("is-hit")),T($),!rt)return;const Et=Math.max(0,Math.min(Tt.TOTAL_SHARDS,Q.shardsCollected??0));l.shards!==Et&&(l.shards=Et,s.count.textContent=Et?`${Et} de ${Tt.TOTAL_SHARDS}`:"");const Ft=Q.slip?Q.slip:Q.portalOpen?"Corra pro arco":U.hasFlashlight||Et?"Ache os dez pedaços do arco":"Entre no casebre";l.task!==Ft&&(l.task=Ft,s.task.textContent=Ft,Q.slip||(s.pauseTask.textContent=Ft));const G=U.items||{};let lt=!1;for(const yt in oo){const Ct=G[yt]||0,it=(yt!=="music"?"":U.musicLeft>0?"tocando":U.musicCooldown>0?`${Math.ceil(U.musicCooldown)}s`:"")||(Ct>1?String(Ct):"");if(Ct&&(lt=!0),l[yt]===`${Ct}|${it}`)continue;const ht=(l[yt]||"0|").split("|")[0]!==String(Ct);l[yt]=`${Ct}|${it}`,s.pocket[yt].classList.toggle("is-hidden",!Ct),s.pocket[yt].lastElementChild.textContent=it,ht&&(u=5)}u=Math.max(0,u-$);const C=lt&&(u>0||d||U.musicLeft>0);C!==f&&s.pocketList.classList.toggle("is-shown",f=C);const E=Y3((X.nearestShardBearing??0)*X3),b=Math.max(-1,Math.min(1,E/(Math.PI*.5)));s.bearing.style.transform=`translate3d(${(b*W3).toFixed(1)}px, 0, 0) rotate(${(-b*38).toFixed(1)}deg)`;const O=Math.abs(E)>Math.PI*.5;l.behind!==O&&s.bearing.classList.toggle("is-behind",l.behind=O);const q=!!Q.portalOpen;if(l.portal!==q&&s.bearing.classList.toggle("is-portal",l.portal=q),L-=$,L<=0){L=.25;const yt=Math.max(0,Math.round(I.fps??0));l.fps!==yt&&(l.fps=yt,s.fpsBadge.textContent=`${yt} fps`)}const v=Math.max(0,X.pulseCooldown??0),k=v<=.02;k||(s.pulseFill.style.strokeDashoffset=yo(v/Tt.PULSE_COOLDOWN).toFixed(3)),l.pulseReady!==k&&s.pulseBox.classList.toggle("is-cooling",!(l.pulseReady=k)),a(r.health,B,$,{low:.5,hold:4}),a(r.stamina,yo((_.stamina??100)/(_.maxStamina||100)),$,{low:.35,hold:.7}),a(r.sanity,ct,$,{low:.45,hold:2.5,step:.02});const tt=!!U.hasFlashlight;l.lamp!==tt&&s.battery.classList.toggle("is-hidden",!(l.lamp=tt));const mt=Math.ceil(yo((U.battery??0)/Tt.FLASHLIGHT_MAX_BATTERY)*20)/20;l.charge!==mt&&(l.charge=mt,s.charge.style.transform=`scaleX(${mt})`,s.battery.classList.toggle("is-low",mt<.25));const bt=U.hasWeapon?yo((U.weaponDurability??0)/Tt.WEAPON_MAX_DURABILITY):1;a(r.blade,bt,$,{low:.21,hold:3});const Ut=xt?"":Z3(Q.activePrompt);l.promptText!==Ut&&(l.promptText=Ut,s.prompt.classList.toggle("is-ready",Ut!==""),s.reticle.classList.toggle("is-interactive",Ut!==""),Ut&&(s.promptText.textContent=Ut,s.promptVerb.textContent=Ut.split(" ")[0]))}const D=()=>e.onStart?.(),Y=()=>e.onResume?.(),z=()=>e.onRestart?.(),Z=()=>e.onRestart?.(),et=()=>e.onMuteToggle?.(),H=()=>e.onCloseLore?.(),gt=at=>e.onQualityChange?.(at.target.value);s.startBtn.addEventListener("click",D),s.resumeBtn.addEventListener("click",Y),s.restartBtn.addEventListener("click",z),s.playAgainBtn.addEventListener("click",Z),s.wakeBtn.addEventListener("click",()=>e.onWake?.()),s.scaresBtn.addEventListener("click",()=>e.onScaresToggle?.()),s.skipBtn.addEventListener("click",w),s.introLine.addEventListener("click",g),s.muteBtn.addEventListener("click",et),s.closeLoreBtn.addEventListener("click",H),s.qualitySelect.addEventListener("change",gt);const V=[];t&&typeof t.on=="function"&&((I,$)=>{const vt=t.on(I,$);typeof vt=="function"?V.push(vt):typeof t.off=="function"&&V.push(()=>t.off(I,$))})("weapon:hit",()=>{h=.18,s.reticle.classList.add("is-hit")});function ot(){window.removeEventListener("keydown",M,!0),window.removeEventListener("keyup",M,!0),s.startBtn.removeEventListener("click",D),s.resumeBtn.removeEventListener("click",Y),s.restartBtn.removeEventListener("click",z),s.playAgainBtn.removeEventListener("click",Z),s.muteBtn.removeEventListener("click",et),s.closeLoreBtn.removeEventListener("click",H),s.qualitySelect.removeEventListener("change",gt);for(const at of V)at();V.length=0,P(),i.innerHTML=""}return{update:S,showToast:R,playIntro:y,endIntro:w,dispose:ot}}const K3=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ba=`
  uniform sampler2D tDepth;
  uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv) {
    float z = texture2D(tDepth, uv).r;
    vec4 p = uInvProj * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,J3=`
  #include <packing>
  varying vec2 vUv;
  ${ba}
  uniform mat4 uProj; uniform vec2 uRes; uniform float uTime; uniform float uFrame;
  uniform sampler2D tMoonShadow; uniform mat4 uMoonMat; uniform float uMoonOn; uniform vec3 uMoonCol;
  uniform sampler2D tSpotShadow; uniform mat4 uSpotMat; uniform float uSpotShadowOn;
  uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform vec3 uSpotCol; uniform vec2 uSpotCos;
  uniform vec4 uLampP[4]; uniform vec3 uLampC[4];
  uniform vec4 uPulse; uniform float uCorruption;
  uniform float uMist; uniform int uSteps; uniform float uAO;
  ${Xl}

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
`,Q3=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx;
  ${ba}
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
`,tw=`
  varying vec2 vUv; uniform sampler2D tColor; uniform mat4 uReproj; uniform float uShutter; uniform vec2 uRes;
  ${ba}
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
`,ew=`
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
`,nw=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uPx; uniform float uGain;
  void main() {
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += (texture2D(tSrc, vUv + vec2(uPx.x, 0)).rgb + texture2D(tSrc, vUv - vec2(uPx.x, 0)).rgb
        + texture2D(tSrc, vUv + vec2(0, uPx.y)).rgb + texture2D(tSrc, vUv - vec2(0, uPx.y)).rgb) * 2.0;
    c += texture2D(tSrc, vUv + uPx).rgb + texture2D(tSrc, vUv - uPx).rgb
       + texture2D(tSrc, vUv + uPx * vec2(1, -1)).rgb + texture2D(tSrc, vUv + uPx * vec2(-1, 1)).rgb;
    gl_FragColor = vec4(c / 16.0 * uGain, 1.0);
  }
`,iw=`
  varying vec2 vUv;
  ${ba}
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
`,w0={high:{samples:4,steps:18,ao:1,half:.5},medium:{samples:2,steps:12,ao:1,half:.4},low:{samples:0,steps:7,ao:0,half:.3}};function ow(i){const t=new Nl,e=new ha(-1,1,1,-1,0,1),n=new Ie(new bn(2,2));n.frustumCulled=!1,t.add(n);const o=(I,$)=>new vn({vertexShader:K3,fragmentShader:I,uniforms:$,depthTest:!1,depthWrite:!1,blending:gi}),s=new Fi(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0;const r={tDepth:{value:null},uInvProj:{value:new ee},uCamWorld:{value:new ee}},a=o(J3,{...r,uProj:{value:new ee},uRes:{value:new Ot},uTime:Be.uTime,uPulse:Be.uPulse,uCorruption:Be.uCorruption,uFrame:{value:0},tMoonShadow:{value:s},uMoonMat:{value:new ee},uMoonOn:{value:0},uMoonCol:{value:new Kt},tSpotShadow:{value:s},uSpotMat:{value:new ee},uSpotShadowOn:{value:0},uSpotPos:{value:new W},uSpotDir:{value:new W(0,0,-1)},uSpotCol:{value:new Kt(0,0,0)},uSpotCos:{value:new Ot(.9,.95)},uLampP:{value:Array.from({length:4},()=>new Te)},uLampC:{value:Array.from({length:4},()=>new W)},uMist:{value:1},uSteps:{value:16},uAO:{value:1}}),l=o(Q3,{...r,tSrc:{value:null},uPx:{value:new Ot}}),c=o(ew,{tSrc:{value:null},uPx:{value:new Ot},uFirst:{value:0}}),h=o(nw,{tSrc:{value:null},uPx:{value:new Ot},uGain:{value:1}});h.blending=Ui,h.transparent=!0;const u=o(tw,{...r,tColor:{value:null},uReproj:{value:new ee},uShutter:{value:1},uRes:{value:new Ot}}),f=o(iw,{...r,tColor:{value:null},tScatter:{value:null},tBloom:{value:null},uTime:Be.uTime,uCorruption:Be.uCorruption,uExposure:{value:1},uFear:{value:0},uHurt:{value:0},uSharp:{value:.35},uRes:{value:new Ot}});let d=w0.high,m=null,x=null,p=null,g=null,y=[],w=2,M=2,L=0;const R=(I,$)=>new vi(Math.max(2,Math.floor(I)),Math.max(2,Math.floor($)),{type:Vi,depthBuffer:!1});function P(){for(const I of[m,x,p,g,...y])I&&(I.depthTexture?.dispose(),I.dispose());y=[]}function T(){P(),m=new vi(w,M,{type:Vi,samples:d.samples}),m.depthTexture=new Ul(w,M,Oi),x=R(w*d.half,M*d.half),p=R(w*d.half,M*d.half),g=R(w,M);for(let I=1;I<=4;I++)y.push(R(w/2**I,M/2**I));a.uniforms.uSteps.value=d.steps,a.uniforms.uAO.value=d.ao,f.uniforms.uRes.value.set(w,M),u.uniforms.uRes.value.set(w,M)}function A(I,$){I=Math.max(2,Math.floor(I)),$=Math.max(2,Math.floor($)),!(I===w&&$===M&&m)&&(w=I,M=$,T())}function S(I){d=w0[I]||w0.high,m&&T()}function D(I,$){n.material=I,i.setRenderTarget($),i.render(t,e)}const Y=new W,z=new W,Z=new ee,et=new ee,H=new W(1e9,0,0),gt=new W;let V=0,ot=1/60;function at(I,$,vt){const _=i.autoClear;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(m),i.autoClear=!0,i.render(I,$),i.shadowMap.autoUpdate=!1,i.autoClear=!1;const{moon:U,spot:X,lamps:Q,fear:st,hurt:ut,exposure:xt,mist:Mt}=vt;r.tDepth.value=m.depthTexture,r.uInvProj.value.copy($.projectionMatrixInverse),r.uCamWorld.value.copy($.matrixWorld);const rt=a.uniforms;rt.uProj.value.copy($.projectionMatrix),rt.uRes.value.set(x.width,x.height),rt.uFrame.value=L=(L+1)%8,rt.uMist.value=Mt;const ct=U.castShadow&&U.shadow.map;rt.uMoonOn.value=ct?1:0,rt.tMoonShadow.value=ct?ct.texture:s,rt.uMoonMat.value.copy(U.shadow.matrix),rt.uMoonCol.value.copy(U.color).multiplyScalar(U.intensity*.2);const B=X&&X.visible&&X.intensity>.01;if(rt.uSpotCol.value.setRGB(0,0,0),B){X.getWorldPosition(Y),X.target.getWorldPosition(z),rt.uSpotPos.value.copy(Y),rt.uSpotDir.value.copy(z).sub(Y).normalize(),rt.uSpotCol.value.copy(X.color).multiplyScalar(X.intensity*.012),rt.uSpotCos.value.set(Math.cos(X.angle),Math.cos(X.angle*(1-X.penumbra)));const lt=X.castShadow&&X.shadow.map;rt.uSpotShadowOn.value=lt?1:0,rt.tSpotShadow.value=lt?lt.texture:s,rt.uSpotMat.value.copy(X.shadow.matrix)}for(let lt=0;lt<4;lt++){const C=Q[lt];rt.uLampP.value[lt].set(C.position.x,C.position.y,C.position.z,C.userData.haze),rt.uLampC.value[lt].set(C.color.r,C.color.g,C.color.b).multiplyScalar(C.intensity*.0013)}D(a,x),$.getWorldPosition(Y),$.getWorldDirection(z);const It=Y.distanceToSquared(H)>4||z.dot(gt)<.7,Et=performance.now();ot+=(Math.min(.1,Math.max(.004,(Et-V)/1e3))-ot)*.08,V=Et,Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse);const Ft=u.uniforms;Ft.uReproj.value.copy($.matrixWorld).multiply($.projectionMatrixInverse).premultiply(It?Z:et),Ft.uShutter.value=Math.min(1.6,1/60/ot),Ft.tColor.value=m.texture,et.copy(Z),H.copy(Y),gt.copy(z),D(u,g),l.uniforms.tSrc.value=x.texture,l.uniforms.uPx.value.set(1/x.width,1/x.height),D(l,p);for(let lt=0;lt<y.length;lt++){const C=lt===0?g:y[lt-1];c.uniforms.tSrc.value=C.texture,c.uniforms.uPx.value.set(1/C.width,1/C.height),c.uniforms.uFirst.value=lt===0?1:0,D(c,y[lt])}for(let lt=y.length-1;lt>0;lt--){h.uniforms.tSrc.value=y[lt].texture;const C=lt===y.length-1?2:1;h.uniforms.uPx.value.set(C/y[lt].width,C/y[lt].height),h.uniforms.uGain.value=lt===y.length-1?1.7:1,D(h,y[lt-1])}const G=f.uniforms;G.tColor.value=g.texture,G.tScatter.value=p.texture,G.tBloom.value=y[0].texture,G.uFear.value=st,G.uHurt.value=ut,G.uExposure.value=xt,D(f,null),i.shadowMap.autoUpdate=!0,i.autoClear=_}return{render:at,setSize:A,setQuality:S,dispose(){P();for(const I of[a,l,u,c,h,f])I.dispose()}}}const Bs=1/60,sw=.05,oh=4;function De(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function Ci(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function rw(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root");if(!i||!t)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:t}}function aw(){const{canvas:i,uiRoot:t}=rw(),e=r2(),n=_u("high"),o=new ov({canvas:i,antialias:!1,powerPreference:"high-performance"});o.toneMapping=zi,o.shadowMap.type=rh,o.outputColorSpace=nn,o.setSize(window.innerWidth,window.innerHeight);const s=new Nl,r=new Dn(72,window.innerWidth/Math.max(1,window.innerHeight),.05,420);r.rotation.order="YXZ",s.add(r);const a=Number(new URLSearchParams(window.location.search).get("tex"))||1,l=B_(s,e,n.quality,o,a),c=ow(o),h=mM(s,l,e),u=TM(r,s,i,e),f=L3(e);f.setFlames(l.emitters.filter(v=>v.flame));const d=D3(s,r,e),m=k3({camera:r,world:l,creatures:h,eventBus:e}),x=V3({scene:s,camera:r,world:l,creatures:h,eventBus:e,addTrauma:d.addTrauma});function p(v){const k=Object.prototype.hasOwnProperty.call(Tt.QUALITY_PRESETS,v)?v:"high",tt=Tt.QUALITY_PRESETS[k];n.quality=k,c.setQuality(k),o.shadowMap.enabled=!!tt.shadows,o.shadowMap.needsUpdate=!0,l.setQuality(tt),u.setShadows(!!tt.shadows),w()}let g=1,y=!1;function w(){const v=Tt.QUALITY_PRESETS[n.quality]||Tt.QUALITY_PRESETS.high;o.setPixelRatio(Math.min(window.devicePixelRatio||1,v.pixelRatio)*g),o.setSize(window.innerWidth,Math.max(1,window.innerHeight)),c.setSize(i.width,i.height),l.pixelHeight=i.height}o.shadowMap.enabled=!!Tt.QUALITY_PRESETS[n.quality].shadows,l.registerSpotShadow(u.flashlight),w();const M=new W(Tt.SPAWN_POS.x,Tt.PLAYER.EYE_HEIGHT,Tt.SPAWN_POS.z),L=new W(0,0,-1),R=new W(0,5.2,6);let P=0,T=0,A=0,S=performance.now(),D=0,Y=!1,z=!1,Z=0,et=!1,H=new URLSearchParams(window.location.search).has("freeze"),gt=60,V=-3;function ot(){const v=n.player,k=Math.cos(v.pitch);M.set(v.x,v.y,v.z),L.set(-Math.sin(v.yaw)*k,Math.sin(v.pitch),-Math.cos(v.yaw)*k)}function at(v){const k=-.9+Math.sin(v*.21)*.1,tt=38.4+Math.cos(v*.17)*.1,mt=l.getHeightAt(k,tt)+1.62+Math.sin(v*.9)*.012;r.position.set(k,mt,tt);const bt=r.aspect>1.2?-1.7:.6;R.set(bt+Math.sin(v*.33)*.1+Math.sin(v*1.3)*.02,2.35+Math.cos(v*.27)*.08,28),r.lookAt(R),r.rotation.order="YXZ",M.set(k,mt,tt)}function I(){if(!(!i||typeof i.requestPointerLock!="function"))try{const v=i.requestPointerLock();v&&typeof v.catch=="function"&&v.catch(()=>{})}catch{}}function $(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function vt(){const v=n.quality,k=n.muted,tt=_u(v);n.screen="playing",n.quality=v,n.muted=k,n.elapsed=0,n.deathReason="",Object.assign(n.stats,tt.stats),Object.assign(n.player,tt.player),Object.assign(n.inventory,tt.inventory),Object.assign(n.combat,tt.combat),Object.assign(n.progression,tt.progression),Object.assign(n.mood,tt.mood),Et.clear(),T=0,A=0,D=0,l.reset(),h.reset(),d.reset(),m.reset(),x.reset(),u.setTaken(!1),u.reset(n),u.setPosition(Tt.SPAWN_POS.x,Tt.SPAWN_POS.z,0,.05),ot(),l.update(0,P,n,M)}function _(){if(n.screen!=="gameover"||n.progression.memory<1)return;const v=n.player;Object.assign(v,{health:v.maxHealth,stamina:v.maxStamina,sanity:75,killer:null,sirenRumble:0}),Object.assign(n.mood,{dread:0,hunt:0,gust:0,caught:0}),n.inventory.battery=Math.max(35,n.inventory.battery),n.inventory.hasWeapon&&(n.inventory.weaponDurability=Math.max(2,n.inventory.weaponDurability)),n.inventory.musicLeft=0,n.deathReason="",n.screen="playing",A=0,h.scatter(),m.reset(),x.reset(!1),u.setTaken(!1),u.reset(n),u.setPosition(Tt.SPAWN_POS.x,Tt.SPAWN_POS.z,0,.05),ot(),l.update(0,T,n,M),I(),e.emit("game:wake",{memory:n.progression.memory}),ct.showToast(Ru[Tt.MEMORY-n.progression.memory-1]||"O poste. De novo.")}function U(){const v=n.progression;n.mood.caught=0,n.screen="gameover",v.deaths++,v.memory=Math.max(0,v.memory-1),$(),e.emit("game:gameover",{reason:n.deathReason,memory:v.memory})}function X(){if(!z){z=!0;try{f.init(),f.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",T=0,A=0,D=0,u.update(.016,T,n,l,h),u.setPosition(Tt.SPAWN_POS.x,Tt.SPAWN_POS.z,0,.05),ot(),l.update(0,T,n,M),I(),n.progression.intro=!0,ct.playIntro(()=>{n.progression.intro=!1,ct.showToast("Tem uma casa ali. Com luz acesa.")}),e.emit("game:start",{quality:n.quality})):n.screen==="paused"&&Q()}finally{z=!1}}}function Q(){n.screen==="paused"&&(n.screen="playing",A=0,S=performance.now(),I(),e.emit("game:resume",{}))}function st(){if(!Y){Y=!0;try{f.init(),f.setMuted(n.muted),vt(),I(),e.emit("game:restart",{quality:n.quality}),ct.showToast("De novo aqui.")}finally{Y=!1}}}const ut=()=>{f.init(),f.setMuted(n.muted)};window.addEventListener("pointerdown",ut,{once:!0}),window.addEventListener("keydown",ut,{once:!0});function xt(){n.muted=!n.muted,f.setMuted(n.muted),e.emit("audio:toggle",{muted:n.muted})}function Mt(){n.progression.activeLore&&(n.progression.activeLore=null,e.emit("lore:close",{}))}function rt(v){p(v),e.emit("quality:change",{quality:n.quality})}const ct=j3(t,e,{onStart:X,onResume:Q,onRestart:st,onQualityChange:rt,onMuteToggle:xt,onCloseLore:Mt,onWake:_,onScaresToggle:()=>{n.scares=!n.scares}}),B=[];function It(v,k){B.push(e.on(v,k))}const Et=new Set,Ft=(v,k)=>{Et.has(v)||!Lu[v]||(Et.add(v),ct.showToast(Lu[v],k))};let G=0;It("item:pickup",v=>{if(!v)return;if(v.type==="pocket"){Ft(v.kind);return}const k=Tt.TOTAL_SHARDS-(v.shardsCollected??n.progression.shardsCollected),tt={flashlight:"Funciona. F liga e desliga.",weapon:"Cego, mas serve. Clique pra golpear.",whetstone:"Pronto. Mais cinco golpes.",battery:"Pilha.",shard:k===9?"É um pedaço do arco. Faltam nove. Q mostra o que tem em volta.":[8,6,5,3,2].includes(k)?`Faltam ${["","","dois","três","","cinco","seis","","oito"][k]}.`:""}[v.type];tt&&ct.showToast(tt)}),It("item:use",v=>{v.full?ct.showToast("Não cabe mais no bolso."):!v.ok&&v.item==="music"&&!v.none?ct.showToast("A corda ainda está presa. Espera um pouco."):!v.ok&&!v.none&&v.item==="bandage"?ct.showToast("Não estou sangrando."):!v.ok&&!v.none&&v.item==="pills"&&ct.showToast("Agora não. Guarda.")}),It("item:break",v=>{v.fooled&&!Et.has("fooled")&&(Et.add("fooled"),ct.showToast("Foi atrás do barulho."))}),It("memory:lost",v=>ct.showToast(Ru[Tt.MEMORY-v.left-1],"danger")),It("creature:remember",v=>{n.progression.remembered.includes(v.who)||n.progression.remembered.push(v.who),ct.showToast(S_[v.who]),setTimeout(()=>n.screen==="playing"&&ct.showToast(b_[v.who]),5200)}),It("siren:call",()=>Ft("siren")),It("cabin:knock",()=>Ft("knock")),It("scare",v=>{v.sound!=="bark"||v.delay||(G++,Ft(G>3?"bark2":"bark"))}),It("weapon:broken",()=>{ct.showToast("Quebrou. Preciso de uma pedra de amolar.","danger")}),It("void:phase",v=>{const k=["","O chão está abrindo.","Tem coisa caindo do céu. Devagar.","Ele sabe que falta um."][v?.index??n.progression.voidPhaseIndex];k&&ct.showToast(k)}),It("portal:opened",()=>{ct.showToast("O arco acendeu. Corre.","danger")}),It("lore:open",()=>{$()}),It("lore:close",()=>{n.progression.activeLore=null}),It("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",$())}),It("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",A=0)}),It("game:start",()=>{!z&&n.screen==="title"&&X()}),It("game:restart",()=>{Y||st()}),It("game:victory",()=>{n.screen="victory",$()});function lt(){const v=window.innerWidth,k=Math.max(1,window.innerHeight);r.aspect=v/k,r.updateProjectionMatrix(),w(),H&&E()}window.addEventListener("resize",lt),at(0),l.update(0,0,n,M),u.update(.016,0,n,l,h),ct.update(0,n);const C={moon:l.lights.moon,lamps:l.lights.pool,spot:u.flashlight,fear:0,hurt:0,exposure:1,mist:1};function E(){const v=n.player,k=n.screen==="playing"||n.screen==="paused",tt=k?Math.max(0,1-v.sanity/55)*.55:0;C.fear=Math.min(1,Math.max(tt,k?(v.staticIntensity||0)*.8:0)),C.hurt=k?Math.min(1,(v.damageFlash||0)*.7+Math.max(0,.35-v.health/100)):0,C.exposure=x.blackout()?0:1.18-(k?n.mood.dread*.1:0),c.render(s,r,C),l.afterRender(),n.drawCalls=o.info.render.calls}function b(v){if(n.screen==="title"){P+=v,at(P),u.update(v,P,n,l,h),l.update(v,P,n,M),d.update(v,P,n,M),f.update(v,P,n);return}if(n.screen==="paused"){P+=v,f.update(v,P,n);return}if(n.screen!=="playing"){P+=v,u.update(v,P,n,l,h),l.update(v,P,n,M),d.update(v,P,n,M),f.update(v,P,n);return}if(n.progression.intro){P+=v,l.update(v,P,n,M),d.update(v,P,n,M),f.update(v,P,n);return}if(n.mood.caught>0){T+=v;const k=x.hold(v,n);l.update(v,T,n,M),f.update(v,T,n),k&&U();return}if(n.progression.activeLore!==null){const k=n.inventory.battery,tt=n.inventory.flashlightOn,mt=n.combat.pulseCooldown,bt=n.combat.swingCooldown;u.update(v,T,n,l,h),n.inventory.battery=k,n.inventory.flashlightOn=tt,n.combat.pulseCooldown=mt,n.combat.swingCooldown=bt,f.update(v,T,n);return}if(T+=v,n.elapsed=T,u.update(v,T,n,l,h),n.screen==="playing")if(ot(),h.update(v,T,n,M,L),m.update(v,n),n.player.health<=0){n.player.health=0,n.deathReason||(n.deathReason="Ele chegou antes.");const k=h.creatures.find(tt=>tt.id===n.player.killer);k&&n.scares?(u.setTaken(!0),x.seize(k,n)):U()}else{const k=n.player.sirenRumble||0;k>.35&&k>D+.14&&d.addTrauma((k-.25)*.24),D=k,x.update(v,n,L)}l.update(v,T,n,M),d.update(v,T,n,M),f.update(v,T,n,h.creatures)}function O(v){if(et||(Z=requestAnimationFrame(O),H))return;const k=Math.max(0,(v-S)*.001);if(S=v,k>5e-4&&k<1){const bt=1/k;if(gt=gt*.9+bt*.1,n.fps=Math.round(gt),V+=k,!y&&V>1.2){V=0;const Ut=gt<50?g*.88:gt>58.5?g*1.05:g,yt=Math.min(1,Math.max(.5,Ut));Math.abs(yt-g)>.02&&(g=yt,w())}}const tt=Math.min(k,sw);A+=tt;let mt=0;for(;A>=Bs&&mt<oh;)b(Bs),A-=Bs,mt++;mt===oh&&(A=0),E(),ct.update(tt,n)}window.render_game_to_text=()=>{const v=n.player,k=n.progression,tt=dl(k.shardsCollected),mt={screen:n.screen,elapsed:De(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:De(v.x),y:De(v.y),z:De(v.z),yaw:Ci(v.yaw),pitch:Ci(v.pitch),health:De(v.health),stamina:De(v.stamina),sanity:De(v.sanity),isCrouching:!!v.isCrouching,isSprinting:!!v.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,items:{...n.inventory.items},battery:De(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:Ci(n.combat.swingCooldown),swingProgress:Ci(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:Ci(n.combat.pulseCooldown),pulseActiveTimer:Ci(n.combat.pulseActiveTimer),nearestShardBearing:Ci(n.combat.nearestShardBearing)},progression:{shardsCollected:k.shardsCollected,totalShards:k.totalShards,voidPhaseIndex:k.voidPhaseIndex??tt.index,voidPhaseName:k.voidPhaseName||tt.name,portalOpen:!!k.portalOpen,activePrompt:k.activePrompt?.label||null,hasActiveLore:!!k.activeLore,memory:k.memory,remembered:[...k.remembered]},director:{phase:h.director.phase,dread:De(h.director.dread),hunters:h.director.hunters},scare:x.active,stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:De(n.stats.distanceWalked)},monsters:h.creatures.map(bt=>({id:bt.id,type:bt.type,state:bt.state,dist:De(bt.distanceToPlayer),x:De(bt.x),z:De(bt.z),aware:De(bt.aware),friend:bt.friend,revealed:bt.revealedTimer>0,isWindingUp:!!bt.isWindingUp}))};return JSON.stringify(mt)},window.advanceTime=(v=1e3/60,k=!0)=>{const tt=Number.isFinite(v)&&v>0?v:16.666666666666668,mt=Math.max(1,Math.round(tt/(1e3/60)));for(let bt=0;bt<mt;bt++)b(Bs);k&&E(),ct.update(mt*Bs,n)},window.__VOID_DEBUG__={audio:()=>f.inspect(),freeze(v=!0){H=v,y=v,v&&(g=1,w())},triangles:()=>o.info.render.triangles,scene:s,teleportPlayer(v,k,tt=0,mt=0){return u.setPosition(v,k,tt,mt),ot(),l.update(0,T,n,M),E(),ct.update(0,n),{x:De(n.player.x),y:De(n.player.y),z:De(n.player.z),yaw:Ci(n.player.yaw),pitch:Ci(n.player.pitch)}},setExternalInput(v){u.setExternalInput(v)},getWorldInfo(){return{interactables:l.interactables.map(v=>({id:v.id,type:v.type,label:v.label,x:De(v.x),y:De(v.y),z:De(v.z),collected:!!v.collected,...v.shardName?{shardName:v.shardName}:{}})),landmarks:Tt.LANDMARKS,portalPos:Tt.PORTAL_POS}},collectShard(v,k=!0){const tt=l.consumeInteractable(v,n);return k&&(l.update(0,T,n,M),E(),ct.update(0,n)),tt},placeCreatureNearPlayer(v,k=2){const tt=h.creatures,mt=tt.find(Lt=>Lt.type===v&&Lt.state!=="FLEEING")||tt.find(Lt=>Lt.type===v)||tt[0];if(!mt)return null;const bt=n.player,Ut=-Math.sin(bt.yaw),yt=-Math.cos(bt.yaw),Ct=Number.isFinite(k)?k:2,nt=ze.clamp(bt.x+Ut*Ct,-130,Tt.WORLD_HALF-5),it=ze.clamp(bt.z+yt*Ct,-130,Tt.WORLD_HALF-5),ht=l.getHeightAt(nt,it);return mt.x=nt,mt.z=it,mt.y=ht,mt.state="STALK",mt.staggerTimer=0,mt.fleeTimer=0,mt.windupTimer=0,mt.isWindingUp=!1,mt.attackCooldown=1.25,mt.distanceToPlayer=Math.hypot(bt.x-nt,bt.z-it),mt._yaw=Math.atan2(bt.x-nt,bt.z-it),mt.mesh&&(mt.mesh.position.set(nt,ht,it),mt.mesh.rotation.y=mt._yaw,mt.mesh.visible=!0),E(),{id:mt.id,type:mt.type,state:mt.state,x:De(nt),z:De(it),dist:De(mt.distanceToPlayer)}},isolate(v){let k=0;for(const tt of h.creatures)tt.id!==v&&(tt.x=-118+k%7*3,tt.z=118+Math.floor(k/7)*4,tt._homeX=tt.x,tt._homeZ=tt.z,tt.state="PATROL",tt.aware=0,k++);h.director.turn("build"),h.director.grace=0},putCreature(v,k,tt,mt="PATROL",bt=!0){const Ut=h.creatures.find(yt=>yt.id===v);return Object.assign(Ut,{x:k,z:tt,state:mt,aware:mt==="PATROL"?0:1,attackCooldown:0,staggerTimer:0,fleeTimer:0}),Ut._homeX=Ut._goalX=Ut._knownX=k,Ut._homeZ=Ut._goalZ=Ut._knownZ=tt,Ut._wait=60,Ut._time=Ut._lost=Ut._nerve=0,Ut._yaw=Math.atan2(n.player.x-k,n.player.z-tt)+(bt?0:Math.PI),mt!=="PATROL"&&(Ut._knownX=n.player.x,Ut._knownZ=n.player.z),!0},creature(v){const k=h.creatures.find(tt=>tt.id===v);return{x:De(k.x),z:De(k.z),state:k.state,aware:De(k.aware),hp:k.hp,friend:k.friend,dist:De(Math.hypot(k.x-n.player.x,k.z-n.player.z))}},reachable(v,k){const tt={x:0,z:0};for(let mt=0;mt<16;mt++){const bt=mt/16*Math.PI*2,Ut=v+Math.cos(bt)*1.3,yt=k+Math.sin(bt)*1.3;if(tt.x=Ut,tt.z=yt,h.solid.push(tt,Tt.PLAYER.RADIUS),Math.hypot(tt.x-Ut,tt.z-yt)<.05)return!0}return!1},isCollected:v=>!!l.interactables.find(k=>k.id===v)?.collected,sightline:(v,k)=>h.solid.exposure(v,k,n.player.x,n.player.z),give(v,k=1){n.inventory.items[v]=k},scare(v){return ot(),x.update(1e-4,n,L),x.begin(v,n)},autoScares:v=>x.setAuto(v),set(v,k){const tt=v.split("."),mt=tt.pop();tt.reduce((bt,Ut)=>bt[Ut],n)[mt]=k},forceDamage(v){const k=Math.max(0,Number(v)||0);return n.player.health=Math.max(0,n.player.health-k),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),e.emit("player:damage",{amount:k,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",U()),ct.update(0,n),E(),{health:De(n.player.health),screen:n.screen}},setWeaponDurability(v){const k=n.inventory.maxDurability||Tt.WEAPON_MAX_DURABILITY,tt=Math.max(0,Math.min(k,Math.floor(Number(v)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=tt,ct.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:k}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function q(){if(!et){et=!0,Z&&cancelAnimationFrame(Z),window.removeEventListener("resize",lt),window.removeEventListener("beforeunload",q);for(const v of B)v();B.length=0,u.dispose(),d.dispose(),f.dispose(),ct.dispose(),c.dispose(),o.dispose()}}window.addEventListener("beforeunload",q),E(),S=performance.now(),Z=requestAnimationFrame(O)}async function lw(){const i=document.getElementById("boot"),t=i?.querySelector("[data-progress]");try{await F2(e=>t?.style.setProperty("transform",`scaleX(${e.toFixed(3)})`)),aw(),i&&(i.classList.add("is-done"),setTimeout(()=>i.remove(),1e3))}catch(e){if(console.error(e),i){i.textContent="Não foi possível abrir a floresta neste navegador.";const n=document.createElement("small");n.textContent="O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.",i.appendChild(n)}}}requestAnimationFrame(()=>setTimeout(lw,0));
