(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bl="170",kf=0,ec=1,Bf=2,oh=1,sh=2,Ri=3,so=0,Pn=1,$e=2,gi=0,ds=1,Ui=2,nc=3,ic=4,rh=5,bo=100,qf=101,Hf=102,Gf=103,Wf=104,Xf=200,ah=201,Yf=202,Zf=203,S0=204,Qr=205,$f=206,jf=207,Kf=208,Jf=209,Qf=210,td=211,ed=212,nd=213,id=214,b0=0,A0=1,E0=2,vs=3,T0=4,C0=5,R0=6,P0=7,lh=0,od=1,sd=2,zi=0,rd=1,ad=2,ld=3,cd=4,ud=5,hd=6,fd=7,oc="attached",dd="detached",ch=300,xs=301,_s=302,L0=303,I0=304,aa=306,Js=1e3,ti=1001,D0=1002,Bn=1003,pd=1004,cr=1005,Rn=1006,Aa=1007,Ii=1008,vi=1009,uh=1010,hh=1011,Qs=1012,Al=1013,Oi=1014,kn=1015,Vi=1016,El=1017,Tl=1018,Ms=1020,fh=35902,dh=1021,ph=1022,Sn=1023,mh=1024,gh=1025,ps=1026,ys=1027,Cl=1028,la=1029,vh=1030,Rl=1031,Pl=1033,Gr=33776,Wr=33777,Xr=33778,Yr=33779,U0=35840,z0=35841,N0=35842,F0=35843,O0=36196,V0=37492,k0=37496,B0=37808,q0=37809,H0=37810,G0=37811,W0=37812,X0=37813,Y0=37814,Z0=37815,$0=37816,j0=37817,K0=37818,J0=37819,Q0=37820,tl=37821,Zr=36492,el=36494,nl=36495,xh=36283,il=36284,ol=36285,sl=36286,md=3200,gd=3201,_h=0,vd=1,Pi="",nn="srgb",As="srgb-linear",ca="linear",Ue="srgb",Oo=7680,sc=519,xd=512,_d=513,Md=514,Mh=515,yd=516,wd=517,Sd=518,bd=519,rc=35044,ac="300 es",Di=2e3,ta=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const Ws=Math.PI/180,ws=180/Math.PI;function ro(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Ll(i,t){return(i%t+t)%t}function Ad(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function Ed(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Td(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Cd(i,t=1){return t-Math.abs(Ll(i,t*2)-t)}function Rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Id(i,t){return i+Math.random()*(t-i)}function Dd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(lc=i);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*Ws}function Nd(i){return i*ws}function Fd(i){return(i&i-1)===0&&i!==0}function Od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),m=r((n-t)/2);switch(o){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:Ws,RAD2DEG:ws,generateUUID:ro,clamp:sn,euclideanModulo:Ll,mapLinear:Ad,inverseLerp:Ed,lerp:Xs,damp:Td,pingpong:Cd,smoothstep:Rd,smootherstep:Pd,randInt:Ld,randFloat:Id,randFloatSpread:Dd,seededRandom:Ud,degToRad:zd,radToDeg:Nd,isPowerOfTwo:Fd,ceilPowerOfTwo:Od,floorPowerOfTwo:Vd,setQuaternionFromProperEuler:kd,normalize:An,denormalize:is};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,o,s,r,a,l,c){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c)}set(t,e,n,o,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=o[0],p=o[3],g=o[6],y=o[1],S=o[4],_=o[7],L=o[2],C=o[5],R=o[8];return s[0]=r*v+a*y+l*L,s[3]=r*p+a*S+l*C,s[6]=r*g+a*_+l*R,s[1]=c*v+h*y+u*L,s[4]=c*p+h*S+u*C,s[7]=c*g+h*_+u*R,s[2]=f*v+d*y+m*L,s[5]=f*p+d*S+m*C,s[8]=f*g+d*_+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+o*s*c-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*s,d=c*s-r*l,m=e*u+n*f+o*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(o*c-h*n)*v,t[2]=(a*n-o*r)*v,t[3]=f*v,t[4]=(h*e-o*l)*v,t[5]=(o*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new xe;function yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){const i=tr("canvas");return i.style.display="block",i}const cc={};function Hs(i){i in cc||(cc[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Hd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],hc=[.2126,.7152,.0722],fc=[.3127,.329],dc=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[As]:{primaries:uc,whitePoint:fc,transfer:ca,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:hc,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:uc,whitePoint:fc,transfer:Ue,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:hc,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let Vo;class Wd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vo===void 0&&(Vo=tr("canvas")),Vo.width=t.width,Vo.height=t.height;const n=Vo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xd=0;class wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Ta(o[r].image)):s.push(Ta(o[r]))}else s=Ta(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;class vn extends Es{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=ti,o=ti,s=Rn,r=Ii,a=Sn,l=vi,c=vn.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ro(),this.name="",this.source=new wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case D0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case D0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ch;vn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,o=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(d+1)/2,L=(g+1)/2,C=(h+f)/4,R=(u+v)/4,T=(m+p)/4;return S>_&&S>L?S<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(S),o=C/n,s=R/n):_>L?_<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),n=C/o,s=T/o):L<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(L),n=R/s,o=T/s),this.set(n,o,s,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new vn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends Zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sh extends vn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends vn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],c=n[o+1],h=n[o+2],u=n[o+3];const f=s[r+0],d=s[r+1],m=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let p=1-a;const g=l*f+c*d+h*m+u*v,y=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const L=Math.sqrt(S),C=Math.atan2(L,g*y);p=Math.sin(p*C)/L,a=Math.sin(a*C)/L}const _=a*y;if(l=l*p+f*_,c=c*p+d*_,h=h*p+m*_,u=u*p+v*_,p===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],h=n[o+3],u=s[r],f=s[r+1],d=s[r+2],m=s[r+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(o/2),u=a(s/2),f=l(n/2),d=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-o)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-o)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+o*c-s*l,this._y=o*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-o*a,this._w=r*h-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*o+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=o*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*n),h=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=o+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new G,mc=new Wn;class ei{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(s,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),hr.subVectors(this.max,Ls),ko.subVectors(t.a,Ls),Bo.subVectors(t.b,Ls),qo.subVectors(t.c,Ls),Yi.subVectors(Bo,ko),Zi.subVectors(qo,Bo),uo.subVectors(ko,qo);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-uo.z,uo.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,uo.z,0,-uo.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-uo.y,uo.x,0];return!Ra(e,ko,Bo,qo,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,ko,Bo,qo,hr))?!1:(fr.crossVectors(Yi,Zi),e=[fr.x,fr.y,fr.z],Ra(e,ko,Bo,qo,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,ur=new ei,ko=new G,Bo=new G,qo=new G,Yi=new G,Zi=new G,uo=new G,Ls=new G,hr=new G,fr=new G,ho=new G;function Ra(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ho.fromArray(i,s);const a=o.x*Math.abs(ho.x)+o.y*Math.abs(ho.y)+o.z*Math.abs(ho.z),l=t.dot(ho),c=e.dot(ho),h=n.dot(ho);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jd=new ei,Is=new G,Pa=new G;class qn{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Is,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Pa)),this.expandByPoint(Is.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new G,La=new G,dr=new G,$i=new G,Ia=new G,pr=new G,Da=new G;class Il{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){La.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(La);const s=t.distanceTo(e)*.5,r=-this.direction.dot(dr),a=$i.dot(this.direction),l=-$i.dot(dr),c=$i.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*l-a,f=r*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(La).addScaledVector(dr,f),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),o=wi.dot(wi)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,o=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,o=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,o,s){Ia.subVectors(e,t),pr.subVectors(n,t),Da.crossVectors(Ia,pr);let r=this.direction.dot(Da),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$i.subVectors(this.origin,t);const l=a*this.direction.dot(pr.crossVectors($i,pr));if(l<0)return null;const c=a*this.direction.dot(Ia.cross($i));if(c<0||l+c>r)return null;const h=-a*$i.dot(Da);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,o,s,r,a,l,c,h,u,f,d,m,v,p){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c,h,u,f,d,m,v,p)}set(t,e,n,o,s,r,a,l,c,h,u,f,d,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=o,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Ho.setFromMatrixColumn(t,0).length(),s=1/Ho.setFromMatrixColumn(t,1).length(),r=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=r*h,d=r*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-r*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Jd)}lookAt(t,e,n){const o=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ji.crossVectors(n,On),ji.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ji.crossVectors(n,On)),ji.normalize(),mr.crossVectors(On,ji),o[0]=ji.x,o[4]=mr.x,o[8]=On.x,o[1]=ji.y,o[5]=mr.y,o[9]=On.y,o[2]=ji.z,o[6]=mr.z,o[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],S=n[7],_=n[11],L=n[15],C=o[0],R=o[4],T=o[8],E=o[12],w=o[1],U=o[5],Y=o[9],k=o[13],Z=o[2],it=o[6],F=o[10],mt=o[14],q=o[3],ot=o[7],Tt=o[11],P=o[15];return s[0]=r*C+a*w+l*Z+c*q,s[4]=r*R+a*U+l*it+c*ot,s[8]=r*T+a*Y+l*F+c*Tt,s[12]=r*E+a*k+l*mt+c*P,s[1]=h*C+u*w+f*Z+d*q,s[5]=h*R+u*U+f*it+d*ot,s[9]=h*T+u*Y+f*F+d*Tt,s[13]=h*E+u*k+f*mt+d*P,s[2]=m*C+v*w+p*Z+g*q,s[6]=m*R+v*U+p*it+g*ot,s[10]=m*T+v*Y+p*F+g*Tt,s[14]=m*E+v*k+p*mt+g*P,s[3]=y*C+S*w+_*Z+L*q,s[7]=y*R+S*U+_*it+L*ot,s[11]=y*T+S*Y+_*F+L*Tt,s[15]=y*E+S*k+_*mt+L*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15];return m*(+s*l*u-o*c*u-s*a*f+n*c*f+o*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*r*f-o*r*d+o*c*h-s*l*h)+p*(+e*c*u-e*a*d-s*r*u+n*r*d+s*a*h-n*c*h)+g*(-o*a*h-e*l*u+e*a*f+o*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],y=u*p*c-v*f*c+v*l*d-a*p*d-u*l*g+a*f*g,S=m*f*c-h*p*c-m*l*d+r*p*d+h*l*g-r*f*g,_=h*v*c-m*u*c+m*a*d-r*v*d-h*a*g+r*u*g,L=m*u*l-h*v*l-m*a*f+r*v*f+h*a*p-r*u*p,C=e*y+n*S+o*_+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=y*R,t[1]=(v*f*s-u*p*s-v*o*d+n*p*d+u*o*g-n*f*g)*R,t[2]=(a*p*s-v*l*s+v*o*c-n*p*c-a*o*g+n*l*g)*R,t[3]=(u*l*s-a*f*s-u*o*c+n*f*c+a*o*d-n*l*d)*R,t[4]=S*R,t[5]=(h*p*s-m*f*s+m*o*d-e*p*d-h*o*g+e*f*g)*R,t[6]=(m*l*s-r*p*s-m*o*c+e*p*c+r*o*g-e*l*g)*R,t[7]=(r*f*s-h*l*s+h*o*c-e*f*c-r*o*d+e*l*d)*R,t[8]=_*R,t[9]=(m*u*s-h*v*s-m*n*d+e*v*d+h*n*g-e*u*g)*R,t[10]=(r*v*s-m*a*s+m*n*c-e*v*c-r*n*g+e*a*g)*R,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*d-e*a*d)*R,t[12]=L*R,t[13]=(h*v*o-m*u*o+m*n*f-e*v*f-h*n*p+e*u*p)*R,t[14]=(m*a*o-r*v*o-m*n*l+e*v*l+r*n*p-e*a*p)*R,t[15]=(r*u*o-h*a*o+h*n*l-e*u*l-r*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+n,h*l-o*r,0,c*l-o*a,h*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,f=s*c,d=s*h,m=s*u,v=r*h,p=r*u,g=a*u,y=l*c,S=l*h,_=l*u,L=n.x,C=n.y,R=n.z;return o[0]=(1-(v+g))*L,o[1]=(d+_)*L,o[2]=(m-S)*L,o[3]=0,o[4]=(d-_)*C,o[5]=(1-(f+g))*C,o[6]=(p+y)*C,o[7]=0,o[8]=(m+S)*R,o[9]=(p-y)*R,o[10]=(1-(f+v))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Ho.set(o[0],o[1],o[2]).length();const r=Ho.set(o[4],o[5],o[6]).length(),a=Ho.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],si.copy(this);const c=1/s,h=1/r,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Di){const l=this.elements,c=2*s/(e-t),h=2*s/(n-o),u=(e+t)/(e-t),f=(n+o)/(n-o);let d,m;if(a===Di)d=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===ta)d=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Di){const l=this.elements,c=1/(e-t),h=1/(n-o),u=1/(r-s),f=(e+t)*c,d=(n+o)*h;let m,v;if(a===Di)m=(r+s)*u,v=-2*u;else if(a===ta)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ho=new G,si=new ee,Kd=new G(0,0,0),Jd=new G(1,1,1),ji=new G,mr=new G,On=new G,gc=new ee,vc=new Wn;class an{constructor(t=0,e=0,n=0,o=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],u=o[2],f=o[6],d=o[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qd=0;const xc=new G,Go=new Wn,Si=new ee,gr=new G,Ds=new G,tp=new G,ep=new Wn,_c=new G(1,0,0),Mc=new G(0,1,0),yc=new G(0,0,1),wc={type:"added"},np={type:"removed"},Wo={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Ne extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new G,e=new an,n=new Wn,o=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ee},normalMatrix:{value:new xe}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ds,gr,this.up):Si.lookAt(gr,Ds,this.up),this.quaternion.setFromRotationMatrix(Si),o&&(Si.extractRotation(o.matrixWorld),Go.setFromRotationMatrix(Si),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=o,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ne.DEFAULT_UP=new G(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new G,bi=new G,za=new G,Ai=new G,Xo=new G,Yo=new G,Sc=new G,Na=new G,Fa=new G,Oa=new G,Va=new Te,ka=new Te,Ba=new Te;class ci{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ri.subVectors(t,e),o.cross(ri);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ri.subVectors(o,e),bi.subVectors(n,e),za.subVectors(t,e);const r=ri.dot(ri),a=ri.dot(bi),l=ri.dot(za),c=bi.dot(bi),h=bi.dot(za),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(r*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return Va.setScalar(0),ka.setScalar(0),Ba.setScalar(0),Va.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Va,s.x),r.addScaledVector(ka,s.y),r.addScaledVector(Ba,s.z),r}static isFrontFacing(t,e,n,o){return ri.subVectors(n,e),bi.subVectors(t,e),ri.cross(bi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ri.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return ci.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Xo.subVectors(o,n),Yo.subVectors(s,n),Na.subVectors(t,n);const l=Xo.dot(Na),c=Yo.dot(Na);if(l<=0&&c<=0)return e.copy(n);Fa.subVectors(t,o);const h=Xo.dot(Fa),u=Yo.dot(Fa);if(h>=0&&u<=h)return e.copy(o);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Xo,r);Oa.subVectors(t,s);const d=Xo.dot(Oa),m=Yo.dot(Oa);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Yo,a);const p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Sc.subVectors(s,o),a=(u-h)/(u-h+(d-m)),e.copy(o).addScaledVector(Sc,a);const g=1/(p+v+f);return r=v*g,a=f*g,e.copy(n).addScaledVector(Xo,r).addScaledVector(Yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},vr={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Ae.workingColorSpace){if(t=Ll(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=qa(r,s,t+1/3),this.g=qa(r,s,t),this.b=qa(r,s,t-1/3)}return Ae.toWorkingColorSpace(this,o),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ae.fromWorkingColorSpace(yn.copy(this),t),Math.round(sn(yn.r*255,0,255))*65536+Math.round(sn(yn.g*255,0,255))*256+Math.round(sn(yn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(yn.copy(this),e);const n=yn.r,o=yn.g,s=yn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=nn){Ae.fromWorkingColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,o=yn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(vr);const n=Xs(Ki.h,vr.h,e),o=Xs(Ki.s,vr.s,e),s=Xs(Ki.l,vr.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Kt;Kt.NAMES=Ah;let ip=0;class Ts extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ro(),this.name="",this.blending=ds,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S0,this.blendDst=Qr,this.blendEquation=bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==so&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==S0&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==bo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Po extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Li=op();function op(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,o[l]=24,o[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,o[l]=-c-1,o[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,o[l]=13,o[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,o[l]=24,o[l|256]=24):(n[l]=31744,n[l|256]=64512,o[l]=13,o[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function sp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=sn(i,-65504,65504),Li.floatView[0]=i;const t=Li.uint32View[0],e=t>>23&511;return Li.baseTable[e]+((t&8388607)>>Li.shiftTable[e])}function rp(i){const t=i>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[t]+(i&1023)]+Li.exponentTable[t],Li.floatView[0]}const ap={toHalfFloat:sp,fromHalfFloat:rp},Je=new G,xr=new Vt;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),o=An(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),o=An(o,this.array),s=An(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Eh extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Th extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lp=0;const $n=new ee,Ha=new Ne,Zo=new G,Vn=new ei,Us=new ei,dn=new G;class Ee extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?Th:Eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new xe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,o=e.count;n<o;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Vn.min,Us.min),Vn.expandByPoint(dn),dn.addVectors(Vn.max,Us.max),Vn.expandByPoint(dn)):(Vn.expandByPoint(Us.min),Vn.expandByPoint(Us.max))}Vn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)dn.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(dn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(t,c),dn.add(Zo)),o=Math.max(o,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new G,l[T]=new G;const c=new G,h=new G,u=new G,f=new Vt,d=new Vt,m=new Vt,v=new G,p=new G;function g(T,E,w){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(U),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(U),a[T].add(v),a[E].add(v),a[w].add(v),l[T].add(p),l[E].add(p),l[w].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,E=y.length;T<E;++T){const w=y[T],U=w.start,Y=w.count;for(let k=U,Z=U+Y;k<Z;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const S=new G,_=new G,L=new G,C=new G;function R(T){L.fromBufferAttribute(o,T),C.copy(L);const E=a[T];S.copy(E),S.sub(L.multiplyScalar(L.dot(E))).normalize(),_.crossVectors(C,E);const U=_.dot(l[T])<0?-1:1;r.setXYZW(T,S.x,S.y,S.z,U)}for(let T=0,E=y.length;T<E;++T){const w=y[T],U=w.start,Y=w.count;for(let k=U,Z=U+Y;k<Z;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const o=new G,s=new G,r=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(o,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(o[l]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const c in o){const h=o[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new ee,fo=new Il,_r=new qn,Ac=new G,Mr=new G,yr=new G,wr=new G,Ga=new G,Sr=new G,Ec=new G,br=new G;class Ie extends Ne{constructor(t=new Ee,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Ga.fromBufferAttribute(u,t),r?Sr.addScaledVector(Ga,h):Sr.addScaledVector(Ga.sub(e),h))}e.add(Sr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),fo.copy(t.ray).recast(t.near),!(_r.containsPoint(fo.origin)===!1&&(fo.intersectSphere(_r,Ac)===null||fo.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(bc.copy(s).invert(),fo.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&fo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fo)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=f.length;m<v;m++){const p=f[m],g=r[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,L=S;_<L;_+=3){const C=a.getX(_),R=a.getX(_+1),T=a.getX(_+2);o=Ar(this,g,t,n,c,h,u,C,R,T),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){const y=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);o=Ar(this,r,t,n,c,h,u,y,S,_),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=f.length;m<v;m++){const p=f[m],g=r[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,L=S;_<L;_+=3){const C=_,R=_+1,T=_+2;o=Ar(this,g,t,n,c,h,u,C,R,T),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){const y=p,S=p+1,_=p+2;o=Ar(this,r,t,n,c,h,u,y,S,_),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function cp(i,t,e,n,o,s,r,a){let l;if(t.side===Pn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===so,a),l===null)return null;br.copy(a),br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function Ar(i,t,e,n,o,s,r,a,l,c){i.getVertexPosition(a,Mr),i.getVertexPosition(l,yr),i.getVertexPosition(c,wr);const h=cp(i,t,e,n,Mr,yr,wr,Ec);if(h){const u=new G;ci.getBarycoord(Ec,Mr,yr,wr,u),o&&(h.uv=ci.getInterpolatedAttribute(o,a,l,c,u,new Vt)),s&&(h.uv1=ci.getInterpolatedAttribute(s,a,l,c,u,new Vt)),r&&(h.normal=ci.getInterpolatedAttribute(r,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new G,materialIndex:0};ci.getNormal(Mr,yr,wr,f.normal),h.face=f,h.barycoord=u}return h}class Ye extends Ee{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,o,r,2),m("x","z","y",1,-1,t,n,-e,o,r,3),m("x","y","z",1,-1,t,e,n,o,s,4),m("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(v,p,g,y,S,_,L,C,R,T,E){const w=_/R,U=L/T,Y=_/2,k=L/2,Z=C/2,it=R+1,F=T+1;let mt=0,q=0;const ot=new G;for(let Tt=0;Tt<F;Tt++){const P=Tt*U-k;for(let X=0;X<it;X++){const dt=X*w-Y;ot[v]=dt*y,ot[p]=P*S,ot[g]=Z,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[p]=0,ot[g]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(X/R),u.push(1-Tt/T),mt+=1}}for(let Tt=0;Tt<T;Tt++)for(let P=0;P<R;P++){const X=f+P+it*Tt,dt=f+P+it*(Tt+1),x=f+(P+1)+it*(Tt+1),z=f+(P+1)+it*Tt;l.push(X,dt,z),l.push(dt,x,z),q+=6}a.addGroup(d,q,E),d+=q,f+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function En(i){const t={};for(let e=0;e<i.length;e++){const n=Ss(i[e]);for(const o in n)t[o]=n[o]}return t}function up(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const hp={clone:Ss,merge:En};var fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Rh extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new G,Tc=new Vt,Cc=new Vt;class Dn extends Rh{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Cc),e.subVectors(Cc,Tc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $o=-90,jo=1;class pp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Dn($o,jo,t,e);o.layers=this.layers,this.add(o);const s=new Dn($o,jo,t,e);s.layers=this.layers,this.add(s);const r=new Dn($o,jo,t,e);r.layers=this.layers,this.add(r);const a=new Dn($o,jo,t,e);a.layers=this.layers,this.add(a);const l=new Dn($o,jo,t,e);l.layers=this.layers,this.add(l);const c=new Dn($o,jo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,o),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ph extends vn{constructor(t,e,n,o,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,o,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mp extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new Ph(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ye(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:gi});s.uniforms.tEquirect.value=e;const r=new Ie(o,s),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Rn),new pp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}const Wa=new G,gp=new G,vp=new xe;class wo{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Wa.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wa),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vp.getNormalMatrix(t),o=this.coplanarPoint(Wa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const po=new qn,Er=new G;class ua{constructor(t=new wo,e=new wo,n=new wo,o=new wo,s=new wo,r=new wo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],h=o[5],u=o[6],f=o[7],d=o[8],m=o[9],v=o[10],p=o[11],g=o[12],y=o[13],S=o[14],_=o[15];if(n[0].setComponents(l-s,f-c,p-d,_-g).normalize(),n[1].setComponents(l+s,f+c,p+d,_+g).normalize(),n[2].setComponents(l+r,f+h,p+m,_+y).normalize(),n[3].setComponents(l-r,f-h,p-m,_-y).normalize(),n[4].setComponents(l-a,f-u,p-v,_-S).normalize(),e===Di)n[5].setComponents(l+a,f+u,p+v,_+S).normalize();else if(e===ta)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(t){return po.center.set(0,0,0),po.radius=.7071067811865476,po.applyMatrix4(t.matrixWorld),this.intersectsSphere(po)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(Er.x=o.normal.x>0?t.max.x:t.min.x,Er.y=o.normal.y>0?t.max.y:t.min.y,Er.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lh(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function xp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}class bn extends Ee{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const y=g*f-r;for(let S=0;S<c;S++){const _=S*u-s;m.push(_,-y,0),v.push(0,0,1),p.push(S/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const S=y+c*g,_=y+c*(g+1),L=y+1+c*(g+1),C=y+1+c*g;d.push(S,_,C),d.push(_,L,C)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const x1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,N1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,O1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,W1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,K1=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:_p,alphahash_pars_fragment:Mp,alphamap_fragment:yp,alphamap_pars_fragment:wp,alphatest_fragment:Sp,alphatest_pars_fragment:bp,aomap_fragment:Ap,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Ip,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Vp,color_pars_vertex:kp,color_vertex:Bp,common:qp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:$p,colorspace_pars_fragment:jp,envmap_fragment:Kp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Qp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:hm,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:om,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:vm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:Mm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Am,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Im,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:zm,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Vm,normal_vertex:km,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:$m,dithering_fragment:jm,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:o1,skinning_pars_vertex:s1,skinning_vertex:r1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:u1,tonemapping_pars_fragment:h1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:v1,background_vert:x1,background_frag:_1,backgroundCube_vert:M1,backgroundCube_frag:y1,cube_vert:w1,cube_frag:S1,depth_vert:b1,depth_frag:A1,distanceRGBA_vert:E1,distanceRGBA_frag:T1,equirect_vert:C1,equirect_frag:R1,linedashed_vert:P1,linedashed_frag:L1,meshbasic_vert:I1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:z1,meshmatcap_vert:N1,meshmatcap_frag:F1,meshnormal_vert:O1,meshnormal_frag:V1,meshphong_vert:k1,meshphong_frag:B1,meshphysical_vert:q1,meshphysical_frag:H1,meshtoon_vert:G1,meshtoon_frag:W1,points_vert:X1,points_frag:Y1,shadow_vert:Z1,shadow_frag:$1,sprite_vert:j1,sprite_frag:K1},Yt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},pi={basic:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:En([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:En([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:En([Yt.points,Yt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:En([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:En([Yt.common,Yt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:En([Yt.sprite,Yt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:En([Yt.common,Yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:En([Yt.lights,Yt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};pi.physical={uniforms:En([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Tr={r:0,b:0,g:0},mo=new an,J1=new ee;function Q1(i,t,e,n,o,s,r){const a=new Kt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function v(y){let S=!1;const _=m(y);_===null?g(a,l):_&&_.isColor&&(g(_,1),S=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,S){const _=m(S);_&&(_.isCubeTexture||_.mapping===aa)?(h===void 0&&(h=new Ie(new Ye(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ss(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),mo.copy(S.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(mo)),h.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Ue,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ie(new bn(2,2),new xn({name:"BackgroundMaterial",uniforms:Ss(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,S){y.getRGB(Tr,Ch(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),l=S,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:v,addToRenderList:p}}function tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(w,U,Y,k,Z){let it=!1;const F=u(k,Y,U);s!==F&&(s=F,c(s.object)),it=d(w,k,Y,Z),it&&m(w,k,Y,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(it||r)&&(r=!1,_(w,U,Y,k),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,U,Y){const k=Y.wireframe===!0;let Z=n[w.id];Z===void 0&&(Z={},n[w.id]=Z);let it=Z[U.id];it===void 0&&(it={},Z[U.id]=it);let F=it[k];return F===void 0&&(F=f(l()),it[k]=F),F}function f(w){const U=[],Y=[],k=[];for(let Z=0;Z<e;Z++)U[Z]=0,Y[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:k,object:w,attributes:{},index:null}}function d(w,U,Y,k){const Z=s.attributes,it=U.attributes;let F=0;const mt=Y.getAttributes();for(const q in mt)if(mt[q].location>=0){const Tt=Z[q];let P=it[q];if(P===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),Tt===void 0||Tt.attribute!==P||P&&Tt.data!==P.data)return!0;F++}return s.attributesNum!==F||s.index!==k}function m(w,U,Y,k){const Z={},it=U.attributes;let F=0;const mt=Y.getAttributes();for(const q in mt)if(mt[q].location>=0){let Tt=it[q];Tt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const P={};P.attribute=Tt,Tt&&Tt.data&&(P.data=Tt.data),Z[q]=P,F++}s.attributes=Z,s.attributesNum=F,s.index=k}function v(){const w=s.newAttributes;for(let U=0,Y=w.length;U<Y;U++)w[U]=0}function p(w){g(w,0)}function g(w,U){const Y=s.newAttributes,k=s.enabledAttributes,Z=s.attributeDivisors;Y[w]=1,k[w]===0&&(i.enableVertexAttribArray(w),k[w]=1),Z[w]!==U&&(i.vertexAttribDivisor(w,U),Z[w]=U)}function y(){const w=s.newAttributes,U=s.enabledAttributes;for(let Y=0,k=U.length;Y<k;Y++)U[Y]!==w[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function S(w,U,Y,k,Z,it,F){F===!0?i.vertexAttribIPointer(w,U,Y,Z,it):i.vertexAttribPointer(w,U,Y,k,Z,it)}function _(w,U,Y,k){v();const Z=k.attributes,it=Y.getAttributes(),F=U.defaultAttributeValues;for(const mt in it){const q=it[mt];if(q.location>=0){let ot=Z[mt];if(ot===void 0&&(mt==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),mt==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){const Tt=ot.normalized,P=ot.itemSize,X=t.get(ot);if(X===void 0)continue;const dt=X.buffer,x=X.type,z=X.bytesPerElement,W=x===i.INT||x===i.UNSIGNED_INT||ot.gpuType===Al;if(ot.isInterleavedBufferAttribute){const nt=ot.data,et=nt.stride,lt=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)p(q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Mt=0;Mt<q.locationSize;Mt++)S(q.location+Mt,P/q.locationSize,x,Tt,et*z,(lt+P/q.locationSize*Mt)*z,W)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)g(q.location+nt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let nt=0;nt<q.locationSize;nt++)S(q.location+nt,P/q.locationSize,x,Tt,P*z,P/q.locationSize*nt*z,W)}}else if(F!==void 0){const Tt=F[mt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(q.location,Tt);break;case 3:i.vertexAttrib3fv(q.location,Tt);break;case 4:i.vertexAttrib4fv(q.location,Tt);break;default:i.vertexAttrib1fv(q.location,Tt)}}}}y()}function L(){T();for(const w in n){const U=n[w];for(const Y in U){const k=U[Y];for(const Z in k)h(k[Z].object),delete k[Z];delete U[Y]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const U=n[w.id];for(const Y in U){const k=U[Y];for(const Z in k)h(k[Z].object),delete k[Z];delete U[Y]}delete n[w.id]}function R(w){for(const U in n){const Y=n[U];if(Y[w.id]===void 0)continue;const k=Y[w.id];for(const Z in k)h(k[Z].object),delete k[Z];delete Y[w.id]}}function T(){E(),r=!0,s!==o&&(s=o,c(s.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function eg(i,t,e){let n;function o(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ng(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(R){return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const T=R===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==vi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!T)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:L,maxSamples:C}}function ig(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new wo,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||o;return o=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!o||m===null||m.length===0||s&&!p)s?h(null):c();else{const y=s?0:n,S=y*4;let _=g.clippingState||null;l.value=_,_=h(m,f,S,d);for(let L=0;L!==S;++L)_[L]=e[L];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=d;S!==v;++S,_+=4)r.copy(u[S]).applyMatrix4(y,a),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function og(i){let t=new WeakMap;function e(r,a){return a===L0?r.mapping=xs:a===I0&&(r.mapping=_s),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===L0||a===I0)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new mp(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",o),e(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ha extends Rh{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ss=4,Rc=[.125,.215,.35,.446,.526,.582],Ao=20,Xa=new ha,Pc=new Kt;let Ya=null,Za=0,$a=0,ja=!1;const So=(1+Math.sqrt(5))/2,Ko=1/So,Lc=[new G(-So,Ko,0),new G(So,Ko,0),new G(-Ko,0,So),new G(Ko,0,So),new G(0,So,-Ko),new G(0,So,Ko),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100){Ya=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,Za,$a),this._renderer.xr.enabled=ja,t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Vi,format:Sn,colorSpace:As,depthBuffer:!1},o=Dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(s)),this._blurMaterial=rg(s,t,e)}return o}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,n,o){const a=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Pc),h.toneMapping=zi,h.autoClear=!1;const d=new Po({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new Ie(new Ye,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Pc),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const S=this._cubeSize;Cr(o,y*S,g>2?S:0,S,S),h.setRenderTarget(o),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===xs||t.mapping===_s;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lc[(o-s-1)%Lc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ie(this._lodPlanes[o],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ao-1),v=s/m,p=isFinite(s)?1+Math.floor(h*v):Ao;p>Ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ao}`);const g=[];let y=0;for(let R=0;R<Ao;++R){const T=R/v,E=Math.exp(-T*T/2);g.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<g.length;R++)g[R]=g[R]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const _=this._sizeLods[o],L=3*_*(o>S-ss?o-S+ss:0),C=4*(this._cubeSize-_);Cr(e,L,C,3*_,2*_),l.setRenderTarget(e),l.render(u,Xa)}}function sg(i){const t=[],e=[],n=[];let o=i;const s=i-ss+1+Rc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-ss?l=Rc[r-i+ss-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,p=2,g=1,y=new Float32Array(v*m*d),S=new Float32Array(p*m*d),_=new Float32Array(g*m*d);for(let C=0;C<d;C++){const R=C%3*2/3-1,T=C>2?0:-1,E=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];y.set(E,v*m*C),S.set(f,p*m*C);const w=[C,C,C,C,C,C];_.set(w,g*m*C)}const L=new Ee;L.setAttribute("position",new ie(y,v)),L.setAttribute("uv",new ie(S,p)),L.setAttribute("faceIndex",new ie(_,g)),t.push(L),o>ss&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dc(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function rg(i,t,e){const n=new Float32Array(Ao),o=new G(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Ao,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Uc(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zc(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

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
	`}function ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===L0||l===I0,h=l===xs||l===_s;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ic(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&o(d)?(e===null&&(e=new Ic(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function lg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function cg(i,t,e,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let p=0,g=v.length;p<g;p++)t.remove(v[p])}f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const v=d[m];for(let p=0,g=v.length;p<g;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let S=0,_=y.length;S<_;S+=3){const L=y[S+0],C=y[S+1],R=y[S+2];f.push(L,C,C,R,R,L)}}else if(m!==void 0){const y=m.array;v=m.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const L=S+0,C=S+1,R=S+2;f.push(L,C,C,R,R,L)}}else return;const p=new(yh(f)?Th:Eh)(f,1);p.version=v;const g=s.get(u);g&&t.remove(g),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ug(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*r,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,n,1)}function u(f,d,m,v){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/r,d[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let g=0;for(let y=0;y<m;y++)g+=d[y]*v[y];e.update(g,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function fg(i,t,e){const n=new WeakMap,o=new Te;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const C=new Float32Array(_*L*4*u),R=new Sh(C,_,L,u);R.type=kn,R.needsUpdate=!0;const T=S*4;for(let w=0;w<u;w++){const U=p[w],Y=g[w],k=y[w],Z=_*L*4*w;for(let it=0;it<U.count;it++){const F=it*T;d===!0&&(o.fromBufferAttribute(U,it),C[Z+F+0]=o.x,C[Z+F+1]=o.y,C[Z+F+2]=o.z,C[Z+F+3]=0),m===!0&&(o.fromBufferAttribute(Y,it),C[Z+F+4]=o.x,C[Z+F+5]=o.y,C[Z+F+6]=o.z,C[Z+F+7]=0),v===!0&&(o.fromBufferAttribute(k,it),C[Z+F+8]=o.x,C[Z+F+9]=o.y,C[Z+F+10]=o.z,C[Z+F+11]=k.itemSize===4?o.w:1)}}f={count:u,texture:R,size:new Vt(_,L)},n.set(a,f),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function dg(i,t,e,n){let o=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(o.get(u)!==c&&(t.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Ul extends vn{constructor(t,e,n,o,s,r,a,l,c,h=ps){if(h!==ps&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=Oi),n===void 0&&h===ys&&(n=Ms),super(null,o,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ih=new vn,Nc=new Ul(1,1),Dh=new Sh,Uh=new $d,zh=new Ph,Fc=[],Oc=[],Vc=new Float32Array(16),kc=new Float32Array(9),Bc=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=Fc[o];if(s===void 0&&(s=new Float32Array(o),Fc[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),cn(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),cn(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),cn(e,n)}}function yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Rg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Nc.compareFunction=Mh,s=Nc):s=Ih,e.setTexture2D(t||s,o)}function Pg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||Uh,o)}function Lg(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||zh,o)}function Ig(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Dh,o)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return _g;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return wg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Ag;case 36294:return Eg;case 36295:return Tg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Ug(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ng(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function Yg(i,t){i.uniform3uiv(this.addr,t)}function Zg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||Ih,s[r])}function jg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Uh,s[r])}function Kg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||zh,s[r])}function Jg(i,t,e){const n=this.cache,o=t.length,s=fa(e,o);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Dh,s[r])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return zg;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Vg;case 35676:return kg;case 5124:case 35670:return Bg;case 35667:case 35671:return qg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dg(e.type)}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class nv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){const n=i.name,o=n.length;for(Ka.lastIndex=0;;){const s=Ka.exec(n),r=Ka.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){qc(e,c===void 0?new tv(a,i,t):new ev(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nv(a),qc(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);iv(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function Hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ov=37297;let sv=0;function rv(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Gc=new xe;function av(i){Ae._getMatrix(Gc,Ae.workingColorSpace,i);const t=`mat3( ${Gc.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+rv(i.getShaderSource(t),r)}else return o}function lv(i,t){const e=av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cv(i,t){let e;switch(t){case rd:e="Linear";break;case ad:e="Reinhard";break;case ld:e="Cineon";break;case cd:e="ACESFilmic";break;case hd:e="AgX";break;case fd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new G;function uv(){Ae.getLuminanceCoefficients(Rr);const i=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function fv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Gs(i){return i!==""}function Xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(pv,gv)}const mv=new Map;function gv(i,t){let e=he[t];if(e===void 0){const n=mv.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(vv,xv)}function xv(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function $c(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case _s:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function Sv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bv(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=_v(e),c=Mv(e),h=yv(e),u=wv(e),f=Sv(e),d=hv(e),m=fv(s),v=o.createProgram();let p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(p=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),g=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?he.tonemapping_pars_fragment:"",e.toneMapping!==zi?cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),r=rl(r),r=Xc(r,e),r=Yc(r,e),a=rl(a),a=Xc(a,e),a=Yc(a,e),r=Zc(r),a=Zc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=y+p+r,_=y+g+a,L=Hc(o,o.VERTEX_SHADER,S),C=Hc(o,o.FRAGMENT_SHADER,_);o.attachShader(v,L),o.attachShader(v,C),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function R(U){if(i.debug.checkShaderErrors){const Y=o.getProgramInfoLog(v).trim(),k=o.getShaderInfoLog(L).trim(),Z=o.getShaderInfoLog(C).trim();let it=!0,F=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,v,L,C);else{const mt=Wc(o,L,"vertex"),q=Wc(o,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+mt+`
`+q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(k===""||Z==="")&&(F=!1);F&&(U.diagnostics={runnable:it,programLog:Y,vertexShader:{log:k,prefix:p},fragmentShader:{log:Z,prefix:g}})}o.deleteShader(L),o.deleteShader(C),T=new $r(o,v),E=dv(o,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(v,ov)),w},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}let Av=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tv(t),e.set(t,n)),n}}class Tv{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}}function Cv(i,t,e,n,o,s,r){const a=new bh,l=new Ev,c=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,w,U,Y,k){const Z=Y.fog,it=k.geometry,F=E.isMeshStandardMaterial?Y.environment:null,mt=(E.isMeshStandardMaterial?e:t).get(E.envMap||F),q=mt&&mt.mapping===aa?mt.image.height:null,ot=m[E.type];E.precision!==null&&(d=o.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const Tt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,P=Tt!==void 0?Tt.length:0;let X=0;it.morphAttributes.position!==void 0&&(X=1),it.morphAttributes.normal!==void 0&&(X=2),it.morphAttributes.color!==void 0&&(X=3);let dt,x,z,W;if(ot){const re=pi[ot];dt=re.vertexShader,x=re.fragmentShader}else dt=E.vertexShader,x=E.fragmentShader,l.update(E),z=l.getVertexShaderID(E),W=l.getFragmentShaderID(E);const nt=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),lt=k.isInstancedMesh===!0,Mt=k.isBatchedMesh===!0,gt=!!E.map,rt=!!E.matcap,pt=!!mt,H=!!E.aoMap,Pt=!!E.lightMap,bt=!!E.bumpMap,Lt=!!E.normalMap,It=!!E.displacementMap,Ot=!!E.emissiveMap,I=!!E.metalnessMap,M=!!E.roughnessMap,b=E.anisotropy>0,N=E.clearcoat>0,B=E.dispersion>0,A=E.iridescence>0,K=E.sheen>0,D=E.transmission>0,J=b&&!!E.anisotropyMap,ct=N&&!!E.clearcoatMap,At=N&&!!E.clearcoatNormalMap,xt=N&&!!E.clearcoatRoughnessMap,vt=A&&!!E.iridescenceMap,tt=A&&!!E.iridescenceThicknessMap,st=K&&!!E.sheenColorMap,at=K&&!!E.sheenRoughnessMap,Ct=!!E.specularMap,Gt=!!E.specularColorMap,Ft=!!E.specularIntensityMap,V=D&&!!E.transmissionMap,Dt=D&&!!E.thicknessMap,_t=!!E.gradientMap,Rt=!!E.alphaMap,Ut=E.alphaTest>0,kt=!!E.alphaHash,Wt=!!E.extensions;let Ce=zi;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const Pe={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:dt,fragmentShader:x,defines:E.defines,customVertexShaderID:z,customFragmentShaderID:W,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&k._colorsTexture!==null,instancing:lt,instancingColor:lt&&k.instanceColor!==null,instancingMorph:lt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:As,alphaToCoverage:!!E.alphaToCoverage,map:gt,matcap:rt,envMap:pt,envMapMode:pt&&mt.mapping,envMapCubeUVHeight:q,aoMap:H,lightMap:Pt,bumpMap:bt,normalMap:Lt,displacementMap:f&&It,emissiveMap:Ot,normalMapObjectSpace:Lt&&E.normalMapType===vd,normalMapTangentSpace:Lt&&E.normalMapType===_h,metalnessMap:I,roughnessMap:M,anisotropy:b,anisotropyMap:J,clearcoat:N,clearcoatMap:ct,clearcoatNormalMap:At,clearcoatRoughnessMap:xt,dispersion:B,iridescence:A,iridescenceMap:vt,iridescenceThicknessMap:tt,sheen:K,sheenColorMap:st,sheenRoughnessMap:at,specularMap:Ct,specularColorMap:Gt,specularIntensityMap:Ft,transmission:D,transmissionMap:V,thicknessMap:Dt,gradientMap:_t,opaque:E.transparent===!1&&E.blending===ds&&E.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ut,alphaHash:kt,combine:E.combine,mapUv:gt&&v(E.map.channel),aoMapUv:H&&v(E.aoMap.channel),lightMapUv:Pt&&v(E.lightMap.channel),bumpMapUv:bt&&v(E.bumpMap.channel),normalMapUv:Lt&&v(E.normalMap.channel),displacementMapUv:It&&v(E.displacementMap.channel),emissiveMapUv:Ot&&v(E.emissiveMap.channel),metalnessMapUv:I&&v(E.metalnessMap.channel),roughnessMapUv:M&&v(E.roughnessMap.channel),anisotropyMapUv:J&&v(E.anisotropyMap.channel),clearcoatMapUv:ct&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:st&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:at&&v(E.sheenRoughnessMap.channel),specularMapUv:Ct&&v(E.specularMap.channel),specularColorMapUv:Gt&&v(E.specularColorMap.channel),specularIntensityMapUv:Ft&&v(E.specularIntensityMap.channel),transmissionMapUv:V&&v(E.transmissionMap.channel),thicknessMapUv:Dt&&v(E.thicknessMap.channel),alphaMapUv:Rt&&v(E.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Lt||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!it.attributes.uv&&(gt||Rt),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:et,skinning:k.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:X,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:gt&&E.map.isVideoTexture===!0&&Ae.getTransfer(E.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ot&&E.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(E.emissiveMap.colorSpace)===Ue,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===$e,flipSided:E.side===Pn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&E.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)w.push(U),w.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(y(w,E),S(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function S(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const w=m[E.type];let U;if(w){const Y=pi[w];U=hp.clone(Y.uniforms)}else U=E.uniforms;return U}function L(E,w){let U;for(let Y=0,k=h.length;Y<k;Y++){const Z=h[Y];if(Z.cacheKey===w){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new bv(i,w,E,s),h.push(U)),U}function C(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:T}}function Rv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kc(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,f,d,m,v,p){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:p},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=v,g.group=p),t++,g}function a(u,f,d,m,v,p){const g=r(u,f,d,m,v,p);d.transmission>0?n.push(g):d.transparent===!0?o.push(g):e.push(g)}function l(u,f,d,m,v,p){const g=r(u,f,d,m,v,p);d.transmission>0?n.unshift(g):d.transparent===!0?o.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||Pv),n.length>1&&n.sort(f||jc),o.length>1&&o.sort(f||jc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:h,sort:c}}function Lv(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Kc,i.set(n,[r])):o>=s.length?(r=new Kc,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Kt};break;case"SpotLight":e={position:new G,direction:new G,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Uv=0;function zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){const t=new Iv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const o=new G,s=new ee,r=new ee;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,v=0,p=0,g=0,y=0,S=0,_=0,L=0,C=0,R=0;c.sort(zv);for(let E=0,w=c.length;E<w;E++){const U=c[E],Y=U.color,k=U.intensity,Z=U.distance,it=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=Y.r*k,u+=Y.g*k,f+=Y.b*k;else if(U.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(U.sh.coefficients[F],k);R++}else if(U.isDirectionalLight){const F=t.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const mt=U.shadow,q=e.get(U);q.shadowIntensity=mt.intensity,q.shadowBias=mt.bias,q.shadowNormalBias=mt.normalBias,q.shadowRadius=mt.radius,q.shadowMapSize=mt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=U.shadow.matrix,y++}n.directional[d]=F,d++}else if(U.isSpotLight){const F=t.get(U);F.position.setFromMatrixPosition(U.matrixWorld),F.color.copy(Y).multiplyScalar(k),F.distance=Z,F.coneCos=Math.cos(U.angle),F.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),F.decay=U.decay,n.spot[v]=F;const mt=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,mt.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=mt.matrix,U.castShadow){const q=e.get(U);q.shadowIntensity=mt.intensity,q.shadowBias=mt.bias,q.shadowNormalBias=mt.normalBias,q.shadowRadius=mt.radius,q.shadowMapSize=mt.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=it,_++}v++}else if(U.isRectAreaLight){const F=t.get(U);F.color.copy(Y).multiplyScalar(k),F.halfWidth.set(U.width*.5,0,0),F.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=F,p++}else if(U.isPointLight){const F=t.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),F.distance=U.distance,F.decay=U.decay,U.castShadow){const mt=U.shadow,q=e.get(U);q.shadowIntensity=mt.intensity,q.shadowBias=mt.bias,q.shadowNormalBias=mt.normalBias,q.shadowRadius=mt.radius,q.shadowMapSize=mt.mapSize,q.shadowCameraNear=mt.camera.near,q.shadowCameraFar=mt.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=U.shadow.matrix,S++}n.point[m]=F,m++}else if(U.isHemisphereLight){const F=t.get(U);F.skyColor.copy(U.color).multiplyScalar(k),F.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[g]=F,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==g||T.numDirectionalShadows!==y||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==L||T.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=g,T.numDirectionalShadows=y,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=L,T.numLightProbes=R,n.version=Uv++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0;const p=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const S=c[g];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(p),u++}else if(S.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(p),d++}else if(S.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),r.identity(),s.copy(S.matrixWorld),s.premultiply(p),r.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(S.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Jc(i){const t=new Nv(i),e=[],n=[];function o(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Fv(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Jc(i),t.set(o,[a])):s>=r.length?(a=new Jc(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ov extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vv extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,t,e){let n=new ua;const o=new Vt,s=new Vt,r=new Te,a=new Ov({depthPacking:gd}),l=new Vv,c={},h=e.maxTextureSize,u={[so]:Pn,[Pn]:so,[$e]:$e},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:kv,fragmentShader:Bv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ie(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let g=this.type;this.render=function(C,R,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(gi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const k=g!==Ri&&this.type===Ri,Z=g===Ri&&this.type!==Ri;for(let it=0,F=C.length;it<F;it++){const mt=C[it],q=mt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);const ot=q.getFrameExtents();if(o.multiply(ot),s.copy(q.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/ot.x),o.x=s.x*ot.x,q.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/ot.y),o.y=s.y*ot.y,q.mapSize.y=s.y)),q.map===null||k===!0||Z===!0){const P=this.type!==Ri?{minFilter:Bn,magFilter:Bn}:{};q.map!==null&&q.map.dispose(),q.map=new xi(o.x,o.y,P),q.map.texture.name=mt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const Tt=q.getViewportCount();for(let P=0;P<Tt;P++){const X=q.getViewport(P);r.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),Y.viewport(r),q.updateMatrices(mt,P),n=q.getFrustum(),_(R,T,q.camera,mt,this.type)}q.isPointLightShadow!==!0&&this.type===Ri&&y(q,T),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,w,U)};function y(C,R){const T=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xi(o.x,o.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,T,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,T,d,v,null)}function S(C,R,T,E){let w=null;const U=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)w=U;else if(w=T.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const Y=w.uuid,k=R.uuid;let Z=c[Y];Z===void 0&&(Z={},c[Y]=Z);let it=Z[k];it===void 0&&(it=w.clone(),Z[k]=it,R.addEventListener("dispose",L)),w=it}if(w.visible=R.visible,w.wireframe=R.wireframe,E===Ri?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Y=i.properties.get(w);Y.light=T}return w}function _(C,R,T,E,w){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Ri)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);const k=t.update(C),Z=C.material;if(Array.isArray(Z)){const it=k.groups;for(let F=0,mt=it.length;F<mt;F++){const q=it[F],ot=Z[q.materialIndex];if(ot&&ot.visible){const Tt=S(C,ot,E,w);C.onBeforeShadow(i,C,R,T,k,Tt,q),i.renderBufferDirect(T,null,k,Tt,C,q),C.onAfterShadow(i,C,R,T,k,Tt,q)}}}else if(Z.visible){const it=S(C,Z,E,w);C.onBeforeShadow(i,C,R,T,k,it,null),i.renderBufferDirect(T,null,k,it,C,null),C.onAfterShadow(i,C,R,T,k,it,null)}}const Y=C.children;for(let k=0,Z=Y.length;k<Z;k++)_(Y[k],R,T,E,w)}function L(C){C.target.removeEventListener("dispose",L);for(const T in c){const E=c[T],w=C.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Hv={[b0]:A0,[E0]:R0,[T0]:P0,[vs]:C0,[A0]:b0,[R0]:E0,[P0]:T0,[C0]:vs};function Gv(i,t){function e(){let V=!1;const Dt=new Te;let _t=null;const Rt=new Te(0,0,0,0);return{setMask:function(Ut){_t!==Ut&&!V&&(i.colorMask(Ut,Ut,Ut,Ut),_t=Ut)},setLocked:function(Ut){V=Ut},setClear:function(Ut,kt,Wt,Ce,Pe){Pe===!0&&(Ut*=Ce,kt*=Ce,Wt*=Ce),Dt.set(Ut,kt,Wt,Ce),Rt.equals(Dt)===!1&&(i.clearColor(Ut,kt,Wt,Ce),Rt.copy(Dt))},reset:function(){V=!1,_t=null,Rt.set(-1,0,0,0)}}}function n(){let V=!1,Dt=!1,_t=null,Rt=null,Ut=null;return{setReversed:function(kt){if(Dt!==kt){const Wt=t.get("EXT_clip_control");Dt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Ut;Ut=null,this.setClear(Ce)}Dt=kt},getReversed:function(){return Dt},setTest:function(kt){kt?nt(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(kt){_t!==kt&&!V&&(i.depthMask(kt),_t=kt)},setFunc:function(kt){if(Dt&&(kt=Hv[kt]),Rt!==kt){switch(kt){case b0:i.depthFunc(i.NEVER);break;case A0:i.depthFunc(i.ALWAYS);break;case E0:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case T0:i.depthFunc(i.EQUAL);break;case C0:i.depthFunc(i.GEQUAL);break;case R0:i.depthFunc(i.GREATER);break;case P0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=kt}},setLocked:function(kt){V=kt},setClear:function(kt){Ut!==kt&&(Dt&&(kt=1-kt),i.clearDepth(kt),Ut=kt)},reset:function(){V=!1,_t=null,Rt=null,Ut=null,Dt=!1}}}function o(){let V=!1,Dt=null,_t=null,Rt=null,Ut=null,kt=null,Wt=null,Ce=null,Pe=null;return{setTest:function(re){V||(re?nt(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(re){Dt!==re&&!V&&(i.stencilMask(re),Dt=re)},setFunc:function(re,Ze,Ke){(_t!==re||Rt!==Ze||Ut!==Ke)&&(i.stencilFunc(re,Ze,Ke),_t=re,Rt=Ze,Ut=Ke)},setOp:function(re,Ze,Ke){(kt!==re||Wt!==Ze||Ce!==Ke)&&(i.stencilOp(re,Ze,Ke),kt=re,Wt=Ze,Ce=Ke)},setLocked:function(re){V=re},setClear:function(re){Pe!==re&&(i.clearStencil(re),Pe=re)},reset:function(){V=!1,Dt=null,_t=null,Rt=null,Ut=null,kt=null,Wt=null,Ce=null,Pe=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,p=null,g=null,y=null,S=null,_=null,L=null,C=null,R=new Kt(0,0,0),T=0,E=!1,w=null,U=null,Y=null,k=null,Z=null;const it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,mt=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=mt>=1):q.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=mt>=2);let ot=null,Tt={};const P=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),dt=new Te().fromArray(P),x=new Te().fromArray(X);function z(V,Dt,_t,Rt){const Ut=new Uint8Array(4),kt=i.createTexture();i.bindTexture(V,kt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<_t;Wt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(Dt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return kt}const W={};W[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),r.setFunc(vs),bt(!1),Lt(ec),nt(i.CULL_FACE),H(gi);function nt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function et(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function lt(V,Dt){return u[V]!==Dt?(i.bindFramebuffer(V,Dt),u[V]=Dt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Dt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Mt(V,Dt){let _t=d,Rt=!1;if(V){_t=f.get(Dt),_t===void 0&&(_t=[],f.set(Dt,_t));const Ut=V.textures;if(_t.length!==Ut.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,Wt=Ut.length;kt<Wt;kt++)_t[kt]=i.COLOR_ATTACHMENT0+kt;_t.length=Ut.length,Rt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(_t)}function gt(V){return m!==V?(i.useProgram(V),m=V,!0):!1}const rt={[bo]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};rt[Gf]=i.MIN,rt[Wf]=i.MAX;const pt={[Xf]:i.ZERO,[ah]:i.ONE,[Yf]:i.SRC_COLOR,[S0]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function H(V,Dt,_t,Rt,Ut,kt,Wt,Ce,Pe,re){if(V===gi){v===!0&&(et(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),V!==rh){if(V!==p||re!==E){if((g!==bo||_!==bo)&&(i.blendEquation(i.FUNC_ADD),g=bo,_=bo),re)switch(V){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,S=null,L=null,C=null,R.set(0,0,0),T=0,p=V,E=re}return}Ut=Ut||Dt,kt=kt||_t,Wt=Wt||Rt,(Dt!==g||Ut!==_)&&(i.blendEquationSeparate(rt[Dt],rt[Ut]),g=Dt,_=Ut),(_t!==y||Rt!==S||kt!==L||Wt!==C)&&(i.blendFuncSeparate(pt[_t],pt[Rt],pt[kt],pt[Wt]),y=_t,S=Rt,L=kt,C=Wt),(Ce.equals(R)===!1||Pe!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Pe),R.copy(Ce),T=Pe),p=V,E=!1}function Pt(V,Dt){V.side===$e?et(i.CULL_FACE):nt(i.CULL_FACE);let _t=V.side===Pn;Dt&&(_t=!_t),bt(_t),V.blending===ds&&V.transparent===!1?H(gi):H(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),s.setMask(V.colorWrite);const Rt=V.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function Lt(V){V!==kf?(nt(i.CULL_FACE),V!==U&&(V===ec?i.cullFace(i.BACK):V===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),U=V}function It(V){V!==Y&&(F&&i.lineWidth(V),Y=V)}function Ot(V,Dt,_t){V?(nt(i.POLYGON_OFFSET_FILL),(k!==Dt||Z!==_t)&&(i.polygonOffset(Dt,_t),k=Dt,Z=_t)):et(i.POLYGON_OFFSET_FILL)}function I(V){V?nt(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function M(V){V===void 0&&(V=i.TEXTURE0+it-1),ot!==V&&(i.activeTexture(V),ot=V)}function b(V,Dt,_t){_t===void 0&&(ot===null?_t=i.TEXTURE0+it-1:_t=ot);let Rt=Tt[_t];Rt===void 0&&(Rt={type:void 0,texture:void 0},Tt[_t]=Rt),(Rt.type!==V||Rt.texture!==Dt)&&(ot!==_t&&(i.activeTexture(_t),ot=_t),i.bindTexture(V,Dt||W[V]),Rt.type=V,Rt.texture=Dt)}function N(){const V=Tt[ot];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function A(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function D(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(V){dt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),dt.copy(V))}function at(V){x.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),x.copy(V))}function Ct(V,Dt){let _t=c.get(Dt);_t===void 0&&(_t=new WeakMap,c.set(Dt,_t));let Rt=_t.get(V);Rt===void 0&&(Rt=i.getUniformBlockIndex(Dt,V.name),_t.set(V,Rt))}function Gt(V,Dt){const Rt=c.get(Dt).get(V);l.get(Dt)!==Rt&&(i.uniformBlockBinding(Dt,Rt,V.__bindingPointIndex),l.set(Dt,Rt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,Tt={},u={},f=new WeakMap,d=[],m=null,v=!1,p=null,g=null,y=null,S=null,_=null,L=null,C=null,R=new Kt(0,0,0),T=0,E=!1,w=null,U=null,Y=null,k=null,Z=null,dt.set(0,0,i.canvas.width,i.canvas.height),x.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:nt,disable:et,bindFramebuffer:lt,drawBuffers:Mt,useProgram:gt,setBlending:H,setMaterial:Pt,setFlipSided:bt,setCullFace:Lt,setLineWidth:It,setPolygonOffset:Ot,setScissorTest:I,activeTexture:M,bindTexture:b,unbindTexture:N,compressedTexImage2D:B,compressedTexImage3D:A,texImage2D:vt,texImage3D:tt,updateUBOMapping:Ct,uniformBlockBinding:Gt,texStorage2D:At,texStorage3D:xt,texSubImage2D:K,texSubImage3D:D,compressedTexSubImage2D:J,compressedTexSubImage3D:ct,scissor:st,viewport:at,reset:Ft}}function Qc(i,t,e,n){const o=Wv(n);switch(e){case dh:return i*t;case mh:return i*t;case gh:return i*t*2;case Cl:return i*t/o.components*o.byteLength;case la:return i*t/o.components*o.byteLength;case vh:return i*t*2/o.components*o.byteLength;case Rl:return i*t*2/o.components*o.byteLength;case ph:return i*t*3/o.components*o.byteLength;case Sn:return i*t*4/o.components*o.byteLength;case Pl:return i*t*4/o.components*o.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case z0:case F0:return Math.max(i,16)*Math.max(t,8)/4;case U0:case N0:return Math.max(i,8)*Math.max(t,8)/2;case O0:case V0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case k0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case B0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case q0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case H0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case G0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case W0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case X0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Y0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Z0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case j0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case K0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case J0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Q0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xh:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(i){switch(i){case vi:case uh:return{byteLength:1,components:1};case Qs:case hh:case Vi:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Oi:case Al:case kn:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xv(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,b){return d?new OffscreenCanvas(M,b):tr("canvas")}function v(M,b,N){let B=1;const A=I(M);if((A.width>N||A.height>N)&&(B=N/Math.max(A.width,A.height)),B<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const K=Math.floor(B*A.width),D=Math.floor(B*A.height);u===void 0&&(u=m(K,D));const J=b?m(K,D):u;return J.width=K,J.height=D,J.getContext("2d").drawImage(M,0,0,K,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+K+"x"+D+")."),J}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),M;return M}function p(M){return M.generateMipmaps}function g(M){i.generateMipmap(M)}function y(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,b,N,B,A=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let K=b;if(b===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),b===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),b===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const D=A?ca:Ae.getTransfer(B);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=D===Ue?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(M,b){let N;return M?b===null||b===Oi||b===Ms?N=i.DEPTH24_STENCIL8:b===kn?N=i.DEPTH32F_STENCIL8:b===Qs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===Ms?N=i.DEPTH_COMPONENT24:b===kn?N=i.DEPTH_COMPONENT32F:b===Qs&&(N=i.DEPTH_COMPONENT16),N}function L(M,b){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bn&&M.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?b.mipmaps.length:1}function C(M){const b=M.target;b.removeEventListener("dispose",C),T(b),b.isVideoTexture&&h.delete(b)}function R(M){const b=M.target;b.removeEventListener("dispose",R),w(b)}function T(M){const b=n.get(M);if(b.__webglInit===void 0)return;const N=M.source,B=f.get(N);if(B){const A=B[b.__cacheKey];A.usedTimes--,A.usedTimes===0&&E(M),Object.keys(B).length===0&&f.delete(N)}n.remove(M)}function E(M){const b=n.get(M);i.deleteTexture(b.__webglTexture);const N=M.source,B=f.get(N);delete B[b.__cacheKey],r.memory.textures--}function w(M){const b=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(b.__webglFramebuffer[B]))for(let A=0;A<b.__webglFramebuffer[B].length;A++)i.deleteFramebuffer(b.__webglFramebuffer[B][A]);else i.deleteFramebuffer(b.__webglFramebuffer[B]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[B])}else{if(Array.isArray(b.__webglFramebuffer))for(let B=0;B<b.__webglFramebuffer.length;B++)i.deleteFramebuffer(b.__webglFramebuffer[B]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let B=0;B<b.__webglColorRenderbuffer.length;B++)b.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[B]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const N=M.textures;for(let B=0,A=N.length;B<A;B++){const K=n.get(N[B]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(N[B])}n.remove(M)}let U=0;function Y(){U=0}function k(){const M=U;return M>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+o.maxTextures),U+=1,M}function Z(M){const b=[];return b.push(M.wrapS),b.push(M.wrapT),b.push(M.wrapR||0),b.push(M.magFilter),b.push(M.minFilter),b.push(M.anisotropy),b.push(M.internalFormat),b.push(M.format),b.push(M.type),b.push(M.generateMipmaps),b.push(M.premultiplyAlpha),b.push(M.flipY),b.push(M.unpackAlignment),b.push(M.colorSpace),b.join()}function it(M,b){const N=n.get(M);if(M.isVideoTexture&&It(M),M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){const B=M.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{x(N,M,b);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function F(M,b){const N=n.get(M);if(M.version>0&&N.__version!==M.version){x(N,M,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b)}function mt(M,b){const N=n.get(M);if(M.version>0&&N.__version!==M.version){x(N,M,b);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)}function q(M,b){const N=n.get(M);if(M.version>0&&N.__version!==M.version){z(N,M,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}const ot={[Js]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[D0]:i.MIRRORED_REPEAT},Tt={[Bn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},P={[xd]:i.NEVER,[bd]:i.ALWAYS,[_d]:i.LESS,[Mh]:i.LEQUAL,[Md]:i.EQUAL,[Sd]:i.GEQUAL,[yd]:i.GREATER,[wd]:i.NOTEQUAL};function X(M,b){if(b.type===kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===Aa||b.magFilter===cr||b.magFilter===Ii||b.minFilter===Rn||b.minFilter===Aa||b.minFilter===cr||b.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ot[b.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ot[b.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ot[b.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Tt[b.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Tt[b.minFilter]),b.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,P[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==cr&&b.minFilter!==Ii||b.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function dt(M,b){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,b.addEventListener("dispose",C));const B=b.source;let A=f.get(B);A===void 0&&(A={},f.set(B,A));const K=Z(b);if(K!==M.__cacheKey){A[K]===void 0&&(A[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),A[K].usedTimes++;const D=A[M.__cacheKey];D!==void 0&&(A[M.__cacheKey].usedTimes--,D.usedTimes===0&&E(b)),M.__cacheKey=K,M.__webglTexture=A[K].texture}return N}function x(M,b,N){let B=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(B=i.TEXTURE_3D);const A=dt(M,b),K=b.source;e.bindTexture(B,M.__webglTexture,i.TEXTURE0+N);const D=n.get(K);if(K.version!==D.__version||A===!0){e.activeTexture(i.TEXTURE0+N);const J=Ae.getPrimaries(Ae.workingColorSpace),ct=b.colorSpace===Pi?null:Ae.getPrimaries(b.colorSpace),At=b.colorSpace===Pi||J===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let xt=v(b.image,!1,o.maxTextureSize);xt=Ot(b,xt);const vt=s.convert(b.format,b.colorSpace),tt=s.convert(b.type);let st=S(b.internalFormat,vt,tt,b.colorSpace,b.isVideoTexture);X(B,b);let at;const Ct=b.mipmaps,Gt=b.isVideoTexture!==!0,Ft=D.__version===void 0||A===!0,V=K.dataReady,Dt=L(b,xt);if(b.isDepthTexture)st=_(b.format===ys,b.type),Ft&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,st,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,st,xt.width,xt.height,0,vt,tt,null));else if(b.isDataTexture)if(Ct.length>0){Gt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Dt,st,Ct[0].width,Ct[0].height);for(let _t=0,Rt=Ct.length;_t<Rt;_t++)at=Ct[_t],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,at.width,at.height,vt,tt,at.data):e.texImage2D(i.TEXTURE_2D,_t,st,at.width,at.height,0,vt,tt,at.data);b.generateMipmaps=!1}else Gt?(Ft&&e.texStorage2D(i.TEXTURE_2D,Dt,st,xt.width,xt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,vt,tt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,st,xt.width,xt.height,0,vt,tt,xt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,st,Ct[0].width,Ct[0].height,xt.depth);for(let _t=0,Rt=Ct.length;_t<Rt;_t++)if(at=Ct[_t],b.format!==Sn)if(vt!==null)if(Gt){if(V)if(b.layerUpdates.size>0){const Ut=Qc(at.width,at.height,b.format,b.type);for(const kt of b.layerUpdates){const Wt=at.data.subarray(kt*Ut/at.data.BYTES_PER_ELEMENT,(kt+1)*Ut/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,kt,at.width,at.height,1,vt,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,at.width,at.height,xt.depth,vt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,st,at.width,at.height,xt.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,at.width,at.height,xt.depth,vt,tt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,st,at.width,at.height,xt.depth,0,vt,tt,at.data)}else{Gt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Dt,st,Ct[0].width,Ct[0].height);for(let _t=0,Rt=Ct.length;_t<Rt;_t++)at=Ct[_t],b.format!==Sn?vt!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,at.width,at.height,vt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,st,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?V&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,at.width,at.height,vt,tt,at.data):e.texImage2D(i.TEXTURE_2D,_t,st,at.width,at.height,0,vt,tt,at.data)}else if(b.isDataArrayTexture)if(Gt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,st,xt.width,xt.height,xt.depth),V)if(b.layerUpdates.size>0){const _t=Qc(xt.width,xt.height,b.format,b.type);for(const Rt of b.layerUpdates){const Ut=xt.data.subarray(Rt*_t/xt.data.BYTES_PER_ELEMENT,(Rt+1)*_t/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,xt.width,xt.height,1,vt,tt,Ut)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,vt,tt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,xt.width,xt.height,xt.depth,0,vt,tt,xt.data);else if(b.isData3DTexture)Gt?(Ft&&e.texStorage3D(i.TEXTURE_3D,Dt,st,xt.width,xt.height,xt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,vt,tt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,st,xt.width,xt.height,xt.depth,0,vt,tt,xt.data);else if(b.isFramebufferTexture){if(Ft)if(Gt)e.texStorage2D(i.TEXTURE_2D,Dt,st,xt.width,xt.height);else{let _t=xt.width,Rt=xt.height;for(let Ut=0;Ut<Dt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,st,_t,Rt,0,vt,tt,null),_t>>=1,Rt>>=1}}else if(Ct.length>0){if(Gt&&Ft){const _t=I(Ct[0]);e.texStorage2D(i.TEXTURE_2D,Dt,st,_t.width,_t.height)}for(let _t=0,Rt=Ct.length;_t<Rt;_t++)at=Ct[_t],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,vt,tt,at):e.texImage2D(i.TEXTURE_2D,_t,st,vt,tt,at);b.generateMipmaps=!1}else if(Gt){if(Ft){const _t=I(xt);e.texStorage2D(i.TEXTURE_2D,Dt,st,_t.width,_t.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,tt,xt)}else e.texImage2D(i.TEXTURE_2D,0,st,vt,tt,xt);p(b)&&g(B),D.__version=K.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function z(M,b,N){if(b.image.length!==6)return;const B=dt(M,b),A=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+N);const K=n.get(A);if(A.version!==K.__version||B===!0){e.activeTexture(i.TEXTURE0+N);const D=Ae.getPrimaries(Ae.workingColorSpace),J=b.colorSpace===Pi?null:Ae.getPrimaries(b.colorSpace),ct=b.colorSpace===Pi||D===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const At=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let Rt=0;Rt<6;Rt++)!At&&!xt?vt[Rt]=v(b.image[Rt],!0,o.maxCubemapSize):vt[Rt]=xt?b.image[Rt].image:b.image[Rt],vt[Rt]=Ot(b,vt[Rt]);const tt=vt[0],st=s.convert(b.format,b.colorSpace),at=s.convert(b.type),Ct=S(b.internalFormat,st,at,b.colorSpace),Gt=b.isVideoTexture!==!0,Ft=K.__version===void 0||B===!0,V=A.dataReady;let Dt=L(b,tt);X(i.TEXTURE_CUBE_MAP,b);let _t;if(At){Gt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ct,tt.width,tt.height);for(let Rt=0;Rt<6;Rt++){_t=vt[Rt].mipmaps;for(let Ut=0;Ut<_t.length;Ut++){const kt=_t[Ut];b.format!==Sn?st!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut,0,0,kt.width,kt.height,st,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut,Ct,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut,0,0,kt.width,kt.height,st,at,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut,Ct,kt.width,kt.height,0,st,at,kt.data)}}}else{if(_t=b.mipmaps,Gt&&Ft){_t.length>0&&Dt++;const Rt=I(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ct,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(xt){Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,vt[Rt].width,vt[Rt].height,st,at,vt[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Ct,vt[Rt].width,vt[Rt].height,0,st,at,vt[Rt].data);for(let Ut=0;Ut<_t.length;Ut++){const Wt=_t[Ut].image[Rt].image;Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut+1,0,0,Wt.width,Wt.height,st,at,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut+1,Ct,Wt.width,Wt.height,0,st,at,Wt.data)}}else{Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,st,at,vt[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Ct,st,at,vt[Rt]);for(let Ut=0;Ut<_t.length;Ut++){const kt=_t[Ut];Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut+1,0,0,st,at,kt.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut+1,Ct,st,at,kt.image[Rt])}}}p(b)&&g(i.TEXTURE_CUBE_MAP),K.__version=A.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function W(M,b,N,B,A,K){const D=s.convert(N.format,N.colorSpace),J=s.convert(N.type),ct=S(N.internalFormat,D,J,N.colorSpace),At=n.get(b),xt=n.get(N);if(xt.__renderTarget=b,!At.__hasExternalTextures){const vt=Math.max(1,b.width>>K),tt=Math.max(1,b.height>>K);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?e.texImage3D(A,K,ct,vt,tt,b.depth,0,D,J,null):e.texImage2D(A,K,ct,vt,tt,0,D,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),Lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,A,xt.__webglTexture,0,bt(b)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,A,xt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(M,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,M),b.depthBuffer){const B=b.depthTexture,A=B&&B.isDepthTexture?B.type:null,K=_(b.stencilBuffer,A),D=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=bt(b);Lt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,K,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,M)}else{const B=b.textures;for(let A=0;A<B.length;A++){const K=B[A],D=s.convert(K.format,K.colorSpace),J=s.convert(K.type),ct=S(K.internalFormat,D,J,K.colorSpace),At=bt(b);N&&Lt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ct,b.width,b.height):Lt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(M,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=n.get(b.depthTexture);B.__renderTarget=b,(!B.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),it(b.depthTexture,0);const A=B.__webglTexture,K=bt(b);if(b.depthTexture.format===ps)Lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0);else if(b.depthTexture.format===ys)Lt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0);else throw new Error("Unknown depthTexture format")}function lt(M){const b=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==M.depthTexture){const B=M.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),B){const A=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,B.removeEventListener("dispose",A)};B.addEventListener("dispose",A),b.__depthDisposeCallback=A}b.__boundDepthTexture=B}if(M.depthTexture&&!b.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");et(b.__webglFramebuffer,M)}else if(N){b.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[B]),b.__webglDepthbuffer[B]===void 0)b.__webglDepthbuffer[B]=i.createRenderbuffer(),nt(b.__webglDepthbuffer[B],M,!1);else{const A=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),nt(b.__webglDepthbuffer,M,!1);else{const B=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,A)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(M,b,N){const B=n.get(M);b!==void 0&&W(B.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&lt(M)}function gt(M){const b=M.texture,N=n.get(M),B=n.get(b);M.addEventListener("dispose",R);const A=M.textures,K=M.isWebGLCubeRenderTarget===!0,D=A.length>1;if(D||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=b.version,r.memory.textures++),K){N.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer[J]=[];for(let ct=0;ct<b.mipmaps.length;ct++)N.__webglFramebuffer[J][ct]=i.createFramebuffer()}else N.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){N.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)N.__webglFramebuffer[J]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(D)for(let J=0,ct=A.length;J<ct;J++){const At=n.get(A[J]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),r.memory.textures++)}if(M.samples>0&&Lt(M)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let J=0;J<A.length;J++){const ct=A[J];N.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[J]);const At=s.convert(ct.format,ct.colorSpace),xt=s.convert(ct.type),vt=S(ct.internalFormat,At,xt,ct.colorSpace,M.isXRRenderTarget===!0),tt=bt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,vt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,N.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(N.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),X(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)W(N.__webglFramebuffer[J][ct],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct);else W(N.__webglFramebuffer[J],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(D){for(let J=0,ct=A.length;J<ct;J++){const At=A[J],xt=n.get(At);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),X(i.TEXTURE_2D,At),W(N.__webglFramebuffer,M,At,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,0),p(At)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(J=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,B.__webglTexture),X(J,b),b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)W(N.__webglFramebuffer[ct],M,b,i.COLOR_ATTACHMENT0,J,ct);else W(N.__webglFramebuffer,M,b,i.COLOR_ATTACHMENT0,J,0);p(b)&&g(J),e.unbindTexture()}M.depthBuffer&&lt(M)}function rt(M){const b=M.textures;for(let N=0,B=b.length;N<B;N++){const A=b[N];if(p(A)){const K=y(M),D=n.get(A).__webglTexture;e.bindTexture(K,D),g(K),e.unbindTexture()}}}const pt=[],H=[];function Pt(M){if(M.samples>0){if(Lt(M)===!1){const b=M.textures,N=M.width,B=M.height;let A=i.COLOR_BUFFER_BIT;const K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(M),J=b.length>1;if(J)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[ct]);const At=n.get(b[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,N,B,0,0,N,B,A,i.NEAREST),l===!0&&(pt.length=0,H.length=0,pt.push(i.COLOR_ATTACHMENT0+ct),M.depthBuffer&&M.resolveDepthBuffer===!1&&(pt.push(K),H.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,D.__webglColorRenderbuffer[ct]);const At=n.get(b[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const b=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function bt(M){return Math.min(o.maxSamples,M.samples)}function Lt(M){const b=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function It(M){const b=r.render.frame;h.get(M)!==b&&(h.set(M,b),M.update())}function Ot(M,b){const N=M.colorSpace,B=M.format,A=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==As&&N!==Pi&&(Ae.getTransfer(N)===Ue?(B!==Sn||A!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),b}function I(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=Y,this.setTexture2D=it,this.setTexture2DArray=F,this.setTexture3D=mt,this.setTextureCube=q,this.rebindTextures=Mt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Lt}function Yv(i,t){function e(n,o=Pi){let s;const r=Ae.getTransfer(o);if(n===vi)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.BYTE;if(n===hh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===ph)return i.RGB;if(n===Sn)return i.RGBA;if(n===mh)return i.LUMINANCE;if(n===gh)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===la)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===Yr)if(r===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===U0||n===z0||n===N0||n===F0)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===U0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===z0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===N0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===F0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===O0||n===V0||n===k0)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===O0||n===V0)return r===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===k0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===B0||n===q0||n===H0||n===G0||n===W0||n===X0||n===Y0||n===Z0||n===$0||n===j0||n===K0||n===J0||n===Q0||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===B0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===q0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===H0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===G0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===W0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===X0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Y0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Z0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===j0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===K0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===J0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Q0)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return r===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===el||n===nl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zr)return r===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===il||n===ol||n===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Zv extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qn extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $v={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`;class Jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new vn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xn({vertexShader:jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qv extends Es{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const v=new Jv,p=e.getContextAttributes();let g=null,y=null;const S=[],_=[],L=new Vt;let C=null;const R=new Dn;R.viewport=new Te;const T=new Dn;T.viewport=new Te;const E=[R,T],w=new Zv;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let z=S[x];return z===void 0&&(z=new Ja,S[x]=z),z.getTargetRaySpace()},this.getControllerGrip=function(x){let z=S[x];return z===void 0&&(z=new Ja,S[x]=z),z.getGripSpace()},this.getHand=function(x){let z=S[x];return z===void 0&&(z=new Ja,S[x]=z),z.getHandSpace()};function k(x){const z=_.indexOf(x.inputSource);if(z===-1)return;const W=S[z];W!==void 0&&(W.update(x.inputSource,x.frame,c||r),W.dispatchEvent({type:x.type,data:x.inputSource}))}function Z(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",it);for(let x=0;x<S.length;x++){const z=_[x];z!==null&&(_[x]=null,S[x].disconnect(z))}U=null,Y=null,v.reset(),t.setRenderTarget(g),d=null,f=null,u=null,o=null,y=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){s=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){a=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(x){c=x},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(x){if(o=x,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",it),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),o.renderState.layers===void 0){const z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,e,z),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new xi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let z=null,W=null,nt=null;p.depth&&(nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=p.stencil?ys:ps,W=p.stencil?Ms:Oi);const et={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=new XRWebGLBinding(o,e),f=u.createProjectionLayer(et),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new xi(f.textureWidth,f.textureHeight,{format:Sn,type:vi,depthTexture:new Ul(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),dt.setContext(o),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function it(x){for(let z=0;z<x.removed.length;z++){const W=x.removed[z],nt=_.indexOf(W);nt>=0&&(_[nt]=null,S[nt].disconnect(W))}for(let z=0;z<x.added.length;z++){const W=x.added[z];let nt=_.indexOf(W);if(nt===-1){for(let lt=0;lt<S.length;lt++)if(lt>=_.length){_.push(W),nt=lt;break}else if(_[lt]===null){_[lt]=W,nt=lt;break}if(nt===-1)break}const et=S[nt];et&&et.connect(W)}}const F=new G,mt=new G;function q(x,z,W){F.setFromMatrixPosition(z.matrixWorld),mt.setFromMatrixPosition(W.matrixWorld);const nt=F.distanceTo(mt),et=z.projectionMatrix.elements,lt=W.projectionMatrix.elements,Mt=et[14]/(et[10]-1),gt=et[14]/(et[10]+1),rt=(et[9]+1)/et[5],pt=(et[9]-1)/et[5],H=(et[8]-1)/et[0],Pt=(lt[8]+1)/lt[0],bt=Mt*H,Lt=Mt*Pt,It=nt/(-H+Pt),Ot=It*-H;if(z.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(Ot),x.translateZ(It),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert(),et[10]===-1)x.projectionMatrix.copy(z.projectionMatrix),x.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const I=Mt+It,M=gt+It,b=bt-Ot,N=Lt+(nt-Ot),B=rt*gt/M*I,A=pt*gt/M*I;x.projectionMatrix.makePerspective(b,N,B,A,I,M),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}}function ot(x,z){z===null?x.matrixWorld.copy(x.matrix):x.matrixWorld.multiplyMatrices(z.matrixWorld,x.matrix),x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(o===null)return;let z=x.near,W=x.far;v.texture!==null&&(v.depthNear>0&&(z=v.depthNear),v.depthFar>0&&(W=v.depthFar)),w.near=T.near=R.near=z,w.far=T.far=R.far=W,(U!==w.near||Y!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,Y=w.far),R.layers.mask=x.layers.mask|2,T.layers.mask=x.layers.mask|4,w.layers.mask=R.layers.mask|T.layers.mask;const nt=x.parent,et=w.cameras;ot(w,nt);for(let lt=0;lt<et.length;lt++)ot(et[lt],nt);et.length===2?q(w,R,T):w.projectionMatrix.copy(R.projectionMatrix),Tt(x,w,nt)};function Tt(x,z,W){W===null?x.matrix.copy(z.matrixWorld):(x.matrix.copy(W.matrixWorld),x.matrix.invert(),x.matrix.multiply(z.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(z.projectionMatrix),x.projectionMatrixInverse.copy(z.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=ws*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(x){l=x,f!==null&&(f.fixedFoveation=x),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=x)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let P=null;function X(x,z){if(h=z.getViewerPose(c||r),m=z,h!==null){const W=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let nt=!1;W.length!==w.cameras.length&&(w.cameras.length=0,nt=!0);for(let lt=0;lt<W.length;lt++){const Mt=W[lt];let gt=null;if(d!==null)gt=d.getViewport(Mt);else{const pt=u.getViewSubImage(f,Mt);gt=pt.viewport,lt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(y))}let rt=E[lt];rt===void 0&&(rt=new Dn,rt.layers.enable(lt),rt.viewport=new Te,E[lt]=rt),rt.matrix.fromArray(Mt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Mt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(gt.x,gt.y,gt.width,gt.height),lt===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),nt===!0&&w.cameras.push(rt)}const et=o.enabledFeatures;if(et&&et.includes("depth-sensing")){const lt=u.getDepthInformation(W[0]);lt&&lt.isValid&&lt.texture&&v.init(t,lt,o.renderState)}}for(let W=0;W<S.length;W++){const nt=_[W],et=S[W];nt!==null&&et!==void 0&&et.update(nt,z,c||r)}P&&P(x,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}const dt=new Lh;dt.setAnimationLoop(X),this.setAnimationLoop=function(x){P=x},this.dispose=function(){}}}const go=new an,tx=new ee;function ex(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ch(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function o(p,g,y,S,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,_)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),v(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=t.get(g),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,go.copy(_),go.x*=-1,go.y*=-1,go.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),p.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(go)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function nx(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const _=S.program;n.uniformBlockBinding(y,_)}function c(y,S){let _=o[y.id];_===void 0&&(m(y),_=h(y),o[y.id]=_,y.addEventListener("dispose",p));const L=S.program;n.updateUBOMapping(y,L);const C=t.render.frame;s[y.id]!==C&&(f(y),s[y.id]=C)}function h(y){const S=u();y.__bindingPointIndex=S;const _=i.createBuffer(),L=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const S=o[y.id],_=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,R=_.length;C<R;C++){const T=Array.isArray(_[C])?_[C]:[_[C]];for(let E=0,w=T.length;E<w;E++){const U=T[E];if(d(U,C,E,L)===!0){const Y=U.__offset,k=Array.isArray(U.value)?U.value:[U.value];let Z=0;for(let it=0;it<k.length;it++){const F=k[it],mt=v(F);typeof F=="number"||typeof F=="boolean"?(U.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,Y+Z,U.__data)):F.isMatrix3?(U.__data[0]=F.elements[0],U.__data[1]=F.elements[1],U.__data[2]=F.elements[2],U.__data[3]=0,U.__data[4]=F.elements[3],U.__data[5]=F.elements[4],U.__data[6]=F.elements[5],U.__data[7]=0,U.__data[8]=F.elements[6],U.__data[9]=F.elements[7],U.__data[10]=F.elements[8],U.__data[11]=0):(F.toArray(U.__data,Z),Z+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,_,L){const C=y.value,R=S+"_"+_;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{const T=L[R];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return L[R]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function m(y){const S=y.uniforms;let _=0;const L=16;for(let R=0,T=S.length;R<T;R++){const E=Array.isArray(S[R])?S[R]:[S[R]];for(let w=0,U=E.length;w<U;w++){const Y=E[w],k=Array.isArray(Y.value)?Y.value:[Y.value];for(let Z=0,it=k.length;Z<it;Z++){const F=k[Z],mt=v(F),q=_%L,ot=q%mt.boundary,Tt=q+ot;_+=ot,Tt!==0&&L-Tt<mt.storage&&(_+=L-Tt),Y.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=mt.storage}}}const C=_%L;return C>0&&(_+=L-C),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function p(y){const S=y.target;S.removeEventListener("dispose",p);const _=r.indexOf(S.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function g(){for(const y in o)i.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:l,update:c,dispose:g}}class ix{constructor(t={}){const{canvas:e=Bd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const m=new Uint32Array(4),v=new Int32Array(4);let p=null,g=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=zi,this.toneMappingExposure=1;const _=this;let L=!1,C=0,R=0,T=null,E=-1,w=null;const U=new Te,Y=new Te;let k=null;const Z=new Kt(0);let it=0,F=e.width,mt=e.height,q=1,ot=null,Tt=null;const P=new Te(0,0,F,mt),X=new Te(0,0,F,mt);let dt=!1;const x=new ua;let z=!1,W=!1;const nt=new ee,et=new ee,lt=new G,Mt=new Te,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function pt(){return T===null?q:1}let H=n;function Pt(O,ut){return e.getContext(O,ut)}try{const O={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",kt,!1),H===null){const ut="webgl2";if(H=Pt(ut,O),H===null)throw Pt(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let bt,Lt,It,Ot,I,M,b,N,B,A,K,D,J,ct,At,xt,vt,tt,st,at,Ct,Gt,Ft,V;function Dt(){bt=new lg(H),bt.init(),Gt=new Yv(H,bt),Lt=new ng(H,bt,t,Gt),It=new Gv(H,bt),Lt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),Ot=new hg(H),I=new Rv,M=new Xv(H,bt,It,I,Lt,Gt,Ot),b=new og(_),N=new ag(_),B=new xp(H),Ft=new tg(H,B),A=new cg(H,B,Ot,Ft),K=new dg(H,A,B,Ot),st=new fg(H,Lt,M),xt=new ig(I),D=new Cv(_,b,N,bt,Lt,Ft,xt),J=new ex(_,I),ct=new Lv,At=new Fv(bt),tt=new Q1(_,b,N,It,K,d,l),vt=new qv(_,K,Lt),V=new nx(H,Ot,Lt,It),at=new eg(H,bt,Ot),Ct=new ug(H,bt,Ot),Ot.programs=D.programs,_.capabilities=Lt,_.extensions=bt,_.properties=I,_.renderLists=ct,_.shadowMap=vt,_.state=It,_.info=Ot}Dt();const _t=new Qv(_,H);this.xr=_t,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const O=bt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=bt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(O){O!==void 0&&(q=O,this.setSize(F,mt,!1))},this.getSize=function(O){return O.set(F,mt)},this.setSize=function(O,ut,wt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=O,mt=ut,e.width=Math.floor(O*q),e.height=Math.floor(ut*q),wt===!0&&(e.style.width=O+"px",e.style.height=ut+"px"),this.setViewport(0,0,O,ut)},this.getDrawingBufferSize=function(O){return O.set(F*q,mt*q).floor()},this.setDrawingBufferSize=function(O,ut,wt){F=O,mt=ut,q=wt,e.width=Math.floor(O*wt),e.height=Math.floor(ut*wt),this.setViewport(0,0,O,ut)},this.getCurrentViewport=function(O){return O.copy(U)},this.getViewport=function(O){return O.copy(P)},this.setViewport=function(O,ut,wt,St){O.isVector4?P.set(O.x,O.y,O.z,O.w):P.set(O,ut,wt,St),It.viewport(U.copy(P).multiplyScalar(q).round())},this.getScissor=function(O){return O.copy(X)},this.setScissor=function(O,ut,wt,St){O.isVector4?X.set(O.x,O.y,O.z,O.w):X.set(O,ut,wt,St),It.scissor(Y.copy(X).multiplyScalar(q).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(O){It.setScissorTest(dt=O)},this.setOpaqueSort=function(O){ot=O},this.setTransparentSort=function(O){Tt=O},this.getClearColor=function(O){return O.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(O=!0,ut=!0,wt=!0){let St=0;if(O){let ht=!1;if(T!==null){const Ht=T.texture.format;ht=Ht===Pl||Ht===Rl||Ht===la}if(ht){const Ht=T.texture.type,Zt=Ht===vi||Ht===Oi||Ht===Qs||Ht===Ms||Ht===El||Ht===Tl,Qt=tt.getClearColor(),te=tt.getClearAlpha(),ae=Qt.r,j=Qt.g,$=Qt.b;Zt?(m[0]=ae,m[1]=j,m[2]=$,m[3]=te,H.clearBufferuiv(H.COLOR,0,m)):(v[0]=ae,v[1]=j,v[2]=$,v[3]=te,H.clearBufferiv(H.COLOR,0,v))}else St|=H.COLOR_BUFFER_BIT}ut&&(St|=H.DEPTH_BUFFER_BIT),wt&&(St|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ct.dispose(),At.dispose(),I.dispose(),b.dispose(),N.dispose(),K.dispose(),Ft.dispose(),V.dispose(),D.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Mi),_t.removeEventListener("sessionend",Yn),_n.stop()};function Rt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const O=Ot.autoReset,ut=vt.enabled,wt=vt.autoUpdate,St=vt.needsUpdate,ht=vt.type;Dt(),Ot.autoReset=O,vt.enabled=ut,vt.autoUpdate=wt,vt.needsUpdate=St,vt.type=ht}function kt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Wt(O){const ut=O.target;ut.removeEventListener("dispose",Wt),Ce(ut)}function Ce(O){Pe(O),I.remove(O)}function Pe(O){const ut=I.get(O).programs;ut!==void 0&&(ut.forEach(function(wt){D.releaseProgram(wt)}),O.isShaderMaterial&&D.releaseShaderCache(O))}this.renderBufferDirect=function(O,ut,wt,St,ht,Ht){ut===null&&(ut=gt);const Zt=ht.isMesh&&ht.matrixWorld.determinant()<0,Qt=Fo(O,ut,wt,St,ht);It.setMaterial(St,Zt);let te=wt.index,ae=1;if(St.wireframe===!0){if(te=A.getWireframeAttribute(wt),te===void 0)return;ae=2}const j=wt.drawRange,$=wt.attributes.position;let Q=j.start*ae,yt=(j.start+j.count)*ae;Ht!==null&&(Q=Math.max(Q,Ht.start*ae),yt=Math.min(yt,(Ht.start+Ht.count)*ae)),te!==null?(Q=Math.max(Q,0),yt=Math.min(yt,te.count)):$!=null&&(Q=Math.max(Q,0),yt=Math.min(yt,$.count));const Nt=yt-Q;if(Nt<0||Nt===1/0)return;Ft.setup(ht,St,Qt,wt,te);let Xt,qt=at;if(te!==null&&(Xt=B.get(te),qt=Ct,qt.setIndex(Xt)),ht.isMesh)St.wireframe===!0?(It.setLineWidth(St.wireframeLinewidth*pt()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(ht.isLine){let Bt=St.linewidth;Bt===void 0&&(Bt=1),It.setLineWidth(Bt*pt()),ht.isLineSegments?qt.setMode(H.LINES):ht.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else ht.isPoints?qt.setMode(H.POINTS):ht.isSprite&&qt.setMode(H.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)qt.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))qt.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{const Bt=ht._multiDrawStarts,me=ht._multiDrawCounts,le=ht._multiDrawCount,un=te?B.get(te).bytesPerElement:1,Wi=I.get(St).currentProgram.getUniforms();for(let hn=0;hn<le;hn++)Wi.setValue(H,"_gl_DrawID",hn),qt.render(Bt[hn]/un,me[hn])}else if(ht.isInstancedMesh)qt.renderInstances(Q,Nt,ht.count);else if(wt.isInstancedBufferGeometry){const Bt=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,me=Math.min(wt.instanceCount,Bt);qt.renderInstances(Q,Nt,me)}else qt.render(Q,Nt)};function re(O,ut,wt){O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=Pn,O.needsUpdate=!0,gn(O,ut,wt),O.side=so,O.needsUpdate=!0,gn(O,ut,wt),O.side=$e):gn(O,ut,wt)}this.compile=function(O,ut,wt=null){wt===null&&(wt=O),g=At.get(wt),g.init(ut),S.push(g),wt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ut.layers)&&(g.pushLight(ht),ht.castShadow&&g.pushShadow(ht))}),O!==wt&&O.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ut.layers)&&(g.pushLight(ht),ht.castShadow&&g.pushShadow(ht))}),g.setupLights();const St=new Set;return O.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;const Ht=ht.material;if(Ht)if(Array.isArray(Ht))for(let Zt=0;Zt<Ht.length;Zt++){const Qt=Ht[Zt];re(Qt,wt,ht),St.add(Qt)}else re(Ht,wt,ht),St.add(Ht)}),S.pop(),g=null,St},this.compileAsync=function(O,ut,wt=null){const St=this.compile(O,ut,wt);return new Promise(ht=>{function Ht(){if(St.forEach(function(Zt){I.get(Zt).currentProgram.isReady()&&St.delete(Zt)}),St.size===0){ht(O);return}setTimeout(Ht,10)}bt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ze=null;function Ke(O){Ze&&Ze(O)}function Mi(){_n.stop()}function Yn(){_n.start()}const _n=new Lh;_n.setAnimationLoop(Ke),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(O){Ze=O,_t.setAnimationLoop(O),O===null?_n.stop():_n.start()},_t.addEventListener("sessionstart",Mi),_t.addEventListener("sessionend",Yn),this.render=function(O,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(ut),ut=_t.getCamera()),O.isScene===!0&&O.onBeforeRender(_,O,ut,T),g=At.get(O,S.length),g.init(ut),S.push(g),et.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),x.setFromProjectionMatrix(et),W=this.localClippingEnabled,z=xt.init(this.clippingPlanes,W),p=ct.get(O,y.length),p.init(),y.push(p),_t.enabled===!0&&_t.isPresenting===!0){const Ht=_.xr.getDepthSensingMesh();Ht!==null&&lo(Ht,ut,-1/0,_.sortObjects)}lo(O,ut,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ot,Tt),rt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,rt&&tt.addToRenderList(p,O),this.info.render.frame++,z===!0&&xt.beginShadows();const wt=g.state.shadowsArray;vt.render(wt,O,ut),z===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const St=p.opaque,ht=p.transmissive;if(g.setupLights(),ut.isArrayCamera){const Ht=ut.cameras;if(ht.length>0)for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const te=Ht[Zt];co(St,ht,O,te)}rt&&tt.render(O);for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const te=Ht[Zt];qi(p,O,te,te.viewport)}}else ht.length>0&&co(St,ht,O,ut),rt&&tt.render(O),qi(p,O,ut);T!==null&&(M.updateMultisampleRenderTarget(T),M.updateRenderTargetMipmap(T)),O.isScene===!0&&O.onAfterRender(_,O,ut),Ft.resetDefaultState(),E=-1,w=null,S.pop(),S.length>0?(g=S[S.length-1],z===!0&&xt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function lo(O,ut,wt,St){if(O.visible===!1)return;if(O.layers.test(ut.layers)){if(O.isGroup)wt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ut);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||x.intersectsSprite(O)){St&&Mt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(et);const Zt=K.update(O),Qt=O.material;Qt.visible&&p.push(O,Zt,Qt,wt,Mt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||x.intersectsObject(O))){const Zt=K.update(O),Qt=O.material;if(St&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Mt.copy(O.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Mt.copy(Zt.boundingSphere.center)),Mt.applyMatrix4(O.matrixWorld).applyMatrix4(et)),Array.isArray(Qt)){const te=Zt.groups;for(let ae=0,j=te.length;ae<j;ae++){const $=te[ae],Q=Qt[$.materialIndex];Q&&Q.visible&&p.push(O,Zt,Q,wt,Mt.z,$)}}else Qt.visible&&p.push(O,Zt,Qt,wt,Mt.z,null)}}const Ht=O.children;for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++)lo(Ht[Zt],ut,wt,St)}function qi(O,ut,wt,St){const ht=O.opaque,Ht=O.transmissive,Zt=O.transparent;g.setupLightsView(wt),z===!0&&xt.setGlobalState(_.clippingPlanes,wt),St&&It.viewport(U.copy(St)),ht.length>0&&Hi(ht,ut,wt),Ht.length>0&&Hi(Ht,ut,wt),Zt.length>0&&Hi(Zt,ut,wt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function co(O,ut,wt,St){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[St.id]===void 0&&(g.state.transmissionRenderTarget[St.id]=new xi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?Vi:vi,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const Ht=g.state.transmissionRenderTarget[St.id],Zt=St.viewport||U;Ht.setSize(Zt.z,Zt.w);const Qt=_.getRenderTarget();_.setRenderTarget(Ht),_.getClearColor(Z),it=_.getClearAlpha(),it<1&&_.setClearColor(16777215,.5),_.clear(),rt&&tt.render(wt);const te=_.toneMapping;_.toneMapping=zi;const ae=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),g.setupLightsView(St),z===!0&&xt.setGlobalState(_.clippingPlanes,St),Hi(O,wt,St),M.updateMultisampleRenderTarget(Ht),M.updateRenderTargetMipmap(Ht),bt.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let $=0,Q=ut.length;$<Q;$++){const yt=ut[$],Nt=yt.object,Xt=yt.geometry,qt=yt.material,Bt=yt.group;if(qt.side===$e&&Nt.layers.test(St.layers)){const me=qt.side;qt.side=Pn,qt.needsUpdate=!0,zo(Nt,wt,St,Xt,qt,Bt),qt.side=me,qt.needsUpdate=!0,j=!0}}j===!0&&(M.updateMultisampleRenderTarget(Ht),M.updateRenderTargetMipmap(Ht))}_.setRenderTarget(Qt),_.setClearColor(Z,it),ae!==void 0&&(St.viewport=ae),_.toneMapping=te}function Hi(O,ut,wt){const St=ut.isScene===!0?ut.overrideMaterial:null;for(let ht=0,Ht=O.length;ht<Ht;ht++){const Zt=O[ht],Qt=Zt.object,te=Zt.geometry,ae=St===null?Zt.material:St,j=Zt.group;Qt.layers.test(wt.layers)&&zo(Qt,ut,wt,te,ae,j)}}function zo(O,ut,wt,St,ht,Ht){O.onBeforeRender(_,ut,wt,St,ht,Ht),O.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ht.onBeforeRender(_,ut,wt,St,O,Ht),ht.transparent===!0&&ht.side===$e&&ht.forceSinglePass===!1?(ht.side=Pn,ht.needsUpdate=!0,_.renderBufferDirect(wt,ut,St,ht,O,Ht),ht.side=so,ht.needsUpdate=!0,_.renderBufferDirect(wt,ut,St,ht,O,Ht),ht.side=$e):_.renderBufferDirect(wt,ut,St,ht,O,Ht),O.onAfterRender(_,ut,wt,St,ht,Ht)}function gn(O,ut,wt){ut.isScene!==!0&&(ut=gt);const St=I.get(O),ht=g.state.lights,Ht=g.state.shadowsArray,Zt=ht.state.version,Qt=D.getParameters(O,ht.state,Ht,ut,wt),te=D.getProgramCacheKey(Qt);let ae=St.programs;St.environment=O.isMeshStandardMaterial?ut.environment:null,St.fog=ut.fog,St.envMap=(O.isMeshStandardMaterial?N:b).get(O.envMap||St.environment),St.envMapRotation=St.environment!==null&&O.envMap===null?ut.environmentRotation:O.envMapRotation,ae===void 0&&(O.addEventListener("dispose",Wt),ae=new Map,St.programs=ae);let j=ae.get(te);if(j!==void 0){if(St.currentProgram===j&&St.lightsStateVersion===Zt)return No(O,Qt),j}else Qt.uniforms=D.getUniforms(O),O.onBeforeCompile(Qt,_),j=D.acquireProgram(Qt,te),ae.set(te,j),St.uniforms=Qt.uniforms;const $=St.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&($.clippingPlanes=xt.uniform),No(O,Qt),St.needsLights=zn(O),St.lightsStateVersion=Zt,St.needsLights&&($.ambientLightColor.value=ht.state.ambient,$.lightProbe.value=ht.state.probe,$.directionalLights.value=ht.state.directional,$.directionalLightShadows.value=ht.state.directionalShadow,$.spotLights.value=ht.state.spot,$.spotLightShadows.value=ht.state.spotShadow,$.rectAreaLights.value=ht.state.rectArea,$.ltc_1.value=ht.state.rectAreaLTC1,$.ltc_2.value=ht.state.rectAreaLTC2,$.pointLights.value=ht.state.point,$.pointLightShadows.value=ht.state.pointShadow,$.hemisphereLights.value=ht.state.hemi,$.directionalShadowMap.value=ht.state.directionalShadowMap,$.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,$.spotShadowMap.value=ht.state.spotShadowMap,$.spotLightMatrix.value=ht.state.spotLightMatrix,$.spotLightMap.value=ht.state.spotLightMap,$.pointShadowMap.value=ht.state.pointShadowMap,$.pointShadowMatrix.value=ht.state.pointShadowMatrix),St.currentProgram=j,St.uniformsList=null,j}function Zn(O){if(O.uniformsList===null){const ut=O.currentProgram.getUniforms();O.uniformsList=$r.seqWithValue(ut.seq,O.uniforms)}return O.uniformsList}function No(O,ut){const wt=I.get(O);wt.outputColorSpace=ut.outputColorSpace,wt.batching=ut.batching,wt.batchingColor=ut.batchingColor,wt.instancing=ut.instancing,wt.instancingColor=ut.instancingColor,wt.instancingMorph=ut.instancingMorph,wt.skinning=ut.skinning,wt.morphTargets=ut.morphTargets,wt.morphNormals=ut.morphNormals,wt.morphColors=ut.morphColors,wt.morphTargetsCount=ut.morphTargetsCount,wt.numClippingPlanes=ut.numClippingPlanes,wt.numIntersection=ut.numClipIntersection,wt.vertexAlphas=ut.vertexAlphas,wt.vertexTangents=ut.vertexTangents,wt.toneMapping=ut.toneMapping}function Fo(O,ut,wt,St,ht){ut.isScene!==!0&&(ut=gt),M.resetTextureUnits();const Ht=ut.fog,Zt=St.isMeshStandardMaterial?ut.environment:null,Qt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:As,te=(St.isMeshStandardMaterial?N:b).get(St.envMap||Zt),ae=St.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,j=!!wt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),$=!!wt.morphAttributes.position,Q=!!wt.morphAttributes.normal,yt=!!wt.morphAttributes.color;let Nt=zi;St.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Nt=_.toneMapping);const Xt=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,qt=Xt!==void 0?Xt.length:0,Bt=I.get(St),me=g.state.lights;if(z===!0&&(W===!0||O!==w)){const fn=O===w&&St.id===E;xt.setState(St,O,fn)}let le=!1;St.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==me.state.version||Bt.outputColorSpace!==Qt||ht.isBatchedMesh&&Bt.batching===!1||!ht.isBatchedMesh&&Bt.batching===!0||ht.isBatchedMesh&&Bt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&Bt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&Bt.instancing===!1||!ht.isInstancedMesh&&Bt.instancing===!0||ht.isSkinnedMesh&&Bt.skinning===!1||!ht.isSkinnedMesh&&Bt.skinning===!0||ht.isInstancedMesh&&Bt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Bt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Bt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Bt.instancingMorph===!1&&ht.morphTexture!==null||Bt.envMap!==te||St.fog===!0&&Bt.fog!==Ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==xt.numPlanes||Bt.numIntersection!==xt.numIntersection)||Bt.vertexAlphas!==ae||Bt.vertexTangents!==j||Bt.morphTargets!==$||Bt.morphNormals!==Q||Bt.morphColors!==yt||Bt.toneMapping!==Nt||Bt.morphTargetsCount!==qt)&&(le=!0):(le=!0,Bt.__version=St.version);let un=Bt.currentProgram;le===!0&&(un=gn(St,ut,ht));let Wi=!1,hn=!1,Xi=!1;const Fe=un.getUniforms(),Nn=Bt.uniforms;if(It.useProgram(un.program)&&(Wi=!0,hn=!0,Xi=!0),St.id!==E&&(E=St.id,hn=!0),Wi||w!==O){It.buffers.depth.getReversed()?(nt.copy(O.projectionMatrix),Hd(nt),Gd(nt),Fe.setValue(H,"projectionMatrix",nt)):Fe.setValue(H,"projectionMatrix",O.projectionMatrix),Fe.setValue(H,"viewMatrix",O.matrixWorldInverse);const ni=Fe.map.cameraPosition;ni!==void 0&&ni.setValue(H,lt.setFromMatrixPosition(O.matrixWorld)),Lt.logarithmicDepthBuffer&&Fe.setValue(H,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Fe.setValue(H,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,hn=!0,Xi=!0)}if(ht.isSkinnedMesh){Fe.setOptional(H,ht,"bindMatrix"),Fe.setOptional(H,ht,"bindMatrixInverse");const fn=ht.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Fe.setValue(H,"boneTexture",fn.boneTexture,M))}ht.isBatchedMesh&&(Fe.setOptional(H,ht,"batchingTexture"),Fe.setValue(H,"batchingTexture",ht._matricesTexture,M),Fe.setOptional(H,ht,"batchingIdTexture"),Fe.setValue(H,"batchingIdTexture",ht._indirectTexture,M),Fe.setOptional(H,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Fe.setValue(H,"batchingColorTexture",ht._colorsTexture,M));const Fn=wt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&st.update(ht,wt,un),(hn||Bt.receiveShadow!==ht.receiveShadow)&&(Bt.receiveShadow=ht.receiveShadow,Fe.setValue(H,"receiveShadow",ht.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(Nn.envMap.value=te,Nn.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&ut.environment!==null&&(Nn.envMapIntensity.value=ut.environmentIntensity),hn&&(Fe.setValue(H,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Gi(Nn,Xi),Ht&&St.fog===!0&&J.refreshFogUniforms(Nn,Ht),J.refreshMaterialUniforms(Nn,St,q,mt,g.state.transmissionRenderTarget[O.id]),$r.upload(H,Zn(Bt),Nn,M)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&($r.upload(H,Zn(Bt),Nn,M),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Fe.setValue(H,"center",ht.center),Fe.setValue(H,"modelViewMatrix",ht.modelViewMatrix),Fe.setValue(H,"normalMatrix",ht.normalMatrix),Fe.setValue(H,"modelMatrix",ht.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){const fn=St.uniformsGroups;for(let ni=0,ii=fn.length;ni<ii;ni++){const tc=fn[ni];V.update(tc,un),V.bind(tc,un)}}return un}function Gi(O,ut){O.ambientLightColor.needsUpdate=ut,O.lightProbe.needsUpdate=ut,O.directionalLights.needsUpdate=ut,O.directionalLightShadows.needsUpdate=ut,O.pointLights.needsUpdate=ut,O.pointLightShadows.needsUpdate=ut,O.spotLights.needsUpdate=ut,O.spotLightShadows.needsUpdate=ut,O.rectAreaLights.needsUpdate=ut,O.hemisphereLights.needsUpdate=ut}function zn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(O,ut,wt){I.get(O.texture).__webglTexture=ut,I.get(O.depthTexture).__webglTexture=wt;const St=I.get(O);St.__hasExternalTextures=!0,St.__autoAllocateDepthBuffer=wt===void 0,St.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),St.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ut){const wt=I.get(O);wt.__webglFramebuffer=ut,wt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(O,ut=0,wt=0){T=O,C=ut,R=wt;let St=!0,ht=null,Ht=!1,Zt=!1;if(O){const te=I.get(O);if(te.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(H.FRAMEBUFFER,null),St=!1;else if(te.__webglFramebuffer===void 0)M.setupRenderTarget(O);else if(te.__hasExternalTextures)M.rebindTextures(O,I.get(O.texture).__webglTexture,I.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const $=O.depthTexture;if(te.__boundDepthTexture!==$){if($!==null&&I.has($)&&(O.width!==$.image.width||O.height!==$.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(O)}}const ae=O.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Zt=!0);const j=I.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(j[ut])?ht=j[ut][wt]:ht=j[ut],Ht=!0):O.samples>0&&M.useMultisampledRTT(O)===!1?ht=I.get(O).__webglMultisampledFramebuffer:Array.isArray(j)?ht=j[wt]:ht=j,U.copy(O.viewport),Y.copy(O.scissor),k=O.scissorTest}else U.copy(P).multiplyScalar(q).floor(),Y.copy(X).multiplyScalar(q).floor(),k=dt;if(It.bindFramebuffer(H.FRAMEBUFFER,ht)&&St&&It.drawBuffers(O,ht),It.viewport(U),It.scissor(Y),It.setScissorTest(k),Ht){const te=I.get(O.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ut,te.__webglTexture,wt)}else if(Zt){const te=I.get(O.texture),ae=ut||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,te.__webglTexture,wt||0,ae)}E=-1},this.readRenderTargetPixels=function(O,ut,wt,St,ht,Ht,Zt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Zt!==void 0&&(Qt=Qt[Zt]),Qt){It.bindFramebuffer(H.FRAMEBUFFER,Qt);try{const te=O.texture,ae=te.format,j=te.type;if(!Lt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(j)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=O.width-St&&wt>=0&&wt<=O.height-ht&&H.readPixels(ut,wt,St,ht,Gt.convert(ae),Gt.convert(j),Ht)}finally{const te=T!==null?I.get(T).__webglFramebuffer:null;It.bindFramebuffer(H.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(O,ut,wt,St,ht,Ht,Zt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Zt!==void 0&&(Qt=Qt[Zt]),Qt){const te=O.texture,ae=te.format,j=te.type;if(!Lt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(j))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ut>=0&&ut<=O.width-St&&wt>=0&&wt<=O.height-ht){It.bindFramebuffer(H.FRAMEBUFFER,Qt);const $=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,$),H.bufferData(H.PIXEL_PACK_BUFFER,Ht.byteLength,H.STREAM_READ),H.readPixels(ut,wt,St,ht,Gt.convert(ae),Gt.convert(j),0);const Q=T!==null?I.get(T).__webglFramebuffer:null;It.bindFramebuffer(H.FRAMEBUFFER,Q);const yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await qd(H,yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,$),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ht),H.deleteBuffer($),H.deleteSync(yt),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ut=null,wt=0){O.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ut=arguments[0]||null,O=arguments[1]);const St=Math.pow(2,-wt),ht=Math.floor(O.image.width*St),Ht=Math.floor(O.image.height*St),Zt=ut!==null?ut.x:0,Qt=ut!==null?ut.y:0;M.setTexture2D(O,0),H.copyTexSubImage2D(H.TEXTURE_2D,wt,0,0,Zt,Qt,ht,Ht),It.unbindTexture()},this.copyTextureToTexture=function(O,ut,wt=null,St=null,ht=0){O.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),St=arguments[0]||null,O=arguments[1],ut=arguments[2],ht=arguments[3]||0,wt=null);let Ht,Zt,Qt,te,ae,j,$,Q,yt;const Nt=O.isCompressedTexture?O.mipmaps[ht]:O.image;wt!==null?(Ht=wt.max.x-wt.min.x,Zt=wt.max.y-wt.min.y,Qt=wt.isBox3?wt.max.z-wt.min.z:1,te=wt.min.x,ae=wt.min.y,j=wt.isBox3?wt.min.z:0):(Ht=Nt.width,Zt=Nt.height,Qt=Nt.depth||1,te=0,ae=0,j=0),St!==null?($=St.x,Q=St.y,yt=St.z):($=0,Q=0,yt=0);const Xt=Gt.convert(ut.format),qt=Gt.convert(ut.type);let Bt;ut.isData3DTexture?(M.setTexture3D(ut,0),Bt=H.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(M.setTexture2DArray(ut,0),Bt=H.TEXTURE_2D_ARRAY):(M.setTexture2D(ut,0),Bt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ut.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,ut.unpackAlignment);const me=H.getParameter(H.UNPACK_ROW_LENGTH),le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),un=H.getParameter(H.UNPACK_SKIP_PIXELS),Wi=H.getParameter(H.UNPACK_SKIP_ROWS),hn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,te),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,j);const Xi=O.isDataArrayTexture||O.isData3DTexture,Fe=ut.isDataArrayTexture||ut.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){const Nn=I.get(O),Fn=I.get(ut),fn=I.get(Nn.__renderTarget),ni=I.get(Fn.__renderTarget);It.bindFramebuffer(H.READ_FRAMEBUFFER,fn.__webglFramebuffer),It.bindFramebuffer(H.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Qt;ii++)Xi&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,I.get(O).__webglTexture,ht,j+ii),O.isDepthTexture?(Fe&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,I.get(ut).__webglTexture,ht,yt+ii),H.blitFramebuffer(te,ae,Ht,Zt,$,Q,Ht,Zt,H.DEPTH_BUFFER_BIT,H.NEAREST)):Fe?H.copyTexSubImage3D(Bt,ht,$,Q,yt+ii,te,ae,Ht,Zt):H.copyTexSubImage2D(Bt,ht,$,Q,yt+ii,te,ae,Ht,Zt);It.bindFramebuffer(H.READ_FRAMEBUFFER,null),It.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fe?O.isDataTexture||O.isData3DTexture?H.texSubImage3D(Bt,ht,$,Q,yt,Ht,Zt,Qt,Xt,qt,Nt.data):ut.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,ht,$,Q,yt,Ht,Zt,Qt,Xt,Nt.data):H.texSubImage3D(Bt,ht,$,Q,yt,Ht,Zt,Qt,Xt,qt,Nt):O.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ht,$,Q,Ht,Zt,Xt,qt,Nt.data):O.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ht,$,Q,Nt.width,Nt.height,Xt,Nt.data):H.texSubImage2D(H.TEXTURE_2D,ht,$,Q,Ht,Zt,Xt,qt,Nt);H.pixelStorei(H.UNPACK_ROW_LENGTH,me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,un),H.pixelStorei(H.UNPACK_SKIP_ROWS,Wi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,hn),ht===0&&ut.generateMipmaps&&H.generateMipmap(Bt),It.unbindTexture()},this.copyTextureToTexture3D=function(O,ut,wt=null,St=null,ht=0){return O.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),wt=arguments[0]||null,St=arguments[1]||null,O=arguments[2],ut=arguments[3],ht=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ut,wt,St,ht)},this.initRenderTarget=function(O){I.get(O).__webglFramebuffer===void 0&&M.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?M.setTextureCube(O,0):O.isData3DTexture?M.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?M.setTexture2DArray(O,0):M.setTexture2D(O,0),It.unbindTexture()},this.resetState=function(){C=0,R=0,T=null,It.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class zl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nl extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const tu=new G,eu=new Te,nu=new Te,ox=new G,iu=new ee,Pr=new G,Qa=new qn,ou=new ee,t0=new Il;class sx extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oc,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pr),this.boundingBox.expandByPoint(Pr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pr),this.boundingSphere.expandByPoint(Pr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(o),t.ray.intersectsSphere(Qa)!==!1&&(ou.copy(o).invert(),t0.copy(t.ray).applyMatrix4(ou),!(this.boundingBox!==null&&t0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,t0)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,o=e.count;n<o;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,o=this.geometry;eu.fromBufferAttribute(o.attributes.skinIndex,t),nu.fromBufferAttribute(o.attributes.skinWeight,t),tu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=nu.getComponent(s);if(r!==0){const a=eu.getComponent(s);iu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ox.copy(tu).applyMatrix4(iu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Nh extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fi extends vn{constructor(t=null,e=1,n=1,o,s,r,a,l,c=Bn,h=Bn,u,f){super(null,r,a,l,c,h,o,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const su=new ee,rx=new ee;class Fl{constructor(t=[],e=[]){this.uuid=ro(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:rx;su.multiplyMatrices(a,e[s]),su.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new Fl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Fi(e,t,t,Sn,kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const o=this.bones[e];if(o.name===t)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,o=t.bones.length;n<o;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Nh),this.bones.push(r),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let o=0,s=e.length;o<s;o++){const r=e[o];t.bones.push(r.uuid);const a=n[o];t.boneInverses.push(a.toArray())}return t}}class al extends ie{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jo=new ee,ru=new ee,Lr=[],au=new ei,ax=new ee,zs=new Ie,Ns=new qn;class To extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new al(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,ax)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),au.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union(au)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),Ns.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Jo),ru.multiplyMatrices(n,Jo),zs.matrixWorld=ru,zs.raycast(t,Lr);for(let r=0,a=Lr.length;r<a;r++){const l=Lr[r];l.instanceId=s,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(o*this.count),o,this.count,Cl,kn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function e0(i,t){return i-t}function lx(i,t){return i.z-t.z}function cx(i,t){return t.z-i.z}class ux{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,o){const s=this.pool,r=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const a=s[this.index];r.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=o}reset(){this.list.length=0,this.index=0}}const In=new ee,hx=new Kt(1,1,1),n0=new ua,Ir=new ei,vo=new qn,Fs=new G,lu=new G,fx=new G,i0=new ux,wn=new Ie,Dr=[];function dx(i,t,e=0){const n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){const o=i.count;for(let s=0;s<o;s++)for(let r=0;r<n;r++)t.setComponent(s+e,r,i.getComponent(s,r))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function xo(i,t){if(i.constructor!==t.constructor){const e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{const e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}class Fh extends Ie{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,o){super(new Ee,o),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Fi(e,t,t,Sn,kn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Fi(e,t,t,la,Oi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Fi(e,t,t,Sn,kn);n.colorSpace=Ae.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,o=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in t.attributes){const r=t.getAttribute(s),{array:a,itemSize:l,normalized:c}=r,h=new a.constructor(n*l),u=new ie(h,l,c);e.setAttribute(s,u)}if(t.getIndex()!==null){const s=n>65535?new Uint32Array(o):new Uint16Array(o);e.setIndex(new ie(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const o=t.getAttribute(n),s=e.getAttribute(n);if(o.itemSize!==s.itemSize||o.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingBoxAt(s,Ir).applyMatrix4(In),t.union(Ir)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,o=e.length;n<o;n++){if(e[n].active===!1)continue;const s=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingSphereAt(s,vo).applyMatrix4(In),t.union(vo)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let o=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(e0),o=this._availableInstanceIds.shift(),this._instanceInfo[o]=n):(o=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;In.identity().toArray(s.image.data,o*16),s.needsUpdate=!0;const r=this._colorsTexture;return r&&(hx.toArray(r.image.data,o*4),r.needsUpdate=!0),this._visibilityChanged=!0,o}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const o={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;o.vertexStart=this._nextVertexStart,o.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const r=t.getIndex();if(r!==null&&(o.indexStart=this._nextIndexStart,o.reservedIndexCount=n===-1?r.count:n),o.indexStart!==-1&&o.indexStart+o.reservedIndexCount>this._maxIndexCount||o.vertexStart+o.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(e0),l=this._availableGeometryIds.shift(),s[l]=o):(l=this._geometryCount,this._geometryCount++,s.push(o)),this.setGeometryAt(l,t),this._nextIndexStart=o.indexStart+o.reservedIndexCount,this._nextVertexStart=o.vertexStart+o.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,o=n.getIndex()!==null,s=n.getIndex(),r=e.getIndex(),a=this._geometryInfo[t];if(o&&r.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const h in n.attributes){const u=e.getAttribute(h),f=n.getAttribute(h);dx(u,f,l);const d=u.itemSize;for(let m=u.count,v=c;m<v;m++){const p=l+m;for(let g=0;g<d;g++)f.setComponent(p,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(o){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<r.count;f++)s.setX(h+f,l+r.getX(f));for(let f=r.count,d=u;f<d;f++)s.setX(h+f,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=o?a.indexStart:a.vertexStart,a.count=o?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let o=0,s=n.length;o<s;o++)n[o].geometryIndex===t&&this.deleteInstance(o);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0;const n=this._geometryInfo,o=n.map((r,a)=>a).sort((r,a)=>n[r].vertexStart-n[a].vertexStart),s=this.geometry;for(let r=0,a=n.length;r<a;r++){const l=o[r],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==e){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=s.index,m=d.array,v=t-u;for(let p=h;p<h+f;p++)m[p]=m[p]+v;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){const{vertexStart:h,reservedVertexCount:u}=c,f=s.attributes;for(const d in f){const m=f[d],{array:v,itemSize:p}=m;v.copyWithin(t*p,h*p,(h+u)*p),m.addUpdateRange(t*p,u*p)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingBox===null){const s=new ei,r=n.index,a=n.attributes.position;for(let l=o.start,c=o.start+o.count;l<c;l++){let h=l;r&&(h=r.getX(h)),s.expandByPoint(Fs.fromBufferAttribute(a,h))}o.boundingBox=s}return e.copy(o.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,o=this._geometryInfo[t];if(o.boundingSphere===null){const s=new qn;this.getBoundingBoxAt(t,Ir),Ir.getCenter(s.center);const r=n.index,a=n.attributes.position;let l=0;for(let c=o.start,h=o.start+o.count;c<h;c++){let u=c;r&&(u=r.getX(u)),Fs.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(Fs))}s.radius=Math.sqrt(l),o.boundingSphere=s}return e.copy(o.boundingSphere),e}setMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture,s=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(s,t*16),o.needsUpdate=!0,this)}getMatrixAt(t,e){const n=this._instanceInfo,o=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(o,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,o=this._colorsTexture.image.data,s=this._instanceInfo;return t>=s.length||s[t].active===!1?this:(e.toArray(o,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const n=this._colorsTexture.image.data,o=this._instanceInfo;return t>=o.length||o[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){const n=this._instanceInfo,o=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=o.length||o[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(e0);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const o=new Int32Array(t),s=new Int32Array(t);xo(this._multiDrawCounts,o),xo(this._multiDrawStarts,s),this._multiDrawCounts=o,this._multiDrawStarts=s,this._maxInstanceCount=t;const r=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;r.dispose(),this._initIndirectTexture(),xo(r.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),xo(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),xo(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ee,this._initializeGeometry(s));const r=this.geometry;s.index&&xo(s.index.array,r.index.array);for(const a in s.attributes)xo(s.attributes[a].array,r.attributes[a].array)}raycast(t,e){const n=this._instanceInfo,o=this._geometryInfo,s=this.matrixWorld,r=this.geometry;wn.material=this.material,wn.geometry.index=r.index,wn.geometry.attributes=r.attributes,wn.geometry.boundingBox===null&&(wn.geometry.boundingBox=new ei),wn.geometry.boundingSphere===null&&(wn.geometry.boundingSphere=new qn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=o[c];wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,wn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,wn.geometry.boundingBox),this.getBoundingSphereAt(c,wn.geometry.boundingSphere),wn.raycast(t,Dr);for(let u=0,f=Dr.length;u<f;u++){const d=Dr[u];d.object=this,d.batchId=a,e.push(d)}Dr.length=0}wn.material=null,wn.geometry.index=null,wn.geometry.attributes={},wn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,o,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=o.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data;f&&(In.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),n0.setFromProjectionMatrix(In,t.coordinateSystem));let v=0;if(this.sortObjects){In.copy(this.matrixWorld).invert(),Fs.setFromMatrixPosition(n.matrixWorld).applyMatrix4(In),lu.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(In);for(let y=0,S=l.length;y<S;y++)if(l[y].visible&&l[y].active){const _=l[y].geometryIndex;this.getMatrixAt(y,In),this.getBoundingSphereAt(_,vo).applyMatrix4(In);let L=!1;if(f&&(L=!n0.intersectsSphere(vo)),!L){const C=u[_],R=fx.subVectors(vo.center,Fs).dot(lu);i0.push(C.start,C.count,R,y)}}const p=i0.list,g=this.customSort;g===null?p.sort(s.transparent?cx:lx):g.call(this,p,n);for(let y=0,S=p.length;y<S;y++){const _=p[y];c[v]=_.start*a,h[v]=_.count,m[v]=_.index,v++}i0.reset()}else for(let p=0,g=l.length;p<g;p++)if(l[p].visible&&l[p].active){const y=l[p].geometryIndex;let S=!1;if(f&&(this.getMatrixAt(p,In),this.getBoundingSphereAt(y,vo).applyMatrix4(In),S=!n0.intersectsSphere(vo)),!S){const _=u[y];c[v]=_.start*a,h[v]=_.count,m[v]=p,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,o,s,r){this.onBeforeRender(t,null,o,s,r)}}class px extends Ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cu=new ee,ll=new Il,Ur=new qn,zr=new G;class jr extends Ne{constructor(t=new Ee,e=new px){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(o),Ur.radius+=s,t.ray.intersectsSphere(Ur)===!1)return;cu.copy(o).invert(),ll.copy(t.ray).applyMatrix4(cu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=f,v=d;m<v;m++){const p=c.getX(m);zr.fromBufferAttribute(u,p),uu(zr,p,l,o,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=f,v=d;m<v;m++)zr.fromBufferAttribute(u,m),uu(zr,m,l,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function uu(i,t,e,n,o,s,r){const a=ll.distanceSqToPoint(i);if(a<e){const l=new G;ll.closestPointToPoint(i,l),l.applyMatrix4(n);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ol extends vn{constructor(t,e,n,o,s,r,a,l,c){super(t,e,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const h=n[o],f=n[o+1]-h,d=(r-h)/f;return(o+d)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new Vt:new G);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new G,o=[],s=[],r=[],a=new G,l=new ee;for(let d=0;d<=t;d++){const m=d/t;o[d]=this.getTangentAt(m,new G)}s[0]=new G,r[0]=new G;let c=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(sn(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}r[d].crossVectors(o[d],s[d])}if(e===!0){let d=Math.acos(sn(s[0].dot(s[t]),-1,1));d/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(o[m],d*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vl extends _i{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Vt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mx extends Vl{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let f=(r-s)/c-(a-s)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,o(r,a,f,d)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Nr=new G,o0=new kl,s0=new kl,r0=new kl;class gx extends _i{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new G){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%s]:(Nr.subVectors(o[0],o[1]).add(o[0]),c=Nr);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?h=o[(a+2)%s]:(Nr.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),o0.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),s0.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),r0.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(o0.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),s0.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),r0.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(o0.calc(l),s0.calc(l),r0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new G().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hu(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function vx(i,t){const e=1-i;return e*e*t}function xx(i,t){return 2*(1-i)*i*t}function _x(i,t){return i*i*t}function Ys(i,t,e,n){return vx(i,t)+xx(i,e)+_x(i,n)}function Mx(i,t){const e=1-i;return e*e*e*t}function yx(i,t){const e=1-i;return 3*e*e*i*t}function wx(i,t){return 3*(1-i)*i*i*t}function Sx(i,t){return i*i*i*t}function Zs(i,t,e,n,o){return Mx(i,t)+yx(i,e)+wx(i,n)+Sx(i,o)}class Oh extends _i{constructor(t=new Vt,e=new Vt,n=new Vt,o=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Vt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Zs(t,o.x,s.x,r.x,a.x),Zs(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bx extends _i{constructor(t=new G,e=new G,n=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new G){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Zs(t,o.x,s.x,r.x,a.x),Zs(t,o.y,s.y,r.y,a.y),Zs(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vh extends _i{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ax extends _i{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends _i{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ys(t,o.x,s.x,r.x),Ys(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ex extends _i{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ys(t,o.x,s.x,r.x),Ys(t,o.y,s.y,r.y),Ys(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(hu(a,l.x,c.x,h.x,u.x),hu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Vt().fromArray(o))}return this}}var cl=Object.freeze({__proto__:null,ArcCurve:mx,CatmullRomCurve3:gx,CubicBezierCurve:Oh,CubicBezierCurve3:bx,EllipseCurve:Vl,LineCurve:Vh,LineCurve3:Ax,QuadraticBezierCurve:kh,QuadraticBezierCurve3:Ex,SplineCurve:Bl});class Tx extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new cl[o.type]().fromJSON(o))}return this}}class ul extends Tx{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Vh(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new kh(this.currentPoint.clone(),new Vt(t,e),new Vt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new Oh(this.currentPoint.clone(),new Vt(t,e),new Vt(n,o),new Vt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const c=new Vl(t,e,n,o,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bi extends Ee{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=sn(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new G,f=new Vt,d=new G,m=new G,v=new G;let p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){const S=n+y*h*o,_=Math.sin(S),L=Math.cos(S);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*_,u.y=t[C].y,u.z=t[C].x*L,r.push(u.x,u.y,u.z),f.x=y/e,f.y=C/(t.length-1),a.push(f.x,f.y);const R=l[3*C+0]*_,T=l[3*C+1],E=l[3*C+0]*L;c.push(R,T,E)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const _=S+y*t.length,L=_,C=_+t.length,R=_+t.length+1,T=_+1;s.push(L,C,T),s.push(R,T,C)}this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.points,t.segments,t.phiStart,t.phiLength)}}class ar extends Bi{constructor(t=1,e=1,n=4,o=8){const s=new ul;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new ar(t.radius,t.length,t.capSegments,t.radialSegments)}}class da extends Ee{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new G,h=new Vt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*o;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends Ee{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const v=[],p=n/2;let g=0;y(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function y(){const _=new G,L=new G;let C=0;const R=(e-t)/n;for(let T=0;T<=s;T++){const E=[],w=T/s,U=w*(e-t)+t;for(let Y=0;Y<=o;Y++){const k=Y/o,Z=k*l+a,it=Math.sin(Z),F=Math.cos(Z);L.x=U*it,L.y=-w*n+p,L.z=U*F,u.push(L.x,L.y,L.z),_.set(it,R,F).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-w),E.push(m++)}v.push(E)}for(let T=0;T<o;T++)for(let E=0;E<s;E++){const w=v[E][T],U=v[E+1][T],Y=v[E+1][T+1],k=v[E][T+1];(t>0||E!==0)&&(h.push(w,U,k),C+=3),(e>0||E!==s-1)&&(h.push(U,Y,k),C+=3)}c.addGroup(g,C,0),g+=C}function S(_){const L=m,C=new Vt,R=new G;let T=0;const E=_===!0?t:e,w=_===!0?1:-1;for(let Y=1;Y<=o;Y++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),m++;const U=m;for(let Y=0;Y<=o;Y++){const Z=Y/o*l+a,it=Math.cos(Z),F=Math.sin(Z);R.x=E*F,R.y=p*w,R.z=E*it,u.push(R.x,R.y,R.z),f.push(0,w,0),C.x=it*.5+.5,C.y=F*.5*w+.5,d.push(C.x,C.y),m++}for(let Y=0;Y<o;Y++){const k=L+Y,Z=U+Y;_===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends fe{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new er(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends Ee{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),c(n),h(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new G,_=new G,L=new G;for(let C=0;C<e.length;C+=3)d(e[C+0],S),d(e[C+1],_),d(e[C+2],L),l(S,_,L,y)}function l(y,S,_,L){const C=L+1,R=[];for(let T=0;T<=C;T++){R[T]=[];const E=y.clone().lerp(_,T/C),w=S.clone().lerp(_,T/C),U=C-T;for(let Y=0;Y<=U;Y++)Y===0&&T===C?R[T][Y]=E:R[T][Y]=E.clone().lerp(w,Y/U)}for(let T=0;T<C;T++)for(let E=0;E<2*(C-T)-1;E++){const w=Math.floor(E/2);E%2===0?(f(R[T][w+1]),f(R[T+1][w]),f(R[T][w])):(f(R[T][w+1]),f(R[T+1][w+1]),f(R[T+1][w]))}}function c(y){const S=new G;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(y),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){const y=new G;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const _=p(y)/2/Math.PI+.5,L=g(y)/Math.PI+.5;r.push(_,1-L)}m(),u()}function u(){for(let y=0;y<r.length;y+=6){const S=r[y+0],_=r[y+2],L=r[y+4],C=Math.max(S,_,L),R=Math.min(S,_,L);C>.9&&R<.1&&(S<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),L<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,S){const _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){const y=new G,S=new G,_=new G,L=new G,C=new Vt,R=new Vt,T=new Vt;for(let E=0,w=0;E<s.length;E+=9,w+=6){y.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),_.set(s[E+6],s[E+7],s[E+8]),C.set(r[w+0],r[w+1]),R.set(r[w+2],r[w+3]),T.set(r[w+4],r[w+5]),L.copy(y).add(S).add(_).divideScalar(3);const U=p(L);v(C,w+0,y,U),v(R,w+2,S,U),v(T,w+4,_,U)}}function v(y,S,_,L){L<0&&y.x===1&&(r[S]=y.x-1),_.x===0&&_.z===0&&(r[S]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.vertices,t.indices,t.radius,t.details)}}class ql extends ul{constructor(t){super(t),this.uuid=ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new ul().fromJSON(o))}return this}}const Cx={triangulate:function(i,t,e=2){const n=t&&t.length,o=n?t[0]*e:i.length;let s=Bh(i,0,o,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,h,u,f,d;if(n&&(s=Dx(i,t,s,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<o;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return nr(s,r,e,a,l,d,0),r}};function Bh(i,t,e,n,o){let s,r;if(o===Gx(i,t,e,n)>0)for(s=t;s<e;s+=n)r=fu(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=fu(s,i[s],i[s+1],r);return r&&ma(r,r.next)&&(or(r),r=r.next),r}function Lo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||We(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Ox(i,n,o,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Px(i,n,o,s):Rx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),or(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Lx(Lo(i),t,e),nr(i,t,e,n,o,s,2)):r===2&&Ix(i,t,e,n,o,s):nr(Lo(i),t,e,n,o,s,1);break}}}function Rx(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=o<s?o<r?o:r:s<r?s:r,u=a<l?a<c?a:c:l<c?l:c,f=o>s?o>r?o:r:s>r?s:r,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&rs(o,a,s,l,r,c,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Px(i,t,e,n){const o=i.prev,s=i,r=i.next;if(We(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,h=o.y,u=s.y,f=r.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,g=hl(d,m,t,e,n),y=hl(v,p,t,e,n);let S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=p&&S!==o&&S!==r&&rs(a,h,l,u,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=p&&_!==o&&_!==r&&rs(a,h,l,u,c,f,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=p&&S!==o&&S!==r&&rs(a,h,l,u,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=p&&_!==o&&_!==r&&rs(a,h,l,u,c,f,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lx(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!ma(o,s)&&qh(o,n,n.next,s)&&ir(o,s)&&ir(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),or(n),or(n.next),n=i=s),n=n.next}while(n!==i);return Lo(n)}function Ix(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Bx(r,a)){let l=Hh(r,a);r=Lo(r,r.next),l=Lo(l,l.next),nr(r,t,e,n,o,s,0),nr(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Dx(i,t,e,n){const o=[];let s,r,a,l,c;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,c=Bh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),o.push(kx(c));for(o.sort(Ux),s=0;s<o.length;s++)e=zx(o[s],e);return e}function Ux(i,t){return i.x-t.x}function zx(i,t){const e=Nx(i,t);if(!e)return t;const n=Hh(e,i);return Lo(n,n.next),Lo(e,e.next)}function Nx(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,o=e.x<e.next.x?e:e.next,f===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0,u;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&rs(r<c?s:n,r,l,c,r<c?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),ir(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Fx(o,e)))&&(o=e,h=u)),e=e.next;while(e!==a);return o}function Fx(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Ox(i,t,e,n){let o=i;do o.z===0&&(o.z=hl(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,Vx(o)}function Vx(i){let t,e,n,o,s,r,a,l,c=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,c*=2}while(r>1);return i}function hl(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rs(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function Bx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qx(i,t)&&(ir(i,t)&&ir(t,i)&&Hx(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ma(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function qh(i,t,e,n){const o=Or(We(i,t,e)),s=Or(We(i,t,n)),r=Or(We(e,n,i)),a=Or(We(e,n,t));return!!(o!==s&&r!==a||o===0&&Fr(i,e,t)||s===0&&Fr(i,n,t)||r===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function qx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Hx(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hh(i,t){const e=new fl(i.i,i.x,i.y),n=new fl(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function fu(i,t,e,n){const o=new fl(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gx(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class $s{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return $s.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];du(t),pu(n,t);let r=t.length;e.forEach(du);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,pu(n,e[l]);const a=Cx.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function du(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ga extends Ee{constructor(t=new ql([new Vt(.5,.5),new Vt(-.5,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Wx;let S,_=!1,L,C,R,T;g&&(S=g.getSpacedPoints(h),_=!0,f=!1,L=g.computeFrenetFrames(h,!1),C=new G,R=new G,T=new G),f||(p=0,d=0,m=0,v=0);const E=a.extractPoints(c);let w=E.shape;const U=E.holes;if(!$s.isClockWise(w)){w=w.reverse();for(let rt=0,pt=U.length;rt<pt;rt++){const H=U[rt];$s.isClockWise(H)&&(U[rt]=H.reverse())}}const k=$s.triangulateShape(w,U),Z=w;for(let rt=0,pt=U.length;rt<pt;rt++){const H=U[rt];w=w.concat(H)}function it(rt,pt,H){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(pt,H)}const F=w.length,mt=k.length;function q(rt,pt,H){let Pt,bt,Lt;const It=rt.x-pt.x,Ot=rt.y-pt.y,I=H.x-rt.x,M=H.y-rt.y,b=It*It+Ot*Ot,N=It*M-Ot*I;if(Math.abs(N)>Number.EPSILON){const B=Math.sqrt(b),A=Math.sqrt(I*I+M*M),K=pt.x-Ot/B,D=pt.y+It/B,J=H.x-M/A,ct=H.y+I/A,At=((J-K)*M-(ct-D)*I)/(It*M-Ot*I);Pt=K+It*At-rt.x,bt=D+Ot*At-rt.y;const xt=Pt*Pt+bt*bt;if(xt<=2)return new Vt(Pt,bt);Lt=Math.sqrt(xt/2)}else{let B=!1;It>Number.EPSILON?I>Number.EPSILON&&(B=!0):It<-Number.EPSILON?I<-Number.EPSILON&&(B=!0):Math.sign(Ot)===Math.sign(M)&&(B=!0),B?(Pt=-Ot,bt=It,Lt=Math.sqrt(b)):(Pt=It,bt=Ot,Lt=Math.sqrt(b/2))}return new Vt(Pt/Lt,bt/Lt)}const ot=[];for(let rt=0,pt=Z.length,H=pt-1,Pt=rt+1;rt<pt;rt++,H++,Pt++)H===pt&&(H=0),Pt===pt&&(Pt=0),ot[rt]=q(Z[rt],Z[H],Z[Pt]);const Tt=[];let P,X=ot.concat();for(let rt=0,pt=U.length;rt<pt;rt++){const H=U[rt];P=[];for(let Pt=0,bt=H.length,Lt=bt-1,It=Pt+1;Pt<bt;Pt++,Lt++,It++)Lt===bt&&(Lt=0),It===bt&&(It=0),P[Pt]=q(H[Pt],H[Lt],H[It]);Tt.push(P),X=X.concat(P)}for(let rt=0;rt<p;rt++){const pt=rt/p,H=d*Math.cos(pt*Math.PI/2),Pt=m*Math.sin(pt*Math.PI/2)+v;for(let bt=0,Lt=Z.length;bt<Lt;bt++){const It=it(Z[bt],ot[bt],Pt);nt(It.x,It.y,-H)}for(let bt=0,Lt=U.length;bt<Lt;bt++){const It=U[bt];P=Tt[bt];for(let Ot=0,I=It.length;Ot<I;Ot++){const M=it(It[Ot],P[Ot],Pt);nt(M.x,M.y,-H)}}}const dt=m+v;for(let rt=0;rt<F;rt++){const pt=f?it(w[rt],X[rt],dt):w[rt];_?(R.copy(L.normals[0]).multiplyScalar(pt.x),C.copy(L.binormals[0]).multiplyScalar(pt.y),T.copy(S[0]).add(R).add(C),nt(T.x,T.y,T.z)):nt(pt.x,pt.y,0)}for(let rt=1;rt<=h;rt++)for(let pt=0;pt<F;pt++){const H=f?it(w[pt],X[pt],dt):w[pt];_?(R.copy(L.normals[rt]).multiplyScalar(H.x),C.copy(L.binormals[rt]).multiplyScalar(H.y),T.copy(S[rt]).add(R).add(C),nt(T.x,T.y,T.z)):nt(H.x,H.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){const pt=rt/p,H=d*Math.cos(pt*Math.PI/2),Pt=m*Math.sin(pt*Math.PI/2)+v;for(let bt=0,Lt=Z.length;bt<Lt;bt++){const It=it(Z[bt],ot[bt],Pt);nt(It.x,It.y,u+H)}for(let bt=0,Lt=U.length;bt<Lt;bt++){const It=U[bt];P=Tt[bt];for(let Ot=0,I=It.length;Ot<I;Ot++){const M=it(It[Ot],P[Ot],Pt);_?nt(M.x,M.y+S[h-1].y,S[h-1].x+H):nt(M.x,M.y,u+H)}}}x(),z();function x(){const rt=o.length/3;if(f){let pt=0,H=F*pt;for(let Pt=0;Pt<mt;Pt++){const bt=k[Pt];et(bt[2]+H,bt[1]+H,bt[0]+H)}pt=h+p*2,H=F*pt;for(let Pt=0;Pt<mt;Pt++){const bt=k[Pt];et(bt[0]+H,bt[1]+H,bt[2]+H)}}else{for(let pt=0;pt<mt;pt++){const H=k[pt];et(H[2],H[1],H[0])}for(let pt=0;pt<mt;pt++){const H=k[pt];et(H[0]+F*h,H[1]+F*h,H[2]+F*h)}}n.addGroup(rt,o.length/3-rt,0)}function z(){const rt=o.length/3;let pt=0;W(Z,pt),pt+=Z.length;for(let H=0,Pt=U.length;H<Pt;H++){const bt=U[H];W(bt,pt),pt+=bt.length}n.addGroup(rt,o.length/3-rt,1)}function W(rt,pt){let H=rt.length;for(;--H>=0;){const Pt=H;let bt=H-1;bt<0&&(bt=rt.length-1);for(let Lt=0,It=h+p*2;Lt<It;Lt++){const Ot=F*Lt,I=F*(Lt+1),M=pt+Pt+Ot,b=pt+bt+Ot,N=pt+bt+I,B=pt+Pt+I;lt(M,b,N,B)}}}function nt(rt,pt,H){l.push(rt),l.push(pt),l.push(H)}function et(rt,pt,H){Mt(rt),Mt(pt),Mt(H);const Pt=o.length/3,bt=y.generateTopUV(n,o,Pt-3,Pt-2,Pt-1);gt(bt[0]),gt(bt[1]),gt(bt[2])}function lt(rt,pt,H,Pt){Mt(rt),Mt(pt),Mt(Pt),Mt(pt),Mt(H),Mt(Pt);const bt=o.length/3,Lt=y.generateSideWallUV(n,o,bt-6,bt-3,bt-2,bt-1);gt(Lt[0]),gt(Lt[1]),gt(Lt[3]),gt(Lt[1]),gt(Lt[2]),gt(Lt[3])}function Mt(rt){o.push(l[rt*3+0]),o.push(l[rt*3+1]),o.push(l[rt*3+2])}function gt(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xx(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new cl[o.type]().fromJSON(o)),new ga(n,t.options)}}const Wx={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[o*3],h=t[o*3+1];return[new Vt(s,r),new Vt(a,l),new Vt(c,h)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[o*3],d=t[o*3+1],m=t[o*3+2],v=t[s*3],p=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Vt(r,1-l),new Vt(c,1-u),new Vt(f,1-m),new Vt(v,1-g)]:[new Vt(a,1-l),new Vt(h,1-u),new Vt(d,1-m),new Vt(p,1-g)]}};function Xx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class va extends pa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new va(t.radius,t.detail)}}class Hl extends pa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,o,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hl(t.radius,t.detail)}}class xa extends Ee{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/o,d=new G,m=new Vt;for(let v=0;v<=o;v++){for(let p=0;p<=n;p++){const g=s+p/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<o;v++){const p=v*(n+1);for(let g=0;g<n;g++){const y=g+p,S=y,_=y+n+1,L=y+n+2,C=y+1;a.push(S,_,C),a.push(_,L,C)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hi extends Ee{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new G,f=new G,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const y=[],S=g/n;let _=0;g===0&&r===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const C=L/e;u.x=-t*Math.cos(o+C*s)*Math.sin(r+S*a),u.y=t*Math.cos(r+S*a),u.z=t*Math.sin(o+C*s)*Math.sin(r+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+_,1-S),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const S=h[g][y+1],_=h[g][y],L=h[g+1][y],C=h[g+1][y+1];(g!==0||r>0)&&d.push(S,_,C),(g!==n-1||l<Math.PI)&&d.push(_,L,C)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mn extends Ee{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],c=[],h=new G,u=new G,f=new G;for(let d=0;d<=n;d++)for(let m=0;m<=o;m++){const v=m/o*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/o),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=o;m++){const v=(o+1)*d+m-1,p=(o+1)*(d-1)+m-1,g=(o+1)*(d-1)+m,y=(o+1)*d+m;r.push(v,p,y),r.push(p,g,y)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ui extends Ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const mu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yx{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&o.onStart!==void 0&&o.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const Zx=new Yx;class Gl{constructor(t){this.manager=t!==void 0?t:Zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";class $x extends Gl{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=mu.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=tr("img");function l(){h(),mu.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),o&&o(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class jx extends Gl{constructor(t){super(t)}load(t,e,n,o){const s=new vn,r=new $x(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class _a extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kx extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const a0=new ee,gu=new G,vu=new G;class Wl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),a0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(a0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(a0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Jx extends Wl{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ws*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Qx extends _a{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Jx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xu=new ee,Os=new G,l0=new G;class t2 extends Wl{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),l0.copy(n.position),l0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(l0),n.updateMatrixWorld(),o.makeTranslation(-Os.x,-Os.y,-Os.z),xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu)}}class Gh extends _a{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new t2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class e2 extends Wl{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n2 extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new e2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class i2 extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);const Et={WORLD_SIZE:280,WORLD_HALF:135,SPAWN_POS:{x:0,z:32},CABIN_POS:{x:0,z:10},PORTAL_POS:{x:0,z:-24},TOTAL_SHARDS:10,WEAPON_MAX_DURABILITY:5,FLASHLIGHT_MAX_BATTERY:100,PULSE_COOLDOWN:6,PULSE_SANITY_COST:7,MEMORY:5,PULSES_PER_MEMORY:4,MUSIC:{SECONDS:11,REWIND:24,RADIUS:15},FLARE:{SECONDS:16,RADIUS:9},BOTTLE:{SPEED:13,NOISE:38},PLAYER:{EYE_HEIGHT:1.72,CROUCH_HEIGHT:1.12,RADIUS:.45,WALK_SPEED:4.8,SPRINT_SPEED:8.2,CROUCH_SPEED:2.7,JUMP_SPEED:6.2,GRAVITY:18,MELEE_RANGE:3.2,MELEE_COOLDOWN:.55,INTERACT_RANGE:3.5},QUALITY_PRESETS:{high:{pixelRatio:1.5,treeCount:3600,rockCount:520,groundCover:1,shadows:!0,shadowMapSize:2048,particles:1},medium:{pixelRatio:1.15,treeCount:2900,rockCount:520,groundCover:.6,shadows:!0,shadowMapSize:1024,particles:.65},low:{pixelRatio:.85,treeCount:2200,rockCount:520,groundCover:.3,shadows:!1,shadowMapSize:512,particles:.35}},LANDMARKS:[{id:"shard_0",name:"Santuário das Cinzas",x:-34,z:22},{id:"shard_1",name:"Árvore dos Enforcados",x:38,z:18},{id:"shard_2",name:"Poço do Silêncio",x:-58,z:-18},{id:"shard_3",name:"Capela Invertida",x:62,z:-26},{id:"shard_4",name:"Monólito da Névoa",x:-24,z:-64},{id:"shard_5",name:"Clareira dos Sussurros",x:32,z:-78},{id:"shard_6",name:"Torre Partida",x:-92,z:54},{id:"shard_7",name:"Ossário da Lua",x:88,z:64},{id:"shard_8",name:"Altar do Purgatório",x:-86,z:-88},{id:"shard_9",name:"Fenda do Abismo",x:94,z:-92}]},oo={bandage:{key:1,name:"atadura",max:3,heal:45},pills:{key:2,name:"calmante",max:3,calm:55},bottle:{key:3,name:"garrafa",max:3},flare:{key:4,name:"sinalizador",max:3},music:{key:5,name:"caixinha",max:1}},Vs=[{index:0,name:"Floresta Enluarada",minShards:0,maxShards:2,corruption:0},{index:1,name:"Fissura do Purgatório",minShards:3,maxShards:5,corruption:.3},{index:2,name:"Entre o Céu e o Inferno",minShards:6,maxShards:8,corruption:.6},{index:3,name:"Limiar do Vazio",minShards:9,maxShards:9,corruption:.9},{index:4,name:"THE VOID",minShards:10,maxShards:10,corruption:1}],o2=["game:start","game:pause","game:resume","game:restart","game:gameover","game:victory","quality:change","audio:toggle","item:pickup","flashlight:toggle","weapon:swing","weapon:hit","weapon:broken","player:damage","player:footstep","void:pulse","void:phase","portal:opened","lore:open","lore:close","item:use","item:break","flare:lit","music:start","music:stop","memory:lost","game:wake","creature:spotted","creature:flinch","creature:blink","creature:remember","creature:held","siren:call","cabin:knock","scare"];function s2(){const i=new Map;for(const o of o2)i.set(o,new Set);function t(o,s){if(typeof s!="function")return()=>{};let r=i.get(o);return r||(r=new Set,i.set(o,r)),r.add(s),()=>e(o,s)}function e(o,s){const r=i.get(o);r&&r.delete(s)}function n(o,s){const r=i.get(o);if(!(!r||r.size===0))for(const a of[...r])a(s)}return{on:t,off:e,emit:n}}function dl(i){const t=Math.max(0,Math.min(Et.TOTAL_SHARDS,Math.floor(i||0)));let e=Vs[0];return t>=10?e=Vs[4]:t>=9?e=Vs[3]:t>=6?e=Vs[2]:t>=3&&(e=Vs[1]),{index:e.index,name:e.name,corruption:t/Et.TOTAL_SHARDS}}function _u(i="high"){return{screen:"title",quality:Object.prototype.hasOwnProperty.call(Et.QUALITY_PRESETS,i)?i:"high",muted:!1,volume:1,scares:!0,elapsed:0,fps:60,drawCalls:0,deathReason:"",stats:{monstersRepelled:0,hitsLanded:0,notesRead:0,distanceWalked:0},player:{x:Et.SPAWN_POS.x,y:Et.PLAYER.EYE_HEIGHT,z:Et.SPAWN_POS.z,yaw:0,pitch:0,vx:0,vy:0,vz:0,health:100,maxHealth:100,stamina:100,maxStamina:100,sanity:100,maxSanity:100,isGrounded:!0,isSprinting:!1,isCrouching:!1,noiseLevel:0,damageFlash:0,staticIntensity:0,heartbeatRate:62,killer:null},mood:{dread:0,hunt:0,gust:0,iris:1,caught:0},inventory:{items:Object.fromEntries(Object.keys(oo).map(e=>[e,0])),musicCooldown:0,musicLeft:0,hasFlashlight:!1,flashlightOn:!1,battery:Et.FLASHLIGHT_MAX_BATTERY,hasWeapon:!1,weaponName:"Facão Enferrujado",weaponDurability:0,maxDurability:Et.WEAPON_MAX_DURABILITY},combat:{swingCooldown:0,swingProgress:0,isSwinging:!1,pulseCooldown:0,pulseActiveTimer:0,nearestShardBearing:0},progression:{shardsCollected:0,totalShards:Et.TOTAL_SHARDS,collectedShardIds:[],voidCorruption:0,voidPhaseIndex:0,voidPhaseName:"Floresta Enluarada",portalOpen:!1,activePrompt:null,activeLore:null,memory:Et.MEMORY,pulsesUsed:0,deaths:0,remembered:[],slip:""}}}function io(i,t,e){return i<t?t:i>e?e:i}function li(i,t,e){return i+(t-i)*e}function Ge(i,t,e){const n=io((e-i)/(t-i),0,1);return n*n*(3-2*n)}function je(i=1337){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function r2(i,t,e=1337){let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967296}function Mu(i){return i*i*i*(i*(i*6-15)+10)}function Vr(i,t,e,n,o){const r=r2(i,t,o)*Math.PI*2;return Math.cos(r)*e+Math.sin(r)*n}function Wh(i,t,e=1337){const n=Math.floor(i),o=Math.floor(t),s=i-n,r=t-o,a=Mu(s),l=Mu(r),c=Vr(n,o,s,r,e),h=Vr(n+1,o,s-1,r,e),u=Vr(n,o+1,s,r-1,e),f=Vr(n+1,o+1,s-1,r-1,e);return li(li(c,h,a),li(u,f,a),l)}function gs(i,t,e=4,n=2,o=.5,s=1337){let r=0,a=.5,l=1,c=0;for(let h=0;h<e;h++)r+=Wh(i*l,t*l,s+h*97)*a,c+=a,l*=n,a*=o;return c>0?r/c:0}function pl(i,t,e=3,n=2.05,o=.5,s=2027){let r=0,a=.5,l=1,c=0;for(let h=0;h<e;h++){const u=1-Math.abs(Wh(i*l,t*l,s+h*131));r+=u*u*a,c+=a,l*=n,a*=o}return c>0?r/c:0}const yu=`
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
`,a2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function l2(i){const t=new Nl,e=new ha(-1,1,1,-1,0,1),n=new Ie(new bn(2,2));n.frustumCulled=!1,t.add(n);const o=i.capabilities.getMaxAnisotropy();function s(c,{srgb:h=!1,half:u=!1,mips:f=!0,repeat:d=!0}={}){const m=Array.isArray(c)?c[0]:c,v=Array.isArray(c)?c[1]:c;return new xi(m,v,{type:u?Vi:vi,format:Sn,colorSpace:h?nn:Pi,wrapS:d?Js:ti,wrapT:d?Js:ti,minFilter:f?Ii:Rn,magFilter:Rn,generateMipmaps:f,anisotropy:f?Math.min(8,o):1,depthBuffer:!1})}function r(c,h,u={}){const f=new xn({vertexShader:a2,fragmentShader:h,uniforms:u,depthTest:!1,depthWrite:!1,blending:gi});n.material=f;const d=i.getRenderTarget();i.setRenderTarget(c),i.render(t,e),i.setRenderTarget(d),f.dispose()}function a(c,h,u){const f=s(c,{half:!0,mips:!1});r(f,`varying vec2 vUv;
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
      }`,{tH:{value:f.texture}}),f.dispose(),{map:m.texture,normalMap:d.texture}}function l(c,h,u,f){const d=s(c,h);return r(d,u,f),d.texture}return{pbr:a,raw:l,target:s,run:r}}const c2=""+new URL("bark_d-af5p3LnR.webp",import.meta.url).href,u2=""+new URL("bark_n-DBL-kU2Y.webp",import.meta.url).href,h2=""+new URL("barks_d-DqaezK6e.webp",import.meta.url).href,f2=""+new URL("barks_n-DsY2jxJs.webp",import.meta.url).href,d2=""+new URL("deadwood_d-DeFVhEUd.webp",import.meta.url).href,p2=""+new URL("deadwood_n-BYr7hQvU.webp",import.meta.url).href,m2=""+new URL("litter_d-BpQgoiIy.webp",import.meta.url).href,g2=""+new URL("litter_n-2rS4PG4K.webp",import.meta.url).href,v2=""+new URL("masonry_d-DEXQ241J.webp",import.meta.url).href,x2=""+new URL("masonry_n-tfyPJewK.webp",import.meta.url).href,_2=""+new URL("moss_d-gOaqKBYh.webp",import.meta.url).href,M2=""+new URL("moss_n-B1ce7-3W.webp",import.meta.url).href,y2=""+new URL("mud_d-CH5yZ3Nj.webp",import.meta.url).href,w2=""+new URL("mud_n-BSaMQT7h.webp",import.meta.url).href,S2=""+new URL("planks_d-dooP0I_F.webp",import.meta.url).href,b2=""+new URL("planks_n-DPB1fuN3.webp",import.meta.url).href,A2=""+new URL("plants_d-BwIa6CAG.webp",import.meta.url).href,E2=""+new URL("plants_n-CBLFW2sJ.webp",import.meta.url).href,T2=""+new URL("props_d-CXzRU3Zu.webp",import.meta.url).href,C2=""+new URL("props_n-DUTSdoZK.webp",import.meta.url).href,R2=""+new URL("rock_d-D0bo5U3E.webp",import.meta.url).href,P2=""+new URL("rock_n-C8kawf3F.webp",import.meta.url).href,L2=""+new URL("rust_d-BIa6eHuq.webp",import.meta.url).href,I2=""+new URL("rust_n-BwGy9Oz4.webp",import.meta.url).href,D2=""+new URL("props-7DkyPyuI.json",import.meta.url).href,U2=Object.assign({"../assets/tex/bark_d.webp":c2,"../assets/tex/bark_n.webp":u2,"../assets/tex/barks_d.webp":h2,"../assets/tex/barks_n.webp":f2,"../assets/tex/deadwood_d.webp":d2,"../assets/tex/deadwood_n.webp":p2,"../assets/tex/litter_d.webp":m2,"../assets/tex/litter_n.webp":g2,"../assets/tex/masonry_d.webp":v2,"../assets/tex/masonry_n.webp":x2,"../assets/tex/moss_d.webp":_2,"../assets/tex/moss_n.webp":M2,"../assets/tex/mud_d.webp":y2,"../assets/tex/mud_n.webp":w2,"../assets/tex/planks_d.webp":S2,"../assets/tex/planks_n.webp":b2,"../assets/tex/plants_d.webp":A2,"../assets/tex/plants_n.webp":E2,"../assets/tex/props_d.webp":T2,"../assets/tex/props_n.webp":C2,"../assets/tex/rock_d.webp":R2,"../assets/tex/rock_n.webp":P2,"../assets/tex/rust_d.webp":L2,"../assets/tex/rust_n.webp":I2}),Xh={litter:{size:2048,tint:[.35,.285,.235],ground:!0},moss:{size:1024,tint:[.95,.9,.85],ground:!0},mud:{size:2048,tint:[.42,.36,.31],ground:!0},rock:{size:1024,tint:[.6,.58,.55],ground:!0},bark:{size:1024,tint:[.62,.58,.54]},planks:{size:1024,tint:[.62,.54,.47]},deadwood:{size:[512,1024],tint:[.95,.86,.76]},masonry:{size:1024,tint:[.75,.75,.75]},rust:{size:512,tint:[.6,.55,.52]},barks:{size:[3072,1024],tint:[.72,.69,.66],clampS:!0},props:{size:[4096,2048],tint:[.78,.76,.73],clampS:!0,clampT:!0}};let Eo=null;const z2=i=>new Promise((t,e)=>{const n=U2[`../assets/tex/${i}.webp`];new jx().load(n,t,void 0,()=>e(new Error(`Não carregou: ${i}`)))});async function N2(i=()=>{}){const t=[...Object.keys(Xh).flatMap(r=>[`${r}_d`,`${r}_n`]),"plants_d","plants_n"];let e=0;const n=r=>(i(++e/(t.length+1)),r),[o,...s]=await Promise.all([fetch(D2).then(r=>{if(!r.ok)throw new Error("Não carregou: props.json");return r.json()}).then(({base64:r})=>Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer).then(n),...t.map(r=>z2(r).then(n))]);Eo={raw:Object.fromEntries(t.map((r,a)=>[r,s[a]])),pieces:F2(o)}}function F2(i){const t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,o={};for(const s of e){const r=new Ee,a=new Int16Array(i,n+s.pos,s.verts*3),l=new Int8Array(i,n+s.nor,s.verts*4),c=new Uint16Array(i,n+s.uv,s.verts*2),h=new Float32Array(s.verts*3),u=new Float32Array(s.verts*3),f=new Float32Array(s.verts*2);for(let d=0;d<s.verts;d++){for(let m=0;m<3;m++)h[d*3+m]=a[d*3+m]/32767*s.scale,u[d*3+m]=l[d*4+m]/127;f[d*2]=c[d*2]/65535,f[d*2+1]=1-c[d*2+1]/65535}r.setAttribute("position",new ie(h,3)),r.setAttribute("normal",new ie(u,3)),r.setAttribute("uv",new ie(f,2)),r.setIndex(new ie(new Uint16Array(new Uint16Array(i,n+s.idx,s.tris*3)),1)),(o[s.group]||=[]).push({geo:r,size:s.size,atlas:s.atlas})}return o}function O2(i,t,e){for(const[o,s]of Object.entries(Xh)){const r=[].concat(s.size).map(m=>Math.max(128,Math.round(m*t))),a=r.length===1?[r[0],r[0]]:r,l=Eo.raw[`${o}_d`],c=Eo.raw[`${o}_n`];l.colorSpace=nn,l.anisotropy=1;const h={tD:{value:l},tN:{value:c},uTint:{value:new G(...s.tint)}},u="varying vec2 vUv; uniform sampler2D tD; uniform sampler2D tN; uniform vec3 uTint;",f=i.raw(a,{srgb:!0},`${u}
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
    }`]};let eo=null;function V2(i,t=1){if(eo)return eo;eo={};for(const e of Object.keys(wu)){const[n,o,s]=wu[e];eo[e]=i.pbr(Math.max(128,Math.round(n*t)),o,s)}return O2(i,t,eo),eo}function ya(){if(!eo)throw new Error("Superfícies PBR ainda não foram geradas.");return eo}function Tn(i,t={}){const{triplanar:e=0,space:n="object",extend:o,normal:s=1,...r}=t,a=ya()[i],l=new ui({roughness:1,metalness:0,...r});e||(l.map=a.map,l.normalMap=a.normalMap,l.normalScale.setScalar(s));const c=`${i}|${e}|${n}|${s}|${o?o.key:""}`;return l.customProgramCacheKey=()=>c,l.onBeforeCompile=h=>{if(e){h.uniforms.tTriMap={value:a.map},h.uniforms.tTriNormal={value:a.normalMap};const u=n==="world";h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          }`)}else h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(map, vMapUv).a;");o&&o.apply(h)},l}const Kr=new G(.05,.47,-.88).normalize(),Be={uTime:{value:0},uCorruption:{value:0},uWind:{value:1},uViewer:{value:new G},uPulse:{value:new Te}},Xl=`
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
`;let Su=!1;function k2(){Su||(Su=!0,he.fog_pars_vertex=`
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
`;new G(0,1,0);function Un(i){let t=0;const e=i.map(r=>{const a=r.index?r.toNonIndexed():r;return a.attributes.normal||a.computeVertexNormals(),t+=a.attributes.position.count,a}),n={position:new Float32Array(t*3),normal:new Float32Array(t*3),uv:new Float32Array(t*2),color:new Float32Array(t*3).fill(1)};let o=0;for(const r of e){const a=r.attributes.position.count;n.position.set(r.attributes.position.array.subarray(0,a*3),o*3),n.normal.set(r.attributes.normal.array.subarray(0,a*3),o*3),r.attributes.uv&&n.uv.set(r.attributes.uv.array.subarray(0,a*2),o*2),r.attributes.color&&n.color.set(r.attributes.color.array.subarray(0,a*3),o*3),o+=a,r.dispose()}const s=new Ee;return s.setAttribute("position",new ie(n.position,3)),s.setAttribute("normal",new ie(n.normal,3)),s.setAttribute("uv",new ie(n.uv,2)),s.setAttribute("color",new ie(n.color,3)),s.computeBoundingSphere(),s}const bu=new ee,B2=new Wn,q2=new an,H2=new G,G2=new G;function ce(i,t=0,e=0,n=0,o=0,s=0,r=0,a=1,l=a,c=a){return bu.compose(H2.set(t,e,n),B2.setFromEuler(q2.set(o,s,r)),G2.set(a,l,c)),i.applyMatrix4(bu),i}function ft(i,t,e=0){const n=i.index?i.toNonIndexed():i,o=n.attributes.position.count,s=new Kt(t),r=new Float32Array(o*3);for(let a=0;a<o;a++){const l=e?1+Math.sin(a*12.9898)*.5*e:1;r[a*3]=s.r*l,r[a*3+1]=s.g*l,r[a*3+2]=s.b*l}return n.setAttribute("color",new ie(r,3)),n}function Co(i,t=.5,e=!1){const n=i.index?i.toNonIndexed():i;n.computeVertexNormals();const o=n.attributes.position,s=n.attributes.normal,r=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const l=Math.abs(s.getX(a)),c=Math.abs(s.getY(a)),h=Math.abs(s.getZ(a));let u,f;l>=c&&l>=h?(u=o.getZ(a),f=o.getY(a)):c>=h?(u=o.getX(a),f=o.getZ(a)):(u=o.getX(a),f=o.getY(a)),r[a*2]=(e?f:u)*t,r[a*2+1]=(e?u:f)*t}return n.setAttribute("uv",new ie(r,2)),n}function ve(i,t,e,n=.03,o=3,s=1){const r=new Ye(i,t,e,o,Math.max(1,Math.round(o*t/Math.max(i,e,.01)))||1,o),a=r.attributes.position,l=new Map,c=je(s*7919+13),h=i/2,u=t/2,f=e/2;for(let d=0;d<a.count;d++){const m=a.getX(d),v=a.getY(d),p=a.getZ(d),g=`${m.toFixed(3)},${v.toFixed(3)},${p.toFixed(3)}`;let y=l.get(g);if(!y){const S=(Math.abs(m)>h-.001)+(Math.abs(v)>u-.001)+(Math.abs(p)>f-.001),_=S>=2?n*(.6+c()*.9)*(S-1)*.5:0;y=[m-Math.sign(m)*_+(c()-.5)*n*.6,v-Math.sign(v)*_+(c()-.5)*n*.6,p-Math.sign(p)*_+(c()-.5)*n*.6],l.set(g,y)}a.setXYZ(d,y[0],y[1],y[2])}return r.computeVertexNormals(),r}function W2(i,t){const e=[];for(let n=0;n<i.length-1;n++){const o=i[Math.max(0,n-1)],s=i[n],r=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){const c=l/t,h=[0,1,2].map(u=>.5*(2*s[u]+(r[u]-o[u])*c+(2*o[u]-5*s[u]+4*r[u]-a[u])*c*c+(3*s[u]-o[u]-3*r[u]+a[u])*c*c*c));e.push([...h,s[3]+(r[3]-s[3])*c])}}return e.push(i[i.length-1]),e}function we(i,{sides:t=8,uRep:e=1,vLen:n=1,flare:o=0,cap:s=!1,seed:r=0,smooth:a=0}={}){a>1&&(i=W2(i,a));const l=[],c=[],h=[],u=[],f=new G,d=new G(1,0,0),m=new G;let v=0;const p=i.map(S=>new G(S[0],S[1],S[2]));for(let S=0;S<p.length;S++){const _=p[Math.max(0,S-1)],L=p[Math.min(p.length-1,S+1)];f.subVectors(L,_).normalize(),S===0?d.set(Math.abs(f.x)>.9?0:1,0,Math.abs(f.x)>.9?1:0):v+=p[S].distanceTo(p[S-1])/n,d.addScaledVector(f,-d.dot(f)).normalize(),m.crossVectors(f,d);const C=i[S][3];for(let R=0;R<=t;R++){const T=R/t*Math.PI*2,E=o?1+o*Math.exp(-S*1.1)*(.5+.5*Math.cos(T*5+r))*1.4:1,w=Math.cos(T),U=Math.sin(T),Y=d.x*w+m.x*U,k=d.y*w+m.y*U,Z=d.z*w+m.z*U;l.push(p[S].x+Y*C*E,p[S].y+k*C*E,p[S].z+Z*C*E),c.push(Y,k,Z),h.push(R/t*e,v)}}const g=t+1;for(let S=0;S<p.length-1;S++)for(let _=0;_<t;_++){const L=S*g+_;u.push(L,L+1,L+g,L+1,L+g+1,L+g)}if(s)for(const[S,_]of[[0,!0],[p.length-1,!1]]){const L=l.length/3,C=p[S];l.push(C.x,C.y,C.z),f.subVectors(p[Math.min(p.length-1,S+1)],p[Math.max(0,S-1)]).normalize(),_&&f.negate(),c.push(f.x,f.y,f.z),h.push(.5,.5);for(let R=0;R<t;R++){const T=S*g+R;_?u.push(L,T+1,T):u.push(L,T,T+1)}}const y=new Ee;return y.setAttribute("position",new de(l,3)),y.setAttribute("normal",new de(c,3)),y.setAttribute("uv",new de(h,2)),y.setIndex(u),y}function Xe(i,t,e,n=e,o=8,s={}){return we([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,(e+n)/2],[...t,n]],{sides:o,cap:!0,...s})}function Do(i,t){const e=i.attributes.position,n=i.attributes.normal,o=new Map;for(let s=0;s<e.count;s++){const r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,a=o.get(r)||[0,0,0];a[0]+=n.getX(s),a[1]+=n.getY(s),a[2]+=n.getZ(s),o.set(r,a)}for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s),l=e.getZ(s),c=o.get(`${r.toFixed(3)},${a.toFixed(3)},${l.toFixed(3)}`),h=Math.hypot(c[0],c[1],c[2])||1,u=t(r,a,l);e.setXYZ(s,r+c[0]/h*u,a+c[1]/h*u,l+c[2]/h*u)}return i.computeVertexNormals(),i}const on={cone(i,t,e,n,o=0,s=.05){const r=t[0]-i[0],a=t[1]-i[1],l=t[2]-i[2],c=1/(r*r+a*a+l*l||1e-9);return{bone:o,k:s,d(h,u,f){const d=h-i[0],m=u-i[1],v=f-i[2];let p=(d*r+m*a+v*l)*c;p=p<0?0:p>1?1:p;const g=d-r*p,y=m-a*p,S=v-l*p;return Math.sqrt(g*g+y*y+S*S)-(e+(n-e)*p)}}},ellipsoid(i,t,e=0,n=.05,o=!1,s=0){const r=Math.cos(-s),a=Math.sin(-s);return{bone:e,k:n,sub:o,d(l,c,h){const u=l-i[0];let f=c-i[1],d=h-i[2];if(s){const p=f*r-d*a;d=f*a+d*r,f=p}const m=Math.hypot(u/t[0],f/t[1],d/t[2]),v=Math.hypot(u/(t[0]*t[0]),f/(t[1]*t[1]),d/(t[2]*t[2]));return v<1e-6?-Math.min(t[0],t[1],t[2]):m*(m-1)/v}}},box(i,t,e=.02,n=0,o=.03,s=!1){return{bone:n,k:o,sub:s,d(r,a,l){const c=Math.abs(r-i[0])-t[0]+e,h=Math.abs(a-i[1])-t[1]+e,u=Math.abs(l-i[2])-t[2]+e;return Math.hypot(Math.max(c,0),Math.max(h,0),Math.max(u,0))+Math.min(Math.max(c,h,u),0)-e}}},fn(i,t=0,e=.03,n=!1){return{bone:t,k:e,sub:n,d:i}}};function Jr(i,t,e,n){let o=1e9;for(let s=0;s<i.length;s++){const r=i[s];let a=r.d(t,e,n);const l=r.k;if(r.sub){a=-a;const c=Math.max(l-Math.abs(o-a),0)/l;o=Math.max(o,a)+c*c*l*.25}else{const c=Math.max(l-Math.abs(o-a),0)/l;o=Math.min(o,a)-c*c*l*.25}}return o}function Zl(i,t,e,n,{detail:o=null,bones:s=0,soft:r=.09,color:a=null}={}){const l=Math.ceil((e[0]-t[0])/n)+1,c=Math.ceil((e[1]-t[1])/n)+1,h=Math.ceil((e[2]-t[2])/n)+1,u=new Float32Array(l*c*h).fill(1),f=(T,E,w)=>T+l*(E+c*w),d=o?(T,E,w)=>Jr(i,T,E,w)+o(T,E,w):(T,E,w)=>Jr(i,T,E,w),m=5,v=n*m*.9+.03;for(let T=0;T<h;T+=m)for(let E=0;E<c;E+=m)for(let w=0;w<l;w+=m){const U=Jr(i,t[0]+(w+m/2)*n,t[1]+(E+m/2)*n,t[2]+(T+m/2)*n),Y=Math.abs(U)>v*1.6;for(let k=T;k<Math.min(T+m,h);k++)for(let Z=E;Z<Math.min(E+m,c);Z++)for(let it=w;it<Math.min(w+m,l);it++)u[f(it,Z,k)]=Y?U:d(t[0]+it*n,t[1]+Z*n,t[2]+k*n)}const p=new Int32Array(l*c*h).fill(-1),g=[],y=[];for(let T=0;T<h-1;T++)for(let E=0;E<c-1;E++)for(let w=0;w<l-1;w++){let U=0;for(let F=0;F<8;F++)u[f(w+(F&1),E+(F>>1&1),T+(F>>2))]<0&&(U|=1<<F);if(U===0||U===255)continue;let Y=0,k=0,Z=0,it=0;for(let F=0;F<8;F++)for(let mt=0;mt<3;mt++){if(F&1<<mt)continue;const q=F|1<<mt;if((U>>F&1)===(U>>q&1))continue;const ot=u[f(w+(F&1),E+(F>>1&1),T+(F>>2))],Tt=u[f(w+(q&1),E+(q>>1&1),T+(q>>2))],P=ot/(ot-Tt);Y+=(F&1)+(mt===0?P:0),k+=(F>>1&1)+(mt===1?P:0),Z+=(F>>2)+(mt===2?P:0),it++}p[f(w,E,T)]=g.length/3,g.push(t[0]+(w+Y/it)*n,t[1]+(E+k/it)*n,t[2]+(T+Z/it)*n)}const S=(T,E,w,U,Y)=>{T<0||E<0||w<0||U<0||(Y?y.push(T,w,E,T,U,w):y.push(T,E,w,T,w,U))};for(let T=1;T<h-1;T++)for(let E=1;E<c-1;E++)for(let w=1;w<l-1;w++){const U=u[f(w,E,T)]<0;U!==u[f(w+1,E,T)]<0&&S(p[f(w,E-1,T-1)],p[f(w,E,T-1)],p[f(w,E,T)],p[f(w,E-1,T)],!U),U!==u[f(w,E+1,T)]<0&&S(p[f(w-1,E,T-1)],p[f(w-1,E,T)],p[f(w,E,T)],p[f(w,E,T-1)],!U),U!==u[f(w,E,T+1)]<0&&S(p[f(w-1,E-1,T)],p[f(w,E-1,T)],p[f(w,E,T)],p[f(w-1,E,T)],!U)}const _=g.length/3,L=new Float32Array(_*3),C=n*.35;for(let T=0;T<_;T++){const E=g[T*3],w=g[T*3+1],U=g[T*3+2],Y=d(E+C,w,U)-d(E-C,w,U),k=d(E,w+C,U)-d(E,w-C,U),Z=d(E,w,U+C)-d(E,w,U-C),it=Math.hypot(Y,k,Z)||1;L[T*3]=Y/it,L[T*3+1]=k/it,L[T*3+2]=Z/it}const R=new Ee;if(R.setAttribute("position",new de(g,3)),R.setAttribute("normal",new ie(L,3)),R.setAttribute("uv",new ie(new Float32Array(_*2),2)),a){const T=new Float32Array(_*3);for(let E=0;E<_;E++){const w=a(g[E*3],g[E*3+1],g[E*3+2],L[E*3],L[E*3+1],L[E*3+2]);T[E*3]=w[0],T[E*3+1]=w[1],T[E*3+2]=w[2]}R.setAttribute("color",new ie(T,3))}if(R.setIndex(y),s){const T=new Uint16Array(_*4),E=new Float32Array(_*4),w=new Float32Array(s);for(let U=0;U<_;U++){w.fill(0);let Y=1e9;const k=g[U*3],Z=g[U*3+1],it=g[U*3+2],F=i.map(ot=>ot.sub?1e9:ot.d(k,Z,it));for(const ot of F)ot<Y&&(Y=ot);for(let ot=0;ot<i.length;ot++){if(i[ot].sub)continue;const Tt=Math.max(0,1-(F[ot]-Y)/r);w[i[ot].bone]=Math.max(w[i[ot].bone],Tt*Tt)}let mt=0;const q=[];for(let ot=0;ot<4;ot++){let Tt=-1;for(let P=0;P<s;P++)!q.includes(P)&&w[P]>0&&(Tt<0||w[P]>w[Tt])&&(Tt=P);if(Tt<0)break;q.push(Tt),mt+=w[Tt]}for(let ot=0;ot<q.length;ot++)T[U*4+ot]=q[ot],E[U*4+ot]=w[q[ot]]/mt}R.setAttribute("skinIndex",new ie(T,4)),R.setAttribute("skinWeight",new ie(E,4))}return R.computeBoundingSphere(),R.computeBoundingBox(),R}const{SPAWN_POS:as,CABIN_POS:en,PORTAL_POS:mi,LANDMARKS:ea}=Et,c0=440,u0=220;function sr(i,t,e,n,o,s){const r=o-e,a=s-n,l=io(((i-e)*r+(t-n)*a)/(r*r+a*a||1),0,1);return Math.hypot(i-e-r*l,t-n-a*l)}const Yh=[[[0,22],[-14,25],[-34,22]],[[0,22],[16,23],[38,18]],[[0,-8],[-22,-4],[-40,-14],[-58,-18]],[[0,-8],[24,-10],[44,-20],[62,-26]],[[0,-34],[-10,-50],[-24,-64]],[[0,-34],[14,-56],[32,-78]],[[-34,22],[-62,34],[-92,54]],[[38,18],[64,38],[88,64]],[[-24,-64],[-56,-72],[-86,-88]],[[62,-26],[82,-56],[94,-92]]];function to(i,t){let e=1e9;for(const n of Yh)for(let o=0;o<n.length-1;o++)e=Math.min(e,sr(i,t,n[o][0],n[o][1],n[o+1][0],n[o+1][1]));return e}function ml(i){const t=[];let e=1;for(const n of Yh){let o=i*.45;for(let s=0;s<n.length-1;s++){const[r,a]=n[s],[l,c]=n[s+1],h=Math.hypot(l-r,c-a);for(;o<h;){const u=o/h;t.push([r+(l-r)*u-(c-a)/h*1.7*e,a+(c-a)*u+(l-r)/h*1.7*e]),e=-e,o+=i}o-=h}}return t}const X2=ea.map(i=>io(gs(i.x*.022+3.1,i.z*.022-1.7,3,2,.5,101)*2.1*.55,-.35,1.35));function tn(i,t){let e=gs(i*.02,t*.02,4,2.05,.5,101)*2.85;e+=pl(i*.036+7.2,t*.036-4.1,2,2.1,.5,404)*.9-.35,e=li(e,0,1-Ge(6,16,Math.hypot(i-as.x,t-as.z))),e=li(e,0,1-Ge(7.5,15.5,Math.hypot(i-en.x,t-en.z)));const n=Math.hypot(i-mi.x,t-mi.z);e=li(e,0,1-Ge(10.5,22,n)),e=li(e,0,1-Ge(3,7.5,sr(i,t,as.x,as.z+2,en.x,en.z+3))),e=li(e,0,1-Ge(2.6,7,sr(i,t,en.x,en.z-3.5,mi.x,mi.z+6)));for(let r=0;r<ea.length;r++){const a=ea[r],l=Math.hypot(i-a.x,t-a.z);l<13&&(e=li(e,X2[r],1-Ge(6,12.5,l)))}const o=gs(i*.035+11.4,t*.035-8.2,2,2,.5,888)*6,s=Math.max(Math.abs(i),Math.abs(t))+o*.5;if(s>108){const r=Ge(108,139,s);e+=r*r*21*(.72+.58*pl(i*.055,t*.055,3,2,.5,909))}return Math.abs(i-en.x)<3.55&&t>en.z-3.05&&t<en.z+5.75&&(e=Math.max(e,.06*(1-Ge(en.z+5.15,en.z+5.75,t)))),n<7.8&&(e=Math.max(e,.08*(1-Ge(7.1,7.8,n)))),e}function Y2(i,t){const e=tn(i,t),n=Math.hypot(i,t);if(n<140)return e;const o=Ge(140,215,n);return e+o*(16+34*pl(i*.014+3,t*.014,4,2.1,.5,77))}function Z2(){const i=u0+1,t=new bn(c0,c0,u0,u0);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(i*i*4);for(let d=0;d<e.count;d++){const m=Y2(e.getX(d),e.getZ(d));e.setY(d,m),n[d*4]=m,n[d*4+3]=1}t.computeVertexNormals();const o=new Uint16Array(i*i*4);for(let d=0;d<o.length;d++)o[d]=ap.toHalfFloat(n[d]);const s=new Fi(o,i,i,Sn,Vi);s.magFilter=s.minFilter=Rn,s.needsUpdate=!0;const r=512,a=Et.WORLD_SIZE,l=new Uint8Array(r*r*4);for(let d=0;d<r;d++)for(let m=0;m<r;m++){const v=((m+.5)/r-.5)*a,p=((d+.5)/r-.5)*a,g=gs(v*.22,p*.22,2,2,.5,611)*1.3,y=Math.min(sr(v,p,as.x,as.z+2,en.x,en.z+4),sr(v,p,en.x,en.z-3.5,mi.x,mi.z+5.5));let S=1-Ge(.55,1.75,y+g);S=Math.max(S,(1-Ge(.3,1.4,to(v,p)+g*.9))*.85);let _=1-Ge(6.5,11,Math.hypot(v-mi.x,p-mi.z)+g);for(const U of ea)_=Math.max(_,(1-Ge(2,6,Math.hypot(v-U.x,p-U.z)+g))*.85);const L=Math.abs(v-en.x)<3.9&&p>en.z-3.4&&p<en.z+5.6,C=1-Ge(4.5,8,Math.hypot((v-en.x)*.9,p-en.z-1)+g),R=Ge(-.12,.42,gs(v*.055,p*.055,3,2,.5,512));let T=(1-S)*(1-_*.9)*(1-C*.8)*(.45+.55*R);L&&(T=0);const E=(d*r+m)*4;l[E]=io(Math.max(S,C*.6),0,1)*255,l[E+1]=io(_,0,1)*255;const w=.55+.6*gs(v*.31+5,p*.31,2,2,.5,717)+.3*Ge(.05,.6,S)*(1-S);l[E+2]=L?0:io(w*(1-S*.8)*(1-_*.45)+.06,.05,1)*255,l[E+3]=io(T,0,1)*255}const c=new Fi(l,r,r);c.magFilter=c.minFilter=Rn,c.needsUpdate=!0;const h=ya(),u=new ui({roughness:1,metalness:0});u.customProgramCacheKey=()=>"ecos-ground",u.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:Be.uTime,uCorruption:Be.uCorruption,tMask:{value:c},tA:{value:h.litter.map},tAn:{value:h.litter.normalMap},tB:{value:h.moss.map},tBn:{value:h.moss.normalMap},tC:{value:h.mud.map},tCn:{value:h.mud.normalMap},tD:{value:h.rock.map},tDn:{value:h.rock.normalMap}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += mix(vec3(0.95, 0.24, 0.04), vec3(0.85, 0.09, 0.045), smoothstep(0.6, 1.0, uCorruption)) * gCrack;`)};const f=new Ie(t,u);return f.receiveShadow=!0,f.matrixAutoUpdate=!1,{mesh:f,heightTex:s,maskTex:c,maskSpan:a,size:c0}}function $2(i){const t=new xn({side:Pn,depthWrite:!1,fog:!1,uniforms:{uTime:Be.uTime,uCorruption:Be.uCorruption,uFog:{value:i.color}},vertexShader:`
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
      }`}),e=new Ie(new hi(100,32,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function j2(i,t,e,n,o,s){const r=t+n/2,a=34;for(let l=0;l<a;l++){const c=l/a,h=e+o-4-c*(o-14),u=n*.47*Math.sin(Math.min(1,c*1.9+.22)*Math.PI*.5)*Math.pow(1-c,.62);for(const f of[-1,1]){const d=78+s()*34+c*24;i.fillStyle=`rgb(${d*.66|0},${d|0},${d*.34|0})`;const m=11;for(let v=0;v<m;v++){const p=v/m,g=r+f*u*p,y=h-u*p*.3+p*p*5,S=7.5*(1-p*.75);i.beginPath(),i.ellipse(g,y-S*.4,2.8*(1-p*.4),S,f*.35,0,Math.PI*2),i.ellipse(g,y+S*.4,2.6*(1-p*.4),S*.8,-f*.35,0,Math.PI*2),i.fill()}}}i.strokeStyle="#46502a",i.lineWidth=3,i.beginPath(),i.moveTo(r,e+o),i.lineTo(r,e+12),i.stroke()}function K2(i){const n=document.createElement("canvas");n.width=512,n.height=1024;const o=n.getContext("2d",{willReadFrequently:!0});o.lineCap="round",j2(o,26,0,460,1024,je(90210));const s=o.getImageData(0,0,512,1024).data;for(let a=0;a<s.length;a+=4)s[a+3]<8&&(s[a]=58,s[a+1]=84,s[a+2]=30);const r=new Fi(s,512,1024);return r.flipY=!0,r.colorSpace=nn,r.generateMipmaps=!0,r.minFilter=Ii,r.magFilter=Rn,r.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,r}function J2(i,t,e,n,o,s,r,a,l,c,h,u,f){const d=Math.cos(o),m=Math.sin(o),[v,p]=c,g=[];let y=0,S=0,_=s;for(let T=0;T<=h;T++){const E=T/h,w=a*.5*(.55+.45*Math.sin(Math.min(1,E*1.6)*Math.PI*.5));g.push([y,S,w,E]),_-=l/h,y+=Math.cos(_)*(r/h),S+=Math.sin(_)*(r/h)}const L=(T,E)=>{const[w,U,Y]=T,k=E*Y,Z=Math.abs(E)*Y*f;return[t+d*w-m*k,e+U-Z,n+m*w+d*k]},C=(T,E)=>{const w=T[0],U=T[2],Y=Math.hypot(w,U)||1,k=.55+E*.35,Z=.75,it=Math.hypot(k,Z);return[w/Y*k/it,Z/it,U/Y*k/it]},R=[[-1,0],[0,1]];for(let T=0;T<h;T++)for(const[E,w]of R){const U=[[g[T],E],[g[T],w],[g[T+1],w],[g[T],E],[g[T+1],w],[g[T+1],E]];for(const[Y,k]of U){const Z=L(Y,k),it=C(Z,Y[3]);i.pos.push(...Z),i.nor.push(...it),i.uv.push(v+(p-v)*(k*.5+.5),Y[3]*.985+.004);const F=u*(.42+.58*Y[3]);i.col.push(F,F,F)}}}function Q2(i){const t=new Ee;return t.setAttribute("position",new de(i.pos,3)),t.setAttribute("normal",new de(i.nor,3)),t.setAttribute("uv",new de(i.uv,2)),t.setAttribute("color",new de(i.col,3)),t}const t_=[0,1,2].map(i=>[(i+64/1024)/3,896/1024/3]);function gl(i,t,e=0){const n=i.attributes.uv,[o,s]=t_[t];for(let r=0;r<n.count;r++)n.setXY(r,o+s*Math.min(1,n.getX(r)),n.getY(r)+e);return i}function Au(i,t,e,n,o,s){const r=[],a=[],l=[],c=[];for(const d of n){const[m,v]=i(d),[p,g]=i(d+.05);for(let y=0;y<=o;y++){const S=y/o*Math.PI*2,_=Math.cos(S),L=Math.sin(S),C=t(S,d),R=(t(S+.02,d)-t(S-.02,d))/(2*.02)/Math.max(C,.001),T=(t(S,d+.02)-t(S,d-.02))/(2*.02);let E=_+L*R,w=L-_*R,U=-T-((p-m)*_+(g-v)*L)/.05;const Y=Math.hypot(E,U,w);r.push(m+_*C,d,v+L*C),a.push(E/Y,U/Y,w/Y),l.push(1-y/o,d/s)}}const u=o+1;for(let d=0;d<n.length-1;d++)for(let m=0;m<o;m++){const v=d*u+m;c.push(v,v+u,v+1,v+1,v+u,v+u+1)}const f=new Ee;return f.setAttribute("position",new de(r,3)),f.setAttribute("normal",new de(a,3)),f.setAttribute("uv",new de(l,2)),f.setIndex(c),f}function Zh(i,{H:t,r0:e,sweep:n=.5}){const o=i()*40,s=i()*6.28,r=c=>{const h=Math.max(0,c)/t;return[Math.sin(h*2.6+o)*n-Math.sin(o)*n,Math.cos(h*2.1+s)*n*.8-Math.cos(s)*n*.8]},a=4+Math.floor(i()*3);return{axis:r,radius:(c,h)=>{const u=Math.min(1,Math.max(0,h)/t),f=Math.exp(-Math.max(0,h+.1)*2.1),d=.5+.5*Math.cos(c*a+o+Math.sin(c*2+s)*.8),m=1+.055*Math.sin(c*2+h*.7+o)+.045*Math.sin(c*3-h*1.3+s)+.03*Math.sin(h*2.9+c+o);return e*(1-u*.72)*m*(1+f*(.35+1.15*d*d))}}}function e_(i,t,e,n,o){const[s,r]=no[i.kind],{axis:a,radius:l}=Zh(je(s),r),c=new bn(1,1,14,8),h=c.attributes.position,u=new ee().compose(new G(i.x,i.y,i.z),new Wn().setFromEuler(new an(i.rx,i.rotY,i.rz,"YXZ")),new G(i.sx,i.sy,i.sz)),f=new G,d=Math.PI/2-t+i.rotY;for(let m=0;m<h.count;m++){const v=(e+h.getY(m)*o)/i.sy,[p,g]=a(v),y=d-h.getX(m)*n/(l(d,v)*i.sx),S=.014+Math.pow(Math.abs(h.getX(m)*h.getY(m))*4,3)*.035,_=l(y,v)+S/i.sx;f.set(p+Math.cos(y)*_,v,g+Math.sin(y)*_).applyMatrix4(u),h.setXYZ(m,f.x,f.y,f.z)}return c.computeVertexNormals(),c}function n_(i,{H:t,r0:e,col:n,sweep:o,fork:s=!1}){const r=je(i),{axis:a,radius:l}=Zh(r,{H:t,r0:e,sweep:o}),c=e*6.283*1.15,h=[Au(a,l,t,[-.5,-.15,.05,.22,.42,.7,1.05,1.5,2.1,2.9,3.9,5.1,6.6,8.4,10.4,12.6,t],22,c)],u=[Au(a,l,t,[-.5,.05,.45,1.2,3,6,10,t],9,c)],f=(d,m,v,p,g,y,S)=>{const[_,L]=a(d),C=[[_,d,L,p]];let R=Math.cos(m),T=Math.sin(m),E=g,[w,U,Y]=[_,d,L];const k=y?5:8,Z=[];for(let it=1;it<=k;it++){R+=(r()-.5)*.5,T+=(r()-.5)*.5,E+=(r()-.42)*.35;const F=Math.hypot(R,E,T);w+=R/F*(v/k),U+=E/F*(v/k),Y+=T/F*(v/k),C.push([w,U,Y,p*(1-it/k*.85)+.004]),!y&&it>2&&r()<.7&&Z.push([w,U,Y,it/k])}h.push(we(C,{sides:y?4:6,uRep:.35,vLen:1.6})),S&&u.push(we(C.filter((it,F)=>F%2===0),{sides:3,uRep:.35,vLen:1.6}));for(const[it,F,mt,q]of Z){const ot=r()*6.283,Tt=[[it,F,mt,p*(1-q)*.6+.006]];let[P,X,dt]=[it,F,mt];const x=v*(.25+r()*.25);for(let z=1;z<=4;z++)P+=(Math.cos(ot)+(r()-.5)*.8)*x*.25,dt+=(Math.sin(ot)+(r()-.5)*.8)*x*.25,X+=(.25+r()*.5)*x*.25,Tt.push([P,X,dt,(p*(1-q)*.6+.006)*(1-z*.22)]);h.push(we(Tt,{sides:3,uRep:.2,vLen:1.6}))}};for(let d=0;d<4;d++)f(1.7+r()*3.4,r()*6.283,.35+r()*1.5,.022+r()*.018,.05+r()*.3,1,!1);for(let d=0;d<8;d++)f(5.2+d*1.15+r(),r()*6.283,2.2+r()*2.4,e*(.3-d*.018),.55+r()*.6,0,d%2===0);if(s){const d=r()*6.283;f(2.6,d,7.5,e*.62,2.6,0,!0)}return{near:gl(Un(h),n),mid:gl(Un(u),n)}}function i_(i,t,e,n){const o=je(i),s=[],r=(a,l,c,h,u)=>{const f=[[...a,h]];let[d,m,v]=a,[p,g,y]=l;const S=u?5:11,_=[];for(let L=1;L<=S;L++){p+=(o()-.5)*(u?.8:.42),y+=(o()-.5)*(u?.8:.42),g+=(o()-.35)*(u?.4:.16);const C=Math.hypot(p,g,y);p/=C,g/=C,y/=C,d+=p*c/S,m+=g*c/S,v+=y*c/S,f.push([d,m,v,h*(1-L/S*.8)+.002]),u<2&&L>(u?1:3)&&o()<.62&&_.push([[d,m,v],[p,g,y],L/S])}s.push(we(f,{sides:u===0?7:3,uRep:.3,vLen:.9}));for(const[L,C,R]of _){const T=o()*6.283;r(L,[C[0]+Math.cos(T)*1.1,C[1]*.45+o()*.35,C[2]+Math.sin(T)*1.1],c*(.22+o()*.2),h*(1-R*.6)*.5,u+1)}};return r([0,-.12,0],[.12,1,.05],t,e,0),gl(Un(s),n)}function na(i,t,e,n,{cast:o=!0}={}){let s=0,r=0;for(const p of t)s+=p.attributes.position.count,r+=p.index?p.index.count:p.attributes.position.count;const a=n.reduce((p,g)=>p+g.lod.length,0),l=new Fh(a,s,r,e);l.castShadow=o,l.receiveShadow=!0,l.frustumCulled=!1,l.sortObjects=!1;const c=t.map(p=>l.addGeometry(p)),h=new Ne,u=new Kt;for(const p of n)h.position.set(p.x,p.y,p.z),h.rotation.set(p.rx||0,p.rotY||0,p.rz||0,"YXZ"),h.scale.set(p.sx??p.scale??1,p.sy??p.scale??1,p.sz??p.scale??1),h.updateMatrix(),p.slot=p.lod.map(([g])=>{const y=l.addInstance(c[g]);return l.setMatrixAt(y,h.matrix),l.setColorAt(y,u.setScalar(p.tone??1)),l.setVisibleAt(y,!1),y}),p.on=-1;i.add(l);let f=1e9,d=1e9,m=1/0;function v(p,g,y=!1){if(!(!y&&Math.hypot(p-f,g-d)<2)){f=p,d=g;for(let S=0;S<n.length;S++){const _=n[S],L=Math.hypot(_.x-p,_.z-g);let C=-1;if(S<m)for(let R=0;R<_.lod.length;R++)L>=_.lod[R][1]&&L<_.lod[R][2]&&(C=R);C!==_.on&&(_.on>=0&&l.setVisibleAt(_.slot[_.on],!1),C>=0&&l.setVisibleAt(_.slot[C],!0),_.on=C)}}}return{mesh:l,update:v,setLimit(p){m=p,v(f===1e9?0:f,d===1e9?0:d,!0)}}}const no=[[11,{H:17,r0:.3,col:0}],[23,{H:19,r0:.4,col:1,sweep:.35}],[37,{H:16,r0:.24,col:2,sweep:.8}],[41,{H:18,r0:.34,col:0,sweep:.7,fork:!0}],[59,{H:20,r0:.46,col:2,sweep:.3}],[67,{H:15,r0:.2,col:1,sweep:1}]],$h=[[5,4.2,.03,2],[8,5.6,.04,0],[13,3,.022,2],[21,6.4,.05,1]],o_=no.length,s_=$h.length,r_=i=>no[i][1].r0*1.12,Eu=17,a_=62;function l_(i,t,e){const n=[];for(const[l,c]of no){const h=n_(l,c);n.push(h.near,h.mid)}for(const[l,c,h,u]of $h)n.push(i_(l,c,h,u));const o=Tn("barks",{normal:1.9}),s=o.onBeforeCompile;o.onBeforeCompile=l=>{s(l),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.075, 0.022) * (0.4 + fine), foot * 0.7); }`)};for(const l of t)l.lod=[[l.kind*2,0,Eu],[l.kind*2+1,Eu,a_]];for(const l of e)l.lod=[[no.length*2+l.kind,0,24]];const r=na(i,n.slice(0,no.length*2),o,t);for(const l of e)l.lod[0][0]-=no.length*2;const a=na(i,n.slice(no.length*2),o,e);return{update(l,c){r.update(l,c),a.update(l,c)},setLimit:(l,c)=>{r.setLimit(l),a.setLimit(Math.floor(e.length*c))}}}function c_(i,t){const e=["rock","stump","log","branch","chip"],n={rock:46,stump:40,log:46,branch:26,chip:12},o=[],s={};for(const r of e)s[r]=o.length,o.push(...Ma(r).map(a=>a.geo));for(const r of t)r.lod=[[s[r.group]+r.piece,0,n[r.group]]];return na(i,o,Tn("props",{normal:1.2}),t)}function u_(i,t){const e=["bush","scrub","nettle"],n={bush:24,scrub:24,nettle:15},o=[],s={};for(const l of e)s[l]=o.length,o.push(...Ma(l).map(c=>c.geo));for(const l of t)l.lod=[[s[l.group]+l.piece,0,n[l.group]]];const r=ya().plants,a=new ui({map:r.map,normalMap:r.normalMap,alphaTest:.4,side:$e,roughness:.62,color:11120021});return a.customProgramCacheKey=()=>"bushes",a.onBeforeCompile=l=>{l.uniforms.uTime=Be.uTime,l.uniforms.uWind=Be.uWind,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Yl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_BATCHING
        transformed.xz += windAt(batchingMatrix[3].xz + position.xz) * position.y * 0.035;
      #endif`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`
      { vec2 nx = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0;
        normal = normalize(tbn * vec3(nx, sqrt(max(1.0 - dot(nx, nx), 0.05)))); }`)},na(i,o,a,t)}const h_=i=>Ma(i).length,Tu=(i,t)=>Ma(i)[t].size;function f_(i,{wind:t=!0,backlight:e=1,card:n=!1}={}){const o=new ui({map:i,vertexColors:!0,alphaTest:.42,side:$e,roughness:.78,metalness:0});return o.alphaToCoverage=!0,o.customProgramCacheKey=()=>`foliage${t}${e}${n}`,o.onBeforeCompile=s=>{s.uniforms.uTime=Be.uTime,s.uniforms.uWind=Be.uWind,s.uniforms.uTexSize={value:new Vt(i.image.width,i.image.height)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        #endif`)},o}function Cu(i,t,{geo:e,count:n,span:o,mat:s,key:r,minVeg:a=0,height:l=1,seed:c,leaf:h=!1}){const u=je(c),f=new i2;for(const p of Object.keys(e.attributes))f.setAttribute(p,e.attributes[p]);e.index&&f.setIndex(e.index);const d=new Float32Array(n*4);for(let p=0;p<n;p++)d[p*4]=u()*o,d[p*4+1]=u()*o,d[p*4+2]=u()*Math.PI*2,d[p*4+3]=u();f.setAttribute("aInst",new al(d,4)),f.instanceCount=n;const m=s.onBeforeCompile;s.customProgramCacheKey=()=>`cover-${r}`,s.onBeforeCompile=p=>{m&&m(p),Object.assign(p.uniforms,{uTime:Be.uTime,uWind:Be.uWind,uViewer:Be.uViewer,tHeight:{value:t.heightTex},tMask:{value:t.maskTex}}),p.vertexShader.includes("windAt")||(p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
varying float vTip; varying float vRnd;`)};const v=new Ie(f,s);return v.frustumCulled=!1,v.receiveShadow=!0,i.add(v),{mesh:v,setFraction:p=>{f.instanceCount=Math.floor(n*p)}}}function d_(i,t,e){const n=new bn(1,1,2,2),o=n.attributes.position;for(let f=0;f<o.count;f++){const d=o.getX(f)*2,m=o.getY(f)*2;o.setXYZ(f,o.getX(f),d*d*.16+m*m*.12+m*d*.05,o.getY(f))}n.computeVertexNormals();const s=n.attributes.normal;for(let f=0;f<s.count;f++)s.getY(f)<0&&s.setXYZ(f,-s.getX(f),-s.getY(f),-s.getZ(f));const r=new ui({map:ya().plants.map,alphaTest:.5,side:$e,roughness:.74});r.alphaToCoverage=!0,r.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`
      { float k = floor(fract(aInst.w * 57.31) * 16.0);
        vMapUv = vec2(0.5, 0.0) + (vec2(mod(k, 4.0), 3.0 - floor(k / 4.0)) + clamp(uv, 0.02, 0.98)) * 0.125; }`),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <map_fragment>",`#include <map_fragment>
      { // Most are long dead, a few still hold colour
        float a = fract(vRnd * 91.7), b = fract(vRnd * 37.9);
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(vec3(l) * vec3(1.05, 0.78, 0.55), diffuseColor.rgb * vec3(0.92, 0.76, 0.62), 0.25 + 0.75 * a * a);
        diffuseColor.rgb *= mix(0.10, 1.35, b * b * b); }`)};const a=Cu(t,e,{geo:n,count:34e3,span:20,mat:r,key:"leaf",leaf:!0,seed:71}),l=je(5),c={pos:[],nor:[],uv:[],col:[]};for(let f=0;f<9;f++)J2(c,0,.02,0,f/9*Math.PI*2+l()*.6,1-l()*.45,.8+l()*.35,.34,1.5,[26/512,486/512],5,.7+l()*.5,.25);const h=f_(K2(i),{wind:!1}),u=Cu(t,e,{geo:Q2(c),count:420,span:46,mat:h,key:"fern",minVeg:.52,height:.72,seed:133});return{setQuality(f){a.setFraction(f),u.setFraction(Math.min(1,f*1.3))}}}function p_(){const i={masonry:[],rock:[],planks:[],wood:[],shingles:[],iron:[],bone:[],cloth:[],glow:[]};let t=0,e=0,n=0,o=0;const s={at(r,a,l,c=0){return t=r,e=a,n=l,o=c,s},add(r,a,l=0,c=0,h=0,u=0,f=0,d=0,m=1){return ce(a,l,c,h,u,f,d,m),ce(a,t,e,n,0,o,0),i[r].push(a),s},world(r,a){const l=Math.cos(o),c=Math.sin(o);return[t+r*l+a*c,n-r*c+a*l]},build(r){const a={masonry:Tn("masonry",{triplanar:.42,space:"world",vertexColors:!0,normal:1}),rock:Tn("rock",{triplanar:.4,space:"world",vertexColors:!0,normal:1.1}),planks:Tn("planks",{vertexColors:!0,normal:1}),wood:Tn("deadwood",{vertexColors:!0,normal:1}),shingles:Tn("shingles",{vertexColors:!0,normal:1.1}),iron:Tn("rust",{triplanar:1.6,space:"world",vertexColors:!0,metalness:.55}),bone:Tn("bone",{triplanar:1.3,space:"world",vertexColors:!0}),cloth:Tn("cloth",{triplanar:1.1,space:"world",vertexColors:!0,side:$e}),glow:m_()},l=[];for(const d of Object.keys(i)){if(!i[d].length)continue;const m=Un(i[d]),v=new Ie(m,a[d]);v.receiveShadow=d!=="glow",v.matrixAutoUpdate=!1,v.name=`static-${d}`,r.add(v),d!=="glow"&&l.push(m.attributes.position.array)}let c=0;for(const d of l)c+=d.length;const h=new Float32Array(c);c=0;for(const d of l)h.set(d,c),c+=d.length;const u=new Ee;u.setAttribute("position",new ie(h,3));const f=new Ie(u,new Po({side:$e}));return f.castShadow=!0,f.frustumCulled=!1,f.visible=!1,r.add(f),{proxy:f}}};return s}function m_(){const i=new Po({vertexColors:!0,toneMapped:!1});return i.customProgramCacheKey=()=>"flame",i.onBeforeCompile=t=>{t.uniforms.uTime=Be.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vFl; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vFl = 0.82 + 0.18 * sin(uTime * 9.0 + position.x * 7.0 + position.z * 5.0) * sin(uTime * 5.3 + position.z * 3.0);
      transformed.xz += normal.xz * 0.004 * sin(uTime * 13.0 + position.y * 30.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFl;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFl;`)},i}const Jn=(i,t,e)=>new Kt(i,t,e);function ls(i,t,e,n,o=.14,s=.022){const r=new fe(s*.85,s*1.15,o,8,1);i.add("bone",ft(r,16777215),t,e+o/2,n);const a=new hi(.013,6,6);a.scale(1,2.3,1),i.add("glow",ft(a,Jn(9,3.6,.9)),t,e+o+.028,n)}function cs(i,t,e,n=.018,o=0){const s=[];for(let r=0;r<=8;r++){const a=r/8;s.push([t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a-Math.sin(a*Math.PI)*o,t[2]+(e[2]-t[2])*a,n])}i.add("cloth",ft(we(s,{sides:5}),9403484))}function ia(i,t,e,n,o,s=1){const r=Math.floor((e-n)/(.115*s));for(let a=0;a<r;a++){const l=new mn(.04*s,.011*s,5,8);l.scale(.7,1.35,1),i.add("iron",ft(l,10129288),t,e-a*.115*s,o,0,a%2*Math.PI*.5,0)}}let h0=null;function us(){return h0||(h0=Zl([on.ellipsoid([0,.1,-.015],[.078,.082,.1],0,.02),on.ellipsoid([0,.045,.055],[.056,.055,.05],0,.03),on.box([0,-.005,.066],[.036,.03,.03],.012,0,.02),on.cone([-.058,.055,.05],[-.062,.05,-.01],.012,.01,0,.015),on.cone([.058,.055,.05],[.062,.05,-.01],.012,.01,0,.015),on.ellipsoid([-.029,.068,.102],[.02,.018,.026],0,.01,!0),on.ellipsoid([.029,.068,.102],[.02,.018,.026],0,.01,!0),on.ellipsoid([0,.036,.108],[.01,.016,.02],0,.008,!0),on.box([0,-.006,.1],[.03,.0022,.012],.001,0,.004,!0)],[-.1,-.06,-.14],[.1,.2,.13],.0165,{color:(i,t,e)=>{const n=Math.min(Math.hypot(Math.abs(i)-.029,t-.068),Math.hypot(i,t-.036)+.008),o=e>.05?ze.smoothstep(n,.01,.026)*.92+.08:1;return[o,o,o]}})),h0.clone()}const Qo=4,g_=new Kt(1,.46,.15);function v_(i,t,e,n){const o=je(n),s=tn(t,e),r=1.45+o()*.35,a=(o()-.5)*.22,l=(o()-.5)*.22;i.at(0,0,0,0);const c=[];for(let u=0;u<=7;u++){const f=u/7;c.push([t+a*f+Math.sin(f*7+n)*.012,s-.25+(r+.25)*f,e+l*f+Math.cos(f*6+n)*.012,.022-f*.005])}i.add("wood",ft(we(c,{sides:7,vLen:.8}),10519656));const h=[t+a,s+r,e+l];for(let u=0;u<4;u++){const f=new mn(.03,.016,5,9);i.add("cloth",ft(f,u>1?788486:2759698),h[0],h[1]-.1+u*.03,h[2],Math.PI/2+(o()-.5)*.5,0,o()*3)}return new G(h[0],h[1]+.02,h[2])}function x_(i,t,e,n){const o=tn(t,e);i.at(t,o,e,n);const s=5.3,r=[];for(let f=0;f<=10;f++)r.push([Math.sin(f*.5)*.02+f*.008,-.4+(s+.4)*f/10,0,.115-f*.0028]);i.add("wood",ft(we(r,{sides:14,vLen:1.4,cap:!0}),9270364)),i.add("iron",ft(Xe([.06,s-.45,0],[.75,s-.05,0],.022,.02,7),6971482)),i.add("iron",ft(Xe([.75,s-.05,0],[1.42,s-.02,0],.02,.018,7),6971482)),i.add("iron",ft(Xe([.07,s-1.05,0],[.7,s-.1,0],.012,.012,5),5918794));const a=new fe(.05,.24,.14,18,1,!0);i.add("iron",ft(a,4867136),1.44,s-.1,0);const l=new hi(.062,12,10);i.add("glow",ft(l,Jn(30,19,8.5)),1.44,s-.19,0);const[c,h]=i.world(1.44,0);i.at(0,0,0,0);const u=[];for(let f=0;f<=14;f++){const d=f/14;u.push([t+-26*d,o+s-.15+d*1.5-Math.sin(d*Math.PI)*1.3,e+15*d,.006])}return i.add("iron",ft(we(u,{sides:4}),328965)),new G(c,o+s-.26,h)}function __(i,t,e){const n=[],o=(L,C,R,T,E,w=1)=>{const U={x:L.x,y:L.y,z:L.z,color:C,power:R,range:T,flick:E,haze:w,seed:n.length*1.7,dist:0,on:!0,k:1,shown:1};return n.push(U),U},s=t.map(([L,C],R)=>{const T=v_(i,L,C,40+R*13);return o({x:T.x,y:T.y+.16,z:T.z},g_,17,17,.22).flame=!0,T}),r=x_(i,e.x,e.z,e.yaw);o({x:r.x,y:r.y-.05,z:r.z},new Kt(1,.7,.4),26,22,.02,.75).bulb=!0;const a=o({x:0,y:-50,z:0},new Kt(1,1,1),0,14,.3,1);a.on=!1,a.k=0;const l=[],c=[];let h=null;const u=new ee;function f(L){for(let w=0;w<Qo;w++){const U=new Gh(16777215,0,18,1.9);U.userData.haze=1,L.add(U),l.push(U),c.push({e:null,level:0})}const C=new bn(.3,.62);C.translate(0,.27,0);const R=new xn({transparent:!0,depthWrite:!1,blending:rh,blendSrc:ah,blendDst:Qr,uniforms:{uTime:Be.uTime},vertexShader:`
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
        }`}),T=new To(C,R,s.length),E=new ee;s.forEach((w,U)=>T.setMatrixAt(U,E.makeTranslation(w.x,w.y,w.z))),T.frustumCulled=!1,L.add(T),h=T}function d(L,C){L.on=C}let m=0;function v(L,C,R,T,E,w=14,U=1){a.x=L,a.y=C,a.z=R,a.color.copy(T),a.power=E,a.range=w,a.haze=U,a.on=!0,a.k=1,m=.06}function p(L,C){for(let R=0;R<n.length;R++){const T=n[R];if(T.k>.4&&Math.hypot(T.x-L,T.z-C)<T.range*.36)return!0}return!1}const g=new Array(Qo).fill(null);let y=1e9,S=1e9;function _(L,C,R,T=0,E=0){m>0?m-=L:a.on=!1;for(let Y=0;Y<n.length;Y++){const k=n[Y],Z=k.on?1:0;k.k+=(Z-k.k)*Math.min(1,L*(k.on?1.1:7)),!k.on&&k.k<.02&&(k.k=0);const it=k.k*(1-E*.45);if(k.flame&&Math.abs(it-k.shown)>.012){k.shown=it;const F=s[Y];h.setMatrixAt(Y,u.makeScale(1,Math.max(it,1e-4),1).setPosition(F.x,it>.02?F.y:-60,F.z)),h.instanceMatrix.needsUpdate=!0}}if(R){const Y=Math.hypot(R.x-y,R.z-S)>12;y=R.x,S=R.z;for(let k=0;k<Qo;k++)g[k]=null;for(let k=0;k<n.length;k++){const Z=n[k];Z.dist=Z===a?Z.k>0?-1e6:1e9:Z.k>0?Math.hypot(Z.x-y,Z.z-S)-Z.range*.5:1e8;for(let it=0;it<Qo;it++)if(!(g[it]&&g[it].dist<=Z.dist)){for(let F=Qo-1;F>it;F--)g[F]=g[F-1];g[it]=Z;break}}for(const k of c)if(k.e===a&&a.k>0?k.level=1:k.e&&g.includes(k.e)?k.level=Math.min(1,k.level+L*1.6):k.level=Y||a.k>0?0:Math.max(0,k.level-L*2.4),!(k.level>0&&k.e)){k.e=null;for(let Z=0;Z<Qo&&!k.e;Z++){let it=!1;for(const F of c)F.e===g[Z]&&(it=!0);it||(k.e=g[Z])}k.level=Y?1:0}}const U=S<13.2&&S>6.8&&Math.abs(y)<3.8||S>13.2?1:0;for(let Y=0;Y<c.length;Y++){const{e:k,level:Z}=c[Y],it=l[Y];if(!k){it.intensity=0;continue}const F=C+k.seed,mt=Math.sin(F*7.3)*.45+Math.sin(F*17.9+1.2)*.3+Math.cos(F*27.1)*.25;it.position.set(k.x+mt*.012,k.y+mt*.02,k.z),it.color.copy(k.color),it.distance=k.range;const q=k.bulb&&Math.sin(C*1.7)+Math.sin(C*.63+2)>1.55-T*1.5&&Math.sin(C*43)*Math.sin(C*17.3)>-.1?.12:1;it.intensity=(k.indoor?U:1)*k.power*Z*k.k*q*(1-E*.35)*(1+mt*(k.flick+T*(k.flame?.16:0))),it.userData.haze=k.haze}}return{add:o,finish:f,update:_,lights:l,emitters:n,setLit:d,flash:v,isLit:p}}const kr=["Meu pai sumiu em agosto de 2004. Saiu atrás do cachorro e não voltou. Eu tinha sete anos.","Minha mãe foi atrás dele. Também não voltou.","Ontem de madrugada o telefone tocou. Era a voz dela, igualzinha. Pediu pra eu vir até o poste do fim da estrada.","Eu vim."],M_={title:"pra quem acordar aqui",body:`Não foi sonho não. Eu também achei.
Deixei a lanterna e o facão em cima da mesa. O facão aguenta uns cinco golpes, depois tem que passar na pedra.
Atrás da casa tem um arco. Faltam dez pedaços nele. Eu achei quatro.
Aqui a gente morre e acorda no poste de novo. Só que volta faltando alguma coisa na cabeça.
Dirceu`,aside:"A letra do meu pai."},y_=[{title:"primeira coisa",body:`Repara nos grilos. Quando eles param é porque tem coisa perto. Toda vez.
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
não deixa a criança vir`}],hs={dirceu:{name:"DIRCEU, 41 ANOS",face:"man",scratched:!0,seed:98,lines:["Saiu atrás do cachorro e não","voltou. Visto no poste do fim","da estrada, 3 de agosto de 2004.","","Qualquer notícia, falar com Neide."],title:"Desaparecido",aside:"É o meu pai. Fui eu que tirei essa foto. Alguém riscou os olhos."},neide:{name:"NEIDE, 38 ANOS",face:"woman",scratched:!0,seed:131,head:"DESAPARECIDA",lines:["Entrou na mata procurando o","marido, 19 de agosto de 2004.","Levou uma caixinha de música.","","A criança está com a avó."],title:"Desaparecida",aside:"Minha avó nunca me mostrou esse cartaz."},adilson:{name:"ADILSON, 52 ANOS",face:"smile",seed:77,lines:["Caminhoneiro. Parou pra ver um","barulho no mato e largou o","caminhão ligado. Março de 1999.","","Muito querido, sempre sorrindo."],title:"Desaparecido",aside:"Esse sorriso."},jonas:{name:"JONAS, 24 ANOS",face:"thin",seed:45,lines:["Entrou pra caçar no feriado e","não levou comida. A mochila foi","achada vazia. Junho de 2001.","","Recompensa pra quem achar."],title:"Desaparecido",aside:"Quanto tempo ele passou fome aqui?"},valdir:{name:"SEU VALDIR, 61",face:"old",seed:19,lines:["Do carro de som. O carro ainda","estava falando quando acharam,","na beira da mata. Outubro de 1987.","","Todo mundo conhecia a voz dele."],title:"Desaparecido",aside:"Um homem que era só voz."}},Ru=["Como era mesmo o nome da nossa rua?","O cachorro. Ele tinha um nome.","Não consigo lembrar do rosto da minha mãe.","Por que eu vim aqui?","Meu nome. Eu tenho um nome."],Pu=["o nome da sua rua","o nome do cachorro","o rosto da sua mãe","por que veio","o seu nome"],Lu={bandage:"Atadura. Tecla 1 pra usar.",pills:"Calmante. Tecla 2, se a cabeça começar a ir embora.",bottle:"Garrafa vazia. Tecla 3 joga longe. Eles vão no barulho.",flare:"Sinalizador. Tecla 4 acende no chão.",music:"É a minha caixinha. Ela levou com ela. Tecla 5 dá corda.",bark:"Um latido. Parece que é pra eu ir pra lá.",bark2:"É o Fumaça. Não pode ser. Já faz mais de vinte anos.",siren:"Não responde. Não é ela.",knock:"Tem alguém batendo na parede.",smile:"Ele parou quando eu parei."},w_={pai:"Pai?",mae:"Mãe. Sou eu."},S_={pai:"Ele não me vê, mas veio atrás.",mae:"Ela está cantando baixinho."};function b_({remembered:i,memory:t}){const e=i.includes("pai"),n=i.includes("mae");return e&&n?{title:"Os três na estrada",text:`Eles não passaram do arco. Ficaram um de cada lado, segurando o resto, até eu sair.
Cinco da manhã, um caminhão passando. No banco, do meu lado, a caixinha tocou sozinha. Eu deixei tocar até o fim.`}:t<=1?{title:"Alguém saiu",text:`Do outro lado era estrada. Cinco da manhã, um caminhão parou. O motorista perguntou meu nome.
Eu disse que já ia lembrar.`}:e||n?{title:"Você saiu",text:`${e?"Meu pai":"Minha mãe"} parou no arco e não quis passar. Virou o rosto pro lado da mata, como quem espera alguém.
Hoje fui até o poste de novo. De dia. Deixei a caixinha no chão, tocando.`}:{title:"Você saiu",text:`Do outro lado era estrada. Cinco da manhã, um caminhão passando. O motorista jurou que não tem mata nenhuma ali.
Hoje o telefone tocou. Era a voz dela. Eu não atendi.`}}function jh(i,t,e){const n=t.getImageData(0,0,i.width,i.height);for(let o=0;o<n.data.length;o+=4){if(!n.data[o+3])continue;const s=(e()+e()-1)*15;n.data[o]+=s,n.data[o+1]+=s,n.data[o+2]+=s*.9}t.putImageData(n,0,0)}function A_(i,t,e,n=3){const o=Math.min(2,window.devicePixelRatio||1);i.width=t*o,i.height=e*o;const s=i.getContext("2d");s.scale(o,o);const r=je(n);s.beginPath(),s.moveTo(16,5),s.lineTo(t-7,3+r()*3),s.lineTo(t-5,e-26);for(let a=t-5;a>14;a-=5+r()*9)s.lineTo(a,e-16-r()*9-Math.sin(a*.012)*8);for(let a=e-26;a>8;a-=17)s.lineTo(16-r()*3,a),s.lineTo(12,a-3),s.lineTo(20+r()*3,a-5),s.lineTo(21,a-11),s.lineTo(11+r()*3,a-12);s.closePath(),s.save(),s.shadowColor="rgba(0,0,0,.75)",s.shadowBlur=26,s.shadowOffsetY=12,s.fillStyle="#cfc6ab",s.fill(),s.restore(),s.clip(),s.strokeStyle="rgba(70, 96, 128, .34)",s.lineWidth=1;for(let a=74;a<e;a+=30)s.beginPath(),s.moveTo(0,a+.5),s.lineTo(t,a+.5+(r()-.5)),s.stroke();s.strokeStyle="rgba(158, 58, 52, .42)",s.beginPath(),s.moveTo(66.5,0),s.lineTo(66.5,e),s.stroke();for(let a=0;a<9;a++){const l=r()*t,c=r()*e,h=30+r()*130,u=s.createRadialGradient(l,c,h*.1,l,c,h),f=.05+r()*.13;u.addColorStop(0,`rgba(84, 62, 34, ${f*.5})`),u.addColorStop(.86,`rgba(84, 62, 34, ${f})`),u.addColorStop(1,"rgba(84, 62, 34, 0)"),s.fillStyle=u,s.fillRect(0,0,t,e)}for(const[a,l,c,h]of[[0,e*.49,t,e*.5],[t*.53,0,t*.52,e]]){const u=c-a>h-l,f=u?s.createLinearGradient(0,l-9,0,l+9):s.createLinearGradient(a-9,0,a+9,0);f.addColorStop(0,"rgba(40,28,14,0)"),f.addColorStop(.48,"rgba(40,28,14,.24)"),f.addColorStop(.52,"rgba(255,250,228,.3)"),f.addColorStop(1,"rgba(255,250,228,0)"),s.fillStyle=f,u?s.fillRect(0,l-9,t,18):s.fillRect(a-9,0,18,e)}jh(i,s,r)}function E_(i,t){const e=(s,r,a,l,c,h=0,u=7)=>{i.fillStyle=s,i.beginPath(),i.ellipse(r,a,l,c,0,h,u),i.fill()},n=(s,r,a,l,c)=>{i.fillStyle=s,i.fillRect(r,a,l,c)},o=t==="thin";if(t==="woman"&&e("#1c1c1c",48,58,29,42),e("#2d2d2d",48,122,o?38:47,38),n("#7f7f7f",o?41:38,72,o?14:20,18),e("#9a9a9a",48,52,o?16:t==="smile"?23:20,27),t==="old"?(e("#c9c9c9",30,46,5,12),e("#c9c9c9",66,46,5,12),e("#8a8a8a",48,31,17,9,3.1,6.3),n("#4a4a4a",33,44,13,9),n("#4a4a4a",50,44,13,9),n("#a8a8a8",35,46,9,5),n("#a8a8a8",52,46,9,5),n("#4a4a4a",45,47,6,2),n("#cfcfcf",38,63,20,5)):t==="smile"?(e("#3a3a3a",48,30,27,13,3,6.4),n("#3a3a3a",20,30,56,5)):(e("#1c1c1c",48,32,o?18:22,15,3,6.4),t==="woman"?e("#9a9a9a",48,46,16,12):(n("#1c1c1c",o?30:27,30,5,18),n("#1c1c1c",o?61:64,30,5,18))),t!=="old"&&(n("#333",35,46,10,3),n("#333",51,46,10,3)),o&&(e("#6a6a6a",37,60,4,9),e("#6a6a6a",59,60,4,9)),n("#5d5d5d",46,50,4,10),t==="smile"){e("#141414",48,62,17,11,0,3.15);for(let s=0;s<9;s++)n("#e2e2e2",34+s*3.2,62,2.4,5-Math.abs(s-4)*.5)}else n("#333",40,66,16,2),t==="man"&&e("#5d5d5d",48,72,15,8,0,3.15)}function Kh(i=512,t="dirceu"){const e=hs[t]||hs.dirceu,n=document.createElement("canvas"),o=Math.round(i*1.36);n.width=i,n.height=o;const s=n.getContext("2d",{willReadFrequently:!0}),r=je(e.seed),a=i/512;s.beginPath(),s.moveTo(6*a,9*a);for(let v=6;v<506;v+=9+r()*22)s.lineTo(v*a,(4+r()*7)*a);for(let v=8;v<o/a-8;v+=14+r()*40)s.lineTo((506-r()*6)*a,v*a);for(let v=504;v>8;v-=9+r()*22)s.lineTo(v*a,o-(4+r()*(v<110?22:7))*a);for(let v=o/a-20;v>8;v-=14+r()*40)s.lineTo((4+r()*6)*a,v*a);s.closePath(),s.clip(),s.fillStyle="#b9ac8c",s.fillRect(0,0,i,o),s.textAlign="center",s.fillStyle="#15120e",s.font=`900 ${80*a}px Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Black', sans-serif`,s.fillText(e.head||"DESAPARECIDO",i/2,92*a,i*.86);const[l,c,h,u]=[136*a,116*a,240*a,286*a],f=document.createElement("canvas");f.width=96,f.height=114;const d=f.getContext("2d",{willReadFrequently:!0});d.fillStyle="#b7b7b7",d.fillRect(0,0,96,114),d.filter="blur(1.2px)",E_(d,e.face);const m=d.getImageData(0,0,96,114).data;s.fillStyle="#a99d80",s.fillRect(l,c,h,u),s.fillStyle="#15120e";for(let v=0;v<114;v++)for(let p=0;p<96;p++){const g=1-m[(v*96+p)*4]/255,y=Math.sqrt(g)*1.16*(.92+r()*.16);s.fillRect(l+p/96*h,c+v/114*u,h/96*y,u/114*y)}s.strokeStyle="#15120e",s.lineWidth=2*a,s.strokeRect(l,c,h,u),s.lineCap="round";for(let v=0;e.scratched&&v<46;v++){const p=v%2?.4:.6,g=l+h*(p+(r()-.5)*.12),y=c+u*(.42+(r()-.5)*.05),S=-.9+r()*.7,_=(16+r()*34)*a;s.strokeStyle=r()>.35?"rgba(66, 12, 8, .82)":"rgba(196, 184, 152, .8)",s.lineWidth=(1+r()*2.4)*a,s.beginPath(),s.moveTo(g-Math.cos(S)*_,y-Math.sin(S)*_),s.lineTo(g+Math.cos(S)*_,y+Math.sin(S)*_*(.8+r()*.5)),s.stroke()}s.fillStyle="#1a1610",s.font=`700 ${31*a}px 'Courier New', Courier, monospace`,s.fillText(e.name,i/2,450*a),s.font=`600 ${20.5*a}px 'Courier New', Courier, monospace`,e.lines.forEach((v,p)=>s.fillText(v,i/2,(490+p*28)*a,i*.9));for(let v=0;v<7;v++){const p=r()*i,g=r()*o,y=(40+r()*150)*a,S=s.createRadialGradient(p,g,y*.3,p,g,y),_=.05+r()*.12;S.addColorStop(0,`rgba(82, 54, 24, ${_*.35})`),S.addColorStop(.9,`rgba(82, 54, 24, ${_})`),S.addColorStop(1,"rgba(82, 54, 24, 0)"),s.fillStyle=S,s.fillRect(0,0,i,o)}for(const[v,p,g,y]of[[0,o*.5,i,o*.503],[i*.497,0,i*.5,o]])s.strokeStyle="rgba(40, 28, 14, .30)",s.lineWidth=1.6*a,s.beginPath(),s.moveTo(v,p),s.lineTo(g,y),s.stroke(),s.strokeStyle="rgba(255, 246, 220, .22)",s.beginPath(),s.moveTo(v+2*a,p+2*a),s.lineTo(g+2*a,y+2*a),s.stroke();return jh(n,s,r),n}const f0=(i,t,e=14)=>ft(new Bi(i.map(([n,o])=>new Vt(n,o)),e),t);function T_(){const i=Un([ft(new fe(.044,.044,.085,20,1),12168596),ft(ce(new mn(.03,.003,5,18),0,.043,0,Math.PI/2),9273704),ft(ce(new mn(.016,.003,5,14),0,.043,0,Math.PI/2),9273704),ft(ce(new Ye(.09,.082,.003),.045,0,.04,0,.35,0),11576459),ft(ce(new Ye(.03,.03,.002),-.03,.005,.034,0,-.72,0),8002580)]),t=Un([f0([[0,0],[.03,0],[.03,.062],[.022,.072],[.022,.078]],9062940),f0([[.027,.074],[.027,.1],[0,.102]],13222578),ft(new fe(.0308,.0308,.036,14,1,!0).translate(0,.032,0),12037527)]),e=f0([[0,.004],[.034,0],[.037,.01],[.037,.15],[.03,.18],[.014,.215],[.013,.262],[.016,.264],[.016,.276],[.01,.276],[.01,.215]],3941394,18),n=Un([ft(new fe(.016,.016,.21,14),8197904),ft(new fe(.0168,.0168,.03,14).translate(0,.095,0),12102544),ft(new fe(.0172,.0172,.012,14).translate(0,-.1,0),2762276),ft(new fe(.0165,.0165,.04,14).translate(0,-.02,0),10128756)]),o=Un([ft(ve(.15,.06,.11,.004,3,3).translate(0,.03,0),5910552),ft(ce(ve(.15,.012,.11,.003,3,4),0,.105,-.05,-1.15),5910552),ft(ve(.128,.004,.088,.001,2,5).translate(0,.0615,0),6952722),ft(ce(new fe(.014,.014,.06,14),-.018,.068,.006,0,0,Math.PI/2),11831868),ft(ve(.06,.004,.016,.001,2,6).translate(-.018,.066,.028),10130826),ft(ce(we([[0,0,0,.003],[.02,0,0,.003],[.03,.014,0,.003]],{sides:5}),.075,.028,0),11831868),ft(new er(.014,.022,10).translate(.04,.078,0),12891812),ft(new fe(.004,.005,.022,7).translate(.04,.096,0),13809308),ft(new hi(.0062,9,7).translate(.04,.112,0),13809308),ft(ce(new fe(.0016,.0016,.022,5),.048,.111,0,0,0,-.7),13809308)]);return{bandage:i,pills:t,bottle:e,flare:n,music:o}}function C_(i,t){const e=Et.LANDMARKS,n=[{kind:"bandage",x:t.x+.1,y:t.y,z:t.z+.1,flat:!0},{kind:"bottle",x:2.05,z:16.4},{kind:"bottle",x:-2.2,z:1.4}],o=(l,...c)=>c.forEach(h=>n.push({kind:h,...i(e[l],2.7)}));o(0,"bottle"),o(1,"flare"),o(2,"music"),o(3,"bandage","bottle"),o(4,"pills","flare"),o(5,"bandage"),o(6,"pills","flare","bottle"),o(7,"bandage","bottle"),o(8,"pills","flare"),o(9,"bandage","flare");const s=["bottle","pills","bottle","flare","bottle","bandage"],r=je(77);let a=0;return ml(31).forEach(([l,c])=>{e.some(h=>Math.hypot(h.x-l,h.z-c)<14)||Math.hypot(l,c-10)<22||a>=14||n.push({kind:s[a++%s.length],x:l*.985+(r()-.5)*.5,z:c*.985+(r()-.5)*.5})}),n}const R_={bandage:"Pegar a atadura",pills:"Pegar o calmante",bottle:"Pegar a garrafa",flare:"Pegar o sinalizador",music:"Pegar a caixinha"};function P_(i,{interactables:t,free:e,cabin:n}){const o=T_(),s=C_(e,n);let r=0;for(const R of Object.values(o))r+=R.attributes.position.count;const a=new ui({vertexColors:!0,roughness:.42,metalness:.08,emissive:2759696,emissiveIntensity:.35}),l=new Fh(s.length+2,r,0,a);l.name="pocket-items",l.receiveShadow=!0,l.sortObjects=!1;const c={};for(const[R,T]of Object.entries(o)){for(const E of Object.keys(T.attributes))["position","normal","color"].includes(E)||T.deleteAttribute(E);c[R]=l.addGeometry(T)}const h=new ee,u=new Wn,f=new an,d=new G,m=new G(1,1,1),v=(R,T,E,w,U,Y,k)=>l.setMatrixAt(R,h.compose(d.set(T,E,w),u.setFromEuler(f.set(U,Y,k)),m)),p=s.map((R,T)=>{const E=l.addInstance(c[R.kind]),w=R.kind==="bottle"||R.kind==="flare"||R.kind==="bandage"&&!R.flat,U={bandage:R.flat?.043:.044,pills:0,bottle:.036,flare:.018,music:0}[R.kind],Y=R.y??tn(R.x,R.z)+.035;v(E,R.x,Y+U,R.z,w?Math.PI/2:0,T*1.7,w?0:T%3*.03);const k={id:R.kind==="music"?"music_box":`${R.kind}_${T}`,type:"pocket",kind:R.kind,label:R_[R.kind],x:R.x,y:Y+.1,z:R.z,collected:!1,mesh:null,slot:E};return t.push(k),k});i.add(l);const g=[],y={bottle:l.addInstance(c.bottle),flare:l.addInstance(c.flare)};for(const R of Object.values(y))l.setVisibleAt(R,!1);function S(R,T,E,w,U){g.length=0,g.push({kind:R,id:y[R],x:T.x,y:T.y,z:T.z,vx:E.x*w,vy:E.y*w+2.6,vz:E.z*w,spin:0,land:U}),l.setVisibleAt(y[R],!0)}function _(R,T){for(let E=g.length-1;E>=0;E--){const w=g[E],U=w.x+w.vx*R,Y=w.z+w.vz*R;w.vy-=15*R;const k=w.y+w.vy*R;w.spin+=R*14;const Z=tn(U,Y)+.05,it=T?.blocked(w.x,w.z,U,Y,.1,.04);if(k<=Z||it){g.splice(E,1),w.kind==="bottle"?l.setVisibleAt(w.id,!1):v(w.id,w.x,tn(w.x,w.z)+.05,w.z,Math.PI/2,w.spin,0),w.land(w.x,Math.max(Z,k),w.z);continue}w.x=U,w.y=k,w.z=Y,v(w.id,w.x,w.y,w.z,w.spin,w.spin*.4,0)}}function L(R){R.collected=!0,l.setVisibleAt(R.slot,!1)}function C(){g.length=0;for(const R of Object.values(y))l.setVisibleAt(R,!1);for(const R of p)R.collected=!1,l.setVisibleAt(R.slot,!0)}return{take:L,launch:S,update:_,reset:C,douse:()=>l.setVisibleAt(y.flare,!1)}}function L_(i,t,e,n,o){const s=je(4107);i.at(t,0,e);const r=(P,X,dt,x)=>n.push({type:"box",minX:t+P,maxX:t+X,minZ:e+dt,maxZ:e+x}),a=[10256227,9072728,10717808,8218194],l=P=>P[Math.floor(s()*P.length)],c=(P,X,dt,x,z,W)=>{const et=[],lt=()=>(s()-.5)*.022;for(let Mt=0;Mt<=5;Mt++){const gt=Mt/5;et.push([P+(x-P)*gt+lt(),X+lt(),dt+(z-dt)*gt+lt(),W*(1.04-gt*.08)])}i.add("wood",ft(we(et,{sides:10,uRep:1,vLen:1.7,cap:!0}),l(a)))},h=(P,X,dt,x,z,W,nt=0,et=0,lt=0,Mt=16777215,gt="x",rt=.012)=>i.add("planks",ft(Co(ve(P,X,dt,rt,3,Math.floor(s()*1e5)),.72,gt!=="x"),Mt),x,z,W,nt,et,lt),u=.158,f=.292,d=11;for(let P=0;P<d;P++){const X=.17+P*f,dt=.34+s()*.1,x=X+f*.5;if(X>1.3&&X<2.25?(c(-3.5-dt,X,-3,-.72,-3,u),c(.72,X,-3,3.5+dt,-3,u)):c(-3.5-dt,X,-3,3.5+dt,-3,u),X<2.36?(c(-3.5-dt,X,3,-1.22,3,u),c(1.22,X,3,3.5+dt,3,u)):c(-3.5-dt,X,3,3.5+dt,3,u),P!==d-1)for(const z of[-1,1])x>1.35&&x<2.2?(c(z*3.5,x,-3-dt,z*3.5,z<0?-1.95:-.95,u),c(z*3.5,x,z<0?-.55:.35,z*3.5,3+dt,u)):c(z*3.5,x,-3-dt,z*3.5,3+dt,u)}r(-3.68,3.68,-3.2,-2.82),r(-3.68,-3.32,-3.2,3.2),r(3.32,3.68,-3.2,3.2),r(-3.68,-1.22,2.82,3.2),r(1.22,3.68,2.82,3.2);const m=(P,X,dt,x,z,W)=>{const nt=Math.cos(W),et=Math.sin(W),lt=(Mt,gt,rt,pt,H=0,Pt=.34,bt=7165508)=>h(Mt,gt,Pt,P+rt*nt,X+pt,dt-rt*et,0,W,H,bt);lt(x+.22,.09,0,z/2+.03),lt(x+.3,.08,0,-z/2-.03,0,.42),lt(.09,z+.1,-x/2-.04,0),lt(.09,z+.1,x/2+.04,0),lt(.035,z,0,0,0,.05),lt(x,.035,0,.02,0,.05)};m(0,1.78,-3,1.36,.92,0),m(-3.5,1.78,-1.25,1.36,.86,Math.PI/2),m(3.5,1.78,-.3,1.26,.86,Math.PI/2);for(const[P,X]of[[-1,-1.25],[1,-.3]])h(.05,.17,1.75,P*3.7,1.62,X,.16,0,0,12101780,"z"),h(.05,.15,1.7,P*3.72,1.96,X,-.11,0,0,10522752,"z");for(let P=0;P<17;P++){const X=-3.28+P*.41;h(.4,.09,6,X,.018+s()*.006,0,0,0,(s()-.5)*.008,l([10323048,9270877,11572856]),"z",.008)}for(let P=0;P<9;P++)h(7.3+s()*.12,.09,.255,(s()-.5)*.08,.015+s()*.008,3.24+P*.262,0,(s()-.5)*.008,0,l([10524038,9142901,11774104]),"x",.012);h(2.8,.12,.42,0,-.06,5.74,0,.02,0,10129280);const v=new bn(2.7,1.8,22,14),p=v.attributes.position;for(let P=0;P<p.count;P++)p.setZ(P,.075+Math.abs(Math.sin(p.getX(P)*3+p.getY(P)*4))*.012);v.rotateX(-Math.PI/2),v.computeVertexNormals();const g=new Float32Array(p.count*3);for(let P=0;P<p.count;P++){const X=Math.abs(p.getX(P))/1.35,dt=Math.abs(p.getZ(P))/.9,x=Math.max(X,dt),z=x>.84?[.3,.22,.13]:x>.72?[.05,.035,.03]:[.24,.035,.028];g.set(z,P*3)}v.setAttribute("color",new ie(g,3)),i.add("cloth",v,.1,0,.62,0,.06,0);const y=.62,S=5.42,_=5.05;for(const P of[-1,1]){const X=new bn(9.6,_,24,12),dt=X.attributes.position,x=X.attributes.uv;for(let Mt=0;Mt<dt.count;Mt++){const gt=dt.getX(Mt)/9.6,rt=.5-dt.getY(Mt)/_;dt.setZ(Mt,-Math.sin((gt+.5)*Math.PI)*.09*(.4+rt)+Math.sin(gt*23+rt*9)*.014+rt*12%1*0),x.setXY(Mt,gt*4.2,(1-rt)*2.3)}const z=X.clone(),W=z.index.array;for(let Mt=0;Mt<W.length;Mt+=3)[W[Mt],W[Mt+1]]=[W[Mt+1],W[Mt]];z.computeVertexNormals(),X.computeVertexNormals();const nt=(Mt,gt)=>(Mt.rotateZ(0),Mt.translate(0,-_/2,gt),Mt.rotateX(-(Math.PI/2-y)),Mt.rotateY(P*Math.PI/2),Mt);i.add("shingles",ft(nt(X,.06),16777215),P*0,S,1.05),i.add("planks",ft(nt(z,-.04),9075304),0,S,1.05);const et=P*Math.cos(y)*_,lt=S-Math.sin(y)*_;h(.07,.17,9.6,et,lt,1.05,0,0,0,6969932,"z");for(const Mt of[-3.78,5.88])h(_,.2,.06,P*Math.cos(y)*_/2,S-Math.sin(y)*_/2-.02,Mt,0,0,-P*y,6969932);for(let Mt=0;Mt<8;Mt++){const gt=-3.3+Mt*1.24;I_(i,[0,S-.14,gt],[et*.99,lt-.1,gt],.055,l(a))}}c(0,S-.08,-3.9,0,6,.11);for(const P of[-1,1])c(P*3.5,3.4,-3.9,P*3.5,5.7,.13);for(const P of[-3.02,3.02])for(let X=0;X<25;X++){const dt=-3.66+X*.305,x=Math.max(.1,S-.1-Math.abs(dt)*Math.tan(y)-3.2);x<.16||h(.285,x,.05,dt,3.2+x/2,P,0,0,(s()-.5)*.012,l([10128508,8747112,11246988]),"z",.008)}for(const P of[-1.4,1.2])c(-3.5,3.08,P,3.5,P,.12);for(const P of[-3.2,3.2])i.add("wood",ft(we([[P,-.2,5.15,.14],[P+.03,1.2,5.15,.115],[P,2.85,5.15,.11]],{sides:9,vLen:1.7}),l(a))),i.add("wood",ft(Xe([P,2.25,5.15],[P-Math.sign(P)*.6,2.82,5.15],.06,.055,7),l(a))),n.push({type:"cylinder",x:t+P,z:e+5.15,r:.17}),c(P,.92,3.1,P,5.15,.055),c(P,.5,3.1,P,5.15,.045),c(P,.92,5.15,P-Math.sign(P)*1.55,5.15,.055),i.add("wood",ft(Xe([P-Math.sign(P)*1.55,0,5.15],[P-Math.sign(P)*1.55,1.02,5.15],.06,.055,7),l(a))),r(Math.min(P,P-Math.sign(P)*1.6)-.06,Math.max(P,P-Math.sign(P)*1.6)+.06,5.08,5.22),r(P-.08,P+.08,3.1,5.2);c(-3.7,2.94,5.15,3.7,5.15,.12);for(const P of[-1.24,1.24])h(.13,2.42,.4,P,1.21,3,0,0,0,7165508,"z");h(2.66,.15,.42,0,2.46,3,0,0,.012,7165508);const L=-1.18,C=3.18,R=(P,X,dt,x=0)=>ce(ce(P,X,dt,x),L,0,C,0,-1.98,.02);for(let P=0;P<5;P++)i.add("planks",ft(Co(R(ve(.215,2.22,.05,.012,2,P+60),.12+P*.222,1.16+(P===3?-.03:0)),.72,!0),l([9402982,8219482])));for(const P of[.42,1.85])i.add("iron",ft(R(new Ye(1,.07,.066),.55,P),9274752));i.add("iron",ft(R(new mn(.06,.011,6,14),.98,1.12,.05),11182746));const T=1.25,E=(P,X,dt,x,z,W,nt=0)=>i.add("masonry",ft(ve(P,X,dt,.06,5,Math.floor(s()*1e5)),16777215),x,z,W,0,nt,0);E(.98,6.1,1.5,-4.08,3,T),E(1.14,.24,1.66,-4.08,6.1,T),E(.44,1.3,.34,-3.14,.65,T-.7),E(.44,1.3,.34,-3.14,.65,T+.7),E(.52,.3,1.82,-3.12,1.4,T),E(.4,1.5,1.1,-3.18,2.3,T),E(.95,.1,1.6,-3,.08,T),i.add("iron",ft(new Ye(.03,1.2,1.1),1184016),-3.33,.7,T),h(.44,.09,1.95,-3.06,1.6,T,0,0,0,8020816,"z");for(let P=0;P<4;P++)i.add("wood",ft(Xe([-3.12+P*.03,.18+P%2*.07,T-.32+P*.05],[-2.98,.2+P%2*.08,T+.3-P*.05],.05,.045,7),2760988));for(let P=0;P<26;P++){const X=new va(.018+s()*.03,0),dt=s();i.add("glow",ft(X,Jn(2.6*dt+.1,.5*dt+.02,.05*dt)),-3.08+(s()-.5)*.26,.15+s()*.07,T+(s()-.5)*.7)}r(-3.42,-2.72,T-.95,T+.95),r(-4.7,-3.5,T-.85,T+.85);for(const[P,X]of[[-.65,.12],[-.52,.07],[.5,.16],[.63,.09]])ls(i,-3,1.645,T+P,X);i.add("bone",us(),-3.02,1.7,T-.02,-.1,Math.PI/2+.3,0,1.15);const w=-1.45;for(let P=0;P<4;P++)h(2.92,.055,.262,(s()-.5)*.04,.845,w-.4+P*.268,0,0,0,l([9269847,8086347,10190948]),"x",.01);for(const P of[-1.26,1.26]){for(const X of[-.42,.42])h(.1,.82,.1,P,.42,w+X,0,0,0,7033922,"z");h(.05,.1,.84,P,.72,w,0,0,0,7033922,"z")}r(-1.46,1.46,w-.56,w+.56),i.add("iron",ft(new fe(.075,.095,.07,14),11569754),1.18,.905,w-.25),i.add("iron",ft(new fe(.028,.055,.05,12),11569754),1.18,.965,w-.25);const U=new hi(.02,8,8);U.scale(1,2.2,1),i.add("glow",ft(U,Jn(11,4.6,1.2)),1.18,1.03,w-.25),ls(i,-1.28,.872,w-.32,.17,.028),ls(i,-1.18,.872,w-.38,.08,.026),ls(i,-1.33,.872,w-.2,.05,.03),[[5906200,.2],[2241594,.18],[4930076,.21]].forEach(([P,X],dt)=>i.add("cloth",ft(ve(X,.035,.14,.004,1,dt+9),P),-.42+dt*.01,.89+dt*.037,w-.36,0,.3-dt*.28,0)),h(.98,.1,1.96,-2.72,.34,-1.88,0,0,0,7297350,"z"),h(.98,.72,.07,-2.72,.52,-2.82,0,0,0,7297350);for(const P of[-3.15,-2.29])for(const X of[-2.8,-.96])h(.08,.5,.08,P,.27,X,0,0,0,6244921,"z");const k=new bn(.98,1.86,18,30),Z=k.attributes.position;for(let P=0;P<Z.count;P++){const X=Z.getX(P),dt=Z.getY(P),x=Math.exp(-((X*2.4)**2)-((dt+.1)*1.3)**2)*.17;Z.setZ(P,.12+x+Math.sin(X*9+dt*5)*.013+Math.sin(dt*13-X*4)*.011-(Math.abs(X)>.46?.17:0))}k.rotateX(-Math.PI/2),k.computeVertexNormals(),i.add("cloth",ft(k,6051144),-2.72,.36,-1.88);const it=new hi(.2,14,10);it.scale(1.5,.42,.85),i.add("cloth",ft(it,9142898),-2.74,.52,-2.56,.12,.08,0),r(-3.32,-2.18,-2.9,-.88);const F=2.65,mt=.6;for(let P=0;P<3;P++)h(.355,.055,1.8,F-.355+P*.36,.815,mt,0,0,0,l([9269847,10190948]),"z",.01);for(const P of[-.44,.44])for(const X of[-.8,.8])h(.09,.8,.09,F+P,.4,mt+X,0,0,0,7033922,"z");h(.86,.04,1.6,F,.26,mt,0,0,0,8086347,"z"),r(F-.56,F+.56,mt-.92,mt+.92),D_(i,F+.08,.28,mt-.42,.42,.2,s);for(let P=0;P<5;P++)Iu(i,F-.1+s()*.4,.28,mt+.15+P*.13,.17+s()*.12,s);h(.05,.1,1.5,3.3,2.38,1.9,0,0,0,7033922,"z");for(let P=0;P<4;P++){const X=1.35+P*.36;i.add("iron",ft(new mn(.02,.005,5,8,4.2),11577503),3.25,2.32,X),P%2?ia(i,3.22,2.28,1.45+P*.1,X,.8):(i.add("wood",ft(Xe([3.24,2.28,X],[3.24,1.72,X],.014,.016,6),8019784)),i.add("iron",ft(new Ye(.02,.16,.1),12235434),3.24,1.68,X+.03,.1,0,0))}for(const[P,X]of[[2.35,1.55],[2.35,2.05]]){h(1.5,.045,.26,P,X,-2.7,0,0,0,8086347);for(let dt=0;dt<7;dt++)Iu(i,P-.62+dt*.2+s()*.05,X+.02,-2.7+(s()-.5)*.06,.12+s()*.16,s)}i.add("planks",ft(Co(new fe(.19,.18,.05,14),1.4),9269847),1.95,.25,-.55,1.35,.4,0);for(let P=0;P<3;P++){const X=P/3*6.283;i.add("wood",ft(Xe([1.95+Math.cos(X)*.11,.25+Math.sin(X)*.11,-.55],[2.02+Math.cos(X)*.19,.27+Math.sin(X)*.17,-.12],.018,.014,6),8019784))}const q=1.95,ot=3.98;ia(i,q,2.86,2.52,ot,.9),i.add("iron",ft(new fe(.02,.12,.09,8),9274752),q,2.44,ot),i.add("iron",ft(new fe(.105,.115,.03,8),9274752),q,2.12,ot);for(let P=0;P<4;P++){const X=P/4*Math.PI*2+.4;i.add("iron",ft(new fe(.007,.007,.28,5),9274752),q+Math.cos(X)*.092,2.27,ot+Math.sin(X)*.092)}const Tt=new hi(.038,10,10);Tt.scale(1,1.9,1),i.add("glow",ft(Tt,Jn(16,6,1.3)),q,2.25,ot);for(let P=0;P<5;P++)for(let X=0;X<8-P;X++){const dt=-3+X*.185+P*.09;dt>-1.65||i.add("wood",ft(Xe([dt,.15+P*.155,3.28],[dt+(s()-.5)*.03,.15+P*.155,3.7+s()*.12],.078+s()*.012,.075,8),l(a)))}r(-3.2,-1.6,3.2,3.85),U_(i,2.85,.06,4.55),n.push({type:"cylinder",x:t+2.85,z:e+4.55,r:.36}),i.add("bone",us(),0,2.74,3.24,.25,0,0,1.7);for(const P of[-1,1]){const X=dt=>i.add("bone",ft(we(dt.map(([x,z,W,nt])=>[P*x,z,W,nt]),{sides:6}),13154458));X([[.07,2.98,3.2,.022],[.24,3.1,3.24,.02],[.42,3.32,3.3,.014],[.46,3.58,3.3,.005]]),X([[.24,3.1,3.24,.016],[.22,3.3,3.34,.004]]),X([[.36,3.24,3.28,.014],[.58,3.34,3.36,.004]])}for(const[P,X]of[[-.85,.5],[-.62,.36],[.78,.55]]){cs(i,[P,2.86,5.15],[P,2.86-X,5.15],.006);for(let dt=0;dt<3;dt++)i.add("bone",ft(Xe([P-.05,2.86-X-dt*.05,5.15],[P+.05,2.88-X-dt*.05,5.16],.008,.006,5),14208176))}i.add("wood",ft(we([[3.9,-.15,7,.42],[3.9,.12,7,.33],[3.9,.46,7,.31]],{sides:13,uRep:2,vLen:1.7,flare:.3,cap:!0}),9072728)),i.add("wood",ft(Xe([3.98,.48,7.02],[4.42,1.08,7.18],.017,.021,6),10123866)),i.add("iron",ft(ve(.05,.19,.11,.01,1,3),12630192),3.95,.5,7,0,.3,.6),n.push({type:"cylinder",x:t+3.9,z:e+7,r:.45});for(let P=0;P<9;P++)for(const X of[-1,1]){const dt=X*(3.4+Math.sin(P*.9+X)*.35),x=9+P*1.75,z=.95+s()*.3,W=(s()-.5)*.45;if(!(s()<.18)&&(i.add("wood",ft(we([[dt,-.2,x,.062],[dt+W*.4,z*.5,x,.055],[dt+W,z,x+(s()-.5)*.15,.045]],{sides:7,vLen:1.7,cap:!0}),l(a))),P<8&&s()<.7)){const nt=s()<.3?-.55:0;i.add("wood",ft(Xe([dt,.72,x],[X*(3.4+Math.sin((P+1)*.9+X)*.35),.74+nt,x+1.8],.036,.03,6),l(a)))}}return o.add(z_(t,e)),{tableZ:w,benchX:F,benchZ:mt,lantern:new G(t+q,2.2,e+ot+.12),lamp:new G(t+.75,1.72,e+w+.35),hearth:new G(t-2.65,.55,e+T)}}function I_(i,t,e,n,o){i.add("wood",ft(Xe(t,e,n,n*.92,6),o))}function Iu(i,t,e,n,o,s){const r=.028+s()*.022,a=[new Vt(0,0),new Vt(r,0),new Vt(r,o*.6),new Vt(r*.35,o*.78),new Vt(r*.35,o),new Vt(0,o)],l=[3951158,4863008,3029570,5722175][Math.floor(s()*4)];i.add("iron",ft(new Bi(a,9),l),t,e,n)}function D_(i,t,e,n,o,s,r){const a=(l,c,h,u,f,d,m)=>i.add("planks",ft(Co(ve(l,c,h,.008,2,Math.floor(r()*1e5)),.9,m),10521200),t+u,e+f,n+d);for(const l of[-1,1])a(o,s*.46,.02,0,s*.25,l*o/2,!1),a(o,s*.46,.02,0,s*.77,l*o/2,!1),a(.02,s*.46,o,l*o/2,s*.25,0,!0),a(.02,s*.46,o,l*o/2,s*.77,0,!0)}function U_(i,t,e,n,o,s=.86){const r=[];for(let c=0;c<=8;c++)r.push(new Vt(.27+Math.sin(c/8*Math.PI)*.065,c/8*s));const a=new Bi(r,16),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getY(c)*.8,l.getX(c)*1.6);i.add("planks",ft(a,10126440),t,e,n),i.add("planks",ft(Co(new fe(.265,.265,.02,16),1),6969414),t,e+s-.04,n);for(const c of[.12,.34,.68,.9]){const h=.275+Math.sin(c*Math.PI)*.065;i.add("iron",ft(new fe(h,h,.045,16,1,!0),9274752),t,e+s*c,n)}}function z_(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024/2;const o=n.getContext("2d"),s=je(66),r=(m,v=5,p="rgba(14,11,9,0.85)")=>{for(let g=0;g<4;g++)o.strokeStyle=p,o.globalAlpha=.35+s()*.3,o.lineWidth=v*(.4+s()*.7),o.beginPath(),m.forEach(([y,S],_)=>o[_?"lineTo":"moveTo"](y+(s()-.5)*4,S+(s()-.5)*4)),o.stroke();o.globalAlpha=1};for(let m=0;m<4;m++)for(let v=0;v<5;v++){const p=30+v*74,g=40+m*74;for(let y=0;y<4;y++)r([[p+y*12,g],[p+y*12+3,g+46]],4);r([[p-7,g+38],[p+46,g+8]],4)}const a=560;r([[a,130],[a,330]],20),r([[a,330],[a-20,480]],9),r([[a,330],[a+20,480]],9),r([[a-6,165],[a-52,270],[a-46,400]],7),r([[a+6,165],[a+52,270],[a+46,400]],7),o.fillStyle="rgba(190,180,160,0.5)",o.beginPath(),o.ellipse(a,100,20,29,0,0,7),o.fill();for(const m of[430,470,655,700])r([[m,60+s()*40],[m+4,490]],11);const l=[];for(let m=0;m<150;m++)l.push([870+Math.cos(m*.21)*m*.62,180+Math.sin(m*.21)*m*.62]);r(l,5,"rgba(72,10,8,0.9)"),o.fillStyle="rgba(60,8,6,0.85)",o.font="italic 700 50px Georgia, serif",o.save(),o.translate(760,372),o.rotate(-.05),o.fillText("ELE OUVE",0,0),o.fillText("OS PASSOS",-14,62),o.restore();const c=new Ol(n);c.colorSpace=nn,c.anisotropy=4;const h=new ui({map:c,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),u=new bn(2,1);ce(u,i+2.35,1.72,t+2.815,0,Math.PI,0);const f=new bn(2,1);ce(f,i-2.35,1.72,t+2.815,0,Math.PI,0);const d=new Ie(Un([u,f]),h);return d.receiveShadow=!0,d}const Qi=[16777215,14276303,12895940,15262422];function Du(i,t,e,n,o){const s=Math.max(3,Math.round(i/.45)),r=Math.max(3,Math.round(t/.45)),a=new Ye(i,t,e,s,r,2);a.translate(0,t/2,0);const l=a.attributes.position,h=je(o)()*40;for(let u=0;u<l.count;u++){const f=l.getX(u),d=l.getY(u),m=d/t,v=n*(.5+.5*Math.sin(f*1.9+h)*Math.sin(f*.73+h*2)+.18*Math.sin(f*7+h));l.setY(u,d-v*t*m*m)}return a.computeVertexNormals(),Do(a,(u,f,d)=>(Math.sin(u*4.1+h)*Math.sin(f*3.7+h)+Math.sin(d*9+u*6))*.022)}function Br(i,t,e,n,o=0){const s=new Ye(i,t,e,6,14,5);s.translate(0,t/2,0);const r=s.attributes.position,l=je(n)()*60;for(let c=0;c<r.count;c++){const h=r.getY(c)/t,u=1-h*.34-Math.pow(h,7)*.4;r.setX(c,r.getX(c)*u+o*h*h),r.setZ(c,r.getZ(c)*u)}return s.computeVertexNormals(),Do(s,(c,h,u)=>(Math.sin(c*2.3+h*1.1+l)*.05+Math.sin(h*3.4+u*2.6+l)*.045+Math.sin(c*8+u*7+h*5)*.012)*Math.min(1,i))}function _o(i,t){const e=new va(i,1);return Do(e,(n,o,s)=>Math.sin(n*9/i*.3+t)*Math.sin(o*8/i*.3+t*2)*Math.sin(s*7/i*.3+1)*i*.32)}function Uu(i,t,e,n,o,s,r,a=0){const l=je(s),c=Math.cos(a),h=Math.sin(a),u=Array.from({length:5},()=>[Math.round(l()*2-1)*.5,Math.round(l()*4-2)*.35]);for(let f=0;f<4;f++){const[d,m]=[u[f],u[f+1]],v=Math.hypot(m[0]-d[0],m[1]-d[1]);if(v<.05)continue;const p=new Ye((v+.05)*o,.055*o,.03);i.add("glow",ft(p,r),t+(d[0]+m[0])/2*o*c,e+(d[1]+m[1])/2*o,n-(d[0]+m[0])/2*o*h,0,a,Math.atan2(m[1]-d[1],m[0]-d[0]))}}let d0=null;function zu(){return d0||(d0=Zl([on.ellipsoid([0,0,0],[.16,.13,.15],0,.05),on.cone([0,.06,-.05],[0,.42,-.18],.06,.02,0,.07),on.cone([-.08,.02,0],[-.3,.08,-.06],.05,.02,0,.06),on.cone([.08,.02,0],[.3,.08,-.06],.05,.02,0,.06)],[-.36,-.18,-.26],[.36,.48,.2],.045)),d0.clone()}function vl(i,t,e,n,o,s){const r=(a,l,c=.012)=>i.add("wood",ft(Xe([t+a[0]*o,e+a[1]*o,n],[t+l[0]*o,e+l[1]*o,n+(s()-.5)*.03],c,c*.7,5),10126186));r([0,.5],[0,-.05]),r([-.32,.27],[.32,.3]),r([0,-.02],[-.22,-.5]),r([0,-.02],[.22,-.5]),r([-.24,.5],[0,.12]),r([.24,.5],[0,.12]);for(let a=0;a<3;a++){const l=new mn(.034*o*2,.007,5,8);i.add("cloth",ft(l,9403484),t,e+(.26+a*.02)*o,n,.4*a,0,0)}}function N_(i,t){const e=Et.LANDMARKS,n=[],o=(f,d,m)=>{const[v,p]=i.world(f,d);t.push({type:"cylinder",x:v,z:p,r:m})};let s,r,a;const l=(f,d=0)=>{s=e[f],r=je(900+f*77),a=tn(s.x,s.z),i.at(s.x,a,s.z,d)},c=(f,d)=>{const[m,v]=i.world(f,d);return tn(m,v)-a},h=(f,d,m,v,p)=>{const[g,y]=i.world(f,m);n.push({x:g,y:a+d,z:y,color:new Kt(v),power:p})},u=(f,d,m,v,p="rock")=>{for(let g=0;g<f;g++){const y=r()*6.283,S=d+r()*(m-d),_=v*(.35+r()*r()*1.3);i.add(p,ft(_o(_,g+1),Qi[g%4]),Math.cos(y)*S,c(Math.cos(y)*S,Math.sin(y)*S)+_*.25,Math.sin(y)*S,r(),r()*6,0)}};for(let f=0;f<e.length;f++){l(f,f*.63),i.add("masonry",ft(ve(1.35,.26,1.35,.07,5,f+1),14276303),0,.06,0),i.add("masonry",ft(ve(1.02,.24,1.02,.06,5,f+21),15262422),0,.28,0,0,.12,0),i.add("rock",ft(Br(.62,.86,.62,f+40),16777215),0,.34,0),i.add("masonry",ft(ve(.84,.14,.84,.05,5,f+61),15262422),0,1.13,0,0,.3,0);for(let d=0;d<4;d++)Uu(i,Math.sin(d*Math.PI/2)*.29,.74,Math.cos(d*Math.PI/2)*.29,.2,f*7+d,Jn(.45,.85,1.35),d*Math.PI/2);t.push({type:"cylinder",x:s.x,z:s.z,r:.78})}l(0,.5),i.add("masonry",ft(Du(4.6,3.3,.55,.34,3),16777215),0,-.2,-4.4),o(-1.6,-4.4,.7),o(0,-4.4,.7),o(1.6,-4.4,.7);for(const[f,d,m]of[[-3.7,-3.4,4.2],[3.7,-3.4,3.5],[-3.9,1.9,2.3],[3.8,2.2,3.9]])i.add("wood",ft(we([[f,-.3,d,.2],[f+.06,m*.5,d,.17],[f+.14,m,d+.05,.07]],{sides:9,vLen:1.7,cap:!0}),2630175)),o(f,d,.24);i.add("wood",ft(Xe([-3.6,4.05,-3.4],[3.8,3.4,-3.4],.14,.12),2301467)),i.add("wood",ft(Xe([-3.6,4,-3.4],[-3.5,.2,3.6],.13,.1),2630175)),i.add("wood",ft(Xe([3.8,3.5,-3.4],[3.9,3.75,2.2],.12,.11),2301467));for(let f=0;f<22;f++){const d=(r()-.5)*3.8;ls(i,d,f%3?c(d,-3.75):0+.02,-3.95+r()*.5,.05+r()*.2,.022+r()*.012)}for(let f=0;f<5;f++)i.add("bone",us(),-1.4+f*.7,.08,-3.72+r()*.2,0,(r()-.5)*.8,0,1.15);for(const f of[-1.9,1.9])ia(i,f,3.7,2,-3.4,1.2),i.add("iron",ft(new fe(.2,.1,.14,12),9274752),f,1.93,-3.4),i.add("glow",ft(_o(.09,2),Jn(5,1.5,.25)),f,2,-3.4);h(0,1.1,-3.1,16747066,13),l(1,-.8);{const f=[[0,-.6,-4.6,1.15],[.1,.8,-4.5,.8],[-.15,2.6,-4.3,.66],[.25,4.6,-4,.56],[0,6.6,-3.9,.44],[.5,8.6,-4.1,.3],[.3,10.8,-4.6,.1]];i.add("wood",ft(we(f,{sides:16,uRep:4,vLen:2.2,flare:.9,seed:2}),8221288)),o(0,-4.6,1.05);const d=p=>i.add("wood",ft(we(p,{sides:8,uRep:2,vLen:2}),8221288)),m=[],v=[[-4.6,5.3,-1.6,4.4],[-2.6,5.9,1.9,5.2],[2.9,5.5,1.6,4.8],[5,5.8,-2,5],[-4,7.4,-5.8,6.6],[4.2,7.7,-6.4,7]];for(const[p,g,y,S]of v){d([[.05,S,-4.1,.36],[p*.35,S+.9,-4.1+(y+4.1)*.35,.24],[p*.7,g+.35,-4.1+(y+4.1)*.72,.15],[p,g,y,.05]]);for(let _=0;_<6;_++){const L=.4+r()*.6,C=[p*L,S+(g-S)*L+.3,-4.1+(y+4.1)*L];d([[...C,.06],[C[0]+(r()-.5)*1.3,C[1]+r()*.8,C[2]+(r()-.5)*1.3,.035],[C[0]+(r()-.5)*2.6,C[1]+.3+r()*1.2,C[2]+(r()-.5)*2.6,.006]])}m.push([p*.82,g+.2,-4.1+(y+4.1)*.84],[p*.55,g+.4,-4.1+(y+4.1)*.55])}m.slice(0,9).forEach(([p,g,y],S)=>{const _=1.5+r()*1.5;cs(i,[p,g,y],[p,g-_,y],.016);const L=new mn(.15,.017,6,16);if(L.scale(.8,1.3,1),S%3)i.add("cloth",ft(L,9403484),p,g-_-.18,y,0,r()*3,0);else{const C=new fe(.15,.1,1.35,12,12),R=r()*9;Do(C,(T,E,w)=>.07*Math.exp(-(((E-.32)*3.2)**2))+Math.sin(E*21+T*9+R)*.012+Math.sin(w*30)*.008),i.add("cloth",ft(C,10260344),p,g-_-.66,y)}});for(let p=0;p<9;p++){const g=p/9*6.283;d([[Math.cos(g)*.7,.35,-4.6+Math.sin(g)*.7,.28],[Math.cos(g)*1.7,.1,-4.6+Math.sin(g)*1.6,.15],[Math.cos(g+.3)*2.9,-.15,-4.6+Math.sin(g+.3)*2.7,.04]])}}h(.6,2.6,-1.4,8825048,5),l(2,.9);{for(let m=0;m<4;m++)for(let v=0;v<13;v++){const p=(v+m%2*.5)/13*6.283;i.add("masonry",ft(ve(.68,.3,.4,.07,3,m*20+v),Qi[(v+m)%4]),0+Math.cos(p)*1.32,.05+m*.29,-4.1+Math.sin(p)*1.32,0,-p+Math.PI/2,0)}i.add("iron",ft(new fe(1.15,1.15,.05,24),329223),0,.35,-4.1),o(0,-4.1,1.55);for(const m of[-1.55,1.55])i.add("wood",ft(we([[0+m,-.2,-4.1,.12],[0+m,1.5,-4.1,.1],[0+m*.98,3,-4.1,.09]],{sides:8,vLen:1.7}),9072728));i.add("wood",ft(Xe([0-1.7,2.25,-4.1],[0+1.7,2.25,-4.1],.085,.085,10),9072728)),i.add("wood",ft(Xe([0-1.8,3.35,-4.1],[0+1.8,3.35,-4.1],.06,.06,7),9072728));for(const m of[-1,1])for(let v=0;v<9;v++)r()<.2||i.add("planks",ft(Co(ve(.36,.04,1.35,.012,2,v),.8,!0),9075820),0-1.55+v*.39,3.02+(r()-.5)*.04,-4.1+m*.6,m*.58,0,(r()-.5)*.06);cs(i,[0,2.2,-4.1],[0,1.3,-4.1],.02),i.add("planks",ft(Co(new fe(.16,.13,.28,12,1,!0),1.2,!0),9072728),0,1.18,-4.1);for(const m of[1.08,1.28])i.add("iron",ft(new mn(.155,.012,5,16),9274752),0,m,-4.1,Math.PI/2);for(let m=0;m<5;m++)i.add("rock",ft(ve(.9+r()*.3,.12,.6,.08,3,m+90),Qi[m%4]),(r()-.5)*.3,.02,-2.6+m*-.02+m*0-m*.05+m*.35,0,r()*.4,0)}u(12,3.6,5.6,.28),h(0,1.9,-3.2,6266778,5),l(3,.35);{for(const g of[-1,1]){for(let _=0;_<4;_++){const L=-3+_*2;i.add("masonry",ft(ve(.55,4.6,.95,.08,4,_+5),Qi[_%4]),g*5.2/2,6.6+4.6/2,L-.55),i.add("masonry",ft(ve(.45,1.2,1.15,.08,4,_+15),Qi[_%4]),g*5.2/2,6.6+.55,L+.45),i.add("masonry",ft(ve(.45,1.5,1.15,.08,4,_+25),Qi[_%4]),g*5.2/2,6.6+4.6-.7,L+.45),i.add("glow",ft(new Ye(.06,1.75,.55),Jn(.95,.2,.07)),g*5.2/2,6.6+2.1,L+.45);for(const C of[-.6,0,.6])i.add("iron",ft(new Ye(.12,.04,.6),3353898),g*5.2/2,6.6+2.1+C,L+.45);i.add("iron",ft(new Ye(.12,1.8,.04),3353898),g*5.2/2,6.6+2.1,L+.45)}const y=new Ye(3.75,.2,8+.7,10,1,18),S=y.attributes.uv;for(let _=0;_<S.count;_++)S.setXY(_,S.getX(_)*3,S.getY(_)*2);i.add("shingles",ft(y,16777215),g*1.35,6.6-1.05,0,0,0,g*.82)}i.add("masonry",ft(ve(5.2,4.6,.5,.1,8,71),16777215),0,6.6+4.6/2,-8/2),i.add("masonry",ft(ve(1.6,4.6,.5,.1,5,72),16777215),-1.85,6.6+4.6/2,8/2),i.add("masonry",ft(ve(1.6,4.6,.5,.1,5,73),16777215),1.85,6.6+4.6/2,8/2),i.add("masonry",ft(ve(2.2,1.6,.5,.1,5,74),16777215),0,6.6+.7,8/2),i.add("rock",ft(ve(5.2+.8,.7,8+.8,.35,9,75),16777215),0,6.6+4.6+.25,0);for(let g=0;g<26;g++)i.add("rock",ft(_o(.35+r()*.75,g),16777215),(r()-.5)*5.2,6.6+4.6+.55+r()*.6,(r()-.5)*8);i.add("masonry",ft(ve(1.7,2.2,1.7,.08,5,76),16777215),0,6.6-2.1,0);const p=new er(1.15,2.9,8,6);i.add("shingles",ft(p,13684944),0,6.6-4.6+0,0,Math.PI,0,0,.92);for(let g=0;g<16;g++){const y=(r()-.5)*5.7,S=(r()-.5)*(8+.5);if(Math.abs(y)<5.2/2-.4&&Math.abs(S)<8/2-.4)continue;const _=1+r()*2.6;i.add("wood",ft(we([[y,6.6+4.6+.2,S,.07],[y*1.08+(r()-.5)*.5,6.6+4.6-_*.5,S*1.06,.04],[y*1.12+(r()-.5)*.9,6.6+4.6-_,S*1.08,.006]],{sides:5}),6969932))}for(let g=0;g<4;g++){const y=.78+g/4*6.283;ia(i,Math.cos(y)*3.1,6.6-.4,.1,Math.sin(y)*4.2,1.7),i.add("rock",ft(_o(.55,g+4),16777215),Math.cos(y)*3.1,.15,Math.sin(y)*4.2),o(Math.cos(y)*3.1,Math.sin(y)*4.2,.55)}}u(22,2.4,6.4,.42,"masonry"),h(0,5,0,16734762,13),l(4,.2),i.add("rock",ft(Br(3,10.5,1.25,8,.7),8028040),0,-.6,-4.6,.07,0,-.04),o(-.8,-4.6,.95),o(.8,-4.6,.95);for(let f=0;f<6;f++)for(let d=0;d<(f>3?1:2);d++)Uu(i,(f>3?.35:-.42+d*.86)+f*.05,1.7+f*1.12,-4.02+f*.155,.46,f*9+d+300,Jn(.35,.95,1.5));for(let f=0;f<9;f++){const d=f/9*Math.PI*1.35-.55,m=Math.cos(d)*5.5,v=Math.sin(d)*5;i.add("rock",ft(Br(.7+r()*.4,1.4+r()*1.6,.5,f+80,(r()-.5)*.4),10133670),m,c(m,v)-.3,v,0,r()*3,(r()-.5)*.2),o(m,v,.48)}h(0,3.2,-3.2,7649535,9),l(5,0);for(let f=0;f<7;f++){const d=f/7*6.283+.25,m=5+r()*.8,v=Math.cos(d)*m,p=Math.sin(d)*m,g=c(v,p),y=3+r()*1.1;for(let S=0;S<3;S++){const _=S/3*6.283+f;i.add("wood",ft(we([[v+Math.cos(_)*.85,g-.2,p+Math.sin(_)*.85,.065],[v+Math.cos(_)*.36,g+y*.55,p+Math.sin(_)*.36,.05],[v-Math.cos(_)*.25,g+y*1.12,p-Math.sin(_)*.25,.015]],{sides:6,vLen:1.7}),10126186))}if(o(v,p,.6),cs(i,[v,g+y*.98,p],[v,g+y*.64,p],.009),vl(i,v,g+y*.48,p,.85,r),f<6){const S=(f+1)/7*6.283+.25,_=[Math.cos(S)*5.3,c(Math.cos(S)*5.3,Math.sin(S)*5.3)+2.8,Math.sin(S)*5.3],L=[v,g+y*.9,p];cs(i,L,_,.01,.6);for(let C=1;C<5;C++){const R=C/5,T=L[0]+(_[0]-L[0])*R,E=L[1]+(_[1]-L[1])*R-Math.sin(R*Math.PI)*.6,w=L[2]+(_[2]-L[2])*R;C%2?i.add("bone",ft(Xe([T,E,w],[T+.03,E-.32,w],.012,.015,5),14208176)):vl(i,T,E-.3,w,.36,r)}}}for(let f=0;f<26;f++){const d=f/26*6.283;i.add("rock",ft(_o(.13+r()*.09,f),16777215),Math.cos(d)*1.9,c(Math.cos(d)*1.9,Math.sin(d)*1.9)+.04,Math.sin(d)*1.9)}h(0,2.2,-2,11060384,4),l(6,.6);{for(let m=0;m<22;m++){const v=m/22,p=v*6.283;if(v>.16&&v<.34)continue;const g=4.2+5.6*Math.pow(Math.abs(Math.sin(p*.5+2.35)),1.6)+Math.sin(m*2.7)*.8,y=Math.cos(p)*5.3,S=Math.sin(p)*5.3,_=Du(1.72,g,.95,.16,m+7),L=c(y,S);i.add("masonry",ft(_,Qi[m%4]),y,L-.4,S,0,-p+Math.PI/2,0),o(y,S,.85),m%5===2&&g>5&&i.add("glow",ft(new Ye(.16,1,1.02),Jn(.05,.08,.14)),y,L+3.2,S,0,-p+Math.PI/2,0),m>8&&m<19&&i.add("masonry",ft(ve(1.3,.24,1.15,.06,3,m),Qi[(m+1)%4]),Math.cos(p)*(5.3-1),.5+(m-8)*.58,Math.sin(p)*(5.3-1),0,-p+Math.PI/2,0)}for(const[m,v,p]of[[-2,-4.4,5.4],[1.2,-4.7,5.7]])i.add("wood",ft(Xe([m,p,v],[m+1.4,p-2.2,v+6.2],.15,.1),5917760))}u(34,1.9,7.6,.44,"masonry"),h(0,3.6,-2.6,9416928,6),l(7,-.5);for(let f=0;f<6;f++){const d=-5.2+f*1.75,m=1-Math.abs(f-2.5)*.1;for(const v of[-1,1]){const p=[];for(let g=0;g<=11;g++){const y=g/11,S=y*Math.PI*.6;p.push([v*Math.sin(S)*3.9*m+v*.12,5.7*m-(1-Math.cos(S))*4.45*m,d+y*.7,.2*(1-y*.72)+.02])}p.reverse(),i.add("bone",ft(we(p,{sides:9}),15129798)),o(v*3.75*m,d+.6,.3)}i.add("bone",zu(),0,5.75*m,d,0,0,0,1.7),i.add("bone",zu(),0,5.75*m-.05,d+.85,0,0,0,1.5)}for(let f=0;f<88;f++){const d=f<34?0:f<61?1:f<78?2:3,m=[34,27,17,10][d],p=((f-[0,34,61,78][d])/(m-1)-.5)*(6.6-d*1.4)+(r()-.5)*.08;i.add("bone",us(),p,.05+d*.24,-5-(r()-.5)*.18,(r()-.5)*.4,(r()-.5)*.8,(r()-.5)*.4,1.5)}for(let f=0;f<40;f++){const d=r()*6.283,m=1.6+r()*3.4,v=Math.cos(d)*m,p=Math.sin(d)*m,g=r()*6.283,y=.18+r()*.16;i.add("bone",ft(we([[v-Math.cos(g)*y,c(v,p)+.05,p-Math.sin(g)*y,.045],[v-Math.cos(g)*y*.7,c(v,p)+.05,p-Math.sin(g)*y*.7,.024],[v+Math.cos(g)*y*.7,c(v,p)+.05,p+Math.sin(g)*y*.7,.024],[v+Math.cos(g)*y,c(v,p)+.05,p+Math.sin(g)*y,.045]],{sides:6}),15129798))}for(let f=0;f<12;f++)ls(i,-2.8+f*.5,.02,-4.45+(r()-.5)*.25,.07+r()*.14,.026);h(0,1.4,-3.7,16756838,10),l(8,.78),i.add("rock",ft(ve(3.4,.42,1.8,.14,7,5),9076856),0,.12,-4.3),i.add("rock",ft(ve(2.5,.95,1.05,.12,6,6),8023656),0,.75,-4.35),i.add("rock",ft(ve(3,.22,1.35,.1,7,7),6044212),0,1.3,-4.35),o(-1,-4.3,.9),o(0,-4.3,.9),o(1,-4.3,.9),i.add("bone",us(),0,1.44,-4.2,0,0,0,1.5);for(const f of[-1,1])for(const[d,m]of[[f*2.9,-3.7],[f*4.3,1.3]]){const v=c(d,m);for(let p=0;p<3;p++){const g=p/3*6.283;i.add("iron",ft(Xe([d+Math.cos(g)*.38,v,m+Math.sin(g)*.38],[d-Math.cos(g)*.12,v+1.25,m-Math.sin(g)*.12],.024,.02,6),10129544))}i.add("iron",ft(new fe(.4,.18,.28,14,1,!0),10129544),d,v+1.32,m);for(let p=0;p<9;p++){const g=.18+r()*.42,y=new er(.05+r()*.055,g,6,3),S=r();i.add("glow",ft(y,Jn(3.8+S*5,.95+S*1.7,.12+S*.2)),d+(r()-.5)*.38,v+1.38+g*.5,m+(r()-.5)*.38,(r()-.5)*.3,0,(r()-.5)*.3)}o(d,m,.42)}for(let f=0;f<15;f++){const d=Math.PI*(1.08+f/14*.84),m=Math.cos(d)*(6.1+r()*.7),v=Math.sin(d)*(6.1+r()*.7),p=2.4+r()*3;i.add("iron",ft(we([[m,c(m,v)-.3,v,.075],[m*.98,c(m,v)+p*.6,v*.98,.05],[m*.93,c(m,v)+p,v*.93,.004]],{sides:6}),9274752)),f%3===1&&i.add("bone",us(),m*.945,c(m,v)+p*.86,v*.945,.2,Math.atan2(-m,-v),0,1.4),o(m,v,.2)}h(0,2.4,-2.6,16738852,22),l(9,.2);for(let f=0;f<30;f++){const d=f%2?1:-1,m=Math.floor(f/2)/14,v=-7+m*14,p=.42+Math.sin(m*Math.PI)*.75,g=-4.2+Math.sin(m*5)*.55+d*p,y=(1+r()*2.2)*(.5+Math.sin(m*Math.PI)*.9);i.add("rock",ft(Br(.9+r()*.6,y+.6,.7,f+130,0),5920344),v,c(v,g)-.6,g,d*(.3+r()*.25),r()*.5,(r()-.5)*.45),f%3===0&&o(v,g,.7)}for(let f=0;f<24;f++){const d=f/23,m=-6.4+d*12.8,v=_o(.38+Math.sin(d*Math.PI)*.35,f+2);v.scale(1.25,.18,.8);const p=.5+r();i.add("glow",ft(v,Jn(3.4*p,.5*p,.06)),m,c(m,-4.2)+.03,-4.2+Math.sin(d*5)*.55)}for(let f=0;f<8;f++)i.add("rock",ft(_o(.3+r()*.5,f+7),5920344),(r()-.5)*9,2.4+r()*3.2,-4.2+(r()-.5)*2.4,r(),r(),0);return h(0,1,-3.4,16726546,24),n}function F_(i,t,e){const{x:n,z:o}=Et.PORTAL_POS,s=je(777);i.at(n,0,o);for(const[y,S,_]of[[1.1,6,1],[2.35,13,1.05],[3.6,20,1.08],[4.85,27,1.08],[6.1,34,1.08],[7.25,41,1.05]])for(let L=0;L<S;L++){const C=(L+y*7%1)/S*Math.PI*2,R=Math.PI*2*y/S*.95;y>6.8&&s()<.16||i.add("masonry",ft(ve(R,.24,_,.045,3,L+Math.floor(y*31)),[16777215,13815752,12566975][L%3]),Math.cos(C)*y,-.035+s()*.015,Math.sin(C)*y,0,-C+Math.PI/2,0)}const r=6.55;for(let y=0;y<Et.TOTAL_SHARDS;y++){const S=(y+.5)/Et.TOTAL_SHARDS*Math.PI*2,_=Math.sin(S)*r,L=Math.cos(S)*r,C=3.3+s()*.8,R=new Ye(.85,C,.62,5,12,4);R.translate(0,C/2,0);const T=R.attributes.position;for(let E=0;E<T.count;E++){const w=T.getY(E)/C,U=1-w*.3-Math.pow(w,8)*.45;T.setX(E,T.getX(E)*U),T.setZ(E,T.getZ(E)*U)}R.computeVertexNormals(),Do(R,(E,w,U)=>Math.sin(E*5+w*3+y)*.025+Math.sin(w*6+U*7+y*2)*.022),i.add("rock",ft(R,11054256),_,-.15,L,(s()-.5)*.1,S,(s()-.5)*.12),e.push({type:"cylinder",x:n+_,z:o+L,r:.54})}const a=15;for(let y=0;y<=a;y++){const S=y/a,_=Math.PI*(1.16-S*1.32),L=3.02,C=1.05+s()*.45;i.add("rock",ft(ve(C,.92,1.35+s()*.35,.16,4,y+400),[9409692,8159625,10527914][y%3]),Math.cos(_)*L,3+Math.sin(_)*L,0,0,0,_,1),y%2===0&&i.add("rock",ft(ve(.55,.5,.8,.14,3,y+440),7370109),Math.cos(_)*(L+.72),3+Math.sin(_)*(L+.72),(s()-.5)*.5,s(),s(),_)}for(const y of[-1,1])i.add("rock",ft(ve(1.7,1.5,1.9,.22,5,y+460),9409692),y*2.75,.55,0),e.push({type:"box",minX:n+y*2.6-.66,maxX:n+y*2.6+.66,minZ:o-.85,maxZ:o+.85});const l=new Hl(.2,0);l.scale(.8,1.7,.6);const c=new To(l,new Po({color:16777215}),Et.TOTAL_SHARDS),h=new Ne;for(let y=0;y<Et.TOTAL_SHARDS;y++){const S=Math.PI*(1.06-(y+.5)/Et.TOTAL_SHARDS*1.12);h.position.set(n+Math.cos(S)*2.98,3+Math.sin(S)*2.98,o+.74),h.rotation.set(0,0,S-Math.PI/2),h.updateMatrix(),c.setMatrixAt(y,h.matrix)}const u=new Kt(.002,.002,.002),f=new Kt(.3,.35,.33);for(let y=0;y<Et.TOTAL_SHARDS;y++)c.setColorAt(y,u);c.frustumCulled=!1,t.add(c);const d={uOpen:{value:0},uTime:Be.uTime,uGate:{value:new Vt(n,o)}},m=new da(2.72,56);m.translate(0,3,0);const v=new xn({transparent:!0,side:$e,uniforms:d,vertexShader:`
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
      }`}),p=new Ie(m,v);p.position.set(n,0,o),p.renderOrder=2,t.add(p);const g=new Gh(12900045,0,30,1.6);return g.position.set(n,3.1,o+1.6),t.add(g),{mesh:p,light:g,uniforms:d,setLit(y,S){c.setColorAt(y,S?f:u),c.instanceColor.needsUpdate=!0}}}function O_(i){const{z:t}=Et.PORTAL_POS,e=[];for(let l=0;l<5;l++){const c=new fe(.62,.66,1.18,18,4),h=c.attributes.position;for(let u=0;u<h.count;u++){const f=Math.atan2(h.getZ(u),h.getX(u)),d=1-.07*Math.pow(Math.abs(Math.sin(f*6)),3);h.setX(u,h.getX(u)*d),h.setZ(u,h.getZ(u)*d)}c.computeVertexNormals(),Do(c,(u,f,d)=>Math.sin(u*6+l)*Math.sin(f*5+l*2)*.05*(Math.abs(f)>.5?2.4:1)),c.rotateY(l*.3),c.rotateZ((l%2?1:-1)*.04*l),c.translate(Math.sin(l*2)*.12,-2.6+l*1.27,0),e.push(ft(c,14736078))}const n=ve(1.9,.5,1.9,.12,5,3);n.translate(0,-3.5,0),e.push(ft(n,13683390));const o=30,s=new To(Un(e),Tn("masonry",{triplanar:.5,vertexColors:!0}),o);s.frustumCulled=!1,s.visible=!1,i.add(s);const r=Array.from({length:o},(l,c)=>{const h=c*2.39996,u=17+c%6*9;return{a:h,d:u,y:11+c%5*6,s:.35+c*7%10*.12,ph:c*1.17,tx:(c%5-2)*.35,tz:((c+2)%5-2)*.3}}),a=new Ne;return{update(l,c){if(s.visible=c>.01,!!s.visible){for(let h=0;h<o;h++){const u=r[h],f=u.a+l*.012;a.position.set(Math.cos(f)*u.d,ze.lerp(-14,u.y,c)+Math.sin(l*.45+u.ph)*.9,t+Math.sin(f)*u.d),a.rotation.set(u.tx+l*.03,l*.04+u.ph,u.tz),a.scale.setScalar(u.s),a.updateMatrix(),s.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function V_(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=je(313);t.fillStyle="#b9a47c",t.fillRect(0,0,256,320);for(let s=0;s<420;s++)t.fillStyle=e()>.5?"rgba(84,58,30,0.07)":"rgba(236,220,182,0.08)",t.beginPath(),t.ellipse(e()*256,e()*320,6+e()*34,4+e()*22,e()*3,0,7),t.fill();t.lineWidth=1.6;for(let s=40;s<285;s+=15){t.strokeStyle=`rgba(30,18,10,${.55+e()*.3})`,t.beginPath();let r=24;const a=150+e()*80;for(t.moveTo(r,s);r<a;)r+=3+e()*4,t.lineTo(r,s+(e()-.5)*8),e()<.16&&t.moveTo(r+=6,s);t.stroke()}const n=t.createRadialGradient(196,250,4,196,250,56);n.addColorStop(0,"rgba(78,10,8,0.75)"),n.addColorStop(.7,"rgba(78,14,8,0.5)"),n.addColorStop(1,"rgba(78,14,8,0)"),t.fillStyle=n,t.fillRect(130,180,126,140);const o=new Ol(i);return o.colorSpace=nn,o.anisotropy=4,o}function k_(i,t,e="high",n,o=1){const{x:s,z:r}=Et.SPAWN_POS,{x:a,z:l}=Et.CABIN_POS,{x:c,z:h}=Et.PORTAL_POS;k2(),V2(l2(n),o);const u=new Qn;u.name="ecos-world",i.add(u);const f={fog:[new Kt(.002,.0021,.0027),new Kt(.0085,.0034,.0022),new Kt(.015,.0034,.002),new Kt(.012,.0016,.0022)],moon:[new Kt(.62,.74,1),new Kt(1,.6,.4),new Kt(1,.32,.2)],sky:[new Kt(.03,.034,.046),new Kt(.11,.03,.022)],ground:[new Kt(.012,.01,.008),new Kt(.045,.011,.006)]},d=.03;i.fog=new zl(0,d),i.fog.color.copy(f.fog[0]);const m=new Kx(16777215,16777215,1);m.color.copy(f.sky[0]),m.groundColor.copy(f.ground[0]),i.add(m);const v=.05,p=new n2(16777215,v);p.color.copy(f.moon[0]),p.position.copy(Kr).multiplyScalar(110),i.add(p,p.target),u.add($2(i.fog));const g=Z2();u.add(g.mesh);const y=[],S=[],_=Et.WORLD_HALF-2;S.push({type:"box",minX:-145,maxX:145,minZ:-145,maxZ:-_},{type:"box",minX:-145,maxX:145,minZ:_,maxZ:145},{type:"box",minX:-145,maxX:-_,minZ:-145,maxZ:145},{type:"box",minX:_,maxX:145,minZ:-145,maxZ:145});const L=p_(),C=L_(L,a,l,S,u),R=N_(L,S),T=F_(L,u,S),E=(j,$,Q)=>{const yt=Et.LANDMARKS[j];return{x:yt.x+Math.cos($)*Q,z:yt.z+Math.sin($)*Q}},w=[0,2,4,6,8,9].map((j,$)=>E(j,.55+$*.9,2.95)),U=[1,3,5,7,8,9].map((j,$)=>E(j,-1.15+$*1.05,3.15)),Y=[...w,...U],k=(j,$)=>{for(let Q=0;Q<40;Q++){const yt=Y.length*2.4+Q*.37,Nt=j.x+Math.cos(yt)*($+Q%3*.35),Xt=j.z+Math.sin(yt)*($+Q%3*.35);if(!Y.some(qt=>Math.hypot(qt.x-Nt,qt.z-Xt)<1)&&!S.some(qt=>qt.type==="box"?Nt>qt.minX-.5&&Nt<qt.maxX+.5&&Xt>qt.minZ-.5&&Xt<qt.maxZ+.5:Math.hypot(qt.x-Nt,qt.z-Xt)<qt.r+.45))return Y.push({x:Nt,z:Xt}),{x:Nt,z:Xt}}return{x:j.x+$,z:j.z}},Z=Et.LANDMARKS.map((j,$)=>{const{x:Q,z:yt}=k(j,3.15),Nt=tn(Q,yt),Xt=Math.atan2(Q-j.x,yt-j.z);return L.at(Q,Nt,yt,Xt),L.add("masonry",ft(ve(.5,.82,.42,.06,4,$+700),14276303),0,.36,0),L.add("masonry",ft(ve(.66,.1,.56,.04,4,$+710),15262422),0,.8,0,.28,0,0),S.push({type:"cylinder",x:Q,z:yt,r:.42}),{x:Q,y:Nt,z:yt,yaw:Xt}});{const j=je(5150);L.at(0,0,0,0),ml(19).forEach(([$,Q],yt)=>{if(Math.hypot($,Q-14)<20||Et.LANDMARKS.some(qt=>Math.hypot($-qt.x,Q-qt.z)<9))return;const Nt=tn($,Q),Xt=yt%3===0?3:1;for(let qt=0;qt<Xt;qt++){const Bt=$*1.012+(j()-.5)*1.6,me=Q*1.012+(j()-.5)*1.6,le=1.75+j()*.9;cs(L,[Bt,Nt+8.5,me],[Bt,Nt+le,me],.006),(yt+qt)%4===3?(L.add("cloth",ft(ve(.075,.055,.21,.02,4,yt+qt),3812386),Bt,Nt+le-.1,me,1.1,j()*6,0),L.add("cloth",ft(ve(.07,.075,.085,.02,3,yt+qt+3),3286558),Bt,Nt+le-.02,me,1.1,j()*6,0)):vl(L,Bt,Nt+le-.24,me,.42+j()*.22,j)}})}const it=[[-2.5,24.5],[2.7,17.6],[-2.4,.5],[2.3,-9.5]];for(const[j,$]of ml(23))Et.LANDMARKS.some(Q=>Math.hypot(j-Q.x,$-Q.z)<11)||it.some(([Q,yt])=>Math.hypot(j-Q,$-yt)<13)||it.push([j,$]);const F=__(L,it,{x:2.35,z:28.2,yaw:Math.PI*.93}),{proxy:mt}=L.build(u);F.finish(u);const q=new Kt(1,.6,.29);F.add(C.lantern,q,7,13,.14,.6),F.add(C.lamp,q,8.5,9,.08,.35).indoor=!0,F.add(C.hearth,new Kt(1,.36,.11),4.5,7,.3,.35).indoor=!0;for(const j of R)F.add(j,j.color.clone(),j.power*.55,18,.1,.6);const ot=je(202612);function Tt(j,$,Q=0){if(Math.hypot(j-s,$-r)<3.2+Q||Math.abs(j)<2.7+Q&&$>3.5-Q&&$<39+Q||Math.abs(j-a)<7+Q&&$>l-6.5-Q&&$<l+8.5+Q||Math.abs(j)<3.6+Q&&$>h-1&&$<l-2||Math.hypot(j-c,$-h)<12.5+Q||to(j,$)<1.9+Q*.6)return!0;for(const yt of Et.LANDMARKS)if(Math.hypot(j-yt.x,$-yt.z)<9+Q)return!0;return!1}const P=Et.QUALITY_PRESETS.high.treeCount,X=3,dt=new Map,x=(j,$,Q)=>{const yt=Math.floor(j/X),Nt=Math.floor($/X);for(let Xt=-1;Xt<=1;Xt++)for(let qt=-1;qt<=1;qt++)for(const Bt of dt.get(`${yt+Xt},${Nt+qt}`)||[])if(Math.hypot(Bt.x-j,Bt.z-$)<Q)return!0;return!1},z=j=>{const $=`${Math.floor(j.x/X)},${Math.floor(j.z/X)}`;dt.has($)||dt.set($,[]),dt.get($).push(j)},W=[],nt=(j,$,Q=Math.floor(ot()*o_),yt=ot()*6.283)=>{const Nt=.72+Math.pow(ot(),1.4)*.62,Xt=ot()<.12?.22:.07,qt={x:j,y:tn(j,$)-.1,z:$,kind:Q,rotY:yt,rx:(ot()-.5)*Xt,rz:(ot()-.5)*Xt,sx:Nt,sz:Nt,sy:Nt*(.92+ot()*.2),tone:.62+ot()*.55,colR:r_(Q)*Nt+.04};return W.push(qt),z(qt),qt},et={x:4,z:22.4},lt=nt(et.x,et.z,1,2.2);for(const[j,$,Q]of[[-4.6,27.6,0],[-5.3,21.8,4],[5.6,26,3],[-5,34.5,2],[5.2,35.8,0],[-2.2,40.2,4],[2.9,41,1]])nt(j,$,Q);let Mt=0;for(;W.length<P&&Mt++<P*16;){const j=(ot()*2-1)*133,$=(ot()*2-1)*133;if(Tt(j,$))continue;const Q=to(j,$),yt=Math.min(Q,Math.abs(Math.hypot(j,$-6)-14));ot()>(yt<16?1:yt<34?.62:.34)||tn(j,$)>12||x(j,$,1.35+ot()*1.1)||nt(j,$)}W.sort((j,$)=>to(j.x,j.z)-to($.x,$.z));const gt=(j,$,Q,yt,Nt)=>{const Xt=[];for(let qt=0;qt<$&&Xt.length<j;qt++){const Bt=(ot()*2-1)*124,me=(ot()*2-1)*124,le=to(Bt,me);Tt(Bt,me,Q)||x(Bt,me,yt)||ot()>(le<9?1:.3)||Xt.push(Nt(Bt,me,tn(Bt,me)))}return Xt},rt=j=>Math.floor(ot()*h_(j)),pt=gt(1500,2e4,-.4,.5,(j,$,Q)=>({x:j,y:Q,z:$,kind:Math.floor(ot()*s_),rotY:ot()*6.283,rx:(ot()-.5)*.35,rz:(ot()-.5)*.35,scale:.6+ot()*.7,tone:.7+ot()*.6})),H=l_(u,W,pt),Pt=d_(n,u,g),bt=gt(Et.QUALITY_PRESETS.high.rockCount,9e3,.1,1,(j,$,Q)=>{const yt=rt("rock"),Nt=.18+Math.pow(ot(),2.2)*.62,Xt=Tu("rock",yt),qt={group:"rock",piece:yt,x:j,y:Q-Xt[1]*Nt*(.12+ot()*.18),z:$,rotY:ot()*6.283,rx:(ot()-.5)*.3,rz:(ot()-.5)*.3,scale:Nt,tone:.5+ot()*.35,colR:Math.min(Xt[0],Xt[2])*.5*Nt};return z(qt),qt}),Lt=gt(70,2500,.8,1.6,(j,$,Q)=>{const yt=.8+ot()*.6,Nt={group:"stump",piece:rt("stump"),x:j,y:Q-.07,z:$,rotY:ot()*6.283,scale:yt,sy:yt*(1.1+ot()*.6),tone:.55+ot()*.3,colR:.42*yt};return Nt.sx=Nt.sz=yt,z(Nt),Nt}),It=(j,$,Q,yt)=>Math.atan2(tn(j+Math.cos(Q)*yt,$-Math.sin(Q)*yt)-tn(j-Math.cos(Q)*yt,$+Math.sin(Q)*yt),yt*2),Ot=gt(130,3500,1.2,1.4,(j,$,Q)=>{const yt=.9+ot()*.8,Nt=ot()*6.283,Xt=rt("log");return{group:"log",piece:Xt,x:j,y:Q-.05,z:$,rotY:Nt,rz:It(j,$,Nt,1.6),scale:yt,tone:.65+ot()*.4,half:Tu("log",Xt)[0]*.5*yt}}),I=gt(1500,16e3,-1.6,.3,(j,$,Q)=>{const yt=ot()<.42,Nt=yt?.8+ot()*.9:.9+Math.pow(ot(),1.5)*1.6;return{group:yt?"chip":"branch",piece:rt(yt?"chip":"branch"),x:j,y:Q-(yt?.005:.03*Nt),z:$,rotY:ot()*6.283,rz:(ot()-.5)*.5,rx:(ot()-.5)*.12,scale:Nt,tone:.9+ot()*.7}}),M=c_(u,[...bt,...Lt,...Ot,...I]),b=u_(u,gt(900,12e3,-.9,.45,(j,$,Q)=>{const yt=ot(),Nt=yt<.4?"bush":yt<.62?"scrub":"nettle",Xt={bush:4.5+ot()*4.5,scrub:.45+ot()*.5,nettle:2.6+ot()*2.4}[Nt];return{group:Nt,piece:rt(Nt),x:j,y:Q-.02,z:$,rotY:ot()*6.283,scale:Xt,tone:.45+ot()*.5}}));for(const j of Ot)for(let $=-j.half*.8;$<=j.half*.8;$+=.7)S.push({type:"cylinder",x:j.x+Math.cos(j.rotY)*$,z:j.z-Math.sin(j.rotY)*$,r:.24});for(const j of Lt)S.push({type:"cylinder",x:j.x,z:j.z,r:j.colR});const N=O_(u),B=j=>{const $=j.shadow.updateMatrices.bind(j.shadow);j.shadow.updateMatrices=(...Q)=>(mt.visible=!0,$(...Q))},A=[],K=new Set,D=[],J=[],ct=[],At=new ee,xt=new Wn,vt=new G,tt=new G(1,1,1),st=new G(0,0,0),at=new G(0,1,0),Ct=(j,$,Q,yt,Nt,Xt=0)=>{At.compose(vt.set(Q,yt,Nt),xt.setFromAxisAngle(at,Xt),tt),j.setMatrixAt($,At)},Gt=(j={})=>new ui({vertexColors:!0,roughness:.42,metalness:.75,...j}),Ft=j=>Un(j),V=new Ie(Ft([ft(ce(new fe(.024,.024,.2,20),0,0,0,0,0,Math.PI/2),2303788),...[-.07,-.05,-.03,-.01,.01,.03].map(j=>ft(ce(new mn(.0243,.0022,6,20),j,0,0,0,Math.PI/2,0),3817543)),ft(ce(new fe(.039,.026,.055,22),.125,0,0,0,0,-Math.PI/2),2896184),ft(ce(new mn(.037,.004,8,24),.152,0,0,0,Math.PI/2,0),10134187),ft(ce(new da(.034,20),.15,0,0,0,Math.PI/2,0),16773842),ft(ce(new fe(.009,.009,.01,10),.02,.026,0),9183e3)]),Gt());V.position.set(a-.82,.9,l+C.tableZ+.08),V.rotation.y=.5;const Dt=new Ie(B_(),Tn("rust",{triplanar:5,metalness:.7,vertexColors:!0}));Dt.position.set(a+.02,.888,l+C.tableZ+.06),Dt.rotation.y=-.35,u.add(V,Dt);const _t=(j,$,Q,yt)=>A.push({id:j,type:$,label:Q,x:yt.position.x,y:yt.position.y,z:yt.position.z,collected:!1,mesh:yt});_t("flashlight","flashlight","Pegar a lanterna",V),_t("machete","weapon","Pegar o facão",Dt);const Rt=new bn(.24,.31,6,8),Ut=Rt.attributes.position;for(let j=0;j<Ut.count;j++){const $=Ut.getX(j)/.12,Q=Ut.getY(j)/.155;Ut.setZ(j,Math.pow(Math.abs($*Q),3)*.035+Math.sin(Q*3+$)*.003)}Rt.rotateX(-Math.PI/2),Rt.computeVertexNormals();const kt=new To(Rt,new ui({map:V_(),roughness:.92,side:$e,emissive:2760720,emissiveIntensity:.25}),1+Z.length);kt.frustumCulled=!1;const Wt=(j,$,Q,{title:yt,body:Nt,aside:Xt},qt,Bt,me,le,un)=>{xt.setFromEuler(new an(un,le,0,"YXZ")),kt.setMatrixAt($,At.compose(vt.set(qt,Bt,me),xt,tt)),A.push({id:j,type:"lore",label:Q,instanceIndex:$,x:qt,y:Bt,z:me,collected:!1,mesh:new Ne,loreTitle:yt,loreBody:Nt,aside:Xt})};Wt("note_cabin",0,"Ler o bilhete",M_,a+.78,.885,l+C.tableZ+.12,.22,0),Z.forEach((j,$)=>{Wt(`note_${$}`,$+1,"Ler o papel",y_[$],j.x,j.y+.875,j.z,j.yaw,.28)}),u.add(kt);const Ce=(j,$,Q,yt)=>{const Nt=e_($,Q,1.72,.44,.6),Xt=new Ol(Kh(512,j));Xt.colorSpace=nn,Xt.anisotropy=8;const qt=new Ie(Nt,new ui({map:Xt,color:10261898,roughness:.94,alphaTest:.5,side:$e}));qt.receiveShadow=!0,u.add(qt),A.push({id:yt,type:"lore",label:"Ler o cartaz",x:$.x+Math.sin(Q)*$.colR,y:tn($.x,$.z)+1.62,z:$.z+Math.cos(Q)*$.colR,collected:!1,mesh:qt,loreTitle:hs[j].title,loreBody:`${hs[j].name}. ${hs[j].lines.join(" ")}`,poster:j,aside:hs[j].aside})};Ce("dirceu",lt,Math.atan2(.4-lt.x,28-lt.z),"poster");for(const[j,$,Q]of[["adilson",21,16],["neide",-13,-42],["jonas",-33,-4],["valdir",40,-8]]){let yt=null,Nt=1e9;for(const Bt of W){const me=to(Bt.x,Bt.z);if(Bt.colR<.17||me>4.6||Bt===lt)continue;const le=Math.hypot(Bt.x-$,Bt.z-Q)+me*1.5;le<Nt&&(Nt=le,yt=Bt)}let Xt=0,qt=1e9;for(let Bt=0;Bt<6.28;Bt+=.2){const me=to(yt.x+Math.sin(Bt)*2.5,yt.z+Math.cos(Bt)*2.5);me<qt&&(qt=me,Xt=Bt)}Ce(j,yt,Xt,`poster_${j}`)}const Pe=new To(Ft([ft(ve(.26,.06,.085,.008,3,2),9411220),ft(ce(ve(.3,.022,.11,.004,2,4),0,-.036,0),5915184)]),new ui({vertexColors:!0,roughness:.8,emissive:2373679,emissiveIntensity:.5}),1+w.length),re=new To(Ft([ft(ce(new fe(.034,.034,.085,18),0,-.022,0),1513756),ft(ce(new fe(.0345,.0345,.045,18),0,.042,0),12088362),ft(ce(new fe(.012,.012,.012,12),0,.07,0),13620182),ft(ce(new fe(.034,.034,.128,18),.075,0,.02),1513756),ft(ce(new fe(.0345,.0345,.045,18),.075,.042,.02),12088362),ft(ce(new fe(.012,.012,.012,12),.075,.07,.02),13620182)]),Gt({emissive:3809800,emissiveIntensity:.5}),1+U.length);Pe.frustumCulled=re.frustumCulled=!1;const Ze=(j,$,Q)=>{Q.collected=!1,Q.mesh=new Ne,Ct(j,Q.instanceIndex,Q.x,Q.y,Q.z,Q.rotY),A.push(Q),$.push(Q)},Ke="Afiar o facão",Mi="Pegar a pilha";Ze(Pe,J,{id:"whetstone_cabin",type:"whetstone",label:Ke,instanceIndex:0,x:a+C.benchX-.12,y:.89,z:l+C.benchZ-.36,rotY:.5}),Ze(re,ct,{id:"battery_cabin",type:"battery",label:Mi,instanceIndex:0,x:a+C.benchX-.14,y:.908,z:l+C.benchZ+.38,rotY:0}),w.forEach(({x:j,z:$},Q)=>{Ze(Pe,J,{id:`whetstone_${Q}`,type:"whetstone",label:Ke,instanceIndex:Q+1,x:j,y:tn(j,$)+.1,z:$,rotY:Q*.5})}),U.forEach(({x:j,z:$},Q)=>{Ze(re,ct,{id:`battery_${Q}`,type:"battery",label:Mi,instanceIndex:Q+1,x:j,y:tn(j,$)+.1,z:$,rotY:Q*.7})}),u.add(Pe,re);const Yn=P_(u,{interactables:A,free:k,cabin:{x:a+C.benchX-.16,y:.862,z:l+C.benchZ}}),_n=7,lo=ve(.3,.4,.21,.02,5,77),qi=j=>{const $=[];for(let Q=0;Q<=20;Q++){const yt=Q/20*Math.PI*2,Nt=Math.cos(yt),Xt=Math.sin(yt),qt=1/Math.pow(Math.pow(Math.abs(Nt),5)+Math.pow(Math.abs(Xt),5),1/5);$.push(j?[Nt*qt*.158,Xt*qt*.208,.012,.007]:[.01,Nt*qt*.208,Xt*qt*.114,.007])}return we($,{sides:5})},co=[];for(let j=0;j<=16;j++)co.push([Math.sin(j*.9)*.012,.2+j/16*_n,Math.cos(j*1.3)*.01,.0065]);const Hi=Ft([ft(lo,12169378),ft(qi(!0),5904144),ft(qi(!1),5904144),ft(we(co,{sides:5}),5904144)]),zo=Tn("rock",{triplanar:1.5,normal:1.3,vertexColors:!0}),gn=new To(Hi,zo,Et.LANDMARKS.length);gn.frustumCulled=!1,Et.LANDMARKS.forEach((j,$)=>{const Q=tn(j.x,j.z);Ct(gn,$,j.x,Q+1.6,j.z);const yt={id:j.id,type:"shard",label:"Arrancar o pedaço",shardName:j.name,landmarkIndex:$,x:j.x,y:Q+1.85,z:j.z,baseY:Q+1.85,collected:!1,mesh:new Ne};A.push(yt),D.push(yt)}),u.add(gn);const Zn={x:c,z:h,mesh:T.mesh,isOpen:!1};function No(j,$){y.length=0,y.push(...S);for(let Q=0;Q<j;Q++)y.push({type:"cylinder",x:W[Q].x,z:W[Q].z,r:W[Q].colR,tree:!0});for(let Q=0;Q<pt.length*$;Q++)y.push({type:"cylinder",x:pt[Q].x,z:pt[Q].z,r:.1});for(const Q of bt)Q.colR>.3&&y.push({type:"cylinder",x:Q.x,z:Q.z,r:Q.colR*.9})}function Fo(j){const $=typeof j=="string"?Et.QUALITY_PRESETS[j]||Et.QUALITY_PRESETS.high:j||Et.QUALITY_PRESETS.high,Q=Math.min($.treeCount,W.length);H.setLimit(Q,$.groundCover??1),Pt.setQuality($.groundCover??1),No(Q,$.groundCover??1)}Fo(e);let Gi=0,zn=0,O=0;function ut(j,$){At.compose(vt.set(0,-100,0),xt.identity(),st),j.setMatrixAt($,At),j.instanceMatrix.needsUpdate=!0}function wt(j,$){return Math.abs(j-a)<3.4&&$>l-2.9&&$<l+2.9}function St(j,$){const Q=A.find(yt=>yt.id===j);if(!Q)return{ok:!1,message:"",tone:"muted",kind:"none"};if(Q.type==="lore")return K.has(Q.id)||(K.add(Q.id),$&&$.stats&&($.stats.notesRead=($.stats.notesRead||0)+1)),$&&$.progression&&($.progression.activeLore={title:Q.loreTitle,body:Q.loreBody,poster:Q.poster,aside:Q.aside}),t?.emit?.("lore:open",{id:Q.id,title:Q.loreTitle,body:Q.loreBody}),{ok:!0,message:Q.loreTitle,tone:"lore",kind:"lore"};if(Q.collected)return{ok:!1,message:"",tone:"muted",kind:Q.type};if(Q.type==="pocket"){const yt=oo[Q.kind],Nt=$.inventory.items;return Nt[Q.kind]>=yt.max?{ok:!1,full:!0,message:"",tone:"muted",kind:Q.kind}:(Nt[Q.kind]++,Yn.take(Q),t?.emit?.("item:pickup",{id:Q.id,type:"pocket",kind:Q.kind,label:Q.label}),{ok:!0,message:"",tone:"info",kind:Q.kind})}if(Q.type==="flashlight")return Q.collected=!0,Q.mesh.visible=!1,$&&$.inventory&&($.inventory.hasFlashlight=!0,$.inventory.flashlightOn=!0,$.inventory.battery=Et.FLASHLIGHT_MAX_BATTERY),t?.emit?.("item:pickup",{id:Q.id,type:Q.type,label:Q.label}),{ok:!0,message:"Lanterna Tática equipada [F]",tone:"info",kind:"flashlight"};if(Q.type==="weapon")return Q.collected=!0,Q.mesh.visible=!1,$&&$.inventory&&($.inventory.hasWeapon=!0,$.inventory.weaponDurability=Et.WEAPON_MAX_DURABILITY,$.inventory.maxDurability=Et.WEAPON_MAX_DURABILITY),t?.emit?.("item:pickup",{id:Q.id,type:Q.type,label:Q.label}),{ok:!0,message:`Facão Enferrujado equipado [LMB] (${Et.WEAPON_MAX_DURABILITY} usos)`,tone:"info",kind:"weapon"};if(Q.type==="whetstone"){const yt=$&&$.inventory&&$.inventory.maxDurability||Et.WEAPON_MAX_DURABILITY;return $&&$.inventory&&$.inventory.hasWeapon&&$.inventory.weaponDurability>=yt?{ok:!1,message:"Seu facão já está com durabilidade máxima.",tone:"muted",kind:"whetstone"}:(Q.collected=!0,Q.mesh.visible=!1,ut(Pe,Q.instanceIndex),$&&$.inventory&&($.inventory.hasWeapon=!0,$.inventory.maxDurability=yt,$.inventory.weaponDurability=yt),t?.emit?.("item:pickup",{id:Q.id,type:Q.type,label:Q.label}),{ok:!0,message:`Facão afiado e restaurado (+${yt} Durabilidade).`,tone:"good",kind:"whetstone"})}if(Q.type==="battery"){const yt=Et.FLASHLIGHT_MAX_BATTERY;return $&&$.inventory&&$.inventory.hasFlashlight&&$.inventory.battery>=yt?{ok:!1,message:"A bateria da lanterna já está cheia.",tone:"muted",kind:"battery"}:(Q.collected=!0,Q.mesh.visible=!1,ut(re,Q.instanceIndex),$&&$.inventory&&($.inventory.battery=Math.min(yt,($.inventory.battery||0)+50)),t?.emit?.("item:pickup",{id:Q.id,type:Q.type,label:Q.label}),{ok:!0,message:"Bateria recarregada (+50%).",tone:"good",kind:"battery"})}if(Q.type==="shard"){Q.collected=!0,Q.mesh.visible=!1,ut(gn,Q.landmarkIndex),T.setLit(Q.landmarkIndex,!0);let yt=0;if($&&$.progression){$.progression.collectedShardIds.includes(Q.id)||$.progression.collectedShardIds.push(Q.id),yt=Math.min(Et.TOTAL_SHARDS,$.progression.shardsCollected+1),$.progression.shardsCollected=yt;const Nt=dl(yt);$.progression.voidCorruption=Nt.corruption,Nt.index!==$.progression.voidPhaseIndex&&($.progression.voidPhaseIndex=Nt.index,$.progression.voidPhaseName=Nt.name,O=Nt.index,t?.emit?.("void:phase",{index:Nt.index,name:Nt.name,corruption:Nt.corruption,shardsCollected:yt}))}else{yt=D.filter(Xt=>Xt.collected).length;const Nt=dl(yt);Nt.index!==O&&(O=Nt.index,t?.emit?.("void:phase",{index:Nt.index,name:Nt.name,corruption:Nt.corruption,shardsCollected:yt}))}return t?.emit?.("item:pickup",{id:Q.id,type:"shard",label:Q.label,shardName:Q.shardName,shardsCollected:yt}),yt>=Et.TOTAL_SHARDS?(Zn.isOpen=!0,$&&$.progression&&($.progression.portalOpen=!0),t?.emit?.("portal:opened",{x:Zn.x,z:Zn.z}),{ok:!0,message:"Todos os fragmentos reunidos! O Portal do Vazio se abriu ao norte!",tone:"void",kind:"shard"}):{ok:!0,message:`Fragmento coletado: ${Q.shardName} (${yt}/${Et.TOTAL_SHARDS})`,tone:"shard",kind:"shard"}}return{ok:!1,message:"",tone:"muted",kind:Q.type}}function ht(j,$){let Q=null,yt=1/0;for(let Nt=0;Nt<D.length;Nt++){const Xt=D[Nt];if(Xt.collected)continue;const qt=Xt.x-j,Bt=Xt.z-$,me=qt*qt+Bt*Bt;me<yt&&(yt=me,Q=Xt)}return Q?{id:Q.id,name:Q.shardName,x:Q.x,z:Q.z,dist:Math.sqrt(yt)}:{id:"portal",name:"Portal do Vazio",x:c,z:h,dist:Math.hypot(c-j,h-$),isPortal:!0}}function Ht(){Yn.reset();for(const j of F.emitters)j.flame&&F.setLit(j,!0);for(const j of A)j.collected=!1,j.mesh&&(j.mesh.visible=!0);K.clear();for(const j of J)Ct(Pe,j.instanceIndex,j.x,j.y,j.z,j.rotY);for(const j of ct)Ct(re,j.instanceIndex,j.x,j.y,j.z,j.rotY);for(const j of D)Ct(gn,j.landmarkIndex,j.x,j.baseY,j.z);for(const j of[Pe,re,gn])j.instanceMatrix.needsUpdate=!0;for(let j=0;j<Et.TOTAL_SHARDS;j++)T.setLit(j,!1);Zn.isOpen=!1,zn=0,Gi=0,O=0}const Zt=new Kt(10466480),Qt=new Kt(13886170),te=new an;function ae(j,$,Q,yt){const Nt=Math.min(Math.max(j||0,0),.1),Xt=$||0,qt=Q&&Q.progression,Bt=qt?io(qt.voidCorruption>0?qt.voidCorruption:(qt.shardsCollected||0)/Et.TOTAL_SHARDS,0,1):0;Gi=li(Gi,Bt,1-Math.exp(-Nt*1.4));const me=Gi,le=Ge(.18,.52,me),un=Ge(.48,.85,me),Wi=Ge(.8,1,me);Be.uTime.value=Xt,Be.uCorruption.value=me,Be.uWind.value=1+un*1.2+(Q?.mood?.gust||0)*2.6,i.fog.color.copy(f.fog[0]).lerp(f.fog[1],le).lerp(f.fog[2],un).lerp(f.fog[3],Wi);const hn=Q?.mood,Xi=Q?.screen==="playing"&&hn?hn.dread:0,Fe=hn?hn.gust:0;i.fog.density=d*(1+le*.12+un*.1+Xi*.24),p.color.copy(f.moon[0]).lerp(f.moon[1],le).lerp(f.moon[2],un),p.intensity=v*(1-le*.12),m.color.copy(f.sky[0]).lerp(f.sky[1],Ge(.28,.9,me)),m.groundColor.copy(f.ground[0]).lerp(f.ground[1],Ge(.32,.92,me)),yt&&(Be.uViewer.value.copy(yt),H.update(yt.x,yt.z),M.update(yt.x,yt.z),b.update(yt.x,yt.z)),F.update(Nt,Xt,yt,Xi,Fe);for(let Fn=0;Fn<D.length;Fn++){const fn=D[Fn];if(fn.collected)continue;const ni=Math.sin(Xt*.83+Fn*1.9)*.012,ii=Math.cos(Xt*.71+Fn*2.7)*.012;xt.setFromEuler(te.set(ni,Fn*1.3+Math.sin(Xt*.21+Fn)*.9,ii)),At.compose(vt.set(fn.x+ii*_n,fn.baseY-.25,fn.z-ni*_n),xt,tt),gn.setMatrixAt(fn.landmarkIndex,At)}gn.instanceMatrix.needsUpdate=!0,gn.visible=!(qt&&qt.shardsCollected>=Et.TOTAL_SHARDS);const Nn=Zn.isOpen||qt&&qt.portalOpen?1:0;Nn&&(Zn.isOpen=!0),zn=li(zn,Nn,1-Math.exp(-Nt*1.8)),T.uniforms.uOpen.value=zn,T.mesh.visible=zn>.004,T.light.color.copy(Zt).lerp(Qt,zn),T.light.intensity=.4+me*1.5+zn*34,N.update(Xt,Ge(.46,.78,me))}return{getHeightAt:tn,colliders:y,interactables:A,consumeInteractable:St,getNearestUncollectedShard:ht,isInsideCabin:wt,portal:Zn,setQuality:Fo,reset:Ht,update:ae,lights:{moon:p,pool:F.lights},emitters:F.emitters,items:Yn,lamps:F,isLit:F.isLit,window:{x:a,y:1.78,z:l-3},registerSpotShadow:B,afterRender:()=>{mt.visible=!1}}}function B_(){const i=new ql;i.moveTo(-.13,-.02),i.lineTo(.3,-.036),i.quadraticCurveTo(.44,-.038,.47,.03),i.lineTo(.3,.026),i.lineTo(-.13,.02);const t=new ga(i,{depth:.003,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0015,bevelSegments:1});t.rotateX(-Math.PI/2);const e=ce(new ar(.017,.11,4,12),-.2,.003,0,0,0,Math.PI/2,1,1,1),n=[-.24,-.2,-.16].map(o=>ft(ce(new mn(.018,.003,6,14),o,.003,0,0,Math.PI/2,0),6969932));return Un([ft(t,16777215),ft(e,4863270),...n])}const q_=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ne(i,t,e){const n=Math.floor(i),o=Math.floor(t),s=Math.floor(e);let r=i-n,a=t-o,l=e-s;r=r*r*(3-2*r),a=a*a*(3-2*a),l=l*l*(3-2*l);let c=0;for(let h=0;h<8;h++){const u=h&1,f=h>>1&1,d=h>>2;c+=q_(n+u,o+f,s+d)*(u?r:1-r)*(f?a:1-a)*(d?l:1-l)}return c*2-1}const ue=(i,t,e)=>i+(t-i)*e,jt=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},qe=(i,t,e)=>[ue(i[0],t[0],e),ue(i[1],t[1],e),ue(i[2],t[2],e)];function Rs(i){const t=Object.keys(i),e={};t.forEach((o,s)=>e[o]=s);const n=()=>{const o={};return{bones:t.map(r=>{const[a,l,c,h]=i[r],u=new Nh;if(u.name=r,h){const f=i[h];u.position.set(a-f[0],l-f[1],c-f[2]),o[h].add(u)}else u.position.set(a,l,c);return u.userData.rest=u.position.clone(),o[r]=u,u}),by:o}};return{names:t,index:e,defs:i,count:t.length,instantiate:n}}function ao(i){const t=[];function e(o,s,r){const a=o.attributes.position,l=o.attributes.normal,c=a.count,h=new Float32Array(c*3),u=new Float32Array(c*4);let f=o.attributes.skinIndex?.array,d=o.attributes.skinWeight?.array;(!f||r)&&(f=new Uint16Array(c*4),d=new Float32Array(c*4));for(let v=0;v<c;v++){const p=a.getX(v),g=a.getY(v),y=a.getZ(v),S=s(p,g,y,l.getX(v),l.getY(v),l.getZ(v));if(h.set([S[0],S[1],S[2]],v*3),u.set([S[3]??0,S[4]??1,S[5]??1,S[6]??0],v*4),r){const _=r(p,g,y);let L=0;for(let C=0;C<Math.min(4,_.length);C++)L+=_[C][1];for(let C=0;C<Math.min(4,_.length);C++)f[v*4+C]=i.index[_[C][0]],d[v*4+C]=_[C][1]/(L||1)}}const m=o.index?o.index.array:Uint32Array.from({length:c},(v,p)=>p);return t.push({pos:a.array,nor:l.array,col:h,surf:u,si:f,sw:d,idx:m,count:c}),n}const n={flesh(o,s,r,a,l,{detail:c=null,soft:h=.09}={}){const u=o.map(f=>({...f,bone:i.index[f.bone]??0}));return e(Zl(u,s,r,a,{detail:c,bones:i.count,soft:h}),l)},part(o,s,r){return e(o,typeof r=="function"?r:()=>r,typeof s=="function"?s:()=>[[s,1]])},build(){let o=0,s=0;for(const u of t)o+=u.count,s+=u.idx.length;const r=(u,f,d)=>{const m=new u(o*d);let v=0;for(const p of t)m.set(p[f],v),v+=p.count*d;return m},a=new Ee;a.setAttribute("position",new ie(r(Float32Array,"pos",3),3)),a.setAttribute("normal",new ie(r(Float32Array,"nor",3),3)),a.setAttribute("color",new ie(r(Float32Array,"col",3),3)),a.setAttribute("aSurf",new ie(r(Float32Array,"surf",4),4)),a.setAttribute("skinIndex",new ie(r(Uint16Array,"si",4),4)),a.setAttribute("skinWeight",new ie(r(Float32Array,"sw",4),4));const l=new Uint32Array(s);let c=0,h=0;for(const u of t){for(let f=0;f<u.idx.length;f++)l[c++]=u.idx[f]+h;h+=u.count}return a.setIndex(new ie(l,1)),a.computeBoundingSphere(),a}};return n}function Jh(i,t){const e=t.map(n=>i.defs[n]);return(n,o,s)=>{let r=1e9,a=0,l=0;for(let c=0;c<e.length-1;c++){const h=e[c],u=e[c+1],f=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],d=Math.min(1,Math.max(0,((n-h[0])*f[0]+(o-h[1])*f[1]+(s-h[2])*f[2])/(f[0]**2+f[1]**2+f[2]**2))),m=Math.hypot(n-h[0]-f[0]*d,o-h[1]-f[1]*d,s-h[2]-f[2]*d);m<r-1e-6&&(r=m,a=c,l=d)}return l<.5&&a>0?[[t[a],.5+l],[t[a-1],.5-l]]:l>=.5?[[t[a],1.5-l],[t[Math.min(a+1,t.length-1)],l-.5+1e-4]]:[[t[a],1]]}}function Nu(i,{folds:t=9,depth:e=.05,tear:n=.25,seed:o=1,open:s=0,seg:r=72,rows:a=26,thick:l=0}={}){const c=[],h=[],u=d=>{const m=d*(i.length-1),v=Math.min(i.length-2,Math.floor(m)),p=m-v;return i[v].map((g,y)=>ue(g,i[v+1][y],p))};for(let d=0;d<=a;d++){const m=d/a,[v,p,g,y=0]=u(m);for(let S=0;S<=r;S++){const _=S/r,L=s/2+_*(Math.PI*2-s),C=Math.sin(L),R=Math.cos(L),T=ne(C*2.2+o*7,m*1.6,R*2.2),w=1+(Math.sin(L*t+T*2.6+o)*.6+Math.sin(L*t*2.3+T*4+o*2)*.3)*e*jt(0,.5,m)/Math.max(p,.05),U=Math.max(0,ne(C*5.5+o,3.3,R*5.5)*.6+ne(C*14+o,9.1,R*14)*.4+.25);if(c.push(C*(p+l)*w,v+U*n*jt(.55,1,m),y+R*(g+l)*w),d<a&&S<r){const Y=d*(r+1)+S;h.push(Y,Y+r+1,Y+1,Y+1,Y+r+1,Y+r+2)}}}const f=new Ee;return f.setAttribute("position",new de(c,3)),f.setIndex(h),f.computeVertexNormals(),f}function xl(i,{triplanar:t=1.6,normal:e=1,metalness:n=0,wear:o=!1}={}){const s={uReveal:{value:0},uHit:{value:0},uWind2:{value:0},uGlow:{value:1},uGlowTint:{value:new Kt(1,1,1)},uTime:Be.uTime,uWear:{value:0},uFill:{value:new Kt(0,0,0)}},r=Tn(i,{triplanar:t,normal:e,metalness:n,vertexColors:!0,side:$e,extend:{key:o?"creature-wear":"creature",apply(a){Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`),o&&(a.fragmentShader=H_(a.fragmentShader,t))}}});return r.userData.u=s,r}function H_(i,t){return i.replace("#include <common>",`#include <common>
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
    }`)}const zt=(i,t)=>i*t,G_=ze.lerp,wa=(i,t)=>({...i,bone:t}),pe=(i,t,e,n,o,s=.05)=>wa(on.cone(t,e,n,o,0,s),i),_e=(i,t,e,n=.05,o=0)=>wa(on.ellipsoid(t,e,0,n,!1,o),i),Cn=(i,t,e=.03,n=0)=>wa(on.ellipsoid(i,t,0,e,!0,n),"root"),_l=(i,t,e)=>we([[...i,e],[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2,e*.62],[...t,8e-4]],{sides:6,cap:!1}),Hn=(i,t=7)=>we(i,{sides:t,cap:!0,smooth:2});function lr(i){const t={};for(const[e,n,o,s,r]of i)for(const a of[-1,1]){const l=a<0?"L":"R";t[e+l]=[n*a,o,s,r.endsWith("*")?r.slice(0,-1)+l:r]}return t}const Qh=[[[-.1,2.62,-.1],[-.36,2.98,-.34],[-.74,3.22,-.38],[-1.1,3.1,-.22],[-1.36,2.72,-.04],[-1.44,2.26,.1]],[[.1,2.62,-.1],[.34,3.02,-.36],[.66,3.38,-.44],[1.06,3.46,-.3],[1.4,3.18,-.1],[1.58,2.76,.06]],[[-.12,2.4,-.12],[-.46,2.52,-.42],[-.9,2.46,-.52],[-1.24,2.14,-.42],[-1.4,1.68,-.24],[-1.36,1.22,-.1]],[[.12,2.4,-.12],[.44,2.46,-.44],[.84,2.34,-.58],[1.18,1.98,-.5],[1.32,1.5,-.3],[1.24,1.06,-.16]]];function W_(){const i={root:[0,0,0,null],hips:[0,1.76,0,"root"],spine:[0,2.08,0,"hips"],chest:[0,2.42,0,"spine"],neck:[0,2.78,0,"chest"],head:[0,2.98,.01,"neck"],...lr([["arm",.255,2.68,0,"chest"],["fore",.325,1.96,-.03,"arm*"],["hand",.345,1.22,.05,"fore*"],["thigh",.105,1.72,0,"hips"],["shin",.125,.92,.02,"thigh*"],["foot",.13,.1,-.02,"shin*"]])};return Qh.forEach((t,e)=>t.slice(0,5).forEach((n,o)=>i[`t${e}_${o}`]=[...n,o?`t${e}_${o-1}`:"chest"])),Rs(i)}function X_(i){const t=ao(i),e=[_e("chest",[0,2.48,0],[.19,.3,.118],.05),pe("chest",[-.235,2.665,-.005],[.235,2.665,-.005],.07,.07,.12),pe("spine",[0,2.3,0],[0,1.98,0],.128,.118,.1),pe("hips",[0,1.98,0],[0,1.6,0],.125,.168,.08),_e("hips",[0,1.55,0],[.185,.1,.135],.05)];for(const a of[-1,1]){const l=a<0?"L":"R";e.push(pe(`arm${l}`,[zt(a,.262),2.66,0],[zt(a,.325),1.96,-.03],.066,.05,.05),pe(`fore${l}`,[zt(a,.325),1.96,-.03],[zt(a,.345),1.3,.04],.05,.043,.03),pe(`thigh${l}`,[zt(a,.098),1.66,0],[zt(a,.125),.92,.02],.088,.06,.03),pe(`shin${l}`,[zt(a,.125),.92,.02],[zt(a,.13),.13,-.02],.06,.056,.03),_e(`foot${l}`,[zt(a,.135),.055,.075],[.052,.05,.165],.03))}t.flesh(e,[-.5,-.02,-.3],[.5,2.84,.34],.0205,(a,l,c,h,u,f)=>{const d=ne(a*5,l*4,c*5)*.3+1;if(l<.105&&c>-.1)return[.01,.01,.011,0,.28,.1];const m=c>.03&&l>1.5&&l<2.27&&Math.abs(a-.012)<.012?.4:1,v=c>.05&&Math.hypot(a-.035,l-2.18)<.02?3:1,p=.021*d*m*v;return[p,p*1.02,p*1.12,0,.85,1]},{detail:(a,l,c)=>{const h=Math.exp(-(((l-1.96)/.17)**2))*jt(.24,.29,Math.abs(a)),u=Math.exp(-(((l-.9)/.22)**2))*(l<1.3?1:0);return Math.sin(l*46+ne(a*9,l*5,c*9)*5)*.0055*(h+u*.8+.12)+ne(a*7,l*5,c*7)*.006}});const n=(a,l)=>{let c=.3;for(let h=0;h<40;h++){const u=Jr(e,a,l,c);if(u<.002)break;if(c-=u*.8,c<-.02)return-.02}return c},o=(a,l,c,h,u=8,f=16)=>{const d=[],m=[];for(let p=0;p<=f;p++){const g=ue(l,c,p/f),[y,S]=a(g);for(let _=0;_<=u;_++){const L=ue(y,S,_/u);if(d.push(L,g,n(L,g)+h),p<f&&_<u){const C=p*(u+1)+_;m.push(C,C+1,C+u+1,C+1,C+u+2,C+u+1)}}}const v=new Ee;return v.setAttribute("position",new de(d,3)),v.setIndex(m),v.computeVertexNormals(),v},s=a=>(a-2.27)*.17;t.part(o(a=>[-s(a),s(a)],2.27,2.785,.012),"chest",(a,l)=>{const c=.4+ne(a*20,l*9,1)*.05;return[c,c*.98,c*.93,0,.8,.25]}),t.part(o(a=>a>2.7?[-.022,.022]:[-.014-(2.7-a)*.035,.014+(2.7-a)*.035],2.285,2.78,.019,4,14),"chest",[.06,.004,.006,0,.45,.4]);for(const a of[-1,1])t.part(o(l=>{const c=[zt(a,s(l)),zt(a,s(l)+.012+Math.max(0,l-2.27)*.16*(l>2.62?1-(l-2.62)*3.2:1))];return a>0?c:[c[1],c[0]]},2.265,2.755,.02,5,16),"chest",(l,c)=>{const h=.03+ne(l*20,c*9,1)*.004;return[h,h,h*1.1,0,.42,.5]});t.flesh([pe("neck",[0,2.72,-.02],[0,3.02,-.022],.056,.043,.03),_e("head",[0,3.2,-.006],[.112,.15,.132],.04),_e("head",[0,3.085,.036],[.07,.105,.078],.09),Cn([-.045,3.185,.134],[.03,.024,.024],.07),Cn([.045,3.185,.134],[.03,.024,.024],.07),_e("head",[0,3.145,.11],[.012,.04,.018],.05),Cn([0,3.062,.128],[.04,.006,.013],.035),Cn([-.09,3.09,.055],[.02,.05,.04],.06),Cn([.09,3.09,.055],[.02,.05,.04],.06)],[-.17,2.72,-.18],[.17,3.42,.18],.0125,(a,l,c)=>{const h=Math.abs(ne(a*17,l*13,c*17)),u=jt(.07,0,h)*.22*jt(3.12,3.3,l),f=Math.exp(-(((Math.abs(a)-.045)/.03)**2)-((l-3.185)/.026)**2)*jt(.05,.1,c),d=Math.exp(-((a/.04)**2)-((l-3.062)/.01)**2)*jt(.05,.09,c),m=(.5+ne(a*8,l*8,c*8)*.06)*(1-u)*(1-f*.62)*(1-d*.45)*ue(.62,1,jt(2.78,2.98,l));return[m,m*.965,m*.89,.012,.46,0]},{soft:.05}),t.part(ce(we([[-.066,2.8,.01,.016],[0,2.775,.07,.018],[.066,2.8,.01,.016],[0,2.835,-.066,.016],[-.066,2.8,.01,.016]],{sides:6}),0,0,0),"chest",[.46,.45,.42,0,.8,0]);const r=(a,l)=>{const c=ue(.2,.52,jt(.8,1.22,l));return[c,c*.95,c*.87,0,.5,0]};for(const a of[-1,1]){const l=a<0?"L":"R";t.part(ce(new fe(.049,.05,.05,14),zt(a,.345),1.285,.042),`fore${l}`,[.42,.41,.39,0,.8,0]),t.part(Hn([[zt(a,.345),1.3,.042,.027],[zt(a,.347),1.21,.055,.031],[zt(a,.349),1.13,.066,.034],[zt(a,.349),1.09,.07,.02]],10),`hand${l}`,r);for(let c=0;c<5;c++){const h=c===4,u=h?.105:.032+c*.024,f=h?.2:[.3,.36,.38,.33][c],d=h?1.18:1.115,m=zt(a,.349),v=(c-1.5)*.02;t.part(Hn([[m,d,u,.013],[m+zt(a,.012),d-f*.38,u+v*.7+(h?.05:0),.0105],[m+zt(a,.004),d-f*.72,u+v+(h?.055:.01),.0085],[m-zt(a,.02),d-f,u+v+.03,.002]]),`hand${l}`,r)}}return Qh.forEach((a,l)=>{const c=we(a.map((h,u)=>[...h,.046*(1-u/5*.93)+.002]),{sides:8,cap:!0,smooth:5});t.part(c,Jh(i,[0,1,2,3,4].map(h=>`t${l}_${h}`)),(h,u,f)=>{const d=.012+Math.max(0,ne(h*12,u*12,f*12))*.015;return[d*1.25,d,d*1.1,0,.24,.15]})}),t.build()}function Y_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED"||n==="FLEEING",l=Math.min(1.3,o*.32),c=e*(s?4.6:2.3);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.03*l,i.spine.rotation.set(r?.22:a?-.24:s?.16:.03,0,Math.sin(c)*.02),i.chest.rotation.set(r?.12:.02+Math.sin(e*1.1)*.012,0,0);const h=Math.sin(e*.7)>.86?Math.sin(e*34)*.1:0;i.neck.rotation.set(a?-.35:r?-.22:.02,Math.sin(e*.45)*.14,Math.sin(e*.31)*.12),i.head.rotation.set(s?-.12:.05,Math.sin(e*.9)*.08,Math.sin(e*.55)*.2+h);for(const d of[-1,1]){const m=d<0?"L":"R",v=Math.sin(c+(d<0?0:Math.PI));i[`thigh${m}`].rotation.set(-v*.4*l,0,0),i[`shin${m}`].rotation.set(Math.max(0,Math.sin(c+(d<0?0:Math.PI)+1.9))*.75*l,0,0),i[`foot${m}`].rotation.set(v*.12*l,0,0),r?(i[`arm${m}`].rotation.set(-1.55+Math.sin(e*13+d)*.05,0,d*.42),i[`fore${m}`].rotation.set(-.45,0,-d*.3),i[`hand${m}`].rotation.set(-.55+Math.sin(e*17+d)*.12,0,0)):a?(i[`arm${m}`].rotation.set(-.5,0,d*.75),i[`fore${m}`].rotation.set(-.9,0,0),i[`hand${m}`].rotation.set(.3,0,0)):(i[`arm${m}`].rotation.set((s?-.75:0)+v*.22*l,0,d*(s?.16:.03)),i[`fore${m}`].rotation.set((s?-.55:-.1)+v*.1*l,0,0),i[`hand${m}`].rotation.set(-.06+Math.sin(e*1.3+d)*.05,0,0))}const u=r?.34:s?.27:a?.36:.14,f=r?5.5:s?3.4:a?6.5:1.15;for(let d=0;d<4;d++){const m=d%2?1:-1;for(let v=0;v<5;v++){const p=i[`t${d}_${v}`],g=e*f+d*1.7-v*.85;p.rotation.set(Math.sin(g)*u+(r?.14:0),Math.cos(g*.8)*u*.7-(r||s?m*.16:0),Math.sin(g*.63+1)*u)}}}function Z_(){return Rs({root:[0,0,0,null],hips:[0,.86,-.46,"root"],spine:[0,1,-.18,"hips"],chest:[0,1.02,.12,"spine"],neck:[0,1,.36,"chest"],head:[0,.98,.54,"neck"],jaw:[0,.915,.6,"head"],...lr([["arm",.2,.98,.24,"chest"],["fore",.4,.66,0,"arm*"],["hand",.35,.115,.36,"fore*"],["thigh",.115,.84,-.46,"hips"],["shin",.28,.66,-.06,"thigh*"],["foot",.245,.13,-.46,"shin*"]])})}function $_(i){const t=ao(i),e=[_e("chest",[0,.95,.12],[.165,.15,.215],.05,.1),_e("chest",[0,.985,.26],[.15,.095,.105],.06),pe("spine",[0,.985,.02],[0,.93,-.32],.085,.062,.09),_e("hips",[0,.855,-.45],[.118,.088,.105],.07),pe("neck",[0,.995,.3],[0,.99,.5],.058,.047,.06)],n=a=>a>.3?1.055:a>-.05?1.085-(a-.12)**2*.6:1.06-(-.05-a)*.3;for(let a=0;a<15;a++){const l=.46-a*.068;e.push(_e(l>.3?"neck":l>0?"chest":l>-.32?"spine":"hips",[0,n(l)-.004,l],[.013,.027,.017],.028))}for(const a of[-1,1]){const l=a<0?"L":"R";e.push(_e("chest",[zt(a,.105),1.06,.12],[.05,.02,.095],.045),_e(`arm${l}`,[zt(a,.2),.985,.235],[.056,.055,.06],.05),pe(`arm${l}`,[zt(a,.2),.98,.24],[zt(a,.4),.66,0],.043,.028,.03),_e(`fore${l}`,[zt(a,.404),.662,-.008],[.034,.036,.036],.03),pe(`fore${l}`,[zt(a,.4),.66,0],[zt(a,.372),.4,.17],.036,.027,.03),pe(`fore${l}`,[zt(a,.372),.4,.17],[zt(a,.35),.125,.35],.027,.021,.03),_e(`hand${l}`,[zt(a,.348),.075,.395],[.044,.026,.056],.03),_e(`thigh${l}`,[zt(a,.125),.845,-.455],[.066,.066,.07],.05),pe(`thigh${l}`,[zt(a,.125),.84,-.45],[zt(a,.28),.66,-.06],.054,.034,.04),_e(`shin${l}`,[zt(a,.284),.665,-.045],[.038,.042,.038],.03),pe(`shin${l}`,[zt(a,.28),.66,-.06],[zt(a,.262),.38,-.28],.037,.028,.03),pe(`shin${l}`,[zt(a,.262),.38,-.28],[zt(a,.245),.12,-.47],.026,.021,.03),pe(`foot${l}`,[zt(a,.245),.11,-.47],[zt(a,.27),.045,-.3],.029,.023,.03))}const o=[.09,.06,.045],s=(a,l,c)=>{const h=ne(a*9,l*9,c*9),u=jt(.06,0,Math.abs(ne(a*14+5,l*14,c*14)))*.35;let f=qe([.62,.6,.565],[.5,.44,.415],jt(-.3,.5,h));f=qe(f,[.3,.2,.23],u),f=qe(f,o,jt(.5,.08,l)*.8);const d=Math.abs(a)>.05&&c>-.1&&c<.28&&l<1.03?jt(.2,-.9,Math.cos((c-l*.35)*118))*.45:0;return[...qe(f,[.17,.11,.105],d),0,.92,.85]};t.flesh(e,[-.5,0,-.62],[.5,1.16,.56],.0165,s,{soft:.07,detail:(a,l,c)=>{let h=ne(a*16,l*16,c*16)*.0035;const u=jt(.03,.09,Math.abs(a))*jt(1.04,.98,l);return c>-.1&&c<.28&&Math.abs(a)<.19&&(h+=-Math.cos((c-l*.35)*118)*.0075*u),h}}),t.flesh([_e("head",[0,1.025,.585],[.083,.088,.118],.03),_e("head",[0,.985,.675],[.058,.06,.07],.05),pe("neck",[0,.99,.46],[0,1,.55],.05,.05,.04),pe("head",[-.068,.995,.655],[.068,.995,.655],.019,.019,.03),_e("jaw",[0,.88,.66],[.05,.022,.07],.02,.36),pe("jaw",[-.056,.96,.585],[-.044,.885,.65],.015,.013,.02),pe("jaw",[.056,.96,.585],[.044,.885,.65],.015,.013,.02),Cn([-.036,1.01,.735],[.026,.021,.04],.016),Cn([.036,1.01,.735],[.026,.021,.04],.016),Cn([0,.965,.745],[.011,.013,.02],.01),Cn([0,.915,.69],[.042,.027,.075],.012)],[-.13,.81,.44],[.13,1.14,.8],.0098,(a,l,c)=>{const h=s(a,l,c),u=Math.exp(-(((Math.abs(a)-.036)/.027)**2)-((l-1.01)/.024)**2)*jt(.66,.7,c),f=Math.exp(-((a/.046)**2)-((l-.915)/.04)**2)*jt(.58,.66,c);return[...qe(qe([h[0],h[1],h[2]],[.035,.014,.014],Math.min(1,u*1.15)),[.07,.006,.006],Math.min(1,f*1.25)),0,f>.4?.35:.85,.7*(1-f)]},{soft:.03,detail:(a,l,c)=>ne(a*30,l*30,c*30)*.0018});for(const a of[-1,1]){t.part(ce(new hi(.0088,10,8),zt(a,.036),1.009,.715),"head",[1,.72,.36,5,.2,0]);for(let h=0;h<6;h++){const u=.12+h*.24,f=zt(a,Math.sin(u)*.043),d=.668+Math.cos(u)*.058,m=.021+h*7%3*.006+(h===1?.012:0);t.part(_l([f,.945,d],[f*.92,.945-m,d+.004],.0052),"head",[.52,.44,.28,0,.35,0]),t.part(_l([f*.94,.888,d-.012],[f*.9,.888+m*.95,d-.004],.005),"jaw",[.5,.42,.27,0,.35,0])}const l=a<0?"L":"R",c=(h,u,f)=>{const d=jt(.4,.56,f);return[ue(.15,.028,d),ue(.105,.022,d),ue(.085,.02,d),0,ue(.8,.28,d),0]};for(let h=0;h<4;h++){const u=(h-1.5)*.026,f=zt(a,.348)+u,d=[.21,.26,.255,.2][h];t.part(Hn([[f,.078,.415,.0135],[f+u*.55,.108,.415+d*.36,.0115],[f+u*.9,.07,.415+d*.7,.0088],[f+u*1.1,.006,.415+d*1.12,.0015]]),`hand${l}`,c),t.part(Hn([[zt(a,.268)+u*.7,.045,-.31,.0125],[zt(a,.275)+u*1.1,.05,-.235,.01],[zt(a,.28)+u*1.3,.008,-.165,.002]]),`foot${l}`,[.085,.058,.045,0,.7,0])}t.part(Hn([[zt(a,.318),.085,.375,.012],[zt(a,.268),.075,.425,.009],[zt(a,.246),.012,.485,.0015]]),`hand${l}`,c)}return t.build()}function j_(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.35,o*.36),c=e*(s?10.5:4.4),h=i.hips,u=Math.sin(e*2.6)*.02;if(r)h.position.y=h.userData.rest.y-.02,h.rotation.set(-.62,0,0),i.spine.rotation.set(-.3,0,0),i.chest.rotation.set(-.12,0,Math.sin(e*20)*.03),i.neck.rotation.set(.62,0,0),i.head.rotation.set(.42,Math.sin(e*23)*.1,Math.sin(e*17)*.12),i.jaw.rotation.x=.55;else{h.position.y=h.userData.rest.y+Math.abs(Math.sin(c))*.09*l-(a?.1:0),h.rotation.set(a?-.22:Math.sin(c)*.11*l,0,Math.sin(c*.5)*.05*l),i.spine.rotation.set(-Math.sin(c+.7)*.16*l+u,Math.sin(c*.5)*.08,0),i.chest.rotation.set(Math.sin(c+1.1)*.1*l+u,0,0),i.neck.rotation.set(a?-.5:-.08-Math.sin(c)*.08*l,Math.sin(e*1.4)*.22*(s?.2:1),0);const f=Math.sin(e*.9)>.8?Math.sin(e*41)*.12:0;i.head.rotation.set(-.06,Math.sin(e*1.1)*.12,Math.sin(e*.7)*.22+f),i.jaw.rotation.x=s?.3+Math.sin(e*9)*.1:.02+Math.max(0,Math.sin(e*1.9))*.14}for(const f of[-1,1]){const d=f<0?"L":"R",m=c+(f<0?0:s?.7:Math.PI);if(r)i[`arm${d}`].rotation.set(-.85+Math.sin(e*15+f)*.05,0,f*.75),i[`fore${d}`].rotation.set(-.85,0,f*.25),i[`hand${d}`].rotation.set(-.35,0,0),i[`thigh${d}`].rotation.set(.58,0,0),i[`shin${d}`].rotation.set(.02,0,0),i[`foot${d}`].rotation.set(.02,0,0);else{const v=Math.sin(m);i[`arm${d}`].rotation.set(-v*.55*l-(a?.5:0),0,a?f*.4:0),i[`fore${d}`].rotation.set(-Math.max(0,Math.cos(m))*.7*l,0,0),i[`hand${d}`].rotation.set(Math.max(0,Math.cos(m))*.6*l,0,0);const p=Math.sin(m+(s?2.4:Math.PI*.8));i[`thigh${d}`].rotation.set(-p*.5*l,0,0),i[`shin${d}`].rotation.set(Math.max(0,Math.cos(m+2.4))*.55*l,0,0),i[`foot${d}`].rotation.set(p*.25*l,0,0)}}t.uGlow.value=r?2.2:s?1.5:1,t.uGlowTint.value.setRGB(1,r?.35:s?.65:1,r?.2:1)}function K_(){return Rs({root:[0,0,0,null],hips:[0,3.68,0,"root"],spine:[0,4.25,.02,"hips"],chest:[0,4.95,0,"spine"],neck:[0,5.75,-.02,"chest"],head:[0,6.85,.05,"neck"],...lr([["arm",.56,5.52,0,"chest"],["fore",.76,3.92,-.1,"arm*"],["hand",.8,2.12,.14,"fore*"],["thigh",.24,3.62,0,"hips"],["shin",.33,1.92,.1,"thigh*"],["foot",.36,.2,-.06,"shin*"]])})}function J_(i,t,e){const n=[];for(let a=0;a<=16;a++){const l=a/16;n.push(new Vt(.075+(i-.075)*Math.pow(l,2.3)+(a===16?.012:0),l*t))}for(let a=16;a>=2;a--){const l=a/16;n.push(new Vt((.075+(i-.075)*Math.pow(l,2.3))*.93-.004,l*t-.004))}n.push(new Vt(0,.12*t));const s=new Bi(n,30);s.rotateX(Math.PI/2);const r=s.attributes.position;for(let a=0;a<r.count;a++){const l=1+ne(r.getX(a)*3+e,r.getY(a)*3,r.getZ(a)*3)*.05;r.setXY(a,r.getX(a)*l,r.getY(a)*l)}return s.computeVertexNormals(),s}function Q_(i){const t=ao(i),e=[_e("chest",[0,5.08,.02],[.44,.6,.3],.12),pe("chest",[-.5,5.52,-.02],[.5,5.52,-.02],.125,.125,.22),pe("spine",[0,4.6,-.03],[0,3.95,-.03],.15,.135,.22),_e("hips",[0,3.72,0],[.3,.19,.19],.16),pe("neck",[0,5.6,-.02],[0,6.05,-.02],.155,.095,.2),pe("neck",[0,6.05,-.02],[0,6.95,.04],.09,.1,.06)];for(let r=0;r<12;r++){const a=5.62-r*.155;e.push(_e(a>4.6?"chest":a>4?"spine":"hips",[0,a,a>4.55?-.27+Math.abs(a-5.05)*.1:-.17],[.04,.05,.065],.06))}for(const r of[-1,1]){const a=r<0?"L":"R";e.push(_e(`arm${a}`,[zt(r,.56),5.5,0],[.155,.165,.15],.1),pe(`arm${a}`,[zt(r,.57),5.5,0],[zt(r,.76),3.92,-.1],.105,.068,.06),_e(`fore${a}`,[zt(r,.76),3.92,-.11],[.092,.11,.095],.06),pe(`fore${a}`,[zt(r,.76),3.92,-.1],[zt(r,.775),3.2,0],.086,.07,.05),pe(`fore${a}`,[zt(r,.775),3.2,0],[zt(r,.8),2.14,.14],.066,.05,.05),_e(`hand${a}`,[zt(r,.805),1.96,.17],[.06,.17,.11],.06),pe(`thigh${a}`,[zt(r,.22),3.62,0],[zt(r,.33),1.92,.1],.14,.082,.1),_e(`shin${a}`,[zt(r,.33),1.93,.13],[.1,.125,.095],.06),pe(`shin${a}`,[zt(r,.33),1.92,.1],[zt(r,.345),1.2,0],.092,.08,.06),pe(`shin${a}`,[zt(r,.345),1.2,0],[zt(r,.36),.18,-.06],.074,.056,.06),pe(`foot${a}`,[zt(r,.36),.12,-.1],[zt(r,.385),.055,.4],.088,.062,.07))}const n=(r,a,l)=>{const c=ne(r*2.4,a*2,l*2.4),h=ne(r*14,a*1.8,l*14);let u=qe([.4,.255,.185],[.21,.12,.095],jt(-.4,.4,c));return u=qe(u,[.075,.04,.034],jt(.1,.55,h)*.8),u=qe(u,[.055,.04,.032],jt(1.4,.1,a)*.7),[...u,0,.95,1]};t.flesh(e,[-1,-.02,-.42],[1,7,.5],.045,n,{soft:.22,detail:(r,a,l)=>{let c=Math.sin(Math.atan2(l,r)*7+ne(r*2,a*.9,l*2)*5)*.01+ne(r*5,a*3,l*5)*.014;return a>4.5&&a<5.42&&Math.abs(r)<.5&&(c+=-Math.cos((a-Math.abs(r)*.35)*48)*.024*jt(.03,.14,Math.abs(r))*jt(4.5,4.65,a)),c}});for(let r=0;r<5;r++){const a=r*1.27,l=[];for(let c=0;c<=9;c++){const h=c/9,u=a+h*(r%2?3.4:-2.8),f=ue(.2,.115,jt(0,.35,h))+Math.sin(h*Math.PI*3+r)*.018;l.push([Math.cos(u)*f,5.55+h*1.28,-.02+h*.05+Math.sin(u)*f,.019])}t.part(we(l,{sides:6}),"neck",[.03,.026,.025,0,.5,.2])}const o=(r,a,l)=>{const c=ne(r*5,a*5,l*5)+ne(r*15,a*15,l*15)*.4;return[...qe([.215,.205,.175],[.15,.058,.026],jt(-.25,.35,c)),0,ue(.55,.95,jt(-.2,.4,c)),.25]};[{bell:.46,len:.98,m:new ee().compose(new G(-.1,7.1,.1),new Wn().setFromEuler(new an(.1,-.42,.06)),new G(1,1,1))},{bell:.4,len:.9,m:new ee().compose(new G(.12,6.78,.06),new Wn().setFromEuler(new an(-.06,.62,-.05)),new G(1,1,1))}].forEach(({bell:r,len:a,m:l},c)=>{const h=l.clone().invert(),u=new G;t.part(J_(r,a,c*9).applyMatrix4(l),"head",(f,d,m,v,p,g)=>{u.set(f,d,m).applyMatrix4(h);const y=new G(v,p,g).transformDirection(h);if(!(y.x*u.x+y.y*u.y<0||u.z<a*.14))return o(f,d,m);const _=jt(a,a*.25,u.z);return[ue(.16,.24,_),ue(.045,.012,_),ue(.03,.008,_),_*.55,.32,.4]});for(let f=0;f<18;f++){const d=f/18*Math.PI*2+c,m=r*.9,v=.085+f*5%4*.022,p=_l([Math.cos(d)*m,Math.sin(d)*m,a-.035],[Math.cos(d)*(m-v),Math.sin(d)*(m-v),a+.02],.017);t.part(p.applyMatrix4(l),"head",[.5,.43,.29,0,.4,0])}t.part(ce(new mn(r*1.01,.018,7,34),0,0,a).applyMatrix4(l),"head",o)}),t.part(Un([ce(new fe(.135,.15,.72,14),0,6.96,.03),ce(new fe(.165,.165,.05,14),0,6.66,.03),ce(new fe(.165,.165,.05,14),0,7.3,.03),ce(new fe(.01,.022,.62,6),.03,7.6,0,.05,0,-.1)]),"head",o);for(const r of[-1,1]){const a=r<0?"L":"R",l=(c,h)=>{const u=jt(1.55,1.05,h);return[ue(.24,.035,u),ue(.14,.026,u),ue(.105,.022,u),0,ue(.9,.4,u),ue(.6,0,u)]};for(let c=0;c<4;c++){const h=.09+c*.06,u=[.8,.98,.95,.76][c],f=zt(r,.805),d=(c-1.5)*.07;t.part(Hn([[f,1.9,h,.036],[f+zt(r,.05),1.86-u*.38,h+d*.6+.03,.03],[f+zt(r,.02),1.86-u*.7,h+d+.04,.024],[f-zt(r,.07),1.86-u,h+d+.1,.003]]),`hand${a}`,l)}t.part(Hn([[zt(r,.79),2.02,.24,.034],[zt(r,.74),1.82,.4,.027],[zt(r,.69),1.56,.45,.003]]),`hand${a}`,l);for(let c=0;c<3;c++){const h=(c-1)*.075;t.part(Hn([[zt(r,.385)+h*.7,.07,.36,.045],[zt(r,.395)+h*1.3,.09,.52,.036],[zt(r,.4)+h*1.6,.012,.7,.004]]),`foot${a}`,[.055,.036,.03,0,.7,.3])}}return t.build()}function tM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.2,o*.34),c=e*(s?3.1:1.7);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.1*l-(r?.18:0),i.hips.rotation.set(0,Math.sin(c)*.06*l,0),i.spine.rotation.set(r?.32:a?-.2:s?.16:.08,0,Math.sin(c)*.04*l),i.chest.rotation.set(r?.26:.06+Math.sin(e*.9)*.015,Math.sin(c)*.05*l,0),i.neck.rotation.set(r?.1:-.08+Math.sin(e*.5)*.05,0,Math.sin(e*.37)*.07),r?i.head.rotation.set(.45+Math.sin(e*30)*.03,Math.sin(e*27)*.04,0):a?i.head.rotation.set(-.3,Math.sin(e*10)*.4,.3):i.head.rotation.set(s?.28:.1,Math.sin(e*(s?1.4:.42))*(s?.35:1.25),Math.sin(e*.61)*.14);for(const h of[-1,1]){const u=h<0?"L":"R",f=c+(h<0?0:Math.PI);i[`thigh${u}`].rotation.set(-Math.sin(f)*.46*l-(r?.22:0),0,0),i[`shin${u}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.8*l+(r?.36:0),0,0),i[`foot${u}`].rotation.set(Math.sin(f)*.16*l-(r?.14:0),0,0),r?(i[`arm${u}`].rotation.set(-1.25,0,h*.42),i[`fore${u}`].rotation.set(-.55,0,-h*.22),i[`hand${u}`].rotation.set(-.35,0,0)):(i[`arm${u}`].rotation.set(Math.sin(f)*.3*l-(s?.3:.04)-(a?.4:0),0,h*(a?.5:.05)),i[`fore${u}`].rotation.set(-.16-Math.max(0,-Math.sin(f))*.25*l,0,0),i[`hand${u}`].rotation.set(-.1+Math.sin(e*.8+h)*.07,0,0))}t.uGlow.value=r?9:s?3+Math.sin(e*6)*1.2:.6}function eM(){return Rs({root:[0,0,0,null],hips:[0,.86,0,"root"],chest:[0,1.34,0,"hips"],neck:[0,1.58,.05,"chest"],head:[0,1.7,.11,"neck"],...lr([["arm",.21,1.5,.01,"chest"],["fore",.33,1.1,0,"arm*"],["hand",.33,.7,.14,"fore*"]])})}function nM(i){const t=ao(i),e=(s,r,a,l,c,h)=>{const f=.026*(1+ne(s*6,r*3,a*6)*.5)*ue(.55,1,jt(0,.6,r)),d=jt(.45,.02,r)*.02;return[f+d,f*.94+d*.72,f*.98+d*.5,0,1,1,jt(.75,.05,r)*.9]},n=(s,r)=>{const a=jt(.75,1.3,r),l=jt(.65,.15,r);return[["chest",a],["hips",(1-a)*(1-l)+.001],["root",(1-a)*l]]};t.part(Nu([[1.6,.1,.09,.02],[1.53,.235,.15,0],[1.36,.265,.175,-.01],[1,.245,.185,-.01],[.55,.33,.27,-.03],[.02,.47,.4,-.05]],{folds:8,depth:.05,tear:.42,seed:3,rows:34,seg:84}),n,e),t.part(Nu([[1.63,.105,.095,.02],[1.55,.262,.172,0],[1.34,.318,.21,-.01],[1.05,.33,.235,-.02]],{folds:11,depth:.03,tear:.24,seed:8,rows:18,seg:84}),n,(s,r,a)=>{const l=.034*(1+ne(s*7,r*4,a*7)*.45);return[l,l*.93,l*.95,0,1,1,jt(1.35,1.05,r)*.35]}),t.flesh([_e("head",[0,1.755,.035],[.17,.205,.185],.04),pe("head",[0,1.86,-.03],[0,1.8,-.22],.11,.03,.1),pe("neck",[0,1.6,.02],[0,1.52,0],.125,.15,.08),Cn([0,1.735,.19],[.128,.168,.19],.02)],[-.25,1.46,-.28],[.25,2.02,.28],.0155,(s,r,a)=>{const l=e(s,r+1,a),c=jt(.142,.118,Math.hypot(s/1,(r-1.735)/1.31))*jt(0,.05,a);return[l[0]*ue(1.2,.25,c),l[1]*ue(1.2,.25,c),l[2]*ue(1.2,.25,c),0,1,1,0]},{soft:.08,detail:(s,r,a)=>Math.sin(r*34+ne(s*5,r*4,a*5)*6)*.0045+ne(s*9,r*9,a*9)*.006});const o=s=>1.628+s*s*7.4;t.flesh([_e("head",[0,1.745,.08],[.093,.128,.1],.03),_e("head",[0,1.655,.108],[.066,.068,.07],.05),_e("head",[0,1.725,.18],[.01,.03,.012],.03),_e("head",[-.052,1.705,.148],[.024,.02,.022],.03),_e("head",[.052,1.705,.148],[.024,.02,.022],.03),Cn([-.037,1.772,.182],[.023,.021,.034],.014),Cn([.037,1.772,.182],[.023,.021,.034],.014),wa(on.fn((s,r,a)=>Math.max(Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.082)**2)),Math.abs(s)-.082,.085-a),0,.006,!0),"root")],[-.13,1.56,-.04],[.13,1.9,.22],.0078,(s,r,a)=>{const l=Math.exp(-(((Math.abs(s)-.037)/.026)**2)-((r-1.772)/.025)**2)*jt(.1,.14,a),c=jt(.02,0,Math.abs(r-o(s))-.029*Math.sqrt(Math.max(0,1-(s/.084)**2)))*jt(.094,.08,Math.abs(s)),h=jt(.035,0,Math.abs(ne(s*22+3,r*16,4.4)))*.55;let u=qe([.66,.645,.6],[.4,.36,.34],jt(0,.6,ne(s*14,r*14,a*14)));return u=qe(u,[.1,.05,.05],h),u=qe(u,[.02,.008,.008],Math.min(1,l*1.4)),u=qe(u,[.085,.004,.005],Math.min(1,c*1.1)),[...u,.03*(1-l)*(1-c),c>.4?.3:.42,0]},{soft:.03});for(const s of[-1,1])t.part(ce(new hi(.007,10,8),zt(s,.037),1.771,.158),"head",[1,.95,.85,6,.2,0]);for(const s of[1,-1])for(let r=0;r<15;r++){const a=ne(r*3.7,s*5.1,2.2),l=(r-7)*.0106+a*.0018,c=.029*Math.sqrt(Math.max(0,1-(l/.083)**2))*(.94+a*.22)-.001,h=.158-l*l*7.5-(s<0?.005:0),u=new fe(s>0?.0054:.0034,s>0?.0034:.0054,c,7,1);t.part(ce(u,l,o(l)+s*(c/2+6e-4),h,0,0,l*5+a*.16),"head",[.66+a*.1,.56+a*.1,.36+a*.08,.3,.25,0])}for(const s of[-1,1]){const r=s<0?"L":"R",a=Jh(i,[`arm${r}`,`fore${r}`,`hand${r}`]);t.part(we([[zt(s,.17),1.5,0,.08],[zt(s,.27),1.32,-.01,.078],[zt(s,.33),1.1,0,.074],[zt(s,.335),.94,.05,.084],[zt(s,.335),.8,.11,.1]],{sides:14,cap:!1,smooth:3}),a,e);const l=(c,h)=>{const u=jt(.62,.36,h);return[ue(.46,.05,u),ue(.42,.036,u),ue(.38,.032,u),0,ue(.6,.3,u),0]};t.part(Hn([[zt(s,.332),.98,.04,.026],[zt(s,.333),.78,.115,.019],[zt(s,.332),.69,.145,.028],[zt(s,.332),.62,.165,.022]],9),`hand${r}`,l);for(let c=0;c<5;c++){const h=c===4,u=h?.185:.125+c*.02,f=h?.17:[.25,.31,.32,.27][c],d=h?.69:.64,m=zt(s,.332),v=(c-1.5)*.02;t.part(Hn([[m,d,u,.0105],[m+zt(s,.018),d-f*.36,u+v*.6+(h?.05:.012),.0085],[m+zt(s,.006),d-f*.68,u+v+(h?.06:.03),.0066],[m-zt(s,.028),d-f,u+v+.055,.001]],6),`hand${r}`,l)}}return t.build()}function iM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.max(0,Math.sin(e*2.7)),c=l*l*Math.sin(e*(s||r?31:17)),h=Math.min(.3,o*.07);i.root.position.y=Math.sin(e*1.9)*.035+.03,i.hips.rotation.set(a?-.28:r?.16:h,Math.sin(e*1.3)*.05,c*.03),i.chest.rotation.set(r?.2:.1+h*.6,0,c*.06),i.neck.rotation.set(r?-.3:-.1-h,c*.1,0),i.head.rotation.set(a?-.35:0,c*.12,Math.sin(e*.63)*.34+c*.22);for(const u of[-1,1]){const f=u<0?"L":"R";if(r)i[`arm${f}`].rotation.set(-1.75+Math.sin(e*19+u)*.06,0,u*.55),i[`fore${f}`].rotation.set(-.55,0,-u*.25),i[`hand${f}`].rotation.set(-.5,0,0);else{const d=s?-1.1:a?-.5:-.12;i[`arm${f}`].rotation.set(d+Math.sin(e*(s?7:1.6)+u)*.1,0,u*(a?.6:.08)),i[`fore${f}`].rotation.set(s?-.45:-.3,0,0),i[`hand${f}`].rotation.set(-.15+c*.2,0,0)}}t.uGlow.value=r?2.4:s?1.6:1}function oM(){return Rs({root:[0,0,0,null],hips:[0,.96,0,"root"],spine:[0,1.16,0,"hips"],chest:[0,1.38,0,"spine"],neck:[0,1.6,.02,"chest"],head:[0,1.7,.05,"neck"],...lr([["arm",.215,1.52,0,"chest"],["fore",.285,1.2,-.02,"arm*"],["hand",.305,.9,.05,"fore*"],["thigh",.1,.94,0,"hips"],["shin",.115,.5,.02,"thigh*"],["foot",.12,.09,-.02,"shin*"]])})}function sM(i){const t=ao(i),e=[_e("chest",[0,1.38,0],[.205,.22,.142],.06),pe("chest",[-.18,1.515,-.005],[.18,1.515,-.005],.08,.08,.12),pe("spine",[0,1.26,0],[0,1.04,0],.16,.158,.1),_e("hips",[0,.955,0],[.172,.085,.135],.05),_e("hips",[0,.885,0],[.15,.085,.12],.04)];for(const l of[-1,1]){const c=l<0?"L":"R";e.push(pe(`arm${c}`,[zt(l,.215),1.505,0],[zt(l,.285),1.2,-.02],.074,.06,.05),pe(`fore${c}`,[zt(l,.285),1.2,-.02],[zt(l,.303),.955,.038],.06,.052,.03),pe(`thigh${c}`,[zt(l,.096),.9,0],[zt(l,.115),.5,.02],.086,.064,.03),pe(`shin${c}`,[zt(l,.115),.5,.02],[zt(l,.12),.12,-.015],.064,.064,.03),_e(`foot${c}`,[zt(l,.125),.058,.055],[.052,.058,.142],.025))}t.flesh(e,[-.45,-.02,-.26],[.45,1.64,.28],.0165,(l,c,h)=>{const u=1+ne(l*6,c*5,h*6)*.35,f=jt(.12,.45,ne(l*5+9,c*5,h*5))*jt(0,.08,h)*jt(.85,1.15,c);if(c<.115)return[.018*u,.015*u,.013*u,0,.6,.4];if(c<.955&&Math.abs(l)<.24)return[.02*u,.026*u,.042*u,0,.95,1];const d=h>.05&&Math.abs(l)<.006?3:1,m=[.036*u*d,.036*u*d,.04*u*d];return[...qe(m,[.03,.0024,.0024],f),0,ue(1,.4,f),1]},{soft:.07,detail:(l,c,h)=>{const u=Math.exp(-(((c-1.18)/.13)**2))*jt(.2,.25,Math.abs(l))+Math.exp(-(((c-.5)/.14)**2))+Math.exp(-(((c-.16)/.07)**2))+Math.exp(-(((c-1.02)/.08)**2))*.8+.18;return Math.sin(c*62+ne(l*8,c*6,h*8)*5.5)*.0062*u+ne(l*9,c*7,h*9)*.005}}),t.flesh([_e("head",[0,1.745,0],[.15,.18,.165],.04),pe("head",[0,1.8,-.06],[0,1.72,-.17],.105,.05,.08),pe("neck",[0,1.62,0],[0,1.53,0],.135,.165,.08),Cn([0,1.715,.18],[.112,.146,.165],.018)],[-.24,1.44,-.26],[.24,1.98,.22],.015,(l,c,h)=>{const u=1+ne(l*7,c*7,h*7)*.3,f=jt(.122,.1,Math.hypot(l,(c-1.715)/1.3))*jt(-.01,.04,h),d=.036*u*ue(1,.2,f);return[d,d,d*1.1,0,1,1]},{soft:.07,detail:(l,c,h)=>Math.sin(c*40+ne(l*6,c*5,h*6)*6)*.004+ne(l*9,c*9,h*9)*.005});const n=(l,c)=>Math.exp(-(((Math.abs(l)-.036)/.024)**2)-((c-1.742)/.026)**2),o=(l,c)=>{let h=0;for(const[u,f,d]of[[.03,.006,1.612],[.041,.0075,1.575],[.051,.005,1.655]]){const m=u+Math.sin(c*60+u*900)*.0018;h=Math.max(h,jt(f,f*.4,Math.abs(Math.abs(l+(l>0?.003:0))-m))*jt(d-.004,d+.006,c)*jt(1.752,1.735,c))}return h};t.flesh([_e("head",[0,1.725,.048],[.088,.12,.09],.02),_e("head",[0,1.645,.07],[.06,.058,.064],.05),_e("head",[0,1.715,.142],[.01,.032,.014],.03),pe("head",[-.062,1.782,.11],[.062,1.782,.11],.012,.012,.03),Cn([-.036,1.742,.15],[.022,.021,.046],.01),Cn([.036,1.742,.15],[.022,.021,.046],.01)],[-.12,1.56,-.05],[.12,1.87,.2],.0085,(l,c,h)=>{const u=Math.min(1,n(l,c)*1.7*jt(.05,.09,h)+o(l,c)*jt(.04,.07,h)),f=jt(.12,.42,ne(l*20,c*20,h*20)),d=qe([.03,.085,.31],[.06,.115,.225],f);return[...qe(d,[.004,.004,.005],u),.1*(1-u),ue(.4,.1,u),0]},{soft:.03,detail:(l,c,h)=>h>.05?-o(l,c)*.004:0});for(const l of[-1,1]){const c=l<0?"L":"R",h=[.022,.018,.017,0,.55,.3];t.part(Hn([[zt(l,.303),.965,.036,.034],[zt(l,.305),.9,.052,.036],[zt(l,.306),.845,.064,.036],[zt(l,.306),.815,.068,.022]],10),`hand${c}`,h);for(let u=0;u<4;u++){const f=.036+u*.0185,d=l>0?1:.35;t.part(Hn([[zt(l,.31),.835,f,.0125],[zt(l,.316-d*.002),.785,f+.004,.0115],[zt(l,.3-d*.016),.758+d*.012,f+.008,.0105],[zt(l,.284-d*.012),.748+d*.042,f+.01,.007]],7),`hand${c}`,h)}t.part(Hn([[zt(l,.296),.875,.09,.013],[zt(l,.284),.835,.112,.012],[zt(l,.276),.8,.106,.008]],7),`hand${c}`,h)}const s=new ql;s.moveTo(-.02,0),s.lineTo(-.03,.3),s.quadraticCurveTo(-.032,.47,-.12,.535),s.quadraticCurveTo(.012,.53,.03,.34),s.lineTo(.024,.2),s.lineTo(.03,.17),s.lineTo(.022,0);const r=new ga(s,{depth:.004,bevelEnabled:!0,bevelThickness:.003,bevelSize:.007,bevelSegments:2,curveSegments:10});r.translate(0,.075,-.002);const a=new ee().compose(new G(.29,.8,.066),new Wn().setFromEuler(new an(Math.PI*.6,Math.PI/2,0,"XYZ")),new G(1,1,1));return t.part(r.applyMatrix4(a),"handR",(l,c,h)=>{const u=ne(l*30,c*26,h*26);return[...qe([.3,.31,.32],[.115,.04,.018],jt(-.15,.45,u+jt(.45,.15,h)*.4)),0,ue(.22,.7,jt(-.1,.4,u)),0]}),t.part(new ar(.0145,.16,4,10).applyMatrix4(a),"handR",[.05,.03,.018,0,.7,.4]),t.build()}function rM(i,t,e,n,o){const s=n==="CHASE",r=n==="WINDUP"||n==="ATTACK",a=n==="STAGGERED",l=Math.min(1.3,o*.36),c=e*(s?7.6:3.4);i.hips.position.y=i.hips.userData.rest.y+Math.sin(c*2)*.022*l-.015,i.hips.rotation.set(0,Math.sin(c)*.08*l,0),i.spine.rotation.set(a?-.22:s?.24:.1,Math.sin(c)*-.06*l+(r?.35:0),0),i.chest.rotation.set(s?.14:.1+Math.sin(e*1.5)*.015,r?.25:0,0),i.neck.rotation.set(s?-.26:-.02,r?-.45:0,0),i.head.rotation.set(a?-.3:.05,Math.sin(e*.7)*.12,.26+Math.sin(e*.52)*.12);for(const h of[-1,1]){const u=h<0?"L":"R",f=c+(h<0?0:Math.PI);i[`thigh${u}`].rotation.set(-Math.sin(f)*.52*l-.05,0,0),i[`shin${u}`].rotation.set(Math.max(0,Math.sin(f+1.9))*.95*l+.1,0,0),i[`foot${u}`].rotation.set(Math.sin(f)*.18*l-.05,0,0);const d=Math.sin(f)*.34*l;i[`arm${u}`].rotation.set(d-.05,0,h*(a?.6:.1)),i[`fore${u}`].rotation.set(-.28-Math.max(0,-d)*.6,0,0),i[`hand${u}`].rotation.set(0,0,0)}r?(i.armR.rotation.set(-2.55+Math.sin(e*21)*.03,0,.35),i.foreR.rotation.set(-.75,0,0),i.armL.rotation.set(-.95,0,-.35),i.foreL.rotation.set(-.5,0,0)):s&&(i.armR.rotation.x=-.55+Math.sin(c)*.2,i.foreR.rotation.x=-.85),t.uGlow.value=r?3:s?1.8:1}const Fu={slender:{rig:W_,sculpt:X_,anim:Y_,surface:"cloth",triplanar:2.6,bound:[1.75,3]},rake:{rig:Z_,sculpt:$_,anim:j_,surface:"skin",triplanar:2.2,bound:[.8,1.7]},siren:{rig:K_,sculpt:Q_,anim:tM,surface:"flesh",triplanar:.75,bound:[3.8,5.2]},smile:{rig:eM,sculpt:nM,anim:iM,surface:"cloth",triplanar:2.2,bound:[1,1.7]},eyeless:{rig:oM,sculpt:sM,anim:rM,surface:"cloth",triplanar:2.8,bound:[1,1.8]}},p0={};function tf(i){const t=Fu[i]?i:"rake",e=Fu[t];if(!p0[t]){const v=e.rig();p0[t]={skel:v,geometry:e.sculpt(v)}}const{skel:n,geometry:o}=p0[t],s=xl(e.surface,{triplanar:e.triplanar}),r=s.userData.u,a=new Qn,l=new sx(o,s),{bones:c,by:h}=n.instantiate();l.add(c[0]),l.updateMatrixWorld(!0),l.bind(new Fl(c)),l.boundingSphere=new qn(new G(0,e.bound[0],0),e.bound[1]),l.receiveShadow=!0,l.name=`creature-${t}`,a.add(l);const u=v=>p=>{v.value=Math.max(0,Math.min(1,p))};let f=0,d=-1;const m={speed:0};return{root:a,parts:h,animate(v,p,g,y=.016){m.speed=G_(m.speed,g||0,1-Math.exp(-Math.min(.2,y)*6)),d<0&&(m.speed=g||0),d=v,e.anim(h,r,v,p,m.speed)},setReveal:u(r.uReveal),setHitFlash:u(r.uHit),setWindup:u(r.uWind2),setShadow(v){f!==v&&(l.castShadow=f=v)}}}const Ml=4,ef=148,Mo=Math.ceil(ef*2/Ml);function aM(i){let t=[],e=new Int32Array(0),n=1,o=null;const s=u=>Math.min(Mo-1,Math.max(0,Math.floor((u+ef)/Ml)));function r(){const u=i.colliders,f=`${u.length}|${u[u.length-1]?.x??0}`;if(f!==o){o=f,t=Array.from({length:Mo*Mo},()=>[]),e=new Int32Array(u.length);for(let d=0;d<u.length;d++){const m=u[d],v=m.type==="box";if(v&&(m.maxX-m.minX>60||m.maxZ-m.minZ>60))continue;const p=s(v?m.minX:m.x-m.r),g=s(v?m.maxX:m.x+m.r),y=s(v?m.minZ:m.z-m.r),S=s(v?m.maxZ:m.z+m.r);for(let _=y;_<=S;_++)for(let L=p;L<=g;L++)t[_*Mo+L].push(d)}}}function a(u,f,d=1){const m=i.colliders,v=s(u.x-f-1.2),p=s(u.x+f+1.2),g=s(u.z-f-1.2),y=s(u.z+f+1.2);n++;for(let S=g;S<=y;S++)for(let _=v;_<=p;_++){const L=t[S*Mo+_];for(let C=0;C<L.length;C++){const R=L[C];if(e[R]===n)continue;e[R]=n;const T=m[R];if(T.type==="box"){const E=Math.min(T.maxX,Math.max(T.minX,u.x)),w=Math.min(T.maxZ,Math.max(T.minZ,u.z)),U=u.x-E,Y=u.z-w,k=U*U+Y*Y;if(k>=f*f)continue;if(k>1e-6){const Z=Math.sqrt(k);u.x+=U/Z*(f-Z),u.z+=Y/Z*(f-Z)}else{const Z=u.x-T.minX,it=T.maxX-u.x,F=u.z-T.minZ,mt=T.maxZ-u.z,q=Math.min(Z,it,F,mt);q===Z?u.x=T.minX-f:q===it?u.x=T.maxX+f:q===F?u.z=T.minZ-f:u.z=T.maxZ+f}}else{const E=f*d+T.r,w=u.x-T.x,U=u.z-T.z,Y=w*w+U*U;if(Y>=E*E)continue;const k=Math.sqrt(Y);k>1e-4?(u.x+=w/k*(E-k),u.z+=U/k*(E-k)):u.x+=E}}}}function l(u,f,d,m,v=.16,p=0){const g=i.colliders,y=d-u,S=m-f,_=Math.hypot(y,S);if(_<.01)return!1;const L=Math.ceil(_/(Ml*.5));n++;let C=-1;for(let R=0;R<=L;R++){const T=R/L,E=s(f+S*T)*Mo+s(u+y*T);if(E===C)continue;C=E;const w=t[E];for(let U=0;U<w.length;U++){const Y=w[U];if(e[Y]===n)continue;e[Y]=n;const k=g[Y];if(k.type==="box"){let Z=0,it=1;for(let F=0;F<2;F++){const mt=F?f:u,q=F?S:y,ot=(F?k.minZ:k.minX)-p,Tt=(F?k.maxZ:k.maxX)+p;if(Math.abs(q)<1e-6)(mt<ot||mt>Tt)&&(it=-1);else{const P=(ot-mt)/q,X=(Tt-mt)/q;Z=Math.max(Z,Math.min(P,X)),it=Math.min(it,Math.max(P,X))}}if(Z<it)return!0}else if(k.r>=v){const Z=((k.x-u)*y+(k.z-f)*S)/(_*_);if(Z<=0||Z>=1)continue;const it=u+y*Z-k.x,F=f+S*Z-k.z,mt=k.r+p;if(it*it+F*F<mt*mt)return!0}}}return!1}function c(u,f,d,m,v=.26){const p=Math.hypot(d-u,m-f)||1,g=-(m-f)/p*v,y=(d-u)/p*v;let S=0;return l(u,f,d,m)||S++,l(u,f,d+g,m+y)||S++,l(u,f,d-g,m-y)||S++,S/3}function h(u,f,d,m=.2,v=null){const p=i.colliders;let g=null,y=d;const S=s(u-d),_=s(u+d),L=s(f-d),C=s(f+d);for(let R=L;R<=C;R++)for(let T=S;T<=_;T++){const E=t[R*Mo+T];for(let w=0;w<E.length;w++){const U=p[E[w]];if(U.type==="box"||U.r<m||U.r>1.2)continue;const Y=Math.hypot(U.x-u,U.z-f);Y<y&&(!v||v(U))&&(y=Y,g=U)}}return g}return r(),{sync:r,push:a,blocked:l,exposure:c,cover:h}}function lM(i=90,t=1.3){const e=new Float32Array(i),n=new Float32Array(i),o=new Float32Array(i).fill(-1e9);let s=0,r=0,a=1e9,l=1e9;return{drop(c,h,u,f){Math.hypot(c-a,h-l)<t||(a=c,l=h,e[s%i]=c,n[s%i]=h,o[s%i]=f?u-24:u,s++,r=Math.min(i,r+1))},find(c,h,u,f,d){for(let m=s-1;m>=s-r;m--){const v=m%i;if(!(u-o[v]>d)&&Math.hypot(e[v]-c,n[v]-h)<f)return m}return-1},has:c=>c>=s-r&&c<s,x:c=>e[c%i],z:c=>n[c%i],clear(){s=r=0,a=l=1e9,o.fill(-1e9)}}}const ks=(i,t,e)=>Math.max(t,Math.min(e,i));function cM(){const i={phase:"build",dread:0,hunt:0,timer:0,quiet:0,hunters:0,maxHunters:1,lastType:"",grace:70,habits:{cabin:0,parry:0,dark:0,still:0}},{habits:t}=i;function e(){i.phase="build",i.dread=i.hunt=i.timer=i.quiet=i.hunters=0,i.lastType="",i.grace=70,t.cabin=t.parry=t.dark=t.still=0}function n(s){const{dt:r}=s,a=s.shards/10;i.grace>0&&(i.grace-=r),i.maxHunters=i.grace>0?0:s.finale?5:s.shards>=7?3:s.shards>=3?2:1,i.hunters=s.hunters,i.timer+=r,t.cabin=ks(t.cabin+(s.inCabin?r/40:-r/240),0,1),t.dark=ks(t.dark+(s.lightOn?-r/90:r/70),0,1),t.still=ks(t.still+(s.still?r/60:-r/120),0,1);let l=!1;s.finale?i.phase="peak":i.phase==="peak"?(s.hunters===0&&i.timer>4||i.timer>40+a*30)&&o("rest"):i.phase==="rest"?i.timer>32-a*16+(s.hurt?14:0)?o("build"):s.hunters>0&&i.timer>10&&o("peak"):(s.hunters>0&&o("peak"),i.quiet=s.nearest>26&&!s.inCabin?i.quiet+r:Math.max(0,i.quiet-r*.5),s.elapsed>50&&i.quiet>46-a*24&&(i.quiet=0,l=!0));const c=ks(1-(s.nearest-6)/26,0,1),h=s.hunters>0?1:i.phase==="rest"?c*.35:Math.max(c*.75,ks(i.quiet/60,0,.45));return i.dread+=(h-i.dread)*Math.min(1,r*(h>i.dread?.9:.25)),i.hunt+=((s.hunters>0?1:0)-i.hunt)*Math.min(1,r*(s.hunters>0?2.5:.5)),l}function o(s){i.phase=s,i.timer=0,i.quiet=0}return Object.assign(i,{update:n,reset:e,turn:o})}const Re=Et.WORLD_HALF-4.5,jn=Et.CABIN_POS?.x,Kn=Et.CABIN_POS?.z,js=Et.SPAWN_POS?.x,Ks=Et.SPAWN_POS?.z,m0=jn-4.25,g0=jn+4.25,v0=Kn-3.75,x0=Kn+3.75,uM={slender:"Você olhou tempo demais.",rake:"Ele já estava embaixo de você.",siren:"A voz parecia de alguém que você conhecia.",smile:"Ele ouviu você correndo.",eyeless:"Ele não precisa enxergar."},hM={slender:{name:"O Homem Esguio",height:3.4,radius:.55,hp:100,patrolSpeed:1.5,stalkSpeed:2.35,chaseSpeed:3.85,fleeSpeed:5.8,sight:44,hearing:.7,memory:9,attackReach:2.35,windupDuration:.85,attackCooldown:2.2,damage:18,maxVisibleDist:138},rake:{name:"O Rastreador Pálido",height:1.35,radius:.62,hp:80,patrolSpeed:2.2,stalkSpeed:3.6,chaseSpeed:5.65,fleeSpeed:7.4,sight:34,hearing:1,memory:5,attackReach:2.2,windupDuration:.65,attackCooldown:1.65,damage:14,maxVisibleDist:120},siren:{name:"Titã das Sirenes",height:7.5,radius:1.05,hp:160,patrolSpeed:1.65,stalkSpeed:2.3,chaseSpeed:3.55,fleeSpeed:4.8,sight:58,hearing:.9,memory:7,thin:.3,attackReach:3.1,windupDuration:.95,attackCooldown:2.45,damage:24,maxVisibleDist:170},smile:{name:"O Sorridente",height:2.05,radius:.5,hp:75,patrolSpeed:1.9,stalkSpeed:3.2,chaseSpeed:5.2,fleeSpeed:6.8,sight:30,hearing:1.55,memory:5,attackReach:2.05,windupDuration:.6,attackCooldown:1.6,damage:13,maxVisibleDist:120},eyeless:{name:"Observador sem Olhos",height:2.15,radius:.52,hp:90,patrolSpeed:1.75,stalkSpeed:2.8,chaseSpeed:4.75,fleeSpeed:6.2,sight:0,hearing:1.3,memory:4.5,attackReach:2.15,windupDuration:.72,attackCooldown:1.85,damage:16,maxVisibleDist:125}},ts=[{id:"slender_0",type:"slender",x:-42,z:4},{id:"slender_1",type:"slender",x:48,z:-48},{id:"slender_2",type:"slender",x:-72,z:-62},{id:"rake_0",type:"rake",x:46,z:28},{id:"rake_1",type:"rake",x:-54,z:-22},{id:"rake_2",type:"rake",x:22,z:-88},{id:"siren_0",type:"siren",x:-66,z:22},{id:"siren_1",type:"siren",x:74,z:-68},{id:"smile_0",type:"smile",x:-28,z:76},{id:"smile_1",type:"smile",x:56,z:62},{id:"smile_2",type:"smile",x:-18,z:-58},{id:"eyeless_0",type:"eyeless",x:42,z:-8},{id:"eyeless_1",type:"eyeless",x:-84,z:62}],ke=(i,t,e)=>i<t?t:i>e?e:i,_0=(i,t,e)=>i+(t-i)*e,fs=Math.PI*2,fM=i=>i-fs*Math.round(i/fs),Ou=(i,t,e)=>i+fM(t-i)*ke(e,0,1);function qr(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const Vu=[0,.42,-.42,.85,-.85,1.35,-1.35,1.9],dM={eyeless_0:"pai",eyeless_1:"mae"};function ku(i,t){let e=i,n=t;const o=e-js,s=n-Ks,r=Math.hypot(o,s);if(r<40){const h=r>.001?1/r:1,u=r>.001?o*h:1,f=r>.001?s*h:0;e=js+u*42,n=Ks+f*42}const a=e-jn,l=n-Kn,c=Math.hypot(a,l);if(c<26){const h=c>.001?1/c:1,u=c>.001?a*h:1,f=c>.001?l*h:0;e=jn+u*28,n=Kn+f*28}return{x:ke(e,-Re,Re),z:ke(n,-Re,Re)}}function pM(i,t,e){const n=[],o=aM(t),s=lM(),r=cM(),a=[],l=[],c=[],h=(x,z)=>t.getHeightAt(x,z),u={x:0,z:0,fx:0,fz:-1,vx:0,vz:0,speed:0,noise:0,light:!1,lit:!1,seen:0,cabin:!1,crouch:!1,still:0,clock:0};function f(x){const z=x.radius;if(x.x=ke(x.x,-Re+z,Re-z),x.z=ke(x.z,-Re+z,Re-z),x.x>m0-z&&x.x<g0+z&&x.z>v0-z&&x.z<x0+z){const W=x.x-(m0-z),nt=g0+z-x.x,et=x.z-(v0-z),lt=x0+z-x.z,Mt=Math.min(W,nt,et,lt);Mt===W?x.x=m0-z:Mt===nt?x.x=g0+z:Mt===et?x.z=v0-z:x.z=x0+z}o.push(x,z,x._spec.thin??1)}const d=x=>qr(x._seed+++u.clock*.37);function m(x){const z=d(x)*fs,W=10+d(x)*20;let nt=ke(x._homeX+Math.cos(z)*W,-Re+6,Re-6),et=ke(x._homeZ+Math.sin(z)*W,-Re+6,Re-6);if(Math.hypot(nt-jn,et-Kn)<16){const lt=Math.atan2(et-Kn,nt-jn);nt=jn+Math.cos(lt)*18,et=Kn+Math.sin(lt)*18}x._goalX=nt,x._goalZ=et,x._wait=1+d(x)*2.6}function v(x,z,W=0){x.state!==z&&(x.state=z,x._time=0,x._for=W,x.isWindingUp=!1,z==="PATROL"&&m(x))}for(let x=0;x<ts.length;x++){const z=ts[x],W=hM[z.type],nt=tf(z.type);nt.root.name=z.id,i.add(nt.root),n.push({id:z.id,type:z.type,name:W.name,state:"PATROL",x:0,y:0,z:0,hp:W.hp,maxHp:W.hp,radius:W.radius,height:W.height,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,isWindingUp:!1,distanceToPlayer:99,mesh:nt.root,friend:!1,_spec:W,_model:nt,_index:x})}function p(){o.sync(),s.clear(),r.reset(),a.length=0;for(let x=0;x<n.length;x++){const z=n[x],W=ku(ts[x].x,ts[x].z);Object.assign(z,{x:W.x,z:W.z,hp:z.maxHp,state:"PATROL",friend:!1,isWindingUp:!1,revealedTimer:0,staggerTimer:0,fleeTimer:0,attackCooldown:0,windupTimer:0,aware:0,_seed:x*31+1,_yaw:qr(x+3.1)*fs,_time:0,_for:0,_wait:0,_sense:x*.011,_seen:0,_heard:!1,_watched:!1,_beam:!1,_lost:0,_knownX:W.x,_knownZ:W.z,_headX:0,_headZ:0,_heading:0,_steerIn:0,_side:x%2?1:-1,_stuck:0,_round:0,_rounds:0,_gain:0,_closest:0,_wallX:1e6,_wallZ:1e6,_stare:0,_blink:7+qr(x+23.7)*7,_flinch:0,_nerve:0,_print:-1,_left:0,_remember:0,_soothed:0,_guard:0,_hit:0,_flash:0,_tremor:qr(x+11.4)*1.1,_anim:0,_phase:x*1.73,_fromX:js,_fromZ:Ks}),f(z),z.y=h(z.x,z.z),z._homeX=z.x,z._homeZ=z.z,z.distanceToPlayer=Math.hypot(z.x-js,z.z-Ks),z.mesh.position.set(z.x,z.y,z.z),z.mesh.rotation.y=z._yaw,z.mesh.visible=!0,z._model.setReveal(0),z._model.setWindup(0),z._model.setHitFlash(0),m(z)}}function g(x,z,W,nt,et){const lt=W.player;u.clock=z,u.x=nt.x,u.z=nt.z;const Mt=Math.hypot(et.x,et.z)||1;u.fx=et.x/Mt,u.fz=et.z/Mt,u.vx=lt.vx||0,u.vz=lt.vz||0,u.speed=Math.hypot(u.vx,u.vz),u.still=u.speed<.4?u.still+x:0,u.noise=ke(lt.noiseLevel||0,0,1.5),u.crouch=!!lt.isCrouching,u.light=!!(W.inventory.hasFlashlight&&W.inventory.flashlightOn&&W.inventory.battery>0),u.cabin=!!t.isInsideCabin(nt.x,nt.z),u.lit=t.isLit?t.isLit(nt.x,nt.z):!1,u.seen=(.34+(u.light?.5:0)+(u.lit?.3:0)+(lt.isSprinting?.15:u.speed>.6?.08:0))*(u.crouch?.6:1),!u.cabin&&lt.isGrounded!==!1&&s.drop(nt.x,nt.z,z,u.crouch)}function y(x,z,W){const nt=x._spec,et=.1,lt=u.x-x.x,Mt=u.z-x.z;if(x._seen=0,x._heard=!1,z>75){x.aware=Math.max(0,x.aware-et*.2),x._watched=x._beam=!1;return}const gt=z>.01?(-lt*u.fx-Mt*u.fz)/z:1,rt=z<46&&!u.cabin?o.exposure(u.x,u.z,x.x,x.z,x.radius*.7):0;x._watched=rt>0&&gt>.52&&(u.light?z<34:z<15),x._beam=rt>.4&&u.light&&gt>.94&&z<26;const pt=nt.sight*u.seen;pt>0&&z<pt&&!u.cabin&&rt>0&&((z>.01?(lt*Math.sin(x._yaw)+Mt*Math.cos(x._yaw))/z:1)>(x.state==="PATROL"?.15:-.3)||z<3)&&(x._seen=rt);const H=u.noise*26*nt.hearing;x._heard=!u.cabin&&(z<H||z<1.9&&u.speed>.2);const Pt=1+W*.6;if(x._seen>0&&(x.aware+=x._seen*(1.25-z/pt)*1.9*Pt*et),x._heard&&(x.aware+=(.28+(1-z/Math.max(H,2))*1.1)*Pt*et),!x._seen&&!x._heard&&(x.aware-=et*(x.state==="CHASE"||x.state==="STALK"?.08:.2)),x.aware=ke(x.aware,0,1),x._seen>0)S(x,u.x,u.z);else if(x._heard){const bt=x.type==="eyeless"?z*.06:z*.22;S(x,u.x+(d(x)-.5)*bt,u.z+(d(x)-.5)*bt)}}function S(x,z,W){x._knownX=z,x._knownZ=W,x._headX=u.vx,x._headZ=u.vz,x._lost=0}function _(x,z,W,nt,et){const lt=z-x.x,Mt=W-x.z,gt=Math.hypot(lt,Mt);if(gt<.08)return 0;const rt=Math.atan2(lt,Mt);if(Math.hypot(z-x._wallX,W-x._wallZ)>3||gt<x._closest-.6?(x._wallX=z,x._wallZ=W,x._closest=gt,x._gain=0,x._round<=0&&(x._rounds=0)):x._round<=0&&(x._gain+=et)>1.6&&gt>2&&(x._gain=0,x._side=-x._side,x._rounds=Math.min(4,x._rounds+1),x._round=.9+x._rounds*.7),x._round>0&&(x._round-=et),x._steerIn-=et,x._steerIn<=0&&(x._steerIn=.12,x._heading=rt,x.distanceToPlayer<80)){const Lt=Math.min(gt,1.6+nt*.35),It=x.radius*(x._spec.thin??1)*.85;for(let Ot=0;Ot<Vu.length;Ot++){const I=Vu[Ot]*x._side;if(x._round>0&&I*x._side<.9)continue;const M=rt+I;if(!o.blocked(x.x,x.z,x.x+Math.sin(M)*Lt,x.z+Math.cos(M)*Lt,.06,It)){x._heading=M,I*x._side<0&&(x._side=-x._side);break}}}const pt=Math.min(gt,nt*et),H=x.x,Pt=x.z;x.x+=Math.sin(x._heading)*pt,x.z+=Math.cos(x._heading)*pt,f(x);const bt=Math.hypot(x.x-H,x.z-Pt);return x._stuck=bt<pt*.25?x._stuck+et:0,x._stuck>.7&&(x._stuck=0,x._side=-x._side,x._heading=rt+x._side*2.2,x._steerIn=.5),x._yaw=Ou(x._yaw,x._heading,et*6.5),bt/Math.max(et,1e-4)}const L=(x,z,W,nt,et=7)=>{x._yaw=Ou(x._yaw,Math.atan2(z-x.x,W-x.z),nt*et)};function C(x,z,W,nt,et){const lt=x._seen>0||x._heard||z<3.5;let Mt=x._knownX,gt=x._knownZ;if(lt&&z>3){const rt=Math.min(1.1,z/Math.max(W,1))*(et>0?1:.45);if(Mt=u.x+u.vx*rt,gt=u.z+u.vz*rt,et>0&&z>6){const pt=et%2?1:-1,H=Math.hypot(u.x-x.x,u.z-x.z)||1;Mt+=-(u.z-x.z)/H*5*pt,gt+=(u.x-x.x)/H*5*pt}}else z<=3&&(Mt=u.x,gt=u.z);return _(x,Mt,gt,W,nt)}const R={slender(x,z,W,nt,et){return x._blink-=W,x._watched?(L(x,u.x,u.z,W,3),x._stare+=W,x._lost=0,x._stare>5.5&&z>6&&E(x,24,34,-1),0):(x._stare=Math.max(0,x._stare-W*.5),x._blink<=0&&z>17&&z<85&&et.screen==="playing"?(E(x,13+(1-et.progression.shardsCollected/10)*7,26,.2),0):C(x,z,x._spec.chaseSpeed*(z>9?1.35:1.1),W,0))},rake(x,z,W,nt,et,lt,Mt){const gt=(x.x-u.x)*u.fx+(x.z-u.z)*u.fz<z*.25;if(x._flinch>0){x._flinch-=W;const H=Math.atan2(x.x-u.x,x.z-u.z)+x._side*1.1;return _(x,x.x+Math.sin(H)*6,x.z+Math.cos(H)*6,x._spec.fleeSpeed*.9,W)}if(x._beam&&z>5.5)return x._flinch=.9+d(x)*.7,x._nerve=Math.max(0,x._nerve-1.5),e?.emit?.("creature:flinch",x),0;if(x.state==="CHASE")return C(x,z,x._spec.chaseSpeed*(z<8&&gt?1.35:1),W,lt);if(!x._seen&&!x._heard&&z>9){const H=T(x,nt,W);if(H>=0)return H}if(x._nerve+=W*(gt?1.3:.45),Mt&&(z<5||x._nerve>5.5+d(x)*1.5))return x._nerve=0,v(x,"CHASE"),0;const rt=Math.atan2(x.x-u.x,x.z-u.z)+x._side*.55,pt=ke(z,9,13);return _(x,u.x+Math.sin(rt)*pt,u.z+Math.cos(rt)*pt,x._spec.stalkSpeed,W)},siren(x,z,W,nt,et,lt,Mt){return x.state==="STALK"?(L(x,x._knownX,x._knownZ,W,2.5),x._time>2.6&&(w(x),Mt?v(x,"CHASE"):v(x,"INVESTIGATE")),0):C(x,z,x._spec.chaseSpeed,W,0)},smile(x,z,W,nt,et,lt,Mt){if(x.state==="CHASE")return C(x,z,x._spec.chaseSpeed*(u.speed>6?1.12:1),W,lt);if(L(x,u.x,u.z,W,9),Mt&&(u.speed>6||x._nerve>13||z<3.6&&x._seen>0))return x._nerve=0,v(x,"CHASE"),0;if(u.still>.15)return x._nerve+=W*.25,u.still>7&&!u.light&&u.crouch&&z>4&&(x.aware=Math.max(0,x.aware-W*.35)),0;x._nerve+=W;const gt=6.5-Math.min(3,x._nerve*.22);return z<gt?0:_(x,u.x,u.z,Math.min(x._spec.chaseSpeed,u.speed*1.06+(z>gt+5?1.2:0)),W)},eyeless(x,z,W){return Math.hypot(x._knownX-x.x,x._knownZ-x.z)<.7&&!x._heard?(x._yaw+=Math.sin(x._time*2.1+x._phase)*W*1.6,0):_(x,x._knownX,x._knownZ,x._heard||z<3?x._spec.chaseSpeed:x._spec.stalkSpeed,W)}};function T(x,z,W){if(s.has(x._print)||(x._print=s.find(x.x,x.z,z,5,34)),x._print<0)return-1;const nt=s.x(x._print),et=s.z(x._print);return Math.hypot(nt-x.x,et-x.z)<1.3&&(x._print=s.has(x._print+1)?x._print+1:-1,x._knownX=nt,x._knownZ=et,x._lost=0),_(x,nt,et,x._spec.stalkSpeed*1.1,W)}function E(x,z,W,nt){const et=Math.atan2(u.fx,u.fz);x._stare=0;for(let lt=0;lt<6;lt++){const Mt=nt<0?Math.PI+(d(x)-.5)*1.8:(d(x)<.5?-1:1)*(1.15+d(x)*.9),gt=z+d(x)*(W-z),rt=ke(u.x+Math.sin(et+Mt)*gt,-Re+5,Re-5),pt=ke(u.z+Math.cos(et+Mt)*gt,-Re+5,Re-5);if(!(Math.hypot(rt-jn,pt-Kn)<10||Math.hypot(rt-u.x,pt-u.z)<z*.7)){x.x=rt,x.z=pt,f(x),x._yaw=Math.atan2(u.x-x.x,u.z-x.z),x._knownX=u.x,x._knownZ=u.z;break}}x._blink=9+d(x)*7,x._watched=!1,e?.emit?.("creature:blink",x)}function w(x){e?.emit?.("siren:call",x);for(const z of n)z===x||z.friend||z.state==="CHASE"||z.state==="STAGGERED"||z.state==="FLEEING"||Math.hypot(z.x-x.x,z.z-x.z)>75||(z._knownX=x._knownX+(d(z)-.5)*12,z._knownZ=x._knownZ+(d(z)-.5)*12,z.aware=Math.max(z.aware,.5),v(z,"INVESTIGATE"))}function U(x){const z=d(x)*fs,W=x._knownX+x._headX*.8+Math.cos(z)*6,nt=x._knownZ+x._headZ*.8+Math.sin(z)*6,et=o.cover(W,nt,6);if(et){const lt=Math.hypot(et.x-x.x,et.z-x.z)||1;x._goalX=et.x+(et.x-x.x)/lt*(et.r+.9),x._goalZ=et.z+(et.z-x.z)/lt*(et.r+.9)}else x._goalX=W,x._goalZ=nt;x._wait=1.1+d(x)*1.4,x._time=0}function Y(x){let z=null,W=-1;for(const lt of n){if(lt.friend||lt.state!=="PATROL"&&lt.state!=="SEARCH")continue;const Mt=d(lt)+(lt.type===r.lastType?-1:0)+(lt.distanceToPlayer<70?.4:0);Mt>W&&(W=Mt,z=lt)}if(!z)return;if(r.lastType=z.type,z.distanceToPlayer>60){const lt=Math.atan2(u.fx,u.fz)+Math.PI+(d(z)-.5)*2.6;z.x=ke(u.x+Math.sin(lt)*46,-Re+6,Re-6),z.z=ke(u.z+Math.cos(lt)*46,-Re+6,Re-6),f(z)}const nt=20-x.progression.shardsCollected,et=d(z)*fs;z._knownX=u.x+u.fx*6+Math.cos(et)*nt,z._knownZ=u.z+u.fz*6+Math.sin(et)*nt,z._homeX=ke(u.x,-Re+20,Re-20),z._homeZ=ke(u.z,-Re+20,Re-20),v(z,"INVESTIGATE")}function k(x,z,W,nt){const et=z%3,lt=jn+(et===0?1.1*x._side:et===1?-6.4:6.4),Mt=Kn+(et===0?8.4:-1.2);if(x._nerve+=W,x._nerve>17+r.habits.cabin*22){x._nerve=0,x.aware=0;const rt=r.habits.cabin>.5&&z===0?o.cover(jn+7*x._side,Kn+14,8):null;return rt?(x._goalX=rt.x+x._side*(rt.r+.8),x._goalZ=rt.z+.6,v(x,"SEARCH"),x._left=0,x._wait=16):(x._homeX=jn+(d(x)-.5)*120,x._homeZ=Kn-50-d(x)*30,v(x,"PATROL"),x._wait=0),0}return Math.hypot(lt-x.x,Mt-x.z)>.7?_(x,lt,Mt,x._spec.stalkSpeed,W):(L(x,u.x,u.z,W,5),x._guard-=W,z===0&&x._guard<=0&&(x._guard=6+d(x)*6,e?.emit?.("cabin:knock",{x:jn+(et===1?-3.6:et===2?3.6:1.8*x._side),z:Kn+(et===0?3.1:-1.2)})),0)}function Z(x,z,W){const nt=x._spec;if(x.attackCooldown=nt.attackCooldown,u.cabin||z>nt.attackReach+.95||W.screen!=="playing")return;const et=W.player;et.health=Math.max(0,et.health-nt.damage),et.damageFlash=Math.min(1,(et.damageFlash||0)+.85),et.health<=0&&(et.killer=x.id,W.deathReason||(W.deathReason=uM[x.type]||"Você não viu o que era."));const lt=((x.x-u.x)*u.fx+(x.z-u.z)*u.fz)/Math.max(z,.01)>.45;e?.emit?.("player:damage",{amount:nt.damage,source:x.name,creatureType:x.type,x:x.x,z:x.z,inView:lt})}function it(x,z,W,nt,et){if(!W||!nt)return;const lt=ke(x,0,.05);if(lt<=0)return;o.sync(),g(lt,z,W,nt,et);const Mt=!!W.progression.portalOpen,gt=W.progression.shardsCollected/10;for(let B=a.length-1;B>=0;B--)(a[B].left-=lt)<=0&&a.splice(B,1);l.length=0,c.length=0;let rt=0,pt=1e9;for(const B of n){if(B.distanceToPlayer=Math.hypot(u.x-B.x,u.z-B.z),B.friend){c.push(B);continue}(B.state==="CHASE"||B.state==="WINDUP"||B.state==="ATTACK")&&rt++,B.state!=="FLEEING"&&B.state!=="CALM"&&(pt=Math.min(pt,B.distanceToPlayer));let A=l.length;for(;A>0&&l[A-1].distanceToPlayer>B.distanceToPlayer;)A--;l.splice(A,0,B)}r.update({dt:lt,elapsed:z,hunters:rt,nearest:pt,shards:W.progression.shardsCollected,inCabin:u.cabin,hurt:W.player.health<45,finale:Mt,lightOn:u.light,still:u.still>1})&&Y(W);let Pt=0,bt=0,Lt=Math.max(0,(W.player.sirenRumble||0)-lt*1.65),It=0;const Ot=l.length>1?l[1].distanceToPlayer+.25:1e9;for(let B=0;B<n.length;B++){const A=B<l.length?l[B]:c[B-l.length],K=A._spec,D=A.distanceToPlayer;A._time+=lt,A.revealedTimer>0&&(A.revealedTimer=Math.max(0,A.revealedTimer-lt)),A.attackCooldown>0&&(A.attackCooldown=Math.max(0,A.attackCooldown-lt)),A._hit>0&&(A._hit=Math.max(0,A._hit-lt*4.5)),A._sense-=lt,A._sense<=0&&(A._sense+=.1,y(A,D,gt));const J=A.state==="STAGGERED"||A.state==="FLEEING"||A.state==="WINDUP"||A.state==="ATTACK"||A.state==="CALM"||A.state==="GUARD",ct=A.state==="CHASE"||A.state==="STALK",At=Mt||A.state==="CHASE"||rt<r.maxHunters&&r.phase!=="rest",xt=A.state==="CHASE"?It++:It;let vt=0;if(A.type==="slender"&&!u.cabin&&A.state!=="FLEEING"&&A.state!=="CALM")if(A._watched&&D<28){const st=ke(1-D/28,0,1);Pt=Math.max(Pt,.2+st*.78),bt+=1.8+st*6.2}else D<10&&(Pt=Math.max(Pt,.28),bt+=2);if(A.type==="siren"&&A.state!=="STAGGERED"&&A.state!=="CALM"&&(A._tremor-=lt,A._tremor<=0&&(A._tremor=A.state==="CHASE"?.92:1.38,D<58&&(Lt=Math.max(Lt,ke(1-D/58,0,1)*.92)))),!J){if(A.type!=="eyeless")for(const st of a)Math.hypot(A.x-st.x,A.z-st.z)>st.r||(A._fromX=st.x,A._fromZ=st.z,A.fleeTimer=1.6+d(A),v(A,"FLEEING"));Mt&&B<5&&!ct&&A.state!=="FLEEING"&&(A.aware=1,S(A,u.x,u.z),v(A,"CHASE")),r.grace>0&&!ct&&A.type!=="siren"&&D<15&&!u.cabin&&W.screen==="playing"&&!A.friend&&(A._fromX=u.x,A._fromZ=u.z,A.fleeTimer=1.5+d(A),v(A,"FLEEING")),A.state!=="FLEEING"&&!u.cabin&&D<=K.attackReach&&A.attackCooldown<=0&&W.screen==="playing"&&(A.type!=="slender"||!A._watched)&&(A._seen||A._heard||D<1.5)&&(v(A,"WINDUP"),A.isWindingUp=!0,A.windupTimer=K.windupDuration*(1+(d(A)-.3)*r.habits.parry*.9))}switch(A.state){case"STAGGERED":A.staggerTimer-=lt,A.staggerTimer<=0&&(A.staggerTimer=0,A.fleeTimer<=0&&(A.fleeTimer=9),v(A,"FLEEING"));break;case"FLEEING":{A.fleeTimer-=lt;const st=A.x-A._fromX,at=A.z-A._fromZ,Ct=Math.hypot(st,at)||1;vt=_(A,A.x+st/Ct*14,A.z+at/Ct*14,K.fleeSpeed,lt),(A.fleeTimer<=0||D>=42)&&(A.fleeTimer=0,A.hp=Math.min(A.maxHp,Math.max(A.hp,A.maxHp*.6)),A.aware=Math.min(A.aware,.6),A._homeX=A.x,A._homeZ=A.z,v(A,A.type==="rake"&&A._again?"STALK":"PATROL"),A._again=!1);break}case"WINDUP":if(A.isWindingUp=!0,L(A,u.x,u.z,lt,11),A.type==="slender"&&A._watched&&A._time>.12){A.attackCooldown=1.4,E(A,16,26,-1),v(A,"STALK");break}A.windupTimer-=lt,A.windupTimer<=0&&(v(A,"ATTACK"),A._flash=.18,Z(A,D,W));break;case"ATTACK":if(A._flash-=lt,A._flash>0)break;A.type==="rake"&&!Mt?(A._fromX=u.x,A._fromZ=u.z,A.fleeTimer=2.4+d(A)*1.4,A._again=!0,v(A,"FLEEING")):v(A,"CHASE");break;case"CALM":A._soothed-=lt,L(A,u.x,u.z,lt,2),A._soothed<=0&&(A.aware=0,A.attackCooldown=2.5,A._homeX=ke(A.x+(A.x-u.x)*3,-Re+10,Re-10),A._homeZ=ke(A.z+(A.z-u.z)*3,-Re+10,Re-10),v(A,"PATROL"),A._wait=0);break;case"GUARD":{A._guard-=lt;let st=null;if(A._guard<=0){for(const at of l)if((at.state==="CHASE"||at.state==="WINDUP")&&Math.hypot(at.x-A.x,at.z-A.z)<9){st=at;break}}if(st){const at=Math.hypot(st.x-A.x,st.z-A.z);vt=_(A,st.x,st.z,K.chaseSpeed*1.5,lt),at<1.9+st.radius&&(st.staggerTimer=2.8,st.fleeTimer=10,st._fromX=A.x,st._fromZ=A.z,st._hit=1,st.aware=0,v(st,"STAGGERED"),A._guard=Mt?5:16,e?.emit?.("creature:held",{x:st.x,z:st.z,by:A.id}))}else D>60?E(A,20,28,-1):D>7.5?vt=_(A,u.x-u.fx*5+A._side*2.5,u.z-u.fz*5,D>14?K.chaseSpeed*1.25:K.stalkSpeed,lt):L(A,u.x,u.z,lt,2);break}case"STALK":case"CHASE":{if(u.cabin&&!Mt){vt=k(A,xt,lt);break}if(A._lost+=lt,!Mt&&r.phase==="rest"&&D>9&&A.type!=="eyeless"){A.aware=0,A._homeX=ke(u.x-u.fx*55,-Re+10,Re-10),A._homeZ=ke(u.z-u.fz*55,-Re+10,Re-10),v(A,"PATROL"),A._wait=0;break}if(Mt&&(A._lost=0,A._knownX=u.x,A._knownZ=u.z),A._lost>K.memory||A.aware<=.02){A._knownX+=A._headX*1.2,A._knownZ+=A._headZ*1.2,A.aware=.5,A._left=3+Math.round(gt*3)+(r.habits.dark>.6?1:0),v(A,"SEARCH"),U(A);break}A.state==="STALK"&&At&&(A.type==="eyeless"||A.type==="slender"&&D<15)&&v(A,"CHASE"),vt=R[A.type](A,D,lt,z,W,xt,At);break}case"INVESTIGATE":{if(F(A))break;Math.hypot(A._knownX-A.x,A._knownZ-A.z)>1.6&&A._time<40?vt=_(A,A._knownX,A._knownZ,_0(K.patrolSpeed,K.stalkSpeed,.7),lt):(A._left=2+Math.round(gt*2),v(A,"SEARCH"),U(A));break}case"SEARCH":{if(F(A))break;Math.hypot(A._goalX-A.x,A._goalZ-A.z)>.9&&A._time<12?vt=_(A,A._goalX,A._goalZ,K.stalkSpeed*.9,lt):(A._yaw+=Math.sin(A._time*1.7+A._phase)*lt*1.9,A._wait-=lt,A._wait<=0&&(A._left-- >0?U(A):(A._homeX=_0(A._homeX,A._knownX,.5),A._homeZ=_0(A._homeZ,A._knownZ,.5),v(A,"PATROL"))));break}case"PATROL":default:{if(F(A))break;if(A.type==="rake"&&r.phase!=="rest"&&D<60){const st=T(A,z,lt);if(st>=0){vt=st;break}}A._wait>0?A._wait-=lt:Math.hypot(A._goalX-A.x,A._goalZ-A.z)<1.8||A._time>45?(A._time=0,m(A)):vt=_(A,A._goalX,A._goalZ,K.patrolSpeed,lt)}}A.y=h(A.x,A.z),A.mesh.position.set(A.x,A.y,A.z),A.mesh.rotation.y=A._yaw;const tt=D<K.maxVisibleDist||A.revealedTimer>0;if(A.mesh.visible=tt,!!tt)if(A._model.setShadow(D<14&&D<=Ot),A._model.setReveal(A.revealedTimer>0?Math.min(1,A.revealedTimer):0),A._model.setWindup(A.isWindingUp?.55+Math.sin(z*24)*.35:0),A._model.setHitFlash(A._hit),D>70){if(A._anim+=lt,A._anim<.08)continue;A._model.animate(z+A._phase,A.state,vt,A._anim),A._anim=0}else{const st=A.type==="slender"&&A._watched&&ct?A._phase:z+A._phase;A._model.animate(st,A.state==="GUARD"?"PATROL":A.state,vt,lt)}}const I=W.player,M=pt<9?(1-pt/9)*.24:0;I.staticIntensity+=(Math.max(Pt,M)-(I.staticIntensity||0))*Math.min(1,lt*4),bt>0&&W.screen==="playing"&&(I.sanity=Math.max(0,I.sanity-bt*lt)),I.sirenRumble=ke(Lt,0,1);const b=rt>0?44:pt<18?(1-pt/18)*32:0,N=ke(62+b+(1-I.health/I.maxHealth)*36+(1-I.sanity/I.maxSanity)*26,60,165);I.heartbeatRate+=(N-I.heartbeatRate)*Math.min(1,lt*2.5),W.mood.dread=r.dread,W.mood.hunt=r.hunt}function F(x,z){return u.cabin?!1:x.aware>=1?(x._nerve=0,v(x,"STALK"),e?.emit?.("creature:spotted",x),!0):x.aware>.4&&x.state==="PATROL"&&(x._seen>0||x._heard)?(v(x,"INVESTIGATE"),!0):!1}function mt(x,z,W=Et.PLAYER.MELEE_RANGE,nt=!0){const et=Math.hypot(z.x,z.z)||1,lt=z.x/et,Mt=z.z/et;let gt=null,rt=1e9;for(const It of n){if(It.friend)continue;const Ot=It.x-x.x,I=It.z-x.z,M=Math.hypot(Ot,I);M>W+It.radius*.45||M>=rt||M>1.8&&(Ot*lt+I*Mt)/M<=.35||(gt=It,rt=M)}if(!gt)return{hit:!1};const pt=!!gt.isWindingUp;pt&&(r.habits.parry=ke(r.habits.parry+.22,0,1)),gt.hp=Math.max(10,gt.hp-(nt?pt?45:30:12));const H=gt.hp<=10,Pt=rt>.001?(gt.x-x.x)/rt:lt,bt=rt>.001?(gt.z-x.z)/rt:Mt,Lt=nt?pt?5.2:3.8:1.8;return gt.x+=Pt*Lt,gt.z+=bt*Lt,f(gt),gt.y=h(gt.x,gt.z),gt.mesh.position.set(gt.x,gt.y,gt.z),gt.staggerTimer=nt?pt?2.5:1.2:.8,gt.fleeTimer=H?26:nt?9:3.5,gt.attackCooldown=nt?1.85:1.2,gt.windupTimer=0,v(gt,"STAGGERED"),gt._fromX=x.x,gt._fromZ=x.z,gt._again=!1,gt._hit=1,gt.distanceToPlayer=Math.hypot(gt.x-x.x,gt.z-x.z),gt._model.setWindup(0),gt._model.setHitFlash(1),gt._model.animate(0,"STAGGERED",0,.016),{hit:!0,creatureId:gt.id,creatureType:gt.type,creatureName:gt.name,parried:pt,beaten:H,repelled:!0,point:{x:gt.x,y:gt.y+gt.height*.55,z:gt.z},newState:gt.state}}function q(x,z=26){for(const W of n){const nt=Math.hypot(W.x-x.x,W.z-x.z);if(W.friend||nt>z*W._spec.hearing||W.state==="STAGGERED"||W.state==="FLEEING"||W.state==="CALM")continue;const et=W.type==="eyeless"?nt*.06:nt*.2;S(W,x.x+(d(W)-.5)*et,x.z+(d(W)-.5)*et),W.aware=Math.min(1,W.aware+.22),W.state==="PATROL"&&v(W,"INVESTIGATE")}}function ot(x,z=34){let W=0;for(const nt of n){const et=Math.hypot(nt.x-x.x,nt.z-x.z);nt.friend||et>z*Math.max(1,nt._spec.hearing)||nt.type==="slender"||nt.state==="STAGGERED"||nt.state==="FLEEING"||nt.state==="CALM"||nt.state==="WINDUP"||nt._seen>.3&&nt.distanceToPlayer<9||(nt._knownX=x.x,nt._knownZ=x.z,nt._headX=nt._headZ=0,nt._lost=0,nt._print=-1,nt.aware=.3,nt.state="",v(nt,"INVESTIGATE"),W++)}return W}function Tt(x,z,W){a.push({x:x.x,z:x.z,r:z,left:W})}function P(x,z,W,nt){for(const et of n){if(et.friend||et.state==="STAGGERED"||Math.hypot(et.x-x.x,et.z-x.z)>z)continue;const lt=dM[et.id];nt&&!lt||(v(et,"CALM"),et._soothed=2.5,lt&&(et._remember+=W,et._remember>5&&(et.friend=!0,et.aware=0,et._guard=0,v(et,"GUARD"),e?.emit?.("creature:remember",{id:et.id,who:lt}))))}}function X(x,z=65){for(const W of n)Math.hypot(W.x-x.x,W.z-x.z)>z||(W.revealedTimer=3.5,W.mesh.visible=!0,W._model.setReveal(1))}function dt(){s.clear(),a.length=0,r.turn("rest"),r.grace=18,r.dread=r.hunt=0;for(const x of n){if(x.friend){x.x=js+x._side*7,x.z=Ks+6,f(x);continue}const z=ku(ts[x._index].x,ts[x._index].z);x.x=z.x,x.z=z.z,f(x),x._homeX=x.x,x._homeZ=x.z,x.aware=x.staggerTimer=x.fleeTimer=0,x.attackCooldown=2,x.hp=x.maxHp,v(x,"PATROL")}}return p(),{creatures:n,director:r,solid:o,update:it,handleMeleeHit:mt,alertNoise:q,decoy:ot,ward:Tt,soothe:P,revealPulse:X,scatter:dt,reset:p}}const $l=Rs({root:[0,0,0,null]}),Ro=(i,t,e,n,o=.02)=>({...on.cone(i,t,e,n,0,o),bone:"root"}),oa=(i,t,e=.02,n=0)=>({...on.ellipsoid(i,t,0,e,!1,n),bone:"root"}),nf=(i,t,e)=>{const n=ne(i*70,t*70,e*70)*.5+ne(i*22,t*22,e*22)*.5,o=jt(.1,0,Math.abs(ne(i*48+4,t*48,e*48))),s=qe([.074,.046,.03],[.036,.023,.017],jt(-.3,.4,n));return[...qe(s,[.014,.009,.007],o*.7),0,ue(.5,.78,jt(-.3,.3,n)),.3]},mM=(i,t,e)=>{const n=1+ne(i*26,t*26,e*26)*.35;return[.034*n,.041*n,.036*n,0,1,1]};function of(i,t,e,n){const o=new G(e[0]-t[0],e[1]-t[1],e[2]-t[2]),s=o.length();o.normalize();const r=[],a=22;for(let u=0;u<=a;u++){const f=u/a,d=Math.sin(f*38+Math.sin(f*13+n)*2.2)*.0024*(1-f*.5),m=(u===0?.031:.0385)+f*.017+(f<.12?.002:d);r.push([t[0]+o.x*s*f,t[1]+o.y*s*f,t[2]+o.z*s*f,m])}const l=we(r,{sides:26,cap:!0}),c=l.attributes.position,h=l.attributes.normal;for(let u=0;u<c.count;u++){const f=ne(c.getX(u)*30+n,c.getY(u)*30,c.getZ(u)*30)*.0035;c.setXYZ(u,c.getX(u)+h.getX(u)*f,c.getY(u)+h.getY(u)*f,c.getZ(u)+h.getZ(u)*f)}l.computeVertexNormals(),i.part(l,"root",mM),i.part(we([0,1,2,3,4].map(u=>[t[0]-o.x*.03+o.x*u*.01,t[1]-o.y*.03+o.y*u*.01,t[2]-o.z*.03+o.z*u*.01,.0275+u%2*.0014]),{sides:22}),"root",[.026,.021,.019,0,.95,.8])}function sf(i,t,e,n,o=7){const s=[];for(let r=0;r<o;r++){const a=i(ue(t,e,r/o)),l=i(ue(t,e,(r+1)/o)),c=r===2||r===4?1.1:1;s.push(Ro(a,l,n*(1-r*.022)*c,n*(1-(r+1)*.022),.004))}return s}function gM(){const i=ao($l),t=(r,a,l)=>{const c=jt(.25,.6,ne(r*60,a*60,l*40));return[ue(.03,.12,c*.7),ue(.032,.115,c*.7),ue(.036,.11,c*.7),0,ue(.42,.3,c),.12]},e=[[0,.118],[.0175,.118],[.0195,.114],[.0195,.088],[.0215,.086],[.0225,.08],[.0225,-.07],[.024,-.078],[.025,-.092],[.033,-.118],[.0345,-.128],[.0345,-.15],[.0365,-.153],[.0365,-.176],[.0335,-.178],[.0325,-.164],[0,-.16]].map(([r,a])=>new Vt(r,a)),n=new Bi(e,34);n.rotateX(Math.PI/2),i.part(n,"root",(r,a,l)=>l<-.155&&Math.hypot(r,a)<.0338?[1,.86,.62,3.2,.2,0]:t(r,a,l));for(let r=0;r<9;r++)i.part(ce(new mn(.0226,.0013,5,30),0,0,.074-r*.0055),"root",t);for(let r=0;r<10;r++){const a=r/10*Math.PI*2;i.part(ce(new Ye(.0055,.003,.018),Math.cos(a)*.0352,Math.sin(a)*.0352,-.139,0,0,a+Math.PI/2),"root",t)}i.part(ce(new ar(.0058,.008,4,10),0,.0235,-.052,Math.PI/2,0,0),"root",[.16,.022,.014,.15,.5,0]);const o=.0325,s=[oa([-.0345,-.004,.012],[.015,.029,.044],.02),oa([-.027,.018,.03],[.016,.017,.026],.02),Ro([-.034,-.006,.04],[-.044,-.024,.09],.0235,.022,.03),Ro([-.028,.022,.03],[-.012,.0335,-.004],.0125,.0112,.012),Ro([-.012,.0335,-.004],[.001,.033,-.034],.0112,.0095,.006)];return[[-.026,.01],[-.004,.0106],[.018,.0102],[.039,.009]].forEach(([r,a],l)=>{s.push(...sf(c=>[Math.cos(c)*o,Math.sin(c)*o,r-Math.sin((c-Math.PI)*.6)*.004],Math.PI*1.02,Math.PI*(2.18-l*.03),a))}),i.flesh(s,[-.075,-.06,-.055],[.055,.055,.1],.0036,nf,{soft:.02,detail:(r,a,l)=>ne(r*90,a*90,l*90)*7e-4}),of(i,[-.044,-.026,.094],[-.115,-.15,.42],2),i.build()}const rf=new ee().compose(new G(-.004,.015,-.008),new Wn().setFromEuler(new an(-.34,.12,.08)),new G(1,1,1));function vM(){const i=ao($l),t=.028,e=[oa([.029,-.01,.008],[.0145,.044,.029],.02),oa([.018,.01,.027],[.017,.027,.016],.02),Ro([.027,-.018,.024],[.033,-.052,.076],.024,.022,.03),Ro([.012,.024,.03],[-.014,.037,.022],.0125,.0112,.012),Ro([-.014,.037,.022],[-.029,.04,-.004],.0112,.0094,.006)];[[.019,.0104],[-.003,.0109],[-.025,.0104],[-.046,.0092]].forEach(([o,s],r)=>{e.push(...sf(a=>[Math.cos(a)*t,o-Math.sin(a*.5)*.004,-Math.sin(a)*t*1.08],-.08,Math.PI*(1.2-r*.02),s))}),i.flesh(e,[-.055,-.085,-.055],[.07,.065,.095],.0036,nf,{soft:.02,detail:(o,s,r)=>ne(o*90,s*90,r*90)*7e-4});const n=new G(.115,-.2,.4).applyMatrix4(rf.clone().invert());return of(i,[.0335,-.055,.08],n.toArray(),5),i.build()}const Bu=.43;function qu(i){const t=.0165+i*.0035-Math.max(0,i-.8)**1.6*.42,e=-.0185-Math.sin(Math.min(1,i*1.12)*Math.PI*.62)*.0135,n=Math.max(0,(i-.86)/.14);return[t,ue(e,t-4e-4,n**2.4)]}function Hu(i=1){const t=ao($l),e=i<1?14:64,n=14;for(const r of[1,-1]){const a=[],l=[];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){const f=u/n,d=i<1?1-(.32+.32*Math.abs(ne(f*7,3.1,1))+u%3*.1):1,m=h/e*i*d,[v,p]=qu(m),g=f>.98?Math.max(0,ne(m*70,1,7))*.0016:0,y=ue(v,p,f)+g,S=.0021*(f<.68?1:1-(f-.68)/.32)*(1-m*.35),_=f>.12&&f<.34&&m<.62?7e-4:0;if(a.push(y,.068+m*Bu,r*(S-_)),h<e&&u<n){const L=h*(n+1)+u;r>0?l.push(L,L+n+1,L+1,L+1,L+n+1,L+n+2):l.push(L,L+1,L+n+1,L+1,L+n+2,L+n+1)}}const c=new Ee;c.setAttribute("position",new de(a,3)),c.setIndex(l),c.computeVertexNormals(),t.part(c,"root",(h,u,f)=>{const d=(u-.068)/Bu,[m,v]=qu(d),p=(h-m)/(v-m||1),g=ne(h*46,u*26,r*3)*.6+ne(h*130,u*90,r*5)*.4,y=jt(.66,.74,p),S=jt(-.1,.42,g+(1-y)*.24-y*.42),_=jt(.25,.42,ne(h*30+9,u*13,2))*jt(.45,.85,d)*.85;let L=qe([.105,.112,.12],[.27,.28,.29],y);return L=qe(L,[.115,.044,.018],S*.92),L=qe(L,[.06,.006,.005],_),[...L,0,ue(ue(.34,.22,y),.85,S*(1-_)),.45]})}const o=(r,a,l)=>{const c=ne(r*120,a*14,l*120);return[...qe([.105,.052,.026],[.048,.025,.014],jt(-.4,.4,c)),0,.62,.25]},s=we([[0,.068,0,.015],[5e-4,.04,0,.0158],[0,.005,0,.017],[-.001,-.035,0,.016],[-.002,-.066,0,.0172],[-.006,-.09,0,.0205],[-.008,-.101,0,.015]],{sides:18,cap:!0,smooth:3});s.scale(1,1,.78),t.part(s,"root",o);for(const r of[.044,-.012,-.07])t.part(ce(new fe(.0042,.0042,.029,10),0,r,0,Math.PI/2,0,0),"root",[.26,.19,.1,0,.35,0]);for(let r=0;r<6;r++)t.part(ce(new mn(.017,.0024,6,20).scale(1,.8,1),0,.036-r*.0046,0,Math.PI/2+.12,0,0),"root",[.05,.032,.021,0,.8,.4]);return t.part(ce(new Ye(.05,.0075,.02),-.001,.069,0),"root",[.12,.07,.045,0,.55,.6]),t.build()}function xM(){const i=new xa(.13,.36,40,6,-.95,1.85),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.13)/.23,s=(Math.atan2(t.getY(n),t.getX(n))+.95)/1.85,r=Math.pow(o,2.2)*jt(1,.86,o)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,s))),1.4);e.fill(r,n*3,n*3+3)}return i.setAttribute("color",new ie(e,3)),i}function _M(){const i=new xa(.03,.095,56,8),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const o=(Math.hypot(t.getX(n),t.getY(n))-.03)/.065;e.fill(Math.pow(o,5)*jt(1,.86,o)*1.6,n*3,n*3+3)}return i.setAttribute("color",new ie(e,3)),i}function MM(i){const t=new Qn;t.name="ViewmodelRoot",i.add(t);const e=xl("cloth",{triplanar:7}),n=xl("rust",{triplanar:5,metalness:.45,wear:!0}),o=e.userData.u.uGlow,s=n.userData.u,r=[e.userData.u,s],a=(et,lt,Mt)=>{const gt=new Ie(et,lt);return gt.receiveShadow=!0,gt.frustumCulled=!1,Mt.add(gt),gt},l=new Qn;t.add(l);const c=new Qn;l.add(c),a(gM(),e,c);const h=new Qx(16771535,0,46,.74,1,.85);h.position.set(-.14,-.09,-.3),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.35,h.shadow.camera.far=46,h.shadow.bias=-.0012,h.shadow.normalBias=.03,h.shadow.autoUpdate=!1,i.add(h);const u=new Ne;u.position.set(0,-.03,-15),i.add(u),h.target=u;const f=new Po({color:14261059,vertexColors:!0,transparent:!0,opacity:0,blending:Ui,depthWrite:!1,side:$e}),d=new Ie(_M(),f);d.position.set(0,.01,-.2),d.visible=!1,c.add(d);const m=new Qn;t.add(m);const v=new Qn;m.add(v);const p=new Qn;rf.decompose(p.position,p.quaternion,p.scale),v.add(p),a(vM(),e,p);const g=a(Hu(1),n,p),y=a(Hu(.3),n,p);y.visible=!1;const S=new Po({color:14411506,vertexColors:!0,transparent:!0,opacity:0,blending:Ui,depthWrite:!1,side:$e}),_=new Ie(xM(),S);_.position.set(.02,-.02,-.42),_.rotation.set(.18,.05,.72),_.visible=!1,t.add(_);let L=0,C=0,R=0,T=0,E=0,w=0,U=0,Y=0,k=0,Z=0,it=!1,F=0,mt=.42,q=!0,ot=!1,Tt=!1;const P=new G(-.27,-.22,-.36),X=new G(.29,-.24,-.37);function dt(et){it=!0,F=0,q=!!et,mt=q?.42:.3,S.color.setHex(q?16770238:12110040)}function x(){Z=1}function z(et,lt,Mt,gt){const rt=Math.min(Math.max(et||.016,.001),.1),pt=Mt.screen!=="title";if(t.visible=pt,!pt){h.intensity=0,h.shadow.autoUpdate=!1,d.visible=!1,_.visible=!1;return}const H=Mt.inventory,Pt=Mt.player,bt=gt?gt.moveSpeed:0,Lt=gt?gt.yawDelta:0,It=gt?gt.pitchDelta:0;H.hasFlashlight&&!ot&&(Y=0),H.hasWeapon&&!Tt&&(k=0),ot=!!H.hasFlashlight,Tt=!!H.hasWeapon,Y+=((H.hasFlashlight?1:0)-Y)*Math.min(1,rt*9),k+=((H.hasWeapon?1:0)-k)*Math.min(1,rt*9);const Ot=ze.clamp(Lt*.42,-.055,.055),I=ze.clamp(It*.36,-.045,.045);L+=(Ot-L)*Math.min(1,rt*12),C+=(I-C)*Math.min(1,rt*12),E+=((Pt.isCrouching?1:0)-E)*Math.min(1,rt*10),w+=((Pt.isSprinting&&bt>1?1:0)-w)*Math.min(1,rt*9);const M=ze.clamp(bt/5.5,0,1.5),b=Pt.isGrounded?M:M*.15;T+=(b-T)*Math.min(1,rt*10);const N=Pt.isSprinting?12.2:Pt.isCrouching?5.6:8.1;R+=rt*N*(.35+M*.85);const B=Math.sin(lt*1.15)*.0022,A=Math.cos(lt*1.65)*.0032,K=Math.sin(R)*.011*T,D=Math.abs(Math.cos(R))*.012*T,J=!!(H.hasFlashlight&&H.flashlightOn&&H.battery>0),ct=J?18:14;U+=((J?1:0)-U)*Math.min(1,rt*ct);let At=1;if(J){if(H.battery<20){const Ut=1-H.battery/20;Math.sin(lt*37.3)*Math.sin(lt*17.1)+Math.sin(lt*63.7)*.45>.72-Ut*.42?At*=.25+.35*(1-Ut):At*=.86+.14*Math.sin(lt*29)}if(Pt.staticIntensity>.35){const Ut=(Pt.staticIntensity-.35)/.65;Math.sin(lt*51.7)*Math.cos(lt*23.9)>.55-Ut*.38&&(At*=Math.max(.1,.55-Ut*.45))}}const xt=Math.max(0,U*At),vt=xt>.006;h.shadow.autoUpdate=vt,h.intensity=vt?xt*33*(Mt?.mood?.iris??1):0,o.value=xt;for(const Ut of r)Ut.uFill.value.setRGB(.045+.3*xt,.04+.24*xt,.04+.17*xt);if(Z>0){Z=Math.max(0,Z-rt*1.9),d.visible=Z>.01,f.opacity=Z*.12;const Ut=1+(1-Z)*2.4;d.scale.set(Ut,Ut,1)}else d.visible=!1,f.opacity=0;l.visible=H.hasFlashlight||Y>.02,l.position.set(P.x+L*.85-K*.85+B+E*.03,P.y+C*.8-D*.9+A-E*.035-(1-Y)*.28+Z*.04,P.z+w*.03-Z*.035),c.rotation.set(.04-w*.28+Math.sin(R)*.02*T+Z*.12,-.06+w*.22-L*1.4,.03+w*.16);const tt=H.hasWeapon||k>.02,st=H.weaponDurability;g.visible=tt&&st>0,y.visible=!!(H.hasWeapon&&st<=0),s.uWear.value=Math.max(0,Math.min(4,(H.maxDurability||5)-st)),s.uWind2.value=st===1?.1+.1*Math.sin(lt*9.5):0,p.rotation.z=.08+(st===1?Math.sin(lt*26)*.01:0);let at=0,Ct=0,Gt=0,Ft=0,V=0,Dt=0,_t=0;if(it){F+=rt;const Ut=Math.min(1,F/mt);if(q)if(Ut<.2){const kt=Ut/.2,Wt=kt*kt;at=.08*Wt,Ct=.16*Wt,Gt=.06*Wt,Ft=-.35*Wt,V=-.45*Wt,Dt=-.68*Wt}else if(Ut<.48){const kt=(Ut-.2)/.28,Wt=1-Math.pow(1-kt,3);at=ze.lerp(.08,-.36,Wt),Ct=ze.lerp(.16,-.1,Wt),Gt=ze.lerp(.06,-.16,Math.sin(kt*Math.PI)),Ft=ze.lerp(-.35,.98,Wt),V=ze.lerp(-.45,.65,Wt),Dt=ze.lerp(-.68,1.38,Wt),_t=Math.sin(kt*Math.PI)*.44,_.rotation.z=.9-kt*1.45,_.scale.set(1+kt*.15,.72,1)}else{const kt=(Ut-.48)/.52,Wt=1-Math.pow(1-kt,2);at=ze.lerp(-.36,0,Wt),Ct=ze.lerp(-.1,0,Wt),Ft=ze.lerp(.98,0,Wt),V=ze.lerp(.65,0,Wt),Dt=ze.lerp(1.38,0,Wt)}else{const kt=Ut<.35?Ut/.35:1-(Ut-.35)/.65,Wt=Math.sin(kt*Math.PI*.5);at=-.11*Wt,Ct=.08*Wt,Gt=-.19*Wt,Ft=.48*Wt,V=.25*Wt,Dt=.2*Wt,Ut>.15&&Ut<.55&&(_t=Math.sin((Ut-.15)/.4*Math.PI)*.16,_.rotation.z=.25,_.scale.set(.55,.42,1))}Ut>=1&&(it=!1)}S.opacity=_t,_.visible=_t>.005;const Rt=H.hasWeapon?k:it?1:.25;m.visible=H.hasWeapon||it||k>.02,m.position.set(X.x+L+K+B-E*.025+at,X.y+C-D+A-E*.04-(1-Rt)*.24+Ct,X.z+w*.055+Gt),v.rotation.set(.08-w*.38-Math.cos(R)*.022*T+Ft,.14-w*.22-L*1.6+V,-.16-w*.28+Dt)}function W(){it=!1,F=0,U=0,Z=0,L=0,C=0,R=0,T=0,E=0,w=0,ot=!1,Tt=!1,Y=0,k=0,h.intensity=0,_.visible=!1,S.opacity=0,d.visible=!1,f.opacity=0,s.uWear.value=0,s.uWind2.value=0}function nt(){i.remove(t),i.remove(h),i.remove(u),t.traverse(et=>et.geometry?.dispose());for(const et of[e,n,f,S])et.dispose()}return{root:t,flashlightSpot:h,flashlightTarget:u,setShadows(et){h.castShadow=et},update:z,triggerSwing:dt,triggerPulse:x,reset:W,dispose:nt}}const es=1.38,Gu=.0022,Wu=.0038,Xu=1.95,Yu=1.4,yM=.42,wM=.45,SM=3,Zu=.12,bM=Object.keys(oo);function AM(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function $u(i){return typeof i=="boolean"?i?1:0:typeof i=="number"&&Number.isFinite(i)?ze.clamp(i,-1,1):0}function EM(i,t,e,n){t&&i&&!i.parent&&t.add(i),i.rotation.order="YXZ";const o=MM(i),s=new Set,r={forward:null,right:null,sprint:null,crouch:null,jump:!1,yawDelta:0,pitchDelta:0,interact:!1,toggleLight:!1,attack:!1,pulse:!1};let a=!1,l=!1,c=!1,h=!1,u=null;const f={yaw:0,left:0};let d=0,m=!1,v=0,p=0,g=!1,y=-1,S=0,_=0,L=0,C=0,R=!1,T=0,E=0,w=0,U=Et.PLAYER.EYE_HEIGHT,Y=!1,k=0,Z=0,it=0,F=null,mt=null,q="title";const ot=new G,Tt=new G,P={x:0,y:0,z:0},X={moveSpeed:0,yawDelta:0,pitchDelta:0};function dt(tt,st){n&&typeof n.emit=="function"&&n.emit(tt,st)}function x(){if(!(!e||typeof e.requestPointerLock!="function"))try{const tt=e.requestPointerLock();tt&&typeof tt.catch=="function"&&tt.catch(()=>{})}catch{}}function z(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function W(){a=!1,l=!1,c=!1,h=!1,d=0,v=0,p=0}function nt(tt){tt&&tt.progression&&tt.progression.activeLore&&(tt.progression.activeLore=null,dt("lore:close"))}function et(){m=!!(e&&document.pointerLockElement===e),m&&(g=!1,y=-1)}function lt(){m=!1}function Mt(tt){const st=tt.code;if(st==="Escape"&&!tt.repeat&&F){if(F.progression.activeLore){nt(F),tt.preventDefault();return}if(F.screen==="playing"){z(),dt("game:pause"),tt.preventDefault();return}}if(AM(tt.target))return;const at=!F||F.screen==="playing",Ct=!!(F&&F.progression.activeLore);if(at&&(st==="Space"||st==="ArrowUp"||st==="ArrowDown"||st==="ArrowLeft"||st==="ArrowRight")&&tt.preventDefault(),s.add(st),!(tt.repeat||!F)){if(Ct){(st==="KeyE"||st==="Enter")&&(nt(F),tt.preventDefault());return}F.screen==="playing"&&(st==="KeyE"?a=!0:st==="KeyF"?l=!0:st==="KeyQ"?h=!0:/^(Digit|Numpad)[1-5]$/.test(st)?u=bM[Number(st.slice(-1))-1]:st==="Space"?d=Zu:(st==="KeyJ"||st==="Enter"&&(tt.target===document.body||tt.target===e))&&(c=!0))}}function gt(tt){s.delete(tt.code)}function rt(tt){if(!(!F||F.screen!=="playing"||F.progression.activeLore)&&!(e&&tt.target!==e)){if(m){tt.button===0&&(c=!0);return}(tt.button===0||tt.button===2)&&(g=!0,y=tt.button,S=tt.clientX,_=tt.clientY,L=tt.clientX,C=tt.clientY,R=!1)}}function pt(tt){if(!(!F||F.screen!=="playing"||F.progression.activeLore)){if(m){v-=(tt.movementX||0)*Gu,p-=(tt.movementY||0)*Gu;return}if(g){const st=tt.clientX-S,at=tt.clientY-_;S=tt.clientX,_=tt.clientY,Math.hypot(tt.clientX-L,tt.clientY-C)>6&&(R=!0),v-=st*Wu,p-=at*Wu}}}function H(tt){if(!g)return;const st=tt.button===0&&y===0&&!R;g=!1,y=-1,st&&F&&F.screen==="playing"&&!F.progression.activeLore&&e&&tt.target===e&&(c=!0,x())}function Pt(tt){F&&F.screen==="playing"&&tt.preventDefault()}function bt(){s.clear(),g=!1,y=-1}function Lt(){document.hidden&&(s.clear(),g=!1,y=-1)}document.addEventListener("pointerlockchange",et),document.addEventListener("pointerlockerror",lt),window.addEventListener("keydown",Mt),window.addEventListener("keyup",gt),window.addEventListener("mousemove",pt),window.addEventListener("mouseup",H),window.addEventListener("blur",bt),document.addEventListener("visibilitychange",Lt),e&&(e.addEventListener("mousedown",rt),e.addEventListener("contextmenu",Pt));function It(tt,st,at){const Ct=Et.WORLD_HALF-2;P.x=ze.clamp(tt,-Ct,Ct),P.z=ze.clamp(st,-Ct,Ct),at&&(at.push(P,Et.PLAYER.RADIUS),at.push(P,Et.PLAYER.RADIUS),P.x=ze.clamp(P.x,-Ct,Ct),P.z=ze.clamp(P.z,-Ct,Ct))}function Ot(tt,st){const at=st&&st.interactables;if(!Array.isArray(at)||at.length===0)return null;const Ct=tt.player,Gt=Et.PLAYER.INTERACT_RANGE,Ft=Gt*Gt,V=ot.x,Dt=ot.y,_t=ot.z;let Rt=null,Ut=-1/0;for(let kt=0;kt<at.length;kt++){const Wt=at[kt];if(!Wt||Wt.collected)continue;const Ce=Wt.x-Ct.x,Pe=Wt.y-(Ct.y-.35),re=Wt.z-Ct.z,Ze=Ce*Ce+Pe*Pe+re*re;if(Ze>Ft)continue;const Ke=Math.sqrt(Ze),Mi=Ke>1e-4?1/Ke:0,Yn=(Ce*V+Pe*Dt+re*_t)*Mi;if(Ke>2.1&&Yn<.22||Ke<=2.1&&Yn<-.25)continue;const _n=Yn*1.45-Ke*.42;_n>Ut&&(Ut=_n,Rt=Wt)}return Rt}function I(tt,st){const at=Math.cos(st);ot.set(-Math.sin(tt)*at,Math.sin(st),-Math.cos(tt)*at)}function M(tt,st){const at=tt.player,Ct=tt.inventory,Gt=tt.combat;Gt.swingCooldown=Et.PLAYER.MELEE_COOLDOWN,Gt.isSwinging=!0,Gt.swingProgress=0;const Ft=!!(Ct.hasWeapon&&Ct.weaponDurability>0);if(o.triggerSwing(Ft),dt("weapon:swing",{hasWeapon:Ft}),at.noiseLevel=Math.max(at.noiseLevel,Ft?.78:.48),st&&typeof st.alertNoise=="function"&&(P.x=at.x,P.y=at.y,P.z=at.z,st.alertNoise(P,Ft?14:9)),!st||typeof st.handleMeleeHit!="function")return;Tt.set(at.x,at.y,at.z),I(T,E);const V=st.handleMeleeHit(Tt,ot,Et.PLAYER.MELEE_RANGE,Ft);V&&V.hit&&(tt.stats.hitsLanded+=1,V.repelled!==!1&&(tt.stats.monstersRepelled+=1),Ft&&!V.parried&&(Ct.weaponDurability=Math.max(0,Ct.weaponDurability-1)),it=Math.min(.08,it+(V.parried?.048:.026)),dt("weapon:hit",{result:V,hasWeapon:Ft,durability:Ct.weaponDurability}),Ft&&!V.parried&&Ct.weaponDurability===0&&dt("weapon:broken",{weaponName:Ct.weaponName}))}function b(tt,st,at){const Ct=tt.player,Gt=tt.combat;Gt.pulseCooldown=Et.PULSE_COOLDOWN,Gt.pulseActiveTimer=3.5,Ct.sanity=Math.max(5,Ct.sanity-Et.PULSE_SANITY_COST);const Ft=tt.progression;++Ft.pulsesUsed%Et.PULSES_PER_MEMORY===0&&Ft.memory>1&&(Ft.memory--,dt("memory:lost",{left:Ft.memory,cause:"pulse"})),P.x=Ct.x,P.y=Ct.y-.25,P.z=Ct.z,at&&typeof at.revealPulse=="function"&&at.revealPulse(P,65);let V=null;if(st&&typeof st.getNearestUncollectedShard=="function"){const Dt=st.getNearestUncollectedShard(Ct.x,Ct.z);if(Dt){const _t=typeof st.getHeightAt=="function"?st.getHeightAt(Dt.x,Dt.z)+1.4:1.4;V={x:Dt.x,y:_t,z:Dt.z,name:Dt.name,isPortal:!!Dt.isPortal}}}o.triggerPulse(),dt("void:pulse",{origin:{x:Ct.x,y:Ct.y-.25,z:Ct.z},targetPos:V})}function N(tt,st){if(tt.progression.activeLore){nt(tt);return}if(!st||typeof st.consumeInteractable!="function")return;const at=Ot(tt,st);if(!at)return;let Ct=!1;const Gt=()=>{Ct=!0},Ft=n&&typeof n.on=="function"&&typeof n.off=="function";Ft&&n.on("item:pickup",Gt);let V;try{V=st.consumeInteractable(at.id,tt)}finally{Ft&&n.off("item:pickup",Gt)}V?.full&&dt("item:use",{item:V.kind,ok:!1,full:!0}),V&&V.ok&&(at.type==="lore"?!tt.progression.activeLore&&at.loreTitle&&(tt.progression.activeLore={title:at.loreTitle,body:at.loreBody||"",poster:at.poster,aside:at.aside},dt("lore:open",tt.progression.activeLore)):Ct||dt("item:pickup",{id:at.id,type:at.type,kind:V.kind||at.type,message:V.message,tone:V.tone||"neutral"}))}function B(tt,st){if(!st||typeof st.getNearestUncollectedShard!="function"){tt.combat.nearestShardBearing=0;return}const at=st.getNearestUncollectedShard(tt.player.x,tt.player.z);if(!at){tt.combat.nearestShardBearing=0;return}const Ct=at.x-tt.player.x,Gt=at.z-tt.player.z,Ft=-Math.sin(T),V=-Math.cos(T),Dt=Math.cos(T),_t=-Math.sin(T),Rt=Ct*Ft+Gt*V,Ut=Ct*Dt+Gt*_t;tt.combat.nearestShardBearing=Math.atan2(Ut,Rt)}function A(tt){i.position.set(tt.x,tt.y,tt.z),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=ze.clamp(E+it,-es,es)}function K(tt,st,at,Ct,Gt){F=at,Ct&&(mt=Ct);const Ft=Math.min(Math.max(tt||.016,.001),.1),V=at.player,Dt=at.inventory,_t=at.combat;if(q==="playing"&&at.screen!=="playing"&&(z(),g=!1,y=-1,W()),q=at.screen,at.screen==="title"){X.moveSpeed=0,X.yawDelta=0,X.pitchDelta=0,o.update(Ft,st,at,X);return}if(at.screen!=="playing"){W(),X.moveSpeed=0,X.yawDelta=0,X.pitchDelta=0,o.update(Ft,st,at,X);return}if(it=Math.max(0,it-Ft*.24),V.damageFlash=Math.max(0,V.damageFlash-Ft*1.85),V.staticIntensity=Math.max(0,V.staticIntensity-Ft*.35),_t.swingCooldown>0&&(_t.swingCooldown=Math.max(0,_t.swingCooldown-Ft)),_t.isSwinging&&(_t.swingProgress+=Ft/Et.PLAYER.MELEE_COOLDOWN,_t.swingProgress>=1&&(_t.swingProgress=0,_t.isSwinging=!1)),_t.pulseCooldown>0&&(_t.pulseCooldown=Math.max(0,_t.pulseCooldown-Ft)),_t.pulseActiveTimer>0&&(_t.pulseActiveTimer=Math.max(0,_t.pulseActiveTimer-Ft)),Dt.hasFlashlight&&Dt.flashlightOn&&(Dt.battery=Math.max(0,Dt.battery-yM*Ft),Dt.battery<=0&&(Dt.battery=0,Dt.flashlightOn=!1,dt("flashlight:toggle",{on:!1,battery:0,depleted:!0}))),at.progression.activeLore){r.interact&&(r.interact=!1,nt(at)),at.progression.activePrompt=null,V.vx=0,V.vz=0,V.isSprinting=!1,W(),A(V),X.moveSpeed=0,X.yawDelta=0,X.pitchDelta=0,o.update(Ft,st,at,X);return}let Rt=v+r.yawDelta,Ut=p+r.pitchDelta;if(v=0,p=0,r.yawDelta=0,r.pitchDelta=0,f.left>0){f.left-=Ft;const yt=f.yaw-T;Rt+=(yt-Math.PI*2*Math.round(yt/(Math.PI*2)))*Math.min(1,Ft*9)}s.has("ArrowLeft")&&(Rt+=Xu*Ft),s.has("ArrowRight")&&(Rt-=Xu*Ft),s.has("ArrowUp")&&(Ut+=Yu*Ft),s.has("ArrowDown")&&(Ut-=Yu*Ft),T+=Rt,E=ze.clamp(E+Ut,-es,es),V.yaw=T,V.pitch=E,I(T,E);let kt=(s.has("KeyW")?1:0)-(s.has("KeyS")?1:0),Wt=(s.has("KeyD")?1:0)-(s.has("KeyA")?1:0);r.forward!==null&&(kt=r.forward),r.right!==null&&(Wt=r.right);const Ce=r.crouch!==null?!!r.crouch:s.has("KeyC")||s.has("ControlLeft")||s.has("ControlRight"),Pe=r.sprint!==null?!!r.sprint:s.has("ShiftLeft")||s.has("ShiftRight");r.jump?(d=Zu,r.jump=!1):d>0&&(d=Math.max(0,d-Ft));let re=Math.hypot(kt,Wt);re>1&&(kt/=re,Wt/=re,re=1),V.stamina<=.1?Y=!0:V.stamina>=12&&(Y=!1);const Ze=re>.1&&Pe&&!Ce&&!Y;if(V.isCrouching=Ce,V.isSprinting=Ze,V.isSprinting)V.stamina=Math.max(0,V.stamina-22*Ft);else{const yt=re>.1?13:20;V.stamina=Math.min(V.maxStamina,V.stamina+yt*Ft)}const Ke=V.isCrouching?Et.PLAYER.CROUCH_HEIGHT:Et.PLAYER.EYE_HEIGHT;U+=(Ke-U)*Math.min(1,Ft*11);const Mi=-Math.sin(T),Yn=-Math.cos(T),_n=Math.cos(T),lo=-Math.sin(T),qi=V.isCrouching?Et.PLAYER.CROUCH_SPEED:V.isSprinting?Et.PLAYER.SPRINT_SPEED:Et.PLAYER.WALK_SPEED,co=(Mi*kt+_n*Wt)*qi,Hi=(Yn*kt+lo*Wt)*qi,zo=re>.05?V.isGrounded?18:6.5:V.isGrounded?14:2.5,gn=Math.min(1,Ft*zo);V.vx+=(co-V.vx)*gn,V.vz+=(Hi-V.vz)*gn;const Zn=V.x,No=V.z,Fo=V.x+V.vx*Ft,Gi=V.z+V.vz*Ft;It(Fo,Gi,Gt?.solid),V.x=P.x,V.z=P.z;const zn=Math.hypot(V.x-Zn,V.z-No),O=zn/Ft;at.stats.distanceWalked+=zn;const ut=Ct&&typeof Ct.getHeightAt=="function"?Ct.getHeightAt(V.x,V.z):0;d>0&&V.isGrounded&&(V.vy=Et.PLAYER.JUMP_SPEED,V.isGrounded=!1,d=0),V.isGrounded?w-ut<=.45?(w=ut,V.vy=0):V.isGrounded=!1:(V.vy-=Et.PLAYER.GRAVITY*Ft,w+=V.vy*Ft,w<=ut&&(w=ut,V.vy=0,V.isGrounded=!0)),V.y=w+U;const wt=Ct&&typeof Ct.isInsideCabin=="function"?Ct.isInsideCabin(V.x,V.z):!1;if(V.isGrounded&&O>.55){k+=zn;const yt=V.isSprinting?2.9:V.isCrouching?1.85:2.25;k>=yt&&(k-=yt,dt("player:footstep",{surface:wt?"wood":"dirt",sprinting:V.isSprinting}))}const St=O<.3?V.isCrouching?.03:.05:V.isCrouching?.16:V.isSprinting?.96:.42;V.noiseLevel+=(St-V.noiseLevel)*Math.min(1,Ft*7),V.isSprinting&&O>4.5?(Z-=Ft,Z<=0&&(Z=wM,Gt&&typeof Gt.alertNoise=="function"&&(P.x=V.x,P.y=V.y,P.z=V.z,Gt.alertNoise(P,26)))):Z=Math.min(Z,.12);const ht=at.progression.voidCorruption||0;wt?V.sanity=Math.min(V.maxSanity,V.sanity+3.2*Ft):(!Dt.flashlightOn||Dt.battery<=0)&&(V.sanity=Math.max(5,V.sanity-(.28+ht*.45)*Ft));const Ht=1-V.health/Math.max(1,V.maxHealth),Zt=1-V.sanity/Math.max(1,V.maxSanity),Qt=ze.clamp(62+Ht*36+Zt*28+V.staticIntensity*34+(V.isSprinting?22:0)+ht*12,60,160);V.heartbeatRate+=(Qt-V.heartbeatRate)*Math.min(1,Ft*2.5),A(V);const te=l||r.toggleLight,ae=a||r.interact,j=c||r.attack,$=h||r.pulse;l=!1,a=!1,c=!1,h=!1,r.toggleLight=!1,r.interact=!1,r.attack=!1,r.pulse=!1,te&&Dt.hasFlashlight&&Dt.battery>0&&(Dt.flashlightOn=!Dt.flashlightOn,dt("flashlight:toggle",{on:Dt.flashlightOn,battery:Dt.battery})),ae&&N(at,Ct),j&&_t.swingCooldown<=0&&M(at,Gt),$&&_t.pulseCooldown<=0&&b(at,Ct,Gt),u&&(Dt.using=u,u=null);const Q=Ot(at,Ct);if(at.progression.activePrompt=Q?{id:Q.id,type:Q.type,label:Q.label,key:"E"}:null,B(at,Ct),at.progression.portalOpen===!0&&Math.hypot(V.x-Et.PORTAL_POS.x,V.z-Et.PORTAL_POS.z)<SM){at.screen="victory",z(),dt("game:victory",{elapsed:at.elapsed,shards:at.progression.shardsCollected});return}A(V),X.moveSpeed=V.isGrounded?O:O*.35,X.yawDelta=Rt,X.pitchDelta=Ut,o.update(Ft,st,at,X)}function D(tt,st,at=0,Ct=0){T=at,E=ze.clamp(Ct,-es,es),it=0;const Gt=mt&&typeof mt.getHeightAt=="function"?mt.getHeightAt(tt,st):w;w=Gt,F&&(F.player.x=tt,F.player.z=st,F.player.y=Gt+U,F.player.yaw=T,F.player.pitch=E,F.player.vx=0,F.player.vy=0,F.player.vz=0,F.player.isGrounded=!0),i.position.set(tt,Gt+U,st),i.rotation.order="YXZ",i.rotation.y=T,i.rotation.x=E}function J(tt){if(!tt||tt.clear===!0){r.forward=null,r.right=null,r.sprint=null,r.crouch=null,r.jump=!1,r.yawDelta=0,r.pitchDelta=0,r.interact=!1,r.toggleLight=!1,r.attack=!1,r.pulse=!1;return}"forward"in tt&&(r.forward=tt.forward===null?null:$u(tt.forward)),"right"in tt&&(r.right=tt.right===null?null:$u(tt.right)),"sprint"in tt&&(r.sprint=tt.sprint===null?null:!!tt.sprint),"crouch"in tt&&(r.crouch=tt.crouch===null?null:!!tt.crouch),tt.jump&&(r.jump=!0),typeof tt.yawDelta=="number"&&Number.isFinite(tt.yawDelta)&&(r.yawDelta+=tt.yawDelta),typeof tt.pitchDelta=="number"&&Number.isFinite(tt.pitchDelta)&&(r.pitchDelta+=tt.pitchDelta),tt.interact&&(r.interact=!0),tt.toggleLight&&(r.toggleLight=!0),tt.attack&&(r.attack=!0),tt.pulse&&(r.pulse=!0)}function ct(tt){o.root.visible=!tt,tt&&(o.flashlightSpot.intensity=0)}const At=n?.on?.("player:damage",tt=>{if(tt?.inView!==!1||!F)return;const st=F.player;f.yaw=Math.atan2(st.x-tt.x,st.z-tt.z),f.left=.32});function xt(tt){if(s.clear(),W(),f.left=0,u=null,J({clear:!0}),g=!1,y=-1,Y=!1,k=0,Z=0,it=0,T=0,E=0,w=mt&&typeof mt.getHeightAt=="function"?mt.getHeightAt(Et.SPAWN_POS.x,Et.SPAWN_POS.z):0,U=Et.PLAYER.EYE_HEIGHT,tt){F=tt;const st=tt.player;st.x=Et.SPAWN_POS.x,st.z=Et.SPAWN_POS.z,st.y=w+Et.PLAYER.EYE_HEIGHT,st.yaw=0,st.pitch=0,st.vx=0,st.vy=0,st.vz=0,st.isGrounded=!0,st.isSprinting=!1,st.isCrouching=!1,st.noiseLevel=0,st.damageFlash=0,st.staticIntensity=0,st.heartbeatRate=62,tt.progression.activePrompt=null,tt.progression.activeLore=null,A(st)}else i.position.set(Et.SPAWN_POS.x,w+Et.PLAYER.EYE_HEIGHT,Et.SPAWN_POS.z),i.rotation.order="YXZ",i.rotation.y=0,i.rotation.x=0;o.reset()}function vt(){At?.(),z(),document.removeEventListener("pointerlockchange",et),document.removeEventListener("pointerlockerror",lt),window.removeEventListener("keydown",Mt),window.removeEventListener("keyup",gt),window.removeEventListener("mousemove",pt),window.removeEventListener("mouseup",H),window.removeEventListener("blur",bt),document.removeEventListener("visibilitychange",Lt),e&&(e.removeEventListener("mousedown",rt),e.removeEventListener("contextmenu",Pt)),o.dispose()}return{flashlight:o.flashlightSpot,setShadows:o.setShadows,update:K,setPosition:D,setExternalInput:J,setTaken:ct,reset:xt,dispose:vt}}const TM="modulepreload",CM=function(i,t){return new URL(i,t).href},ju={},RM=function(t,e,n){let o=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=r(e.map(h=>{if(h=CM(h,n),h in ju)return;ju[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===h&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":TM,u||(m.as="script"),m.crossOrigin="",m.href=h,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((v,p)=>{m.addEventListener("load",v),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},oe=44100,rn=Math.PI*2;function Me(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ge=i=>new Float32Array(Math.ceil(i*oe)),jl=(i,t,e)=>i<t?t:i>e?e:i,Le=(i,t,e)=>{const n=jl((e-i)/(t-i),0,1);return n*n*(3-2*n)},Se=(i,t,e)=>t+(e-t)*i();function pn(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++){const[n,o]=i[e];if(t<n){const[s,r]=i[e-1];return r+(o-r)*Le(0,1,(t-s)/(n-s))}}return i[i.length-1][1]}}function Oe(i,t,e=0){const n=e?Math.max(2,Math.round(e*t)):4096,o=e?n/e:t,s=Array.from({length:n},()=>i());return r=>{const a=r*o,l=Math.floor(a),c=a-l,h=c*c*(3-2*c);return s[(l%n+n)%n]*(1-h)+s[((l+1)%n+n)%n]*h}}function ye(i,t){const e=ge(i);for(let n=0;n<e.length;n++)e[n]=t()*2-1;return e}function Uo(i,t){const e=ge(i);let n=0,o=0,s=0,r=0,a=0,l=0;for(let c=0;c<e.length;c++){const h=t()*2-1;n=.99886*n+h*.0555179,o=.99332*o+h*.0750759,s=.969*s+h*.153852,r=.8665*r+h*.3104856,a=.55*a+h*.5329522,l=-.7616*l-h*.016898,e[c]=(n+o+s+r+a+l+h*.5362)*.16}return e}function Jt(i,t,e,n=.707){const o=new Float32Array(i.length),s=typeof e=="function",r=1/n;let a=0,l=0,c=0,h=0,u=0,f=0;for(let d=0;d<i.length;d++){if(d===0||s&&(d&15)===0){const g=jl(s?e(d/oe):e,10,oe*.46);a=Math.tan(Math.PI*g/oe),l=1/(1+a*(a+r)),c=a*l,h=a*c}const m=i[d]-f,v=l*u+c*m,p=f+c*u+h*m;u=2*v-u,f=2*p-f,o[d]=t==="lp"?p:t==="bp"?v*r:i[d]-r*v-p}return o}function se(i,t){for(let e=0;e<i.length;e++)i[e]*=t(e/oe);return i}function $t(i,t,e=0,n=1){const o=Math.round(e*oe),s=Math.min(t.length,i.length-o);for(let r=Math.max(0,-o);r<s;r++)i[o+r]+=t[r]*n;return i}function Xn(i,t){const e=1/Math.tanh(t);for(let n=0;n<i.length;n++)i[n]=Math.tanh(i[n]*t)*e;return i}function Ln(i,t,e=new Float32Array(i.length)){for(const[n,o,s]of t){if(n>oe*.45)continue;const r=Math.exp(-6.91/(o*oe)),a=2*r*Math.cos(rn*n/oe),l=-r*r,c=s*(1-r)*2;let h=0,u=0,f=0,d=0;for(let m=0;m<i.length;m++){const v=c*(i[m]-f)+a*h+l*u;f=d,d=i[m],u=h,h=v,e[m]+=v}}return e}const He=(i,t=.001)=>e=>e<t?e/t:Math.exp(-6.91*(e-t)/i);function be(i,t=.9,e=.004){const n=Jt(i,"hp",22,.7);let o=1e-9;for(let r=0;r<n.length;r++)o=Math.max(o,Math.abs(n[r]));const s=Math.max(1,Math.round(e*oe));for(let r=0;r<n.length;r++)n[r]*=t/o*Math.min(1,r/Math.min(s,40),(n.length-1-r)/s);return n}function Ps(i,t=1.5){const e=Math.round(t*oe),n=i.length-e,o=i.slice(0,n);for(let s=0;s<e;s++){const r=s/e*Math.PI*.5;o[s]=i[s]*Math.sin(r)+i[n+s]*Math.cos(r)}return o}function af(i,t){const e=i.slice(0,Math.floor(t*oe)),n=e.length;for(let o=0;o<n;o++)e[o]*=Math.min(1,(n-o)/(n*.45));return e}function lf(i,t,e=.9){const n=ge(t*1.3);let o=0;for(let s=0;s<n.length;s++){const r=s/oe;o+=rn*i*(1+e*Math.exp(-r*55))/oe,n[s]=Math.sin(o)*He(t,.002)(r)}return n}function Io(i,t){let e=0;for(let o=0;o<i.length;o++)e+=i[o]*i[o];const n=t/Math.sqrt(e/i.length+1e-12);for(let o=0;o<i.length;o++)i[o]=Math.tanh(i[o]*n*.9)/.9;return i}function Gn(i,t,{count:e,at:n,f:o,q:s=2.5,len:r=[4e-4,.002],gain:a=1,skew:l=3}){for(let c=0;c<e;c++){const h=n(t),u=a*Math.pow(t(),l)*(t()<.5?-1:1),f=Se(t,o[0],o[1]),d=rn*f/oe,m=Math.exp(-1/(Se(t,r[0],r[1])*oe*s)),v=Math.floor(h*oe);let p=u,g=t()*rn;for(let y=v;y<i.length&&Math.abs(p)>1e-5;y++)y>=0&&(i[y]+=p*Math.sin(g)*(.7+.6*t())),g+=d,p*=m}return i}function Kl(i){const t=Me(i),e=ge(.42),n=Se(t,.085,.125);for(const[o,s]of[[.002,1],[n,.55]]){const r=se(ye(.2,t),He(Se(t,.03,.05),.003)),a=Jt(r,"lp",Se(t,95,135),1.3);$t(e,a,o,9*s),$t(e,Jt(se(ye(.2,t),He(.09,.008)),"bp",Se(t,320,520),.8),o,.85*s)}return Gn(e,t,{count:210,at:o=>.004+Math.pow(o(),1.7)*.11,f:[900,5200],gain:.5}),Gn(e,t,{count:170,at:o=>n+(o()+o())*.075,f:[1500,8200],gain:.42}),Gn(e,t,{count:7,at:o=>n+o()*.13,f:[700,2400],len:[6e-4,.0016],gain:.7,skew:2}),be(Jt(e,"lp",8200),.85,.05)}const PM=[[78,.16,1],[131,.2,.9],[204,.15,.75],[318,.12,.55],[467,.09,.4],[702,.07,.28],[1130,.05,.18],[1890,.03,.1]],fi=(i,t,e=.05,n=1)=>i.map(([o,s,r])=>[o*n*(1+(t()-.5)*2*e),s*Se(t,.8,1.25),r*Se(t,.6,1.2)]);function Sa(i,t,e,n,o){const s=ge(i);let r=.005;for(;r<i-.02;){const a=Se(t,.45,1)*o(r),l=Math.floor(r*oe),c=Math.floor(Se(t,6,26));for(let h=0;h<c&&l+h<s.length;h++)s[l+h]+=a*(1-h/c)*(t()*.7+.5);r+=1/Math.max(3,e(r))*Se(t,.72,1.3)}return Ln(s,n)}function rr(i,t=1){const e=Me(i),n=Se(e,.9,1.9),o=Se(e,55,120),s=pn([[0,o*.3],[n*.35,o],[n*.6,o*.62],[n*.8,o*.9],[n,14]]),r=pn([[0,0],[n*.12,.7],[n*.5,1],[n*.8,.55],[n,0]]),a=fi([[410,.05,.6],[690,.06,1],[1060,.045,.9],[1580,.035,.6],[2350,.025,.4],[3400,.018,.22]],e,.12,t);return be(Sa(n+.15,e,s,a,r),.7,.05)}function cf(i){const t=Me(i),e=ge(.55),n=fi(PM,t,.08),o=ge(.55);for(const[r,a,l]of[[.002,1,.006],[Se(t,.09,.13),.42,.009]])$t(o,Jt(se(ye(.05,t),He(l,8e-4)),"lp",2600),r,a);Ln(o,n,e);let s=0;for(const r of e)s=Math.max(s,Math.abs(r));for(let r=0;r<e.length;r++)e[r]/=s;return Gn(e,t,{count:60,at:r=>.003+r()*.17,f:[1200,5200],gain:.09}),t()<.45&&$t(e,af(rr(i+91,.8),.45),.06,.13),be(e,.85,.08)}function uf(i){const t=Me(i),e=ge(.7),n=3+Math.floor(t()*4);let o=.004;for(let s=0;s<n;s++){const r=se(ye(.12,t),He(Se(t,.004,.012),2e-4)),a=s===1?1:Se(t,.15,.5);$t(e,Ln(r,fi([[520,.05,1],[1240,.04,1],[2300,.025,.8],[4100,.015,.6]],t,.2)),o,a*9),$t(e,r,o,a*.5),o+=Se(t,.012,.09)}return Gn(e,t,{count:120,at:s=>.05+Math.pow(s(),2)*.5,f:[1100,6e3],gain:.16}),be(e,.85,.1)}function hf(i){const n=Me(i),o=Oe(n,.33,21),s=Oe(n,1.4,21),r=a=>jl(o(a)*.8+s(a)*.3-.08,0,1);return[0,1].map(a=>{const l=Me(i+7+a*31),c=a*.35,h=v=>r((v-c+21)%21),u=Uo(24,l),f=ye(24,l),d=se(Jt(u,"lp",v=>110+h(v)*260,.7),v=>.16+h(v)*.5);$t(d,se(Jt(u,"bp",v=>260+h(v)*430,.9),v=>.3+Math.pow(h(v),1.5)*1.9));const m=Oe(l,9);return $t(d,se(Jt(Jt(f,"hp",1500),"lp",v=>2600+h(v)*4200,.6),v=>.012+Math.pow(h(v),2.2)*(.2+.16*m(v)))),$t(d,se(Jt(Jt(u,"bp",v=>520+h(v)*330+a*40,14),"bp",v=>520+h(v)*330+a*40,6),v=>Math.pow(h(v),3)*.7)),Io(Jt(Ps(d,3),"hp",70),.13)})}function ff(i){const e=ge(18),n=ge(18),o=Me(i),s=(r,a,l,c)=>{const h=e.length,u=Math.floor(a*oe),f=Math.cos(l*Math.PI*.5)*c,d=Math.sin(l*Math.PI*.5)*c,m=Math.floor((l-.5)*26);for(let v=0;v<r.length;v++)e[(u+v+Math.max(0,m)+h)%h]+=r[v]*f,n[(u+v+Math.max(0,-m)+h)%h]+=r[v]*d};for(let r=0;r<9;r++){const a=Se(o,3900,5100),l=o(),c=Math.pow(Se(o,.16,.8),2),h=18/Math.round(18/Se(o,.42,.95)),u=3+Math.floor(o()*2),f=Oe(o,.35,18);for(let d=o()*h;d<18;d+=h){if(f(d)<.32)continue;const m=ge(.024*u+.03);for(let v=0;v<u;v++){const p=Math.floor(v*.0225*oe);for(let g=0;g<.016*oe;g++){const y=g/(.016*oe),S=Math.pow(Math.sin(Math.PI*Math.pow(y,.7)),2)*(.55+.2*v);m[p+g]+=S*Math.sin(rn*(a-260*y)*(g/oe))*(.85+.3*o())}}s(m,d+(o()-.5)*.03,l,c),s(Jt(m,"lp",3600),d+.021+o()*.01,1-l*.8,c*.22)}}for(const[r,a]of[[2870,.22],[3120,.81]]){const l=Oe(o,.4,18),c=ge(18);let h=0;for(let u=0;u<c.length;u++){const f=u/oe;h+=rn*(r+14*Math.sin(rn*f*(5/18)))/oe,c[u]=Math.sin(h)*Math.pow(.5+.5*Math.sin(rn*f*Math.round(846)/18),2)*(.25+l(f))}s(c,0,a,.03)}for(const[r,a,l,c]of[[2.4,3.6,590,.12],[9.1,4.8,545,.18],[6.7,2.2,640,.9],[14.8,2.5,612,.86]]){const h=ge(a);let u=0;for(let f=0;f<h.length;f++){const d=f/oe;u+=rn*l/oe;const m=Math.pow(Math.max(0,Math.sin(rn*d*15.5)),1.5);h[f]=(Math.sin(u)+.3*Math.sin(2*u+.4))*m*Le(0,.5,d)*Le(a,a-.25,d)}s(Jt(h,"lp",1100),r,c,.075)}return[Io(e,.05),Io(n,.05)]}function df(i){const n=Me(i),o=Oe(n,7),s=Oe(n,.8,11),r=se(Jt(Uo(12,n),"lp",l=>220+s(l)*420,.7),l=>(.4+o(l)*.8)*.5);$t(r,se(Jt(ye(12,n),"bp",3800,.5),l=>.03+.05*s(l)));const a=ge(12);Gn(a,n,{count:420,at:l=>l()*12,f:[600,6500],len:[5e-4,.003],gain:.9,skew:7});for(let l=0;l<9;l++){const c=n()*11;$t(a,Ln(se(ye(.1,n),He(.006,3e-4)),fi([[340,.05,1],[820,.04,1],[1700,.03,.7]],n,.2)),c,5),Gn(a,n,{count:24,at:h=>c+h()*h()*.35,f:[1800,7e3],gain:.3})}return $t(r,a,0,.8),Io(Jt(Ps(r,1),"hp",90),.07)}function pf(i){return[0,1].map(n=>{const o=Me(i+n*17),s=Uo(27,o),r=ge(27);[31.3,44.9,58.1,83.7,97.3,139,187,263,341,487,733,1019].forEach((h,u)=>{const f=Oe(o,.16+u*.03,24),d=Oe(o,.1,24),m=Jt(s,"bp",v=>h*(.97+.06*d(v))*(1+n*.006),26+u*3);$t(r,se(m,v=>Math.pow(f(v),2.2)),0,u<3?2.6:5.5+u*.9)});const l=Oe(o,.7,24);$t(r,se(Jt(s,"lp",75,1),h=>.35+.7*l(h)));const c=Sa(27,o,h=>7+16*l(h),[[118,.5,1],[277,.4,.8],[619,.3,.45],[1370,.2,.2]],h=>Math.pow(l(h),4));return $t(r,c,0,2.2),Io(Jt(Xn(Ps(r,3),1.2),"hp",38),.15)})}function mf(i){return[0,1].map(n=>{const o=Me(i+n*5),s=Uo(12+1.5,o),r=c=>.5+.5*Math.sin(rn*c*(8/12)+n*Math.PI*.5),a=se(Jt(s,"lp",c=>150+r(c)*420,1.3),()=>.9);$t(a,se(Jt(s,"bp",c=>420+r(c)*900,2.2),c=>.8+2*r(c)));const l=Oe(o,.5,12);for(const[c,h,u]of[[610,18,1.6],[980,20,1],[2450,16,.4]])$t(a,se(Jt(s,"bp",f=>c*(.94+.12*l(f)),h),f=>l(f)*l(f)),0,u*2.4);return Io(Jt(Ps(a,1.5),"hp",50),.18)})}function Jl(i){const n=Me(i),o=ye(7+.5,n),s=Oe(n,23),r=Oe(n,1.7,7),a=se(Jt(Jt(o,"hp",500),"lp",5200),h=>.25+.75*Le(.35,.6,s(h)));Gn(a,n,{count:700,at:h=>h()*(7+.5),f:[700,4200],gain:2.2,skew:4});let l=0;for(let h=0;h<a.length;h++){const u=h/oe;l+=rn*(500+2300*Math.pow(r(u),2))/oe,a[h]+=Math.sin(l)*.14*Le(.4,.8,r(u+1.3))}const c=ki({sec:7+.5,seed:i+3,f0:h=>105+30*r(h*2),jitter:.03,breath:.3,formants:bf(Me(i+9),7+.5),env:h=>Le(.45,.6,r(h*1.9+2))});return $t(a,Jt(c,"bp",1300,.8),0,.5),Io(Xn(Ps(a,.5),1.6),.13)}function gf(){const i=Me(5),t=ge(.62);for(const[e,n,o,s]of[[.01,48,1,.13],[.235,63,.72,.09]]){const r=ge(.3);let a=0;for(let l=0;l<r.length;l++){const c=l/oe;a+=rn*n*(1+.9*Math.exp(-c*45))/oe,r[l]=Math.sin(a)*He(s*2.4,.007)(c)}$t(r,Jt(se(ye(.3,i),He(.05,.004)),"lp",170,1),0,1.6),$t(t,r,e,o)}return be(Jt(Xn(t,5),"lp",520),.9,.05)}function sa(i,t){const e=Me(i),n=t?Se(e,.5,.62):Se(e,.62,.8),o=ye(n,e),s=pn(t?[[0,0],[n*.6,1],[n*.86,.7],[n,0]]:[[0,0],[n*.13,1],[n*.45,.5],[n,0]]),r=Oe(e,26),a=ge(n),l=t?[[850,5,.6],[1750,6,1],[3300,5,.75],[5600,3,.35]]:[[560,4,1],[1250,5,.9],[2500,5,.45],[4300,3,.16]];for(const[c,h,u]of l)$t(a,Jt(o,"bp",f=>c*(t?.92+.2*(f/n):1.08-.2*(f/n)),h),0,u);return $t(a,Jt(o,"lp",900),0,.08),be(se(Jt(a,"lp",t?5200:3600),c=>s(c)*(.75+.4*r(c))),.6,.03)}function yl(i){const t=Me(i?41:42),e=ge(.16),n=[[430,.02,.8],[1480,.014,.8],[2350,.012,1],[3900,.009,.9],[6100,.006,.6]];for(const[o,s]of i?[[.002,.35],[.031,1]]:[[.002,.8],[.024,.4]]){const r=se(ye(.05,t),He(.0022,1e-4));$t(e,Ln(r,fi(n,t,.1,i?1:.9)),o,s*8),$t(e,r,o,s*.12)}return be(e,.7,.03)}function vf(i){const t=Me(i),e=.42,n=Se(t,.13,.17),o=a=>Math.exp(-Math.pow((a-n)/.058,2)),s=ye(e,t),r=se(Jt(s,"bp",a=>240+1500*o(a),2.2),a=>Math.pow(o(a),1.6));return $t(r,se(Jt(s,"bp",a=>700+3600*o(a),5),a=>Math.pow(o(a),3)),0,.35),$t(r,se(Jt(s,"lp",300),a=>o(a-.02)),0,.6),be(r,.7,.05)}function Ql(i){const t=Me(i),e=ge(.6);$t(e,Jt(se(ye(.3,t),He(.07,.0015)),"lp",s=>900*Math.exp(-s*30)+110,1.1),.002,3.4),$t(e,lf(Se(t,74,92),.17),.002,1.1);const n=Oe(t,48),o=Oe(t,17);return $t(e,se(Jt(ye(.34,t),"bp",s=>380+1500*o(s),4),s=>Math.pow(n(s),3)*He(.3,.012)(s)),.022,1.15),Gn(e,t,{count:22,at:s=>.004+s()*.05,f:[900,3400],len:[.001,.003],gain:.8}),Ln(se(ye(.6,t),He(.004,2e-4)),[[1870,.12,.12],[3240,.09,.1],[5150,.06,.07]],e),be(Jt(Xn(e,1.8),"lp",6500),.95,.08)}const bs=[[617,.5,.5],[1093,.8,.7],[1871,1.1,1],[2963,.9,.85],[4337,.65,.6],[6151,.45,.4],[8237,.3,.25]];function xf(){const i=Me(77),t=ge(1.9),e=se(ye(1.9,i),He(.005,1e-4));Ln(e,fi(bs,i,.03),t);let n=0;for(const o of t)n=Math.max(n,Math.abs(o));for(let o=0;o<t.length;o++)t[o]=t[o]/n*.8;$t(t,Jt(se(ye(.2,i),He(.03,3e-4)),"lp",3200),0,1.1);for(const[o,s]of[[.46,.4],[.61,.24],[.7,.12]]){const r=se(ye(.5,i),He(.003,2e-4));$t(t,Ln(r,fi(bs,i,.02,1.62).map(([a,l,c])=>[a,l*.16,c])),o,s*6),Gn(t,i,{count:50,at:a=>o+a()*.09,f:[900,5e3],gain:.14*s*4})}return be(t,.9,.3)}function _f(){const i=Me(301),t=ge(2.1);for(const[e,n]of[[.03,.5],[.72,.46],[1.36,.6]]){const o=ye(n+.25,i),s=l=>Le(0,.07,l)*Le(n,n-.09,l),r=Oe(i,170),a=se(Jt(o,"bp",l=>2700+2600*(l/n),1.4),l=>s(l)*(.45+.8*r(l)));$t(t,a,e,.5),$t(t,Ln(a,fi(bs,i,.01)),e,1.5),$t(t,Jt(a,"lp",900),e,.5)}return be(t,.6,.15)}function ra(i,t){const e=Me(i),n=t?.7:.45,o=ge(n),s=Oe(e,t?15:11),r=l=>Le(0,.04,l)*Le(n,n*.45,l);$t(o,se(Jt(ye(n,e),"bp",t?3900:1500,.6),l=>r(l)*Math.pow(s(l),2.2)),0,t?.4:.9);const a=Array.from({length:t?9:4},()=>Math.pow(e(),1.3)*n*.8);return Gn(o,e,{count:t?420:90,at:l=>a[Math.floor(l()*a.length)]+l()*l()*.08,f:t?[1700,9e3]:[500,2600],gain:t?.42:.2}),t||$t(o,Jt(se(ye(.1,e),He(.03,.002)),"lp",420),.05,1.4),be(o,.6,.06)}function Mf(){const i=Me(19),t=ge(.9);$t(t,ra(20,!1),0,.5);const e=se(ye(.8,i),He(.003,2e-4));$t(t,Ln(e,bs.map(([o,s,r])=>[o*1.04,s*.35,r])),.11,5);const n=ye(.3,i);return $t(t,Ln(se(Jt(n,"hp",2500),o=>Le(0,.05,o)*Le(.3,.1,o)),bs.map(([o,s,r])=>[o,s*.4,r])),.17,1.2),be(t,.65,.2)}function yf(){const i=Me(88),t=ge(4.2),e=[[611,2.4,.4],[1187,3.2,1],[1193.4,3,.9],[1931,2.6,.7],[1940,2.2,.6],[2777,2,.5],[3643,1.5,.4],[5179,1,.3],[7013,.6,.2]],n=Ln(se(ye(3.4,i),He(.006,3e-4)),e);let o=0;for(const r of n)o=Math.max(o,Math.abs(r));const s=ge(.75);for(let r=0;r<s.length;r++)s[r]=n[s.length-1-r]/o*Math.pow(r/s.length,2.4);return $t(t,s,0,.5),$t(t,n,.75,.75/o),Gn(t,i,{count:90,at:r=>.75+r()*r()*.5,f:[3e3,9500],len:[.002,.006],gain:.12}),$t(t,Jt(se(ye(1.4,i),He(.9,.01)),"lp",85,1.4),.75,3),be(t,.7,.4)}function wf(){const i=Me(9),t=ge(3.4),e=.16;$t(t,se(Jt(ye(e,i),"bp",s=>300+2400*(s/e),1.4),s=>Math.pow(s/e,3)),0,.5);const n=ge(2.4);let o=0;for(let s=0;s<n.length;s++){const r=s/oe;o+=rn*(27+60*Math.exp(-r*9))/oe,n[s]=Math.sin(o)*He(2,.004)(r)}$t(t,Xn(n,2.4),e,.8),$t(t,se(Jt(Uo(3,i),"lp",s=>140+3e3*Math.exp(-s*2.4),.8),He(2.6,.004)),e,3.6);for(let s=0;s<26;s++){const r=Math.pow(i(),.8)*1.7,a=Ln(se(ye(.12,i),He(.004,3e-4)),fi([[330,.05,1],[760,.04,.8],[1500,.02,.4]],i,.25));$t(t,a,e+.08+r,1.6*Math.exp(-r*1.5))}return be(t,.95,.5)}function wl(i,t,e){const n=Me(i),o=ge(t),s=pn([[0,0],[t*.12,.8],[t*.3,.45],[t*.52,1],[t,0]]);$t(o,se(Jt(Uo(t,n),"lp",l=>90+330*s(l),.9),l=>1.7*s(l)));const r=e?[[92,.12,1],[173,.1,1],[340,.07,.8],[690,.05,.5],[1500,.03,.25]]:[[61,.8,1],[97,.9,1],[163,.8,.9],[283,.7,.8],[457,.5,.5],[811,.4,.3],[1429,.3,.15]],a=Oe(n,1.3);return $t(o,Sa(t,n,l=>(e?26:13)+60*s(l)*a(l),r,s),0,e?11:16),e&&Gn(o,n,{count:900,at:l=>l()*t*.85,f:[300,3200],len:[.001,.004],gain:.5,skew:4}),be(Xn(o,1.5),.9,t*.2)}function Sf(i){const t=Me(i),e=ge(.95);$t(e,Ql(i+1),0,.9);const n=Oe(t,130);return $t(e,se(Jt(ye(.25,t),"bp",o=>1500+5e3*o,.9),o=>(n(o)>.45?1:.1)*Le(0,.01,o)*Le(.25,.05,o)),.01,.6),$t(e,sa(i+5,!0),.27,.5),be(e,.95,.05)}function bf(i,t){const e=[[730,1090,2440],[530,1840,2480],[270,2290,3010],[570,840,2410],[300,870,2240],[640,1190,2390]],n=[[],[],[]];for(let o=0;o<t+.3;o+=Se(i,.09,.24)){const s=e[Math.floor(i()*e.length)];for(let r=0;r<3;r++)n[r].push([o,s[r]])}return[[pn(n[0]),7,1],[pn(n[1]),9,.7],[pn(n[2]),9,.35]]}function ki({sec:i,seed:t,f0:e,jitter:n=.02,rough:o=0,breath:s=.2,formants:r,env:a,open:l=.62}){const c=Me(t),h=ge(i),u=Oe(c,31),f=Oe(c,5);let d=0,m=1,v=0,p=1,g=0;for(let S=0;S<h.length;S++){const _=S/oe;d+=e(_)*p*(1+(u(_)-.5)*n*3+(f(_)-.5)*n*4)/oe,d>=1&&(d-=1,v++,p=1+(c()-.5)*2*n,m=(v&1?1-o:1)*(1-c()*n*4));const L=d<l?.5*(1-Math.cos(Math.PI*d/l)):d<l+.16?Math.cos(Math.PI*(d-l)/.32):0,C=(L-g)*m*Math.min(14,1300/Math.max(e(_),30));g=L,h[S]=(C*(1-s)+(c()*2-1)*s*(.25+.75*L))*a(_)}const y=ge(i);for(const[S,_,L]of r)$t(y,Jt(h,"bp",S,_),0,L);return y}const Sl=(i,t,e)=>{const n=Oe(i,e);return o=>Le(0,.05,o)*Le(t,t*.72,o)*(.55+.6*n(o))};function Af(i){const t=Me(i),e=Se(t,1.15,1.6),n=Se(t,760,980),o=pn([[0,260],[.09,n*.8],[e*.4,n],[e*.62,n*.72],[e*.75,n*.95],[e,170]]),s=ki({sec:e,seed:i,f0:o,jitter:.075,rough:.55,breath:.34,env:Sl(t,e,34),open:.45,formants:[[a=>900+380*Math.sin(Math.PI*a/e),4,1],[a=>1750+500*Math.sin(Math.PI*a/e),5,.95],[3150,5,.7],[4700,4,.4]]}),r=ki({sec:e,seed:i+1,f0:a=>o(a)*.247,jitter:.12,rough:.7,breath:.2,env:Sl(t,e,21),formants:[[420,3,1],[1100,4,.7]]});return $t(s,r,.02,.8),be(Xn(be(s,1),2.6),.9,.12)}function Ef(i,t=52,e=.2){const n=Me(i),o=Se(n,1.3,2.1),s=pn([[0,t*.7],[o*.3,t],[o*.7,t*.8],[o,t*.5]]),r=ki({sec:o,seed:i,f0:s,jitter:.16,rough:.6,breath:e,env:Sl(n,o,13),open:.35,formants:[[a=>340+120*Math.sin(a*3.1),4,1],[a=>900+240*Math.sin(a*2.3+1),5,.7],[2300,5,.3],[3500,4,.12]]});return be(Jt(Xn(be(r,1),2),"lp",2900),.8,.2)}function Tf(i){const t=ge(2.9);return $t(t,ki({sec:1.25,seed:i,f0:pn([[0,34],[1.25,24]]),jitter:.2,rough:.4,breath:.72,env:pn([[0,0],[.35,.8],[1.05,1],[1.25,0]]),formants:[[620,4,.8],[1550,5,1],[2900,5,.6]]}),0),$t(t,ki({sec:1.45,seed:i+1,f0:pn([[0,47],[1.45,21]]),jitter:.22,rough:.5,breath:.5,env:pn([[0,0],[.12,1],[.7,.55],[1.45,0]]),formants:[[430,4,1],[1020,5,.85],[2350,5,.35]]}),1.4,1.25),be(Jt(Xn(be(t,1),1.7),"lp",4600),.75,.15)}function Cf(i){const t=Me(i),e=ge(2.8);let n=.03,o=Se(t,250,300),s=.215;const r=7+Math.floor(t()*3);for(let a=0;a<r;a++){const l=Se(t,.09,.14),c=o;$t(e,ki({sec:l+.05,seed:i*7+a,f0:h=>c*(1.13-1.6*h),jitter:.035,rough:a>r-4?.5:.1,breath:.5,env:h=>Le(0,.02,h)*Le(l+.05,.03,h),formants:[[560,6,1],[1900,8,.8],[2650,8,.5],[3900,5,.25]]}),n,1-a*.05),n+=s*Se(t,.85,1.12),s*=1.035,o*=.945}for(let a=0;a<6;a++)$t(e,Ln(se(ye(.06,t),He(.002,1e-4)),fi([[1750,.014,1],[2900,.011,.9],[4600,.007,.5]],t,.08)),n+.06+a*Se(t,.05,.075),1.6);return be(Jt(e,"lp",5600),.75,.1)}function Rf(i){const t=Me(i),e=1.5,n=pn([[0,90],[.5,260],[1,170],[e,60]]),o=Sa(e,t,n,fi(bs,t,.02,1.2),s=>Le(0,.2,s)*Le(e,1,s));return be(o,.5,.2)}function Pf(i){const t=Me(i),e=3.6,n=pn([[0,0],[2.5,1],[2.72,.9],[2.76,0],[e,0]]),o=ge(e);let s=0,r=0;for(let l=0;l<o.length;l++){const c=l/oe;s+=rn*(43+5*c)/oe,r+=rn*(6900+90*Math.sin(c*2.2))/oe,o[l]=(Math.sin(s)+.7*Math.sin(s*1.057))*.5*n(c)+Math.sin(r)*.035*n(c)}const a=Oe(t,60);return $t(o,se(Jt(ye(e,t),"bp",l=>700+1100*l,1.2),l=>Math.pow(n(l),2)*(a(l)>.5?1:.12)),0,1.3),be(Xn(o,3.2),.8,.2)}function Lf(i,t=3){const e=ge(i.length/oe),n=Xn(be(i,1),t);for(const[o,s,r]of[[480,2.2,.8],[870,3.2,1],[1480,3.5,.8],[2300,3.5,.5],[3400,3,.22]])$t(e,Jt(n,"bp",o,s),0,r);return e}function If(i){const t=Me(i),e=9,n=pn([[0,60],[2.9,415],[4.6,440],[5.4,428],[e,95]]),o=Oe(t,3.1),s=ge(e);let r=0,a=0;for(let l=0;l<s.length;l++){const c=l/oe,h=n(c)*(.988+.024*o(c));r=(r+h/oe)%1,a=(a+h*1.2/oe)%1;const u=f=>Le(0,.12,f)-Le(.42,.62,f);s[l]=(u(r)+.72*u(a)-.8)*Le(0,1.6,c)*Le(e,5.6,c)}return $t(s,se(ye(e,t),l=>.05*Le(0,2,l)*Le(e,6,l))),be(Lf(s,2.2),.9,.6)}function Df(i){const t=Me(i),e=4.4,n=Oe(t,6),o=ki({sec:e,seed:i,f0:s=>92+46*n(s),jitter:.02,breath:.12,formants:bf(t,e),env:s=>Le(.3,.42,n(s*1.3+4))*Le(0,.2,s)*Le(e,e-.5,s)});be(o,1).forEach((s,r)=>o[r]=s);for(let s=0;s<o.length;s++){const r=s/oe;(r>.25&&r<.62||r>2.05&&r<2.9&&n(r*3)>.35)&&(o[s]=o[s]*.2+.4*(Math.sin(rn*853*r)+Math.sin(rn*960*r)))}return $t(o,Jl(i+2).subarray(0,o.length),0,.7),be(Lf(o,4),.85,.2)}function Uf(i){const t=Me(i),e=ge(1.3);return $t(e,Jt(se(ye(1.1,t),He(.5,.006)),"lp",n=>50+240*Math.exp(-n*14),1.4),0,5),$t(e,Kl(i+2),.01,.6),$t(e,af(rr(i+4,.55),.95),.25,.22),$t(e,lf(44,.5),.003,.9),be(Xn(e,1.6),.95,.3)}function zf(i){const t=Me(i),e=ge(3.4);for(const[n,o,s]of[[.05,.28,395],[.62,.16,410],[.88,.16,408],[1.35,.62,388],[2.3,.45,372]]){const r=ge(o);let a=0;for(let l=0;l<r.length;l++){const c=l/oe,h=c/o;a+=rn*s*(.95+.07*Math.sin(Math.PI*h))/oe,r[l]=(Math.sin(a)+.16*Math.sin(2*a)+.05*Math.sin(3*a))*Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),1.5)}$t(r,se(Jt(ye(o,t),"bp",s*1.4,3),l=>Math.sin(Math.PI*l/o)),0,.12),$t(e,r,n)}return be(e,.6,.1)}function Nf(i){return[0,1].map(t=>{const e=Me(i+t*101),n=2.6,o=ge(n);for(let s=0;s<70;s++){const r=.012+Math.pow(e(),1.6)*.42,a=2+Math.floor(r*60),l=Math.exp(-r*7)*Se(e,.3,1)*(e()<.5?-1:1)/Math.sqrt(a),c=Math.floor(r*oe);for(let h=0;h<a;h++)o[c+h]+=l}return $t(o,se(Jt(ye(n,e),"lp",s=>400+4200*Math.exp(-s*3.2),.6),s=>.1*Le(.01,.12,s)*Math.exp(-s*2.5))),$t(o,se(Jt(ye(n,e),"lp",700),s=>.07*Math.exp(-Math.pow((s-.85)/.22,2)))),be(o,.6,.2)})}function Ff(i){return[0,1].map(t=>{const e=Me(i+t*13),n=se(Jt(ye(.5,e),"lp",o=>900+5200*Math.exp(-o*16),.6),o=>Math.exp(-o*17));for(let o=0;o<14;o++)n[Math.floor(Se(e,.003,.03)*oe)]+=Se(e,-1.4,1.4);return be(n,.6,.1)})}function Of(i){const t=Jt(Jt(i,"hp",420,.5),"lp",9e3,.5),e=Math.min(t.length,Math.floor(.125*oe));let n=0,o=1e-12;for(let s=0;s<t.length;s++)n+=t[s]*t[s]-(s>=e?t[s-e]*t[s-e]:0),s>=e-1&&(o=Math.max(o,n/e));return 10*Math.log10(o)}const Qe=(i,t)=>Array.from({length:i},(e,n)=>t(n)),LM={switchOn:()=>[yl(!0)],switchOff:()=>[yl(!1)],forestRoom:()=>[Nf(1)],cabinRoom:()=>[Ff(2)],stepDirt:()=>Qe(8,i=>Kl(100+i*7)),stepWood:()=>Qe(6,i=>cf(200+i*7)),wind:()=>[hf(11)],night:()=>[ff(12)],heart:()=>[gf()],rustle:()=>Qe(2,i=>ra(30+i,!1)),metal:()=>[Mf()],paper:()=>Qe(2,i=>ra(50+i,!0)),swing:()=>Qe(3,i=>vf(60+i)),hit:()=>Qe(3,i=>Ql(70+i*3)),wound:()=>Qe(2,i=>Sf(80+i*9)),breathIn:()=>Qe(3,i=>sa(90+i,!0)),breathOut:()=>Qe(3,i=>sa(95+i,!1)),creak:()=>Qe(4,i=>rr(400+i*3)),treeCreak:()=>Qe(3,i=>rr(430+i*3,.42)),snap:()=>Qe(3,i=>uf(450+i)),owl:()=>[zf(460)],fire:()=>[df(13)],pulse:()=>[wf()],shard:()=>[yf()],broken:()=>[xf()],sharpen:()=>[_f()],static:()=>[Jl(14)],growl:()=>Qe(3,i=>Ef(500+i*5,46+i*9)),scream:()=>Qe(3,i=>Af(520+i*5)),rasp:()=>Qe(2,i=>Tf(540+i*5)),laugh:()=>Qe(2,i=>Cf(560+i*5)),knife:()=>Qe(2,i=>Rf(580+i)),presence:()=>[Pf(590)],siren:()=>[If(600)],sirenSpeak:()=>Qe(2,i=>Df(610+i*4)),heavyStep:()=>Qe(2,i=>Uf(620+i*6)),void:()=>[pf(15)],rupture:()=>Qe(2,i=>wl(640+i,5.5,!1)),portalOpen:()=>[wl(650,6.5,!0)],portal:()=>[mf(16)]},IM=Object.freeze(Object.defineProperty({__proto__:null,RATE:oe,RECIPES:LM,add:$t,bladeBreak:xf,branchSnap:uf,breath:sa,buf:ge,cabinRoom:Ff,creak:rr,curve:pn,drive:Xn,filt:Jt,finish:be,fireBed:df,forestRoom:Nf,growl:Ef,heartbeat:gf,heavyStep:Uf,hitFlesh:Ql,knifeDrag:Rf,laugh:Cf,loop:Ps,loudness:Of,metalGrab:Mf,modal:Ln,nightBed:ff,owl:zf,pink:Uo,portalBed:mf,presence:Pf,pulse:wf,rakeScream:Af,rasp:Tf,rng:Me,rupture:wl,rustle:ra,shape:se,shard:yf,sharpen:_f,sirenSpeak:Df,sirenWail:If,staticBed:Jl,stepDirt:Kl,stepWood:cf,swing:vf,switchClick:yl,voice:ki,voidBed:pf,wander:Oe,white:ye,windBed:hf,wound:Sf},Symbol.toStringTag,{value:"Module"})),DM=""+new URL("bag-0-B9VYRqbi.mp3",import.meta.url).href,UM=""+new URL("bark-0-B3mnqcwe.mp3",import.meta.url).href,zM=""+new URL("bark-1-DZ5_Fu9j.mp3",import.meta.url).href,NM=""+new URL("breathIn-0-D_fcHqxI.mp3",import.meta.url).href,FM=""+new URL("breathIn-1-DuGK4L5d.mp3",import.meta.url).href,OM=""+new URL("breathIn-2-Dgsd-tEI.mp3",import.meta.url).href,VM=""+new URL("breathOut-0-C0ZNCuc3.mp3",import.meta.url).href,kM=""+new URL("breathOut-1-yOqsoejc.mp3",import.meta.url).href,BM=""+new URL("breathOut-2-SfdtvYAj.mp3",import.meta.url).href,qM=""+new URL("chase-0-DGvALNbV.mp3",import.meta.url).href,HM=""+new URL("creak-0-CfVxf7LI.mp3",import.meta.url).href,GM=""+new URL("creak-1-WberzT8a.mp3",import.meta.url).href,WM=""+new URL("creak-2-DTNKeMNo.mp3",import.meta.url).href,XM=""+new URL("creak-3-BRla4v2w.mp3",import.meta.url).href,YM=""+new URL("dread-0-Bt3o8H6d.mp3",import.meta.url).href,ZM=""+new URL("fire-0-BEET55jd.mp3",import.meta.url).href,$M=""+new URL("fizz-0-BH4Eub1h.mp3",import.meta.url).href,jM=""+new URL("gate-0-CLeBbwaL.mp3",import.meta.url).href,KM=""+new URL("gate-1-DXn67wd3.mp3",import.meta.url).href,JM=""+new URL("glass-0-DbVuCe2y.mp3",import.meta.url).href,QM=""+new URL("glass-1-8D46ss0V.mp3",import.meta.url).href,ty=""+new URL("growl-0-_0E67Mgz.mp3",import.meta.url).href,ey=""+new URL("growl-1-BdH1VhOp.mp3",import.meta.url).href,ny=""+new URL("growl-2-felI7IE_.mp3",import.meta.url).href,iy=""+new URL("heart-0-Ba3aF4oj.mp3",import.meta.url).href,oy=""+new URL("hit-0-BUuZrghQ.mp3",import.meta.url).href,sy=""+new URL("hit-1-B9e06-1b.mp3",import.meta.url).href,ry=""+new URL("hit-2-OdMrMemY.mp3",import.meta.url).href,ay=""+new URL("ignite-0-LmiS_Qen.mp3",import.meta.url).href,ly=""+new URL("knife-0-BAUgLw4R.mp3",import.meta.url).href,cy=""+new URL("knife-1-B9dJLJPb.mp3",import.meta.url).href,uy=""+new URL("knife-2-CLTSaMgj.mp3",import.meta.url).href,hy=""+new URL("knock-0-COH927ZF.mp3",import.meta.url).href,fy=""+new URL("knock-1-n2rBYyFv.mp3",import.meta.url).href,dy=""+new URL("knock-2-CPPzo520.mp3",import.meta.url).href,py=""+new URL("laugh-0-94hOiJag.mp3",import.meta.url).href,my=""+new URL("laugh-1-DjDThG9M.mp3",import.meta.url).href,gy=""+new URL("laugh-2-DgtVlwdo.mp3",import.meta.url).href,vy=""+new URL("metal-0-CdsKX0jK.mp3",import.meta.url).href,xy=""+new URL("metal-1-6XY_pIlt.mp3",import.meta.url).href,_y=""+new URL("musicBox-0-DPKhQWiG.mp3",import.meta.url).href,My=""+new URL("night-0-CXOdhY3L.mp3",import.meta.url).href,yy=""+new URL("owl-0-Dr6coo7e.mp3",import.meta.url).href,wy=""+new URL("owl-1-BTRrJA1S.mp3",import.meta.url).href,Sy=""+new URL("panic-0-CNSQiRmc.mp3",import.meta.url).href,by=""+new URL("paper-0-DxlwOr_b.mp3",import.meta.url).href,Ay=""+new URL("paper-1-CtrpNUf6.mp3",import.meta.url).href,Ey=""+new URL("rasp-0-CehTqLXC.mp3",import.meta.url).href,Ty=""+new URL("rasp-1-DmqXVFHx.mp3",import.meta.url).href,Cy=""+new URL("riser-0-Dj40_xYQ.mp3",import.meta.url).href,Ry=""+new URL("rope-0-DHYAz0pS.mp3",import.meta.url).href,Py=""+new URL("rope-1-D14zhcgJ.mp3",import.meta.url).href,Ly=""+new URL("rustle-0-dqPWz_S0.mp3",import.meta.url).href,Iy=""+new URL("rustle-1-DszdfhBl.mp3",import.meta.url).href,Dy=""+new URL("scream-0-C_eWm5Wr.mp3",import.meta.url).href,Uy=""+new URL("scream-1-C3BOvQxH.mp3",import.meta.url).href,zy=""+new URL("scream-2-BsGFJ2GF.mp3",import.meta.url).href,Ny=""+new URL("sharpen-0-BOVi2MVY.mp3",import.meta.url).href,Fy=""+new URL("siren-0-DTa4l5co.mp3",import.meta.url).href,Oy=""+new URL("siren-1-CmI1RqJU.mp3",import.meta.url).href,Vy=""+new URL("snap-0-D4hx1nC-.mp3",import.meta.url).href,ky=""+new URL("snap-1-PNWeWNmQ.mp3",import.meta.url).href,By=""+new URL("snap-2-D6PK7uzm.mp3",import.meta.url).href,qy=""+new URL("snap-3-BgkCYOWG.mp3",import.meta.url).href,Hy=""+new URL("stepDirt-0-DES6is5T.mp3",import.meta.url).href,Gy=""+new URL("stepDirt-1-B0CQBNQc.mp3",import.meta.url).href,Wy=""+new URL("stepDirt-2-BZu1e56L.mp3",import.meta.url).href,Xy=""+new URL("stepDirt-3-BxOguVr3.mp3",import.meta.url).href,Yy=""+new URL("stepDirt-4-7xcTlgwV.mp3",import.meta.url).href,Zy=""+new URL("stepDirt-5-BRgXoU2G.mp3",import.meta.url).href,$y=""+new URL("stepDirt-6-D74a84wc.mp3",import.meta.url).href,jy=""+new URL("stepDirt-7-BEyhTdiz.mp3",import.meta.url).href,Ky=""+new URL("stepWood-0-DU9k9htM.mp3",import.meta.url).href,Jy=""+new URL("stepWood-1-Bngt1C5C.mp3",import.meta.url).href,Qy=""+new URL("stepWood-2-DXNxdwDl.mp3",import.meta.url).href,t3=""+new URL("stepWood-3-CqtB6SEQ.mp3",import.meta.url).href,e3=""+new URL("stepWood-4-BFFs1uNp.mp3",import.meta.url).href,n3=""+new URL("stepWood-5-Bu6e0Svt.mp3",import.meta.url).href,i3=""+new URL("sting-0-SqqFDgCV.mp3",import.meta.url).href,o3=""+new URL("sting-1-BUff2mId.mp3",import.meta.url).href,s3=""+new URL("sting-2-BOFMAImg.mp3",import.meta.url).href,r3=""+new URL("swing-0-CdRu2RIZ.mp3",import.meta.url).href,a3=""+new URL("swing-1-B36bHqpr.mp3",import.meta.url).href,l3=""+new URL("swing-2--ZdNFWzA.mp3",import.meta.url).href,c3="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAOsQAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqrAwMDAwMDAwMDV1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAUlAAAAAAAADrGDJuz0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA7l8OQUFQAKWsVjJxTQAeAAFGAC/Map558wfj88+efQ89/U8eGGVPPPzzzz6GTDP/9DDzz3/+e6HnvT8888988//q9DDG0MMMM6n//V5h57/57+Yee/5+hn//oYYY0xp555GPxFg2A2BeFhBgLgFwQx0LsG8RYtk6DweMPGIx+PywAHh4eHgAAAhArAAAAAbqPj21G76qJYF/SC1lv4yA3Bx/Z1G5IEonZ2oVHkxMCs3HAMj7WfT0GDmFn+pb9Q80ymS6R5X0N13po3Ui5fUaOsv9b/1oaW1zdOsvumtRfe+z/0KlqWzqu1l6B44PAYBFzdWtN3+YGhkUT9ky+8uIf/XqJpYUAv7zNAbjAzSf//d1lI3IKyCYm6JLjnkdZtanSYAwM1CWTQETCWVtvOROabnGH/+3LECwASMVN5uYeQEmsx62ce0ABNQE9F1ZiwbOi6EQoY1Eh0j+YWmrMPwhB65YUfXMVCx1vH6sctf51x/n4qFEZERnpEv7Z+vHgRGdj/v6v9//G46r9909LV3bV9V//s4P96tEUig1T7/+M3+P///neomd/+nvAzW+J6XrvPx/nOv/SJDZ/Sk0PZcCagHu6bmxgAEHQAAAAGoOSwYcFGvFcr7n5PGVEWM+YC8FVWZGSg2RlDuHqsumZLEkVpHSiOAwZY9B4pjgMDI2ZI1HqMY3Yol8xLxITpYaG6LroHVpnTY9QNXW7oqNTB3rQL59BIvsaHjRkDyJqTUVLuccuqlBBlufMzyCVWhd9Z2rdNSVioyfTRPN66lJOg/vpV1X/1IOu51363f///+hV2uONICkgABJAADjD5h//7cMQHABH5U2WYx4AKQaVok57wABo5oOpIcXpgZBg2jehLASOEjr8sm4kjGplquYIKsCyImfUFTM/gQcZHpJOwJ5v1G8Leq0raIqXKbt/9dfNf9602J5tVmlcy/Xx6Pv/86ywvpoj9WQtM/8n+cU1/r0z/phUzi9jvH029/E0L1rnGvj/6+c//x9SQ3u/GiP4g5Mw/XJGgdGSBbK3Uzg5SxHWQRLp1PLtSsTG0YYG98yr50qhTxFKrTpNFxYWBSiOhhFhh6P1WO4zbPGOrUeVlgQsxZK0hbjQMYzEzq24ltYtb3iWjxItWGn3CgRtVsxb88+aXzS2Pma0Wz5ma4uswWF7EoxWhVfbvWNamsWtauLZs9ruCA5IkPsnXDluvnpIeGf////cqAF3TAGJEUgTFAZiTIDKZLsr/+3LECIDPsQM2h7DWQmA9JOGEiyEW5FnU/SjFWzUxXQk7sqNbSb5TvHFSDGPYW0qBEels6bW1Kx83BjLrTR7B8qBTeyMw1VprI5FO1dIijzklJW1WBhJi6BqhjtyTfj9qXmOUbimEkcwqlkgaFCzjQiIlRCAga6vt57xEIv//7f6AH1A+CmFrCIXgQrBYpJX1hzTOrdWAc5utOQ/DLAmzug61/shryl0mHKBP61qMLGVrYdfgl+a1OAoYoUrqSlJYVLHX4pSus3OLmpvvMLET6aV3Wv9TMlWibVUpTPCZhvHY1HJ9mabpeU46pCjQrQ4kYUBIRTazGPYyGBbkRNat16Gr3LZEXXX/////rehzIqWTV0bQEFIF78oQHkAA+uzlMFOgaS1+i3vLsWkEbf6tHZfMynk1TP8+8P/7cMQQANJR7yEMDFsKSMAjVPQXIZoXVh1mNVsbSIbaG3K+8+213WwlVBOwDT41KSn5XEgIaBUCkxMpERq6UKWYOs0L9K4PJgsjAg6xlKakVwkMzIqTbbZlIChkTMRGkKUpFKpTW3a66fy//3/////UiIphbRRxaCTGO7FI5ZhaEUKuJynPooBR18mYxSGCLD+hQMxmXyXiPWeRrQk8W19BalYqIpvP21sXyEp9LEzULhHY3rRBNFg/ASONlCEgbqKSLDRi8S0ErfUhzQ3fhkonylI+6aIS3rWm3XWYmVqToe6I1ymEVSz7XZlKm6dHbu3kWtKU/Lp1///+vZWceHA4IuMD4cBzqo4Y9mUwwxREgdGEMNKWMcF5JfKY+HwuAwvbOcybTtY+OmnY2rU5dJNdLJuPQzwfRKL/+3LED4IQ3gEWBgk7icE9o6SRluByxBOlTOH0cax56DW+k6xjOMxymY1qld7mMhXddcQY1FpKJKUimM+0roQScMqpOk6ObZ/pqzZfR/k91sh3pJ1ryNozr////9/9/3jCxFZoqgWQDyBmicgT/uHUWHS51wfTTnah9mKFTzQF0jXBtsPlDWyvqxhKGMpqpq4mZcvpFKmnK/FVSIraOOEwWKhuAhoKYlB9BHrbtcihQsPIZN9LBHMr2uiO9Xdmdr619V0N/q2z+7L+nb93U3+q+T6fp+n/mUVEIqBXCA4CMNHqySuUFdyjhNDxYlWqAAFl6pE61AUMobb3R96WFeh1DCjf1dQ4kFRIocjj0nElvUDsKhcqsLKZ6IqxpldnIzJdNd5f03Z6r/6f2/X+v/629f+n/331//66IP/7cMQmAgxB8x0hhLpJuMCi1GCn4YjWHjncJnFxQy9XHgUoiQwoiOsIndsZweHWwU6rK12bx9jzmGoKaMnKuEtxHG71TdGjn7/5vrzDZXvK3vWtky/SaQt2XsMl/vZkBOza8X/WflL/oX7VQxHrrsYTl0/da+Xzdyvv+WjaXxBqA8CorI3Y0WqMFjSaF9xFZdpI6clqqycGxFUAABppADlF0Uent3MSj27vVUadqxg6AgHhcFka3sdc/msibJWf3Bs7SrJroyJ59t9z+P+pH5+DmRhjeSkZ8WeLEp85r///z8IdSOtkvPbZLP//l//8bNpxMkh9DSAA0EHJwEFBGJrXVMB8Bq3QkGNepG7kCbbbiumkZk+N4qxkrELEzHAeI0dIFVoUgTXRlCTfOFcLnwoCA2BCoXHxQYH/+3LET4AOVfsVIwTfCWcQ5LT0jThYuQC0TfLyeMe50thTBhg6jjM0eYFf6F+v//q/f7fJ2t//ijjpetA1CGKP3sGKcD3xx9J4npcSxHLDfvYtM6netjFbcXG9S0ZIV81hOTIrmODFhT1rLSFG/r/zyPQpGvken6mf58zs+JxV95V8/////P9/XznzDqv9f////3/ty2izRcsDy1MLTdrWRTYUWmSDR+UptRalU4mKgBKgKtNOWhYDBOfXeKwTBOfoKAgGDaAUEipGGxXPIMJlyfUCBu0AUQOnOaFG3B7eMQFSbIDHHHggUc921w4XTRjfNnG1XqMf/1o7LzyXoLIK7R4x//7BoKGnB/QKHgoaHnS1AUQUW1L8Qm8uJOQNUAQtGFcnn7jIczSTEAYdkZi602t17TESR1HoAP/7cMR7gA2B+xInhTuJio2jaBMkAIdh5Jx0uutW9MhQEBK3+Yxpf2Q1DOrZszq39/qX/mf5v8t/////L/l60f6St/Tdv/qn//MGxEBfhOIkBkBFqzFwwnsOJvTocKDNFxgvYUJXXzJnF9e1WGZiVzNvEJ9CfW+N1+fE8vcw+fc15CfELnMOYf4v381lNScK///5Zf+Jh/+ThhiFxM1/89////K8CowWFjiVX+GU0oPhYVVTSRUORwKjDpVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUUgAAVqvE6yokNP5EpIaZRqxzm3Tesqjt/6Kj/+3LEpgIMicUS57BPAaU/3cjwozi//6oqI7enVFRUVUOz9L//ymVUf6r//6J+6qio7f9jFGkOzsYqIqHZ2Mqt/v+VSDxUPAKEgsKChMUdn0RU1RUR2MUymERooLFhqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7cMSgA8yeALEngK8IAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",u3="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA//twwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAKAAANeAAuLi4uLi4uLi5FRUVFRUVFRUVFXV1dXV1dXV1dXXR0dHR0dHR0dHSLi4uLi4uLi4uLoqKioqKioqKiorq6urq6urq6urrR0dHR0dHR0dHR6Ojo6Ojo6Ojo6P////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJATbAAAAAAAADXgCKgRjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cMQAAA+SEN4UNQACXzMp/ykwQuInXeB3PRETMM5hhn559Dzzz/88//8wnPmGGN/nuh58xp5+eeeeefnnnnnnnvPP/5hjdDzz3mGNMM6GVMMM//570MMaphjf+p5+ef+phhhhlT3/zyQxq/5555890MMMMIB4IsWycoFwAoAABAEcAACAQgthfkwXANg0ICRgWAVwRwRwVgZhsLhMJA6Fcc8+BtyIFCGgwnwh2uNAk91h04Xr5Pk4iHrhsYhD5uLjc3DC4FzhcwLn+eURQkjQgopgYIDBBPfppuzrFAClByyuQARn/vfhjMN/IYRAUoMuVv/QQTTTZby+blssjjJMnG//322m4+BcBBDNAnDpFyNIt//6H/88HSGJwi4zaRADRBMgZXImQ9X5evyRvMxCpZvMViMVgkD/+3LEB4ASPV+HuPaAGgSlafuesAF4HcS/5fk7JRTWzLgRULpopjgLwy1LAzBIANsYUdpYizFMJGOdxhj5kbL4FHJYoAthAMiSJM+aoqTdh7miKYczSWxIs/rJQFvI5oZl83rk02Uv+MIShoZDCDwHOX3WzpPWgl/zd5capBBMvqddaroot/8prUyy+nQYwNGMCUcaLcNjZU4AhmQAAAACX4NIgYucYg5SWQo5kSoXBIJZzbnJg7huPDuPE46H4NcFiDqWjyO10HrKGuvebTEWOkmjaO5GFH0+judp3fcKGxOSvY/iUWcXxtrlJf7qUm7t0MNjzn1/+7dLZa22zW12328ccWq7hKUUw/XCj9/7wneIK452/N+3koAAAACSsAUVeKOI6iZsaicWpn6bs98WWrlBNyRzD9WpJP/7cMQQgJI5LTUMsNaSU6Jk4ZYa0Hn6Qqh6fa0l12S2lHmB5sGQIk0lGaGhtsL1DaJXWToyf8+KZr2RPPYkS/pk2itOCiRRxqLbRMCI0SoAkVRRo0SNKSU3BUe8FovWekneDteKNnKl99Or/KeqqUbA1cBR4DMdRWWpDQM0gqIiIatWVGB2AJAAykdAS4bUcGCu4PxbJAdqJxhwp6PMuhuldqepopLVBY5DTtx9qL8OjKk5lbXFYlHiiVaFNYdWmAJVBaVpz3f8jE4yj9L1KN2etGzWgtGqr/AmAI5IqnNOuCQVs6lwodc9pJUxaspI9+1+nRlFu3nts8ueDpgkJUBoSqbEwFEjTAotQOPKuYoKWnihI0ed///89KIA5AACmYIFCJ9FygQ0NTSPu9W3+npiOxWUxC5C6Wn/+3LEDwCSTgsfDBi6yk9BYoGBn5kpMH6dqexZEnUyajf50nvjDzU9JLv66NTVNLYjTVr1uW1JaYV6O3SWNvntVWArKZFVbmtiuXpWEa1n/51Rsaqtl3kvDt3coibvVnGsJGvbqhcx3DpkSuVl2MzdCN/sqdbf0r0pr//////HowMrw6hThIVGtLi0lpiXytQ4kaT9fOrRR23ZlWdyzTXItD27ENuZKIeic1dk1uErFiTgyijk8UiV+k1LKWgitia+u+1NLpV+sa8s5crVZSEoMJGs8yUhiYUFEhVKQSyHQRhh3W3U1yFXe5bN+vdnWarV1zKVU1FTzk95o4d+Ze6Mv+b11Y+c+vR//////y4UA0SoQsLgsA4aDYfUue3VQYNsh8gNoXoVIC6hLy0sWfz1iQojC+hMKy3J5f/7cMQOABFeDxKnmVdCTcGhRPHDqHKpW7utYbrrSmbR02NLGjEmidJJG/JPgc+WjnNuYbZfUb//RV39bL4b5vM+Q+7szj7B1557eZmrOe6Po9FUw7vVZrHf6to+a31XW/N5ibIa6Wtzr//////8hIRqIFgpSoC4njIRROSjcVRcMBCkTCBhThwwnwhcTL22uuHcaS2Y0jWsxo8COxrcJlcYEZTybhPf5HLMzNuM+XcDM1beI6WtZhZjblvlrsGIMRGCZWr93djpmquXLayHfjfuvUY8iSchw/I4cKeWyT//5kf7/+5xjB6BeEbWFM8+kLMEty+VN//qbqQ+r+h0LOXUSSFjC9gsYlAWwY4dg4SiXzg5yRES8hVQJPEQXMBZXzUNxGNatLh4e+EVDw5EzOmNKu155ua4mlv/+3LEEIENcgkOJAVdSclBIaSBN3FzR1LFcmiN00btpEzzB0ZsuSsyJR5Ky1lM6lReG3Ob/wy8/pyeZkVBnvPLBLtC//Vui/R/zedrQjAqBeBehWEGBcTheBICsKw+cGACKBAJGgJB01C088E+tNFXskxcITVTNSkkH1n4qQkNW0syT21dyO6XUzH30LUZOd1dmNcxDXMte7uW1HleSv0K3vZXN/N9Ccv+6bvYj39W3Mq3Z0RKsZF////1tqb5iTx5hZjEMhgSVHOSxaJWQh2Fl5EAgiWplXrCYPZey/Yfzz2ZS1+qpshfdlhJ72GvXLwXlSYVpJWlWFZEBGRZB2ZKqPJ2alKH8Mj60v/8j//rmk5WceYmZ4OJ5Sl////9Oh5clHgIQpFoQYXIWQPmCLOFULsuPDE9rP4E2P/7cMQ0AAxuDREhhV1B2cHgwGC3MFzZ2rb4+vNQ+bD9l82f0Ezdf53ITSI7KADV3iEJqxCFmTLBZhAYAvSZJlZE64BIsCZ4jBCng0JCJk////9NBe7GLJXrq1uui1bo0kXZGowdv////6ZxAJsI2CpC8gdBKBjhxkkSQJwMMOQM5JCeCIHw0SAQAMCinlQ1SO7Ru8doctDblZBooznohUAQXZjCF2tNSOTJT3HYkCajmAQQEBBMrDBZiaG3sLiRF2ZyYnmC8M9////4ALFLJ6Y+UjZphDExmKf/1eQf//oalRmDSGoOghgFQIAbALgKoLYlBmAoF4Xb0Mxz1zUgzqoIKzSpf/+DqJYKJUMGcSriV2Hq7arDI2JU9cyL5NfuqyfaV1jHkaoOeUhsaiWMHP2i/qRHVWexqTH/+3LEWQFOGhEHAoVbgdHBoAAxtrnf///+i/r6ntW0yNk2RZ3RS9ST6T/+dPS9/1t/6Z1jpIArwRUE/HYFvCbhSicDDEMdptMq6VhWl0vXBNaV40JD56kSiJrtMxCIKmjIRhUXNRPCGmYcTRomyMKNBkeaiEYYQ0JuIeQhHsOYTrKEK/N///qrfuYv0azhkhsk5lUpJTrZqpkktX+i1H/UpH/ZNikF5EmEBEcByMAToPYXkEhHsWjDDAEgaw+I0EKhmiCFRCYRCcMwoudyoBOX9HzcpWlKVjN9Ho+nKqPlKrI6lLMZX0ehubMZymfQxnKYwYVmczfqJ///M9SlhWmMajlRDZSshqGMs1CtRNW///qLzf0UkloEkHKAugBeAoRQCfDDhOQixDHaJiJMPE2e9CMhsJNMwCENCP/7cMR4g85eDvIBhbfBz8IcABE3OCRzMn/NCNCPCI0//CRMJZNZ/+ahgTqxrP/zVrJ/KTWyw1/sMvNQwJ1zv+UsP2lL9lkP/zv/YayUjLWU1hrP/l8mWof+a0nRU7K/9fZJFS1oP2SMVs9FR81TIELSKUDbg5EVwcZEC+GVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LElwPOLgqsAI4dSAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",h3=""+new URL("tap-0-z8qGaz2b.mp3",import.meta.url).href,f3=""+new URL("thud-0-DIlr0N78.mp3",import.meta.url).href,d3=""+new URL("thud-1-DHyqrp3b.mp3",import.meta.url).href,p3=""+new URL("treeCreak-0-Db66_7Bi.mp3",import.meta.url).href,m3=""+new URL("treeCreak-1-BpWo9cE4.mp3",import.meta.url).href,g3=""+new URL("treeCreak-2-Cc0Fh9bz.mp3",import.meta.url).href,v3=""+new URL("whisper-0-C0F7yDN-.mp3",import.meta.url).href,x3=""+new URL("whisper-1-CG4JfZOe.mp3",import.meta.url).href,_3=""+new URL("whisper-2-FqF6NuL2.mp3",import.meta.url).href,M3=""+new URL("whisper-3-DUAt_ygN.mp3",import.meta.url).href,y3=""+new URL("wind-0-DgjpBMC-.mp3",import.meta.url).href,w3=""+new URL("windup-0-VJYaSZ4q.mp3",import.meta.url).href,S3=""+new URL("wound-0-BUg6yym7.mp3",import.meta.url).href,b3=""+new URL("wound-1-BwMYT5H3.mp3",import.meta.url).href,A3=Object.assign({"../assets/audio/bag-0.mp3":DM,"../assets/audio/bark-0.mp3":UM,"../assets/audio/bark-1.mp3":zM,"../assets/audio/breathIn-0.mp3":NM,"../assets/audio/breathIn-1.mp3":FM,"../assets/audio/breathIn-2.mp3":OM,"../assets/audio/breathOut-0.mp3":VM,"../assets/audio/breathOut-1.mp3":kM,"../assets/audio/breathOut-2.mp3":BM,"../assets/audio/chase-0.mp3":qM,"../assets/audio/creak-0.mp3":HM,"../assets/audio/creak-1.mp3":GM,"../assets/audio/creak-2.mp3":WM,"../assets/audio/creak-3.mp3":XM,"../assets/audio/dread-0.mp3":YM,"../assets/audio/fire-0.mp3":ZM,"../assets/audio/fizz-0.mp3":$M,"../assets/audio/gate-0.mp3":jM,"../assets/audio/gate-1.mp3":KM,"../assets/audio/glass-0.mp3":JM,"../assets/audio/glass-1.mp3":QM,"../assets/audio/growl-0.mp3":ty,"../assets/audio/growl-1.mp3":ey,"../assets/audio/growl-2.mp3":ny,"../assets/audio/heart-0.mp3":iy,"../assets/audio/hit-0.mp3":oy,"../assets/audio/hit-1.mp3":sy,"../assets/audio/hit-2.mp3":ry,"../assets/audio/ignite-0.mp3":ay,"../assets/audio/knife-0.mp3":ly,"../assets/audio/knife-1.mp3":cy,"../assets/audio/knife-2.mp3":uy,"../assets/audio/knock-0.mp3":hy,"../assets/audio/knock-1.mp3":fy,"../assets/audio/knock-2.mp3":dy,"../assets/audio/laugh-0.mp3":py,"../assets/audio/laugh-1.mp3":my,"../assets/audio/laugh-2.mp3":gy,"../assets/audio/metal-0.mp3":vy,"../assets/audio/metal-1.mp3":xy,"../assets/audio/musicBox-0.mp3":_y,"../assets/audio/night-0.mp3":My,"../assets/audio/owl-0.mp3":yy,"../assets/audio/owl-1.mp3":wy,"../assets/audio/panic-0.mp3":Sy,"../assets/audio/paper-0.mp3":by,"../assets/audio/paper-1.mp3":Ay,"../assets/audio/rasp-0.mp3":Ey,"../assets/audio/rasp-1.mp3":Ty,"../assets/audio/riser-0.mp3":Cy,"../assets/audio/rope-0.mp3":Ry,"../assets/audio/rope-1.mp3":Py,"../assets/audio/rustle-0.mp3":Ly,"../assets/audio/rustle-1.mp3":Iy,"../assets/audio/scream-0.mp3":Dy,"../assets/audio/scream-1.mp3":Uy,"../assets/audio/scream-2.mp3":zy,"../assets/audio/sharpen-0.mp3":Ny,"../assets/audio/siren-0.mp3":Fy,"../assets/audio/siren-1.mp3":Oy,"../assets/audio/snap-0.mp3":Vy,"../assets/audio/snap-1.mp3":ky,"../assets/audio/snap-2.mp3":By,"../assets/audio/snap-3.mp3":qy,"../assets/audio/stepDirt-0.mp3":Hy,"../assets/audio/stepDirt-1.mp3":Gy,"../assets/audio/stepDirt-2.mp3":Wy,"../assets/audio/stepDirt-3.mp3":Xy,"../assets/audio/stepDirt-4.mp3":Yy,"../assets/audio/stepDirt-5.mp3":Zy,"../assets/audio/stepDirt-6.mp3":$y,"../assets/audio/stepDirt-7.mp3":jy,"../assets/audio/stepWood-0.mp3":Ky,"../assets/audio/stepWood-1.mp3":Jy,"../assets/audio/stepWood-2.mp3":Qy,"../assets/audio/stepWood-3.mp3":t3,"../assets/audio/stepWood-4.mp3":e3,"../assets/audio/stepWood-5.mp3":n3,"../assets/audio/sting-0.mp3":i3,"../assets/audio/sting-1.mp3":o3,"../assets/audio/sting-2.mp3":s3,"../assets/audio/swing-0.mp3":r3,"../assets/audio/swing-1.mp3":a3,"../assets/audio/swing-2.mp3":l3,"../assets/audio/switchOff-0.mp3":c3,"../assets/audio/switchOn-0.mp3":u3,"../assets/audio/tap-0.mp3":h3,"../assets/audio/thud-0.mp3":f3,"../assets/audio/thud-1.mp3":d3,"../assets/audio/treeCreak-0.mp3":p3,"../assets/audio/treeCreak-1.mp3":m3,"../assets/audio/treeCreak-2.mp3":g3,"../assets/audio/whisper-0.mp3":v3,"../assets/audio/whisper-1.mp3":x3,"../assets/audio/whisper-2.mp3":_3,"../assets/audio/whisper-3.mp3":M3,"../assets/audio/wind-0.mp3":y3,"../assets/audio/windup-0.mp3":w3,"../assets/audio/wound-0.mp3":S3,"../assets/audio/wound-1.mp3":b3}),Ku={wind:0,night:0,fire:0,fizz:0,dread:0,chase:1.6},Vf=Object.entries(A3).map(([i,t])=>{const[,e,n]=i.match(/([A-Za-z]+)-(\d+)\.mp3$/);return{name:e,index:Number(n),url:t}}),M0=[...new Set(Vf.map(i=>i.name))];function E3(i,t,e){const n=Math.floor(t*.08),o=i.subarray(n,i.length-n),s=Math.floor(t*1.2);let r=o.length-s;e&&(r=Math.round(Math.floor(r/(e*t))*e*t));const a=o.slice(0,r);for(let l=0;l<s;l++){const c=l/s*(Math.PI/2);a[l]=o[l]*Math.sin(c)+o[a.length+l]*Math.cos(c)}return a}async function T3(i,t,e){const n=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new Set;await Promise.all(Vf.map(async({name:s,index:r,url:a})=>{try{const l=await fetch(a);if(!l.ok)throw new Error(String(l.status));let h=(await new n(1,1,i).decodeAudioData(await l.arrayBuffer())).getChannelData(0);s in Ku&&(h=E3(h,i,Ku[s])),t({name:s,index:r,channels:[h],level:Of(h)})}catch{o.add(s)}}));for(const s of o)e(s)}const C3={stepDirt:-31,stepWood:-31,wind:-33,night:-38,heart:-30,rustle:-30,metal:-26,paper:-29,swing:-26,hit:-17,wound:-16,breathIn:-33,breathOut:-34,creak:-30,treeCreak:-24,snap:-20,owl:-22,fire:-25,pulse:-17,shard:-22,broken:-18,sharpen:-26,static:-21,switchOn:-30,switchOff:-31,growl:-17,scream:-11,rasp:-19,laugh:-19,knife:-23,presence:-19,siren:-11,sirenSpeak:-14,heavyStep:-15,void:-31,rupture:-17,portalOpen:-15,portal:-19,knock:-16,tap:-21,whisper:-25,glass:-17,ignite:-20,fizz:-23,thud:-17,rope:-22,bark:-20,gate:-26,windup:-25,bag:-28,panic:-26,musicBox:-21,sting:-8,riser:-18,dread:-29,chase:-22},R3=1.25,P3=26,y0={siren:{ref:26,idle:["siren","sirenSpeak"],alert:["siren"],windup:["growl"],hurt:["sirenSpeak"],every:[26,55],reach:170,step:"heavyStep",stride:3.4,rate:.82,stepRef:9},rake:{ref:5,idle:["growl"],alert:["scream"],windup:["growl"],hurt:["scream"],every:[9,20],reach:45,step:"stepDirt",stride:.85,rate:1,stepRef:3},smile:{ref:5,idle:["laugh"],alert:["laugh"],windup:["rasp"],hurt:["scream"],every:[13,28],reach:50,step:"stepDirt",stride:1.5,rate:.9,stepRef:2.4},eyeless:{ref:4,idle:["rasp","knife"],alert:["knife","growl"],windup:["rasp"],hurt:["growl"],every:[8,19],reach:38,step:"stepDirt",stride:1.4,rate:1.06,stepRef:2.6},slender:{ref:7,idle:["presence"],alert:["presence"],windup:["presence"],hurt:["presence"],every:[14,26],reach:34,step:null,stride:1,rate:1,stepRef:1}},os=(i,t,e)=>Math.max(t,Math.min(e,i)),Ei=(i,t,e)=>{const n=os((e-i)/(t-i),0,1);return n*n*(3-2*n)},di=(i,t)=>i+(t-i)*Math.random(),Ju=i=>i[Math.floor(Math.random()*i.length)];function L3(i){const t=new Map,e=new Map,n=[],o=new Map,s=[];let r=null,a=null,l=null,c=!1,h=1,u=!1;const f={x:0,y:1.7,z:0,yaw:0};let d="title",m=!1,v=null;function p({name:M,index:b,channels:N,level:B}){t.has(M)||t.set(M,[]),t.get(M)[b]={channels:N,level:B,buffer:null},l&&(M==="forestRoom"||M==="cabinRoom")&&T()}const g=new Set(M0);let y=-1;T3(oe,M=>{u||p(M)},M=>g.delete(M)).catch(()=>g.clear()).then(()=>{y=g.size,y<M0.length&&S()});try{r=new Worker(new URL(""+new URL("render.worker-BhjeeRQ1.js",import.meta.url).href,import.meta.url),{type:"module"}),r.onmessage=({data:M})=>{if(!M.done)return p(M);r.terminate(),r=null},r.postMessage(M0),r.onerror=()=>{r=null,S()}}catch{S()}async function S(){const{RECIPES:M,loudness:b}=await RM(async()=>{const{RECIPES:N,loudness:B}=await Promise.resolve().then(()=>IM);return{RECIPES:N,loudness:B}},void 0,import.meta.url);for(const[N,B]of Object.entries(M)){if(u)return;t.has(N)||g.has(N)||(await new Promise(A=>setTimeout(A,30)),B().forEach((A,K)=>{const D=A instanceof Float32Array?[A]:A;p({name:N,index:K,channels:D,level:Math.max(...D.map(b))})}))}}function _(M){return M.buffer||(M.buffer=a.createBuffer(M.channels.length,M.channels[0].length,oe),M.channels.forEach((b,N)=>M.buffer.copyToChannel(b,N)),M.channels=null),M.buffer}const L=(M,b)=>{const N=a.createGain();return N.gain.value=M,b&&N.connect(b),N},C=()=>c?0:R3*h*h;function R(){const M=a.createDynamicsCompressor();M.threshold.value=-9,M.knee.value=6,M.ratio.value=10,M.attack.value=.003,M.release.value=.16,M.connect(a.destination);const b=L(C(),M),N=a.createBiquadFilter();N.type="lowpass",N.frequency.value=2e4,N.Q.value=.4;const B=L(1,N);N.connect(b);const A=a.createConvolver(),K=a.createConvolver();A.normalize=K.normalize=!0,A.connect(B),K.connect(b),l={master:b,wall:N,outside:B,forest:A,cabin:K,body:L(1,b),toForest:L(1,A),toCabin:L(0,K)},T()}function T(){for(const[M,b]of[[l.forest,"forestRoom"],[l.cabin,"cabinRoom"]]){const N=t.get(b)?.[0];if(N&&!M.buffer){const B=_(N);B.sampleRate===a.sampleRate?M.buffer=B:E(B).then(A=>{u||(M.buffer=A)}).catch(()=>{})}}}function E(M){const b=new OfflineAudioContext(M.numberOfChannels,Math.ceil(M.duration*a.sampleRate),a.sampleRate),N=b.createBufferSource();return N.buffer=M,N.connect(b.destination),N.start(),b.startRendering()}const w=(M,b,N=.25)=>M.setTargetAtTime(b,a.currentTime,N);function U(){if(!u)try{if(!a){const M=window.AudioContext||window.webkitAudioContext;if(!M)return;a=new M,R()}a.state==="suspended"&&a.resume()?.catch?.(()=>{})}catch{a=null,l=null}}function Y(M){c=!!M,l&&w(l.master.gain,C(),.05)}function k(M){h=os(Number(M)||0,0,1),l&&w(l.master.gain,C(),.05)}function Z(M){const b=t.get(M)?.filter(Boolean);if(!b?.length)return null;let N=Ju(b);return b.length>1&&N===b.last&&(N=b[(b.indexOf(N)+1)%b.length]),b.last=N,N}const it=(M,b)=>Math.min(3,10**(((C3[M]??-24)-b.level)/20));function F(M,b={}){if(!l||u||n.length>=P3)return null;const N=Z(M);if(!N)return null;try{const B=a.createBufferSource();B.buffer=_(N),B.playbackRate.value=(b.rate??1)*di(.96,1.04);const A=L(it(M,N)*(b.gain??1)*di(.88,1.08));B.connect(A);const K={src:B,amp:A,name:M,tag:b.tag,at:b.at,y:b.y??1.4,follow:b.follow,pan:null,air:null};let D=A,J=b.wet??.25;if(b.at){const At=Math.hypot(b.at.x-f.x,b.at.z-f.z);K.air=a.createBiquadFilter(),K.air.type="lowpass",K.air.Q.value=.4,K.pan=a.createPanner(),K.pan.panningModel="HRTF",K.pan.distanceModel="inverse",K.pan.refDistance=b.ref??4,K.pan.rolloffFactor=1.15,A.connect(K.air).connect(K.pan),D=K.pan,q(K,0),J=.3+.9*Ei(5,60,At)}const ct=m&&!b.outside&&!b.at;return D.connect(b.at||b.outside?l.outside:l.body),J>0&&D.connect(L(J,ct?l.toCabin:l.toForest)),B.onended=()=>{const At=n.indexOf(K);At>=0&&n.splice(At,1),D.disconnect()},B.start(a.currentTime+(b.delay??0)),n.push(K),o.set(M,(o.get(M)||0)+1),K}catch{return null}}function mt(M,b,N,B,A){M.positionX?A?(w(M.positionX,b,A),w(M.positionY,N,A),w(M.positionZ,B,A)):(M.positionX.value=b,M.positionY.value=N,M.positionZ.value=B):M.setPosition(b,N,B)}function q(M,b){const N=Math.hypot(M.at.x-f.x,M.at.z-f.z),B=900+17e3*Math.exp(-N/38);b?w(M.air.frequency,B,b):M.air.frequency.value=B,mt(M.pan,M.at.x,M.y,M.at.z,b)}function ot(M,b,{outside:N=!0,at:B=null,y:A=1,ref:K=3,time:D=.6,sound:J=M}={}){let ct=e.get(M);if(!ct){const xt=t.get(J)?.[0];if(!xt||b<.001)return;const vt=a.createBufferSource();vt.buffer=_(xt),vt.loop=!0;const tt=L(0);let st=null;vt.connect(tt),B?(st=a.createPanner(),st.panningModel="HRTF",st.distanceModel="inverse",st.refDistance=K,st.rolloffFactor=1.4,mt(st,B.x,A,B.z,0),tt.connect(st),st.connect(N?l.outside:l.body)):tt.connect(N?l.outside:l.body),vt.start(0,Math.random()*vt.buffer.duration),ct={src:vt,amp:tt,pan:st,at:B,unit:it(J,xt),last:-1},e.set(M,ct)}ct.pan&&ct.at!==B&&(ct.at=B,mt(ct.pan,B.x,A,B.z,.12));const At=b*ct.unit;Math.abs(At-ct.last)>4e-4&&(ct.last=At,w(ct.amp.gain,At,D))}function Tt(M,b=.25){for(const N of n)if(M(N)){w(N.amp.gain,0,b);try{N.src.stop(a.currentTime+b*5)}catch{}}}const P=new Map;let X=[],dt=null,x=0,z=9,W=.5,nt=!0,et=0,lt=6,Mt=0,gt={x:0,z:0};function rt(M){let b=P.get(M);if(!b){const N=y0[M.type];b={state:M.state,x:M.x,z:M.z,next:di(2,N?N.every[1]:20),quiet:0},P.set(M,b)}return b}function pt(M,b,N){const B=y0[M.type];if(!B||M.distanceToPlayer>B.reach)return;const A=Ju(B[N]);if(A==="siren"&&N==="idle"){if(lt>0)return;lt=24}N!=="idle"&&Tt(D=>D.tag===M.id,.05);const K=M.type==="smile"&&A==="scream"?.72:M.type==="eyeless"&&A==="growl"?1.2:1;F(A,{at:M,y:M.type==="siren"?7:M.type==="rake"?.8:1.7,ref:B.ref,follow:!0,tag:M.id,rate:K}),b.next=di(...B.every),b.quiet=1.1}function H(M,b){let N=1/0;lt-=M;for(let B=0;B<b.length;B++){const A=b[B],K=y0[A.type];if(!K)continue;const D=rt(A),J=A.distanceToPlayer;if(A.state!=="FLEEING"&&!A.friend&&J<N&&(N=J),D.quiet-=M,A.state!==D.state){const At=D.state!=="CHASE"&&D.state!=="WINDUP"&&D.state!=="ATTACK"&&D.state!=="STAGGERED";A.state==="CHASE"&&At?pt(A,D,"alert"):A.state==="WINDUP"&&D.quiet<=0?pt(A,D,"windup"):(A.state==="STAGGERED"||A.state==="FLEEING"&&D.state!=="STAGGERED")&&pt(A,D,"hurt"),D.state=A.state}D.next-=M*(A.state==="CHASE"?2.2:A.state==="STALK"?1.3:1),D.next<=0&&(D.next=di(...K.every),A.state!=="STAGGERED"&&A.state!=="GUARD"&&A.state!=="CALM"&&pt(A,D,"idle"));const ct=Math.hypot(A.x-D.x,A.z-D.z);ct>K.stride&&(ct<6&&K.step&&J<K.stepRef*11&&F(K.step,{at:{x:A.x,z:A.z},y:.1,ref:K.stepRef,rate:K.rate,gain:A.state==="CHASE"?1.5:1}),D.x=A.x,D.z=A.z)}return N}function Pt(M){if(m&&Math.random()<.6){F("creak",{at:{x:f.x+di(-2.5,2.5),z:f.z+di(-2.5,2.5)},y:di(0,3),ref:2});return}const b=Math.random()*Math.PI*2,N=di(9,34),B={x:f.x+Math.cos(b)*N,z:f.z+Math.sin(b)*N},A=Math.random();A<.22&&M<.45?F("owl",{at:B,y:9,ref:9}):A<.68?F("treeCreak",{at:B,y:6,ref:7}):F("snap",{at:B,y:.3,ref:6})}function bt(M,b,N,B){if(!(!l||!N||u))try{const A=os(M||0,0,.1);x+=A;const K=N.player;v=N;const D=N.screen==="playing";N.screen!==d&&((N.screen==="gameover"||N.screen==="victory")&&Tt(()=>!0,.35),N.screen==="victory"&&F("portalOpen",{gain:.6}),d=N.screen),f.x=K.x,f.y=K.y,f.z=K.z,f.yaw=K.yaw;const J=a.listener,ct=-Math.sin(K.yaw),At=-Math.cos(K.yaw);J.positionX?(w(J.positionX,K.x,.02),w(J.positionY,K.y,.02),w(J.positionZ,K.z,.02),w(J.forwardX,ct,.02),w(J.forwardZ,At,.02)):(J.setPosition(K.x,K.y,K.z),J.setOrientation(ct,0,At,0,1,0));const xt=Et.CABIN_POS;m=D&&Math.abs(K.x-xt.x)<3.6&&Math.abs(K.z-xt.z)<3;const vt=os(N.progression.voidCorruption||0,0,1),tt=N.screen==="gameover";w(l.wall.frequency,m?1100:tt?260:d==="paused"?700:2e4,.18),w(l.outside.gain,m?.72:d==="paused"?.4:1,.2),w(l.toCabin.gain,m?.9:0,.1);const st=D&&B?H(A,B):1/0;for(const Ut of n)Ut.follow&&Ut.pan&&q(Ut,.05);const at=Ei(9,27,st),Ct=N.mood;ot("wind",(.75+vt*.5+Ct.gust*1.1)*(tt?.5:1)),ot("dread",D&&!N.progression.activeLore?Ei(.25,.9,Ct.dread)*(1-Ct.hunt*.5):0,{outside:!1,time:1.6}),ot("chase",D&&!N.progression.activeLore?Ei(.15,.8,Ct.hunt)*(m?.35:1):0,{outside:!1,time:Ct.hunt>.5?.35:1.4}),ot("fizz",Mt>0&&D?Math.min(1,Mt/2):0,{at:gt,y:.3,ref:2.2,time:.15}),Mt>0&&(Mt-=A),ot("night",tt?0:at*Math.pow(1-vt,1.6),{time:at<.5?.25:2.5}),ot("fire",1,{outside:!1,at:{x:xt.x-2.65,z:xt.z+1.25},y:.5,ref:1.3});let Gt=null,Ft=24;for(let Ut=0;Ut<X.length;Ut++){const kt=Math.hypot(X[Ut].x-K.x,X[Ut].z-K.z);kt<Ft&&(Ft=kt,Gt=X[Ut])}if(Gt&&(dt=Gt),dt&&ot("torch",Gt?Ei(24,14,Ft):0,{sound:"fire",at:dt,y:1.6,ref:1.1,time:.3}),ot("void",tt?.7:vt<.05?0:.35+vt*1.5,{time:1.5}),ot("portal",N.progression.portalOpen&&D?1:0,{at:Et.PORTAL_POS,y:3,ref:7}),ot("static",D?Math.pow(os(K.staticIntensity||0,0,1),1.3):0,{outside:!1,time:.05}),!D||N.progression.activeLore)return;z-=A,z<=0&&(z=di(11,30)*(1-vt*.45),Pt(vt));const V=K.health/K.maxHealth,Dt=K.sanity/K.maxSanity,_t=Math.max(Ei(.6,.1,V),Ei(.6,.15,Dt)*.8,Ei(84,150,K.heartbeatRate||62),(K.staticIntensity||0)*.7);W-=A,W<=0&&(W=60/os(K.heartbeatRate||62,48,170),_t>.1&&F("heart",{gain:.35+_t*1.3,wet:0}));const Rt=Math.max(Ei(.6,.12,K.stamina/K.maxStamina),_t>.55?_t*.7:0);et-=A,et<=0&&(Rt>.08&&(F(nt?"breathIn":"breathOut",{gain:.35+Rt*1.25,rate:.92+Rt*.22,wet:.08}),nt=!nt),et=1.05-Rt*.5)}catch{}}const Lt={"player:footstep":M=>{const b=v?.player.isCrouching;F(M?.surface==="wood"?"stepWood":"stepDirt",{gain:M?.sprinting?1.5:b?.4:.9,rate:M?.sprinting?1.07:b?.92:1,wet:M?.surface==="wood"?.4:.1})},"flashlight:toggle":M=>F(M?.on?"switchOn":"switchOff",{wet:.12}),"weapon:swing":()=>F("swing",{wet:.1}),"weapon:hit":M=>F("hit",{wet:.35,gain:M?.result?.parried?1.2:1})&&M?.result?.parried&&F("metal",{gain:1.6,rate:1.2}),"weapon:broken":()=>F("broken",{wet:.4,delay:.03}),"item:pickup":M=>{const b=M?.type||M?.kind;b==="shard"?F("shard",{wet:.6}):b==="whetstone"?F("sharpen",{wet:.3}):b==="weapon"?F("metal",{wet:.4}):b==="pocket"?(F("rustle",{wet:.2}),M.kind==="music"?F("windup",{delay:.3,wet:.2}):M.kind==="bottle"&&F("tap",{delay:.12,wet:.2,rate:1.7,gain:.5})):(F("rustle",{wet:.2}),F("switchOn",{delay:.24,wet:.2,rate:.85}))},"player:damage":()=>F("wound",{wet:.15}),"void:pulse":()=>F("pulse",{wet:.7}),"void:phase":()=>F("rupture",{outside:!0,wet:.5}),"portal:opened":()=>F("portalOpen",{at:Et.PORTAL_POS,y:3,ref:40}),"lore:open":()=>F("paper"),"lore:close":()=>F("paper",{gain:.6,rate:1.1}),"game:gameover":()=>F("rupture",{rate:.6,gain:.8}),"item:use":M=>{M?.ok&&(M.item==="bandage"?F("bag",{wet:.1}):M.item==="pills"?F("rustle",{wet:.1,rate:1.5})&&F("breathOut",{delay:.7,gain:2,wet:.1}):(M.item==="bottle"||M.item==="flare")&&F("swing",{wet:.1,rate:.9}))},"item:break":M=>F("glass",{at:M,y:.2,ref:9}),"flare:lit":M=>{F("ignite",{at:M,y:.2,ref:4}),gt={x:M.x,z:M.z},Mt=M.seconds},"music:start":()=>{F("windup",{wet:.15}),F("musicBox",{delay:.45,wet:.7,tag:"music",rate:.97})},"memory:lost":()=>F("whisper",{wet:.6,gain:1.2,rate:.85}),"creature:spotted":M=>M.type==="slender"&&F("presence",{at:M,ref:9,gain:.8}),"creature:flinch":M=>F("growl",{at:M,y:.8,ref:6,rate:1.25,gain:.8}),"creature:blink":M=>M.distanceToPlayer<40&&F("snap",{at:{x:M.x,z:M.z},y:.3,ref:5,gain:.7}),"creature:held":M=>F("hit",{at:M,ref:7})&&F("scream",{at:M,ref:7,rate:.8,delay:.1}),"creature:remember":()=>F("breathIn",{wet:.3,gain:2}),"siren:call":M=>{Tt(b=>b.tag===M.id,.05),F("siren",{at:M,y:7,ref:40,gain:1.25,follow:!0,tag:M.id}),lt=30},"cabin:knock":M=>F("knock",{at:M,y:1.4,ref:3.5}),scare:M=>F(M.sound,{gain:M.gain,rate:M.rate,delay:M.delay,y:M.y,ref:M.sound==="bark"?9:M.sound==="whisper"?1.6:4,wet:.35,at:M.x===void 0?void 0:{x:M.x,z:M.z}}),"game:wake":()=>{P.clear(),z=14,Mt=0,F("panic",{wet:.15})},"game:restart":()=>{P.clear(),Mt=0,z=9,lt=6}};for(const[M,b]of Object.entries(Lt)){const N=i?.on?.(M,b);N&&s.push(N)}function It(){u||(u=!0,s.forEach(M=>M()),r?.terminate(),a?.close?.().catch?.(()=>{}),a=null,l=null)}function Ot(){return{output:C(),ready:t.size,rendering:!!r||y<0,recorded:y,context:a?.state??"none",voices:n.map(M=>M.name),heard:Object.fromEntries(o),beds:Object.fromEntries([...e].map(([M,b])=>[M,+b.last.toFixed(3)]))}}function I(M){X=M}return{init:U,update:bt,setMuted:Y,setVolume:k,setFlames:I,dispose:It,inspect:Ot}}function Ti(i,t,e){return i<t?t:i>e?e:i}const Bs=380,ns=18,ai=48,Qu=58,I3=20;function D3(i,t,e){const n=t&&typeof t.fov=="number"?t.fov:72,o=new G,s=new G,r=new G,a=new G,l=new G,c=new G,h=new G;let u=0,f=0,d=n,m=!1,v=!1,p=0;const g=3.2;let y=!1,S=0;const _=3.6;let L=!1;const C=new Float32Array(Bs*3),R=new Float32Array(Bs*3),T=new Float32Array(Bs);for(let I=0;I<Bs;I++){const M=I*3;C[M+0]=Math.random(),C[M+1]=Math.random(),C[M+2]=Math.random(),R[M+0]=Math.random(),R[M+1]=Math.random(),R[M+2]=I/Bs,T[I]=.55+Math.random()*1.15}const E=new Ee;E.setAttribute("position",new ie(C,3)),E.setAttribute("aSeed",new ie(R,3)),E.setAttribute("aScale",new ie(T,1));const w=new xn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uTime:{value:0},uPlayerPos:{value:new G(0,1.72,32)},uCorruption:{value:0},uDensity:{value:1},uPixelRatio:{value:1}},vertexShader:`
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

        vec3 box = vec3(${Qu.toFixed(1)}, ${I3.toFixed(1)}, ${Qu.toFixed(1)});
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
    `}),U=new jr(E,w);U.frustumCulled=!1,U.renderOrder=4,i.add(U);const Y=Be.uPulse.value.set(0,0,0,0),k=new Float32Array(ns*3),Z=new Float32Array(ns),it=new Float32Array(ns);for(let I=0;I<ns;I++){const M=1-I/(ns-1);Z[I]=I===0?44:12+M*22,it[I]=I===0?1:Math.pow(M,1.55)*.72}const F=new Ee;F.setAttribute("position",new ie(k,3)),F.setAttribute("aSize",new ie(Z,1)),F.setAttribute("aAlpha",new ie(it,1));const mt=new xn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ui,uniforms:{uGlobalAlpha:{value:0},uPixelRatio:{value:1},uColor:{value:new Kt(10406143)},uTipColor:{value:new Kt(15911033)}},vertexShader:`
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
    `}),q=new jr(F,mt);q.visible=!1,q.frustumCulled=!1,q.renderOrder=9,i.add(q);const ot=new Float32Array(ai*3),Tt=new Float32Array(ai*3),P=new Float32Array(ai*3),X=new Float32Array(ai),dt=new Float32Array(ai),x=new Float32Array(ai),z=new Float32Array(ai);let W=0,nt=0;const et=new Ee;et.setAttribute("position",new ie(ot,3)),et.setAttribute("aColor",new ie(P,3)),et.setAttribute("aSize",new ie(x,1)),et.setAttribute("aAlpha",new ie(z,1));const lt=new xn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uPixelRatio:{value:1}},vertexShader:`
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
    `}),Mt=new jr(et,lt);Mt.visible=!1,Mt.frustumCulled=!1,Mt.renderOrder=7,i.add(Mt);function gt(I,M,b,N,B,A,K,D,J,ct,At,xt,vt){for(let tt=0;tt<N;tt++){const st=W;W=(W+1)%ai;const at=st*3;ot[at+0]=I+(Math.random()-.5)*.25,ot[at+1]=M+(Math.random()-.5)*.25,ot[at+2]=b+(Math.random()-.5)*.25;const Ct=Math.random()*Math.PI*2,Gt=.15+Math.random()*.85,Ft=At*(.45+Math.random()*.75);Tt[at+0]=Math.cos(Ct)*Ft,Tt[at+1]=Gt*Ft,Tt[at+2]=Math.sin(Ct)*Ft;const V=Math.random();P[at+0]=B+(D-B)*V,P[at+1]=A+(J-A)*V,P[at+2]=K+(ct-K)*V;const Dt=vt*(.65+Math.random()*.65);X[st]=Dt,dt[st]=Dt,x[st]=xt*(.7+Math.random()*.7),z[st]=1}nt=Math.min(ai,nt+N),Mt.visible=!0,et.attributes.position.needsUpdate=!0,et.attributes.aColor.needsUpdate=!0,et.attributes.aSize.needsUpdate=!0,et.attributes.aAlpha.needsUpdate=!0}function rt(I){u=Ti(u+(I||0),0,1)}function pt(I,M){const b=I&&typeof I.x=="number"?I.x:t.position.x,N=I&&typeof I.y=="number"?I.y:t.position.y-1,B=I&&typeof I.z=="number"?I.z:t.position.z;if(o.set(b,N,B),Y.set(b,B,0,0),v=!0,p=0,M&&typeof M.x=="number"&&typeof M.z=="number"){c.set(b,N+1.15,B);const A=M.x,K=M.z,D=typeof M.y=="number"?M.y+1.2:N+1.2;a.set(A-b,D-c.y,K-B);const J=a.length(),ct=Math.min(J,34);J>.5&&a.multiplyScalar(ct/J),s.copy(c).add(a),l.copy(c).lerp(s,.5),l.y+=3+Math.min(4,ct*.08),L=!0,y=!0,S=0,q.visible=!0}else L=!1,y=!1,q.visible=!1}function H(I,M){const b=1-I;M.x=b*b*c.x+2*b*I*l.x+I*I*s.x,M.y=b*b*c.y+2*b*I*l.y+I*I*s.y,M.z=b*b*c.z+2*b*I*l.z+I*I*s.z}const Pt=[];function bt(I,M){!e||typeof e.on!="function"||(e.on(I,M),Pt.push([I,M]))}bt("void:pulse",I=>{pt(I?.origin,I?.targetPos),rt(.28)}),bt("weapon:hit",I=>{const M=I?.result||I,b=!!M?.parried,N=M?.point;let B,A,K;N&&typeof N.x=="number"?(B=N.x,A=typeof N.y=="number"?N.y:t.position.y,K=N.z):(t.getWorldPosition(h),t.getWorldDirection(r),B=h.x+r.x*1.9,A=h.y+r.y*1.9,K=h.z+r.z*1.9),b?(gt(B,A,K,24,1,.88,.45,1,.98,.85,6.2,26,.52),rt(.46)):(gt(B,A,K,16,.95,.36,.16,.72,.12,.12,4.8,20,.42),rt(.32))}),bt("weapon:broken",()=>{t.getWorldPosition(h),t.getWorldDirection(r),gt(h.x+r.x*.95,h.y+r.y*.95-.15,h.z+r.z*.95,26,.82,.86,.92,.95,.42,.18,4.2,24,.72),rt(.65)}),bt("player:damage",()=>{t.getWorldPosition(h),t.getWorldDirection(r),gt(h.x+r.x*.7,h.y+r.y*.7,h.z+r.z*.7,14,.78,.12,.12,.45,.04,.04,2.6,28,.42),rt(.75)}),bt("portal:opened",I=>{const M=typeof I?.x=="number"?I.x:0,b=typeof I?.z=="number"?I.z:-24;gt(M,3.2,b,38,1,.74,.28,.82,.22,.18,9.5,42,1.35),rt(.55)}),bt("void:phase",I=>{const M=I?.index??0;rt(.22+M*.07)});function Lt(I,M,b,N){const B=Ti(I||.016,.001,.05),A=M||0,K=Ti(b?.progression?.voidCorruption??0,0,1),D=typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1;let J=1;if(b?.quality==="medium"?J=.65:b?.quality==="low"&&(J=.35),w.uniforms.uTime.value=A,w.uniforms.uCorruption.value=K,w.uniforms.uDensity.value=J,w.uniforms.uPixelRatio.value=D,N?w.uniforms.uPlayerPos.value.set(N.x,typeof N.y=="number"?N.y:1.72,N.z):t&&w.uniforms.uPlayerPos.value.copy(t.position),v){p+=B;const vt=Ti(p/g,0,1),tt=1.5+Math.pow(vt,.72)*72;Y.z=tt,Y.w=vt<.12?vt/.12:Math.pow(1-(vt-.12)/.88,1.45),p>=g&&(v=!1,Y.w=0)}if(y&&L){S+=B;const vt=Ti(S/_,0,1),tt=Ti(Math.pow(vt/.72,.82),0,1),st=F.attributes.position;for(let Ct=0;Ct<ns;Ct++){const Gt=Ct*.028,Ft=Ti(tt-Gt,0,1);H(Ft,a);const V=Math.sin(A*7.5-Ct*.55)*.16*(1-vt*.4),Dt=Math.cos(A*5.2-Ct*.4)*.14,_t=Ct*3;k[_t+0]=a.x+V,k[_t+1]=a.y+Dt+(vt>.72?Math.sin((vt-.72)*14)*.25:0),k[_t+2]=a.z-V*.6}st.needsUpdate=!0;const at=vt<.1?vt/.1:vt>.76?1-(vt-.76)/.24:1;mt.uniforms.uGlobalAlpha.value=Ti(at,0,1),mt.uniforms.uPixelRatio.value=D,b?.progression?.portalOpen?(mt.uniforms.uColor.value.setHex(15244349),mt.uniforms.uTipColor.value.setHex(16773314)):(mt.uniforms.uColor.value.setHex(10406143),mt.uniforms.uTipColor.value.setHex(15911033)),S>=_&&(y=!1,q.visible=!1)}if(nt>0){lt.uniforms.uPixelRatio.value=D;let vt=0;const tt=Math.exp(-B*2.8);for(let st=0;st<ai;st++){if(X[st]<=0){z[st]=0;continue}if(X[st]-=B,X[st]<=0){X[st]=0,z[st]=0;continue}vt++;const at=st*3;Tt[at+0]*=tt,Tt[at+1]=Tt[at+1]*tt-6.8*B,Tt[at+2]*=tt,ot[at+0]+=Tt[at+0]*B,ot[at+1]+=Tt[at+1]*B,ot[at+2]+=Tt[at+2]*B,z[st]=Ti(X[st]/Math.max(.05,dt[st]),0,1)}nt=vt,et.attributes.position.needsUpdate=!0,et.attributes.aAlpha.needsUpdate=!0,vt===0&&(Mt.visible=!1)}const ct=!b||b.screen==="playing";u>0&&(u=Math.max(0,u-B*1.65));const At=u*u,xt=ct?At*5.2+(v&&p<.8?Math.sin(p/.8*Math.PI)*2.6:0):0;if(f+=(xt-f)*Math.min(1,B*14),t){const vt=n+f;Math.abs(vt-d)>.02?(t.fov=vt,d=vt,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()):Math.abs(f)<=.02&&d!==n&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix()),ct&&At>.001?(t.rotation.z=Math.sin(A*47)*At*.028,m=!0):m&&(t.rotation.z=0,m=!1)}}function It(){u=0,f=0,v=!1,p=0,Y.w=0,y=!1,S=0,L=!1,q.visible=!1;for(let I=0;I<ai;I++)X[I]=0,z[I]=0;nt=0,Mt.visible=!1,et.attributes.aAlpha.needsUpdate=!0,w.uniforms.uCorruption.value=0,t&&(t.fov=n,d=n,typeof t.updateProjectionMatrix=="function"&&t.updateProjectionMatrix(),t.rotation.z=0,m=!1)}function Ot(){for(let I=0;I<Pt.length;I++){const[M,b]=Pt[I];e&&typeof e.off=="function"&&e.off(M,b)}Pt.length=0,i.remove(U),i.remove(q),i.remove(Mt),E.dispose(),w.dispose(),F.dispose(),mt.dispose(),et.dispose(),lt.dispose()}return{update:Lt,triggerPulseWave:pt,addTrauma:rt,reset:It,dispose:Ot}}const Ve=(i,t)=>i+(t-i)*Math.random(),Hr=i=>i[Math.floor(Math.random()*i.length)],U3={slender:{y:3.02,z:.06,near:.6,pose:"CHASE"},rake:{y:.97,z:.62,near:.36,pose:"CHASE"},siren:{y:6.33,z:.1,x:.3,near:2.15,pose:"CHASE"},smile:{y:1.72,z:.12,near:.4,pose:"CHASE"},eyeless:{y:1.72,z:.1,near:.4,pose:"CHASE"}},z3={slender:"presence",rake:"scream",siren:"siren",smile:"laugh",eyeless:"rasp"},N3=["Atrás de você","Volta","Não olha pra cima","Ela está te chamando","Já são dez","Apaga a luz"];function F3(){const i=[[.001,0],[.075,.01],[.085,.07],[.068,.14],[.095,.38],[.115,.5],[.15,.78],[.168,.92],[.14,1.08],[.178,1.26],[.205,1.38],[.17,1.46],[.078,1.53],[.072,1.56],[.1,1.62],[.112,1.71],[.098,1.8],[.05,1.86],[.001,1.875]],t=new Bl(i.map(([s,r])=>new Vt(s,r))),e=new Bi(t.getPoints(70),40);Do(e,(s,r,a)=>{const l=Math.atan2(a,s);return(Math.sin(l*7+r*5)*.5+Math.sin(l*13-r*9+Math.sin(r*6)*2)*.35)*.0085*Math.min(1,r*4)+Math.sin(r*31+l*2)*.003}),e.scale(1.16,1,.8),e.translate(0,-8.78,0);const n=[];for(let s=0;s<=14;s++)n.push([Math.sin(s*.9)*.01,-s*.517,0,.012]);const o=[[-7.235,.082],[-7.62,.176],[-8.02,.16],[-8.42,.098]].map(([s,r],a)=>ft(new mn(r,.011,5,24).rotateX(Math.PI/2+.07*(a-1)).scale(1.17,1,.82).translate(0,s,0),4009760));return Un([ft(e,7234386),ft(we(n,{sides:6}),6968892),...o])}function O3(i){const t=new Float32Array(i*6),e=new Float32Array(i*2),n=new Ee;n.setAttribute("position",new ie(t,3)),n.setAttribute("aGlow",new ie(e,1));const o=new xn({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uScale:{value:600}},vertexShader:`attribute float aGlow; varying float vG; uniform float uScale;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vG = aGlow; gl_Position = projectionMatrix * mv; gl_PointSize = max(2.0, 0.055 * uScale / -mv.z); }`,fragmentShader:`varying float vG;
      void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.2, d) * vG; if (a < 0.004) discard; gl_FragColor = vec4(vec3(1.0, 0.82, 0.42) * a * 1.5, a); }`}),s=new jr(n,o);return s.frustumCulled=!1,s.visible=!1,{points:s,pos:t,glow:e,geo:n,mat:o}}function V3({scene:i,camera:t,world:e,creatures:n,eventBus:o,addTrauma:s}){const r={};for(const I of["smile","rake","slender"]){const M=tf(I);M.root.visible=!1,M.root.name=`figure-${I}`,i.add(M.root),r[I]=M}const a=new Ie(F3(),Tn("cloth",{triplanar:1.1,vertexColors:!0,side:$e}));a.visible=!1,a.receiveShadow=!0,i.add(a);const l=9,c=O3(l);i.add(c.points);const h=Array.from({length:l},()=>({x:0,y:0,z:0,level:0,on:!1,wait:Ve(4,30),blink:0})),u=new Kt(1,.78,.55),f=new G,d=new G,m=new G,v=(I,M={})=>o.emit("scare",{sound:I,...M});let p=null,g=70,y=0,S={auto:!0},_=!1,L=-1,C=!1,R=20,T=0,E=0,w=25,U=0,Y=34,k=22,Z=-1,it=[],F="",mt=0;const q={x:0,y:0,z:0,fx:0,fz:-1},ot=(I,M)=>{const b=Math.hypot(I-q.x,M-q.z)||1;return((I-q.x)*q.fx+(M-q.z)*q.fz)/b},Tt=I=>{I.root.visible=!1},P=(I,M,b,N,B,A="PATROL",K=0,D=.016)=>{I.root.visible=!0,I.root.position.set(M,e.getHeightAt(M,b),b),I.root.rotation.y=N,I.animate(B,A,K,D)},X=I=>{p=null,g=I},dt={window:{start(){return v("tap",{x:e.window.x,y:1.8,z:e.window.z}),{seen:0}},run(I,M,b){const N=e.window,B=e.isInsideCabin(q.x,q.z);if(I.out===void 0){if(P(r.smile,N.x+.12,N.z-.5,Math.sin(I.t*.7)*.05,I.t*.35),ot(N.x,N.z)>.93&&B&&t.rotation.x>-.42&&(I.seen+=M),(I.seen>.5||I.t>9&&I.seen===0||!B)&&(I.out=I.t),I.out!==void 0&&I.seen>0){for(const A of e.emitters)A.indoor&&e.lamps.setLit(A,!1);v("sting",{gain:b.scares?.5:.2,rate:1.1}),et=.02,b.player.sanity=Math.max(20,b.player.sanity-8)}}else if(I.t-I.out>.16&&(Tt(r.smile),I.t-I.out>1.5)){for(const A of e.emitters)A.indoor&&e.lamps.setLit(A,!0);X(40)}}},cross:{start(){const I=Ve(11,15),M=Math.random()<.5?1:-1,b=-q.fz,N=q.fx,B=q.x+q.fx*I,A=q.z+q.fz*I;if(n.solid.blocked(q.x,q.z,B,A))return null;const K=Hr(["rake","smile"]);return v("snap",{x:B+b*7*M,y:.3,z:A+N*7*M}),{g:K,x0:B+b*7.5*M,z0:A+N*7.5*M,x1:B-b*7.5*M,z1:A-N*7.5*M,step:0}},run(I,M){const b=I.t/1.55;if(b>=1){Tt(r[I.g]),X(Ve(45,80));return}const N=I.x0+(I.x1-I.x0)*b,B=I.z0+(I.z1-I.z0)*b;P(r[I.g],N,B,Math.atan2(I.x1-I.x0,I.z1-I.z0),I.t,"CHASE",8,M),(I.step-=M)<=0&&(I.step=.17,v("stepDirt",{x:N,y:.2,z:B,gain:2.2,rate:1.1}))}},peek:{start(){const I=Math.atan2(q.fx,q.fz)+Ve(-.4,.4),M=q.x+Math.sin(I)*11,b=q.z+Math.cos(I)*11,N=n.solid.cover(M,b,5.5,.2,B=>B.tree&&Math.hypot(B.x-q.x,B.z-q.z)>7&&!n.solid.blocked(q.x,q.z,B.x+(q.x-B.x)*.1,B.z+(q.z-B.z)*.1));return N?{g:Math.random()<.6?"smile":"slender",tree:N,side:Math.random()<.5?1:-1,stare:0,slide:0}:null},run(I,M){const{tree:b}=I,N=Math.hypot(b.x-q.x,b.z-q.z)||1,B=(b.x-q.x)/N,A=(b.z-q.z)/N;ot(b.x,b.z)>.965&&(I.stare+=M),!I.out&&(I.stare>1.3||N<6.2||I.t>16)&&(I.out=!0,v("rustle",{x:b.x,y:.4,z:b.z,gain:1.8})),I.out&&(I.slide+=M*3);const K=(b.r+.1)*I.side*(1-Math.min(1,I.slide)),D=b.x+B*(b.r+.42)-A*K,J=b.z+A*(b.r+.42)+B*K;P(r[I.g],D,J,Math.atan2(q.x-D,q.z-J),I.t*.4),I.slide>1.1&&(Tt(r[I.g]),X(Ve(40,75)))}},behind:{strong:!0,start(){return v("whisper",{x:q.x-q.fx*1.4,y:q.y,z:q.z-q.fz*1.4,gain:1.4}),{x:0,z:0}},run(I,M,b){if(I.seen===void 0){I.x=q.x-q.fx*2.2,I.z=q.z-q.fz*2.2,I.lx!==void 0&&ot(I.lx,I.lz)>.5?(I.seen=I.t,I.x=q.x+q.fx*1.9,I.z=q.z+q.fz*1.9,v("sting",{gain:.95}),s(.6),b.player.staticIntensity=1,b.player.sanity=Math.max(10,b.player.sanity-12)):(I.lx===void 0||I.t<.4)&&(I.lx=I.x,I.lz=I.z),I.t>7&&(v("breathOut",{x:I.x,y:q.y,z:I.z,gain:3}),X(Ve(50,80)));return}const N=I.t-I.seen;P(r.slender,I.x,I.z,Math.atan2(q.x-I.x,q.z-I.z),I.t*3),r.slender.root.position.y=q.y-2.95,e.lamps.flash(I.x+(q.x-I.x)*.55,q.y-.35,I.z+(q.z-I.z)*.55,u,1.7*(.6+.4*Math.sin(N*70)),6,0),N>.42&&(Tt(r.slender),X(Ve(80,120)))}},drop:{start(){const I=q.x+q.fx*2.9,M=q.z+q.fz*2.9;return n.solid.blocked(q.x,q.z,I,M,.08,.3)?null:(mt++,v("snap",{x:I,y:6,z:M,gain:1.6}),{x:I,z:M,y:7,v:0,sway:Ve(0,6),hit:!1})},run(I,M,b){I.v-=16*M,I.y+=I.v*M,I.y<0&&(I.y=0,I.hit||(I.hit=!0,v("sting",{gain:b.scares?.7:.25,rate:.92}),v("thud",{x:I.x,y:2,z:I.z}),v("rope",{x:I.x,y:3,z:I.z,gain:1.6,delay:.5}),s(.35)),I.v=Math.abs(I.v)>1?Math.abs(I.v)*.16:0);const N=Math.exp(-I.t*.16);a.visible=!0,a.position.set(I.x,e.getHeightAt(I.x,I.z)+9.25+I.y,I.z),a.rotation.set(Math.sin(I.t*1.25+I.sway)*.05*N,I.sway+Math.sin(I.t*.5)*1.2*N,Math.cos(I.t*1.1)*.06*N);const B=Math.hypot(I.x-q.x,I.z-q.z);I.t>12&&(B>26||ot(I.x,I.z)<.1&&B>7)&&(a.visible=!1,X(Ve(30,60)))}},torches:{start(){const I=e.emitters.filter(M=>M.flame&&M.on&&Math.hypot(M.x-q.x,M.z-q.z)<30).sort((M,b)=>Math.hypot(b.x-q.x,b.z-q.z)-Math.hypot(M.x-q.x,M.z-q.z));return I.length<1?null:(v("riser",{gain:.9}),{near:I,next:1.6})},run(I,M){if(I.next-=M,I.next>0)return;const b=I.near.shift();if(b){e.lamps.setLit(b,!1),it.push({e:b,left:Ve(24,40)}),v("swing",{x:b.x,y:1.6,z:b.z,gain:1.8,rate:.6}),I.next=.75;return}X(Ve(30,55)),Math.random()<.35&&(g=Ve(3,6))}}};function x(I,M){if(p)return!1;const b=dt[I];if(!b||b.strong&&!M.scares)return!1;const N=b.start(M);return N?(p=Object.assign(N,{kind:I,t:0}),F=I,!0):!1}function z(I){const M=I.player.sanity/I.player.maxSanity,b=["cross","peek","peek","torches"];I.progression.shardsCollected>=1&&mt<3&&b.push("drop"),(I.progression.shardsCollected>=2||M<.6)&&b.push("behind"),M<.45&&b.push("behind","cross");for(let N=0;N<4;N++){const B=Hr(b);if(B!==F&&x(B,I))return}g=6}function W(I,M,b){const N=M.player,B=N.sanity/N.maxSanity,A=Math.hypot(N.vx,N.vz),K=e.isInsideCabin(q.x,q.z);if(R-=I,A>2?C=!0:A<.3&&C&&(C=!1,R<=0&&!b&&!K&&(R=Ve(35,80)*(.4+B*.6),T=B<.5?3:2,E=.28)),T>0&&(E-=I)<=0){const D=3.2+T*.8;v("stepDirt",{x:q.x-q.fx*D,y:.2,z:q.z-q.fz*D,gain:2.4}),T--,E=.42}if(B<.55&&(w-=I*(1.6-B)),w<=0){w=Ve(12,26);const D=Ve(0,6.28);v("whisper",{x:q.x+Math.cos(D)*1.3,y:q.y,z:q.z+Math.sin(D)*1.3,gain:.8}),B<.45&&(M.progression.slip=Hr(N3),U=1.5)}if(U>0&&(U-=I)<=0&&(M.progression.slip=""),!b&&!K&&M.inventory.hasFlashlight&&!M.progression.portalOpen&&(Y-=I),Y<=0){const D=e.getNearestUncollectedShard(q.x,q.z);if(D&&D.dist>20){const J=Math.min(26,D.dist)/D.dist,ct=q.x+(D.x-q.x)*J,At=q.z+(D.z-q.z)*J;v("bark",{x:ct,y:.5,z:At}),v("bark",{x:ct,y:.5,z:At,delay:Ve(.7,1.1)})}Y=Ve(42,75)}if(Z<0&&(k-=I)<=0&&(Z=0,!K&&Math.random()<.4)){const D=Ve(0,6.28);v("gate",{x:q.x+Math.cos(D)*14,y:1.5,z:q.z+Math.sin(D)*14,delay:1.6})}Z>=0&&(Z+=I,M.mood.gust=Math.sin(Math.min(1,Z/5.5)*Math.PI)**1.5,Z>5.5&&(Z=-1,M.mood.gust=0,k=Ve(24,55)));for(let D=it.length-1;D>=0;D--){const J=it[D];J.left-=I,J.left<=0&&(ot(J.e.x,J.e.z)<.2||J.left<-20)&&(e.lamps.setLit(J.e,!0),it.splice(D,1))}}function nt(I,M){const b=M.inventory.flashlightOn&&M.inventory.battery>0;let N=!1;for(let B=0;B<l;B++){const A=h[B],K=Math.hypot(A.x-q.x,A.z-q.z),D=ot(A.x,A.z);if(A.on)A.blink-=I,A.blink<-.12&&(A.blink=Ve(1.5,6)),(K<13||K>40||D>.985&&(A.stare+=I)>1.8)&&(A.on=!1,A.wait=Ve(8,34)*(1.2-M.mood.dread*.6));else if(A.level<.01&&(A.wait-=I)<=0){const tt=Math.atan2(q.fx,q.fz)+Ve(-1.1,1.1),st=Ve(17,30);A.x=q.x+Math.sin(tt)*st,A.z=q.z+Math.cos(tt)*st,A.stare=0,A.blink=Ve(1,4),A.on=!n.solid.blocked(q.x,q.z,A.x,A.z,.1,.1)&&Math.hypot(A.x-Et.CABIN_POS.x,A.z-Et.CABIN_POS.z)>12,A.wait=A.on?0:.8,A.y=e.getHeightAt(A.x,A.z)+Hr([.45,.6,1.1,1.68,1.7,2.9])}const J=b?Math.max(0,(D-.8)/.2):0,ct=A.on&&A.blink>0?Math.min(1,J*1.3)*Math.exp(-((K*.026)**2)):0;A.level+=(ct-A.level)*Math.min(1,I*14),A.level>.004&&(N=!0);const At=K||1,xt=-(A.z-q.z)/At*.034,vt=(A.x-q.x)/At*.034;c.pos[B*6]=A.x-xt,c.pos[B*6+1]=A.y,c.pos[B*6+2]=A.z-vt,c.pos[B*6+3]=A.x+xt,c.pos[B*6+4]=A.y,c.pos[B*6+5]=A.z+vt,c.glow[B*2]=c.glow[B*2+1]=A.level}c.points.visible=N,N&&(c.geo.attributes.position.needsUpdate=!0,c.geo.attributes.aGlow.needsUpdate=!0,c.mat.uniforms.uScale.value=e.pixelHeight||720)}let et=1;function lt(I,M){let b=1;const N=(B,A)=>{const K=Math.hypot(B-q.x,A-q.z);K<7&&ot(B,A)>.75&&(b=Math.min(b,.05+.95*(K/7)**1.5))};for(const B of n.creatures)B.mesh.visible&&N(B.x,B.z);for(const B of Object.values(r))B.root.visible&&N(B.root.position.x,B.root.position.z);a.visible&&N(a.position.x,a.position.z),et+=(b-et)*Math.min(1,I*(b<et?14:2.5)),M.mood.iris=et}function Mt(I,M){const b=I.player;q.x=b.x,q.y=b.y,q.z=b.z;const N=Math.hypot(M.x,M.z)||1;q.fx=M.x/N,q.fz=M.z/N}function gt(I,M,b){y+=I,Mt(M,b);const N=M.mood.hunt>.25;if(W(I,M,N),nt(I,M),lt(I,M),L>0&&!_&&(L-=I)<=0&&(_=x("window",M)),p){p.t+=I,dt[p.kind].run(p,I,M);return}N||!S.auto||e.isInsideCabin(q.x,q.z)||(g-=I*(1+M.progression.shardsCollected*.04+(1-M.player.sanity/100)*.5),g<=0&&z(M))}const rt=1.45;let pt=null;function H(I,M){Lt(),pt={c:I,t:0,yaw:0},M.mood.caught=rt,v("sting",{gain:1.25}),v(z3[I.type],{gain:1.2})}function Pt(I,M){const{c:b}=pt,N=U3[b.type];pt.t+=I;const B=pt.t;M.mood.caught=Math.max(0,rt-B),t.getWorldPosition(f),m.set(b.x-f.x,0,b.z-f.z),m.lengthSq()<.01&&m.set(q.fx,0,q.fz),m.normalize(),pt.dx===void 0&&(pt.dx=m.x,pt.dz=m.z,t.getWorldDirection(d),pt.from=d.clone()),m.set(pt.dx,0,pt.dz);const A=Math.min(1,B/.14),K=.012+B*.022;d.copy(pt.from).lerp(m,A*A*(3-2*A)).normalize(),d.x+=Math.sin(B*91)*K,d.y+=Math.sin(B*77+1)*K;const D=N.near*(1+.55*Math.max(0,1-B/.3)-Math.min(.16,B*.11)),J=Math.atan2(-pt.dx,-pt.dz);b.mesh.visible=!0;const ct=N.x||0;b.mesh.position.set(f.x+pt.dx*(D+N.z)-pt.dz*ct,f.y-N.y-.03+Math.sin(B*60)*.006,f.z+pt.dz*(D+N.z)+pt.dx*ct),b.mesh.rotation.y=J,b._model.setWindup(0),b._model.setHitFlash(0),b._model.setReveal(0),b._model.animate(B*2.4,N.pose,0,I);const At=Math.sin(B*83)*Math.sin(B*31)>-.35?1:.1;return e.lamps.flash(f.x+pt.dx*D*.35,f.y-.22,f.z+pt.dz*D*.35,u,(b.type==="siren"?1.7:.62)*At,7,0),t.rotation.order="YXZ",t.lookAt(f.x+d.x,f.y+d.y,f.z+d.z),t.rotation.z=Math.sin(B*53)*K*1.6,B>=rt?(pt=null,!0):!1}const bt=()=>!!(pt&&pt.t>rt-.3);function Lt(){if(p?.kind==="window")for(const I of e.emitters)I.indoor&&e.lamps.setLit(I,!0);p=null;for(const I of Object.values(r))Tt(I);a.visible=!1}function It(I=!0){Lt(),pt=null,g=I?70:45;for(const M of it)e.lamps.setLit(M.e,!0);it=[];for(const M of h)M.on=!1,M.level=0,M.wait=Ve(4,30);c.points.visible=!1,I&&(_=!1,L=-1,mt=0,F="",Y=34,R=20,w=25),U=T=0,et=1}const Ot=[o.on("item:pickup",I=>{I?.type==="weapon"&&!_&&(L=1.2),I?.type==="shard"&&(g=Math.min(g,Ve(2.5,9)))}),o.on("player:damage",()=>{p&&Lt(),g=Math.max(g,25)})];return{update:gt,seize:H,hold:Pt,blackout:bt,reset:It,begin:x,get active(){return p?.kind||(pt?"caught":null)},setAuto:I=>{S.auto=I},dispose:()=>Ot.forEach(I=>I())}}function k3({camera:i,world:t,creatures:e,eventBus:n}){const o=Object.keys(oo),s=new G,r=new G,a={x:0,y:0,z:0,left:0},l=new Kt(1,.16,.06),c=(m,v,p)=>n.emit("item:use",{item:m,ok:v,...p}),h={bandage(m,v){const p=m.player;return p.health>=p.maxHealth-1?!1:(p.health=Math.min(p.maxHealth,p.health+v.heal),!0)},pills(m,v){const p=m.player;return p.sanity>=p.maxSanity-2?!1:(p.sanity=Math.min(p.maxSanity,p.sanity+v.calm),p.staticIntensity=0,!0)},bottle(m){return u(.06),t.items.launch("bottle",s,r,Et.BOTTLE.SPEED,(v,p,g)=>{const y=e.decoy({x:v,z:g},Et.BOTTLE.NOISE);n.emit("item:break",{x:v,y:p,z:g,fooled:y})}),m.player.noiseLevel=Math.max(m.player.noiseLevel,.3),!0},flare(){return a.left>0?!1:(u(-.25),t.items.launch("flare",s,r,4.5,(m,v,p)=>{Object.assign(a,{x:m,y:v+.12,z:p,left:Et.FLARE.SECONDS}),e.ward(a,Et.FLARE.RADIUS,Et.FLARE.SECONDS),n.emit("flare:lit",{x:m,y:v,z:p,seconds:Et.FLARE.SECONDS})}),!0)},music(m){const v=m.inventory;return v.musicLeft>0||v.musicCooldown>0?!1:(v.musicLeft=Et.MUSIC.SECONDS,n.emit("music:start",{}),!0)}};function u(m){i.getWorldPosition(s),i.getWorldDirection(r),r.y+=m,r.normalize(),s.addScaledVector(r,.35),s.y-=.12}function f(m,v){const p=v.inventory;if(p.using){const g=p.using;p.using=null,o.includes(g)&&(p.items[g]?h[g](v,oo[g])?(g!=="music"&&p.items[g]--,c(g,!0)):c(g,!1):c(g,!1,{none:!0}))}if(p.musicCooldown>0&&(p.musicCooldown=Math.max(0,p.musicCooldown-m)),p.musicLeft>0&&(p.musicLeft-=m,e.soothe(v.player,Et.MUSIC.RADIUS,m,v.progression.portalOpen),p.musicLeft<=0&&(p.musicLeft=0,p.musicCooldown=Et.MUSIC.REWIND,n.emit("music:stop",{}))),a.left>0){a.left-=m;const g=a.left,y=Math.min(1,g/2.5)*Math.min(1,(Et.FLARE.SECONDS-g)*5),S=.82+.18*Math.sin(g*61)*Math.sin(g*23);t.lamps.flash(a.x,a.y+.25,a.z,l,46*y*S,20,1.6),a.left<=0&&t.items.douse()}t.items.update(m,e.solid)}function d(){a.left=0}return{update:f,reset:d,flare:a}}const B3=1,q3=new URLSearchParams(window.location.search).has("fps"),H3=4.6,G3=.7,W3=110,X3=1,th="Você não viu o que era.";function Y3(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function yo(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function eh(i){const t=Math.max(0,Math.floor(i||0)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Z3(i){return i?typeof i=="string"?i.trim():typeof i=="object"&&typeof i.label=="string"?i.label.trim():"":""}function $3(i){if(!i)return"neutral";const t=String(i).toLowerCase();return t==="amber"||t==="shard"||t==="portal"||t==="gold"?"amber":t==="danger"||t==="crimson"||t==="error"||t==="warning"?"danger":t==="lore"||t==="info"?"info":"neutral"}const nh="WASD anda, mouse olha, F lanterna, C agacha, Shift corre, E pega e lê, clique usa o facão, 1 a 5 usa o que tem no bolso, Q solta o pulso, Tab mostra o bolso, Esc para.";function j3(i,t,e={}){if(!i)throw new Error("createUI requires a valid rootEl container.");i.innerHTML="",i.innerHTML=`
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
        ${Object.entries(oo).map(([P,X])=>`<li data-item="${P}" class="is-hidden"><i>${X.key}</i><span>${X.name}</span><b></b></li>`).join("")}
      </ul>
      <div class="hud-body" data-role="vitals">
        ${[["health","vida"],["stamina","fôlego"],["sanity","lucidez"],["blade","facão"]].map(([P,X])=>`<div class="stroke stroke--${P}" data-role="${P}"><span>${X}</span><i><u></u></i></div>`).join("")}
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
            <label class="menu__volume">Volume
              <input id="volume-range" type="range" min="0" max="100" step="5" value="100" />
              <output for="volume-range" data-role="volume-value">100%</output>
            </label>
            <button id="mute-btn" type="button" aria-pressed="false">Som ligado</button>
            <button id="scares-btn" type="button" aria-pressed="true">Sustos fortes</button>
          </div>
        </div>
      </div>
      <p class="aside">${nh}<br />Melhor de fone, com a luz apagada.</p>
    </section>

    <section class="screen pause-overlay is-hidden" data-role="pause-overlay" role="dialog" aria-modal="true" aria-label="Jogo pausado">
      <h2 data-role="pause-task">Parado</h2>
      <div class="menu">
        <button id="resume-btn" type="button">Voltar</button>
        <button id="restart-btn" type="button">Começar de novo</button>
        <div data-role="pause-options"></div>
      </div>
      <p class="end-message is-hidden" data-role="forgot"></p>
      <p class="aside">${nh}</p>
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
  `;const n=P=>i.querySelector(P),o=P=>n(`[data-role="${P}"]`),s={fxDamage:n(".fx-damage"),muteBtn:n("#mute-btn"),volume:n("#volume-range"),volumeValue:o("volume-value"),hudLayer:n(".hud-layer"),task:o("task"),count:o("count"),battery:o("battery"),charge:o("charge"),bearing:o("bearing"),fpsBadge:o("fps-badge"),pulseBox:o("pulse-box"),pulseFill:o("pulse-fill"),reticle:o("reticle"),prompt:o("prompt"),promptText:o("prompt-text"),promptVerb:o("prompt-verb"),toasts:o("toasts"),titleOverlay:o("title-overlay"),titleOptions:o("title-options"),pauseOverlay:o("pause-overlay"),pauseTask:o("pause-task"),pauseOptions:o("pause-options"),options:o("options"),qualitySelect:n("#quality-select"),startBtn:n("#start-game-btn"),resumeBtn:n("#resume-btn"),restartBtn:n("#restart-btn"),endOverlay:n("#end-overlay"),endTitle:o("end-title"),endMessage:o("end-message"),endTally:o("end-tally"),playAgainBtn:n("#play-again-btn"),wakeBtn:n("#wake-btn"),scaresBtn:n("#scares-btn"),forgot:o("forgot"),intro:o("intro"),introLine:o("intro-line"),skipBtn:n("#skip-intro-btn"),pocket:Object.fromEntries(Object.keys(oo).map(P=>[P,n(`[data-item="${P}"]`)])),pocketList:o("pocket"),loreOverlay:o("lore-overlay"),page:o("page"),loreTitle:o("lore-title"),loreBody:o("lore-body"),loreAside:o("lore-aside"),closeLoreBtn:n("#close-lore-btn")},r=Object.fromEntries(["health","stamina","sanity","blade"].map(P=>{const X=o(P);return[P,{el:X,fill:X.querySelector("u"),value:-1,shown:null,hold:0,low:null}]}));function a(P,X,dt,{low:x=.3,hold:z=1.8,always:W=!1,step:nt=.004}={}){Math.abs(X-P.value)>=nt&&(P.value>=0&&(P.hold=z),P.value=X,P.fill.style.transform=`scaleX(${X.toFixed(3)})`),P.hold=Math.max(0,P.hold-dt);const et=W||P.hold>0||X<x;et!==P.shown&&P.el.classList.toggle("is-shown",P.shown=et),X<x!==P.low&&P.el.classList.toggle("is-low",P.low=X<x)}const l={screen:"",muted:null,quality:"",shards:-1,fps:-1,pulseReady:null,blade:-1,promptText:"",loreKey:"",endSignature:"",behind:null,portal:null,task:"",charge:-1,lamp:null},c=[];let h=0,u=0,f=!1,d=!1,m=-1,v=0,p=null;function g(){if(m++,m>=kr.length){m=-1,s.intro.classList.add("is-hidden");const P=p;p=null,P?.();return}s.introLine.textContent=kr[m],s.introLine.classList.remove("is-in"),s.introLine.offsetWidth,s.introLine.classList.add("is-in"),v=1.9+kr[m].length*.052}function y(P){p=P,m=-1,s.intro.classList.remove("is-hidden"),g()}function S(){p&&(m=kr.length,g())}const _=P=>{if(P.code==="Tab"&&(l.screen==="playing"&&P.preventDefault(),d=P.type==="keydown"),!(P.type!=="keydown"||P.repeat||!p)){if(P.code==="Escape")S();else if(P.code==="Enter"||P.code==="Space"||P.code==="KeyE")g();else return;P.preventDefault(),P.stopPropagation()}};window.addEventListener("keydown",_,!0),window.addEventListener("keyup",_,!0);let L=0;function C(P,X="neutral"){const dt=typeof P=="string"?P.trim():"";if(!dt)return;for(;c.length>=B3;)c.shift().el.remove();const x=document.createElement("div");x.className=`toast toast--${$3(X)}`,x.textContent=dt,s.toasts.appendChild(x),c.push({el:x,remaining:H3,leaving:!1})}function R(){for(;c.length>0;)c.pop().el.remove()}function T(P){if(c.length===0)return;const X=Math.min(Math.max(P||0,0),.25);for(let dt=c.length-1;dt>=0;dt-=1){const x=c[dt];x.remaining-=X,!x.leaving&&x.remaining<=G3&&(x.leaving=!0,x.el.classList.add("is-leaving")),x.remaining<=0&&(x.el.remove(),c.splice(dt,1))}}function E(P,X){if(l.screen!==P){if(l.screen=P,s.titleOverlay.classList.toggle("is-hidden",P!=="title"),s.toasts.classList.toggle("is-hidden",P!=="playing"),P==="playing"&&i.contains(document.activeElement)&&document.activeElement.blur(),s.hudLayer.classList.toggle("is-hidden",P!=="playing"),s.pauseOverlay.classList.toggle("is-hidden",P!=="paused"),s.endOverlay.classList.toggle("is-hidden",P!=="gameover"&&P!=="victory"),P==="title")s.titleOptions.appendChild(s.options);else if(P==="paused"){s.pauseOptions.appendChild(s.options);const dt=Et.MEMORY-(X.progression?.memory??Et.MEMORY);s.forgot.classList.toggle("is-hidden",dt<1),s.forgot.textContent=`Você já esqueceu ${Pu.slice(0,dt).join(", ")}.`}P==="title"&&(R(),l.endSignature="")}if(P==="gameover"||P==="victory"){const dt=X.progression||{},x=`${P}|${X.deathReason||""}|${dt.deaths}|${dt.memory}|${dt.remembered.length}|${Math.floor(X.elapsed||0)}`;if(l.endSignature!==x){l.endSignature=x;const z=P==="victory",W=dt.shardsCollected??0;s.endOverlay.classList.toggle("is-gameover",!z);const nt=z?b_(dt):null,et=!z&&dt.memory<1;s.endTitle.textContent=z?nt.title:et?"Você ficou":"Você morreu",s.endMessage.textContent=z?nt.text:et?`${X.deathReason||th}
Você acorda no poste e não lembra o que veio fazer. Então senta e espera alguém passar.`:X.deathReason||th,s.endTally.textContent=z?`Levou ${eh(X.elapsed)}. ${dt.deaths?`Morreu ${dt.deaths} ${dt.deaths>1?"vezes":"vez"}.`:"Sem morrer nenhuma vez."}`:`Durou ${eh(X.elapsed)}. Achou ${W} de ${Et.TOTAL_SHARDS}.${et?"":` Vai acordar sem lembrar ${Pu[Et.MEMORY-dt.memory-1]}.`}`,s.wakeBtn.classList.toggle("is-hidden",z||et),s.playAgainBtn.textContent=z?"Jogar outra vez":"Começar do zero"}}}function w(P,X){if(!X)return;const dt=Math.min(Math.max(P||0,0),.25),x=X.screen||"title",z=X.player||{},W=X.inventory||{},nt=X.combat||{},et=X.progression||{};if(E(x,X),X.quality&&l.quality!==X.quality&&(l.quality=X.quality,s.qualitySelect.value=X.quality),l.volume!==X.volume){l.volume=X.volume;const vt=Math.round(X.volume*100);s.volume.value=String(vt),s.volume.style.setProperty("--fill",`${vt}%`),s.volumeValue.textContent=`${vt}%`}const lt=!!X.muted;l.muted!==lt&&(l.muted=lt,s.muteBtn.setAttribute("aria-pressed",String(lt)),s.muteBtn.textContent=lt?"Som desligado":"Som ligado");const Mt=(X.mood?.caught||0)>0;Mt!==l.caught&&i.classList.toggle("is-caught",l.caught=Mt),l.scares!==X.scares&&(l.scares=X.scares,s.scaresBtn.setAttribute("aria-pressed",String(X.scares)),s.scaresBtn.textContent=X.scares?"Sustos fortes":"Sustos leves"),p&&(v-=dt)<=0&&g();const gt=et.activeLore,rt=gt?`${gt.title||""}|${gt.body||""}`:"";if(l.loreKey!==rt){l.loreKey=rt;const vt=!!gt;if(s.loreOverlay.classList.toggle("is-hidden",!vt),vt){s.loreTitle.textContent=gt.title||"",s.loreBody.textContent=gt.body||"";const tt=s.page.parentElement,st=gt.poster;if(tt.classList.toggle("page--poster",!!st),s.loreAside.textContent=gt.aside||"",st){const at=Kh(760,st);s.page.width=at.width,s.page.height=at.height,s.page.getContext("2d").drawImage(at,0,0)}else A_(s.page,tt.offsetWidth||480,tt.offsetHeight||320,(gt.body||"").length)}}const pt=x==="playing",H=yo((z.sanity??100)/(z.maxSanity||100)),Pt=yo((z.health??100)/(z.maxHealth||100)),bt=pt?yo((z.damageFlash??0)*.6+(Pt<.35?(.35-Pt)*.95:0)):0;if(s.fxDamage.style.opacity=bt.toFixed(3),h>0&&(h=Math.max(0,h-dt),h===0&&s.reticle.classList.remove("is-hit")),T(dt),!pt)return;const Lt=Math.max(0,Math.min(Et.TOTAL_SHARDS,et.shardsCollected??0));l.shards!==Lt&&(l.shards=Lt,s.count.textContent=Lt?`${Lt} de ${Et.TOTAL_SHARDS}`:"");const It=et.slip?et.slip:et.portalOpen?"Corra pro arco":W.hasFlashlight||Lt?"Ache os dez pedaços do arco":"Entre no casebre";l.task!==It&&(l.task=It,s.task.textContent=It,et.slip||(s.pauseTask.textContent=It));const Ot=W.items||{};let I=!1;for(const vt in oo){const tt=Ot[vt]||0,at=(vt!=="music"?"":W.musicLeft>0?"tocando":W.musicCooldown>0?`${Math.ceil(W.musicCooldown)}s`:"")||(tt>1?String(tt):"");if(tt&&(I=!0),l[vt]===`${tt}|${at}`)continue;const Ct=(l[vt]||"0|").split("|")[0]!==String(tt);l[vt]=`${tt}|${at}`,s.pocket[vt].classList.toggle("is-hidden",!tt),s.pocket[vt].lastElementChild.textContent=at,Ct&&(u=5)}u=Math.max(0,u-dt);const M=I&&(u>0||d||W.musicLeft>0);M!==f&&s.pocketList.classList.toggle("is-shown",f=M);const b=Y3((nt.nearestShardBearing??0)*X3),N=Math.max(-1,Math.min(1,b/(Math.PI*.5)));s.bearing.style.transform=`translate3d(${(N*W3).toFixed(1)}px, 0, 0) rotate(${(-N*38).toFixed(1)}deg)`;const B=Math.abs(b)>Math.PI*.5;l.behind!==B&&s.bearing.classList.toggle("is-behind",l.behind=B);const A=!!et.portalOpen;if(l.portal!==A&&s.bearing.classList.toggle("is-portal",l.portal=A),L-=dt,L<=0){L=.25;const vt=Math.max(0,Math.round(X.fps??0));l.fps!==vt&&(l.fps=vt,s.fpsBadge.textContent=`${vt} fps`)}const K=Math.max(0,nt.pulseCooldown??0),D=K<=.02;D||(s.pulseFill.style.strokeDashoffset=yo(K/Et.PULSE_COOLDOWN).toFixed(3)),l.pulseReady!==D&&s.pulseBox.classList.toggle("is-cooling",!(l.pulseReady=D)),a(r.health,Pt,dt,{low:.5,hold:4}),a(r.stamina,yo((z.stamina??100)/(z.maxStamina||100)),dt,{low:.35,hold:.7}),a(r.sanity,H,dt,{low:.45,hold:2.5,step:.02});const J=!!W.hasFlashlight;l.lamp!==J&&s.battery.classList.toggle("is-hidden",!(l.lamp=J));const ct=Math.ceil(yo((W.battery??0)/Et.FLASHLIGHT_MAX_BATTERY)*20)/20;l.charge!==ct&&(l.charge=ct,s.charge.style.transform=`scaleX(${ct})`,s.battery.classList.toggle("is-low",ct<.25));const At=W.hasWeapon?yo((W.weaponDurability??0)/Et.WEAPON_MAX_DURABILITY):1;a(r.blade,At,dt,{low:.21,hold:3});const xt=gt?"":Z3(et.activePrompt);l.promptText!==xt&&(l.promptText=xt,s.prompt.classList.toggle("is-ready",xt!==""),s.reticle.classList.toggle("is-interactive",xt!==""),xt&&(s.promptText.textContent=xt,s.promptVerb.textContent=xt.split(" ")[0]))}const U=()=>e.onStart?.(),Y=()=>e.onResume?.(),k=()=>e.onRestart?.(),Z=()=>e.onRestart?.(),it=()=>e.onVolumeChange?.(Number(s.volume.value)/100),F=()=>e.onMuteToggle?.(),mt=()=>e.onCloseLore?.(),q=P=>e.onQualityChange?.(P.target.value);s.startBtn.addEventListener("click",U),s.resumeBtn.addEventListener("click",Y),s.restartBtn.addEventListener("click",k),s.playAgainBtn.addEventListener("click",Z),s.wakeBtn.addEventListener("click",()=>e.onWake?.()),s.scaresBtn.addEventListener("click",()=>e.onScaresToggle?.()),s.skipBtn.addEventListener("click",S),s.introLine.addEventListener("click",g),s.muteBtn.addEventListener("click",F),s.volume.addEventListener("input",it),s.closeLoreBtn.addEventListener("click",mt),s.qualitySelect.addEventListener("change",q);const ot=[];t&&typeof t.on=="function"&&((X,dt)=>{const x=t.on(X,dt);typeof x=="function"?ot.push(x):typeof t.off=="function"&&ot.push(()=>t.off(X,dt))})("weapon:hit",()=>{h=.18,s.reticle.classList.add("is-hit")});function Tt(){window.removeEventListener("keydown",_,!0),window.removeEventListener("keyup",_,!0),s.startBtn.removeEventListener("click",U),s.resumeBtn.removeEventListener("click",Y),s.restartBtn.removeEventListener("click",k),s.playAgainBtn.removeEventListener("click",Z),s.muteBtn.removeEventListener("click",F),s.volume.removeEventListener("input",it),s.closeLoreBtn.removeEventListener("click",mt),s.qualitySelect.removeEventListener("change",q);for(const P of ot)P();ot.length=0,R(),i.innerHTML=""}return{update:w,showToast:C,playIntro:y,endIntro:S,dispose:Tt}}const K3=`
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
`,w0={high:{samples:4,steps:18,ao:1,half:.5},medium:{samples:2,steps:12,ao:1,half:.4},low:{samples:0,steps:7,ao:0,half:.3}};function ow(i){const t=new Nl,e=new ha(-1,1,1,-1,0,1),n=new Ie(new bn(2,2));n.frustumCulled=!1,t.add(n);const o=(P,X)=>new xn({vertexShader:K3,fragmentShader:P,uniforms:X,depthTest:!1,depthWrite:!1,blending:gi}),s=new Fi(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0;const r={tDepth:{value:null},uInvProj:{value:new ee},uCamWorld:{value:new ee}},a=o(J3,{...r,uProj:{value:new ee},uRes:{value:new Vt},uTime:Be.uTime,uPulse:Be.uPulse,uCorruption:Be.uCorruption,uFrame:{value:0},tMoonShadow:{value:s},uMoonMat:{value:new ee},uMoonOn:{value:0},uMoonCol:{value:new Kt},tSpotShadow:{value:s},uSpotMat:{value:new ee},uSpotShadowOn:{value:0},uSpotPos:{value:new G},uSpotDir:{value:new G(0,0,-1)},uSpotCol:{value:new Kt(0,0,0)},uSpotCos:{value:new Vt(.9,.95)},uLampP:{value:Array.from({length:4},()=>new Te)},uLampC:{value:Array.from({length:4},()=>new G)},uMist:{value:1},uSteps:{value:16},uAO:{value:1}}),l=o(Q3,{...r,tSrc:{value:null},uPx:{value:new Vt}}),c=o(ew,{tSrc:{value:null},uPx:{value:new Vt},uFirst:{value:0}}),h=o(nw,{tSrc:{value:null},uPx:{value:new Vt},uGain:{value:1}});h.blending=Ui,h.transparent=!0;const u=o(tw,{...r,tColor:{value:null},uReproj:{value:new ee},uShutter:{value:1},uRes:{value:new Vt}}),f=o(iw,{...r,tColor:{value:null},tScatter:{value:null},tBloom:{value:null},uTime:Be.uTime,uCorruption:Be.uCorruption,uExposure:{value:1},uFear:{value:0},uHurt:{value:0},uSharp:{value:.35},uRes:{value:new Vt}});let d=w0.high,m=null,v=null,p=null,g=null,y=[],S=2,_=2,L=0;const C=(P,X)=>new xi(Math.max(2,Math.floor(P)),Math.max(2,Math.floor(X)),{type:Vi,depthBuffer:!1});function R(){for(const P of[m,v,p,g,...y])P&&(P.depthTexture?.dispose(),P.dispose());y=[]}function T(){R(),m=new xi(S,_,{type:Vi,samples:d.samples}),m.depthTexture=new Ul(S,_,Oi),v=C(S*d.half,_*d.half),p=C(S*d.half,_*d.half),g=C(S,_);for(let P=1;P<=4;P++)y.push(C(S/2**P,_/2**P));a.uniforms.uSteps.value=d.steps,a.uniforms.uAO.value=d.ao,f.uniforms.uRes.value.set(S,_),u.uniforms.uRes.value.set(S,_)}function E(P,X){P=Math.max(2,Math.floor(P)),X=Math.max(2,Math.floor(X)),!(P===S&&X===_&&m)&&(S=P,_=X,T())}function w(P){d=w0[P]||w0.high,m&&T()}function U(P,X){n.material=P,i.setRenderTarget(X),i.render(t,e)}const Y=new G,k=new G,Z=new ee,it=new ee,F=new G(1e9,0,0),mt=new G;let q=0,ot=1/60;function Tt(P,X,dt){const x=i.autoClear;i.info.autoReset=!1,i.info.reset(),i.setRenderTarget(m),i.autoClear=!0,i.render(P,X),i.shadowMap.autoUpdate=!1,i.autoClear=!1;const{moon:z,spot:W,lamps:nt,fear:et,hurt:lt,exposure:Mt,mist:gt}=dt;r.tDepth.value=m.depthTexture,r.uInvProj.value.copy(X.projectionMatrixInverse),r.uCamWorld.value.copy(X.matrixWorld);const rt=a.uniforms;rt.uProj.value.copy(X.projectionMatrix),rt.uRes.value.set(v.width,v.height),rt.uFrame.value=L=(L+1)%8,rt.uMist.value=gt;const pt=z.castShadow&&z.shadow.map;rt.uMoonOn.value=pt?1:0,rt.tMoonShadow.value=pt?pt.texture:s,rt.uMoonMat.value.copy(z.shadow.matrix),rt.uMoonCol.value.copy(z.color).multiplyScalar(z.intensity*.2);const H=W&&W.visible&&W.intensity>.01;if(rt.uSpotCol.value.setRGB(0,0,0),H){W.getWorldPosition(Y),W.target.getWorldPosition(k),rt.uSpotPos.value.copy(Y),rt.uSpotDir.value.copy(k).sub(Y).normalize(),rt.uSpotCol.value.copy(W.color).multiplyScalar(W.intensity*.012),rt.uSpotCos.value.set(Math.cos(W.angle),Math.cos(W.angle*(1-W.penumbra)));const Ot=W.castShadow&&W.shadow.map;rt.uSpotShadowOn.value=Ot?1:0,rt.tSpotShadow.value=Ot?Ot.texture:s,rt.uSpotMat.value.copy(W.shadow.matrix)}for(let Ot=0;Ot<4;Ot++){const I=nt[Ot];rt.uLampP.value[Ot].set(I.position.x,I.position.y,I.position.z,I.userData.haze),rt.uLampC.value[Ot].set(I.color.r,I.color.g,I.color.b).multiplyScalar(I.intensity*.0013)}U(a,v),X.getWorldPosition(Y),X.getWorldDirection(k);const Pt=Y.distanceToSquared(F)>4||k.dot(mt)<.7,bt=performance.now();ot+=(Math.min(.1,Math.max(.004,(bt-q)/1e3))-ot)*.08,q=bt,Z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);const Lt=u.uniforms;Lt.uReproj.value.copy(X.matrixWorld).multiply(X.projectionMatrixInverse).premultiply(Pt?Z:it),Lt.uShutter.value=Math.min(1.6,1/60/ot),Lt.tColor.value=m.texture,it.copy(Z),F.copy(Y),mt.copy(k),U(u,g),l.uniforms.tSrc.value=v.texture,l.uniforms.uPx.value.set(1/v.width,1/v.height),U(l,p);for(let Ot=0;Ot<y.length;Ot++){const I=Ot===0?g:y[Ot-1];c.uniforms.tSrc.value=I.texture,c.uniforms.uPx.value.set(1/I.width,1/I.height),c.uniforms.uFirst.value=Ot===0?1:0,U(c,y[Ot])}for(let Ot=y.length-1;Ot>0;Ot--){h.uniforms.tSrc.value=y[Ot].texture;const I=Ot===y.length-1?2:1;h.uniforms.uPx.value.set(I/y[Ot].width,I/y[Ot].height),h.uniforms.uGain.value=Ot===y.length-1?1.7:1,U(h,y[Ot-1])}const It=f.uniforms;It.tColor.value=g.texture,It.tScatter.value=p.texture,It.tBloom.value=y[0].texture,It.uFear.value=et,It.uHurt.value=lt,It.uExposure.value=Mt,U(f,null),i.shadowMap.autoUpdate=!0,i.autoClear=x}return{render:Tt,setSize:E,setQuality:w,dispose(){R();for(const P of[a,l,u,c,h,f])P.dispose()}}}const qs=1/60,sw=.05,ih=4;function De(i){return Number((Number.isFinite(i)?i:0).toFixed(2))}function Ci(i){return Number((Number.isFinite(i)?i:0).toFixed(3))}function rw(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root");if(!i||!t)throw new Error("Elementos obrigatórios #game-canvas ou #ui-root não encontrados.");return{canvas:i,uiRoot:t}}function aw(){const{canvas:i,uiRoot:t}=rw(),e=s2(),n=_u("high"),o=new ix({canvas:i,antialias:!1,powerPreference:"high-performance"});o.toneMapping=zi,o.shadowMap.type=sh,o.outputColorSpace=nn,o.setSize(window.innerWidth,window.innerHeight);const s=new Nl,r=new Dn(72,window.innerWidth/Math.max(1,window.innerHeight),.05,420);r.rotation.order="YXZ",s.add(r);const a=Number(new URLSearchParams(window.location.search).get("tex"))||1,l=k_(s,e,n.quality,o,a),c=ow(o),h=pM(s,l,e),u=EM(r,s,i,e),f=L3(e);f.setFlames(l.emitters.filter(D=>D.flame));const d=D3(s,r,e),m=k3({camera:r,world:l,creatures:h,eventBus:e}),v=V3({scene:s,camera:r,world:l,creatures:h,eventBus:e,addTrauma:d.addTrauma});function p(D){const J=Object.prototype.hasOwnProperty.call(Et.QUALITY_PRESETS,D)?D:"high",ct=Et.QUALITY_PRESETS[J];n.quality=J,c.setQuality(J),o.shadowMap.enabled=!!ct.shadows,o.shadowMap.needsUpdate=!0,l.setQuality(ct),u.setShadows(!!ct.shadows),S()}let g=1,y=!1;function S(){const D=Et.QUALITY_PRESETS[n.quality]||Et.QUALITY_PRESETS.high;o.setPixelRatio(Math.min(window.devicePixelRatio||1,D.pixelRatio)*g),o.setSize(window.innerWidth,Math.max(1,window.innerHeight)),c.setSize(i.width,i.height),l.pixelHeight=i.height}o.shadowMap.enabled=!!Et.QUALITY_PRESETS[n.quality].shadows,l.registerSpotShadow(u.flashlight),S();const _=new G(Et.SPAWN_POS.x,Et.PLAYER.EYE_HEIGHT,Et.SPAWN_POS.z),L=new G(0,0,-1),C=new G(0,5.2,6);let R=0,T=0,E=0,w=performance.now(),U=0,Y=!1,k=!1,Z=0,it=!1,F=new URLSearchParams(window.location.search).has("freeze"),mt=60,q=-3;function ot(){const D=n.player,J=Math.cos(D.pitch);_.set(D.x,D.y,D.z),L.set(-Math.sin(D.yaw)*J,Math.sin(D.pitch),-Math.cos(D.yaw)*J)}function Tt(D){const J=-.9+Math.sin(D*.21)*.1,ct=38.4+Math.cos(D*.17)*.1,At=l.getHeightAt(J,ct)+1.62+Math.sin(D*.9)*.012;r.position.set(J,At,ct);const xt=r.aspect>1.2?-1.7:.6;C.set(xt+Math.sin(D*.33)*.1+Math.sin(D*1.3)*.02,2.35+Math.cos(D*.27)*.08,28),r.lookAt(C),r.rotation.order="YXZ",_.set(J,At,ct)}function P(){if(!(!i||typeof i.requestPointerLock!="function"))try{const D=i.requestPointerLock();D&&typeof D.catch=="function"&&D.catch(()=>{})}catch{}}function X(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}function dt(){const D=n.quality,J=n.muted,ct=_u(D);n.screen="playing",n.quality=D,n.muted=J,n.elapsed=0,n.deathReason="",Object.assign(n.stats,ct.stats),Object.assign(n.player,ct.player),Object.assign(n.inventory,ct.inventory),Object.assign(n.combat,ct.combat),Object.assign(n.progression,ct.progression),Object.assign(n.mood,ct.mood),It.clear(),T=0,E=0,U=0,l.reset(),h.reset(),d.reset(),m.reset(),v.reset(),u.setTaken(!1),u.reset(n),u.setPosition(Et.SPAWN_POS.x,Et.SPAWN_POS.z,0,.05),ot(),l.update(0,R,n,_)}function x(){if(n.screen!=="gameover"||n.progression.memory<1)return;const D=n.player;Object.assign(D,{health:D.maxHealth,stamina:D.maxStamina,sanity:75,killer:null,sirenRumble:0}),Object.assign(n.mood,{dread:0,hunt:0,gust:0,caught:0}),n.inventory.battery=Math.max(35,n.inventory.battery),n.inventory.hasWeapon&&(n.inventory.weaponDurability=Math.max(2,n.inventory.weaponDurability)),n.inventory.musicLeft=0,n.deathReason="",n.screen="playing",E=0,h.scatter(),m.reset(),v.reset(!1),u.setTaken(!1),u.reset(n),u.setPosition(Et.SPAWN_POS.x,Et.SPAWN_POS.z,0,.05),ot(),l.update(0,T,n,_),P(),e.emit("game:wake",{memory:n.progression.memory}),Pt.showToast(Ru[Et.MEMORY-n.progression.memory-1]||"O poste. De novo.")}function z(){const D=n.progression;n.mood.caught=0,n.screen="gameover",D.deaths++,D.memory=Math.max(0,D.memory-1),X(),e.emit("game:gameover",{reason:n.deathReason,memory:D.memory})}function W(){if(!k){k=!0;try{f.init(),f.setMuted(n.muted),n.screen==="title"?(n.screen="playing",n.progression.activeLore=null,n.progression.activePrompt=null,n.deathReason="",T=0,E=0,U=0,u.update(.016,T,n,l,h),u.setPosition(Et.SPAWN_POS.x,Et.SPAWN_POS.z,0,.05),ot(),l.update(0,T,n,_),P(),n.progression.intro=!0,Pt.playIntro(()=>{n.progression.intro=!1,Pt.showToast("Tem uma casa ali. Com luz acesa.")}),e.emit("game:start",{quality:n.quality})):n.screen==="paused"&&nt()}finally{k=!1}}}function nt(){n.screen==="paused"&&(n.screen="playing",E=0,w=performance.now(),P(),e.emit("game:resume",{}))}function et(){if(!Y){Y=!0;try{f.init(),f.setMuted(n.muted),dt(),P(),e.emit("game:restart",{quality:n.quality}),Pt.showToast("De novo aqui.")}finally{Y=!1}}}const lt=()=>{f.init(),f.setMuted(n.muted)};window.addEventListener("pointerdown",lt,{once:!0}),window.addEventListener("keydown",lt,{once:!0});const Mt="ecos-do-vazio:volume";function gt(D,J=!0){if(n.volume=Math.min(1,Math.max(0,Number(D)||0)),f.setVolume(n.volume),!!J){n.muted&&n.volume>0&&rt();try{localStorage.setItem(Mt,String(n.volume))}catch{}}}try{const D=localStorage.getItem(Mt);D!==null&&gt(D,!1)}catch{}function rt(){n.muted=!n.muted,f.setMuted(n.muted),e.emit("audio:toggle",{muted:n.muted})}function pt(){n.progression.activeLore&&(n.progression.activeLore=null,e.emit("lore:close",{}))}function H(D){p(D),e.emit("quality:change",{quality:n.quality})}const Pt=j3(t,e,{onStart:W,onResume:nt,onRestart:et,onQualityChange:H,onMuteToggle:rt,onVolumeChange:gt,onCloseLore:pt,onWake:x,onScaresToggle:()=>{n.scares=!n.scares}}),bt=[];function Lt(D,J){bt.push(e.on(D,J))}const It=new Set,Ot=(D,J)=>{It.has(D)||!Lu[D]||(It.add(D),Pt.showToast(Lu[D],J))};let I=0;Lt("item:pickup",D=>{if(!D)return;if(D.type==="pocket"){Ot(D.kind);return}const J=Et.TOTAL_SHARDS-(D.shardsCollected??n.progression.shardsCollected),ct={flashlight:"Funciona. F liga e desliga.",weapon:"Cego, mas serve. Clique pra golpear.",whetstone:"Pronto. Mais cinco golpes.",battery:"Pilha.",shard:J===9?"É um pedaço do arco. Faltam nove. Q mostra o que tem em volta.":[8,6,5,3,2].includes(J)?`Faltam ${["","","dois","três","","cinco","seis","","oito"][J]}.`:""}[D.type];ct&&Pt.showToast(ct)}),Lt("item:use",D=>{D.full?Pt.showToast("Não cabe mais no bolso."):!D.ok&&D.item==="music"&&!D.none?Pt.showToast("A corda ainda está presa. Espera um pouco."):!D.ok&&!D.none&&D.item==="bandage"?Pt.showToast("Não estou sangrando."):!D.ok&&!D.none&&D.item==="pills"&&Pt.showToast("Agora não. Guarda.")}),Lt("item:break",D=>{D.fooled&&!It.has("fooled")&&(It.add("fooled"),Pt.showToast("Foi atrás do barulho."))}),Lt("memory:lost",D=>Pt.showToast(Ru[Et.MEMORY-D.left-1],"danger")),Lt("creature:remember",D=>{n.progression.remembered.includes(D.who)||n.progression.remembered.push(D.who),Pt.showToast(w_[D.who]),setTimeout(()=>n.screen==="playing"&&Pt.showToast(S_[D.who]),5200)}),Lt("siren:call",()=>Ot("siren")),Lt("cabin:knock",()=>Ot("knock")),Lt("scare",D=>{D.sound!=="bark"||D.delay||(I++,Ot(I>3?"bark2":"bark"))}),Lt("weapon:broken",()=>{Pt.showToast("Quebrou. Preciso de uma pedra de amolar.","danger")}),Lt("void:phase",D=>{const J=["","O chão está abrindo.","Tem coisa caindo do céu. Devagar.","Ele sabe que falta um."][D?.index??n.progression.voidPhaseIndex];J&&Pt.showToast(J)}),Lt("portal:opened",()=>{Pt.showToast("O arco acendeu. Corre.","danger")}),Lt("lore:open",()=>{X()}),Lt("lore:close",()=>{n.progression.activeLore=null}),Lt("game:pause",()=>{n.screen==="playing"&&(n.screen="paused",X())}),Lt("game:resume",()=>{n.screen==="paused"&&(n.screen="playing",E=0)}),Lt("game:start",()=>{!k&&n.screen==="title"&&W()}),Lt("game:restart",()=>{Y||et()}),Lt("game:victory",()=>{n.screen="victory",X()});function M(){const D=window.innerWidth,J=Math.max(1,window.innerHeight);r.aspect=D/J,r.updateProjectionMatrix(),S(),F&&N()}window.addEventListener("resize",M),Tt(0),l.update(0,0,n,_),u.update(.016,0,n,l,h),Pt.update(0,n);const b={moon:l.lights.moon,lamps:l.lights.pool,spot:u.flashlight,fear:0,hurt:0,exposure:1,mist:1};function N(){const D=n.player,J=n.screen==="playing"||n.screen==="paused",ct=J?Math.max(0,1-D.sanity/55)*.55:0;b.fear=Math.min(1,Math.max(ct,J?(D.staticIntensity||0)*.8:0)),b.hurt=J?Math.min(1,(D.damageFlash||0)*.7+Math.max(0,.35-D.health/100)):0,b.exposure=v.blackout()?0:1.18-(J?n.mood.dread*.1:0),c.render(s,r,b),l.afterRender(),n.drawCalls=o.info.render.calls}function B(D){if(n.screen==="title"){R+=D,Tt(R),u.update(D,R,n,l,h),l.update(D,R,n,_),d.update(D,R,n,_),f.update(D,R,n);return}if(n.screen==="paused"){R+=D,f.update(D,R,n);return}if(n.screen!=="playing"){R+=D,u.update(D,R,n,l,h),l.update(D,R,n,_),d.update(D,R,n,_),f.update(D,R,n);return}if(n.progression.intro){R+=D,l.update(D,R,n,_),d.update(D,R,n,_),f.update(D,R,n);return}if(n.mood.caught>0){T+=D;const J=v.hold(D,n);l.update(D,T,n,_),f.update(D,T,n),J&&z();return}if(n.progression.activeLore!==null){const J=n.inventory.battery,ct=n.inventory.flashlightOn,At=n.combat.pulseCooldown,xt=n.combat.swingCooldown;u.update(D,T,n,l,h),n.inventory.battery=J,n.inventory.flashlightOn=ct,n.combat.pulseCooldown=At,n.combat.swingCooldown=xt,f.update(D,T,n);return}if(T+=D,n.elapsed=T,u.update(D,T,n,l,h),n.screen==="playing")if(ot(),h.update(D,T,n,_,L),m.update(D,n),n.player.health<=0){n.player.health=0,n.deathReason||(n.deathReason="Ele chegou antes.");const J=h.creatures.find(ct=>ct.id===n.player.killer);J&&n.scares?(u.setTaken(!0),v.seize(J,n)):z()}else{const J=n.player.sirenRumble||0;J>.35&&J>U+.14&&d.addTrauma((J-.25)*.24),U=J,v.update(D,n,L)}l.update(D,T,n,_),d.update(D,T,n,_),f.update(D,T,n,h.creatures)}function A(D){if(it||(Z=requestAnimationFrame(A),F))return;const J=Math.max(0,(D-w)*.001);if(w=D,J>5e-4&&J<1){const xt=1/J;if(mt=mt*.9+xt*.1,n.fps=Math.round(mt),q+=J,!y&&q>1.2){q=0;const vt=mt<50?g*.88:mt>58.5?g*1.05:g,tt=Math.min(1,Math.max(.5,vt));Math.abs(tt-g)>.02&&(g=tt,S())}}const ct=Math.min(J,sw);E+=ct;let At=0;for(;E>=qs&&At<ih;)B(qs),E-=qs,At++;At===ih&&(E=0),N(),Pt.update(ct,n)}window.render_game_to_text=()=>{const D=n.player,J=n.progression,ct=dl(J.shardsCollected),At={screen:n.screen,elapsed:De(n.elapsed),fps:n.fps,drawCalls:n.drawCalls,player:{x:De(D.x),y:De(D.y),z:De(D.z),yaw:Ci(D.yaw),pitch:Ci(D.pitch),health:De(D.health),stamina:De(D.stamina),sanity:De(D.sanity),isCrouching:!!D.isCrouching,isSprinting:!!D.isSprinting},inventory:{hasFlashlight:!!n.inventory.hasFlashlight,flashlightOn:!!n.inventory.flashlightOn,items:{...n.inventory.items},battery:De(n.inventory.battery),hasWeapon:!!n.inventory.hasWeapon,weaponName:n.inventory.weaponName,weaponDurability:n.inventory.weaponDurability,maxDurability:n.inventory.maxDurability},combat:{swingCooldown:Ci(n.combat.swingCooldown),swingProgress:Ci(n.combat.swingProgress),isSwinging:!!n.combat.isSwinging,pulseCooldown:Ci(n.combat.pulseCooldown),pulseActiveTimer:Ci(n.combat.pulseActiveTimer),nearestShardBearing:Ci(n.combat.nearestShardBearing)},progression:{shardsCollected:J.shardsCollected,totalShards:J.totalShards,voidPhaseIndex:J.voidPhaseIndex??ct.index,voidPhaseName:J.voidPhaseName||ct.name,portalOpen:!!J.portalOpen,activePrompt:J.activePrompt?.label||null,hasActiveLore:!!J.activeLore,memory:J.memory,remembered:[...J.remembered]},director:{phase:h.director.phase,dread:De(h.director.dread),hunters:h.director.hunters},scare:v.active,stats:{monstersRepelled:n.stats.monstersRepelled,hitsLanded:n.stats.hitsLanded,notesRead:n.stats.notesRead,distanceWalked:De(n.stats.distanceWalked)},monsters:h.creatures.map(xt=>({id:xt.id,type:xt.type,state:xt.state,dist:De(xt.distanceToPlayer),x:De(xt.x),z:De(xt.z),aware:De(xt.aware),friend:xt.friend,revealed:xt.revealedTimer>0,isWindingUp:!!xt.isWindingUp}))};return JSON.stringify(At)},window.advanceTime=(D=1e3/60,J=!0)=>{const ct=Number.isFinite(D)&&D>0?D:16.666666666666668,At=Math.max(1,Math.round(ct/(1e3/60)));for(let xt=0;xt<At;xt++)B(qs);J&&N(),Pt.update(At*qs,n)},window.__VOID_DEBUG__={audio:()=>f.inspect(),freeze(D=!0){F=D,y=D,D&&(g=1,S())},triangles:()=>o.info.render.triangles,scene:s,teleportPlayer(D,J,ct=0,At=0){return u.setPosition(D,J,ct,At),ot(),l.update(0,T,n,_),N(),Pt.update(0,n),{x:De(n.player.x),y:De(n.player.y),z:De(n.player.z),yaw:Ci(n.player.yaw),pitch:Ci(n.player.pitch)}},setExternalInput(D){u.setExternalInput(D)},getWorldInfo(){return{interactables:l.interactables.map(D=>({id:D.id,type:D.type,label:D.label,x:De(D.x),y:De(D.y),z:De(D.z),collected:!!D.collected,...D.shardName?{shardName:D.shardName}:{}})),landmarks:Et.LANDMARKS,portalPos:Et.PORTAL_POS}},collectShard(D,J=!0){const ct=l.consumeInteractable(D,n);return J&&(l.update(0,T,n,_),N(),Pt.update(0,n)),ct},placeCreatureNearPlayer(D,J=2){const ct=h.creatures,At=ct.find(Ft=>Ft.type===D&&Ft.state!=="FLEEING")||ct.find(Ft=>Ft.type===D)||ct[0];if(!At)return null;const xt=n.player,vt=-Math.sin(xt.yaw),tt=-Math.cos(xt.yaw),st=Number.isFinite(J)?J:2,at=ze.clamp(xt.x+vt*st,-130,Et.WORLD_HALF-5),Ct=ze.clamp(xt.z+tt*st,-130,Et.WORLD_HALF-5),Gt=l.getHeightAt(at,Ct);return At.x=at,At.z=Ct,At.y=Gt,At.state="STALK",At.staggerTimer=0,At.fleeTimer=0,At.windupTimer=0,At.isWindingUp=!1,At.attackCooldown=1.25,At.distanceToPlayer=Math.hypot(xt.x-at,xt.z-Ct),At._yaw=Math.atan2(xt.x-at,xt.z-Ct),At.mesh&&(At.mesh.position.set(at,Gt,Ct),At.mesh.rotation.y=At._yaw,At.mesh.visible=!0),N(),{id:At.id,type:At.type,state:At.state,x:De(at),z:De(Ct),dist:De(At.distanceToPlayer)}},isolate(D){let J=0;for(const ct of h.creatures)ct.id!==D&&(ct.x=-118+J%7*3,ct.z=118+Math.floor(J/7)*4,ct._homeX=ct.x,ct._homeZ=ct.z,ct.state="PATROL",ct.aware=0,J++);h.director.turn("build"),h.director.grace=0},putCreature(D,J,ct,At="PATROL",xt=!0){const vt=h.creatures.find(tt=>tt.id===D);return Object.assign(vt,{x:J,z:ct,state:At,aware:At==="PATROL"?0:1,attackCooldown:0,staggerTimer:0,fleeTimer:0}),vt._homeX=vt._goalX=vt._knownX=J,vt._homeZ=vt._goalZ=vt._knownZ=ct,vt._wait=60,vt._time=vt._lost=vt._nerve=0,vt._yaw=Math.atan2(n.player.x-J,n.player.z-ct)+(xt?0:Math.PI),At!=="PATROL"&&(vt._knownX=n.player.x,vt._knownZ=n.player.z),!0},creature(D){const J=h.creatures.find(ct=>ct.id===D);return{x:De(J.x),z:De(J.z),state:J.state,aware:De(J.aware),hp:J.hp,friend:J.friend,dist:De(Math.hypot(J.x-n.player.x,J.z-n.player.z))}},reachable(D,J){const ct={x:0,z:0};for(let At=0;At<16;At++){const xt=At/16*Math.PI*2,vt=D+Math.cos(xt)*1.3,tt=J+Math.sin(xt)*1.3;if(ct.x=vt,ct.z=tt,h.solid.push(ct,Et.PLAYER.RADIUS),Math.hypot(ct.x-vt,ct.z-tt)<.05)return!0}return!1},isCollected:D=>!!l.interactables.find(J=>J.id===D)?.collected,sightline:(D,J)=>h.solid.exposure(D,J,n.player.x,n.player.z),give(D,J=1){n.inventory.items[D]=J},scare(D){return ot(),v.update(1e-4,n,L),v.begin(D,n)},autoScares:D=>v.setAuto(D),set(D,J){const ct=D.split("."),At=ct.pop();ct.reduce((xt,vt)=>xt[vt],n)[At]=J},forceDamage(D){const J=Math.max(0,Number(D)||0);return n.player.health=Math.max(0,n.player.health-J),n.player.damageFlash=Math.min(1,(n.player.damageFlash||0)+.9),e.emit("player:damage",{amount:J,source:"debug"}),n.player.health<=0&&n.screen==="playing"&&(n.deathReason=n.deathReason||"Consumido pelas trevas (teste).",z()),Pt.update(0,n),N(),{health:De(n.player.health),screen:n.screen}},setWeaponDurability(D){const J=n.inventory.maxDurability||Et.WEAPON_MAX_DURABILITY,ct=Math.max(0,Math.min(J,Math.floor(Number(D)||0)));return n.inventory.hasWeapon=!0,n.inventory.weaponDurability=ct,Pt.update(0,n),{hasWeapon:n.inventory.hasWeapon,weaponDurability:n.inventory.weaponDurability,maxDurability:J}},getState(){return{screen:n.screen,quality:n.quality,muted:n.muted,volume:n.volume,elapsed:n.elapsed,fps:n.fps,drawCalls:n.drawCalls,deathReason:n.deathReason,stats:{...n.stats},player:{...n.player},inventory:{...n.inventory},combat:{...n.combat},progression:{...n.progression,collectedShardIds:[...n.progression.collectedShardIds]}}}};function K(){if(!it){it=!0,Z&&cancelAnimationFrame(Z),window.removeEventListener("resize",M),window.removeEventListener("beforeunload",K);for(const D of bt)D();bt.length=0,u.dispose(),d.dispose(),f.dispose(),Pt.dispose(),c.dispose(),o.dispose()}}window.addEventListener("beforeunload",K),N(),w=performance.now(),Z=requestAnimationFrame(A)}async function lw(){const i=document.getElementById("boot"),t=i?.querySelector("[data-progress]");try{await N2(e=>t?.style.setProperty("transform",`scaleX(${e.toFixed(3)})`)),aw(),i&&(i.classList.add("is-done"),setTimeout(()=>i.remove(),1e3))}catch(e){if(console.error(e),i){i.textContent="Não foi possível abrir a floresta neste navegador.";const n=document.createElement("small");n.textContent="O jogo precisa de WebGL 2. Ative a aceleração de hardware ou tente outro navegador.",i.appendChild(n)}}}requestAnimationFrame(()=>setTimeout(lw,0));
