(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="170",vd=0,ic=1,xd=2,Yh=1,jh=2,Yn=3,Qn=0,ze=1,Te=2,Zn=0,Ni=1,rn=2,sc=3,oc=4,_d=5,Ci=100,yd=101,Md=102,wd=103,Sd=104,bd=200,Ed=201,Td=202,Ad=203,Ma=204,wa=205,Cd=206,Rd=207,Pd=208,Ld=209,Id=210,Dd=211,Nd=212,Ud=213,Fd=214,Sa=0,ba=1,Ea=2,ws=3,Ta=4,Aa=5,Ca=6,Ra=7,$h=0,Bd=1,zd=2,pi=0,Zh=1,Kh=2,Jh=3,xl=4,Od=5,Qh=6,tu=7,rc="attached",kd="detached",eu=300,Ss=301,bs=302,Pa=303,La=304,xr=306,ti=1e3,Li=1001,Ia=1002,Je=1003,Vd=1004,Mo=1005,An=1006,Lr=1007,Ii=1008,ei=1009,nu=1010,iu=1011,lo=1012,_l=1013,Bi=1014,Cn=1015,Kn=1016,yl=1017,Ml=1018,Es=1020,su=35902,ou=1021,ru=1022,ln=1023,au=1024,lu=1025,gs=1026,Ts=1027,cu=1028,wl=1029,hu=1030,Sl=1031,bl=1033,nr=33776,ir=33777,sr=33778,or=33779,Da=35840,Na=35841,Ua=35842,Fa=35843,Ba=36196,za=37492,Oa=37496,ka=37808,Va=37809,Ha=37810,Ga=37811,Wa=37812,qa=37813,Xa=37814,Ya=37815,ja=37816,$a=37817,Za=37818,Ka=37819,Ja=37820,Qa=37821,rr=36492,tl=36494,el=36495,uu=36283,nl=36284,il=36285,sl=36286,Hd=3200,Gd=3201,du=0,Wd=1,fi="",me="srgb",Ls="srgb-linear",_r="linear",re="srgb",Hi=7680,ac=519,qd=512,Xd=513,Yd=514,fu=515,jd=516,$d=517,Zd=518,Kd=519,ol=35044,lc="300 es",$n=2e3,hr=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const so=Math.PI/180,co=180/Math.PI;function Pn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[o&255]+Ve[o>>8&255]+Ve[o>>16&255]+Ve[o>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Fe(o,t,e){return Math.max(t,Math.min(e,o))}function El(o,t){return(o%t+t)%t}function Jd(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Qd(o,t,e){return o!==t?(e-o)/(t-o):0}function oo(o,t,e){return(1-e)*o+e*t}function tf(o,t,e,n){return oo(o,t,1-Math.exp(-e*n))}function ef(o,t=1){return t-Math.abs(El(o,t*2)-t)}function nf(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function sf(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function of(o,t){return o+Math.floor(Math.random()*(t-o+1))}function rf(o,t){return o+Math.random()*(t-o)}function af(o){return o*(.5-Math.random())}function lf(o){o!==void 0&&(cc=o);let t=cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cf(o){return o*so}function hf(o){return o*co}function uf(o){return(o&o-1)===0&&o!==0}function df(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ff(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function pf(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),h=r((t+n)/2),d=s((t-n)/2),u=r((t-n)/2),f=s((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":o.set(a*h,l*d,l*u,a*c);break;case"YZY":o.set(l*u,a*h,l*d,a*c);break;case"ZXZ":o.set(l*d,l*u,a*h,a*c);break;case"XZX":o.set(a*h,l*m,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*m,a*c);break;case"ZYZ":o.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ae(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Jt={DEG2RAD:so,RAD2DEG:co,generateUUID:Pn,clamp:Fe,euclideanModulo:El,mapLinear:Jd,inverseLerp:Qd,lerp:oo,damp:tf,pingpong:ef,smoothstep:nf,smootherstep:sf,randInt:of,randFloat:rf,randFloatSpread:af,seededRandom:lf,degToRad:cf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:df,floorPowerOfTwo:ff,setQuaternionFromProperEuler:pf,normalize:ae,denormalize:xn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,i,s,r,a,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],y=i[4],_=i[7],R=i[2],b=i[5],E=i[8];return s[0]=r*v+a*x+l*R,s[3]=r*g+a*y+l*b,s[6]=r*p+a*_+l*E,s[1]=c*v+h*x+d*R,s[4]=c*g+h*y+d*b,s[7]=c*p+h*_+d*E,s[2]=u*v+f*x+m*R,s[5]=u*g+f*y+m*b,s[8]=u*p+f*_+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*s,f=c*s-r*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ir.makeScale(t,e)),this}rotate(t){return this.premultiply(Ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ir=new zt;function pu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function ho(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function mf(){const o=ho("canvas");return o.style.display="block",o}const hc={};function eo(o){o in hc||(hc[o]=!0,console.warn(o))}function gf(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function vf(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xf(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(o,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(o.r=Jn(o.r),o.g=Jn(o.g),o.b=Jn(o.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(o.r=vs(o.r),o.g=vs(o.g),o.b=vs(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===fi?_r:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,e){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Jn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],dc=[.2126,.7152,.0722],fc=[.3127,.329],pc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Ls]:{primaries:uc,whitePoint:fc,transfer:_r,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:uc,whitePoint:fc,transfer:re,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});let Gi;class _f{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=ho("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ho("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Jn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class mu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Dr(i[r].image)):s.push(Dr(i[r]))}else s=Dr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Dr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?_f.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mf=0;class Oe extends Is{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Li,i=Li,s=An,r=Ii,a=ln,l=ei,c=Oe.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Pn(),this.name="",this.source=new mu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=eu;Oe.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,R=(p+1)/2,b=(h+u)/4,E=(d+v)/4,P=(m+g)/4;return y>_&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=E/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=P/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=P/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends Is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new mu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends wf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gu extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let Ds=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[r+0],f=s[r+1],m=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==m){let g=1-a;const p=l*u+c*f+h*m+d*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),b=Math.atan2(R,p*x);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R}const _=a*x;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+v*_,g===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nr.copy(this).projectOnVector(t),this.sub(Nr)}reflect(t){return this.sub(Nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nr=new C,gc=new Ds;class Ns{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pn):pn.fromBufferAttribute(s,r),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),So.subVectors(this.max,ks),Wi.subVectors(t.a,ks),qi.subVectors(t.b,ks),Xi.subVectors(t.c,ks),ri.subVectors(qi,Wi),ai.subVectors(Xi,qi),xi.subVectors(Wi,Xi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-xi.z,xi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,xi.z,0,-xi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-xi.y,xi.x,0];return!Ur(e,Wi,qi,Xi,So)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,Wi,qi,Xi,So))?!1:(bo.crossVectors(ri,ai),e=[bo.x,bo.y,bo.z],Ur(e,Wi,qi,Xi,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new C,new C,new C,new C,new C,new C,new C,new C],pn=new C,wo=new Ns,Wi=new C,qi=new C,Xi=new C,ri=new C,ai=new C,xi=new C,ks=new C,So=new C,bo=new C,_i=new C;function Ur(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){_i.fromArray(o,s);const a=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const bf=new Ns,Vs=new C,Fr=new C;let Us=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Fr)),this.expandByPoint(Vs.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};const Fn=new C,Br=new C,Eo=new C,li=new C,zr=new C,To=new C,Or=new C;let yr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Br.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Br);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Eo),a=li.dot(this.direction),l=-li.dot(Eo),c=li.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*l-a,u=r*a-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Br).addScaledVector(Eo,u),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,s){zr.subVectors(e,t),To.subVectors(n,t),Or.crossVectors(zr,To);let r=this.direction.dot(Or),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;li.subVectors(this.origin,t);const l=a*this.direction.dot(To.crossVectors(li,To));if(l<0)return null;const c=a*this.direction.dot(zr.cross(li));if(c<0||l+c>r)return null;const h=-a*li.dot(Or);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Wt{constructor(t,e,n,i,s,r,a,l,c,h,d,u,f,m,v,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,d,u,f,m,v,g)}set(t,e,n,i,s,r,a,l,c,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),s=1/Yi.setFromMatrixColumn(t,1).length(),r=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,f=r*d,m=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*a,e[4]=-r*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=v-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,m=a*h,v=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Tf)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ci.crossVectors(n,$e),ci.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ci.crossVectors(n,$e)),ci.normalize(),Ao.crossVectors($e,ci),i[0]=ci.x,i[4]=Ao.x,i[8]=$e.x,i[1]=ci.y,i[5]=Ao.y,i[9]=$e.y,i[2]=ci.z,i[6]=Ao.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],R=n[15],b=i[0],E=i[4],P=i[8],w=i[12],M=i[1],L=i[5],F=i[9],D=i[13],U=i[2],B=i[6],N=i[10],X=i[14],z=i[3],Z=i[7],et=i[11],at=i[15];return s[0]=r*b+a*M+l*U+c*z,s[4]=r*E+a*L+l*B+c*Z,s[8]=r*P+a*F+l*N+c*et,s[12]=r*w+a*D+l*X+c*at,s[1]=h*b+d*M+u*U+f*z,s[5]=h*E+d*L+u*B+f*Z,s[9]=h*P+d*F+u*N+f*et,s[13]=h*w+d*D+u*X+f*at,s[2]=m*b+v*M+g*U+p*z,s[6]=m*E+v*L+g*B+p*Z,s[10]=m*P+v*F+g*N+p*et,s[14]=m*w+v*D+g*X+p*at,s[3]=x*b+y*M+_*U+R*z,s[7]=x*E+y*L+_*B+R*Z,s[11]=x*P+y*F+_*N+R*et,s[15]=x*w+y*D+_*X+R*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+v*(+e*l*f-e*c*u+s*r*u-i*r*f+i*c*h-s*l*h)+g*(+e*c*d-e*a*f-s*r*d+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=d*g*c-v*u*c+v*l*f-a*g*f-d*l*p+a*u*p,y=m*u*c-h*g*c-m*l*f+r*g*f+h*l*p-r*u*p,_=h*v*c-m*d*c+m*a*f-r*v*f-h*a*p+r*d*p,R=m*d*l-h*v*l-m*a*u+r*v*u+h*a*g-r*d*g,b=e*x+n*y+i*_+s*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(v*u*s-d*g*s-v*i*f+n*g*f+d*i*p-n*u*p)*E,t[2]=(a*g*s-v*l*s+v*i*c-n*g*c-a*i*p+n*l*p)*E,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*E,t[4]=y*E,t[5]=(h*g*s-m*u*s+m*i*f-e*g*f-h*i*p+e*u*p)*E,t[6]=(m*l*s-r*g*s-m*i*c+e*g*c+r*i*p-e*l*p)*E,t[7]=(r*u*s-h*l*s+h*i*c-e*u*c-r*i*f+e*l*f)*E,t[8]=_*E,t[9]=(m*d*s-h*v*s-m*n*f+e*v*f+h*n*p-e*d*p)*E,t[10]=(r*v*s-m*a*s+m*n*c-e*v*c-r*n*p+e*a*p)*E,t[11]=(h*a*s-r*d*s-h*n*c+e*d*c+r*n*f-e*a*f)*E,t[12]=R*E,t[13]=(h*v*i-m*d*i+m*n*u-e*v*u-h*n*g+e*d*g)*E,t[14]=(m*a*i-r*v*i-m*n*l+e*v*l+r*n*g-e*a*g)*E,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,d=a+a,u=s*c,f=s*h,m=s*d,v=r*h,g=r*d,p=a*d,x=l*c,y=l*h,_=l*d,R=n.x,b=n.y,E=n.z;return i[0]=(1-(v+p))*R,i[1]=(f+_)*R,i[2]=(m-y)*R,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(u+p))*b,i[6]=(g+x)*b,i[7]=0,i[8]=(m+y)*E,i[9]=(g-x)*E,i[10]=(1-(u+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Yi.set(i[0],i[1],i[2]).length();const r=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/s,h=1/r,d=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=$n){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,m;if(a===$n)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===hr)f=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=$n){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-s),u=(e+t)*c,f=(n+i)*h;let m,v;if(a===$n)m=(r+s)*d,v=-2*d;else if(a===hr)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new C,mn=new Wt,Ef=new C(0,0,0),Tf=new C(1,1,1),ci=new C,Ao=new C,$e=new C,vc=new Wt,xc=new Ds;class Ln{constructor(t=0,e=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Af=0;const _c=new C,ji=new Ds,Bn=new Wt,Co=new C,Hs=new C,Cf=new C,Rf=new Ds,yc=new C(1,0,0),Mc=new C(0,1,0),wc=new C(0,0,1),Sc={type:"added"},Pf={type:"removed"},$i={type:"childadded",child:null},kr={type:"childremoved",child:null};class be extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new C,e=new Ln,n=new Ds,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Hs,Co,this.up):Bn.lookAt(Co,Hs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Bn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}be.DEFAULT_UP=new C(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new C,zn=new C,Vr=new C,On=new C,Zi=new C,Ki=new C,bc=new C,Hr=new C,Gr=new C,Wr=new C,qr=new ne,Xr=new ne,Yr=new ne;class an{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gn.subVectors(i,e),zn.subVectors(n,e),Vr.subVectors(t,e);const r=gn.dot(gn),a=gn.dot(zn),l=gn.dot(Vr),c=zn.dot(zn),h=zn.dot(Vr),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,m=(r*h-a*l)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(r,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return qr.setScalar(0),Xr.setScalar(0),Yr.setScalar(0),qr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(qr,s.x),r.addScaledVector(Xr,s.y),r.addScaledVector(Yr,s.z),r}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),zn.subVectors(t,e),gn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return an.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Zi.subVectors(i,n),Ki.subVectors(s,n),Hr.subVectors(t,n);const l=Zi.dot(Hr),c=Ki.dot(Hr);if(l<=0&&c<=0)return e.copy(n);Gr.subVectors(t,i);const h=Zi.dot(Gr),d=Ki.dot(Gr);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Zi,r);Wr.subVectors(t,s);const f=Zi.dot(Wr),m=Ki.dot(Wr);if(m>=0&&f<=m)return e.copy(s);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ki,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return bc.subVectors(s,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(bc,a);const p=1/(g+v+u);return r=v*p,a=u*p,e.copy(n).addScaledVector(Zi,r).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function jr(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=El(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=jr(r,s,t+1/3),this.g=jr(r,s,t),this.b=jr(r,s,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){const n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return jt.fromWorkingColorSpace(He.copy(this),t),Math.round(Fe(He.r*255,0,255))*65536+Math.round(Fe(He.g*255,0,255))*256+Math.round(Fe(He.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(He.copy(this),e);const n=He.r,i=He.g,s=He.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=me){jt.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ro);const n=oo(hi.h,Ro.h,e),i=oo(hi.s,Ro.s,e),s=oo(hi.l,Ro.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Mt;Mt.NAMES=vu;let Lf=0,ki=class extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Pn(),this.name="",this.blending=Ni,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=wa,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class Ue extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new C,Po=new it;class le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class xu extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let If=0;const nn=new Wt,$r=new be,Ji=new C,Ze=new Ns,Gs=new Ns,Ne=new C;class ge extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?_u:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Ze.min,Gs.min),Ze.expandByPoint(Ne),Ne.addVectors(Ze.max,Gs.max),Ze.expandByPoint(Ne)):(Ze.expandByPoint(Gs.min),Ze.expandByPoint(Gs.max))}Ze.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(t,c),Ne.add(Ji)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;const c=new C,h=new C,d=new C,u=new it,f=new it,m=new it,v=new C,g=new C;function p(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[P].add(v),a[w].add(v),a[M].add(v),l[P].add(g),l[w].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,w=x.length;P<w;++P){const M=x[P],L=M.start,F=M.count;for(let D=L,U=L+F;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new C,_=new C,R=new C,b=new C;function E(P){R.fromBufferAttribute(i,P),b.copy(R);const w=a[P];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(b,w);const L=_.dot(l[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,w=x.length;P<w;++P){const M=x[P],L=M.start,F=M.count;for(let D=L,U=L+F;D<U;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,s=new C,r=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new le(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new Wt,yi=new yr,Lo=new Us,Tc=new C,Io=new C,Do=new C,No=new C,Zr=new C,Uo=new C,Ac=new C,Fo=new C;class $ extends be{constructor(t=new ge,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(Zr.fromBufferAttribute(d,t),r?Uo.addScaledVector(Zr,h):Uo.addScaledVector(Zr.sub(e),h))}e.add(Uo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(Lo.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Lo,Tc)===null||yi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(s).invert(),yi.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,R=y;_<R;_+=3){const b=a.getX(_),E=a.getX(_+1),P=a.getX(_+2);i=Bo(this,p,t,n,c,h,d,b,E,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=Bo(this,r,t,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,R=y;_<R;_+=3){const b=_,E=_+1,P=_+2;i=Bo(this,p,t,n,c,h,d,b,E,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,y=g+1,_=g+2;i=Bo(this,r,t,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Df(o,t,e,n,i,s,r,a){let l;if(t.side===ze?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===Qn,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:o}}function Bo(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,Io),o.getVertexPosition(l,Do),o.getVertexPosition(c,No);const h=Df(o,t,e,n,Io,Do,No,Ac);if(h){const d=new C;an.getBarycoord(Ac,Io,Do,No,d),i&&(h.uv=an.getInterpolatedAttribute(i,a,l,c,d,new it)),s&&(h.uv1=an.getInterpolatedAttribute(s,a,l,c,d,new it)),r&&(h.normal=an.getInterpolatedAttribute(r,a,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};an.getNormal(Io,Do,No,u.normal),h.face=u,h.barycoord=d}return h}class cn extends ge{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function m(v,g,p,x,y,_,R,b,E,P,w){const M=_/E,L=R/P,F=_/2,D=R/2,U=b/2,B=E+1,N=P+1;let X=0,z=0;const Z=new C;for(let et=0;et<N;et++){const at=et*L-D;for(let ot=0;ot<B;ot++){const Vt=ot*M-F;Z[v]=Vt*x,Z[g]=at*y,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ot/E),d.push(1-et/P),X+=1}}for(let et=0;et<P;et++)for(let at=0;at<E;at++){const ot=u+at+B*et,Vt=u+at+B*(et+1),j=u+(at+1)+B*(et+1),nt=u+(at+1)+B*et;l.push(ot,Vt,nt),l.push(Vt,j,nt),z+=6}a.addGroup(f,z,w),f+=z,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(o){const t={};for(let e=0;e<o.length;e++){const n=As(o[e]);for(const i in n)t[i]=n[i]}return t}function Nf(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function yu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const mi={clone:As,merge:We};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mu extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new C,Cc=new it,Rc=new it;class Ke extends Mu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Rc),e.subVectors(Rc,Cc)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class Bf extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Qi,ts,t,e);i.layers=this.layers,this.add(i);const s=new Ke(Qi,ts,t,e);s.layers=this.layers,this.add(s);const r=new Ke(Qi,ts,t,e);r.layers=this.layers,this.add(r);const a=new Ke(Qi,ts,t,e);a.layers=this.layers,this.add(a);const l=new Ke(Qi,ts,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Qi,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class wu extends Oe{constructor(t,e,n,i,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zf extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cn(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Zn});s.uniforms.tEquirect.value=e;const r=new $(i,s),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=An),new Bf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}const Kr=new C,Of=new C,kf=new zt;let Ti=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Kr.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kf.getNormalMatrix(t),i=this.coplanarPoint(Kr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Mi=new Us,zo=new C;class Al{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,s=new Ti,r=new Ti){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],x=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,g-f,_-p).normalize(),n[1].setComponents(l+s,u+c,g+f,_+p).normalize(),n[2].setComponents(l+r,u+h,g+m,_+x).normalize(),n[3].setComponents(l-r,u-h,g-m,_-x).normalize(),n[4].setComponents(l-a,u-d,g-v,_-y).normalize(),e===$n)n[5].setComponents(l+a,u+d,g+v,_+y).normalize();else if(e===hr)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zo.x=i.normal.x>0?t.max.x:t.min.x,zo.y=i.normal.y>0?t.max.y:t.min.y,zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Su(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Vf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}class Rn extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*u-r;for(let y=0;y<c;y++){const _=y*d-s;m.push(_,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,_=x+c*(p+1),R=x+1+c*(p+1),b=x+1+c*p;f.push(y,_,b),f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Hf,alphahash_pars_fragment:Gf,alphamap_fragment:Wf,alphamap_pars_fragment:qf,alphatest_fragment:Xf,alphatest_pars_fragment:Yf,aomap_fragment:jf,aomap_pars_fragment:$f,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Jf,beginnormal_vertex:Qf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:op,clipping_planes_vertex:rp,color_fragment:ap,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,cube_uv_reflection_fragment:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:vp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:wp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Np,envmap_vertex:bp,fog_vertex:Ep,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Dp,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:Op,lights_physical_pars_fragment:kp,lights_fragment_begin:Vp,lights_fragment_maps:Hp,lights_fragment_end:Gp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:Yp,map_fragment:jp,map_pars_fragment:$p,map_particle_fragment:Zp,map_particle_pars_fragment:Kp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:om,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:vm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Em,shadowmask_pars_fragment:Tm,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Im,tonemapping_fragment:Dm,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:Om,worldpos_vertex:km,background_vert:Vm,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Wm,cube_vert:qm,cube_frag:Xm,depth_vert:Ym,depth_frag:jm,distanceRGBA_vert:$m,distanceRGBA_frag:Zm,equirect_vert:Km,equirect_frag:Jm,linedashed_vert:Qm,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:v0,shadow_frag:x0,sprite_vert:_0,sprite_frag:y0},lt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Tn={basic:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:We([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:We([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:We([lt.points,lt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:We([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:We([lt.common,lt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:We([lt.sprite,lt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:We([lt.common,lt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:We([lt.lights,lt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Tn.physical={uniforms:We([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Oo={r:0,b:0,g:0},wi=new Ln,M0=new Wt;function w0(o,t,e,n,i,s,r){const a=new Mt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=m(x);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);const R=o.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(x,y){const _=m(y);_&&(_.isCubeTexture||_.mapping===xr)?(h===void 0&&(h=new $(new cn(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:As(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(wi)),h.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,(d!==_||u!==_.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $(new Rn(2,2),new ye({name:"BackgroundMaterial",uniforms:As(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=o.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Oo,yu(o)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g}}function S0(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,r=!1;function a(M,L,F,D,U){let B=!1;const N=d(D,F,L);s!==N&&(s=N,c(s.object)),B=f(M,D,F,U),B&&m(M,D,F,U),U!==null&&t.update(U,o.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(M,L,F,D),U!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return o.createVertexArray()}function c(M){return o.bindVertexArray(M)}function h(M){return o.deleteVertexArray(M)}function d(M,L,F){const D=F.wireframe===!0;let U=n[M.id];U===void 0&&(U={},n[M.id]=U);let B=U[L.id];B===void 0&&(B={},U[L.id]=B);let N=B[D];return N===void 0&&(N=u(l()),B[D]=N),N}function u(M){const L=[],F=[],D=[];for(let U=0;U<e;U++)L[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,L,F,D){const U=s.attributes,B=L.attributes;let N=0;const X=F.getAttributes();for(const z in X)if(X[z].location>=0){const et=U[z];let at=B[z];if(at===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function m(M,L,F,D){const U={},B=L.attributes;let N=0;const X=F.getAttributes();for(const z in X)if(X[z].location>=0){let et=B[z];et===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));const at={};at.attribute=et,et&&et.data&&(at.data=et.data),U[z]=at,N++}s.attributes=U,s.attributesNum=N,s.index=D}function v(){const M=s.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const F=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;F[M]=1,D[M]===0&&(o.enableVertexAttribArray(M),D[M]=1),U[M]!==L&&(o.vertexAttribDivisor(M,L),U[M]=L)}function x(){const M=s.newAttributes,L=s.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==M[F]&&(o.disableVertexAttribArray(F),L[F]=0)}function y(M,L,F,D,U,B,N){N===!0?o.vertexAttribIPointer(M,L,F,U,B):o.vertexAttribPointer(M,L,F,D,U,B)}function _(M,L,F,D){v();const U=D.attributes,B=F.getAttributes(),N=L.defaultAttributeValues;for(const X in B){const z=B[X];if(z.location>=0){let Z=U[X];if(Z===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const et=Z.normalized,at=Z.itemSize,ot=t.get(Z);if(ot===void 0)continue;const Vt=ot.buffer,j=ot.type,nt=ot.bytesPerElement,yt=j===o.INT||j===o.UNSIGNED_INT||Z.gpuType===_l;if(Z.isInterleavedBufferAttribute){const ct=Z.data,Lt=ct.stride,Ut=Z.offset;if(ct.isInstancedInterleavedBuffer){for(let Gt=0;Gt<z.locationSize;Gt++)p(z.location+Gt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Gt=0;Gt<z.locationSize;Gt++)g(z.location+Gt);o.bindBuffer(o.ARRAY_BUFFER,Vt);for(let Gt=0;Gt<z.locationSize;Gt++)y(z.location+Gt,at/z.locationSize,j,et,Lt*nt,(Ut+at/z.locationSize*Gt)*nt,yt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)p(z.location+ct,Z.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<z.locationSize;ct++)g(z.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Vt);for(let ct=0;ct<z.locationSize;ct++)y(z.location+ct,at/z.locationSize,j,et,at*nt,at/z.locationSize*ct*nt,yt)}}else if(N!==void 0){const et=N[X];if(et!==void 0)switch(et.length){case 2:o.vertexAttrib2fv(z.location,et);break;case 3:o.vertexAttrib3fv(z.location,et);break;case 4:o.vertexAttrib4fv(z.location,et);break;default:o.vertexAttrib1fv(z.location,et)}}}}x()}function R(){P();for(const M in n){const L=n[M];for(const F in L){const D=L[F];for(const U in D)h(D[U].object),delete D[U];delete L[F]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const F in L){const D=L[F];for(const U in D)h(D[U].object),delete D[U];delete L[F]}delete n[M.id]}function E(M){for(const L in n){const F=n[L];if(F[M.id]===void 0)continue;const D=F[M.id];for(const U in D)h(D[U].object),delete D[U];delete F[M.id]}}function P(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function b0(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(o.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function E0(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==ln&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ei&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!P)}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,b=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:b}}function T0(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Ti,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=o.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(m,u,y,f);for(let R=0;R!==y;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)r.copy(d[y]).applyMatrix4(x,a),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function A0(o){let t=new WeakMap;function e(r,a){return a===Pa?r.mapping=Ss:a===La&&(r.mapping=bs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Pa||a===La)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new zf(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Cl extends Mu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ds=4,Pc=[.125,.215,.35,.446,.526,.582],Ri=20,Jr=new Cl,Lc=new Mt;let Qr=null,ta=0,ea=0,na=!1;const Ai=(1+Math.sqrt(5))/2,es=1/Ai,Ic=[new C(-Ai,es,0),new C(Ai,es,0),new C(-es,0,Ai),new C(es,0,Ai),new C(0,Ai,-es),new C(0,Ai,es),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class rl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qr=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qr,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qr=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Kn,format:ln,colorSpace:Ls,depthBuffer:!1},i=Dc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(s)),this._blurMaterial=R0(s,t,e)}return i}_compileMaterial(t){const e=new $(this._lodPlanes[0],t);this._renderer.compile(e,Jr)}_sceneToCubeUV(t,e,n,i){const a=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Lc),h.toneMapping=pi,h.autoClear=!1;const f=new Ue({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new $(new cn,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Lc),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;ko(i,x*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ss||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new $(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Jr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ic[(i-s-1)%Ic.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Ri;g>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ri}`);const p=[];let x=0;for(let E=0;E<Ri;++E){const P=E/v,w=Math.exp(-P*P/2);p.push(w),E===0?x+=w:E<g&&(x+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const _=this._sizeLods[i],R=3*_*(i>y-ds?i-y+ds:0),b=4*(this._cubeSize-_);ko(e,R,b,3*_,2*_),l.setRenderTarget(e),l.render(d,Jr)}}function C0(o){const t=[],e=[],n=[];let i=o;const s=o-ds+1+Pc.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-ds?l=Pc[r-o+ds-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,P=b>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];x.set(w,v*m*b),y.set(u,g*m*b);const M=[b,b,b,b,b,b];_.set(M,p*m*b)}const R=new ge;R.setAttribute("position",new le(x,v)),R.setAttribute("uv",new le(y,g)),R.setAttribute("faceIndex",new le(_,p)),t.push(R),i>ds&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dc(o,t,e){const n=new yn(o,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function R0(o,t,e){const n=new Float32Array(Ri),i=new C(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Nc(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Uc(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function P0(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Pa||l===La,h=l===Ss||l===bs;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new rl(o)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new rl(o)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function L0(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&eo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I0(o,t,e,n){const i={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",r),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],o.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],o.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const R=x[y+0],b=x[y+1],E=x[y+2];u.push(R,b,b,E,E,R)}}else if(m!==void 0){const x=m.array;v=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const R=y+0,b=y+1,E=y+2;u.push(R,b,b,E,E,R)}}else return;const g=new(pu(u)?_u:xu)(u,1);g.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function D0(o,t,e){let n;function i(u){n=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function l(u,f){o.drawElements(n,f,s,u*r),e.update(f,n,1)}function c(u,f,m){m!==0&&(o.drawElementsInstanced(n,f,s,u*r,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function N0(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U0(o,t,e){const n=new WeakMap,i=new ne;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let R=a.attributes.position.count*_,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*b*4*d),P=new gu(E,R,b,d);P.type=Cn,P.needsUpdate=!0;const w=_*4;for(let L=0;L<d;L++){const F=p[L],D=x[L],U=y[L],B=R*b*4*L;for(let N=0;N<F.count;N++){const X=N*w;m===!0&&(i.fromBufferAttribute(F,N),E[B+X+0]=i.x,E[B+X+1]=i.y,E[B+X+2]=i.z,E[B+X+3]=0),v===!0&&(i.fromBufferAttribute(D,N),E[B+X+4]=i.x,E[B+X+5]=i.y,E[B+X+6]=i.z,E[B+X+7]=0),g===!0&&(i.fromBufferAttribute(U,N),E[B+X+8]=i.x,E[B+X+9]=i.y,E[B+X+10]=i.z,E[B+X+11]=U.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new it(R,b)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function F0(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class bu extends Oe{constructor(t,e,n,i,s,r,a,l,c,h=gs){if(h!==gs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=Bi),n===void 0&&h===Ts&&(n=Es),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Eu=new Oe,Fc=new bu(1,1),Tu=new gu,Au=new Sf,Cu=new wu,Bc=[],zc=[],Oc=new Float32Array(16),kc=new Float32Array(9),Vc=new Float32Array(4);function Fs(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Bc[i];if(s===void 0&&(s=new Float32Array(i),Bc[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Ie(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function De(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Mr(o,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function B0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function z0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;o.uniform2fv(this.addr,t),De(e,t)}}function O0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;o.uniform3fv(this.addr,t),De(e,t)}}function k0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;o.uniform4fv(this.addr,t),De(e,t)}}function V0(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Vc.set(n),o.uniformMatrix2fv(this.addr,!1,Vc),De(e,n)}}function H0(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;kc.set(n),o.uniformMatrix3fv(this.addr,!1,kc),De(e,n)}}function G0(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Oc.set(n),o.uniformMatrix4fv(this.addr,!1,Oc),De(e,n)}}function W0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function q0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;o.uniform2iv(this.addr,t),De(e,t)}}function X0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;o.uniform3iv(this.addr,t),De(e,t)}}function Y0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;o.uniform4iv(this.addr,t),De(e,t)}}function j0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function $0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;o.uniform2uiv(this.addr,t),De(e,t)}}function Z0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;o.uniform3uiv(this.addr,t),De(e,t)}}function K0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;o.uniform4uiv(this.addr,t),De(e,t)}}function J0(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Fc.compareFunction=fu,s=Fc):s=Eu,e.setTexture2D(t||s,i)}function Q0(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Au,i)}function tg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Cu,i)}function eg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tu,i)}function ng(o){switch(o){case 5126:return B0;case 35664:return z0;case 35665:return O0;case 35666:return k0;case 35674:return V0;case 35675:return H0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return q0;case 35668:case 35672:return X0;case 35669:case 35673:return Y0;case 5125:return j0;case 36294:return $0;case 36295:return Z0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(o,t){o.uniform1fv(this.addr,t)}function sg(o,t){const e=Fs(t,this.size,2);o.uniform2fv(this.addr,e)}function og(o,t){const e=Fs(t,this.size,3);o.uniform3fv(this.addr,e)}function rg(o,t){const e=Fs(t,this.size,4);o.uniform4fv(this.addr,e)}function ag(o,t){const e=Fs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function lg(o,t){const e=Fs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function cg(o,t){const e=Fs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function hg(o,t){o.uniform1iv(this.addr,t)}function ug(o,t){o.uniform2iv(this.addr,t)}function dg(o,t){o.uniform3iv(this.addr,t)}function fg(o,t){o.uniform4iv(this.addr,t)}function pg(o,t){o.uniform1uiv(this.addr,t)}function mg(o,t){o.uniform2uiv(this.addr,t)}function gg(o,t){o.uniform3uiv(this.addr,t)}function vg(o,t){o.uniform4uiv(this.addr,t)}function xg(o,t,e){const n=this.cache,i=t.length,s=Mr(e,i);Ie(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Eu,s[r])}function _g(o,t,e){const n=this.cache,i=t.length,s=Mr(e,i);Ie(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Au,s[r])}function yg(o,t,e){const n=this.cache,i=t.length,s=Mr(e,i);Ie(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Cu,s[r])}function Mg(o,t,e){const n=this.cache,i=t.length,s=Mr(e,i);Ie(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Tu,s[r])}function wg(o){switch(o){case 5126:return ig;case 35664:return sg;case 35665:return og;case 35666:return rg;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}}class Eg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function Hc(o,t){o.seq.push(t),o.map[t.id]=t}function Tg(o,t,e){const n=o.name,i=n.length;for(ia.lastIndex=0;;){const s=ia.exec(n),r=ia.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Hc(e,c===void 0?new Sg(a,o,t):new bg(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new Eg(a),Hc(e,d)),e=d}}}class ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Tg(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Gc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Ag=37297;let Cg=0;function Rg(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Wc=new zt;function Pg(o){jt._getMatrix(Wc,jt.workingColorSpace,o);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(o)){case _r:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function qc(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Rg(o.getShaderSource(t),r)}else return i}function Lg(o,t){const e=Pg(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ig(o,t){let e;switch(t){case Zh:e="Linear";break;case Kh:e="Reinhard";break;case Jh:e="Cineon";break;case xl:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new C;function Dg(){jt.getLuminanceCoefficients(Vo);const o=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Ug(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fg(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function no(o){return o!==""}function Xc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(o){return o.replace(Bg,Og)}const zg=new Map;function Og(o,t){let e=kt[t];if(e===void 0){const n=zg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(o){return o.replace(kg,Vg)}function Vg(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $c(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hg(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gg(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wg(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function qg(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case zd:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yg(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Hg(e),c=Gg(e),h=Wg(e),d=qg(e),u=Xg(e),f=Ng(e),m=Ug(s),v=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[$c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?kt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),r=al(r),r=Xc(r,e),r=Yc(r,e),a=al(a),a=Xc(a,e),a=Yc(a,e),r=jc(r),a=jc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+r,_=x+p+a,R=Gc(i,i.VERTEX_SHADER,y),b=Gc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(L){if(o.debug.checkShaderErrors){const F=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(R).trim(),U=i.getShaderInfoLog(b).trim();let B=!0,N=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,R,b);else{const X=qc(i,R,"vertex"),z=qc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+X+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||U==="")&&(N=!1);N&&(L.diagnostics={runnable:B,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(R),i.deleteShader(b),P=new ar(i,v),w=Fg(i,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Ag)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}let jg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zg(t),e.set(t,n)),n}}class Zg{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}}function Kg(o,t,e,n,i,s,r){const a=new Tl,l=new $g,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,L,F,D){const U=F.fog,B=D.geometry,N=w.isMeshStandardMaterial?F.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),z=X&&X.mapping===xr?X.image.height:null,Z=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=et!==void 0?et.length:0;let ot=0;B.morphAttributes.position!==void 0&&(ot=1),B.morphAttributes.normal!==void 0&&(ot=2),B.morphAttributes.color!==void 0&&(ot=3);let Vt,j,nt,yt;if(Z){const oe=Tn[Z];Vt=oe.vertexShader,j=oe.fragmentShader}else Vt=w.vertexShader,j=w.fragmentShader,l.update(w),nt=l.getVertexShaderID(w),yt=l.getFragmentShaderID(w);const ct=o.getRenderTarget(),Lt=o.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,xe=!!w.map,$t=!!w.matcap,Ee=!!X,H=!!w.aoMap,tn=!!w.lightMap,qt=!!w.bumpMap,Xt=!!w.normalMap,Rt=!!w.displacementMap,ue=!!w.emissiveMap,Ct=!!w.metalnessMap,I=!!w.roughnessMap,T=w.anisotropy>0,G=w.clearcoat>0,J=w.dispersion>0,tt=w.iridescence>0,K=w.sheen>0,Et=w.transmission>0,dt=T&&!!w.anisotropyMap,vt=G&&!!w.clearcoatMap,Zt=G&&!!w.clearcoatNormalMap,st=G&&!!w.clearcoatRoughnessMap,xt=tt&&!!w.iridescenceMap,Pt=tt&&!!w.iridescenceThicknessMap,It=K&&!!w.sheenColorMap,_t=K&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Ot=!!w.specularColorMap,ce=!!w.specularIntensityMap,O=Et&&!!w.transmissionMap,ht=Et&&!!w.thicknessMap,Y=!!w.gradientMap,Q=!!w.alphaMap,mt=w.alphaTest>0,ft=!!w.alphaHash,Ft=!!w.extensions;let Me=pi;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Me=o.toneMapping);const ke={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Vt,fragmentShader:j,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ls,alphaToCoverage:!!w.alphaToCoverage,map:xe,matcap:$t,envMap:Ee,envMapMode:Ee&&X.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:tn,bumpMap:qt,normalMap:Xt,displacementMap:u&&Rt,emissiveMap:ue,normalMapObjectSpace:Xt&&w.normalMapType===Wd,normalMapTangentSpace:Xt&&w.normalMapType===du,metalnessMap:Ct,roughnessMap:I,anisotropy:T,anisotropyMap:dt,clearcoat:G,clearcoatMap:vt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:st,dispersion:J,iridescence:tt,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:Yt,specularColorMap:Ot,specularIntensityMap:ce,transmission:Et,transmissionMap:O,thicknessMap:ht,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Ni&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:w.combine,mapUv:xe&&v(w.map.channel),aoMapUv:H&&v(w.aoMap.channel),lightMapUv:tn&&v(w.lightMap.channel),bumpMapUv:qt&&v(w.bumpMap.channel),normalMapUv:Xt&&v(w.normalMap.channel),displacementMapUv:Rt&&v(w.displacementMap.channel),emissiveMapUv:ue&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:I&&v(w.roughnessMap.channel),anisotropyMapUv:dt&&v(w.anisotropyMap.channel),clearcoatMapUv:vt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:Yt&&v(w.specularMap.channel),specularColorMapUv:Ot&&v(w.specularColorMap.channel),specularIntensityMapUv:ce&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:ht&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xt||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(xe||Q),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:Me,decodeVideoTexture:xe&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Te,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(M,w),y(M,w),M.push(o.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=m[w.type];let L;if(M){const F=Tn[M];L=mi.clone(F.uniforms)}else L=w.uniforms;return L}function R(w,M){let L;for(let F=0,D=h.length;F<D;F++){const U=h[F];if(U.cacheKey===M){L=U,++L.usedTimes;break}}return L===void 0&&(L=new Yg(o,M,w,s),h.push(L)),L}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:P}}function Jg(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Qg(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Zc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Kc(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,m,v,g){let p=o[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},o[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,u,f,m,v,g){const p=r(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,m,v,g){const p=r(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Qg),n.length>1&&n.sort(u||Zc),i.length>1&&i.sort(u||Zc)}function h(){for(let d=t,u=o.length;d<u;d++){const f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function tv(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Kc,o.set(n,[r])):i>=s.length?(r=new Kc,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function ev(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Mt};break;case"SpotLight":e={position:new C,direction:new C,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new C,halfWidth:new C,halfHeight:new C};break}return o[t.id]=e,e}}}function nv(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let iv=0;function sv(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function ov(o){const t=new ev,e=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new Wt,r=new Wt;function a(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,y=0,_=0,R=0,b=0,E=0;c.sort(sv);for(let w=0,M=c.length;w<M;w++){const L=c[w],F=L.color,D=L.intensity,U=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*D,d+=F.g*D,u+=F.b*D;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],D);E++}else if(L.isDirectionalLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,z=e.get(L);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=N,f++}else if(L.isSpotLight){const N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(F).multiplyScalar(D),N.distance=U,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[v]=N;const X=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[v]=X.matrix,L.castShadow){const z=e.get(L);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=B,_++}v++}else if(L.isRectAreaLight){const N=t.get(L);N.color.copy(F).multiplyScalar(D),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=N,g++}else if(L.isPointLight){const N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const X=L.shadow,z=e.get(L);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=N,m++}else if(L.isHemisphereLight){const N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(D),N.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=N,p++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=f,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=E,n.version=iv++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Jc(o){const t=new ov(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function rv(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new Jc(o),t.set(i,[a])):s>=r.length?(a=new Jc(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class av extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lv extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(o,t,e){let n=new Al;const i=new it,s=new it,r=new ne,a=new av({depthPacking:Gd}),l=new lv,c={},h=e.maxTextureSize,d={[Qn]:ze,[ze]:Qn,[Te]:Te},u=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(b,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=o.getRenderTarget(),M=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),F=o.state;F.setBlending(Zn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=p!==Yn&&this.type===Yn,U=p===Yn&&this.type!==Yn;for(let B=0,N=b.length;B<N;B++){const X=b[B],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Z=z.getFrameExtents();if(i.multiply(Z),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||D===!0||U===!0){const at=this.type!==Yn?{minFilter:Je,magFilter:Je}:{};z.map!==null&&z.map.dispose(),z.map=new yn(i.x,i.y,at),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}o.setRenderTarget(z.map),o.clear();const et=z.getViewportCount();for(let at=0;at<et;at++){const ot=z.getViewport(at);r.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),F.viewport(r),z.updateMatrices(X,at),n=z.getFrustum(),_(E,P,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&x(z,P),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,o.setRenderTarget(w,M,L)};function x(b,E){const P=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yn(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,o.setRenderTarget(b.mapPass),o.clear(),o.renderBufferDirect(E,null,P,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,o.setRenderTarget(b.map),o.clear(),o.renderBufferDirect(E,null,P,f,v,null)}function y(b,E,P,w){let M=null;const L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=M.uuid,D=E.uuid;let U=c[F];U===void 0&&(U={},c[F]=U);let B=U[D];B===void 0&&(B=M.clone(),U[D]=B,E.addEventListener("dispose",R)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,w===Yn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=o.properties.get(M);F.light=P}return M}function _(b,E,P,w,M){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Yn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const D=t.update(b),U=b.material;if(Array.isArray(U)){const B=D.groups;for(let N=0,X=B.length;N<X;N++){const z=B[N],Z=U[z.materialIndex];if(Z&&Z.visible){const et=y(b,Z,w,M);b.onBeforeShadow(o,b,E,P,D,et,z),o.renderBufferDirect(P,null,D,et,b,z),b.onAfterShadow(o,b,E,P,D,et,z)}}}else if(U.visible){const B=y(b,U,w,M);b.onBeforeShadow(o,b,E,P,D,B,null),o.renderBufferDirect(P,null,D,B,b,null),b.onAfterShadow(o,b,E,P,D,B,null)}}const F=b.children;for(let D=0,U=F.length;D<U;D++)_(F[D],E,P,w,M)}function R(b){b.target.removeEventListener("dispose",R);for(const P in c){const w=c[P],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const dv={[Sa]:ba,[Ea]:Ca,[Ta]:Ra,[ws]:Aa,[ba]:Sa,[Ca]:Ea,[Ra]:Ta,[Aa]:ws};function fv(o,t){function e(){let O=!1;const ht=new ne;let Y=null;const Q=new ne(0,0,0,0);return{setMask:function(mt){Y!==mt&&!O&&(o.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){O=mt},setClear:function(mt,ft,Ft,Me,ke){ke===!0&&(mt*=Me,ft*=Me,Ft*=Me),ht.set(mt,ft,Ft,Me),Q.equals(ht)===!1&&(o.clearColor(mt,ft,Ft,Me),Q.copy(ht))},reset:function(){O=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,Y=null,Q=null,mt=null;return{setReversed:function(ft){if(ht!==ft){const Ft=t.get("EXT_clip_control");ht?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const Me=mt;mt=null,this.setClear(Me)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ct(o.DEPTH_TEST):Lt(o.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!O&&(o.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=dv[ft]),Q!==ft){switch(ft){case Sa:o.depthFunc(o.NEVER);break;case ba:o.depthFunc(o.ALWAYS);break;case Ea:o.depthFunc(o.LESS);break;case ws:o.depthFunc(o.LEQUAL);break;case Ta:o.depthFunc(o.EQUAL);break;case Aa:o.depthFunc(o.GEQUAL);break;case Ca:o.depthFunc(o.GREATER);break;case Ra:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Q=ft}},setLocked:function(ft){O=ft},setClear:function(ft){mt!==ft&&(ht&&(ft=1-ft),o.clearDepth(ft),mt=ft)},reset:function(){O=!1,Y=null,Q=null,mt=null,ht=!1}}}function i(){let O=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Ft=null,Me=null,ke=null;return{setTest:function(oe){O||(oe?ct(o.STENCIL_TEST):Lt(o.STENCIL_TEST))},setMask:function(oe){ht!==oe&&!O&&(o.stencilMask(oe),ht=oe)},setFunc:function(oe,dn,Dn){(Y!==oe||Q!==dn||mt!==Dn)&&(o.stencilFunc(oe,dn,Dn),Y=oe,Q=dn,mt=Dn)},setOp:function(oe,dn,Dn){(ft!==oe||Ft!==dn||Me!==Dn)&&(o.stencilOp(oe,dn,Dn),ft=oe,Ft=dn,Me=Dn)},setLocked:function(oe){O=oe},setClear:function(oe){ke!==oe&&(o.clearStencil(oe),ke=oe)},reset:function(){O=!1,ht=null,Y=null,Q=null,mt=null,ft=null,Ft=null,Me=null,ke=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,R=null,b=null,E=new Mt(0,0,0),P=0,w=!1,M=null,L=null,F=null,D=null,U=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,X=0;const z=o.getParameter(o.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=X>=2);let Z=null,et={};const at=o.getParameter(o.SCISSOR_BOX),ot=o.getParameter(o.VIEWPORT),Vt=new ne().fromArray(at),j=new ne().fromArray(ot);function nt(O,ht,Y,Q){const mt=new Uint8Array(4),ft=o.createTexture();o.bindTexture(O,ft),o.texParameteri(O,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(O,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ft=0;Ft<Y;Ft++)O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY?o.texImage3D(ht,0,o.RGBA,1,1,Q,0,o.RGBA,o.UNSIGNED_BYTE,mt):o.texImage2D(ht+Ft,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,mt);return ft}const yt={};yt[o.TEXTURE_2D]=nt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=nt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=nt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=nt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(o.DEPTH_TEST),r.setFunc(ws),qt(!1),Xt(ic),ct(o.CULL_FACE),H(Zn);function ct(O){h[O]!==!0&&(o.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(o.disable(O),h[O]=!1)}function Ut(O,ht){return d[O]!==ht?(o.bindFramebuffer(O,ht),d[O]=ht,O===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=ht),O===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=ht),!0):!1}function Gt(O,ht){let Y=f,Q=!1;if(O){Y=u.get(ht),Y===void 0&&(Y=[],u.set(ht,Y));const mt=O.textures;if(Y.length!==mt.length||Y[0]!==o.COLOR_ATTACHMENT0){for(let ft=0,Ft=mt.length;ft<Ft;ft++)Y[ft]=o.COLOR_ATTACHMENT0+ft;Y.length=mt.length,Q=!0}}else Y[0]!==o.BACK&&(Y[0]=o.BACK,Q=!0);Q&&o.drawBuffers(Y)}function xe(O){return m!==O?(o.useProgram(O),m=O,!0):!1}const $t={[Ci]:o.FUNC_ADD,[yd]:o.FUNC_SUBTRACT,[Md]:o.FUNC_REVERSE_SUBTRACT};$t[wd]=o.MIN,$t[Sd]=o.MAX;const Ee={[bd]:o.ZERO,[Ed]:o.ONE,[Td]:o.SRC_COLOR,[Ma]:o.SRC_ALPHA,[Id]:o.SRC_ALPHA_SATURATE,[Pd]:o.DST_COLOR,[Cd]:o.DST_ALPHA,[Ad]:o.ONE_MINUS_SRC_COLOR,[wa]:o.ONE_MINUS_SRC_ALPHA,[Ld]:o.ONE_MINUS_DST_COLOR,[Rd]:o.ONE_MINUS_DST_ALPHA,[Dd]:o.CONSTANT_COLOR,[Nd]:o.ONE_MINUS_CONSTANT_COLOR,[Ud]:o.CONSTANT_ALPHA,[Fd]:o.ONE_MINUS_CONSTANT_ALPHA};function H(O,ht,Y,Q,mt,ft,Ft,Me,ke,oe){if(O===Zn){v===!0&&(Lt(o.BLEND),v=!1);return}if(v===!1&&(ct(o.BLEND),v=!0),O!==_d){if(O!==g||oe!==w){if((p!==Ci||_!==Ci)&&(o.blendEquation(o.FUNC_ADD),p=Ci,_=Ci),oe)switch(O){case Ni:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rn:o.blendFunc(o.ONE,o.ONE);break;case sc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case oc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ni:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rn:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case sc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case oc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,R=null,b=null,E.set(0,0,0),P=0,g=O,w=oe}return}mt=mt||ht,ft=ft||Y,Ft=Ft||Q,(ht!==p||mt!==_)&&(o.blendEquationSeparate($t[ht],$t[mt]),p=ht,_=mt),(Y!==x||Q!==y||ft!==R||Ft!==b)&&(o.blendFuncSeparate(Ee[Y],Ee[Q],Ee[ft],Ee[Ft]),x=Y,y=Q,R=ft,b=Ft),(Me.equals(E)===!1||ke!==P)&&(o.blendColor(Me.r,Me.g,Me.b,ke),E.copy(Me),P=ke),g=O,w=!1}function tn(O,ht){O.side===Te?Lt(o.CULL_FACE):ct(o.CULL_FACE);let Y=O.side===ze;ht&&(Y=!Y),qt(Y),O.blending===Ni&&O.transparent===!1?H(Zn):H(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Lt(o.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){M!==O&&(O?o.frontFace(o.CW):o.frontFace(o.CCW),M=O)}function Xt(O){O!==vd?(ct(o.CULL_FACE),O!==L&&(O===ic?o.cullFace(o.BACK):O===xd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Lt(o.CULL_FACE),L=O}function Rt(O){O!==F&&(N&&o.lineWidth(O),F=O)}function ue(O,ht,Y){O?(ct(o.POLYGON_OFFSET_FILL),(D!==ht||U!==Y)&&(o.polygonOffset(ht,Y),D=ht,U=Y)):Lt(o.POLYGON_OFFSET_FILL)}function Ct(O){O?ct(o.SCISSOR_TEST):Lt(o.SCISSOR_TEST)}function I(O){O===void 0&&(O=o.TEXTURE0+B-1),Z!==O&&(o.activeTexture(O),Z=O)}function T(O,ht,Y){Y===void 0&&(Z===null?Y=o.TEXTURE0+B-1:Y=Z);let Q=et[Y];Q===void 0&&(Q={type:void 0,texture:void 0},et[Y]=Q),(Q.type!==O||Q.texture!==ht)&&(Z!==Y&&(o.activeTexture(Y),Z=Y),o.bindTexture(O,ht||yt[O]),Q.type=O,Q.texture=ht)}function G(){const O=et[Z];O!==void 0&&O.type!==void 0&&(o.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{o.compressedTexImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{o.texSubImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{o.texSubImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{o.texStorage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{o.texStorage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{o.texImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{o.texImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(O){Vt.equals(O)===!1&&(o.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function _t(O){j.equals(O)===!1&&(o.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function Yt(O,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let Q=Y.get(O);Q===void 0&&(Q=o.getUniformBlockIndex(ht,O.name),Y.set(O,Q))}function Ot(O,ht){const Q=c.get(ht).get(O);l.get(ht)!==Q&&(o.uniformBlockBinding(ht,Q,O.__bindingPointIndex),l.set(ht,Q))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},Z=null,et={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,R=null,b=null,E=new Mt(0,0,0),P=0,w=!1,M=null,L=null,F=null,D=null,U=null,Vt.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ct,disable:Lt,bindFramebuffer:Ut,drawBuffers:Gt,useProgram:xe,setBlending:H,setMaterial:tn,setFlipSided:qt,setCullFace:Xt,setLineWidth:Rt,setPolygonOffset:ue,setScissorTest:Ct,activeTexture:I,bindTexture:T,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:xt,texImage3D:Pt,updateUBOMapping:Yt,uniformBlockBinding:Ot,texStorage2D:Zt,texStorage3D:st,texSubImage2D:K,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:vt,scissor:It,viewport:_t,reset:ce}}function Qc(o,t,e,n){const i=pv(n);switch(e){case ou:return o*t;case au:return o*t;case lu:return o*t*2;case cu:return o*t/i.components*i.byteLength;case wl:return o*t/i.components*i.byteLength;case hu:return o*t*2/i.components*i.byteLength;case Sl:return o*t*2/i.components*i.byteLength;case ru:return o*t*3/i.components*i.byteLength;case ln:return o*t*4/i.components*i.byteLength;case bl:return o*t*4/i.components*i.byteLength;case nr:case ir:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case sr:case or:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Na:case Fa:return Math.max(o,16)*Math.max(t,8)/4;case Da:case Ua:return Math.max(o,8)*Math.max(t,8)/2;case Ba:case za:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case rr:case tl:case el:return Math.ceil(o/4)*Math.ceil(t/4)*16;case uu:case nl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pv(o){switch(o){case ei:case nu:return{byteLength:1,components:1};case lo:case iu:case Kn:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Bi:case _l:case Cn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function mv(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):ho("canvas")}function v(I,T,G){let J=1;const tt=Ct(I);if((tt.width>G||tt.height>G)&&(J=G/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const K=Math.floor(J*tt.width),Et=Math.floor(J*tt.height);d===void 0&&(d=m(K,Et));const dt=T?m(K,Et):d;return dt.width=K,dt.height=Et,dt.getContext("2d").drawImage(I,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Et+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){o.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(I,T,G,J,tt=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=T;if(T===o.RED&&(G===o.FLOAT&&(K=o.R32F),G===o.HALF_FLOAT&&(K=o.R16F),G===o.UNSIGNED_BYTE&&(K=o.R8)),T===o.RED_INTEGER&&(G===o.UNSIGNED_BYTE&&(K=o.R8UI),G===o.UNSIGNED_SHORT&&(K=o.R16UI),G===o.UNSIGNED_INT&&(K=o.R32UI),G===o.BYTE&&(K=o.R8I),G===o.SHORT&&(K=o.R16I),G===o.INT&&(K=o.R32I)),T===o.RG&&(G===o.FLOAT&&(K=o.RG32F),G===o.HALF_FLOAT&&(K=o.RG16F),G===o.UNSIGNED_BYTE&&(K=o.RG8)),T===o.RG_INTEGER&&(G===o.UNSIGNED_BYTE&&(K=o.RG8UI),G===o.UNSIGNED_SHORT&&(K=o.RG16UI),G===o.UNSIGNED_INT&&(K=o.RG32UI),G===o.BYTE&&(K=o.RG8I),G===o.SHORT&&(K=o.RG16I),G===o.INT&&(K=o.RG32I)),T===o.RGB_INTEGER&&(G===o.UNSIGNED_BYTE&&(K=o.RGB8UI),G===o.UNSIGNED_SHORT&&(K=o.RGB16UI),G===o.UNSIGNED_INT&&(K=o.RGB32UI),G===o.BYTE&&(K=o.RGB8I),G===o.SHORT&&(K=o.RGB16I),G===o.INT&&(K=o.RGB32I)),T===o.RGBA_INTEGER&&(G===o.UNSIGNED_BYTE&&(K=o.RGBA8UI),G===o.UNSIGNED_SHORT&&(K=o.RGBA16UI),G===o.UNSIGNED_INT&&(K=o.RGBA32UI),G===o.BYTE&&(K=o.RGBA8I),G===o.SHORT&&(K=o.RGBA16I),G===o.INT&&(K=o.RGBA32I)),T===o.RGB&&G===o.UNSIGNED_INT_5_9_9_9_REV&&(K=o.RGB9_E5),T===o.RGBA){const Et=tt?_r:jt.getTransfer(J);G===o.FLOAT&&(K=o.RGBA32F),G===o.HALF_FLOAT&&(K=o.RGBA16F),G===o.UNSIGNED_BYTE&&(K=Et===re?o.SRGB8_ALPHA8:o.RGBA8),G===o.UNSIGNED_SHORT_4_4_4_4&&(K=o.RGBA4),G===o.UNSIGNED_SHORT_5_5_5_1&&(K=o.RGB5_A1)}return(K===o.R16F||K===o.R32F||K===o.RG16F||K===o.RG32F||K===o.RGBA16F||K===o.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(I,T){let G;return I?T===null||T===Bi||T===Es?G=o.DEPTH24_STENCIL8:T===Cn?G=o.DEPTH32F_STENCIL8:T===lo&&(G=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===Es?G=o.DEPTH_COMPONENT24:T===Cn?G=o.DEPTH_COMPONENT32F:T===lo&&(G=o.DEPTH_COMPONENT16),G}function R(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Je&&I.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){const T=I.target;T.removeEventListener("dispose",b),P(T),T.isVideoTexture&&h.delete(T)}function E(I){const T=I.target;T.removeEventListener("dispose",E),M(T)}function P(I){const T=n.get(I);if(T.__webglInit===void 0)return;const G=I.source,J=u.get(G);if(J){const tt=J[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(I),Object.keys(J).length===0&&u.delete(G)}n.remove(I)}function w(I){const T=n.get(I);o.deleteTexture(T.__webglTexture);const G=I.source,J=u.get(G);delete J[T.__cacheKey],r.memory.textures--}function M(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let tt=0;tt<T.__webglFramebuffer[J].length;tt++)o.deleteFramebuffer(T.__webglFramebuffer[J][tt]);else o.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)o.deleteFramebuffer(T.__webglFramebuffer[J]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=I.textures;for(let J=0,tt=G.length;J<tt;J++){const K=n.get(G[J]);K.__webglTexture&&(o.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(G[J])}n.remove(I)}let L=0;function F(){L=0}function D(){const I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function U(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function B(I,T){const G=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){const J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,I,T);return}}e.bindTexture(o.TEXTURE_2D,G.__webglTexture,o.TEXTURE0+T)}function N(I,T){const G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,T);return}e.bindTexture(o.TEXTURE_2D_ARRAY,G.__webglTexture,o.TEXTURE0+T)}function X(I,T){const G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,T);return}e.bindTexture(o.TEXTURE_3D,G.__webglTexture,o.TEXTURE0+T)}function z(I,T){const G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,T);return}e.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+T)}const Z={[ti]:o.REPEAT,[Li]:o.CLAMP_TO_EDGE,[Ia]:o.MIRRORED_REPEAT},et={[Je]:o.NEAREST,[Vd]:o.NEAREST_MIPMAP_NEAREST,[Mo]:o.NEAREST_MIPMAP_LINEAR,[An]:o.LINEAR,[Lr]:o.LINEAR_MIPMAP_NEAREST,[Ii]:o.LINEAR_MIPMAP_LINEAR},at={[qd]:o.NEVER,[Kd]:o.ALWAYS,[Xd]:o.LESS,[fu]:o.LEQUAL,[Yd]:o.EQUAL,[Zd]:o.GEQUAL,[jd]:o.GREATER,[$d]:o.NOTEQUAL};function ot(I,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===Lr||T.magFilter===Mo||T.magFilter===Ii||T.minFilter===An||T.minFilter===Lr||T.minFilter===Mo||T.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,Z[T.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,Z[T.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,Z[T.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,et[T.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==Mo&&T.minFilter!==Ii||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Vt(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));const J=T.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=U(T);if(K!==I.__cacheKey){tt[K]===void 0&&(tt[K]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,G=!0),tt[K].usedTimes++;const Et=tt[I.__cacheKey];Et!==void 0&&(tt[I.__cacheKey].usedTimes--,Et.usedTimes===0&&w(T)),I.__cacheKey=K,I.__webglTexture=tt[K].texture}return G}function j(I,T,G){let J=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=o.TEXTURE_3D);const tt=Vt(I,T),K=T.source;e.bindTexture(J,I.__webglTexture,o.TEXTURE0+G);const Et=n.get(K);if(K.version!==Et.__version||tt===!0){e.activeTexture(o.TEXTURE0+G);const dt=jt.getPrimaries(jt.workingColorSpace),vt=T.colorSpace===fi?null:jt.getPrimaries(T.colorSpace),Zt=T.colorSpace===fi||dt===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let st=v(T.image,!1,i.maxTextureSize);st=ue(T,st);const xt=s.convert(T.format,T.colorSpace),Pt=s.convert(T.type);let It=y(T.internalFormat,xt,Pt,T.colorSpace,T.isVideoTexture);ot(J,T);let _t;const Yt=T.mipmaps,Ot=T.isVideoTexture!==!0,ce=Et.__version===void 0||tt===!0,O=K.dataReady,ht=R(T,st);if(T.isDepthTexture)It=_(T.format===Ts,T.type),ce&&(Ot?e.texStorage2D(o.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(o.TEXTURE_2D,0,It,st.width,st.height,0,xt,Pt,null));else if(T.isDataTexture)if(Yt.length>0){Ot&&ce&&e.texStorage2D(o.TEXTURE_2D,ht,It,Yt[0].width,Yt[0].height);for(let Y=0,Q=Yt.length;Y<Q;Y++)_t=Yt[Y],Ot?O&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Pt,_t.data):e.texImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,xt,Pt,_t.data);T.generateMipmaps=!1}else Ot?(ce&&e.texStorage2D(o.TEXTURE_2D,ht,It,st.width,st.height),O&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,st.width,st.height,xt,Pt,st.data)):e.texImage2D(o.TEXTURE_2D,0,It,st.width,st.height,0,xt,Pt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ot&&ce&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ht,It,Yt[0].width,Yt[0].height,st.depth);for(let Y=0,Q=Yt.length;Y<Q;Y++)if(_t=Yt[Y],T.format!==ln)if(xt!==null)if(Ot){if(O)if(T.layerUpdates.size>0){const mt=Qc(_t.width,_t.height,T.format,T.type);for(const ft of T.layerUpdates){const Ft=_t.data.subarray(ft*mt/_t.data.BYTES_PER_ELEMENT,(ft+1)*mt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,ft,_t.width,_t.height,1,xt,Ft)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,st.depth,xt,_t.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Y,It,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?O&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,st.depth,xt,Pt,_t.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Y,It,_t.width,_t.height,st.depth,0,xt,Pt,_t.data)}else{Ot&&ce&&e.texStorage2D(o.TEXTURE_2D,ht,It,Yt[0].width,Yt[0].height);for(let Y=0,Q=Yt.length;Y<Q;Y++)_t=Yt[Y],T.format!==ln?xt!==null?Ot?O&&e.compressedTexSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?O&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Pt,_t.data):e.texImage2D(o.TEXTURE_2D,Y,It,_t.width,_t.height,0,xt,Pt,_t.data)}else if(T.isDataArrayTexture)if(Ot){if(ce&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ht,It,st.width,st.height,st.depth),O)if(T.layerUpdates.size>0){const Y=Qc(st.width,st.height,T.format,T.type);for(const Q of T.layerUpdates){const mt=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,xt,Pt,mt)}T.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Pt,st.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,xt,Pt,st.data);else if(T.isData3DTexture)Ot?(ce&&e.texStorage3D(o.TEXTURE_3D,ht,It,st.width,st.height,st.depth),O&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Pt,st.data)):e.texImage3D(o.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,xt,Pt,st.data);else if(T.isFramebufferTexture){if(ce)if(Ot)e.texStorage2D(o.TEXTURE_2D,ht,It,st.width,st.height);else{let Y=st.width,Q=st.height;for(let mt=0;mt<ht;mt++)e.texImage2D(o.TEXTURE_2D,mt,It,Y,Q,0,xt,Pt,null),Y>>=1,Q>>=1}}else if(Yt.length>0){if(Ot&&ce){const Y=Ct(Yt[0]);e.texStorage2D(o.TEXTURE_2D,ht,It,Y.width,Y.height)}for(let Y=0,Q=Yt.length;Y<Q;Y++)_t=Yt[Y],Ot?O&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,xt,Pt,_t):e.texImage2D(o.TEXTURE_2D,Y,It,xt,Pt,_t);T.generateMipmaps=!1}else if(Ot){if(ce){const Y=Ct(st);e.texStorage2D(o.TEXTURE_2D,ht,It,Y.width,Y.height)}O&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,xt,Pt,st)}else e.texImage2D(o.TEXTURE_2D,0,It,xt,Pt,st);g(T)&&p(J),Et.__version=K.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function nt(I,T,G){if(T.image.length!==6)return;const J=Vt(I,T),tt=T.source;e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+G);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(o.TEXTURE0+G);const Et=jt.getPrimaries(jt.workingColorSpace),dt=T.colorSpace===fi?null:jt.getPrimaries(T.colorSpace),vt=T.colorSpace===fi||Et===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Zt=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Zt&&!st?xt[Q]=v(T.image[Q],!0,i.maxCubemapSize):xt[Q]=st?T.image[Q].image:T.image[Q],xt[Q]=ue(T,xt[Q]);const Pt=xt[0],It=s.convert(T.format,T.colorSpace),_t=s.convert(T.type),Yt=y(T.internalFormat,It,_t,T.colorSpace),Ot=T.isVideoTexture!==!0,ce=K.__version===void 0||J===!0,O=tt.dataReady;let ht=R(T,Pt);ot(o.TEXTURE_CUBE_MAP,T);let Y;if(Zt){Ot&&ce&&e.texStorage2D(o.TEXTURE_CUBE_MAP,ht,Yt,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){Y=xt[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];T.format!==ln?It!==null?Ot?O&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,It,ft.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,It,_t,ft.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Yt,ft.width,ft.height,0,It,_t,ft.data)}}}else{if(Y=T.mipmaps,Ot&&ce){Y.length>0&&ht++;const Q=Ct(xt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,ht,Yt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){Ot?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,It,_t,xt[Q].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,xt[Q].width,xt[Q].height,0,It,_t,xt[Q].data);for(let mt=0;mt<Y.length;mt++){const Ft=Y[mt].image[Q].image;Ot?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Ft.width,Ft.height,It,_t,Ft.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Yt,Ft.width,Ft.height,0,It,_t,Ft.data)}}else{Ot?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,_t,xt[Q]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,It,_t,xt[Q]);for(let mt=0;mt<Y.length;mt++){const ft=Y[mt];Ot?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,It,_t,ft.image[Q]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Yt,It,_t,ft.image[Q])}}}g(T)&&p(o.TEXTURE_CUBE_MAP),K.__version=tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function yt(I,T,G,J,tt,K){const Et=s.convert(G.format,G.colorSpace),dt=s.convert(G.type),vt=y(G.internalFormat,Et,dt,G.colorSpace),Zt=n.get(T),st=n.get(G);if(st.__renderTarget=T,!Zt.__hasExternalTextures){const xt=Math.max(1,T.width>>K),Pt=Math.max(1,T.height>>K);tt===o.TEXTURE_3D||tt===o.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,vt,xt,Pt,T.depth,0,Et,dt,null):e.texImage2D(tt,K,vt,xt,Pt,0,Et,dt,null)}e.bindFramebuffer(o.FRAMEBUFFER,I),Xt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,J,tt,st.__webglTexture,0,qt(T)):(tt===o.TEXTURE_2D||tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,J,tt,st.__webglTexture,K),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(I,T,G){if(o.bindRenderbuffer(o.RENDERBUFFER,I),T.depthBuffer){const J=T.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=_(T.stencilBuffer,tt),Et=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=qt(T);Xt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,dt,K,T.width,T.height):G?o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,K,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,K,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,I)}else{const J=T.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Et=s.convert(K.format,K.colorSpace),dt=s.convert(K.type),vt=y(K.internalFormat,Et,dt,K.colorSpace),Zt=qt(T);G&&Xt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,vt,T.width,T.height):Xt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt,vt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,vt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const tt=J.__webglTexture,K=qt(T);if(T.depthTexture.format===gs)Xt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0,K):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0);else if(T.depthTexture.format===Ts)Xt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0,K):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(I){const T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const J=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=J}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=o.createRenderbuffer(),ct(T.__webglDepthbuffer[J],I,!1);else{const tt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];o.bindRenderbuffer(o.RENDERBUFFER,K),o.framebufferRenderbuffer(o.FRAMEBUFFER,tt,o.RENDERBUFFER,K)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ct(T.__webglDepthbuffer,I,!1);else{const J=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,tt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(I,T,G){const J=n.get(I);T!==void 0&&yt(J.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),G!==void 0&&Ut(I)}function xe(I){const T=I.texture,G=n.get(I),J=n.get(T);I.addEventListener("dispose",E);const tt=I.textures,K=I.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=o.createTexture()),J.__version=T.version,r.memory.textures++),K){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let vt=0;vt<T.mipmaps.length;vt++)G.__webglFramebuffer[dt][vt]=o.createFramebuffer()}else G.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)G.__webglFramebuffer[dt]=o.createFramebuffer()}else G.__webglFramebuffer=o.createFramebuffer();if(Et)for(let dt=0,vt=tt.length;dt<vt;dt++){const Zt=n.get(tt[dt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&Xt(I)===!1){G.__webglMultisampledFramebuffer=o.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const vt=tt[dt];G.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const Zt=s.convert(vt.format,vt.colorSpace),st=s.convert(vt.type),xt=y(vt.internalFormat,Zt,st,vt.colorSpace,I.isXRRenderTarget===!0),Pt=qt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,xt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(K){e.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture),ot(o.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)yt(G.__webglFramebuffer[dt][vt],I,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,vt);else yt(G.__webglFramebuffer[dt],I,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(T)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,vt=tt.length;dt<vt;dt++){const Zt=tt[dt],st=n.get(Zt);e.bindTexture(o.TEXTURE_2D,st.__webglTexture),ot(o.TEXTURE_2D,Zt),yt(G.__webglFramebuffer,I,Zt,o.COLOR_ATTACHMENT0+dt,o.TEXTURE_2D,0),g(Zt)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let dt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),ot(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)yt(G.__webglFramebuffer[vt],I,T,o.COLOR_ATTACHMENT0,dt,vt);else yt(G.__webglFramebuffer,I,T,o.COLOR_ATTACHMENT0,dt,0);g(T)&&p(dt),e.unbindTexture()}I.depthBuffer&&Ut(I)}function $t(I){const T=I.textures;for(let G=0,J=T.length;G<J;G++){const tt=T[G];if(g(tt)){const K=x(I),Et=n.get(tt).__webglTexture;e.bindTexture(K,Et),p(K),e.unbindTexture()}}}const Ee=[],H=[];function tn(I){if(I.samples>0){if(Xt(I)===!1){const T=I.textures,G=I.width,J=I.height;let tt=o.COLOR_BUFFER_BIT;const K=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=n.get(I),dt=T.length>1;if(dt)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(o.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Et.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);const Zt=n.get(T[vt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Zt,0)}o.blitFramebuffer(0,0,G,J,0,0,G,J,tt,o.NEAREST),l===!0&&(Ee.length=0,H.length=0,Ee.push(o.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(K),H.push(K),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,H)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(o.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);const Zt=n.get(T[vt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Et.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.TEXTURE_2D,Zt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function qt(I){return Math.min(i.maxSamples,I.samples)}function Xt(I){const T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(I){const T=r.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ue(I,T){const G=I.colorSpace,J=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ls&&G!==fi&&(jt.getTransfer(G)===re?(J!==ln||tt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Gt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Xt}function gv(o,t){function e(n,i=fi){let s;const r=jt.getTransfer(i);if(n===ei)return o.UNSIGNED_BYTE;if(n===yl)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return o.UNSIGNED_SHORT_5_5_5_1;if(n===su)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return o.BYTE;if(n===iu)return o.SHORT;if(n===lo)return o.UNSIGNED_SHORT;if(n===_l)return o.INT;if(n===Bi)return o.UNSIGNED_INT;if(n===Cn)return o.FLOAT;if(n===Kn)return o.HALF_FLOAT;if(n===ou)return o.ALPHA;if(n===ru)return o.RGB;if(n===ln)return o.RGBA;if(n===au)return o.LUMINANCE;if(n===lu)return o.LUMINANCE_ALPHA;if(n===gs)return o.DEPTH_COMPONENT;if(n===Ts)return o.DEPTH_STENCIL;if(n===cu)return o.RED;if(n===wl)return o.RED_INTEGER;if(n===hu)return o.RG;if(n===Sl)return o.RG_INTEGER;if(n===bl)return o.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===or)if(r===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===nr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===nr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Na||n===Ua||n===Fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===Oa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===za)return r===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oa)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===qa||n===Xa||n===Ya||n===ja||n===$a||n===Za||n===Ka||n===Ja||n===Qa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ka)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===tl||n===el)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===rr)return r===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===nl||n===il||n===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===rr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}class vv extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xv={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Oe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ye({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends Is{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const v=new Mv,g=e.getContextAttributes();let p=null,x=null;const y=[],_=[],R=new it;let b=null;const E=new Ke;E.viewport=new ne;const P=new Ke;P.viewport=new ne;const w=[E,P],M=new vv;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=y[j];return nt===void 0&&(nt=new sa,y[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=y[j];return nt===void 0&&(nt=new sa,y[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=y[j];return nt===void 0&&(nt=new sa,y[j]=nt),nt.getHandSpace()};function D(j){const nt=_.indexOf(j.inputSource);if(nt===-1)return;const yt=y[nt];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",B);for(let j=0;j<y.length;j++){const nt=_[j];nt!==null&&(_[j]=null,y[j].disconnect(nt))}L=null,F=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,x=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,yt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Ts:gs,yt=g.stencil?Es:Bi);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Lt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new yn(u.textureWidth,u.textureHeight,{format:ln,type:ei,depthTexture:new bu(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(j){for(let nt=0;nt<j.removed.length;nt++){const yt=j.removed[nt],ct=_.indexOf(yt);ct>=0&&(_[ct]=null,y[ct].disconnect(yt))}for(let nt=0;nt<j.added.length;nt++){const yt=j.added[nt];let ct=_.indexOf(yt);if(ct===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=_.length){_.push(yt),ct=Ut;break}else if(_[Ut]===null){_[Ut]=yt,ct=Ut;break}if(ct===-1)break}const Lt=y[ct];Lt&&Lt.connect(yt)}}const N=new C,X=new C;function z(j,nt,yt){N.setFromMatrixPosition(nt.matrixWorld),X.setFromMatrixPosition(yt.matrixWorld);const ct=N.distanceTo(X),Lt=nt.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,Gt=Lt[14]/(Lt[10]-1),xe=Lt[14]/(Lt[10]+1),$t=(Lt[9]+1)/Lt[5],Ee=(Lt[9]-1)/Lt[5],H=(Lt[8]-1)/Lt[0],tn=(Ut[8]+1)/Ut[0],qt=Gt*H,Xt=Gt*tn,Rt=ct/(-H+tn),ue=Rt*-H;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ue),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Ct=Gt+Rt,I=xe+Rt,T=qt-ue,G=Xt+(ct-ue),J=$t*xe/I*Ct,tt=Ee*xe/I*Ct;j.projectionMatrix.makePerspective(T,G,J,tt,Ct,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let nt=j.near,yt=j.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),M.near=P.near=E.near=nt,M.far=P.far=E.far=yt,(L!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,F=M.far),E.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,M.layers.mask=E.layers.mask|P.layers.mask;const ct=j.parent,Lt=M.cameras;Z(M,ct);for(let Ut=0;Ut<Lt.length;Ut++)Z(Lt[Ut],ct);Lt.length===2?z(M,E,P):M.projectionMatrix.copy(E.projectionMatrix),et(j,M,ct)};function et(j,nt,yt){yt===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=co*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let at=null;function ot(j,nt){if(h=nt.getViewerPose(c||r),m=nt,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ut=0;Ut<yt.length;Ut++){const Gt=yt[Ut];let xe=null;if(f!==null)xe=f.getViewport(Gt);else{const Ee=d.getViewSubImage(u,Gt);xe=Ee.viewport,Ut===0&&(t.setRenderTargetTextures(x,Ee.colorTexture,u.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(x))}let $t=w[Ut];$t===void 0&&($t=new Ke,$t.layers.enable(Ut),$t.viewport=new ne,w[Ut]=$t),$t.matrix.fromArray(Gt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Gt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(xe.x,xe.y,xe.width,xe.height),Ut===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push($t)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ut=d.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,i.renderState)}}for(let yt=0;yt<y.length;yt++){const ct=_[yt],Lt=y[yt];ct!==null&&Lt!==void 0&&Lt.update(ct,nt,c||r)}at&&at(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const Vt=new Su;Vt.setAnimationLoop(ot),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const Si=new Ln,Sv=new Wt;function bv(o,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yu(o)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,Si.copy(_),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Si)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ev(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(m(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",g));const R=y.program;n.updateUBOMapping(x,R);const b=t.render.frame;s[x.id]!==b&&(u(x),s[x.id]=b)}function h(x){const y=d();x.__bindingPointIndex=y;const _=o.createBuffer(),R=x.__size,b=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,R,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,_),_}function d(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=i[x.id],_=x.uniforms,R=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let b=0,E=_.length;b<E;b++){const P=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=P.length;w<M;w++){const L=P[w];if(f(L,b,w,R)===!0){const F=L.__offset,D=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let B=0;B<D.length;B++){const N=D[B],X=v(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,o.bufferSubData(o.UNIFORM_BUFFER,F+U,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,y,_,R){const b=x.value,E=y+"_"+_;if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:R[E]=b.clone(),!0;{const P=R[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(x){const y=x.uniforms;let _=0;const R=16;for(let E=0,P=y.length;E<P;E++){const w=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,L=w.length;M<L;M++){const F=w[M],D=Array.isArray(F.value)?F.value:[F.value];for(let U=0,B=D.length;U<B;U++){const N=D[U],X=v(N),z=_%R,Z=z%X.boundary,et=z+Z;_+=Z,et!==0&&R-et<X.storage&&(_+=R-et),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=X.storage}}}const b=_%R;return b>0&&(_+=R-b),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Tv{constructor(t={}){const{canvas:e=mf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=pi,this.toneMappingExposure=1;const _=this;let R=!1,b=0,E=0,P=null,w=-1,M=null;const L=new ne,F=new ne;let D=null;const U=new Mt(0);let B=0,N=e.width,X=e.height,z=1,Z=null,et=null;const at=new ne(0,0,N,X),ot=new ne(0,0,N,X);let Vt=!1;const j=new Al;let nt=!1,yt=!1;const ct=new Wt,Lt=new Wt,Ut=new C,Gt=new ne,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Ee(){return P===null?z:1}let H=n;function tn(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),H===null){const k="webgl2";if(H=tn(k,A),H===null)throw tn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let qt,Xt,Rt,ue,Ct,I,T,G,J,tt,K,Et,dt,vt,Zt,st,xt,Pt,It,_t,Yt,Ot,ce,O;function ht(){qt=new L0(H),qt.init(),Ot=new gv(H,qt),Xt=new E0(H,qt,t,Ot),Rt=new fv(H,qt),Xt.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),ue=new N0(H),Ct=new Jg,I=new mv(H,qt,Rt,Ct,Xt,Ot,ue),T=new A0(_),G=new P0(_),J=new Vf(H),ce=new S0(H,J),tt=new I0(H,J,ue,ce),K=new F0(H,tt,J,ue),It=new U0(H,Xt,I),st=new T0(Ct),Et=new Kg(_,T,G,qt,Xt,ce,st),dt=new bv(_,Ct),vt=new tv,Zt=new rv(qt),Pt=new w0(_,T,G,Rt,K,f,l),xt=new uv(_,K,Xt),O=new Ev(H,ue,Xt,Rt),_t=new b0(H,qt,ue),Yt=new D0(H,qt,ue),ue.programs=Et.programs,_.capabilities=Xt,_.extensions=qt,_.properties=Ct,_.renderLists=vt,_.shadowMap=xt,_.state=Rt,_.info=ue}ht();const Y=new wv(_,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(N,X,!1))},this.getSize=function(A){return A.set(N,X)},this.setSize=function(A,k,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,X=k,e.width=Math.floor(A*z),e.height=Math.floor(k*z),W===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(N*z,X*z).floor()},this.setDrawingBufferSize=function(A,k,W){N=A,X=k,z=W,e.width=Math.floor(A*W),e.height=Math.floor(k*W),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(at)},this.setViewport=function(A,k,W,q){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,k,W,q),Rt.viewport(L.copy(at).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,k,W,q){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,k,W,q),Rt.scissor(F.copy(ot).multiplyScalar(z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Rt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,k=!0,W=!0){let q=0;if(A){let V=!1;if(P!==null){const rt=P.texture.format;V=rt===bl||rt===Sl||rt===wl}if(V){const rt=P.texture.type,pt=rt===ei||rt===Bi||rt===lo||rt===Es||rt===yl||rt===Ml,wt=Pt.getClearColor(),St=Pt.getClearAlpha(),Nt=wt.r,Bt=wt.g,bt=wt.b;pt?(m[0]=Nt,m[1]=Bt,m[2]=bt,m[3]=St,H.clearBufferuiv(H.COLOR,0,m)):(v[0]=Nt,v[1]=Bt,v[2]=bt,v[3]=St,H.clearBufferiv(H.COLOR,0,v))}else q|=H.COLOR_BUFFER_BIT}k&&(q|=H.DEPTH_BUFFER_BIT),W&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),vt.dispose(),Zt.dispose(),Ct.dispose(),T.dispose(),G.dispose(),K.dispose(),ce.dispose(),O.dispose(),Et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",$l),Y.removeEventListener("sessionend",Zl),vi.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=ue.autoReset,k=xt.enabled,W=xt.autoUpdate,q=xt.needsUpdate,V=xt.type;ht(),ue.autoReset=A,xt.enabled=k,xt.autoUpdate=W,xt.needsUpdate=q,xt.type=V}function ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){const k=A.target;k.removeEventListener("dispose",Ft),Me(k)}function Me(A){ke(A),Ct.remove(A)}function ke(A){const k=Ct.get(A).programs;k!==void 0&&(k.forEach(function(W){Et.releaseProgram(W)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,W,q,V,rt){k===null&&(k=xe);const pt=V.isMesh&&V.matrixWorld.determinant()<0,wt=pd(A,k,W,q,V);Rt.setMaterial(q,pt);let St=W.index,Nt=1;if(q.wireframe===!0){if(St=tt.getWireframeAttribute(W),St===void 0)return;Nt=2}const Bt=W.drawRange,bt=W.attributes.position;let Qt=Bt.start*Nt,he=(Bt.start+Bt.count)*Nt;rt!==null&&(Qt=Math.max(Qt,rt.start*Nt),he=Math.min(he,(rt.start+rt.count)*Nt)),St!==null?(Qt=Math.max(Qt,0),he=Math.min(he,St.count)):bt!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,bt.count));const de=he-Qt;if(de<0||de===1/0)return;ce.setup(V,q,wt,W,St);let Xe,ie=_t;if(St!==null&&(Xe=J.get(St),ie=Yt,ie.setIndex(Xe)),V.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Ee()),ie.setMode(H.LINES)):ie.setMode(H.TRIANGLES);else if(V.isLine){let Tt=q.linewidth;Tt===void 0&&(Tt=1),Rt.setLineWidth(Tt*Ee()),V.isLineSegments?ie.setMode(H.LINES):V.isLineLoop?ie.setMode(H.LINE_LOOP):ie.setMode(H.LINE_STRIP)}else V.isPoints?ie.setMode(H.POINTS):V.isSprite&&ie.setMode(H.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ie.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))ie.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Tt=V._multiDrawStarts,Nn=V._multiDrawCounts,se=V._multiDrawCount,fn=St?J.get(St).bytesPerElement:1,Vi=Ct.get(q).currentProgram.getUniforms();for(let je=0;je<se;je++)Vi.setValue(H,"_gl_DrawID",je),ie.render(Tt[je]/fn,Nn[je])}else if(V.isInstancedMesh)ie.renderInstances(Qt,de,V.count);else if(W.isInstancedBufferGeometry){const Tt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nn=Math.min(W.instanceCount,Tt);ie.renderInstances(Qt,de,Nn)}else ie.render(Qt,de)};function oe(A,k,W){A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=ze,A.needsUpdate=!0,yo(A,k,W),A.side=Qn,A.needsUpdate=!0,yo(A,k,W),A.side=Te):yo(A,k,W)}this.compile=function(A,k,W=null){W===null&&(W=A),p=Zt.get(W),p.init(k),y.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const rt=V.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const wt=rt[pt];oe(wt,W,V),q.add(wt)}else oe(rt,W,V),q.add(rt)}),y.pop(),p=null,q},this.compileAsync=function(A,k,W=null){const q=this.compile(A,k,W);return new Promise(V=>{function rt(){if(q.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&q.delete(pt)}),q.size===0){V(A);return}setTimeout(rt,10)}qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let dn=null;function Dn(A){dn&&dn(A)}function $l(){vi.stop()}function Zl(){vi.start()}const vi=new Su;vi.setAnimationLoop(Dn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(A){dn=A,Y.setAnimationLoop(A),A===null?vi.stop():vi.start()},Y.addEventListener("sessionstart",$l),Y.addEventListener("sessionend",Zl),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,k,P),p=Zt.get(A,y.length),p.init(k),y.push(p),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,nt=st.init(this.clippingPlanes,yt),g=vt.get(A,x.length),g.init(),x.push(g),Y.enabled===!0&&Y.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&Pr(rt,k,-1/0,_.sortObjects)}Pr(A,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,et),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&Pt.addToRenderList(g,A),this.info.render.frame++,nt===!0&&st.beginShadows();const W=p.state.shadowsArray;xt.render(W,A,k),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,V=g.transmissive;if(p.setupLights(),k.isArrayCamera){const rt=k.cameras;if(V.length>0)for(let pt=0,wt=rt.length;pt<wt;pt++){const St=rt[pt];Jl(q,V,A,St)}$t&&Pt.render(A);for(let pt=0,wt=rt.length;pt<wt;pt++){const St=rt[pt];Kl(g,A,St,St.viewport)}}else V.length>0&&Jl(q,V,A,k),$t&&Pt.render(A),Kl(g,A,k);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(_,A,k),ce.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Pr(A,k,W,q){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){q&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);const pt=K.update(A),wt=A.material;wt.visible&&g.push(A,pt,wt,W,Gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const pt=K.update(A),wt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Gt.copy(pt.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(wt)){const St=pt.groups;for(let Nt=0,Bt=St.length;Nt<Bt;Nt++){const bt=St[Nt],Qt=wt[bt.materialIndex];Qt&&Qt.visible&&g.push(A,pt,Qt,W,Gt.z,bt)}}else wt.visible&&g.push(A,pt,wt,W,Gt.z,null)}}const rt=A.children;for(let pt=0,wt=rt.length;pt<wt;pt++)Pr(rt[pt],k,W,q)}function Kl(A,k,W,q){const V=A.opaque,rt=A.transmissive,pt=A.transparent;p.setupLightsView(W),nt===!0&&st.setGlobalState(_.clippingPlanes,W),q&&Rt.viewport(L.copy(q)),V.length>0&&_o(V,k,W),rt.length>0&&_o(rt,k,W),pt.length>0&&_o(pt,k,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Jl(A,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Kn:ei,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[q.id],pt=q.viewport||L;rt.setSize(pt.z,pt.w);const wt=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(U),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Pt.render(W);const St=_.toneMapping;_.toneMapping=pi;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),nt===!0&&st.setGlobalState(_.clippingPlanes,q),_o(A,W,q),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let bt=0,Qt=k.length;bt<Qt;bt++){const he=k[bt],de=he.object,Xe=he.geometry,ie=he.material,Tt=he.group;if(ie.side===Te&&de.layers.test(q.layers)){const Nn=ie.side;ie.side=ze,ie.needsUpdate=!0,Ql(de,W,q,Xe,ie,Tt),ie.side=Nn,ie.needsUpdate=!0,Bt=!0}}Bt===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}_.setRenderTarget(wt),_.setClearColor(U,B),Nt!==void 0&&(q.viewport=Nt),_.toneMapping=St}function _o(A,k,W){const q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,rt=A.length;V<rt;V++){const pt=A[V],wt=pt.object,St=pt.geometry,Nt=q===null?pt.material:q,Bt=pt.group;wt.layers.test(W.layers)&&Ql(wt,k,W,St,Nt,Bt)}}function Ql(A,k,W,q,V,rt){A.onBeforeRender(_,k,W,q,V,rt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(_,k,W,q,A,rt),V.transparent===!0&&V.side===Te&&V.forceSinglePass===!1?(V.side=ze,V.needsUpdate=!0,_.renderBufferDirect(W,k,q,V,A,rt),V.side=Qn,V.needsUpdate=!0,_.renderBufferDirect(W,k,q,V,A,rt),V.side=Te):_.renderBufferDirect(W,k,q,V,A,rt),A.onAfterRender(_,k,W,q,V,rt)}function yo(A,k,W){k.isScene!==!0&&(k=xe);const q=Ct.get(A),V=p.state.lights,rt=p.state.shadowsArray,pt=V.state.version,wt=Et.getParameters(A,V.state,rt,k,W),St=Et.getProgramCacheKey(wt);let Nt=q.programs;q.environment=A.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",Ft),Nt=new Map,q.programs=Nt);let Bt=Nt.get(St);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===pt)return ec(A,wt),Bt}else wt.uniforms=Et.getUniforms(A),A.onBeforeCompile(wt,_),Bt=Et.acquireProgram(wt,St),Nt.set(St,Bt),q.uniforms=wt.uniforms;const bt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(bt.clippingPlanes=st.uniform),ec(A,wt),q.needsLights=gd(A),q.lightsStateVersion=pt,q.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.directionalShadowMap.value=V.state.directionalShadowMap,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotShadowMap.value=V.state.spotShadowMap,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMap.value=V.state.pointShadowMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function tc(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=ar.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ec(A,k){const W=Ct.get(A);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function pd(A,k,W,q,V){k.isScene!==!0&&(k=xe),I.resetTextureUnits();const rt=k.fog,pt=q.isMeshStandardMaterial?k.environment:null,wt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ls,St=(q.isMeshStandardMaterial?G:T).get(q.envMap||pt),Nt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),bt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color;let de=pi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=_.toneMapping);const Xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=Xe!==void 0?Xe.length:0,Tt=Ct.get(q),Nn=p.state.lights;if(nt===!0&&(yt===!0||A!==M)){const en=A===M&&q.id===w;st.setState(q,A,en)}let se=!1;q.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Nn.state.version||Tt.outputColorSpace!==wt||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==St||q.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==Bt||Tt.morphTargets!==bt||Tt.morphNormals!==Qt||Tt.morphColors!==he||Tt.toneMapping!==de||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=q.version);let fn=Tt.currentProgram;se===!0&&(fn=yo(q,k,V));let Vi=!1,je=!1,zs=!1;const fe=fn.getUniforms(),wn=Tt.uniforms;if(Rt.useProgram(fn.program)&&(Vi=!0,je=!0,zs=!0),q.id!==w&&(w=q.id,je=!0),Vi||M!==A){Rt.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),vf(ct),xf(ct),fe.setValue(H,"projectionMatrix",ct)):fe.setValue(H,"projectionMatrix",A.projectionMatrix),fe.setValue(H,"viewMatrix",A.matrixWorldInverse);const si=fe.map.cameraPosition;si!==void 0&&si.setValue(H,Ut.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&fe.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&fe.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,je=!0,zs=!0)}if(V.isSkinnedMesh){fe.setOptional(H,V,"bindMatrix"),fe.setOptional(H,V,"bindMatrixInverse");const en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),fe.setValue(H,"boneTexture",en.boneTexture,I))}V.isBatchedMesh&&(fe.setOptional(H,V,"batchingTexture"),fe.setValue(H,"batchingTexture",V._matricesTexture,I),fe.setOptional(H,V,"batchingIdTexture"),fe.setValue(H,"batchingIdTexture",V._indirectTexture,I),fe.setOptional(H,V,"batchingColorTexture"),V._colorsTexture!==null&&fe.setValue(H,"batchingColorTexture",V._colorsTexture,I));const Os=W.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&It.update(V,W,fn),(je||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,fe.setValue(H,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(wn.envMap.value=St,wn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(wn.envMapIntensity.value=k.environmentIntensity),je&&(fe.setValue(H,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&md(wn,zs),rt&&q.fog===!0&&dt.refreshFogUniforms(wn,rt),dt.refreshMaterialUniforms(wn,q,z,X,p.state.transmissionRenderTarget[A.id]),ar.upload(H,tc(Tt),wn,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ar.upload(H,tc(Tt),wn,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&fe.setValue(H,"center",V.center),fe.setValue(H,"modelViewMatrix",V.modelViewMatrix),fe.setValue(H,"normalMatrix",V.normalMatrix),fe.setValue(H,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const en=q.uniformsGroups;for(let si=0,oi=en.length;si<oi;si++){const nc=en[si];O.update(nc,fn),O.bind(nc,fn)}}return fn}function md(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function gd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,k,W){Ct.get(A.texture).__webglTexture=k,Ct.get(A.depthTexture).__webglTexture=W;const q=Ct.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const W=Ct.get(A);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,W=0){P=A,b=k,E=W;let q=!0,V=null,rt=!1,pt=!1;if(A){const St=Ct.get(A);if(St.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(H.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(St.__hasExternalTextures)I.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const bt=A.depthTexture;if(St.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(A.width!==bt.image.width||A.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);const Bt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?V=Bt[k][W]:V=Bt[k],rt=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?V=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[W]:V=Bt,L.copy(A.viewport),F.copy(A.scissor),D=A.scissorTest}else L.copy(at).multiplyScalar(z).floor(),F.copy(ot).multiplyScalar(z).floor(),D=Vt;if(Rt.bindFramebuffer(H.FRAMEBUFFER,V)&&q&&Rt.drawBuffers(A,V),Rt.viewport(L),Rt.scissor(F),Rt.setScissorTest(D),rt){const St=Ct.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,W)}else if(pt){const St=Ct.get(A.texture),Nt=k||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Nt)}w=-1},this.readRenderTargetPixels=function(A,k,W,q,V,rt,pt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pt!==void 0&&(wt=wt[pt]),wt){Rt.bindFramebuffer(H.FRAMEBUFFER,wt);try{const St=A.texture,Nt=St.format,Bt=St.type;if(!Xt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-q&&W>=0&&W<=A.height-V&&H.readPixels(k,W,q,V,Ot.convert(Nt),Ot.convert(Bt),rt)}finally{const St=P!==null?Ct.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(H.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(A,k,W,q,V,rt,pt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pt!==void 0&&(wt=wt[pt]),wt){const St=A.texture,Nt=St.format,Bt=St.type;if(!Xt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-q&&W>=0&&W<=A.height-V){Rt.bindFramebuffer(H.FRAMEBUFFER,wt);const bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,rt.byteLength,H.STREAM_READ),H.readPixels(k,W,q,V,Ot.convert(Nt),Ot.convert(Bt),0);const Qt=P!==null?Ct.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(H.FRAMEBUFFER,Qt);const he=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gf(H,he,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,rt),H.deleteBuffer(bt),H.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,W=0){A.isTexture!==!0&&(eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-W),V=Math.floor(A.image.width*q),rt=Math.floor(A.image.height*q),pt=k!==null?k.x:0,wt=k!==null?k.y:0;I.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,pt,wt,V,rt),Rt.unbindTexture()},this.copyTextureToTexture=function(A,k,W=null,q=null,V=0){A.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],k=arguments[2],V=arguments[3]||0,W=null);let rt,pt,wt,St,Nt,Bt,bt,Qt,he;const de=A.isCompressedTexture?A.mipmaps[V]:A.image;W!==null?(rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,St=W.min.x,Nt=W.min.y,Bt=W.isBox3?W.min.z:0):(rt=de.width,pt=de.height,wt=de.depth||1,St=0,Nt=0,Bt=0),q!==null?(bt=q.x,Qt=q.y,he=q.z):(bt=0,Qt=0,he=0);const Xe=Ot.convert(k.format),ie=Ot.convert(k.type);let Tt;k.isData3DTexture?(I.setTexture3D(k,0),Tt=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),Tt=H.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),Tt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const Nn=H.getParameter(H.UNPACK_ROW_LENGTH),se=H.getParameter(H.UNPACK_IMAGE_HEIGHT),fn=H.getParameter(H.UNPACK_SKIP_PIXELS),Vi=H.getParameter(H.UNPACK_SKIP_ROWS),je=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,de.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,St),H.pixelStorei(H.UNPACK_SKIP_ROWS,Nt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Bt);const zs=A.isDataArrayTexture||A.isData3DTexture,fe=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const wn=Ct.get(A),Os=Ct.get(k),en=Ct.get(wn.__renderTarget),si=Ct.get(Os.__renderTarget);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,en.__webglFramebuffer),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let oi=0;oi<wt;oi++)zs&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,V,Bt+oi),A.isDepthTexture?(fe&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ct.get(k).__webglTexture,V,he+oi),H.blitFramebuffer(St,Nt,rt,pt,bt,Qt,rt,pt,H.DEPTH_BUFFER_BIT,H.NEAREST)):fe?H.copyTexSubImage3D(Tt,V,bt,Qt,he+oi,St,Nt,rt,pt):H.copyTexSubImage2D(Tt,V,bt,Qt,he+oi,St,Nt,rt,pt);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fe?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Tt,V,bt,Qt,he,rt,pt,wt,Xe,ie,de.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Tt,V,bt,Qt,he,rt,pt,wt,Xe,de.data):H.texSubImage3D(Tt,V,bt,Qt,he,rt,pt,wt,Xe,ie,de):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,V,bt,Qt,rt,pt,Xe,ie,de.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,V,bt,Qt,de.width,de.height,Xe,de.data):H.texSubImage2D(H.TEXTURE_2D,V,bt,Qt,rt,pt,Xe,ie,de);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,se),H.pixelStorei(H.UNPACK_SKIP_PIXELS,fn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Vi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,je),V===0&&k.generateMipmaps&&H.generateMipmap(Tt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,W=null,q=null,V=0){return A.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,A=arguments[2],k=arguments[3],V=arguments[4]||0),eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,W,q,V)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,Rt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Pl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Pl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ru extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Av{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new C;class ur{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wr extends ki{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ns;const Ws=new C,is=new C,ss=new C,os=new it,qs=new it,Pu=new Wt,Ho=new C,Xs=new C,Go=new C,th=new it,oa=new it,eh=new it;class Ll extends be{constructor(t=new wr){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Av(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ur(n,3,0,!1)),ns.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Wo(Ho.set(-.5,-.5,0),ss,r,is,i,s),Wo(Xs.set(.5,-.5,0),ss,r,is,i,s),Wo(Go.set(.5,.5,0),ss,r,is,i,s),th.set(0,0),oa.set(1,0),eh.set(1,1);let a=t.ray.intersectTriangle(Ho,Xs,Go,!1,Ws);if(a===null&&(Wo(Xs.set(-.5,.5,0),ss,r,is,i,s),oa.set(0,1),a=t.ray.intersectTriangle(Ho,Go,Xs,!1,Ws),a===null))return;const l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:an.getInterpolation(Ws,Ho,Xs,Go,th,oa,eh,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Wo(o,t,e,n,i,s){os.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(qs.x=s*os.x-i*os.y,qs.y=i*os.x+s*os.y):qs.copy(os),o.copy(t),o.x+=qs.x,o.y+=qs.y,o.applyMatrix4(Pu)}const nh=new C,ih=new ne,sh=new ne,Cv=new C,oh=new Wt,qo=new C,ra=new Us,rh=new Wt,aa=new yr;class Lu extends ${constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ns),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Us),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),t.ray.intersectsSphere(ra)!==!1&&(rh.copy(i).invert(),aa.copy(t.ray).applyMatrix4(rh),!(this.boundingBox!==null&&aa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,aa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ih.fromBufferAttribute(i.attributes.skinIndex,t),sh.fromBufferAttribute(i.attributes.skinWeight,t),nh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=sh.getComponent(s);if(r!==0){const a=ih.getComponent(s);oh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Cv.copy(nh).applyMatrix4(oh),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Iu extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rv extends Oe{constructor(t=null,e=1,n=1,i,s,r,a,l,c=Je,h=Je,d,u){super(null,r,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ah=new Wt,Pv=new Wt;class Il{constructor(t=[],e=[]){this.uuid=Pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:Pv;ah.multiplyMatrices(a,e[s]),ah.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Il(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Rv(e,t,t,ln,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Iu),this.bones.push(r),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const r=e[i];t.bones.push(r.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Du extends ki{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lh=new Wt,ll=new yr,Xo=new Us,Yo=new C;class Lv extends be{constructor(t=new ge,e=new Du){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=s,t.ray.intersectsSphere(Xo)===!1)return;lh.copy(i).invert(),ll.copy(t.ray).applyMatrix4(lh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const g=c.getX(m);Yo.fromBufferAttribute(d,g),ch(Yo,g,l,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,v=f;m<v;m++)Yo.fromBufferAttribute(d,m),ch(Yo,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ch(o,t,e,n,i,s,r){const a=ll.distanceSqToPoint(o);if(a<e){const l=new C;ll.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class un extends Oe{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new it:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,i=[],s=[],r=[],a=new C,l=new Wt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Fe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Fe(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dl extends In{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Iv extends Dl{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,d){let u=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const jo=new C,la=new Nl,ca=new Nl,ha=new Nl;class Cs extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(jo.subVectors(i[0],i[1]).add(i[0]),c=jo);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(jo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),la.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),ca.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),ha.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ca.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ha.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(la.calc(l),ca.calc(l),ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hh(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Dv(o,t){const e=1-o;return e*e*t}function Nv(o,t){return 2*(1-o)*o*t}function Uv(o,t){return o*o*t}function ro(o,t,e,n){return Dv(o,t)+Nv(o,e)+Uv(o,n)}function Fv(o,t){const e=1-o;return e*e*e*t}function Bv(o,t){const e=1-o;return 3*e*e*o*t}function zv(o,t){return 3*(1-o)*o*o*t}function Ov(o,t){return o*o*o*t}function ao(o,t,e,n,i){return Fv(o,t)+Bv(o,e)+zv(o,n)+Ov(o,i)}class Nu extends In{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ao(t,i.x,s.x,r.x,a.x),ao(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kv extends In{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ao(t,i.x,s.x,r.x,a.x),ao(t,i.y,s.y,r.y,a.y),ao(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uu extends In{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vv extends In{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends In{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ro(t,i.x,s.x,r.x),ro(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ul extends In{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ro(t,i.x,s.x,r.x),ro(t,i.y,s.y,r.y),ro(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(hh(a,l.x,c.x,h.x,d.x),hh(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var cl=Object.freeze({__proto__:null,ArcCurve:Iv,CatmullRomCurve3:Cs,CubicBezierCurve:Nu,CubicBezierCurve3:kv,EllipseCurve:Dl,LineCurve:Uu,LineCurve3:Vv,QuadraticBezierCurve:Fu,QuadraticBezierCurve3:Ul,SplineCurve:Bu});class Hv extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new cl[i.type]().fromJSON(i))}return this}}class Gv extends Hv{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Uu(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Fu(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new Nu(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new Dl(t,e,n,i,s,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sr extends ge{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Fe(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,d=new C,u=new it,f=new C,m=new C,v=new C;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=e;x++){const y=n+x*h*i,_=Math.sin(y),R=Math.cos(y);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*R,r.push(d.x,d.y,d.z),u.x=x/e,u.y=b/(t.length-1),a.push(u.x,u.y);const E=l[3*b+0]*_,P=l[3*b+1],w=l[3*b+0]*R;c.push(E,P,w)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const _=y+x*t.length,R=_,b=_+t.length,E=_+t.length+1,P=_+1;s.push(R,b,P),s.push(E,P,b)}this.setIndex(s),this.setAttribute("position",new Ht(r,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.points,t.segments,t.phiStart,t.phiLength)}}class Fl extends Sr{constructor(t=1,e=1,n=4,i=8){const s=new Gv;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Fl(t.radius,t.length,t.capSegments,t.radialSegments)}}class uo extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new C,h=new it;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends ge{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function x(){const _=new C,R=new C;let b=0;const E=(e-t)/n;for(let P=0;P<=s;P++){const w=[],M=P/s,L=M*(e-t)+t;for(let F=0;F<=i;F++){const D=F/i,U=D*l+a,B=Math.sin(U),N=Math.cos(U);R.x=L*B,R.y=-M*n+g,R.z=L*N,d.push(R.x,R.y,R.z),_.set(B,E,N).normalize(),u.push(_.x,_.y,_.z),f.push(D,1-M),w.push(m++)}v.push(w)}for(let P=0;P<i;P++)for(let w=0;w<s;w++){const M=v[w][P],L=v[w+1][P],F=v[w+1][P+1],D=v[w][P+1];(t>0||w!==0)&&(h.push(M,L,D),b+=3),(e>0||w!==s-1)&&(h.push(L,F,D),b+=3)}c.addGroup(p,b,0),p+=b}function y(_){const R=m,b=new it,E=new C;let P=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let F=0;F<=i;F++){const U=F/i*l+a,B=Math.cos(U),N=Math.sin(U);E.x=w*N,E.y=g*M,E.z=w*B,d.push(E.x,E.y,E.z),u.push(0,M,0),b.x=B*.5+.5,b.y=N*.5*M+.5,f.push(b.x,b.y),m++}for(let F=0;F<i;F++){const D=R+F,U=L+F;_===!0?h.push(U,U+1,D):h.push(U+1,U,D),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class br extends we{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new br(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(s.slice(),3)),this.setAttribute("uv",new Ht(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new C,_=new C,R=new C;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],_),f(e[b+2],R),l(y,_,R,x)}function l(x,y,_,R){const b=R+1,E=[];for(let P=0;P<=b;P++){E[P]=[];const w=x.clone().lerp(_,P/b),M=y.clone().lerp(_,P/b),L=b-P;for(let F=0;F<=L;F++)F===0&&P===b?E[P][F]=w:E[P][F]=w.clone().lerp(M,F/L)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const M=Math.floor(w/2);w%2===0?(u(E[P][M+1]),u(E[P+1][M]),u(E[P][M])):(u(E[P][M+1]),u(E[P+1][M+1]),u(E[P+1][M]))}}function c(x){const y=new C;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const x=new C;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=g(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;r.push(_,1-R)}m(),d()}function d(){for(let x=0;x<r.length;x+=6){const y=r[x+0],_=r[x+2],R=r[x+4],b=Math.max(y,_,R),E=Math.min(y,_,R);b>.9&&E<.1&&(y<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),R<.2&&(r[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){const x=new C,y=new C,_=new C,R=new C,b=new it,E=new it,P=new it;for(let w=0,M=0;w<s.length;w+=9,M+=6){x.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),b.set(r[M+0],r[M+1]),E.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),R.copy(x).add(y).add(_).divideScalar(3);const L=g(R);v(b,M+0,x,L),v(E,M+2,y,L),v(P,M+4,_,L)}}function v(x,y,_,R){R<0&&x.x===1&&(r[y]=x.x-1),_.x===0&&_.z===0&&(r[y]=R/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.vertices,t.indices,t.radius,t.details)}}class Tr extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class zi extends Er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class Rs extends ge{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new C,m=new it;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=s+g/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,y=x,_=x+n+1,R=x+n+2,b=x+1;a.push(y,_,b),a.push(_,R,b)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hn extends ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new C,u=new C,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const b=R/e;d.x=-t*Math.cos(i+b*s)*Math.sin(r+y*a),d.y=t*Math.cos(r+y*a),d.z=t*Math.sin(i+b*s)*Math.sin(r+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(b+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],R=h[p+1][x],b=h[p+1][x+1];(p!==0||r>0)&&f.push(y,_,b),(p!==n-1||l<Math.PI)&&f.push(_,R,b)}this.setIndex(f),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mn extends ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new C,d=new C,u=new C;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;r.push(v,g,x),r.push(g,p,x)}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Oi extends ge{constructor(t=new Ul(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new it;let h=new C;const d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function v(){for(let y=0;y<e;y++)g(y);g(s===!1?e:0),x(),p()}function g(y){h=t.getPointAt(y/e,h);const _=r.normals[y],R=r.binormals[y];for(let b=0;b<=i;b++){const E=b/i*Math.PI*2,P=Math.sin(E),w=-Math.cos(E);l.x=w*_.x+P*R.x,l.y=w*_.y+P*R.y,l.z=w*_.z+P*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){const R=(i+1)*(y-1)+(_-1),b=(i+1)*y+(_-1),E=(i+1)*y+_,P=(i+1)*(y-1)+_;m.push(R,b,P),m.push(b,E,P)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Oi(new cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Wv extends ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Se extends ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const uh={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class qv{constructor(t,e,n){const i=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Xv=new qv;class Bl{constructor(t){this.manager=t!==void 0?t:Xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Yv extends Bl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=uh.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=ho("img");function l(){h(),uh.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),i&&i(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class jv extends Bl{constructor(t){super(t)}load(t,e,n,i){const s=new Oe,r=new Yv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class zl extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $v extends zl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new Wt,dh=new C,fh=new C;class zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Al,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ph=new Wt,Ys=new C,da=new C;class Zv extends zu{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),da.copy(n.position),da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(da),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph)}}class Ou extends zl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kv extends zu{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mh extends zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Kv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ku{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gh(){return performance.now()}const vh=new Wt;class Vu{constructor(t,e,n=0,i=1/0){this.ray=new yr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)hl(t[i],this,n,e);return n.sort(xh),n}}function xh(o,t){return o.distance-t.distance}function hl(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)hl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);class _n{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const n=this.elements,i=t.x,s=t.y,r=t.z;return e.x=n[0]*i+n[1]*s+n[2]*r,e.y=n[3]*i+n[4]*s+n[5]*r,e.z=n[6]*i+n[7]*s+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new _n);const n=this.elements,i=t.elements,s=e.elements,r=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],m=n[8],v=i[0],g=i[1],p=i[2],x=i[3],y=i[4],_=i[5],R=i[6],b=i[7],E=i[8];return s[0]=r*v+a*x+l*R,s[1]=r*g+a*y+l*b,s[2]=r*p+a*_+l*E,s[3]=c*v+h*x+d*R,s[4]=c*g+h*y+d*b,s[5]=c*p+h*_+d*E,s[6]=u*v+f*x+m*R,s[7]=u*g+f*y+m*b,s[8]=u*p+f*_+m*E,e}scale(t,e){e===void 0&&(e=new _n);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const n=3,i=4,s=[];let r,a;for(r=0;r<n*i;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+i*a]=this.elements[r+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3;const c=l;let h;const d=4;let u;do{if(r=c-l,s[r+i*r]===0){for(a=r+1;a<c;a++)if(s[r+i*a]!==0){h=d;do u=d-h,s[u+i*r]+=s[u+i*a];while(--h);break}}if(s[r+i*r]!==0)for(a=r+1;a<c;a++){const f=s[r+i*a]/s[r+i*r];h=d;do u=d-h,s[u+i*a]=u<=r?0:s[u+i*a]-s[u+i*r]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new _n);const e=3,n=6,i=Jv;let s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)i[s+n*r]=this.elements[s+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const l=a;let c;const h=n;let d;do{if(s=l-a,i[s+n*s]===0){for(r=s+1;r<l;r++)if(i[s+n*r]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*r];while(--c);break}}if(i[s+n*s]!==0)for(r=s+1;r<l;r++){const u=i[s+n*r]/i[s+n*s];c=h;do d=h-c,i[d+n*r]=d<=s?0:i[d+n*r]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{r=s-1;do{const u=i[s+n*r]/i[s+n*s];c=n;do d=n-c,i[d+n*r]=i[d+n*r]-i[d+n*s]*u;while(--c)}while(r--)}while(--s);s=2;do{const u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{r=2;do{if(d=i[e+r+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,d)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,r=e+e,a=n+n,l=i+i,c=e*r,h=e*a,d=e*l,u=n*a,f=n*l,m=i*l,v=s*r,g=s*a,p=s*l,x=this.elements;return x[0]=1-(u+m),x[1]=h-p,x[2]=d+g,x[3]=h+p,x[4]=1-(c+m),x[5]=f-v,x[6]=d-g,x[7]=f+v,x[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new _n);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const Jv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-r*s,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new _n([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new S);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new S);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new S),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=Qv,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const r=tx;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(_h),_h.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const Qv=new S,tx=new S,_h=new S;class Qe{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,r=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,yh),c=yh),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),i&&(s.x-=i,s.y-=i,s.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Qe().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,r=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return r&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,r,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=Mh,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Mh,i=n[0],s=n[1],r=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*r,u=(this.upperBound.z-n.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(m<0||f>m)}}const yh=new S,Mh=[new S,new S,new S,new S,new S,new S,new S,new S];class wh{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const r=s;s=i,i=r}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Hu{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Re{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=ex,i=nx;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Re);const n=this.x,i=this.y,s=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+r*a+i*c-s*l,e.y=i*h+r*l+s*a-n*c,e.z=s*h+r*c+n*l-i*a,e.w=r*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new Re);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const r=1/(e*e+n*n+i*i+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new Re),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-r*s,u=c*s+r*i-a*n,f=-r*n-a*i-l*s;return e.x=h*c+f*-r+d*-l-u*-a,e.y=d*c+f*-a+u*-r-h*-l,e.z=u*c+f*-l+h*-a-d*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=r*a+l*c;if(h>.499&&(n=2*Math.atan2(r,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(r,c),i=-Math.PI/2,s=0),n===void 0){const d=r*r,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):i==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):i==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):i==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new Re(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Re);const i=this.x,s=this.y,r=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,d=t.w,u,f,m,v,g;return f=i*l+s*c+r*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),m=Math.sin(u),v=Math.sin((1-e)*u)/m,g=Math.sin(e*u)/m):(v=1-e,g=e),n.x=v*i+g*l,n.y=v*s+g*c,n.z=v*r+g*h,n.w=v*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new Re);const s=t.x*n.x,r=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+r*h-a*c),i.y+=u*(r*d+a*l-s*h),i.z+=u*(a*d+s*c-r*l),i.w+=u*(-s*l-r*c-a*h),i}}const ex=new S,nx=new S,ix={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class gt{constructor(t){t===void 0&&(t={}),this.id=gt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}gt.idCounter=0;gt.types=ix;class te{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new Re,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return te.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return te.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(Sh),Sh.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const Sh=new Re;class xs extends gt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:r}=t;super({type:gt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new S;for(let s=0;s!==t.length;s++){const r=t[s],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[r[l]].vsub(e[r[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],r=this.vertices[n[2]];xs.computeNormal(i,s,r,e)}static computeNormal(t,e,n,i){const s=new S,r=new S;e.vsub(t,r),n.vsub(e,s),s.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,r,a,l,c){const h=new S;let d=-1,u=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),s.vmult(h,h);const v=h.dot(r);v>u&&(u=v,d=m)}const f=[];for(let m=0;m<n.faces[d].length;m++){const v=n.vertices[n.faces[d][m]],g=new S;g.copy(v),s.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,r,a,l){const c=new S,h=new S,d=new S,u=new S,f=new S,m=new S;let v=Number.MAX_VALUE;const g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],c);const x=g.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,r.copy(c))}else{const p=a?a.length:g.faces.length;for(let x=0;x<p;x++){const y=a?a[x]:x;c.copy(g.faceNormals[y]),n.vmult(c,c);const _=g.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,r.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){s.vmult(t.uniqueAxes[p],h);const x=g.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,r.copy(h))}else{const p=l?l.length:t.faces.length;for(let x=0;x<p;x++){const y=l?l[x]:x;h.copy(t.faceNormals[y]),s.vmult(h,h);const _=g.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,r.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],u);for(let x=0;x!==t.uniqueEdges.length;x++)if(s.vmult(t.uniqueEdges[x],f),u.cross(f,m),!m.almostZero()){m.normalize();const y=g.testSepAxis(m,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,r.copy(m))}}return i.vsub(e,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,s,r){const a=this;xs.project(a,t,n,i,fa),xs.project(e,t,s,r,pa);const l=fa[0],c=fa[1],h=pa[0],d=pa[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){const n=new S,i=new S;this.computeLocalAABB(i,n);const s=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,r,a){const l=new S,c=new S,h=new S,d=new S,u=new S,f=new S,m=new S,v=new S,g=this,p=[],x=i,y=p;let _=-1,R=Number.MAX_VALUE;for(let M=0;M<g.faces.length;M++){l.copy(g.faceNormals[M]),n.vmult(l,l);const L=l.dot(t);L<R&&(R=L,_=M)}if(_<0)return;const b=g.faces[_];b.connectedFaces=[];for(let M=0;M<g.faces.length;M++)for(let L=0;L<g.faces[M].length;L++)b.indexOf(g.faces[M][L])!==-1&&M!==_&&b.connectedFaces.indexOf(M)===-1&&b.connectedFaces.push(M);const E=b.length;for(let M=0;M<E;M++){const L=g.vertices[b[M]],F=g.vertices[b[(M+1)%E]];L.vsub(F,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(L),n.vmult(f,f),e.vadd(f,f);const D=b.connectedFaces[M];m.copy(this.faceNormals[D]);const U=this.getPlaneConstantOfFace(D);v.copy(m),n.vmult(v,v);const B=U-v.dot(e);for(this.clipFaceAgainstPlane(x,y,v,B);x.length;)x.shift();for(;y.length;)x.push(y.shift())}m.copy(this.faceNormals[_]);const P=this.getPlaneConstantOfFace(_);v.copy(m),n.vmult(v,v);const w=P-v.dot(e);for(let M=0;M<x.length;M++){let L=v.dot(x[M])+w;if(L<=s&&(console.log(`clamped: depth=${L} to minDist=${s}`),L=s),L<=r){const F=x[M];if(L<=1e-6){const D={point:F,normal:v,depth:L};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,r;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],r=n.dot(c)+i,s<0)if(r<0){const d=new S;d.copy(c),e.push(d)}else{const d=new S;l.lerp(c,s/(s-r),d),e.push(d)}else if(r<0){const d=new S;l.lerp(c,s/(s-r),d),e.push(d),e.push(c)}l=c,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let r,a,l,c,h,d,u=new S;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);const m=u;(r===void 0||m.x<r)&&(r=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(d===void 0||m.z>d)&&(d=m.z)}n.set(r,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const r=i[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){const r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<n;s++){const r=i[s];r.vadd(t,r)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let r=0;r<this.faces.length;r++){let a=i[r];const l=e[n[r][0]],c=new S;t.vsub(l,c);const h=a.dot(c),d=new S;s.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(t,e,n,i,s){const r=t.vertices.length,a=sx;let l=0,c=0;const h=ox,d=t.vertices;h.setZero(),te.vectorToLocalFrame(n,i,e,a),te.pointToLocalFrame(n,i,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<r;f++){const m=d[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const fa=[],pa=[];new S;const sx=new S,ox=new S;class fo extends gt{constructor(t){super({type:gt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new xs({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),fo.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<s.length;r++)di.set(s[r][0],s[r][1],s[r][2]),e.vmult(di,di),t.vadd(di,di),n(di.x,di.y,di.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;Sn[0].set(s.x,s.y,s.z),Sn[1].set(-s.x,s.y,s.z),Sn[2].set(-s.x,-s.y,s.z),Sn[3].set(-s.x,-s.y,-s.z),Sn[4].set(s.x,-s.y,-s.z),Sn[5].set(s.x,s.y,-s.z),Sn[6].set(-s.x,s.y,-s.z),Sn[7].set(s.x,-s.y,s.z);const r=Sn[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){const l=Sn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}}const di=new S,Sn=[new S,new S,new S,new S,new S,new S,new S,new S],Ol={DYNAMIC:1,STATIC:2,KINEMATIC:4},kl={AWAKE:0,SLEEPY:1,SLEEPING:2};class ut extends Hu{constructor(t){t===void 0&&(t={}),super(),this.id=ut.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?ut.STATIC:ut.DYNAMIC,typeof t.type==typeof ut.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=ut.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new Re,this.initQuaternion=new Re,this.previousQuaternion=new Re,this.interpolatedQuaternion=new Re,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new _n,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new _n,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Qe,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=ut.AWAKE,this.wakeUpAfterNarrowphase=!1,t===ut.SLEEPING&&this.dispatchEvent(ut.wakeupEvent)}sleep(){this.sleepState=ut.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===ut.AWAKE&&n<i?(this.sleepState=ut.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(ut.sleepyEvent)):e===ut.SLEEPY&&n>i?this.wakeUp():e===ut.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(ut.sleepEvent))}}updateSolveMassProperties(){this.sleepState===ut.SLEEPING||this.type===ut.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new S,s=new Re;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const r=t[s];r.updateBoundingSphereRadius();const a=e[s].length(),l=r.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=rx,r=ax,a=this.quaternion,l=this.aabb,c=lx;for(let h=0;h!==i;h++){const d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],r),d.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=cx,i=hx;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==ut.DYNAMIC)return;this.sleepState===ut.SLEEPING&&this.wakeUp();const n=ux;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==ut.DYNAMIC)return;const n=dx,i=fx;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===ut.DYNAMIC&&(this.sleepState===ut.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==ut.DYNAMIC)return;this.sleepState===ut.SLEEPING&&this.wakeUp();const n=e,i=px;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=mx;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==ut.DYNAMIC)return;const n=gx,i=vx;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=xx;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),fo.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===ut.DYNAMIC||this.type===ut.KINEMATIC)||this.sleepState===ut.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;const m=d.elements,v=this.angularFactor,g=l.x*v.x,p=l.y*v.y,x=l.z*v.z;s.x+=t*(m[0]*g+m[1]*p+m[2]*x),s.y+=t*(m[3]*g+m[4]*p+m[5]*x),s.z+=t*(m[6]*g+m[7]*p+m[8]*x),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}ut.idCounter=0;ut.COLLIDE_EVENT_NAME="collide";ut.DYNAMIC=Ol.DYNAMIC;ut.STATIC=Ol.STATIC;ut.KINEMATIC=Ol.KINEMATIC;ut.AWAKE=kl.AWAKE;ut.SLEEPY=kl.SLEEPY;ut.SLEEPING=kl.SLEEPING;ut.wakeupEvent={type:"wakeup"};ut.sleepyEvent={type:"sleepy"};ut.sleepEvent={type:"sleep"};const rx=new S,ax=new Re,lx=new Qe,cx=new _n,hx=new _n;new _n;const ux=new S,dx=new S,fx=new S,px=new S,mx=new S,gx=new S,vx=new S,xx=new S;class Gu{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ut.STATIC)!==0||t.sleepState===ut.SLEEPING)&&((e.type&ut.STATIC)!==0||e.sleepState===ut.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=_x;e.position.vsub(t.position,s);const r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=yx,i=Mx,s=wx,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){const l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new S;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const _x=new S;new S;new Re;new S;const yx={keys:[]},Mx=[],wx=[];new S;new S;new S;class Sx extends Gu{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=i[l],a=i[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class dr{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=r,this.distance=a}}let Wu,qu,Xu,Yu,ju,$u,Zu;const Vl={CLOSEST:1,ANY:2,ALL:4};Wu=gt.types.SPHERE;qu=gt.types.PLANE;Xu=gt.types.BOX;Yu=gt.types.CYLINDER;ju=gt.types.CONVEXPOLYHEDRON;$u=gt.types.HEIGHTFIELD;Zu=gt.types.TRIMESH;class Ce{get[Wu](){return this._intersectSphere}get[qu](){return this._intersectPlane}get[Xu](){return this._intersectBox}get[Yu](){return this._intersectConvex}get[ju](){return this._intersectConvex}get[$u](){return this._intersectHeightfield}get[Zu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Ce.ANY,this.result=new dr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Ce.ANY,this.result=e.result||new dr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(bh),ma.length=0,t.broadphase.aabbQuery(t,bh,ma),this.intersectBodies(ma),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=bx,s=Ex;for(let r=0,a=t.shapes.length;r<a;r++){const l=t.shapes[r];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(Ox(s,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const r=this.from,a=this.to,l=this.direction,c=new S(0,0,1);e.vmult(c,c);const h=new S;r.vsub(n,h);const d=h.dot(c);a.vsub(n,h);const u=h.dot(c);if(d*u>0||r.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const m=new S,v=new S,g=new S;r.vsub(n,m);const p=-c.dot(m)/f;l.scale(p,v),r.vadd(v,g),this.reportIntersection(c,g,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const r=Tx;r.from.copy(this.from),r.to.copy(this.to),te.pointToLocalFrame(n,e,r.from,r.from),te.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();const a=Ax;let l,c,h,d;l=c=0,h=d=t.data.length-1;const u=new Qe;r.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let m=c;m<d;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,u),!!u.overlapsRay(r)){if(t.getConvexTrianglePillar(f,m,!1),te.pointToWorldFrame(n,e,t.pillarOffset,$o),this._intersectConvex(t.pillarConvex,e,$o,i,s,Eh),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),te.pointToWorldFrame(n,e,t.pillarOffset,$o),this._intersectConvex(t.pillarConvex,e,$o,i,s,Eh)}}}_intersectSphere(t,e,n,i,s){const r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),d=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,u=h**2-4*c*d,f=Cx,m=Rx;if(!(u<0))if(u===0)r.lerp(a,u,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,s,i,-1);else{const v=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(v>=0&&v<=1&&(r.lerp(a,v,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,s,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(r.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,r){const a=Px,l=Th,c=r&&r.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,m=this.from,v=this.to,g=m.distanceTo(v),p=c?c.length:h.length,x=this.result;for(let y=0;!x.shouldStop&&y<p;y++){const _=c?c[y]:y,R=h[_],b=u[_],E=e,P=n;l.copy(d[R[0]]),E.vmult(l,l),l.vadd(P,l),l.vsub(m,l),E.vmult(b,a);const w=f.dot(a);if(Math.abs(w)<this.precision)continue;const M=a.dot(l)/w;if(!(M<0)){f.scale(M,Ye),Ye.vadd(m,Ye),vn.copy(d[R[0]]),E.vmult(vn,vn),P.vadd(vn,vn);for(let L=1;!x.shouldStop&&L<R.length-1;L++){bn.copy(d[R[L]]),En.copy(d[R[L+1]]),E.vmult(bn,bn),E.vmult(En,En),P.vadd(bn,bn),P.vadd(En,En);const F=Ye.distanceTo(m);!(Ce.pointInTriangle(Ye,vn,bn,En)||Ce.pointInTriangle(Ye,bn,vn,En))||F>g||this.reportIntersection(a,Ye,s,i,_)}}}}_intersectTrimesh(t,e,n,i,s,r){const a=Lx,l=Bx,c=zx,h=Th,d=Ix,u=Dx,f=Nx,m=Fx,v=Ux,g=t.indices;t.vertices;const p=this.from,x=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),te.vectorToLocalFrame(n,e,y,d),te.pointToLocalFrame(n,e,p,u),te.pointToLocalFrame(n,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();const _=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,b=l.length;!this.result.shouldStop&&R!==b;R++){const E=l[R];t.getNormal(E,a),t.getVertex(g[E*3],vn),vn.vsub(u,h);const P=d.dot(a),w=a.dot(h)/P;if(w<0)continue;d.scale(w,Ye),Ye.vadd(u,Ye),t.getVertex(g[E*3+1],bn),t.getVertex(g[E*3+2],En);const M=Ye.distanceSquared(u);!(Ce.pointInTriangle(Ye,bn,vn,En)||Ce.pointInTriangle(Ye,vn,bn,En))||M>_||(te.vectorToWorldFrame(e,a,v),te.pointToWorldFrame(n,e,Ye,m),this.reportIntersection(v,m,s,i,E))}l.length=0}reportIntersection(t,e,n,i,s){const r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case Ce.ALL:this.hasHit=!0,c.set(r,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case Ce.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l));break;case Ce.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Pi),n.vsub(e,js),t.vsub(e,ga);const s=Pi.dot(Pi),r=Pi.dot(js),a=Pi.dot(ga),l=js.dot(js),c=js.dot(ga);let h,d;return(h=l*a-r*c)>=0&&(d=s*c-r*a)>=0&&h+d<s*l-r*r}}Ce.CLOSEST=Vl.CLOSEST;Ce.ANY=Vl.ANY;Ce.ALL=Vl.ALL;const bh=new Qe,ma=[],js=new S,ga=new S,bx=new S,Ex=new Re,Ye=new S,vn=new S,bn=new S,En=new S;new S;new dr;const Eh={faceList:[0]},$o=new S,Tx=new Ce,Ax=[],Cx=new S,Rx=new S,Px=new S;new S;new S;const Th=new S,Lx=new S,Ix=new S,Dx=new S,Nx=new S,Ux=new S,Fx=new S;new Qe;const Bx=[],zx=new te,Pi=new S,Zo=new S;function Ox(o,t,e){e.vsub(o,Pi);const n=Pi.dot(t);return t.scale(n,Zo),Zo.vadd(o,Zo),e.distanceTo(Zo)}class fs extends Gu{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);const r=t.boundingRadius,a=e.boundingRadius,l=i+r;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,s=i.length,r=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=i[a];for(l=a+1;l<s;l++){const h=i[l];if(this.needBroadphaseCollision(c,h)){if(!fs.checkBounds(c,h,r))break;this.intersectionTest(c,h,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?fs.insertionSortX(t):e===1?fs.insertionSortY(t):e===2&&fs.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,r=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const m=a[f],v=m.position.x;t+=v,e+=v*v;const g=m.position.y;n+=g,i+=g*g;const p=m.position.z;s+=p,r+=p*p}const h=e-t*t*c,d=i-n*n*c,u=r-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let s="x";i===1&&(s="y"),i===2&&(s="z");const r=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<r.length;a++){const l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class kx{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Ah{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class xo{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=xo.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Ah,this.jacobianElementB=new Ah,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-i*e-r*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,r=i.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,r=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,r=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,r=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Ch),a.scale(h,Rh),n.invInertiaWorldSolve.vmult(r,Ph),i.invInertiaWorldSolve.vmult(l,Lh),t.multiplyVectors(Ch,Ph)+e.multiplyVectors(Rh,Lh)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+r;return a.vmult(t.rotational,Ko),c+=Ko.dot(t.rotational),l.vmult(e.rotational,Ko),c+=Ko.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,r=Vx;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}xo.idCounter=0;const Ch=new S,Rh=new S,Ph=new S,Lh=new S,Ko=new S,Vx=new S;class Hx extends xo{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,r=this.ri,a=this.rj,l=Gx,c=Wx,h=i.velocity,d=i.angularVelocity;i.force,i.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const m=qx,v=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;r.cross(p,l),a.cross(p,c),p.negate(v.spatial),l.negate(v.rotational),g.spatial.copy(p),g.rotational.copy(c),m.copy(s.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(r,m);const x=p.dot(m),y=this.restitution+1,_=y*u.dot(p)-y*h.dot(p)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-x*e-_*n-t*R}getImpactVelocityAlongNormal(){const t=Xx,e=Yx,n=jx,i=$x,s=Zx;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const Gx=new S,Wx=new S,qx=new S,Xx=new S,Yx=new S,jx=new S,$x=new S,Zx=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class Ih extends xo{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=Kx,r=Jx,a=this.t;n.cross(a,s),i.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}}const Kx=new S,Jx=new S;class Ui{constructor(t,e,n){n=kx.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Ui.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Ui.idCounter=0;class Fi{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Fi.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}Fi.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Ce;new S;new S;new S;new S(1,0,0),new S(0,1,0),new S(0,0,1);new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class po extends gt{constructor(t){if(super({type:gt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new S);const n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){const s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){const l=r[a];n[l]=t[l]-s,i[l]=t[l]+s}}}new S;new S;new S;new S;new S;new S;new S;new S;new S;class Ku extends xs{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");const s=i,r=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;r.push(new S(-e*u(0),-n*.5,e*d(0))),c.push(0),r.push(new S(-t*u(0),n*.5,t*d(0))),h.push(1);for(let m=0;m<s;m++){const v=2*Math.PI/s*(m+1),g=2*Math.PI/s*(m+.5);m<s-1?(r.push(new S(-e*u(v),-n*.5,e*d(v))),c.push(2*m+2),r.push(new S(-t*u(v),n*.5,t*d(v))),h.push(2*m+3),l.push([2*m,2*m+1,2*m+3,2*m+2])):l.push([2*m,2*m+1,1,0]),(s%2===1||m<s/2)&&a.push(new S(-u(g),0,d(g)))}l.push(c),a.push(new S(0,1,0));const f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);l.push(f),super({vertices:r,faces:l,axes:a}),this.type=gt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}}class Qx extends gt{constructor(){super({type:gt.types.PLANE}),this.worldNormal=new S,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new S),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){kn.set(0,0,1),e.vmult(kn,kn);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),kn.x===1?i.x=t.x:kn.x===-1&&(n.x=t.x),kn.y===1?i.y=t.y:kn.y===-1&&(n.y=t.y),kn.z===1?i.z=t.z:kn.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const kn=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Qe;new S;new Qe;new S;new S;new S;new S;new S;new S;new S;new Qe;new S;new te;new Qe;class t_{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class e_ extends t_{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t;let d,u,f,m,v,g;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();const p=i_,x=s_,y=n_;p.length=a,x.length=a,y.length=a;for(let _=0;_!==a;_++){const R=r[_];y[_]=0,x[_]=R.computeB(h),p[_]=1/R.computeC()}if(a!==0){for(let b=0;b!==c;b++){const E=l[b],P=E.vlambda,w=E.wlambda;P.set(0,0,0),w.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let b=0;b!==a;b++){const E=r[b];d=x[b],u=p[b],g=y[b],v=E.computeGWlambda(),f=u*(d-v-E.eps*g),g+f<E.minForce?f=E.minForce-g:g+f>E.maxForce&&(f=E.maxForce-g),y[b]+=f,m+=f>0?f:-f,E.addToWlambda(f)}if(m*m<s)break}for(let b=0;b!==c;b++){const E=l[b],P=E.velocity,w=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),P.vadd(E.vlambda,P),E.wlambda.vmul(E.angularFactor,E.wlambda),w.vadd(E.wlambda,w)}let _=r.length;const R=1/h;for(;_--;)r[_].multiplier=y[_]*R}return n}}const n_=[],i_=[],s_=[];class o_{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class r_ extends o_{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const pe={sphereSphere:gt.types.SPHERE,spherePlane:gt.types.SPHERE|gt.types.PLANE,boxBox:gt.types.BOX|gt.types.BOX,sphereBox:gt.types.SPHERE|gt.types.BOX,planeBox:gt.types.PLANE|gt.types.BOX,convexConvex:gt.types.CONVEXPOLYHEDRON,sphereConvex:gt.types.SPHERE|gt.types.CONVEXPOLYHEDRON,planeConvex:gt.types.PLANE|gt.types.CONVEXPOLYHEDRON,boxConvex:gt.types.BOX|gt.types.CONVEXPOLYHEDRON,sphereHeightfield:gt.types.SPHERE|gt.types.HEIGHTFIELD,boxHeightfield:gt.types.BOX|gt.types.HEIGHTFIELD,convexHeightfield:gt.types.CONVEXPOLYHEDRON|gt.types.HEIGHTFIELD,sphereParticle:gt.types.PARTICLE|gt.types.SPHERE,planeParticle:gt.types.PLANE|gt.types.PARTICLE,boxParticle:gt.types.BOX|gt.types.PARTICLE,convexParticle:gt.types.PARTICLE|gt.types.CONVEXPOLYHEDRON,cylinderCylinder:gt.types.CYLINDER,sphereCylinder:gt.types.SPHERE|gt.types.CYLINDER,planeCylinder:gt.types.PLANE|gt.types.CYLINDER,boxCylinder:gt.types.BOX|gt.types.CYLINDER,convexCylinder:gt.types.CONVEXPOLYHEDRON|gt.types.CYLINDER,heightfieldCylinder:gt.types.HEIGHTFIELD|gt.types.CYLINDER,particleCylinder:gt.types.PARTICLE|gt.types.CYLINDER,sphereTrimesh:gt.types.SPHERE|gt.types.TRIMESH,planeTrimesh:gt.types.PLANE|gt.types.TRIMESH};class a_{get[pe.sphereSphere](){return this.sphereSphere}get[pe.spherePlane](){return this.spherePlane}get[pe.boxBox](){return this.boxBox}get[pe.sphereBox](){return this.sphereBox}get[pe.planeBox](){return this.planeBox}get[pe.convexConvex](){return this.convexConvex}get[pe.sphereConvex](){return this.sphereConvex}get[pe.planeConvex](){return this.planeConvex}get[pe.boxConvex](){return this.boxConvex}get[pe.sphereHeightfield](){return this.sphereHeightfield}get[pe.boxHeightfield](){return this.boxHeightfield}get[pe.convexHeightfield](){return this.convexHeightfield}get[pe.sphereParticle](){return this.sphereParticle}get[pe.planeParticle](){return this.planeParticle}get[pe.boxParticle](){return this.boxParticle}get[pe.convexParticle](){return this.convexParticle}get[pe.cylinderCylinder](){return this.convexConvex}get[pe.sphereCylinder](){return this.sphereConvex}get[pe.planeCylinder](){return this.planeConvex}get[pe.boxCylinder](){return this.boxConvex}get[pe.convexCylinder](){return this.convexConvex}get[pe.heightfieldCylinder](){return this.heightfieldCylinder}get[pe.particleCylinder](){return this.particleCylinder}get[pe.sphereTrimesh](){return this.sphereTrimesh}get[pe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new r_,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Hx(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,d=r.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const m=this.frictionEquationPool,v=m.length?m.pop():new Ih(n,i,u*f),g=m.length?m.pop():new Ih(n,i,u*f);return v.bi=g.bi=n,v.bj=g.bj=i,v.minForce=g.minForce=-u*f,v.maxForce=g.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(v.t,g.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=t.enabled,e.push(v,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];bi.setZero(),rs.setZero(),as.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(bi.vadd(e.ni,bi),rs.vadd(e.ri,rs),as.vadd(e.rj,as)):(bi.vsub(e.ni,bi),rs.vadd(e.rj,rs),as.vadd(e.ri,as));const r=1/t;rs.scale(r,n.ri),as.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),bi.normalize(),bi.tangents(n.t,i.t)}getContacts(t,e,n,i,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;const l=h_,c=u_,h=l_,d=c_;for(let u=0,f=t.length;u!==f;u++){const m=t[u],v=e[u];let g=null;m.material&&v.material&&(g=n.getContactMaterial(m.material,v.material)||null);const p=m.type&ut.KINEMATIC&&v.type&ut.STATIC||m.type&ut.STATIC&&v.type&ut.KINEMATIC||m.type&ut.KINEMATIC&&v.type&ut.KINEMATIC;for(let x=0;x<m.shapes.length;x++){m.quaternion.mult(m.shapeOrientations[x],l),m.quaternion.vmult(m.shapeOffsets[x],h),h.vadd(m.position,h);const y=m.shapes[x];for(let _=0;_<v.shapes.length;_++){v.quaternion.mult(v.shapeOrientations[_],c),v.quaternion.vmult(v.shapeOffsets[_],d),d.vadd(v.position,d);const R=v.shapes[_];if(!(y.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+R.boundingSphereRadius)continue;let b=null;y.material&&R.material&&(b=n.getContactMaterial(y.material,R.material)||null),this.currentContactMaterial=b||g||n.defaultContactMaterial;const E=y.type|R.type,P=this[E];if(P){let w=!1;y.type<R.type?w=P.call(this,y,R,h,d,l,c,m,v,y,R,p):w=P.call(this,R,y,d,h,c,l,v,m,y,R,p),w&&p&&(n.shapeOverlapKeeper.set(y.id,R.id),n.bodyOverlapKeeper.set(m.id,v.id))}}}}}sphereSphere(t,e,n,i,s,r,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;const u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,r,a,l,c,h,d){const u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),r.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Jo),u.ni.scale(u.ni.dot(Jo),Dh),Jo.vsub(Dh,u.rj),-Jo.dot(u.ni)<=t.radius){if(d)return!0;const f=u.ri,m=u.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(l.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,d)}sphereBox(t,e,n,i,s,r,a,l,c,h,d){const u=this.v3pool,f=B_;n.vsub(i,Qo),e.getSideNormals(f,r);const m=t.radius;let v=!1;const g=O_,p=k_,x=V_;let y=null,_=0,R=0,b=0,E=null;for(let N=0,X=f.length;N!==X&&v===!1;N++){const z=N_;z.copy(f[N]);const Z=z.length();z.normalize();const et=Qo.dot(z);if(et<Z+m&&et>0){const at=U_,ot=F_;at.copy(f[(N+1)%3]),ot.copy(f[(N+2)%3]);const Vt=at.length(),j=ot.length();at.normalize(),ot.normalize();const nt=Qo.dot(at),yt=Qo.dot(ot);if(nt<Vt&&nt>-Vt&&yt<j&&yt>-j){const ct=Math.abs(et-Z-m);if((E===null||ct<E)&&(E=ct,R=nt,b=yt,y=Z,g.copy(z),p.copy(at),x.copy(ot),_++,d))return!0}}}if(_){v=!0;const N=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,N.ri),N.ni.copy(g),N.ni.negate(N.ni),g.scale(y,g),p.scale(R,p),g.vadd(p,g),x.scale(b,x),g.vadd(x,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let P=u.get();const w=z_;for(let N=0;N!==2&&!v;N++)for(let X=0;X!==2&&!v;X++)for(let z=0;z!==2&&!v;z++)if(P.set(0,0,0),N?P.vadd(f[0],P):P.vsub(f[0],P),X?P.vadd(f[1],P):P.vsub(f[1],P),z?P.vadd(f[2],P):P.vsub(f[2],P),i.vadd(P,w),w.vsub(n,w),w.lengthSquared()<m*m){if(d)return!0;v=!0;const Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(w),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(m,Z.ri),Z.rj.copy(P),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}u.release(P),P=null;const M=u.get(),L=u.get(),F=u.get(),D=u.get(),U=u.get(),B=f.length;for(let N=0;N!==B&&!v;N++)for(let X=0;X!==B&&!v;X++)if(N%3!==X%3){f[X].cross(f[N],M),M.normalize(),f[N].vadd(f[X],L),F.copy(n),F.vsub(L,F),F.vsub(i,F);const z=F.dot(M);M.scale(z,D);let Z=0;for(;Z===N%3||Z===X%3;)Z++;U.copy(n),U.vsub(D,U),U.vsub(L,U),U.vsub(i,U);const et=Math.abs(z),at=U.length();if(et<f[Z].length()&&at<m){if(d)return!0;v=!0;const ot=this.createContactEquation(a,l,t,e,c,h);L.vadd(D,ot.rj),ot.rj.copy(ot.rj),U.negate(ot.ni),ot.ni.normalize(),ot.ri.copy(ot.rj),ot.ri.vadd(i,ot.ri),ot.ri.vsub(n,ot.ri),ot.ri.normalize(),ot.ri.scale(m,ot.ri),ot.ri.vadd(n,ot.ri),ot.ri.vsub(a.position,ot.ri),ot.rj.vadd(i,ot.rj),ot.rj.vsub(l.position,ot.rj),this.result.push(ot),this.createFrictionEquationsFromContact(ot,this.frictionResult)}}u.release(M,L,F,D,U)}planeBox(t,e,n,i,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,r,a,l,t,e,d)}convexConvex(t,e,n,i,s,r,a,l,c,h,d,u,f){const m=ny;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,r,m,u,f)){const v=[],g=iy;t.clipAgainstHull(n,s,e,i,r,m,-100,100,v);let p=0;for(let x=0;x!==v.length;x++){if(d)return!0;const y=this.createContactEquation(a,l,t,e,c,h),_=y.ri,R=y.rj;m.negate(y.ni),v[x].normal.negate(g),g.scale(v[x].depth,g),v[x].point.vadd(g,_),R.copy(v[x].point),_.vsub(n,_),R.vsub(i,R),_.vadd(n,_),_.vsub(a.position,_),R.vadd(i,R),R.vsub(l.position,R),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,s,r,a,l,c,h,d){const u=this.v3pool;n.vsub(i,H_);const f=e.faceNormals,m=e.faces,v=e.vertices,g=t.radius;let p=!1;for(let x=0;x!==v.length;x++){const y=v[x],_=X_;r.vmult(y,_),i.vadd(_,_);const R=q_;if(_.vsub(n,R),R.lengthSquared()<g*g){if(d)return!0;p=!0;const b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(R),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(g,b.ri),_.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let x=0,y=m.length;x!==y&&p===!1;x++){const _=f[x],R=m[x],b=Y_;r.vmult(_,b);const E=j_;r.vmult(v[R[0]],E),E.vadd(i,E);const P=$_;b.scale(-g,P),n.vadd(P,P);const w=Z_;P.vsub(E,w);const M=w.dot(b),L=K_;if(n.vsub(E,L),M<0&&L.dot(b)>0){const F=[];for(let D=0,U=R.length;D!==U;D++){const B=u.get();r.vmult(v[R[D]],B),i.vadd(B,B),F.push(B)}if(D_(F,b,n)){if(d)return!0;p=!0;const D=this.createContactEquation(a,l,t,e,c,h);b.scale(-g,D.ri),b.negate(D.ni);const U=u.get();b.scale(-M,U);const B=u.get();b.scale(-g,B),n.vsub(i,D.rj),D.rj.vadd(B,D.rj),D.rj.vadd(U,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),u.release(U),u.release(B),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let N=0,X=F.length;N!==X;N++)u.release(F[N]);return}else for(let D=0;D!==R.length;D++){const U=u.get(),B=u.get();r.vmult(v[R[(D+1)%R.length]],U),r.vmult(v[R[(D+2)%R.length]],B),i.vadd(U,U),i.vadd(B,B);const N=G_;B.vsub(U,N);const X=W_;N.unit(X);const z=u.get(),Z=u.get();n.vsub(U,Z);const et=Z.dot(X);X.scale(et,z),z.vadd(U,z);const at=u.get();if(z.vsub(n,at),et>0&&et*et<N.lengthSquared()&&at.lengthSquared()<g*g){if(d)return!0;const ot=this.createContactEquation(a,l,t,e,c,h);z.vsub(i,ot.rj),z.vsub(n,ot.ni),ot.ni.normalize(),ot.ni.scale(g,ot.ri),ot.rj.vadd(i,ot.rj),ot.rj.vsub(l.position,ot.rj),ot.ri.vadd(n,ot.ri),ot.ri.vsub(a.position,ot.ri),this.result.push(ot),this.createFrictionEquationsFromContact(ot,this.frictionResult);for(let Vt=0,j=F.length;Vt!==j;Vt++)u.release(F[Vt]);u.release(U),u.release(B),u.release(z),u.release(at),u.release(Z);return}u.release(U),u.release(B),u.release(z),u.release(at),u.release(Z)}for(let D=0,U=F.length;D!==U;D++)u.release(F[D])}}}planeConvex(t,e,n,i,s,r,a,l,c,h,d){const u=J_,f=Q_;f.set(0,0,1),s.vmult(f,f);let m=0;const v=ty;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),r.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;const x=this.createContactEquation(a,l,t,e,c,h),y=ey;f.scale(f.dot(v),y),u.vsub(y,y),y.vsub(n,x.ri),x.ni.copy(f),u.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,r,a,l,c,h,d){const u=e.data,f=t.radius,m=e.elementSize,v=my,g=py;te.pointToLocalFrame(i,r,n,g);let p=Math.floor((g.x-f)/m)-1,x=Math.ceil((g.x+f)/m)+1,y=Math.floor((g.y-f)/m)-1,_=Math.ceil((g.y+f)/m)+1;if(x<0||_<0||p>u.length||y>u[0].length)return;p<0&&(p=0),x<0&&(x=0),y<0&&(y=0),_<0&&(_=0),p>=u.length&&(p=u.length-1),x>=u.length&&(x=u.length-1),_>=u[0].length&&(_=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const R=[];e.getRectMinMax(p,y,x,_,R);const b=R[0],E=R[1];if(g.z-f>E||g.z+f<b)return;const P=this.result;for(let w=p;w<x;w++)for(let M=y;M<_;M++){const L=P.length;let F=!1;if(e.getConvexTrianglePillar(w,M,!1),te.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,v,s,r,a,l,t,e,d)),d&&F||(e.getConvexTrianglePillar(w,M,!0),te.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.sphereConvex(t,e.pillarConvex,n,v,s,r,a,l,t,e,d)),d&&F))return!0;if(P.length-L>2)return}}boxHeightfield(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,r,a,l,c,h,d){const u=e.data,f=e.elementSize,m=t.boundingSphereRadius,v=dy,g=fy,p=uy;te.pointToLocalFrame(i,r,n,p);let x=Math.floor((p.x-m)/f)-1,y=Math.ceil((p.x+m)/f)+1,_=Math.floor((p.y-m)/f)-1,R=Math.ceil((p.y+m)/f)+1;if(y<0||R<0||x>u.length||_>u[0].length)return;x<0&&(x=0),y<0&&(y=0),_<0&&(_=0),R<0&&(R=0),x>=u.length&&(x=u.length-1),y>=u.length&&(y=u.length-1),R>=u[0].length&&(R=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);const b=[];e.getRectMinMax(x,_,y,R,b);const E=b[0],P=b[1];if(!(p.z-m>P||p.z+m<E))for(let w=x;w<y;w++)for(let M=_;M<R;M++){let L=!1;if(e.getConvexTrianglePillar(w,M,!1),te.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,v,s,r,a,l,null,null,d,g,null)),d&&L||(e.getConvexTrianglePillar(w,M,!0),te.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,v,s,r,a,l,null,null,d,g,null)),d&&L))return!0}}sphereParticle(t,e,n,i,s,r,a,l,c,h,d){const u=ay;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;const m=this.createContactEquation(l,a,e,t,c,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,s,r,a,l,c,h,d){const u=sy;u.set(0,0,1),a.quaternion.vmult(u,u);const f=oy;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);const g=ry;u.scale(u.dot(i),g),i.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,r,a,l,t,e,d)}convexParticle(t,e,n,i,s,r,a,l,c,h,d){let u=-1;const f=cy,m=hy;let v=null;const g=ly;if(g.copy(i),g.vsub(n,g),s.conjugate(Nh),Nh.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let p=0,x=t.faces.length;p!==x;p++){const y=[t.worldVertices[t.faces[p][0]]],_=t.worldFaceNormals[p];i.vsub(y[0],Uh);const R=-_.dot(Uh);if(v===null||Math.abs(R)<Math.abs(v)){if(d)return!0;v=R,u=p,f.copy(_)}}if(u!==-1){const p=this.createContactEquation(l,a,e,t,c,h);f.scale(v,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);const x=p.ri,y=p.rj;x.vadd(i,x),x.vsub(l.position,x),y.vadd(n,y),y.vsub(a.position,y),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,r,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,r,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,r,a,l,c,h,d){return this.convexParticle(e,t,i,n,r,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,r,a,l,c,h,d){const u=__,f=y_,m=M_,v=w_,g=S_,p=b_,x=C_,y=x_,_=g_,R=R_;te.pointToLocalFrame(i,r,n,g);const b=t.radius;x.lowerBound.set(g.x-b,g.y-b,g.z-b),x.upperBound.set(g.x+b,g.y+b,g.z+b),e.getTrianglesInAABB(x,R);const E=v_,P=t.radius*t.radius;for(let D=0;D<R.length;D++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[R[D]*3+U],E),E.vsub(g,_),_.lengthSquared()<=P){if(y.copy(E),te.pointToWorldFrame(i,r,y,E),E.vsub(n,_),d)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(_),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(E),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let D=0;D<R.length;D++)for(let U=0;U<3;U++){e.getVertex(e.indices[R[D]*3+U],u),e.getVertex(e.indices[R[D]*3+(U+1)%3],f),f.vsub(u,m),g.vsub(f,p);const B=p.dot(m);g.vsub(u,p);let N=p.dot(m);if(N>0&&B<0&&(g.vsub(u,p),v.copy(m),v.normalize(),N=p.dot(v),v.scale(N,p),p.vadd(u,p),p.distanceTo(g)<t.radius)){if(d)return!0;const z=this.createContactEquation(a,l,t,e,c,h);p.vsub(g,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),te.pointToWorldFrame(i,r,p,p),p.vsub(l.position,z.rj),te.vectorToWorldFrame(r,z.ni,z.ni),te.vectorToWorldFrame(r,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}const w=E_,M=T_,L=A_,F=m_;for(let D=0,U=R.length;D!==U;D++){e.getTriangleVertices(R[D],w,M,L),e.getNormal(R[D],F),g.vsub(w,p);let B=p.dot(F);if(F.scale(B,p),g.vsub(p,p),B=p.distanceTo(g),Ce.pointInTriangle(p,w,M,L)&&B<t.radius){if(d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);p.vsub(g,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),te.pointToWorldFrame(i,r,p,p),p.vsub(l.position,N.rj),te.vectorToWorldFrame(r,N.ni,N.ni),te.vectorToWorldFrame(r,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,r,a,l,c,h,d){const u=new S,f=d_;f.set(0,0,1),s.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);const v=new S;v.copy(u),te.pointToWorldFrame(i,r,v,u);const g=f_;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;const x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);const y=p_;f.scale(g.dot(f),y),u.vsub(y,y),x.ri.copy(y),x.ri.vsub(a.position,x.ri),x.rj.copy(u),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}}const bi=new S,rs=new S,as=new S,l_=new S,c_=new S,h_=new Re,u_=new Re,d_=new S,f_=new S,p_=new S,m_=new S,g_=new S;new S;const v_=new S,x_=new S,__=new S,y_=new S,M_=new S,w_=new S,S_=new S,b_=new S,E_=new S,T_=new S,A_=new S,C_=new Qe,R_=[],Jo=new S,Dh=new S,P_=new S,L_=new S,I_=new S;function D_(o,t,e){let n=null;const i=o.length;for(let s=0;s!==i;s++){const r=o[s],a=P_;o[(s+1)%i].vsub(r,a);const l=L_;a.cross(t,l);const c=I_;e.vsub(r,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const Qo=new S,N_=new S,U_=new S,F_=new S,B_=[new S,new S,new S,new S,new S,new S],z_=new S,O_=new S,k_=new S,V_=new S,H_=new S,G_=new S,W_=new S,q_=new S,X_=new S,Y_=new S,j_=new S,$_=new S,Z_=new S,K_=new S;new S;new S;const J_=new S,Q_=new S,ty=new S,ey=new S,ny=new S,iy=new S,sy=new S,oy=new S,ry=new S,ay=new S,Nh=new Re,ly=new S;new S;const cy=new S,Uh=new S,hy=new S,uy=new S,dy=new S,fy=[0],py=new S,my=new S;class Fh{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let r=i.length-1;r>=s;r--)i[r+1]=i[r];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,r=i.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Bh(t,h)}a=0;for(let l=0;l<r;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Bh(e,h)}}}function Bh(o,t){o.push((t&4294901760)>>16,t&65535)}const va=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`;class gy{constructor(){this.data={keys:[]}}get(t,e){const n=va(t,e);return this.data[n]}set(t,e,n){const i=va(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=va(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class vy extends Hu{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Sx,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new e_,this.constraints=[],this.narrowphase=new a_(this),this.collisionMatrix=new wh,this.collisionMatrixPrevious=new wh,this.bodyOverlapKeeper=new Fh,this.shapeOverlapKeeper=new Fh,this.contactmaterials=[],this.contactMaterialTable=new gy,this.defaultMaterial=new Fi("default"),this.defaultContactMaterial=new Ui(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof dr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Ce.ALL,n.from=t,n.to=e,n.callback=i,xa.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Ce.ANY,n.from=t,n.to=e,n.result=i,xa.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Ce.CLOSEST,n.from=t,n.to=e,n.result=i,xa.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ut&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const r=i[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Le.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Le.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Le.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=wy,i=Sy,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=ut.DYNAMIC;let u=-1/0;const f=this.constraints,m=My;l.length();const v=l.x,g=l.y,p=l.z;let x=0;for(c&&(u=Le.now()),x=0;x!==s;x++){const D=r[x];if(D.type===d){const U=D.force,B=D.mass;U.x+=B*v,U.y+=B*g,U.z+=B*p}}for(let D=0,U=this.subsystems.length;D!==U;D++)this.subsystems[D].update();c&&(u=Le.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Le.now()-u);let y=f.length;for(x=0;x!==y;x++){const D=f[x];if(!D.collideConnected)for(let U=n.length-1;U>=0;U-=1)(D.bodyA===n[U]&&D.bodyB===i[U]||D.bodyB===n[U]&&D.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=Le.now());const _=yy,R=e.length;for(x=0;x!==R;x++)_.push(e[x]);e.length=0;const b=this.frictionEquations.length;for(x=0;x!==b;x++)m.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,m),c&&(h.narrowphase=Le.now()-u),c&&(u=Le.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);const E=e.length;for(let D=0;D!==E;D++){const U=e[D],B=U.bi,N=U.bj,X=U.si,z=U.sj;let Z;if(B.material&&N.material?Z=this.getContactMaterial(B.material,N.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,B.material&&N.material&&(B.material.friction>=0&&N.material.friction>=0&&B.material.friction*N.material.friction,B.material.restitution>=0&&N.material.restitution>=0&&(U.restitution=B.material.restitution*N.material.restitution)),a.addEquation(U),B.allowSleep&&B.type===ut.DYNAMIC&&B.sleepState===ut.SLEEPING&&N.sleepState===ut.AWAKE&&N.type!==ut.STATIC){const et=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),at=N.sleepSpeedLimit**2;et>=at*2&&(B.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===ut.DYNAMIC&&N.sleepState===ut.SLEEPING&&B.sleepState===ut.AWAKE&&B.type!==ut.STATIC){const et=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),at=B.sleepSpeedLimit**2;et>=at*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,N,!0),this.collisionMatrixPrevious.get(B,N)||($s.body=N,$s.contact=U,B.dispatchEvent($s),$s.body=B,N.dispatchEvent($s)),this.bodyOverlapKeeper.set(B.id,N.id),this.shapeOverlapKeeper.set(X.id,z.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Le.now()-u,u=Le.now()),x=0;x!==s;x++){const D=r[x];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(y=f.length,x=0;x!==y;x++){const D=f[x];D.update();for(let U=0,B=D.equations.length;U!==B;U++){const N=D.equations[U];a.addEquation(N)}}a.solve(t,this),c&&(h.solve=Le.now()-u),a.removeAllEquations();const P=Math.pow;for(x=0;x!==s;x++){const D=r[x];if(D.type&d){const U=P(1-D.linearDamping,t),B=D.velocity;B.scale(U,B);const N=D.angularVelocity;if(N){const X=P(1-D.angularDamping,t);N.scale(X,N)}}}this.dispatchEvent(_y),c&&(u=Le.now());const M=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(x=0;x!==s;x++)r[x].integrate(t,M,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Le.now()-u),this.stepnumber+=1,this.dispatchEvent(xy);let F=!0;if(this.allowSleep)for(F=!1,x=0;x!==s;x++){const D=r[x];D.sleepTick(this.time),D.sleepState!==ut.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Vn,Hn),t){for(let s=0,r=Vn.length;s<r;s+=2)Zs.bodyA=this.getBodyById(Vn[s]),Zs.bodyB=this.getBodyById(Vn[s+1]),this.dispatchEvent(Zs);Zs.bodyA=Zs.bodyB=null}if(e){for(let s=0,r=Hn.length;s<r;s+=2)Ks.bodyA=this.getBodyById(Hn[s]),Ks.bodyB=this.getBodyById(Hn[s+1]),this.dispatchEvent(Ks);Ks.bodyA=Ks.bodyB=null}Vn.length=Hn.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Vn,Hn),n){for(let s=0,r=Vn.length;s<r;s+=2){const a=this.getShapeById(Vn[s]),l=this.getShapeById(Vn[s+1]);Gn.shapeA=a,Gn.shapeB=l,a&&(Gn.bodyA=a.body),l&&(Gn.bodyB=l.body),this.dispatchEvent(Gn)}Gn.bodyA=Gn.bodyB=Gn.shapeA=Gn.shapeB=null}if(i){for(let s=0,r=Hn.length;s<r;s+=2){const a=this.getShapeById(Hn[s]),l=this.getShapeById(Hn[s+1]);Wn.shapeA=a,Wn.shapeB=l,a&&(Wn.bodyA=a.body),l&&(Wn.bodyB=l.body),this.dispatchEvent(Wn)}Wn.bodyA=Wn.bodyB=Wn.shapeA=Wn.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Qe;const xa=new Ce,Le=globalThis.performance||{};if(!Le.now){let o=Date.now();Le.timing&&Le.timing.navigationStart&&(o=Le.timing.navigationStart),Le.now=()=>Date.now()-o}new S;const xy={type:"postStep"},_y={type:"preStep"},$s={type:ut.COLLIDE_EVENT_NAME,body:null,contact:null},yy=[],My=[],wy=[],Sy=[],Vn=[],Hn=[],Zs={type:"beginContact",bodyA:null,bodyB:null},Ks={type:"endContact",bodyA:null,bodyB:null},Gn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Wn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Ju={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const by=new Cl(-1,1,1,-1,0,1);class Ey extends ge{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}}const Ty=new Ey;class Hl{constructor(t){this._mesh=new $(Ty,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,by)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Qu extends Bs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mi.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Hl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zh extends Bs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Ay extends Bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Cy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qu(Ju),this.copyPass.material.blending=Zn,this.clock=new ku}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zh!==void 0&&(r instanceof zh?n=!0:r instanceof Ay&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ry extends Bs{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Py={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ps extends Bs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(s,r,{type:Kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new yn(s,r,{type:Kn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new yn(s,r,{type:Kn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const a=Py;this.highPassUniforms=mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new it(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ju;this.copyUniforms=mi.clone(h.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new Ue,this.fsQuad=new Hl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ps.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ps.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ps.BlurDirectionX=new it(1,0);Ps.BlurDirectionY=new it(0,1);const Ly={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Iy extends Bs{constructor(){super();const t=Ly;this.uniforms=mi.clone(t.uniforms),this.material=new Wv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Hl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Dy extends Ru{constructor(){super();const t=new cn;t.deleteAttribute("uv");const e=new Se({side:ze}),n=new Se,i=new Ou(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new $(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new $(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new $(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new $(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new $(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new $(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new $(t,ls(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new $(t,ls(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new $(t,ls(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const v=new $(t,ls(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new $(t,ls(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new $(t,ls(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ls(o){const t=new Ue;return t.color.setScalar(o),t}class Ny{constructor(){this.ctx=null,this.muted=!1,this.gasNode=null,this.gasGain=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}_noiseBuffer(t=1){const e=this.ctx.sampleRate,n=Math.floor(e*t),i=this.ctx.createBuffer(1,n,e),s=i.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;return i}playGrappleShoot(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(980,t),e.frequency.exponentialRampToValueAtTime(2400,t+.08),e.frequency.exponentialRampToValueAtTime(420,t+.2),n.gain.setValueAtTime(.14,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.23);const i=this.ctx.createBufferSource();i.buffer=this._noiseBuffer(.2);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(3200,t),s.Q.value=1.4;const r=this.ctx.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(.001,t+.18),i.connect(s).connect(r).connect(this.ctx.destination),i.start(t)}playGrappleAttach(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(1600,t),e.frequency.exponentialRampToValueAtTime(320,t+.07),n.gain.setValueAtTime(.2,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.09)}setGasJet(t){if(!(!this.ctx||this.muted))if(t){if(!this.gasNode){const e=this.ctx.createBufferSource();e.buffer=this._noiseBuffer(1.5),e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=.7;const i=this.ctx.createGain();i.gain.value=.001,e.connect(n).connect(i).connect(this.ctx.destination),e.start(),this.gasNode=e,this.gasGain=i}this.gasGain.gain.setTargetAtTime(.11,this.ctx.currentTime,.04)}else this.gasGain&&this.gasGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05)}playBladeSlash(t=.5){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this._noiseBuffer(.24);const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(900+t*1200,e),i.frequency.exponentialRampToValueAtTime(3400,e+.09),i.frequency.exponentialRampToValueAtTime(600,e+.22),i.Q.value=2;const s=this.ctx.createGain();s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.23),n.connect(i).connect(s).connect(this.ctx.destination),n.start(e);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(2200+t*900,e),r.frequency.exponentialRampToValueAtTime(880,e+.14),a.gain.setValueAtTime(.08,e),a.gain.exponentialRampToValueAtTime(.001,e+.15),r.connect(a).connect(this.ctx.destination),r.start(e),r.stop(e+.16)}playHit(t=!1){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();if(n.type=t?"sawtooth":"triangle",n.frequency.setValueAtTime(t?620:280,e),n.frequency.exponentialRampToValueAtTime(t?90:70,e+(t?.25:.12)),i.gain.setValueAtTime(t?.34:.22,e),i.gain.exponentialRampToValueAtTime(.001,e+(t?.26:.13)),n.connect(i).connect(this.ctx.destination),n.start(e),n.stop(e+(t?.28:.14)),t){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(1320,e),s.frequency.exponentialRampToValueAtTime(1980,e+.16),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.22),s.connect(r).connect(this.ctx.destination),s.start(e),s.stop(e+.24)}}playRocketLaunch(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this._noiseBuffer(.45);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(2200,t),n.frequency.exponentialRampToValueAtTime(450,t+.42);const i=this.ctx.createGain();i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.44),e.connect(n).connect(i).connect(this.ctx.destination),e.start(t);const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(340,t),s.frequency.exponentialRampToValueAtTime(120,t+.3),r.gain.setValueAtTime(.12,t),r.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(r).connect(this.ctx.destination),s.start(t),s.stop(t+.33)}playBeep(t=1200){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="square",n.frequency.value=t,i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(.001,e+.06),n.connect(i).connect(this.ctx.destination),n.start(e),n.stop(e+.07)}playExplosion(t=1){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,n=.55*t,i=this.ctx.createBufferSource();i.buffer=this._noiseBuffer(n);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(900,e),s.frequency.exponentialRampToValueAtTime(60,e+n);const r=this.ctx.createGain();r.gain.setValueAtTime(Math.min(.45,.32*t),e),r.gain.exponentialRampToValueAtTime(.001,e+n),i.connect(s).connect(r).connect(this.ctx.destination),i.start(e);const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(120,e),a.frequency.exponentialRampToValueAtTime(28,e+n),l.gain.setValueAtTime(Math.min(.45,.35*t),e),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(l).connect(this.ctx.destination),a.start(e),a.stop(e+n+.02)}playCannonFire(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(180,t),e.frequency.exponentialRampToValueAtTime(36,t+.32),n.gain.setValueAtTime(.4,t),n.gain.exponentialRampToValueAtTime(.001,t+.35),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.36);const i=this.ctx.createBufferSource();i.buffer=this._noiseBuffer(.28);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=700;const r=this.ctx.createGain();r.gain.setValueAtTime(.28,t),r.gain.exponentialRampToValueAtTime(.001,t+.27),i.connect(s).connect(r).connect(this.ctx.destination),i.start(t)}playIceBurst(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime;[1400,2100,2850,3400].forEach((e,n)=>{const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t+n*.03),i.frequency.exponentialRampToValueAtTime(e*.65,t+.4+n*.03),s.gain.setValueAtTime(.1,t+n*.03),s.gain.exponentialRampToValueAtTime(.001,t+.45+n*.03),i.connect(s).connect(this.ctx.destination),i.start(t+n*.03),i.stop(t+.48+n*.03)})}playBossStomp(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(85,t),e.frequency.exponentialRampToValueAtTime(22,t+.55),n.gain.setValueAtTime(.48,t),n.gain.exponentialRampToValueAtTime(.001,t+.58),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.6)}playBossRoar(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),i=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",n.type="square",e.frequency.setValueAtTime(140,t),e.frequency.linearRampToValueAtTime(92,t+.9),n.frequency.setValueAtTime(145,t),n.frequency.linearRampToValueAtTime(86,t+.9),i.type="lowpass",i.frequency.setValueAtTime(650,t),i.frequency.linearRampToValueAtTime(220,t+.95),s.gain.setValueAtTime(.22,t),s.gain.exponentialRampToValueAtTime(.001,t+1),e.connect(i),n.connect(i),i.connect(s).connect(this.ctx.destination),e.start(t),n.start(t),e.stop(t+1.05),n.stop(t+1.05)}playLaserHum(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(240,t),e.frequency.linearRampToValueAtTime(480,t+.35),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.45),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.48)}playPlayerHurt(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(190,t),e.frequency.exponentialRampToValueAtTime(65,t+.28),n.gain.setValueAtTime(.32,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n).connect(this.ctx.destination),e.start(t),e.stop(t+.32)}playVictory(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.value=n,r.gain.setValueAtTime(.16,t+i*.14),r.gain.exponentialRampToValueAtTime(.001,t+i*.14+.55),s.connect(r).connect(this.ctx.destination),s.start(t+i*.14),s.stop(t+i*.14+.58)})}}const Dt=new Ny,Js=new C;function sn(o,t,e,n,i,s){const r=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Js.copy(t),Js[n]=0,Js.normalize();const c=.5*r/(r+a),h=1-Js.angleTo(o)/l;return Math.sign(Js[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Oh extends cn{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,m=new C,v=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),u[p+0]=sn(m,l,"z","y",s,n),u[p+1]=1-sn(m,l,"y","z",s,e);break;case 1:m.set(-1,0,0),u[p+0]=1-sn(m,l,"z","y",s,n),u[p+1]=1-sn(m,l,"y","z",s,e);break;case 2:m.set(0,1,0),u[p+0]=1-sn(m,l,"x","z",s,t),u[p+1]=sn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),u[p+0]=1-sn(m,l,"x","z",s,t),u[p+1]=1-sn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),u[p+0]=1-sn(m,l,"x","y",s,t),u[p+1]=1-sn(m,l,"y","x",s,e);break;case 5:m.set(0,0,-1),u[p+0]=sn(m,l,"x","y",s,t),u[p+1]=1-sn(m,l,"y","x",s,e);break}}}function ni(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,[e,e.getContext("2d")]}function Uy(){const[t,e]=ni(1024,1024);e.fillStyle="#9ea2ac",e.fillRect(0,0,1024,1024);const n=12;for(let s=0;s<1024;s+=n){const r=e.createLinearGradient(s,0,s+n,0);r.addColorStop(0,"#585c68"),r.addColorStop(.2,"#969aa6"),r.addColorStop(.5,"#c7cbd5"),r.addColorStop(.8,"#9a9ea9"),r.addColorStop(1,"#545864"),e.fillStyle=r,e.fillRect(s,0,n,1024),e.lineWidth=1;for(let a=0;a<1024;a+=9)e.strokeStyle="rgba(255,255,255,0.14)",e.beginPath(),e.moveTo(s+1.5,a),e.lineTo(s+n*.5,a+4.5),e.lineTo(s+n-1.5,a),e.stroke()}const i=new un(t);return i.wrapS=i.wrapT=ti,i.repeat.set(4.5,3.5),i.colorSpace=me,i.anisotropy=8,{map:i}}function Fy(){const[o,t]=ni(512,512),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#dcd0be"),e.addColorStop(.68,"#cbbca6"),e.addColorStop(.69,"#3d281c"),e.addColorStop(1,"#2a1b13"),t.fillStyle=e,t.fillRect(0,0,512,512),t.strokeStyle="#1c110b",t.lineWidth=2;for(let r=0;r<512;r+=16)t.beginPath(),t.moveTo(r,352),t.lineTo(r,512),t.stroke();const n=(r,a,l,c)=>{t.fillStyle="#362218",t.fillRect(r,a,l,c),t.fillStyle="#523526",t.fillRect(r+2,a+2,Math.max(2,l-4),Math.min(5,c-4)),t.strokeStyle="#140c08",t.lineWidth=2.5,t.strokeRect(r,a,l,c)};n(0,0,512,22),n(0,240,512,22),n(0,348,512,16),n(0,494,512,18),n(0,0,20,512),n(246,0,20,512),n(494,0,18,512);const i=[[48,44,170,174,!0],[294,44,170,174,!0],[48,272,170,68,!1],[294,272,170,68,!0]];for(const[r,a,l,c,h]of i){const d=t.createRadialGradient(r+l*.5,a+c*.55,8,r+l*.5,a+c*.5,l*.78);h?(d.addColorStop(0,"#fff2b8"),d.addColorStop(.45,"#ffbe5c"),d.addColorStop(1,"#b85a24")):(d.addColorStop(0,"#465878"),d.addColorStop(1,"#1e2638")),t.fillStyle=d,t.fillRect(r,a,l,c),t.strokeStyle="#291810",t.lineWidth=3.5,t.strokeRect(r,a,l,c),t.lineWidth=2;for(let u=r+28;u<r+l;u+=28)t.beginPath(),t.moveTo(u,a),t.lineTo(u,a+c),t.stroke();for(let u=a+28;u<a+c;u+=28)t.beginPath(),t.moveTo(r,u),t.lineTo(r+l,u),t.stroke()}const s=new un(o);return s.wrapS=s.wrapT=ti,s.colorSpace=me,s.anisotropy=8,{map:s}}function By(){const[o,t]=ni(512,512);t.fillStyle="#242330",t.fillRect(0,0,512,512);const e=10,n=512/e;for(let s=0;s<e;s++){const r=s*n;for(let a=0;a<5;a++){const c=(a*102.4+(s%2?51.2:0))%512,h=112+Math.floor(Math.random()*32),d=t.createLinearGradient(c,r,c,r+n);d.addColorStop(0,`rgb(${h+12}, ${h+14}, ${h+26})`),d.addColorStop(1,`rgb(${h-18}, ${h-16}, ${h-6})`),t.fillStyle=d,t.beginPath(),t.roundRect(c+3,r+3,102.4-6,n-6,4),t.fill(),t.fillStyle="rgba(200,220,255,0.16)",t.fillRect(c+5,r+4,102.4-10,3)}}const i=new un(o);return i.wrapS=i.wrapT=ti,i.repeat.set(12,4),i.colorSpace=me,i.anisotropy=8,{map:i}}function zy(){const[o,t]=ni(512,512);t.fillStyle="#181c28",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=28)for(let i=0;i<512;i+=36){const s=n/28%2===0?0:18,r=(i+s)%512,a=52+Math.floor(Math.random()*18),l=t.createLinearGradient(r,n,r+34,n+26);l.addColorStop(0,`rgb(${a+24},${a+32},${a+52})`),l.addColorStop(.55,`rgb(${a},${a+6},${a+20})`),l.addColorStop(1,`rgb(${a-22},${a-20},${a-10})`),t.fillStyle=l,t.beginPath(),t.roundRect(r+2,n+2,32,24,[3,3,9,9]),t.fill(),t.fillStyle="rgba(180,215,255,0.22)",t.fillRect(r+8,n+4,8,20)}const e=new un(o);return e.wrapS=e.wrapT=ti,e.repeat.set(3,3),e.colorSpace=me,e.anisotropy=8,{map:e}}function Oy(){const[o,t]=ni(512,512);t.fillStyle="#2d2d3d",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=32)for(let i=0;i<512;i+=64){const s=n/32%2*32,r=(i+s)%512,a=88+Math.floor(Math.random()*24),l=t.createLinearGradient(r,n,r,n+30);l.addColorStop(0,`rgb(${a+8}, ${a+8}, ${a+20})`),l.addColorStop(1,`rgb(${a-8}, ${a-8}, ${a+4})`),t.fillStyle=l,t.beginPath(),t.roundRect(r+2,n+2,60,28,4),t.fill(),t.fillStyle="rgba(195,215,255,0.12)",t.fillRect(r+5,n+3,52,3)}const e=new un(o);return e.wrapS=e.wrapT=ti,e.repeat.set(28,28),e.colorSpace=me,e.anisotropy=8,{map:e}}function td(){const[o,t]=ni(512,512),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#1a5c47"),e.addColorStop(.7,"#134234"),e.addColorStop(1,"#0d2b22"),t.fillStyle=e,t.fillRect(0,0,512,512);const n=32;for(let r=384;r<488;r+=n)for(let a=0;a<512;a+=n){const l=(a/n+r/n)%2===0;t.fillStyle=l?"#12151c":"#2ee0a8",t.fillRect(a,r,n,n)}t.strokeStyle="#f0c868",t.lineWidth=8,t.beginPath(),t.moveTo(0,384),t.lineTo(512,384),t.moveTo(0,488),t.lineTo(512,488),t.stroke(),t.save(),t.translate(256,195),t.strokeStyle="rgba(240,200,104,0.45)",t.lineWidth=3,t.beginPath(),t.arc(0,0,96,0,Math.PI*2),t.stroke();const i=(r,a,l)=>{t.save(),t.translate(r,0),t.scale(a,1),t.fillStyle=l,t.strokeStyle="#0d1824",t.lineWidth=3;for(let c=0;c<6;c++)t.beginPath(),t.ellipse(28+c*8,-46+c*20,48-c*4,10,-.35+c*.12,0,Math.PI*2),t.fill(),t.stroke();t.restore()};i(-6,-1,"#2d7ce0"),i(6,1,"#2d7ce0"),i(-2,-1,"#ffffff"),i(2,1,"#ffffff"),t.restore();const s=new un(o);return s.colorSpace=me,s.anisotropy=8,s}function ky(){const[o,t]=ni(512,512);t.clearRect(0,0,512,512),t.save(),t.translate(256,256),t.strokeStyle="#ff385c",t.shadowColor="#ff1e44",t.shadowBlur=14,t.lineWidth=6,t.beginPath(),t.arc(0,0,232,0,Math.PI*2),t.stroke(),t.lineWidth=3,t.beginPath(),t.arc(0,0,212,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,128,0,Math.PI*2),t.stroke();for(let n=0;n<2;n++)t.save(),t.rotate(n*Math.PI/4),t.lineWidth=4.5,t.strokeRect(-148,-148,296,296),t.restore();for(let n=0;n<16;n++)t.save(),t.rotate(n*Math.PI/8),t.lineWidth=3,t.beginPath(),t.moveTo(0,-212),t.lineTo(0,-232),t.stroke(),t.fillStyle="#ff9cb0",t.beginPath(),t.arc(0,-172,5,0,Math.PI*2),t.fill(),t.restore();t.restore();const e=new un(o);return e.colorSpace=me,e}function _s(o="glow"){const[t,e]=ni(128,128);if(o==="petal"){e.save(),e.translate(64,64);const i=e.createRadialGradient(0,0,4,0,0,54);i.addColorStop(0,"rgba(255,235,255,1)"),i.addColorStop(.55,"rgba(215,155,255,0.88)"),i.addColorStop(1,"rgba(170,100,255,0)"),e.fillStyle=i,e.beginPath(),e.ellipse(0,0,46,24,.4,0,Math.PI*2),e.fill(),e.restore()}else{const i=e.createRadialGradient(64,64,2,64,64,62);o==="glow"?(i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.28,"rgba(255,255,255,0.88)"),i.addColorStop(.62,"rgba(255,255,255,0.22)"),i.addColorStop(1,"rgba(255,255,255,0)")):(i.addColorStop(0,"rgba(255,255,255,0.85)"),i.addColorStop(.5,"rgba(245,248,255,0.52)"),i.addColorStop(.82,"rgba(225,232,248,0.12)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128)}const n=new un(t);return n.colorSpace=me,n}function kh(){const[o,t]=ni(512,512);t.clearRect(0,0,512,512);for(let i=0;i<48;i++){const s=30+Math.random()*452,r=18+Math.random()*88;t.save(),t.translate(s,r),t.rotate((Math.random()-.5)*1.4),t.fillStyle=i%2===0?"#244236":"#325944",t.beginPath(),t.ellipse(0,0,24,9,0,0,Math.PI*2),t.fill(),t.restore()}const e=11;for(let i=0;i<e;i++){const s=34+i/(e-1)*444+(Math.random()-.5)*14,r=270+Math.sin(i*1.7)*95+i%2*55;t.strokeStyle="rgba(72, 52, 88, 0.55)",t.lineWidth=2,t.beginPath(),t.moveTo(s,45),t.quadraticCurveTo(s+Math.sin(i)*10,45+r*.5,s,45+r),t.stroke();const a=28;for(let l=0;l<a;l++){const c=l/(a-1),h=52+c*r,d=(1-c*.82)*24,u=Math.max(1,Math.round((1-c*.7)*5));for(let f=0;f<u;f++){const m=s+(Math.random()-.5)*d*2,v=h+(Math.random()-.5)*10,g=(1-c*.45)*(7.5+Math.random()*4.5),p=Math.round(175+c*78+(Math.random()-.5)*18),x=Math.round(105+c*125+(Math.random()-.5)*18),y=Math.round(245+c*10);t.fillStyle=`rgba(${Math.min(255,p)}, ${Math.min(255,x)}, ${Math.min(255,y)}, 0.95)`,t.beginPath(),t.ellipse(m,v,g*.9,g*1.15,(Math.random()-.5)*.6,0,Math.PI*2),t.fill()}}}const n=new un(o);return n.colorSpace=me,n.anisotropy=8,n}const mo=new C(.52,.56,.65).normalize(),Gl=new C(-.62,.28,.73).normalize();async function cs(o){const e=await(await fetch(o)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),s=i===1397442894,r=i===843600717,a=n.getUint32(4,!0),l=n.getUint32(8,!0);let c=12;const h=new Float32Array(e,c,a*3);c+=a*12;const d=new Float32Array(e,c,a*3);c+=a*12;const u=new Float32Array(e,c,a*2);c+=a*8;const f=new Float32Array(e,c,a*4);c+=a*16;let m=null,v=null;s&&(m=new Uint16Array(e,c,a*4),c+=a*8,c+=(4-c%4)%4,v=new Float32Array(e,c,a*4),c+=a*16);let g=null,p=null;r&&(g=new Float32Array(e,c,a*2),c+=a*8,p=new Float32Array(e,c,a*4),c+=a*16);const x=new Uint32Array(e,c,l),y=new ge;return y.setAttribute("position",new le(h,3)),y.setAttribute("normal",new le(d,3)),y.setAttribute("uv",new le(u,2)),y.setAttribute("aZoneColor",new le(f,4)),s&&(y.setAttribute("skinIndex",new le(m,4)),y.setAttribute("skinWeight",new le(v,4))),r&&(y.setAttribute("aUv2",new le(g,2)),y.setAttribute("tangent",new le(p,4))),y.setIndex(new le(x,1)),y.computeBoundingSphere(),y}function ee({color:o=16777215,map:t=null,shadowTint:e=4538982,rimColor:n=16754773,coolRimColor:i=8308991,rimPower:s=3,rimStrength:r=.72,emissive:a=0,emissiveIntensity:l=0,skinSoftness:c=!1,hairSheen:h=!1,useZoneColor:d=!1,alphaCutout:u=0,inkCrease:f=.24,side:m=Qn,ribIntensity:v=0,ribFreq:g=48}={}){return new ye({side:m,fog:!0,transparent:!1,uniforms:mi.merge([lt.fog,{uColor:{value:new Mt(o)},uMap:{value:t},uHasMap:{value:t?1:0},uSunDir:{value:mo.clone()},uWarmDir:{value:Gl.clone()},uShadowTint:{value:new Mt(e)},uRimColor:{value:new Mt(n)},uCoolRimColor:{value:new Mt(i)},uRimPower:{value:s},uRimStrength:{value:r},uEmissive:{value:new Mt(a)},uEmissiveIntensity:{value:l},uSkinSoftness:{value:c?1:0},uHairSheen:{value:h?1:0},uUseZoneColor:{value:d?1:0},uAlphaCutout:{value:u},uInkCrease:{value:f},uRibIntensity:{value:v},uRibFreq:{value:g}}]),vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      #include <fog_pars_vertex>
      attribute vec4 aZoneColor;
      uniform float uUseZoneColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZoneColor;

      void main() {
        vUv = uv;
        vZoneColor = uUseZoneColor > 0.5 ? aZoneColor : vec4(1.0, 1.0, 1.0, 1.0);

        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>

        #include <begin_vertex>
        #include <skinning_vertex>

        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * objectNormal);

        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uSunDir;
      uniform vec3 uWarmDir;
      uniform vec3 uShadowTint;
      uniform vec3 uRimColor;
      uniform vec3 uCoolRimColor;
      uniform float uRimPower;
      uniform float uRimStrength;
      uniform vec3 uEmissive;
      uniform float uEmissiveIntensity;
      uniform float uSkinSoftness;
      uniform float uHairSheen;
      uniform float uUseZoneColor;
      uniform float uAlphaCutout;
      uniform float uInkCrease;
      uniform float uRibIntensity;
      uniform float uRibFreq;

      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZoneColor;

      void main() {
        vec4 texCol = uHasMap > 0.5 ? texture2D(uMap, vUv) : vec4(1.0);
        if (uAlphaCutout > 0.01 && texCol.a < uAlphaCutout) discard;

        // vZoneColor.a = knitMask (1.0 uses knit texture, 0.0 uses smooth vertex zone color for hands/legs/boots!)
        vec3 surfTex = mix(vec3(1.0), texCol.rgb, vZoneColor.a);
        vec3 base = surfTex * vZoneColor.rgb * uColor;

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 W = normalize(uWarmDir);

        float rib = 0.0;
        if (uRibIntensity > 0.001) {
          rib = -cos(vUv.x * 6.283185 * uRibFreq) * uRibIntensity * vZoneColor.a;
          // Fade the ribs out once they get finer than a couple of pixels (no moire at distance)
          rib *= 1.0 - smoothstep(0.22, 0.55, fwidth(vUv.x * uRibFreq));
        }

        float ndl = dot(N, L) + rib * 0.28;
        float ndv = max(dot(N, V), 0.0);

        float lit1, lit2, subBand;
        if (uSkinSoftness > 0.5) {
          lit1 = smoothstep(-0.28, 0.14, ndl);
          lit2 = smoothstep(0.48, 0.72, ndl);
          subBand = smoothstep(-0.28, -0.02, ndl) * (1.0 - smoothstep(-0.02, 0.18, ndl));
        } else {
          lit1 = smoothstep(-0.06, 0.04, ndl);
          lit2 = smoothstep(0.52, 0.62, ndl);
          subBand = smoothstep(-0.08, -0.01, ndl) * (1.0 - smoothstep(-0.01, 0.06, ndl));
        }

        vec3 shadowCol = base * mix(uShadowTint, vec3(0.84, 0.78, 0.86), uSkinSoftness * 0.62);
        vec3 midCol = base * vec3(1.03, 1.00, 0.98);
        vec3 hiCol = base * vec3(1.15, 1.11, 1.06);

        vec3 col = mix(shadowCol, midCol, lit1);
        col = mix(col, hiCol, lit2 * 0.5);

        col += base * vec3(0.26, 0.08, 0.06) * subBand * (0.55 + uSkinSoftness * 0.45);
        col *= (1.0 + rib * 0.24);

        if (uHairSheen > 0.5) {
          vec3 H = normalize(L + V);
          float spec = smoothstep(0.88, 0.95, dot(N, H));
          col += vec3(0.32, 0.38, 0.55) * spec * 0.4 * (0.6 + 0.4 * texCol.r);
        }

        float fresnel = smoothstep(0.32, 0.88, pow(1.0 - ndv, uRimPower * 0.72));
        float warmSide = clamp(dot(N, W) * 0.5 + 0.5, 0.0, 1.0);
        float coolSide = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
        col += uRimColor * fresnel * warmSide * uRimStrength * 0.78;
        col += uCoolRimColor * fresnel * coolSide * uRimStrength * 0.52;

        float inkEdge = smoothstep(0.18, 0.03, ndv) * uInkCrease * (1.0 - uSkinSoftness * 0.5);
        col = mix(col, col * 0.22, inkEdge);

        col += uEmissive * uEmissiveIntensity;

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `})}function _e(o,t=.035,e=1117464){const n=new ye({side:ze,uniforms:{uThickness:{value:t},uColor:{value:new Mt(e)}},vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      uniform float uThickness;
      void main() {
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        transformed += normalize(objectNormal) * uThickness;
        #include <skinning_vertex>
        #include <project_vertex>
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `});if(o.isSkinnedMesh){const s=new Lu(o.geometry,n);return s.name="__anime_outline__",s.renderOrder=-1,s.frustumCulled=!1,s.bind(o.skeleton,o.bindMatrix),o.parent.add(s),s}const i=new $(o.geometry,n);return i.name="__anime_outline__",i.renderOrder=-1,o.add(i),i}class lr{constructor(t,e=28,n=.45,i=3725055,s=.92){this.scene=t,this.maxSegments=e,this.width=n,this.points=[];const r=e*2;this.positions=new Float32Array(r*3),this.uvs=new Float32Array(r*2);const a=[];for(let l=0;l<e-1;l++){const c=l*2,h=c+1,d=c+2,u=c+3;a.push(c,h,d,h,u,d)}this.geo=new ge,this.geo.setAttribute("position",new le(this.positions,3)),this.geo.setAttribute("uv",new le(this.uvs,2)),this.geo.setIndex(a),this.mat=new ye({side:Te,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Mt(i)},uSecondary:{value:new Mt(874680)},uOpacity:{value:s},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform vec3 uSecondary;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

        void main() {
          float along = vUv.x;
          float across = abs(vUv.y - 0.5) * 2.0;

          float n = noise(vec2(along * 7.0 - uTime * 9.0, vUv.y * 4.5)) * 0.65
                  + noise(vec2(along * 15.0 - uTime * 16.0, vUv.y * 9.0)) * 0.35;

          float waveEdge = across + (n - 0.5) * 0.52 * (1.2 - along * 0.4);
          if (waveEdge > 0.95) discard;

          vec3 col = mix(uSecondary, uColor, smoothstep(0.75, 0.25, waveEdge));
          float foam = smoothstep(0.32, 0.06, waveEdge) + smoothstep(0.84, 0.94, waveEdge) * 0.85;
          col = mix(col, vec3(1.0, 0.99, 0.95), clamp(foam, 0.0, 1.0));
          float inkBorder = smoothstep(0.86, 0.95, waveEdge);
          col = mix(col, vec3(0.06, 0.05, 0.10), inkBorder * 0.85);

          float alpha = smoothstep(0.0, 0.22, along) * (1.0 - smoothstep(0.88, 0.96, waveEdge)) * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.mesh=new $(this.geo,this.mat),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}setColor(t,e=1068712){this.mat.uniforms.uColor.value.setHex(t),this.mat.uniforms.uSecondary.value.setHex(e)}pushPoint(t,e,n=!0,i=0){this.mat.uniforms.uTime.value=i,n?(this.points.unshift({pos:t.clone(),side:e.clone().normalize()}),this.points.length>this.maxSegments&&this.points.pop()):this.points.length>0&&this.points.pop();const s=this.points.length;if(s<2){this.mesh.visible=!1;return}this.mesh.visible=!0;for(let r=0;r<this.maxSegments;r++){const a=Math.min(r,s-1),l=this.points[a],c=r<s?1-a/Math.max(1,s-1):0,h=this.width*.5*(.25+.75*Math.sin(c*Math.PI*.85)),d=l.pos.clone().addScaledVector(l.side,h),u=l.pos.clone().addScaledVector(l.side,-h),f=r*2;this.positions[f*3]=d.x,this.positions[f*3+1]=d.y,this.positions[f*3+2]=d.z,this.positions[(f+1)*3]=u.x,this.positions[(f+1)*3+1]=u.y,this.positions[(f+1)*3+2]=u.z,this.uvs[f*2]=c,this.uvs[f*2+1]=0,this.uvs[(f+1)*2]=c,this.uvs[(f+1)*2+1]=1}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0}}function Qs(o,t,e){const s=[],r=[],a=[];for(let c=0;c<=18;c++){const h=c/18,d=Math.abs(h-.5)*2;for(let u=0;u<=18;u++){const f=u/18,m=Math.abs(f-.5)*2,v=Math.max(0,(d-.42)/.58),g=Math.min(1,Math.max(m,v)),p=Math.pow(Math.max(0,1-g),1.42),x=m*d,y=Math.pow(x,2.2)*t*.48,_=(f-.5)*o*(1+x*.06),R=(h-.5)*e*(1+x*.06),b=p*t+y;s.push(_,b,R),r.push(f*2.5,h*2.5)}}for(let c=0;c<18;c++)for(let h=0;h<18;h++){const d=c*19+h,u=d+18+1,f=u+1,m=d+1;a.push(d,u,m,u,f,m)}const l=new ge;return l.setAttribute("position",new Ht(s,3)),l.setAttribute("uv",new Ht(r,2)),l.setIndex(a),l.computeVertexNormals(),l}function Vy(o=.78,t=1.72){const e=[];for(let i=0;i<=12;i++){const s=i/12,r=(s-.5)*t,a=1-Math.pow((s-.5)*2,2)*.18;e.push(new it(o*a,r))}return new Sr(e,20)}function Hy(o=1,t=1){const e=new hn(o,22,16),n=e.attributes.position;for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),a=n.getZ(i);const l=1+Math.sin(s*2.3+t)*.14+Math.cos(r*3.1+t*1.7)*.1+Math.sin(a*2.7-t)*.12;n.setXYZ(i,s*l*1.15,r*l*.72,a*l)}return e.computeVertexNormals(),e}class Gy{constructor(t,e){this.scene=t,this.world=e,this.grappleTargets=[],this.dynamicBodies=[],this.supplyStations=[],this.banners=[],this.lanterns=[],this.foliageCards=[],this.clouds=[],this.godRays=[],this.arenaRadius=82,this.groundMat=new Fi("ground"),this.crateMat=new Fi("crate"),this.playerMat=new Fi("player"),this.world.addContactMaterial(new Ui(this.groundMat,this.crateMat,{friction:.55,restitution:.18})),this.world.addContactMaterial(new Ui(this.crateMat,this.crateMat,{friction:.5,restitution:.2})),this.world.addContactMaterial(new Ui(this.groundMat,this.playerMat,{friction:.05,restitution:0})),this.stoneTex=Fy(),this.wallTex=By(),this.roofTex=zy(),this.groundTex=Oy(),this.bannerTex=td(),this.wisteriaTex=typeof kh=="function"?kh():_s("petal"),this._buildUfotableTwilightSkyAndMoon(),this._buildAnimeCumulusClouds(),this._buildVolumetricMoonRays(),this._buildWisteriaPetalsAndEmbers(),this._buildGround(),this._buildCastleRamparts(),this._buildCityDistrict(),this._buildOrganicWisteriaAndLanternPlaza(),this._buildSculptedDynamicProps(),this._buildWisteriaSupplyShrines()}_buildUfotableTwilightSkyAndMoon(){this.scene.background=new Mt(2040386),this.scene.fog=new Pl(2632012,.003);const t=new hn(380,40,28),e=new ye({side:ze,depthWrite:!1,uniforms:{moonDir:{value:mo.clone()},zenithColor:{value:new Mt(724518)},midSkyColor:{value:new Mt(2239582)},twilightViolet:{value:new Mt(6043240)},horizonGlow:{value:new Mt(13130312)}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 moonDir;
        uniform vec3 zenithColor;
        uniform vec3 midSkyColor;
        uniform vec3 twilightViolet;
        uniform vec3 horizonGlow;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 sky = mix(horizonGlow, twilightViolet, smoothstep(0.0, 0.14, h));
          sky = mix(sky, midSkyColor, smoothstep(0.12, 0.44, h));
          sky = mix(sky, zenithColor, smoothstep(0.38, 0.92, h));

          if (h > 0.25) {
            vec2 suv = floor(vDir.xz / (vDir.y + 0.15) * 95.0);
            float star = step(0.992, hash(suv));
            sky += vec3(0.85, 0.92, 1.0) * star * smoothstep(0.25, 0.65, h) * 0.85;
          }

          float moonDot = max(dot(vDir, moonDir), 0.0);
          sky += vec3(0.42, 0.62, 1.0) * pow(moonDot, 9.0) * 0.48;
          float moonDisc = smoothstep(0.9935, 0.9948, moonDot);
          float crater = noise(vDir.xy * 36.0) * 0.12;
          sky = mix(sky, vec3(1.0, 0.98, 0.90) * (1.08 - crater), moonDisc);

          gl_FragColor = vec4(sky, 1.0);
        }
      `});this.scene.add(new $(t,e));const n=new $v(13163775,6044744,1.15);n.position.set(0,90,0),this.scene.add(n);const i=new mh(14478079,1.75);i.position.copy(mo).multiplyScalar(155),i.castShadow=!0,i.shadow.mapSize.width=2048,i.shadow.mapSize.height=2048,i.shadow.camera.near=15,i.shadow.camera.far=310;const s=105;i.shadow.camera.left=-s,i.shadow.camera.right=s,i.shadow.camera.top=s,i.shadow.camera.bottom=-s,i.shadow.bias=-4e-4,i.shadow.normalBias=.04,this.scene.add(i);const r=new mh(16752213,.95);r.position.set(-75,38,65),this.scene.add(r)}_buildAnimeCumulusClouds(){const t=_s("smoke"),e=16;for(let n=0;n<e;n++){const i=n/e*Math.PI*2+Math.random()*.25,s=165+Math.random()*65,r=new ve;r.position.set(Math.cos(i)*s,62+Math.random()*38,Math.sin(i)*s);for(let a=0;a<4;a++){const l=new wr({map:t,color:a===0?7043252:3883640,transparent:!0,opacity:.32,depthWrite:!1}),c=new Ll(l);c.scale.set(58+Math.random()*28,22+Math.random()*12,1),c.position.set((a-1.5)*18,(Math.random()-.5)*8,(Math.random()-.5)*10),r.add(c)}this.scene.add(r),this.clouds.push({group:r,angle:i,dist:s,speed:.004+Math.random()*.005})}}_buildVolumetricMoonRays(){const t=new ye({transparent:!0,depthWrite:!1,blending:rn,side:Te,uniforms:{uColor:{value:new Mt(10079487)},uOpacity:{value:.08}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float edgeX = sin(vUv.x * 3.14159265);
          float fadeY = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.2, vUv.y);
          float alpha = pow(edgeX, 1.8) * fadeY * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),e=new Rn(18,125),n=[[25,42,18],[-18,46,5],[10,44,-22],[-32,42,-14],[38,45,-18]];for(let i=0;i<n.length;i++){const s=new $(e,t.clone());s.position.set(...n[i]),s.rotation.z=.52,s.rotation.y=.45+i*.2,this.scene.add(s),this.godRays.push({mesh:s,phase:i*1.1})}}_buildWisteriaPetalsAndEmbers(){const t=(e,n,i,s,r)=>{const a=new Float32Array(e*3),l=new Float32Array(e);for(let u=0;u<e;u++)a[u*3]=(Math.random()-.5)*145,a[u*3+1]=1+Math.random()*40,a[u*3+2]=(Math.random()-.5)*145,l[u]=(.8+Math.random()*1.8)*r;const c=new ge;c.setAttribute("position",new le(a,3));const h=new Du({map:_s(n),color:i,size:s,transparent:!0,opacity:.78,blending:rn,depthWrite:!1}),d=new Lv(c,h);return this.scene.add(d),{pts:d,speeds:l}};this.emberField=t(220,"glow",16755268,.78,1),this.petalField=t(200,"petal",14461183,.95,-.85)}_buildGround(){const t=new Rn(220,220),e=new Se({map:this.groundTex.map,roughness:.85,metalness:.08}),n=new $(t,e);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n);const i=new ut({mass:0,material:this.groundMat,shape:new Qx});i.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(i);const s=new Se({color:5395568,roughness:.8});for(const[r,a]of[[12,13],[24,25.2],[34,34.6]]){const l=new $(new Rs(r,a,64),s);l.rotation.x=-Math.PI/2,l.position.y=.04,l.receiveShadow=!0,this.scene.add(l)}}_buildCastleRamparts(){const t=ee({map:this.wallTex.map,shadowTint:1973300,rimColor:16750933,coolRimColor:9226495,rimStrength:.42}),e=ee({color:14341320,shadowTint:5131890,rimColor:16758903,coolRimColor:10081535,rimStrength:.45}),n=ee({map:this.roofTex.map,shadowTint:1448236,rimColor:16755292,coolRimColor:10081535,rimStrength:.62,side:Te}),i=ee({color:3875608,shadowTint:1576468,rimStrength:.4}),s=ee({map:this.bannerTex,shadowTint:1913912,rimColor:16763e3,rimStrength:.5,side:Te}),r=this.arenaRadius,a=52,l=8,c=r*2+l,h=[{pos:[0,a/2,-r-l/2],size:[c,a,l],rotY:0},{pos:[0,a/2,r+l/2],size:[c,a,l],rotY:Math.PI},{pos:[-r-l/2,a/2,0],size:[l,a,c],rotY:Math.PI/2},{pos:[r+l/2,a/2,0],size:[l,a,c],rotY:-Math.PI/2}];for(const d of h){const u=new ut({mass:0,material:this.groundMat,shape:new fo(new S(d.size[0]/2,d.size[1]/2,d.size[2]/2))});u.position.set(...d.pos),this.world.addBody(u);const f=new ve;f.position.set(d.pos[0],0,d.pos[2]),f.rotation.y=d.rotY;const m=c,v=new we(7.2,11.8,36,4,1);v.rotateY(Math.PI/4),v.scale(m/10,1,1);const g=new $(v,t);g.position.y=18,g.receiveShadow=!0,g.userData.grappleable=!0,f.add(g),this.grappleTargets.push(g);const p=new $(new cn(m,11,8.5),e);p.position.y=41.5,p.userData.grappleable=!0,f.add(p),this.grappleTargets.push(p);const x=new $(new cn(m+.2,1.1,8.9),i);x.position.y=36.2,f.add(x);const y=new $(Qs(12.5,4.2,m+2),n);y.rotation.y=Math.PI/2,y.position.y=47,y.userData.grappleable=!0,f.add(y),this.grappleTargets.push(y),this.scene.add(f)}for(let d=-2;d<=2;d++){const u=d*30,f=[{p:[u,0,-r+2.5],ry:0},{p:[u,0,r-2.5],ry:Math.PI},{p:[-r+2.5,0,u],ry:Math.PI/2},{p:[r-2.5,0,u],ry:-Math.PI/2}];for(const m of f){const v=new $(new we(1.6,2.2,46,16),i);if(v.position.set(m.p[0],23,m.p[2]),v.castShadow=!0,v.userData.grappleable=!0,_e(v,.06,1050636),this.scene.add(v),this.grappleTargets.push(v),Math.abs(d)===1){const g=new Rn(4.2,12,4,10),p=new $(g,s),x=new C(Math.sin(m.ry),0,Math.cos(m.ry));p.position.set(m.p[0]+x.x*2.1,33,m.p[2]+x.z*2.1),p.rotation.y=m.ry,this.scene.add(p),this.banners.push({mesh:p,basePos:g.attributes.position.array.slice(),phase:Math.random()*6})}}}}_addBuilding(t,e,n,i,s,r=!1){const a=this.stoneTex.map.clone();a.needsUpdate=!0,a.repeat.set(Math.max(1,Math.round(n/7)),Math.max(1,Math.round(i/7)));const l=ee({map:a,shadowTint:3880274,rimColor:16755285,coolRimColor:9226495,rimStrength:.45}),c=ee({color:4335130,shadowTint:1839126,rimColor:16755285,rimStrength:.45}),h=ee({color:5658226,shadowTint:2499642,rimStrength:.35}),d=ee({map:this.roofTex.map,shadowTint:1448236,rimColor:16755292,coolRimColor:10081535,rimStrength:.62,side:Te}),u=new $(new cn(n-.5,i,s-.5),l);u.position.set(t,i/2,e),u.castShadow=!0,u.receiveShadow=!0,u.userData.grappleable=!0,this.scene.add(u),this.grappleTargets.push(u);const f=[[-n/2,-s/2],[n/2,-s/2],[-n/2,s/2],[n/2,s/2],[0,-s/2],[0,s/2],[-n/2,0],[n/2,0]];for(const[b,E]of f){const P=new $(new we(.34,.38,i+.2,12),c);P.position.set(t+b,i/2,e+E),P.castShadow=!0,_e(P,.03,1050636),this.scene.add(P)}const m=new $(new Oh(n+1.8,2.6,s+1.8,3,.35),h);m.position.set(t,1.3,e),m.receiveShadow=!0,_e(m,.05,1051672),this.scene.add(m);const v=Math.min(i-4.2,9.5),g=new $(Qs(n+4,2.4,s+4),d);g.position.set(t,v,e),_e(g,.06,790042),this.scene.add(g);const p=new $(new Oh(n+2.4,.38,s+2.4,2,.12),c);p.position.set(t,v+2.2,e),this.scene.add(p);const x=new $(new Mn(Math.max(n,s)*.56,.1,6,4),c);x.rotation.x=Math.PI/2,x.rotation.z=Math.PI/4,x.scale.set((n+2.2)/Math.max(n,s),(s+2.2)/Math.max(n,s),1),x.position.set(t,v+3.15,e),this.scene.add(x);const y=new Se({color:16733491,emissive:16739106,emissiveIntensity:2.2,roughness:.3});for(const[b,E]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const P=t+b*(n*.5+1.5),w=e+E*(s*.5+1.5),M=new $(new hn(.42,12,10),y);M.scale.set(.85,1.25,.85),M.position.set(P,v-.35,w),this.scene.add(M),this.lanterns.push({mesh:M,baseX:P,phase:P*.3+w*.2})}const _=new ut({mass:0,material:this.groundMat,shape:new fo(new S(n/2,i/2,s/2))});_.position.set(t,i/2,e),this.world.addBody(_);const R=new Se({color:16769140,emissive:16755234,emissiveIntensity:1.8,metalness:.8,roughness:.2});if(r){for(let E=0;E<2;E++){const P=1-E*.24,w=i+E*5.6,M=new $(new cn((n-.4)*P,5.2,(s-.4)*P),l);M.position.set(t,w+2.6,e),M.userData.grappleable=!0,this.scene.add(M),this.grappleTargets.push(M);const L=new $(Qs((n+4.8)*P,4,(s+4.8)*P),d);L.position.set(t,w+4.8,e),L.userData.grappleable=!0,_e(L,.07,790042),this.scene.add(L),this.grappleTargets.push(L)}const b=new $(new we(.08,.28,6.6,12),R);b.position.set(t,i+16.8,e),this.scene.add(b);for(let E=0;E<5;E++){const P=new $(new Mn(.42-E*.05,.04,6,16),R);P.rotation.x=Math.PI/2,P.position.set(t,i+14.8+E*.85,e),this.scene.add(P)}}else{const b=Math.min(n,s)*.46,E=new $(Qs(n+4.2,b,s+4.2),d);E.position.set(t,i-.1,e),E.castShadow=!0,E.receiveShadow=!0,E.userData.grappleable=!0,_e(E,.08,790042),this.scene.add(E),this.grappleTargets.push(E);const P=n>=s,w=(P?n:s)*.52,M=new $(new we(.28,.28,w,12),R);M.rotation.z=P?Math.PI/2:0,M.rotation.x=P?0:Math.PI/2,M.position.set(t,i+b+.05,e),this.scene.add(M)}}_buildCityDistrict(){const e=[[46,46],[-46,46],[46,-46],[-46,-46]];for(const[i,s]of e)this._addBuilding(i,s,9.5,28,9.5,!0);const n=[[0,-52,16,18,12],[26,-54,14,22,12],[-26,-54,14,20,12],[0,56,16,17,12],[25,56,13,23,11],[-25,56,13,19,11],[54,0,12,24,16],[56,24,12,17,13],[56,-24,12,20,13],[-54,0,12,22,16],[-56,24,12,18,13],[-56,-24,12,21,13],[68,66,11,24,11,!0],[-68,66,11,24,11,!0],[68,-66,11,24,11,!0],[-68,-66,11,24,11,!0]];for(const i of n)this._addBuilding(i[0],i[1],i[2],i[3],i[4],!!i[5])}_buildOrganicWisteriaAndLanternPlaza(){const t=ee({color:7237774,shadowTint:3026508,rimStrength:.45}),e=new Se({color:16770206,emissive:16747560,emissiveIntensity:2.6,roughness:.2});for(let l=0;l<8;l++){const c=l/8*Math.PI*2+Math.PI/8,h=Math.cos(c)*35,d=Math.sin(c)*35,u=new ve;u.position.set(h,0,d);const f=new $(new we(.62,.85,.65,8),t);f.position.y=.32,u.add(f);const m=new $(new we(.28,.34,2.8,12),t);m.position.y=2,_e(m,.03,1446948),u.add(m);const v=new $(new we(.78,.42,.35,6),t);v.position.y=3.55,u.add(v);const g=new $(new we(.45,.45,.85,6),e);g.position.y=4.15,u.add(g);const p=new $(Qs(2.2,.85,2.2),t);p.position.y=4.55,_e(p,.035,1446948),u.add(p),this.scene.add(u)}const n=ee({color:4007976,shadowTint:1708056,rimStrength:.35}),i=new Ue({map:this.wisteriaTex,transparent:!0,alphaTest:.18,side:Te,depthWrite:!0}),s=new Rn(4.4,3.8,3,3),r=s.attributes.position;for(let l=0;l<r.count;l++){const c=r.getX(l);r.setZ(l,Math.cos(c*.6)*.45)}s.computeVertexNormals();const a=[[34,34],[-34,34],[34,-34],[-34,-34],[42,16],[-42,16],[42,-16],[-42,-16],[16,44],[-16,44],[16,-44],[-16,-44]];for(let l=0;l<a.length;l++){const[c,h]=a[l],d=new ve;d.position.set(c,0,h),d.rotation.y=l*1.3;const u=6.2+l%3*.9,f=new Cs([new C(0,0,0),new C(.45,u*.35,-.25),new C(-.35,u*.72,.3),new C(.1,u,.05)]),m=new Oi(f,14,.36,10,!1),v=new $(m,n);v.castShadow=!0,_e(v,.035,1182226),d.add(v);for(let g=0;g<5;g++){const p=g/5*Math.PI*2,x=Math.cos(p)*2.8,y=Math.sin(p)*2.8,_=new Cs([new C(.1,u*.88,.05),new C(x*.55,u+1.1,y*.55),new C(x,u+.65,y)]),R=new $(new Oi(_,10,.16,8,!1),n);d.add(R);for(let b=0;b<2;b++){const E=new $(s,i);E.position.set(x*.78,u-.55,y*.78),E.rotation.y=p+b*(Math.PI*.5),d.add(E),this.foliageCards.push({mesh:E,baseRotZ:0,phase:l+g*1.4+b})}}for(let g=0;g<3;g++){const p=new $(s,i);p.position.set(0,u+.15,0),p.rotation.y=g/3*Math.PI,d.add(p),this.foliageCards.push({mesh:p,baseRotZ:0,phase:l+g})}this.scene.add(d)}}_buildSculptedDynamicProps(){const t=ee({color:8145966,shadowTint:3546662,rimStrength:.42}),e=ee({color:2366502,shadowTint:1051668,rimStrength:.3}),n=ee({color:6054014,shadowTint:2500676,rimStrength:.42}),i=Vy(.76,1.68),s=()=>{const a=new ve,l=new $(i,t);l.castShadow=!0,l.receiveShadow=!0,_e(l,.032,1444880),a.add(l);for(const c of[-.45,.45]){const h=new $(new Mn(.73,.045,6,20),e);h.rotation.x=Math.PI/2,h.position.y=c,a.add(h)}return a},r=[[20,22],[-20,19],[24,-18],[-22,-24],[34,8],[-34,-8],[14,38],[-14,-38]];for(const[a,l]of r)for(let c=0;c<3;c++){const h=a+(c-1)*1.65,d=l+c%2*1.1,u=.86,f=s();f.position.set(h,u,d),this.scene.add(f);const m=new ut({mass:16,material:this.crateMat,shape:new Ku(.76,.76,1.68,10),linearDamping:.15,angularDamping:.25});m.position.set(h,u,d),this.world.addBody(m),this.dynamicBodies.push({mesh:f,body:m})}for(let a=0;a<16;a++){const l=a/16*Math.PI*2+.35,c=24+a%3*5;let h=Math.cos(l)*c;const d=Math.sin(l)*c;Math.abs(h)<11&&(h=(h>=0?1:-1)*(12+a%4*2));const u=.72+a%3*.22,f=new $(Hy(u,a*2.1+1),n);f.castShadow=!0,f.receiveShadow=!0,f.position.set(h,u*.7,d),_e(f,.035,1315876),this.scene.add(f);const m=new ut({mass:35,material:this.crateMat,shape:new po(u*.82),linearDamping:.2,angularDamping:.3});m.position.set(h,u*.7,d),this.world.addBody(m),this.dynamicBodies.push({mesh:f,body:m})}}_buildWisteriaSupplyShrines(){const t=[new C(24,0,34),new C(-24,0,34),new C(34,0,-24),new C(-34,0,-24)],e=ee({color:3875868,shadowTint:1707538,rimStrength:.4}),n=new Se({color:8323020,emissive:2287257,emissiveIntensity:2,roughness:.2}),i=new Ue({color:6487994,side:Te,transparent:!0,opacity:.72});for(const s of t){const r=new $(new we(1.45,1.75,.45,18),e);r.position.set(s.x,.22,s.z),_e(r,.035,1050636),this.scene.add(r);const a=new $(new zi(.68,1),n.clone());a.scale.set(.75,1.35,.75),a.position.set(s.x,1.65,s.z),this.scene.add(a);const l=new $(new Rs(2.1,2.55,32),i.clone());l.rotation.x=-Math.PI/2,l.position.set(s.x,.08,s.z),this.scene.add(l),this.supplyStations.push({pos:s.clone().setY(1.2),mesh:a,ring:l,cooldown:0})}}applyExplosionImpulse(t,e,n){const i=new S(t.x,t.y,t.z);for(const s of this.dynamicBodies){const r=s.body.position.vsub(i),a=r.length();if(a<e&&a>.05){const l=1-a/e;r.normalize(),r.y+=.65,r.normalize();const c=r.scale(n*l*s.body.mass*.45);s.body.wakeUp(),s.body.applyImpulse(c)}}}update(t,e,n){for(const i of[this.emberField,this.petalField]){if(!i)continue;const s=i.pts.geometry.attributes.position,r=s.array;for(let a=0;a<i.speeds.length;a++)r[a*3+1]+=i.speeds[a]*t,r[a*3]+=Math.sin(e*.8+a)*.65*t,r[a*3+2]+=Math.cos(e*.7+a)*.45*t,r[a*3+1]>42&&(r[a*3+1]=1),r[a*3+1]<.5&&(r[a*3+1]=40);s.needsUpdate=!0}for(const i of this.clouds)i.angle+=i.speed*t,i.group.position.x=Math.cos(i.angle)*i.dist,i.group.position.z=Math.sin(i.angle)*i.dist;for(const i of this.godRays)i.mesh.material.uniforms.uOpacity.value=.065+Math.sin(e*.8+i.phase)*.025;for(const i of this.lanterns)i.mesh.position.x=i.baseX+Math.sin(e*2.2+i.phase)*.08;for(const i of this.foliageCards)i.mesh.rotation.z=Math.sin(e*1.6+i.phase)*.055;for(const i of this.banners){const s=i.mesh.geometry.attributes.position,r=s.array,a=i.basePos;for(let l=0;l<s.count;l++){const c=a[l*3+1],h=Math.max(0,(6-c)/12);r[l*3+2]=a[l*3+2]+Math.sin(e*3.4+i.phase+c*.45)*.72*h}s.needsUpdate=!0}for(const i of this.dynamicBodies)i.mesh.position.copy(i.body.position),i.mesh.quaternion.copy(i.body.quaternion);for(const i of this.supplyStations)i.mesh.rotation.y=e*1.8,i.mesh.position.y=1.65+Math.sin(e*3)*.18,i.cooldown>0?(i.cooldown=Math.max(0,i.cooldown-t),i.ring.material.opacity=.14,i.mesh.material.emissiveIntensity=.25):(i.ring.material.opacity=.55+Math.sin(e*4)*.22,i.ring.scale.setScalar(1+Math.sin(e*3)*.07),i.mesh.material.emissiveIntensity=2,n&&n.getPosition().distanceTo(i.pos)<4.2&&(i.cooldown=16,n.refillFromSupply()))}}const ed=`
  uniform vec3 uSunDir;
  uniform vec3 uWarmDir;
  uniform vec3 uEmissive;
  uniform float uEmissiveIntensity;
  vec3 ambientLight(vec3 N) {
    vec3 sky = vec3(0.60, 0.65, 0.82);
    vec3 ground = vec3(0.40, 0.31, 0.30);
    return mix(ground, sky, N.y * 0.5 + 0.5);
  }
`,nd=`
  #include <common>
  #include <fog_pars_vertex>
  attribute vec4 aZoneColor;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vObjPos;
  varying vec4 vZone;
  varying vec3 vStrandW;
  #ifdef USE_DETAIL
  attribute vec2 aUv2;
  attribute vec4 tangent;
  varying vec2 vUv2;
  varying vec4 vTangentW;
  #endif
  void main() {
    vUv = uv;
    #ifdef USE_DETAIL
    vUv2 = aUv2;
    vTangentW = vec4(normalize(mat3(modelMatrix) * tangent.xyz), tangent.w);
    #endif
    // Hair strand direction: outward from the crown whorl (head-local), in world space
    vStrandW = normalize(mat3(modelMatrix) * (position - vec3(0.0, 0.7, -0.45)));
    vZone = aZoneColor;
    vObjPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;function Vh({map:o=null,skin:t=new Mt(.7,.45,.35),detailMap:e=null,detailStrength:n=.7,hairMask:i=!1}={}){return new ye({fog:!0,defines:e?{USE_DETAIL:""}:{},uniforms:mi.merge([lt.fog,{uMap:{value:o},uHasMap:{value:o?1:0},uDetailMap:{value:e},uDetailStrength:{value:n},uHairMask:{value:i?1:0},uSkin:{value:t.clone()},uSunDir:{value:mo.clone()},uWarmDir:{value:Gl.clone()},uEmissive:{value:new Mt(0)},uEmissiveIntensity:{value:0}}]),vertexShader:nd,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform float uHairMask;
      uniform vec3 uSkin;
      ${ed}
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZone;
      varying vec3 vObjPos;
      #ifdef USE_DETAIL
      uniform sampler2D uDetailMap;
      uniform float uDetailStrength;
      varying vec2 vUv2;
      varying vec4 vTangentW;
      #endif

      float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vnoise(vec3 x) {
        vec3 i = floor(x), f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }

      void main() {
        float w = uHasMap > 0.5 ? vZone.a : 0.0;
        float ao = vZone.r;
        vec3 photo = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uSkin;
        // Living skin where the photo does not reach: blotchy redness + fine pores (object space, so it sticks)
        float blotch = vnoise(vObjPos * 2.3) * 0.6 + vnoise(vObjPos * 5.1) * 0.4;
        float pores = vnoise(vObjPos * 38.0);
        vec3 skinVar = uSkin * (0.93 + 0.1 * blotch + 0.05 * (pores - 0.5));
        skinVar = mix(skinVar, skinVar * vec3(1.06, 0.93, 0.9), smoothstep(0.55, 0.8, blotch) * 0.6);
        vec3 albedo = mix(skinVar, photo * (1.0 + 0.04 * (pores - 0.5)), w);
        // Scalp under the buzz cut (vZone.g = hair density, generated head only): dark stubble where the photo does not reach
        float hairD = uHairMask * vZone.g * (1.0 - w);
        vec3 stubble = mix(uSkin * 0.42, vec3(0.032, 0.029, 0.03), smoothstep(0.15, 0.8, vZone.g)) * (0.85 + 0.3 * pores);
        albedo = mix(albedo, stubble, smoothstep(0.0, 0.35, hairD));

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        #ifdef USE_DETAIL
        {
          // Scanned skin detail (pores, creases); faded over the photo's eyes so lid creases don't fight them
          vec3 tn = texture2D(uDetailMap, vUv2).xyz * 2.0 - 1.0;
          vec2 eo = vec2(abs(vObjPos.x) - 0.6, (vObjPos.y - 0.07) * 1.5);
          float k = uDetailStrength * smoothstep(0.2, 0.34, length(eo))
                  * smoothstep(-2.6, -2.0, vObjPos.y) * (1.0 - 0.7 * smoothstep(-0.2, -0.8, vObjPos.z) * smoothstep(-0.3, -1.0, vObjPos.y));
          tn.xy *= k;
          vec3 Tw = normalize(vTangentW.xyz - N * dot(N, vTangentW.xyz));
          vec3 Bw = cross(N, Tw) * vTangentW.w;
          N = normalize(Tw * tn.x + Bw * tn.y + N * tn.z);
        }
        #endif
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 Wd = normalize(uWarmDir);
        float ndl = dot(N, L);
        float ndv = clamp(dot(N, V), 0.0, 1.0);

        // Wrapped diffuse + warm subsurface bleed at the terminator
        float diff = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
        float sss = smoothstep(-0.5, 0.05, ndl) * (1.0 - smoothstep(0.05, 0.55, ndl));
        float fill = clamp(dot(N, Wd) * 0.5 + 0.5, 0.0, 1.0);

        vec3 light = vec3(1.0, 0.97, 0.93) * diff * 0.72
                   + ambientLight(N) * 0.42 * ao
                   + vec3(1.0, 0.8, 0.62) * fill * 0.12;
        // The photo already carries real light and shadow: keep the 3D light gentle there
        vec3 flatLight = vec3(0.98) * mix(1.0, ao, 0.55) * (0.86 + 0.14 * diff);
        light = mix(light, flatLight, w * 0.38);
        // photo eyes over the scan's closed lids: shade them flat (the lid slit must not draw a line across the iris)
        float eyeK = smoothstep(0.16, 0.36, length(vec2(abs(vObjPos.x) - 0.6, (vObjPos.y - 0.07) * 1.5)));
        light = mix(light, vec3(0.97), (1.0 - eyeK) * w);

        vec3 col = albedo * light;
        col += albedo * vec3(0.55, 0.13, 0.07) * sss * 0.3 * (1.0 - w * 0.6);

        // Soft dielectric sheen (oily T-zone / lips catch light)
        vec3 H = normalize(L + V);
        float fres = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
        float spec = pow(max(dot(N, H), 0.0), 42.0) * (0.55 + 0.9 * pores);
        // no sheen on the photo's eyes: the scan's closed lids would catch it as a white streak across the iris
        col += vec3(1.0, 0.95, 0.9) * spec * (0.07 + fres * 0.25) * ao * mix(0.05, 1.0, max(eyeK, 1.0 - w));

        // Faint scene rim so the head still belongs to the anime world
        float rim = pow(1.0 - ndv, 3.0);
        col += vec3(1.0, 0.75, 0.5) * rim * fill * 0.1 * ao;

        // The game's anime grade boosts saturation (x1.16) and warmth; pre-compensate so skin stays natural
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 0.84) * vec3(0.97, 1.0, 1.035);

        col += uEmissive * uEmissiveIntensity;
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `})}function Wy({map:o=null,hairColor:t=new Mt(.028,.024,.024),skin:e=new Mt(.7,.45,.35)}={}){return new ye({transparent:!0,depthWrite:!1,fog:!0,uniforms:mi.merge([lt.fog,{uMap:{value:o},uHairColor:{value:t.clone()},uSkin:{value:e.clone()},uSunDir:{value:mo.clone()},uWarmDir:{value:Gl.clone()},uEmissive:{value:new Mt(0)},uEmissiveIntensity:{value:0}}]),vertexShader:nd,fragmentShader:`
      #include <fog_pars_fragment>
      // Kept for the material API; the long UV strands are unsuitable for a buzz cut.
      uniform sampler2D uMap;
      uniform vec3 uHairColor;
      uniform vec3 uSkin;
      ${ed}
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vObjPos;
      varying vec4 vZone;
      varying vec3 vStrandW;

      float hairHash(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float hairNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hairHash(i), hairHash(i + vec3(1, 0, 0)), f.x),
              mix(hairHash(i + vec3(0, 1, 0)), hairHash(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hairHash(i + vec3(0, 0, 1)), hairHash(i + vec3(1, 0, 1)), f.x),
              mix(hairHash(i + vec3(0, 1, 1)), hairHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }

      void main() {
        float ao = clamp(vZone.r, 0.0, 1.0);
        float variation = hairNoise(vObjPos * 6.0);
        float density = clamp(vZone.a, 0.0, 1.0);
        // Preserve zero density at the boundary; irregularity grows inside the baked fade.
        density = clamp(density + (variation - 0.5) * 0.22 * density * (1.0 - density), 0.0, 1.0);
        float coverage = 0.97 * smoothstep(0.0, 0.6, density);
        float edge = smoothstep(0.0, 0.12, density);

        // Isotropic, head-local stipple: a cell is about 0.7 mm (1 unit = 50 mm).
        vec3 p = vObjPos * 72.0;
        float grain = hairNoise(p);
        // Approximate the noise CDF so the density controls the proportion of fibres.
        float rank = smoothstep(0.08, 0.92, grain);
        float aa = clamp(0.5 * fwidth(rank), 0.025, 0.25);
        float speckle = smoothstep(1.0 - coverage - aa, 1.0 - coverage + aa, rank);
        float footprint = max(length(dFdx(p)), length(dFdy(p)));
        float detail = 1.0 - smoothstep(0.35, 1.25, footprint);
        // Subpixel fibres converge to average coverage instead of sparkling in motion.
        float fibres = mix(coverage, speckle, detail) * edge;
        float shade = mix(0.5, grain, detail);

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 Wd = normalize(uWarmDir);
        float ndl = dot(N, L);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float diff = clamp((ndl + 0.35) / 1.35, 0.0, 1.0);
        float fill = clamp(dot(N, Wd) * 0.5 + 0.5, 0.0, 1.0);
        vec3 light = vec3(1.0, 0.97, 0.93) * diff * 0.72
                   + ambientLight(N) * 0.48 * ao
                   + vec3(1.0, 0.8, 0.62) * fill * 0.10;

        vec3 hair = uHairColor * vec3(0.96, 0.95, 0.97)
                  * (0.80 + 0.28 * shade + 0.16 * variation);
        vec3 hairLit = hair * light;

        // Broad, low-energy anisotropy; a vanishing crown tangent remains finite.
        vec3 tangent = vStrandW - N * dot(N, vStrandW);
        float tangentLength2 = dot(tangent, tangent);
        vec3 T = tangent * inversesqrt(max(tangentLength2, 0.0001));
        vec3 halfVector = L + V;
        vec3 H = halfVector * inversesqrt(max(dot(halfVector, halfVector), 0.0001));
        float th = dot(T, H);
        float anisotropy = 1.0 - 0.55 * th * th * smoothstep(0.0001, 0.02, tangentLength2);
        float sheen = pow(max(dot(N, H), 0.0), 3.0) * anisotropy
                    * smoothstep(-0.1, 0.4, ndl) * ao;
        hairLit += vec3(0.85, 0.82, 0.78) * sheen * 0.035 * (0.7 + 0.3 * shade);
        float fuzz = pow(1.0 - ndv, 6.0) * (0.35 + 0.65 * fill) * ao;
        hairLit += uHairColor * fuzz * 0.28;

        // A thin cool stubble tint between fibres, strongest through the skin fade.
        float skinLuma = dot(uSkin, vec3(0.299, 0.587, 0.114));
        vec3 scalp = mix(uSkin, skinLuma * vec3(0.64, 0.72, 0.82), 0.38);
        // gaps inside the cut show scalp shadowed by the surrounding fibres (dark), only the fade shows bare skin
        float under = smoothstep(0.35, 0.85, density);
        scalp = mix(scalp, hair * 1.8 + scalp * 0.12, under);
        float scalpAlpha = mix(0.22 * smoothstep(0.0, 0.35, density), 0.9, under) * (1.0 - fibres);
        float hairWeight = fibres * 0.96;
        float scalpWeight = scalpAlpha; // scalpAlpha already covers only the gaps (1 - fibres)
        float alpha = hairWeight + scalpWeight;
        // Mix in premultiplied space, then return straight alpha for normal blending.
        vec3 col = (hairLit * hairWeight + scalp * light * scalpWeight) / max(alpha, 0.0001);

        // Match the skin's compensation for the game's saturation/warmth grade.
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 0.84) * vec3(0.97, 1.0, 1.035);
        col += uEmissive * uEmissiveIntensity;
        gl_FragColor = vec4(col, alpha);
        #include <fog_fragment>
      }
    `})}const _a=[{name:"root",parent:-1,pos:[0,0,0]},{name:"pelvis",parent:0,pos:[0,13.5,-.15]},{name:"spine",parent:1,pos:[0,17.5,0]},{name:"chest",parent:2,pos:[0,21.2,.15]},{name:"neck",parent:3,pos:[0,25,.05]},{name:"head",parent:4,pos:[0,27.6,.18]},{name:"shoulderL",parent:3,pos:[-2.15,24,-.05]},{name:"elbowL",parent:6,pos:[-4.95,19.6,-.1]},{name:"wristL",parent:7,pos:[-7.35,15.6,.15]},{name:"shoulderR",parent:3,pos:[2.15,24,-.05]},{name:"elbowR",parent:9,pos:[4.95,19.6,-.1]},{name:"wristR",parent:10,pos:[7.35,15.6,.15]},{name:"hipL",parent:1,pos:[-1.18,13.2,-.1]},{name:"kneeL",parent:12,pos:[-1.15,7.2,.05]},{name:"ankleL",parent:13,pos:[-1.12,1.35,-.05]},{name:"hipR",parent:1,pos:[1.18,13.2,-.1]},{name:"kneeR",parent:15,pos:[1.15,7.2,.05]},{name:"ankleR",parent:16,pos:[1.12,1.35,-.05]}],id="./assets/boss_face_hd.png",hs=id.endsWith("boss_face_hd.png"),qy={rings:[{cx:378,cy:542,rx:77,ry:72},{cx:578,cy:526,rx:56,ry:66}],rects:[[450,494,530,524],[500,520,540,556],[628,482,730,514],[262,520,306,552]],band:13};function Xy(o){const e=document.createElement("canvas");e.width=e.height=1024;const n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#d9b29a",n.fillRect(0,0,1024,1024);const i=()=>{const l=new un(e);return l.colorSpace=me,l.anisotropy=8,l},s=i(),r=new Mt(.86,.69,.58),a=new Image;return a.onload=()=>{n.drawImage(a,0,0,1024,1024);const l=n.getImageData(0,0,1024,1024),c=l.data;let h=0,d=0,u=0,f=0;for(const[m,v]of hs?[[360,560],[620,560]]:[[370,650],[585,640]])for(let g=v;g<v+40;g++)for(let p=m;p<m+40;p++){const x=(g*1024+p)*4;h+=c[x],d+=c[x+1],u+=c[x+2],f++}if(h/=f,d/=f,u/=f,r.setRGB(h/255,d/255,u/255,me),!hs){const m=new Uint8Array(1048576),{rings:v,rects:g,band:p}=qy;for(let _=430;_<640;_++)for(let R=250;R<740;R++){let b=!1;for(const E of v){const P=(R-E.cx)/E.rx,w=(_-E.cy)/E.ry,M=Math.sqrt(P*P+w*w);Math.abs(M-1)*Math.min(E.rx,E.ry)<p&&(b=!0)}for(const[E,P,w,M]of g)if(R>=E&&R<=w&&_>=P&&_<=M){const L=(_*1024+R)*4,F=c[L]*.3+c[L+1]*.59+c[L+2]*.11,D=((_-6)*1024+R)*4,U=((_+6)*1024+R)*4;(c[D]*.3+c[D+1]*.59+c[D+2]*.11+c[U]*.3+c[U+1]*.59+c[U+2]*.11)*.5-F>10&&(b=!0)}b&&(m[_*1024+R]=1)}const x=m.slice();for(let _=3;_<1021;_++)for(let R=3;R<1021;R++)if(m[_*1024+R])for(let b=-3;b<=3;b++)for(let E=-3;E<=3;E++)x[(_+b)*1024+R+E]=1;const y=[];for(let _=0;_<1024*1024;_++)x[_]&&y.push(_);for(let _=0;_<140;_++)for(const R of y){const b=R*4;for(let E=0;E<3;E++)c[b+E]=(c[b-4+E]+c[b+4+E]+c[b-1024*4+E]+c[b+1024*4+E])*.25}}for(let m=0;m<1024;m++)for(let v=0;v<1024;v++){const g=hs?(v-510)/240:(v-495)/205,p=hs?(m-590)/335:(m-640)/290,x=Math.sqrt(g*g+p*p);if(x<.85)continue;const y=(m*1024+v)*4,_=c[y]*.3+c[y+1]*.59+c[y+2]*.11,R=Jt.smoothstep(x,1.05,1.35),b=Jt.smoothstep(118-_,0,45)*Jt.smoothstep(x,.85,1),E=Math.max(R,b);c[y]+=(h-c[y])*E,c[y+1]+=(d-c[y+1])*E,c[y+2]+=(u-c[y+2])*E}if(!hs)for(let m=230;m<960;m++)for(let v=0;v<3;v++){let g=0,p=0;for(let y=0;y<4;y++)g+=c[(m*1024+506+y)*4+v],p+=c[(m*1024+513+y)*4+v];const x=(p-g)/4;if(!(Math.abs(x)>14))for(let y=472;y<552;y++){const _=y<512?x/2*((y-472)/40):-x/2*((552-y)/40),R=(m*1024+y)*4+v;c[R]=Math.max(0,Math.min(255,c[R]+_))}}if(!hs){const b=new Float32Array(108e4),E=new Float32Array(500*720*3);for(let P=0;P<720;P++)for(let w=0;w<500;w++)for(let M=0;M<3;M++){let L=0;for(let F=-2;F<=2;F++)L+=c[((230+P)*1024+260+w+F)*4+M];b[(P*500+w)*3+M]=L/5}for(let P=2;P<718;P++)for(let w=0;w<500;w++)for(let M=0;M<3;M++){let L=0;for(let F=-2;F<=2;F++)L+=b[((P+F)*500+w)*3+M];E[(P*500+w)*3+M]=L/5}for(let P=2;P<718;P++)for(let w=2;w<498;w++){const M=((230+P)*1024+260+w)*4,L=(P*500+w)*3;for(let F=0;F<3;F++)c[M+F]=Math.max(0,Math.min(255,c[M+F]+(c[M+F]-E[L+F])*.8))}}n.putImageData(l,0,0),o&&o(r,i())},a.src=id,{texture:s,skin:r}}function Yy(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.fillStyle="rgb(190,190,196)",n.fillRect(0,0,256,512);let i=1337;const s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<520;a++){const l=s()*256,c=.8+s()*2.6,h=120+s()*135,d=s()*512*.3,u=512*(.5+s()*.5),f=n.createLinearGradient(0,d,0,d+u);f.addColorStop(0,`rgba(${h},${h},${h+6},0)`),f.addColorStop(.2,`rgba(${h},${h},${h+6},0.55)`),f.addColorStop(.8,`rgba(${h},${h},${h+6},0.55)`),f.addColorStop(1,`rgba(${h},${h},${h+6},0)`),n.strokeStyle=f,n.lineWidth=c,n.beginPath(),n.moveTo(l,d),n.bezierCurveTo(l+(s()-.5)*10,d+u*.33,l+(s()-.5)*10,d+u*.66,l+(s()-.5)*8,d+u),n.stroke()}const r=new un(e);return r.wrapS=r.wrapT=ti,r.colorSpace=me,r.anisotropy=8,r}function jy(o){const t=o.clone(),e=t.getAttribute("position"),n=t.getAttribute("normal"),i=new Float32Array(e.array),s=new Float32Array(n.array);for(let a=0;a<i.length;a+=3)i[a]=-i[a],s[a]=-s[a];t.setAttribute("position",new le(i,3)),t.setAttribute("normal",new le(s,3));const r=new Uint32Array(t.index.array);for(let a=0;a<r.length;a+=3){const l=r[a+1];r[a+1]=r[a+2],r[a+2]=l}return t.setIndex(new le(r,1)),t.setAttribute("aZoneColor",new le(new Float32Array(t.getAttribute("aZoneColor").array),4)),t.computeBoundingSphere(),t}class $y{constructor(t,e,n,i,s,r="normal"){this.scene=t,this.physWorld=e,this.gameWorld=n,this.vfx=i;const a=s&&s.isBufferGeometry?{body:s}:s||{};this.bossBodyGeo=a.body,this.headGeo=a.head||null,this.hairGeo=a.hair||null,this.handGeo=a.hand||null,this.difficulty=r,this.nightmare=r==="nightmare",this.maxHp=this.nightmare?18e3:r==="hard"?14e3:9500,this.hp=this.maxHp,this.stagger=0,this.maxStagger=100,this.phase=1,this.isDead=!1,this.slowTimer=0,this.flashTimer=0,this.glintTimer=0,this.state="chase",this.stateTimer=0,this.attackType=null,this.attackCooldown=this.nightmare?1.4:2.8,this.attackHitApplied=!1,this.sideLaser={state:"idle",timer:4.2,aim:new C,hit:!1},this.barrageTimer=2.4,this.barrageHand=0,this.yarnBombs=[],this.walkCycle=0,this.lastStepSign=1,this.kneelAmount=0,this.root=new ve,this.root.position.set(0,0,-22),this.scene.add(this.root),this.yaw=0,this.hitMeshes=[],this.kinematicParts=[],this.bones={},this._buildSkinnedModel(),this._buildWarningVisuals()}_addHitboxProxy(t,e,n,i,s=null){const r=s?new we(i,i,s,8):new hn(i,8,6),a=new $(r,new Ue({visible:!1}));a.position.set(...e),a.userData.grappleable=!0,a.userData.isBoss=!0,a.userData.bossPart=n,t.add(a),this.hitMeshes.push(a);const l=s?new Ku(i,i,s,8):new po(i),c=new ut({mass:0,type:ut.KINEMATIC,shape:l});return c.userData={isBoss:!0,bossPart:n},this.physWorld.addBody(c),this.kinematicParts.push({mesh:a,body:c}),a}_buildSkinnedModel(){const{map:t}=Uy(),e=[];for(let p=0;p<_a.length;p++){const x=_a[p],y=new Iu;if(y.name=x.name,x.parent>=0){const _=_a[x.parent];y.position.set(x.pos[0]-_.pos[0],x.pos[1]-_.pos[1],x.pos[2]-_.pos[2]),e[x.parent].add(y)}else y.position.set(...x.pos);e.push(y),this.bones[x.name]=y}this.root.add(e[0]),this.root.updateMatrixWorld(!0);const n=new Il(e);this.knitMat=ee({color:16777215,map:t,shadowTint:5263472,rimColor:16758892,coolRimColor:9226495,rimPower:2.8,rimStrength:.72,useZoneColor:!0,ribIntensity:.22,ribFreq:85.333}),this.skinnedBody=new Lu(this.bossBodyGeo,this.knitMat),this.skinnedBody.castShadow=!0,this.skinnedBody.receiveShadow=!0,this.skinnedBody.frustumCulled=!1,this.root.add(this.skinnedBody),this.skinnedBody.bind(n),_e(this.skinnedBody,.085,1117466);const i=new Se({color:16723532,emissive:16724002,emissiveIntensity:3,roughness:.15});this.napeMesh=new $(new zi(1.05,1),i),this.napeMesh.scale.set(.82,1.15,.52),this.napeMesh.position.set(0,1.1,-1.08),this.bones.neck.add(this.napeMesh),this.napeMesh.userData.grappleable=!0,this.napeMesh.userData.isBoss=!0,this.napeMesh.userData.bossPart="nape",this.hitMeshes.push(this.napeMesh),this.napeRing=new $(new Mn(1.38,.09,12,32),new Ue({color:16770150,transparent:!0,opacity:.92})),this.napeRing.position.set(0,1.1,-1.55),this.bones.neck.add(this.napeRing);const s=new Se({color:16769126,emissive:16755234,emissiveIntensity:2.2,roughness:.2});for(const p of[this.bones.ankleL,this.bones.ankleR]){const x=new $(new Mn(.56,.075,10,28),s);x.rotation.x=Math.PI/2,x.position.set(0,.55,0),p.add(x)}this.headGroup=new ve,this.headGroup.position.set(0,1.55,.14),this.bones.head.add(this.headGroup);const r=[],{texture:a,skin:l}=Xy((p,x)=>{const y=h.uniforms.uMap.value;h.uniforms.uMap.value=x,y&&y!==x&&y.dispose();for(const _ of r)_.uniforms.uSkin.value.copy(p)});this.skinColor=l;const c=this.headGeo&&this.headGeo.getAttribute("aUv2")?new jv().load("./assets/head_scan_normal.jpg"):null;c&&(c.flipY=!1,c.anisotropy=8);const h=Vh({map:a,skin:l,detailMap:c,hairMask:!c});if(r.push(h),this.headMesh=new $(this.headGeo||new hn(2.2,48,36),h),this.headMesh.castShadow=!0,this.headGroup.add(this.headMesh),this.hairGeo&&(this.hairMat=Wy({map:Yy(),skin:l}),r.push(this.hairMat),this.hairMesh=new $(this.hairGeo,this.hairMat),this.hairMesh.castShadow=!0,this.headGroup.add(this.hairMesh)),this.handGeo){const p=Vh({skin:l});r.push(p),this.handGeo.userData.mirrored||(this.handGeo.userData.mirrored=jy(this.handGeo));for(const[x,y]of[[this.bones.wristR,this.handGeo],[this.bones.wristL,this.handGeo.userData.mirrored]]){const _=new $(y,p);_.castShadow=!0,x.add(_)}}this.realMats=r;const d=new Se({color:9069632,metalness:.55,roughness:.3});this.lensMat=new Ue({color:14677759,transparent:!0,opacity:.06,depthWrite:!1});const u=.6,f=.48,m=1.8,v=new ve;v.position.set(0,.02,m);for(const p of[-1,1]){const x=new ve;x.position.set(p*u,0,0),x.rotation.y=p*.1;const y=new $(new Mn(f,.014,8,64),d);x.add(y);const _=new $(new uo(f-.01,40),this.lensMat);_.position.z=.004,x.add(_),v.add(x);const R=[[p*(u+f+.02),.02,-.04],[p*1.3,.07,1.39-m],[p*1.52,.2,.64-m],[p*1.6,.36,.09-m],[p*1.6,.4,-.33-m],[p*1.55,.12,-.68-m],[p*1.48,-.25,-.78-m]].map(P=>new C(...P)),b=new $(new Oi(new Cs(R),48,.012,6,!1),d);v.add(b);const E=new $(new hn(.05,10,8),this.lensMat);E.scale.set(.6,1.4,.6),E.position.set(p*.16,-.14,-.1),v.add(E)}const g=new Ul(new C(-.12-.01,.12,0),new C(0,.24,-.02),new C(u-f+.01,.12,0));v.add(new $(new Oi(g,16,.012,6,!1),d)),this.glintSprite=new Ll(new wr({map:_s("glow"),color:16777215,transparent:!0,opacity:0,blending:rn,depthWrite:!1})),this.glintSprite.position.set(u,.02,.12),this.glintSprite.scale.set(2,.42,1),v.add(this.glintSprite),this.glassesGroup=v,this.eyeSpacing=u,this.headGroup.add(v),this._addHitboxProxy(this.bones.pelvis,[0,.5,0],"torso",3.4,6),this._addHitboxProxy(this.bones.chest,[0,.2,.2],"torso",2.8,6.5),this._addHitboxProxy(this.bones.neck,[0,1.1,-1.1],"nape",1.85),this._addHitboxProxy(this.bones.head,[0,1.2,.1],"head",2.35),this._addHitboxProxy(this.bones.shoulderL,[-1.4,-2.2,0],"arm",.9,5.2),this._addHitboxProxy(this.bones.shoulderR,[1.4,-2.2,0],"arm",.9,5.2),this.handLProxy=this._addHitboxProxy(this.bones.wristL,[-.5,-.8,.1],"hand",1.45),this.handRProxy=this._addHitboxProxy(this.bones.wristR,[.5,-.8,.1],"hand",1.45),this._addHitboxProxy(this.bones.kneeL,[0,-2.5,0],"leg",1.22,6.4),this._addHitboxProxy(this.bones.kneeR,[0,-2.5,0],"leg",1.22,6.4),this.footLProxy=this._addHitboxProxy(this.bones.ankleL,[0,-.4,.4],"leg",1.5),this.footRProxy=this._addHitboxProxy(this.bones.ankleR,[0,-.4,.4],"leg",1.5)}_buildWarningVisuals(){const t=ky(),e=new Rn(27,27),n=new Ue({map:t,color:16726108,side:Te,transparent:!0,opacity:0,blending:rn,depthWrite:!1});this.dangerZone=new $(e,n),this.dangerZone.rotation.x=-Math.PI/2,this.dangerZone.position.y=.14,this.scene.add(this.dangerZone),this.phaseAura=new $(new Rn(20,20),new Ue({map:t,color:16720456,side:Te,transparent:!0,opacity:0,blending:rn,depthWrite:!1})),this.phaseAura.rotation.x=-Math.PI/2,this.phaseAura.position.y=.1,this.scene.add(this.phaseAura);const i=new we(.22,.58,1,12,1,!0);i.translate(0,.5,0),i.rotateX(Math.PI/2);const s=new Ue({color:16723541,transparent:!0,opacity:.95,blending:rn,depthWrite:!1});this.laserLeft=new $(i,s),this.laserRight=new $(i,s),this.laserLeft.visible=!1,this.laserRight.visible=!1,this.scene.add(this.laserLeft),this.scene.add(this.laserRight),this.bombMarkGeo=new hn(1,24,16),this.bombMarkMat=new Ue({color:16722512,transparent:!0,opacity:0,blending:rn,depthWrite:!1}),this.bombBallGeo=new Tr(.95,2),this.bombBallMat=new Se({color:14169167,roughness:.9,emissive:6949918,emissiveIntensity:.8,flatShading:!0})}getNapeWorldPos(t=new C){return this.napeMesh.getWorldPosition(t)}getHeadWorldPos(t=new C){return this.headMesh.getWorldPosition(t)}takeDamage(t,e,n,i=1){if(this.isDead)return{finalDamage:0,isCrit:!1,label:""};let s=1,r=t*.032*i,a=!1,l="";e==="nape"?(s=3.8,a=!0,l="後頸斬擊 CRIT!",r=t*.02):e==="head"?(s=1.9,a=!0,l="眼鏡直擊!",r=t*.055*i):e==="leg"&&(s=1.25,l="削弱腳踝!",r=t*.11*i),this.state==="stagger"&&(s*=1.25);const c=Math.round(t*s);return this.hp=Math.max(0,this.hp-c),this.flashTimer=.14,this.vfx.spawnHitBurst(n,a?16768853:16726101,a?30:16),Dt.playHit(a),this.phase===1&&this.hp>0&&this.hp<=this.maxHp*.55&&(this.phase=2,this.glintTimer=1.3,Dt.playBossRoar(),this.vfx.spawnShockwave(this.root.position.clone().setY(16),16720452,38),this.gameWorld.applyExplosionImpulse(this.root.position,42,32)),this.state!=="stagger"&&this.hp>0&&(this.stagger=Math.min(this.maxStagger,this.stagger+r),this.stagger>=this.maxStagger&&this._enterStagger()),this.hp<=0&&(this.isDead=!0,this.state="dying",this.stateTimer=0,this.dangerZone.material.opacity=0,this.phaseAura.material.opacity=0,this.laserLeft.visible=!1,this.laserRight.visible=!1,this._clearYarnBombs(),Dt.playBossRoar(),Dt.playVictory()),{finalDamage:c,isCrit:a,label:l}}applyCryoSlow(t=5.5,e=32){this.isDead||(this.slowTimer=Math.max(this.slowTimer,t),this.state!=="stagger"&&(this.stagger=Math.min(this.maxStagger,this.stagger+e),this.stagger>=this.maxStagger&&this._enterStagger()))}_enterStagger(){this.state="stagger",this.stateTimer=8,this.stagger=0,this.sideLaser.state="idle",this.sideLaser.timer=3,this.dangerZone.material.opacity=0,this.laserLeft.visible=!1,this.laserRight.visible=!1,Dt.playBossRoar(),Dt.playBossStomp(),this.vfx.spawnShockwave(this.root.position.clone().setY(.4),16763972,26),this.gameWorld.applyExplosionImpulse(this.root.position,28,18)}_resetBoneRotations(){this.bones.pelvis.position.set(0,13.5,-.15),this.bones.pelvis.rotation.set(0,0,0),this.bones.spine.rotation.set(0,0,0),this.bones.chest.rotation.set(0,0,0),this.bones.neck.rotation.set(0,0,0),this.bones.head.rotation.set(0,0,0),this.bones.shoulderL.rotation.set(0,0,.44),this.bones.shoulderR.rotation.set(0,0,-.44),this.bones.elbowL.rotation.set(-.18,0,.08),this.bones.elbowR.rotation.set(-.18,0,-.08),this.bones.hipL.rotation.set(0,0,0),this.bones.hipR.rotation.set(0,0,0),this.bones.kneeL.rotation.set(0,0,0),this.bones.kneeR.rotation.set(0,0,0)}update(t,e,n,i){const s=(this.slowTimer>0?.45:1)*(this.phase===2?1.25:1);if(this.slowTimer>0&&(this.slowTimer-=t),this.flashTimer>0&&(this.flashTimer-=t),this.glintTimer>0&&(this.glintTimer-=t),this.dangerZone.rotation.z=e*1.1,this.phase===2&&!this.isDead&&(this.phaseAura.position.set(this.root.position.x,.1,this.root.position.z),this.phaseAura.rotation.z=-e*.85,this.phaseAura.material.opacity=.55+Math.sin(e*5)*.15),this.flashTimer>0?(this.knitMat.uniforms.uEmissive.value.setHex(16726088),this.knitMat.uniforms.uEmissiveIntensity.value=.45):this.slowTimer>0?(this.knitMat.uniforms.uEmissive.value.setHex(3394815),this.knitMat.uniforms.uEmissiveIntensity.value=.28):this.phase===2?(this.knitMat.uniforms.uEmissive.value.setHex(8917032),this.knitMat.uniforms.uEmissiveIntensity.value=.16+Math.sin(e*8)*.08):this.knitMat.uniforms.uEmissiveIntensity.value=0,this.glintTimer>0){const v=Math.sin(Math.min(1,this.glintTimer/.85)*Math.PI);this.glintSprite.material.opacity=v*.95,this.glintSprite.scale.set(2.2+v*3.2,.42+v*.55,1)}else{const v=Math.max(0,Math.sin(e*.75)-.93)*14;this.glintSprite.material.opacity=v*.72,this.glintSprite.scale.set(2.2+v*1.4,.45,1)}const r=.92+Math.sin(e*7)*.24;if(this.napeRing.scale.setScalar(r),this.napeRing.rotation.z=e*1.5,!this.isDead&&Math.random()<.15&&this.vfx.spawnSteam(this.getNapeWorldPos(),1.2),this.attackType==="laser"&&(this.state==="telegraph"||this.state==="attack")||this.sideLaser.state!=="idle"?(this.lensMat.color.setHex(16717880),this.lensMat.opacity=.85):this.phase===2&&!this.isDead?(this.lensMat.color.setHex(16720452),this.lensMat.opacity=.28+Math.sin(e*10)*.1):(this.lensMat.color.setHex(14677759),this.lensMat.opacity=.06),this.state==="dying"){this.stateTimer+=t;const v=Math.min(1,this.stateTimer/2.6),g=v*v;if(this.root.rotation.x=-g*(Math.PI*.48),this.root.position.y=-g*1.2,Math.random()<.72&&this.stateTimer<6){const p=this.bones.chest.getWorldPosition(new C);p.x+=(Math.random()-.5)*9,p.y+=(Math.random()-.5)*11,p.z+=(Math.random()-.5)*9,this.vfx.spawnSteam(p,3.4)}this._syncPhysicsBodies();return}const l=n?n.getPosition():new C(0,3,36),c=new C().subVectors(l,this.root.position),h=Math.hypot(c.x,c.z),d=Math.atan2(c.x,c.z);this.yarnBombs.length&&this._updateYarnBombs(t,n,l,i);const u=this.state==="stagger"?0:(this.state==="attack"?.5:1.7)*s;let f=d-this.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.yaw+=Jt.clamp(f,-u*t,u*t),this.root.rotation.y=this.yaw,this._resetBoneRotations();const m=this.state==="stagger"?1:0;if(this.kneelAmount=Jt.lerp(this.kneelAmount,m,Math.min(1,t*4.5)),this.kneelAmount>.01){const v=this.kneelAmount;this.bones.pelvis.position.y=Jt.lerp(13.5,6.8,v),this.bones.spine.rotation.x=.28*v,this.bones.chest.rotation.x=.25*v,this.bones.hipL.rotation.x=-1.05*v,this.bones.kneeL.rotation.x=1.45*v,this.bones.hipR.rotation.x=.35*v,this.bones.kneeR.rotation.x=1.25*v,this.bones.shoulderL.rotation.set(.35*v,0,.28),this.bones.shoulderR.rotation.set(.35*v,0,-.28)}if(this.state==="stagger"){this.stateTimer-=t,this.bones.head.rotation.x=.32+Math.sin(e*5)*.05,Math.random()<.35&&this.vfx.spawnSteam(this.getNapeWorldPos(),1.45),this.stateTimer<=0&&(this.state="chase",this.attackCooldown=this.nightmare?.9:1.6),this._syncPhysicsBodies();return}if(this.state==="chase"){this.dangerZone.material.opacity=0,this.laserLeft.visible=!1,this.laserRight.visible=!1,this.bones.head.rotation.x=Jt.clamp((26-l.y)*.014,-.22,.34);const v=(h>12?6.6:2.2)*s;if(h>9.5){const g=new C(Math.sin(this.yaw),0,Math.cos(this.yaw));this.root.position.addScaledVector(g,v*t);const p=38;this.root.position.x=Jt.clamp(this.root.position.x,-p,p),this.root.position.z=Jt.clamp(this.root.position.z,-p,p),this.walkCycle+=t*3*s;const x=Math.sin(this.walkCycle);this.bones.pelvis.position.y=13.5+Math.abs(Math.cos(this.walkCycle))*.38,this.bones.pelvis.rotation.z=x*.06,this.bones.pelvis.rotation.y=x*.08,this.bones.spine.rotation.z=-x*.05,this.bones.chest.rotation.y=-x*.08,this.bones.hipL.rotation.x=x*.34,this.bones.kneeL.rotation.x=Math.max(0,-x)*.48,this.bones.hipR.rotation.x=-x*.34,this.bones.kneeR.rotation.x=Math.max(0,x)*.48,this.bones.shoulderL.rotation.set(-x*.24,0,.34),this.bones.shoulderR.rotation.set(x*.24,0,-.34);const y=Math.sign(Math.cos(this.walkCycle));if(y!==this.lastStepSign&&y!==0){this.lastStepSign=y;const R=(y>0?this.footLProxy:this.footRProxy).getWorldPosition(new C);R.y=.5,this.vfx.spawnSteam(R,1.8),h<55&&i&&(Dt.playBossStomp(),i(Math.max(.08,.35*(1-h/55))))}}else this.bones.chest.rotation.x=Math.sin(e*2.2)*.025,this.bones.shoulderL.rotation.set(Math.sin(e*2)*.04,0,.34),this.bones.shoulderR.rotation.set(-Math.sin(e*2)*.04,0,-.34);this.attackCooldown-=t*s,n&&this.attackCooldown<=0&&h<58&&this._pickAttack(h,l.y)}else if(this.state==="telegraph"){this.stateTimer-=t*s;const v=1-Math.max(0,this.stateTimer/this.telegraphDuration);if(this.attackType==="stomp")this.bones.hipR.rotation.x=-v*.85,this.bones.kneeR.rotation.x=v*.72,this.bones.shoulderL.rotation.set(-v*.28,0,.15),this.bones.shoulderR.rotation.set(-v*.28,0,-.15),this.dangerZone.position.set(this.root.position.x,.14,this.root.position.z),this.dangerZone.scale.setScalar(.55+v*.85),this.dangerZone.material.opacity=.35+v*.6;else if(this.attackType==="sweep")this.bones.chest.rotation.y=-.35*v,this.bones.shoulderR.rotation.set(-.95*v,-.85*v,-.55*v),this.bones.elbowR.rotation.set(-.35*v,0,0),this.dangerZone.position.set(this.root.position.x,.14,this.root.position.z),this.dangerZone.scale.setScalar(1.25),this.dangerZone.material.opacity=.28+Math.sin(e*20)*.18;else if(this.attackType==="slam"){this.bones.spine.rotation.x=-.18*v,this.bones.chest.rotation.x=-.18*v,this.bones.shoulderL.rotation.set(-2.05*v,.2*v,Jt.lerp(.44,.1,v)),this.bones.shoulderR.rotation.set(-2.05*v,-.2*v,Jt.lerp(-.44,-.1,v)),this.bones.elbowL.rotation.set(-.18-.32*v,0,.08),this.bones.elbowR.rotation.set(-.18-.32*v,0,-.08);const g=new C(Math.sin(this.yaw),0,Math.cos(this.yaw));this.slamTarget=this.root.position.clone().addScaledVector(g,12.5),this.dangerZone.position.set(this.slamTarget.x,.14,this.slamTarget.z),this.dangerZone.scale.setScalar(.95),this.dangerZone.material.opacity=.38+v*.55}else this.attackType==="laser"&&(this.laserAimTarget=l.clone());this.stateTimer<=0&&(this.state="attack",this.attackHitApplied=!1,this.stateTimer=this.attackType==="laser"?1.85:.72,this.attackType==="laser"&&Dt.playLaserHum())}else if(this.state==="attack"){this.stateTimer-=t*s;const v=this.attackType==="laser"?1.85:.72,g=1-Math.max(0,this.stateTimer/v);if(this.attackType==="stomp"){const p=Math.min(1,g*2.8);if(this.bones.hipR.rotation.x=Jt.lerp(-.85,.1,p),this.bones.kneeR.rotation.x=Jt.lerp(.72,0,p),!this.attackHitApplied&&g>.32&&(this.attackHitApplied=!0,this.dangerZone.material.opacity=0,Dt.playBossStomp(),Dt.playExplosion(1.1),i&&i(1.1),this.vfx.spawnExplosion(this.root.position.clone().setY(.8),16729122,1.5),this.vfx.spawnShockwave(this.root.position.clone().setY(.35),16724804,28),this.gameWorld.applyExplosionImpulse(this.root.position,32,34),n&&h<24&&l.y<8.5)){const x=new C(c.x,10,c.z).normalize().multiplyScalar(28);n.takeDamage(26,x)}}else if(this.attackType==="sweep"){const p=Jt.lerp(-.85,1.35,g);this.bones.chest.rotation.y=p*.38,this.bones.shoulderR.rotation.set(-.95,p,-.55),this.dangerZone.material.opacity=0;const x=this.handRProxy.getWorldPosition(new C);if(n&&!this.attackHitApplied&&x.distanceTo(l)<6.8){this.attackHitApplied=!0;const y=new C().subVectors(l,this.root.position).setY(.55).normalize().multiplyScalar(36);n.takeDamage(22,y),i&&i(.85)}}else if(this.attackType==="slam"){const p=Math.min(1,g*2.4);if(this.bones.spine.rotation.x=Jt.lerp(-.18,.32,p),this.bones.chest.rotation.x=Jt.lerp(-.18,.32,p),this.bones.shoulderL.rotation.set(Jt.lerp(-2.05,-.55,p),.15,.15),this.bones.shoulderR.rotation.set(Jt.lerp(-2.05,-.55,p),-.15,-.15),!this.attackHitApplied&&g>.38){this.attackHitApplied=!0,this.dangerZone.material.opacity=0;const x=this.slamTarget||this.root.position.clone();if(Dt.playExplosion(1.3),i&&i(1.25),this.vfx.spawnExplosion(x.clone().setY(.8),16729122,1.45),this.vfx.spawnShockwave(x.clone().setY(.4),16726101,22),this.gameWorld.applyExplosionImpulse(x,26,36),n&&l.distanceTo(x)<14&&l.y<10){const y=new C().subVectors(l,x).setY(.75).normalize().multiplyScalar(32);n.takeDamage(30,y)}}}else this.attackType==="laser"&&(this.laserAimTarget.lerp(l,Math.min(1,t*1.9)),this._driveEyeLasers(this.laserAimTarget,n,l,i,this.attackHitApplied,24)&&(this.attackHitApplied=!0));this.stateTimer<=0&&(this.state="chase",this.laserLeft.visible=!1,this.laserRight.visible=!1,this.dangerZone.material.opacity=0,this.attackCooldown=this.nightmare?this.phase===2?.75:1.2:this.phase===2?1.85:2.9)}this.nightmare&&n&&this._updateNightmareLayer(t,n,l,h,i,s),this._syncPhysicsBodies()}_driveEyeLasers(t,e,n,i,s,r){const a=new C;this.glassesGroup.getWorldPosition(a);const l=new C(1,0,0).applyQuaternion(this.root.quaternion),c=a.clone().addScaledVector(l,-this.eyeSpacing),h=a.clone().addScaledVector(l,this.eyeSpacing),d=95;for(const[g,p]of[[this.laserLeft,c],[this.laserRight,h]])g.visible=!0,g.position.copy(p),g.lookAt(t),g.scale.set(1,1,d);let u=!1;const f=new C().subVectors(t,a).normalize(),v=new C().subVectors(n,a).dot(f);if(e&&!s&&v>0&&v<d&&a.clone().addScaledVector(f,v).distanceTo(n)<2.35){u=!0;const p=f.clone().setY(.4).normalize().multiplyScalar(26);e.takeDamage(r,p),i&&i(.8)}return Math.random()<.55&&this.vfx.spawnHitBurst(t,16724804,6),u}_updateNightmareLayer(t,e,n,i,s,r){const a=this.sideLaser;this.attackType==="laser"&&(this.state==="telegraph"||this.state==="attack")?a.state!=="idle"&&(a.state="idle",a.timer=2.5):a.state==="idle"?(a.timer-=t*r,a.timer<=0&&i<75&&(a.state="charge",a.timer=.9,a.aim.copy(n),this.glintTimer=Math.max(this.glintTimer,.85))):a.state==="charge"?(a.timer-=t*r,a.timer<=0&&(a.state="fire",a.timer=1.45,a.hit=!1,Dt.playLaserHum())):a.state==="fire"&&(a.timer-=t*r,a.aim.lerp(n,Math.min(1,t*1.6)),this._driveEyeLasers(a.aim,e,n,s,a.hit,20)&&(a.hit=!0),a.timer<=0&&(a.state="idle",a.timer=this.phase===2?3:4.4,this.laserLeft.visible=!1,this.laserRight.visible=!1)),this.barrageTimer-=t*r,this.barrageTimer<=0&&i<80&&(this.barrageTimer=this.phase===2?2.7:3.8,this._launchYarnBarrage(e,n))}_launchYarnBarrage(t,e){const n=this.phase===2?5:3,i=(this.barrageHand++%2===0?this.handLProxy:this.handRProxy).getWorldPosition(new C),s=t.body?t.body.velocity:{x:0,y:0,z:0};for(let r=0;r<n;r++){const a=1.35+r*.14,l=e.clone();if(r===0)l.x+=s.x*a*.45,l.y+=s.y*a*.2,l.z+=s.z*a*.45;else{const u=Math.random()*Math.PI*2,f=5+Math.random()*7;l.x+=Math.cos(u)*f,l.z+=Math.sin(u)*f,l.y+=(Math.random()-.4)*5}l.x=Jt.clamp(l.x,-60,60),l.z=Jt.clamp(l.z,-60,60),l.y=Math.max(1.2,l.y);const c=4.2,h=new $(this.bombMarkGeo,this.bombMarkMat.clone());h.position.copy(l),h.scale.setScalar(c),h.renderOrder=5,this.scene.add(h);const d=new $(this.bombBallGeo,this.bombBallMat);d.position.copy(i),d.castShadow=!0,this.scene.add(d),this.yarnBombs.push({from:i.clone(),to:l,t:0,fuse:a,radius:c,mark:h,ball:d})}Dt.playBossStomp()}_updateYarnBombs(t,e,n,i){for(let s=this.yarnBombs.length-1;s>=0;s--){const r=this.yarnBombs[s];r.t+=t;const a=Math.min(1,r.t/r.fuse);if(r.ball.position.lerpVectors(r.from,r.to,a),r.ball.position.y+=Math.sin(a*Math.PI)*9,r.ball.rotation.x+=t*7,r.ball.rotation.z+=t*5,r.mark.material.opacity=.06+.2*a+Math.max(0,Math.sin(r.t*18))*.1*a,!(a<1)){if(this.vfx.spawnExplosion(r.to.clone(),16726626,.75),Dt.playExplosion(.55),e&&n.distanceTo(r.to)<r.radius){const l=new C().subVectors(n,r.to).setY(.6).normalize().multiplyScalar(22);e.takeDamage(16,l),i&&i(.6)}this._removeYarnBomb(s)}}}_removeYarnBomb(t){const e=this.yarnBombs[t];this.scene.remove(e.mark),this.scene.remove(e.ball),e.mark.material.dispose(),this.yarnBombs.splice(t,1)}_clearYarnBombs(){for(let t=this.yarnBombs.length-1;t>=0;t--)this._removeYarnBomb(t)}_pickAttack(t,e){this.state="telegraph",this.glintTimer=.85;const n=this.nightmare?.8:1;this.phase===2&&(t>22||Math.random()<.38)?(this.attackType="laser",this.telegraphDuration=1.15):e>11&&t<26?(this.attackType="sweep",this.telegraphDuration=.85):t<17?(this.attackType=Math.random()<.55?"stomp":"slam",this.telegraphDuration=1.05):(this.attackType=Math.random()<.6?"slam":"sweep",this.telegraphDuration=1),this.telegraphDuration*=n,this.stateTimer=this.telegraphDuration}_syncPhysicsBodies(){this.root.updateMatrixWorld(!0);const t=new C,e=new Ds;for(const n of this.kinematicParts)n.mesh.getWorldPosition(t),n.mesh.getWorldQuaternion(e),n.body.position.set(t.x,t.y,t.z),n.body.quaternion.set(e.x,e.y,e.z,e.w)}}let us=null;function Zy(){if(us)return us;const o=1024,t=o/2,e=o*.49,n=document.createElement("canvas");n.width=n.height=o;const i=n.getContext("2d"),s=i.createRadialGradient(t*.8,t*.7,e*.05,t,t,e);s.addColorStop(0,"#f4f7ff"),s.addColorStop(.55,"#b9c3d6"),s.addColorStop(1,"#7f8aa3"),i.fillStyle=s,i.beginPath(),i.arc(t,t,e,0,Math.PI*2),i.fill();const r=22,a=e*2/r,l=e*.94;i.save(),i.beginPath(),i.arc(t,t,l,0,Math.PI*2),i.clip();for(let h=0;h<r;h++)for(let d=0;d<r;d++){const u=t-e+d*a,f=t-e+h*a,m=u+a/2-t,v=f+a/2-t;if(Math.max(Math.hypot(u-t,f-t),Math.hypot(u+a-t,f-t),Math.hypot(u-t,f+a-t),Math.hypot(u+a-t,f+a-t))>l)continue;const p=(205+120*Math.sin(Math.atan2(v,m)*1.5+Math.hypot(m,v)/e*2.4))%360,x=i.createLinearGradient(u,f,u+a,f+a);x.addColorStop(0,`hsl(${p}, 42%, 78%)`),x.addColorStop(1,`hsl(${(p+50)%360}, 48%, 63%)`),i.fillStyle=x,i.fillRect(u+2,f+2,a-4,a-4),i.strokeStyle="rgba(255,255,255,0.4)",i.lineWidth=1,i.strokeRect(u+a*.25,f+a*.25,a*.5,a*.5),i.beginPath(),i.moveTo(u+a*.25,f+a*.5),i.lineTo(u+a*.08,f+a*.5),i.moveTo(u+a*.5,f+a*.75),i.lineTo(u+a*.5,f+a*.92),i.stroke()}i.restore(),i.lineWidth=o*.022,i.strokeStyle="#d7192a",i.beginPath(),i.arc(t,t,e*.36,0,Math.PI*2),i.stroke(),i.fillStyle="#f6f7fb",i.beginPath(),i.arc(t,t,e*.33,0,Math.PI*2),i.fill();const c=e*.34;i.fillStyle="#9aa4b8";for(let h=0;h<5;h++){const d=-c/2+c*(.14+h*.18);i.fillRect(t+d,t-c*.78,c*.08,c*.2),i.fillRect(t+d,t+c*.58,c*.08,c*.2),i.fillRect(t-c*.78,t+d,c*.2,c*.08),i.fillRect(t+c*.58,t+d,c*.2,c*.08)}return i.fillStyle="#1b2442",i.fillRect(t-c*.6,t-c*.6,c*1.2,c*1.2),i.strokeStyle="#d7192a",i.lineWidth=o*.006,i.strokeRect(t-c*.5,t-c*.5,c,c),i.fillStyle="#ffffff",i.font=`900 ${Math.round(c*.34)}px "Arial Black", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("TSMC",t,t+c*.02),i.fillStyle="#3a4152",i.beginPath(),i.moveTo(t-o*.018,t+e),i.lineTo(t,t+e-o*.03),i.lineTo(t+o*.018,t+e),i.closePath(),i.fill(),us=new un(n),us.colorSpace=me,us.anisotropy=8,us}function ul(o=.46){const t=new ve,e=new $(new uo(o,64),new Se({map:Zy(),metalness:.75,roughness:.22,emissive:1711923,emissiveIntensity:.25}));e.position.z=.032,t.add(e);const n=new Se({color:13226206,metalness:.9,roughness:.28}),i=new $(new uo(o,48),new Se({color:3752015,metalness:.7,roughness:.45}));i.rotation.y=Math.PI,i.position.z=-.032,t.add(i);const s=new $(new we(o,o,.064,64,1,!0),n);s.rotation.x=Math.PI/2,t.add(s);const r=new $(new Mn(o,.026,8,64),n);r.position.z=.03,t.add(r);const a=new $(new cn(o*.9,.06,.06),new Se({color:2106414,roughness:.7}));return a.position.z=-.08,t.add(a),t.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),t}function Ky(o){const t=ee({color:16777215,shadowTint:11052228,rimColor:16757350,coolRimColor:8045823,rimStrength:.5,useZoneColor:!0}),e=new $(o,t);e.castShadow=!0,_e(e,.012,789012);const n=o.attributes.position;let i=null,s=null;for(let r=0;r<n.count;r++){const a=n.getX(r),l=n.getY(r),c=n.getZ(r);(!i||a<i.x)&&(i=new C(a,l,c)),(!s||a>s.x)&&(s=new C(a,l,c))}return o.computeBoundingBox(),{mesh:e,leftHand:i,rightHand:s,bbox:o.boundingBox.clone()}}function Jy(){const e=[],n=[],i=[];for(let r=0;r<=20;r++){const a=r/20;for(let l=0;l<=28;l++){const c=l/28,h=Math.abs(c-.5)*2,d=Math.exp(-Math.pow(h/.26,2))*Math.max(0,a-.35)*.42,u=-a*.96+d,f=Jt.lerp(.28,.52,Math.pow(a,.85)),m=Jt.lerp(.18,.28,a),v=Jt.lerp(.01,.22,a*a),g=(c-.5)*Math.PI*1.28,p=Math.sin(c*Math.PI*8)*.026*Math.pow(a,.9),x=Math.sin(g)*(f+p),y=Math.cos(g)*(m+p)+v;e.push(x,u,y),n.push(c,1-a)}}for(let r=0;r<20;r++)for(let a=0;a<28;a++){const l=r*29+a,c=l+28+1,h=c+1,d=l+1;i.push(l,d,c,c,d,h)}const s=new ge;return s.setAttribute("position",new Ht(e,3)),s.setAttribute("uv",new Ht(n,2)),s.setIndex(i),s.computeVertexNormals(),s}function Hh(o=.34,t=.048,e=.12){const n=new Cs([new C(0,0,0),new C(0,-o*.35,e*.35),new C(0,-o*.72,e*.78),new C(0,-o,e*1.15)]),i=10,s=7,r=n.computeFrenetFrames(i,!1),a=[],l=[];for(let h=0;h<=i;h++){const d=h/i,u=n.getPointAt(d),f=r.normals[h],m=r.binormals[h],v=t*Math.sin((1-d*.92)*Math.PI*.5)*(1-d*.82);for(let g=0;g<=s;g++){const p=g/s*Math.PI*2,x=Math.cos(p),y=Math.sin(p),_=u.x+(f.x*x*.65+m.x*y*1.15)*v,R=u.y+(f.y*x*.65+m.y*y*1.15)*v,b=u.z+(f.z*x*.65+m.z*y*1.15)*v;a.push(_,R,b)}}for(let h=0;h<i;h++)for(let d=0;d<s;d++){const u=h*(s+1)+d,f=u+s+1,m=f+1,v=u+1;l.push(u,f,v,f,m,v)}const c=new ge;return c.setAttribute("position",new Ht(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function Qy(o=1.48){const e=[],n=[];for(let s=0;s<=14;s++){const r=s/14,a=-r*o,l=Math.pow(r,2.1)*.085,c=r>.86?1-(r-.86)/.14*.88:1,h=.048*c,d=.011*c;e.push(0,l+h*.5,a),e.push(d,l+h*.1,a),e.push(0,l-h*.5,a),e.push(-d,l+h*.1,a)}for(let s=0;s<14;s++){const r=s*4;for(let a=0;a<4;a++){const l=(a+1)%4;n.push(r+a,r+4+a,r+l),n.push(r+4+a,r+4+l,r+l)}}const i=new ge;return i.setAttribute("position",new Ht(e,3)),i.setIndex(n),i.computeVertexNormals(),i}class tM{constructor(t,e,n,i,s,r,a,l="scout",c=null){this.scene=t,this.physWorld=e,this.gameWorld=n,this.boss=i,this.vfx=s,this.heroBodyGeo=r,this.onSupplyRefill=a,this.maxHp=100,this.hp=100,this.maxGas=100,this.gas=100,this.invulnTimer=0,this.isDead=!1,this.isGrounded=!1,this.spinAnim=0,this.yaw=0,this.pitch=.24,this.keys={},this.mouseRight=!1,this.hooks=[this._createHookState(),this._createHookState()],this.raycaster=new Vu,this.maxGrappleRange=98,this.body=new ut({mass:65,material:n.playerMat,shape:new po(.82),fixedRotation:!0,linearDamping:.08,allowSleep:!1}),this.body.position.set(0,3,36),this.physWorld.addBody(this.body),this.weaponModels=[],this.heroType=l==="captain"&&c?"captain":"scout",this.shieldInHand=!0,this.equippedIndex=0,this.throwAnim=0,this.heroType==="captain"?this._buildCaptain(c):this._buildSeamlessAnimeHero(),this.leftBladeRibbon=new lr(t,24,.42,3726591,.94),this.rightBladeRibbon=new lr(t,24,.42,3726591,.94),this.gasRibbon=new lr(t,22,.32,14219007,.52)}_createHookState(){const t=new we(.026,.026,1,6,1,!0);t.translate(0,.5,0),t.rotateX(Math.PI/2);const e=new Ue({color:13170431,transparent:!0,opacity:.92}),n=new $(t,e);n.visible=!1,n.frustumCulled=!1,this.scene.add(n);const i=new $(new zi(.3,0),new Ue({color:16768614}));return i.visible=!1,this.scene.add(i),{active:!1,targetMesh:null,localPoint:new C,worldPoint:new C,restLength:20,cable:n,anchorDot:i}}_buildSeamlessAnimeHero(){this.mesh=new ve;const t=ee({color:16777215,shadowTint:3683926,rimColor:16757350,coolRimColor:8045823,rimStrength:.65,useZoneColor:!0});this.bodyMesh=new $(this.heroBodyGeo,t),this.bodyMesh.castShadow=!0,_e(this.bodyMesh,.015,789012),this.mesh.add(this.bodyMesh);const e=ee({color:16175026,shadowTint:10252930,skinSoftness:!0}),n=ee({color:1710118,shadowTint:723476,rimColor:14174296,coolRimColor:8304895,rimStrength:.8,hairSheen:!0}),i=td(),s=ee({map:i,shadowTint:1913912,rimColor:16763e3,coolRimColor:7267071,rimStrength:.65,side:Te}),r=ee({color:5661304,shadowTint:2501694,rimColor:16764040,coolRimColor:10412287,rimStrength:.65});ee({color:15136511,shadowTint:6191260,rimColor:16777215,coolRimColor:6742783,rimStrength:.85,emissive:2267596,emissiveIntensity:.25});const a=ee({color:15909974,shadowTint:9067560,rimColor:16773290,rimStrength:.75});ee({color:2104876,shadowTint:789012,rimStrength:.5});const l=Jy();this.cloakBasePos=l.attributes.position.array.slice(),this.cloak=new $(l,s),this.cloak.position.set(0,.7,.02),this.cloak.castShadow=!0,_e(this.cloak,.012,661012),this.mesh.add(this.cloak);const c=new $(new hn(.205,24,20),e);c.scale.set(.91,1.05,.95),c.position.set(0,.98,0),_e(c,.016,1445916),this.mesh.add(c);const h=new $(new hn(.218,22,16,0,Math.PI*2,0,Math.PI*.64),n);h.position.set(0,1,0),_e(h,.016,526094),this.mesh.add(h);const d=Hh(.36,.052,.13),u=Hh(.26,.044,.1);for(let f=0;f<18;f++){const m=(f/17-.5)*Math.PI*1.48,v=new $(f%2===0?d:u,n);v.position.set(Math.sin(m)*.165,1.08+f%3*.02,Math.cos(m)*.165),v.rotation.y=m,v.rotation.x=.14+f%3*.08,_e(v,.009,526094),this.mesh.add(v)}for(let f=-2;f<=2;f++){const m=new $(u,n);m.position.set(f*.055,1.19-Math.abs(f)*.02,-.02),m.rotation.x=.65,m.rotation.z=-f*.32,this.mesh.add(m)}for(const f of[-1,1]){const m=new ve;m.position.set(f*.34,-.08,.04),m.rotation.z=-f*.22,m.rotation.x=-.24;const v=new $(new Fl(.052,.66,8,12),r);v.rotation.x=Math.PI/2,_e(v,.011,922140),m.add(v);const g=new $(new Mn(.055,.012,6,14),a);g.position.z=.24,m.add(g),this.mesh.add(m)}this.weaponModels=this._buildWeaponModels(),this.scene.add(this.mesh)}_buildWeaponModels(){const t=ee({color:5661304,shadowTint:2501694,rimColor:16764040,coolRimColor:10412287,rimStrength:.65}),e=ee({color:15136511,shadowTint:6191260,rimColor:16777215,coolRimColor:6742783,rimStrength:.85,emissive:2267596,emissiveIntensity:.25}),n=ee({color:15909974,shadowTint:9067560,rimColor:16773290,rimStrength:.75}),i=ee({color:2104876,shadowTint:789012,rimStrength:.5}),s=new ve;this.bladeTips=[];const r=Qy(1.48);for(const m of[-1,1]){const v=new ve;v.position.set(m*.43,.3,-.34),v.rotation.y=-m*.08;const g=new $(new we(.02,.022,.32,10),i);g.rotation.x=Math.PI/2,g.position.z=.14,v.add(g);const p=new $(new we(.068,.068,.016,16),n);p.rotation.x=Math.PI/2,p.position.z=-.02,v.add(p);const x=new $(r,e);x.position.z=-.03,_e(x,.006,860728),v.add(x);const y=new be;y.position.set(0,.08,-1.5),v.add(y),this.bladeTips.push(y),s.add(v)}this.mesh.add(s);const a=new ve,l=new Se({color:16755251,emissive:16737792,emissiveIntensity:1.8});for(const m of[-1,1]){const v=new $(new we(.055,.068,1.45,12),t);v.rotation.x=Math.PI/2,v.position.set(m*.45,.36,-.58),_e(v,.012,1053728),a.add(v);const g=new $(new br(.1,.38,12),l);g.rotation.x=-Math.PI/2,g.position.set(m*.45,.36,-1.45),a.add(g)}a.visible=!1,this.mesh.add(a);const c=new ve,h=new $(new we(.12,.17,1.62,16),t);h.rotation.x=Math.PI/2,h.position.set(.42,.7,-.45),_e(h,.015,1053208),c.add(h);const d=new $(new Mn(.135,.03,8,18),n);d.position.set(.42,.7,-1.25),c.add(d),c.visible=!1,this.mesh.add(c);const u=new ve,f=new $(new zi(.22,1),new Se({color:8253695,emissive:2278655,emissiveIntensity:1.8}));return f.position.set(.45,.42,-.68),u.add(f),u.visible=!1,this.mesh.add(u),[s,a,c,u]}_buildCaptain(t){this.mesh=new ve;const e=Ky(t);this.bodyMesh=e.mesh,this.mesh.add(e.mesh),this.cloak=null;const n=this._buildWeaponModels();this.mesh.remove(n[0]);const i=new ve;this.weaponModels=[i,n[1],n[2],n[3]];const s=e.leftHand,r=e.bbox;this.heldShield=ul(.46),this.heldShield.rotation.y=Math.PI,this.heldShield.position.set(s.x+.12,s.y+.16,Math.min(s.z,0)-.2),this.mesh.add(this.heldShield),this.backShield=ul(.46),this.backShield.position.set(0,r.min.y+(r.max.y-r.min.y)*.66,r.max.z*.8+.08),this.mesh.add(this.backShield),this.bladeTips=[e.leftHand,e.rightHand].map(a=>{const l=new be;return l.position.copy(a),this.mesh.add(l),l}),this.scene.add(this.mesh),this._updateShieldVisual()}_updateShieldVisual(){this.heldShield&&(this.heldShield.visible=this.shieldInHand&&this.equippedIndex===0,this.backShield.visible=this.shieldInHand&&this.equippedIndex!==0)}setShieldInHand(t){this.shieldInHand=t,this._updateShieldVisual()}getShieldAnchor(){return this.heldShield&&this.heldShield.visible?this.heldShield.getWorldPosition(new C):this.getPosition().add(new C(0,.9,0))}triggerThrowAnimation(){this.throwAnim=.28}setEquippedWeapon(t){this.equippedIndex=t,this._updateShieldVisual();for(let e=0;e<this.weaponModels.length;e++)this.weaponModels[e].visible=e===t}getPosition(){return new C(this.body.position.x,this.body.position.y,this.body.position.z)}getSpeed(){return this.body.velocity.length()}triggerSpinAnimation(){this.spinAnim=.36}refillFromSupply(){this.gas=this.maxGas,this.hp=Math.min(this.maxHp,this.hp+30),Dt.playBeep(880),Dt.playBeep(1320),this.onSupplyRefill&&this.onSupplyRefill()}takeDamage(t,e){this.invulnTimer>0||this.isDead||(this.hp=Math.max(0,this.hp-t),this.invulnTimer=1.15,Dt.playPlayerHurt(),this.releaseHook(0),this.releaseHook(1),e&&this.body.velocity.set(e.x,Math.max(e.y,12),e.z),this.hp<=0&&(this.isDead=!0))}checkAimTarget(t){this.raycaster.setFromCamera(new it(0,0),t),this.raycaster.far=this.maxGrappleRange;const e=[...this.boss.hitMeshes,...this.gameWorld.grappleTargets],n=this.raycaster.intersectObjects(e,!1);if(n.length>0){const i=n[0].object;return{inRange:!0,isBoss:!!i.userData.isBoss,bossPart:i.userData.bossPart||null,distance:n[0].distance,point:n[0].point,object:i}}return{inRange:!1,isBoss:!1,bossPart:null,distance:0}}shootHook(t,e){if(this.isDead)return!1;const n=this.checkAimTarget(e);if(!n.inRange)return!1;const i=this.hooks[t];i.active=!0,i.targetMesh=n.object,i.localPoint.copy(n.object.worldToLocal(n.point.clone())),i.worldPoint.copy(n.point),i.restLength=Math.max(4,this.getPosition().distanceTo(n.point)*.92),i.cable.visible=!0,i.anchorDot.visible=!0,Dt.playGrappleShoot(),Dt.playGrappleAttach(),this.vfx.spawnHitBurst(n.point,10089215,8);const s=n.point.clone().sub(this.getPosition()).normalize();return this.body.velocity.x+=s.x*11,this.body.velocity.y=Math.max(this.body.velocity.y+s.y*11,7.5),this.body.velocity.z+=s.z*11,!0}releaseHook(t){const e=this.hooks[t];e.active=!1,e.targetMesh=null,e.cable.visible=!1,e.anchorDot.visible=!1}hasActiveHook(){return this.hooks[0].active||this.hooks[1].active}update(t,e,n,i){this.invulnTimer>0&&(this.invulnTimer-=t);const s=this.getPosition();this.isGrounded=s.y<=1.15||Math.abs(this.body.velocity.y)<.25&&this._isNearSurface(s);const r=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),a=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=new C;this.keys.KeyW&&l.add(r),this.keys.KeyS&&l.sub(r),this.keys.KeyD&&l.add(a),this.keys.KeyA&&l.sub(a),l.lengthSq()>0&&l.normalize();const c=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.mouseRight),h=!!this.keys.Space;let d=!1;if(this.isDead)Dt.setGasJet(!1);else{if(this.isGrounded&&!this.hasActiveHook())this.body.velocity.x=Jt.lerp(this.body.velocity.x,l.x*14.5,Math.min(1,t*11)),this.body.velocity.z=Jt.lerp(this.body.velocity.z,l.z*14.5,Math.min(1,t*11)),h&&(this.body.velocity.y=13.5,this.isGrounded=!1,Dt.playGrappleShoot());else{const X=this.hasActiveHook()?24:18;if(this.body.velocity.x+=l.x*X*t,this.body.velocity.z+=l.z*X*t,h&&this.gas>1){d=!0,this.gas=Math.max(0,this.gas-22*t),this.body.velocity.y+=34*t;const z=new C;n.getWorldDirection(z),this.body.velocity.x+=z.x*16*t,this.body.velocity.z+=z.z*16*t}}let D=0;const U=new C;for(let X=0;X<2;X++){const z=this.hooks[X];if(!z.active)continue;D++,z.targetMesh&&(z.worldPoint.copy(z.localPoint),z.targetMesh.localToWorld(z.worldPoint));const Z=z.worldPoint.clone().sub(s),et=Z.length();if(et>.5){const at=Z.divideScalar(et),Vt=new C(this.body.velocity.x,this.body.velocity.y,this.body.velocity.z).dot(at);et>z.restLength&&Vt<0&&(this.body.velocity.x-=at.x*Vt*.92,this.body.velocity.y-=at.y*Vt*.92,this.body.velocity.z-=at.z*Vt*.92);let j=36;c&&this.gas>1?(d=!0,this.gas=Math.max(0,this.gas-12*t),j=66,z.restLength=Math.max(3.5,Math.min(z.restLength,et-14*t))):z.restLength=Math.min(z.restLength,et),U.addScaledVector(at,j),s.y<z.worldPoint.y&&(U.y+=11)}}D>0&&(U.divideScalar(Math.sqrt(D)),this.body.velocity.x+=U.x*t,this.body.velocity.y+=U.y*t,this.body.velocity.z+=U.z*t);const B=42,N=this.body.velocity.length();if(N>B&&this.body.velocity.scale(B/N,this.body.velocity),!d){const X=this.isGrounded?18:5.5;this.gas=Math.min(this.maxGas,this.gas+X*t)}if(Dt.setGasJet(d),d&&Math.random()<.72){const X=new C(this.body.velocity.x,this.body.velocity.y,this.body.velocity.z);X.lengthSq()<1?X.copy(r):X.normalize(),this.vfx.spawnGasPuff(s.clone().add(new C(0,.2,0)),X)}}const u=this.gameWorld.arenaRadius-2;for(const D of["x","z"]){const U=this.body.position[D];Math.abs(U)>u&&(this.body.position[D]=Math.sign(U)*u,this.body.velocity[D]*Math.sign(U)>0&&(this.body.velocity[D]=0))}this.body.position.y<.82&&(this.body.position.y=.82,this.body.velocity.y<0&&(this.body.velocity.y=0));const f=this.getPosition(),m=this.getSpeed();if(this.mesh.position.copy(f),this.isGrounded&&m>1.2?(this.mesh.position.y+=Math.abs(Math.sin(e*14))*.08,this.mesh.rotation.z=Math.sin(e*14)*.04):this.mesh.rotation.z=0,this.mesh.rotation.y=this.yaw,this.spinAnim>0?(this.spinAnim-=t,this.mesh.rotation.y+=this.spinAnim/.36*Math.PI*4,this.mesh.rotation.x=.36):this.mesh.rotation.x=this.isGrounded?0:Jt.clamp(-m*.015,-.45,0),this.throwAnim>0&&(this.throwAnim-=t,this.mesh.rotation.y+=Math.sin(Math.max(0,this.throwAnim/.28)*Math.PI)*.9),this.cloak){this.cloak.rotation.x=.08+Math.min(.85,m*.025);const D=this.cloak.geometry.attributes.position,U=D.array,B=this.cloakBasePos,N=.03+Math.min(.16,m*.006),X=7+m*.5;for(let z=0;z<D.count;z++){const Z=B[z*3],et=B[z*3+1],at=Math.max(0,-et/.96);U[z*3+2]=B[z*3+2]+Math.sin(e*X+et*5+Z*4)*N*at}D.needsUpdate=!0}this.mesh.updateMatrixWorld(!0);const v=new C(0,1,0),g=this.heroType==="scout"&&(this.spinAnim>0||m>12);this.spinAnim>0?(this.leftBladeRibbon.setColor(16750882,14161960),this.rightBladeRibbon.setColor(16768324,14690328)):(this.leftBladeRibbon.setColor(4907775,938677),this.rightBladeRibbon.setColor(4907775,938677));const p=this.bladeTips[0].getWorldPosition(new C),x=this.bladeTips[1].getWorldPosition(new C);this.leftBladeRibbon.pushPoint(p,v,g,e),this.rightBladeRibbon.pushPoint(x,v,g,e),this.gasRibbon.pushPoint(f.clone().add(new C(0,.16,0)),a,d,e);for(let D=0;D<2;D++){const U=this.hooks[D];if(!U.active)continue;const B=a.clone().multiplyScalar(D===0?-.36:.36),N=f.clone().add(B).add(new C(0,-.05,0)),X=N.distanceTo(U.worldPoint);U.cable.position.copy(N),U.cable.lookAt(U.worldPoint),U.cable.scale.set(1,1,Math.max(.1,X)),U.anchorDot.position.copy(U.worldPoint),U.anchorDot.rotation.y=e*6}const y=68+Math.min(22,m*.55);n.fov=Jt.lerp(n.fov,y,Math.min(1,t*6)),n.updateProjectionMatrix(),this.frontView=Jt.lerp(this.frontView||0,this.keys.KeyC?1:0,Math.min(1,t*5));const _=this.frontView,R=a.clone().multiplyScalar(.62*(1-_)),b=f.clone().add(new C(0,1.62-.72*_,0)).add(R),E=this.yaw+Math.PI*_,P=Jt.lerp(this.pitch,.1,_),w=new C(Math.sin(E)*Math.cos(P),-Math.sin(P),Math.cos(E)*Math.cos(P)),M=5.6-2*_,L=b.clone().addScaledVector(w,M);L.y=Math.max(.95,L.y),i>.01&&(L.x+=(Math.random()-.5)*i*1.4,L.y+=(Math.random()-.5)*i*1.4,L.z+=(Math.random()-.5)*i*1.4),n.position.copy(L);const F=b.clone().addScaledVector(w,-30);_>.001&&F.lerp(f.clone().add(new C(0,.75,0)),_),n.lookAt(F)}_isNearSurface(t){const e=new C(0,-1,0);return this.raycaster.set(t,e),this.raycaster.far=1.15,this.raycaster.intersectObjects(this.gameWorld.grappleTargets,!1).length>0}}class eM{constructor(t){this.scene=t,this.particles=[],this.celPuffs=[],this.shockwaves=[],this.slashes=[],this.lightnings=[],this.flashLights=[],this.glowTex=_s("glow"),this.smokeTex=_s("smoke"),this.ringGeo=new Rs(.62,1,44),this.puffGeo=new Tr(1,2),this.smokePuffMat=ee({color:8157852,shadowTint:2894408,rimColor:16747592,coolRimColor:9226495,rimPower:2.2,rimStrength:.78}),this.darkSmokeMat=ee({color:4341076,shadowTint:1578536,rimColor:16738352,rimPower:2,rimStrength:.92})}_spawnSprite(t,e,n,i,s,r,a,l=!0){const c=new wr({map:l?this.glowTex:this.smokeTex,color:e,transparent:!0,opacity:l?.95:.48,blending:l?rn:Ni,depthWrite:!1}),h=new Ll(c);h.position.copy(t),h.scale.setScalar(n),this.scene.add(h),this.particles.push({mesh:h,vel:i,life:s,maxLife:s,gravity:r,grow:a,baseOpacity:l?.95:.45})}_spawnCelPuff(t,e,n,i,s,r,a){const l=new $(this.puffGeo,e);l.position.copy(t),l.scale.setScalar(n),l.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),this.scene.add(l),this.celPuffs.push({mesh:l,vel:i,life:s,maxLife:s,gravity:r,grow:a,initSize:n})}spawnLightningBurst(t,e=16770133,n=5,i=6.5){for(let s=0;s<n;s++){const r=[t.clone()],a=new C((Math.random()-.5)*2,(Math.random()-.25)*2,(Math.random()-.5)*2).normalize(),l=7;for(let f=1;f<=l;f++){const m=t.clone().addScaledVector(a,f/l*i);m.x+=(Math.random()-.5)*2.1,m.y+=(Math.random()-.5)*2.1,m.z+=(Math.random()-.5)*2.1,r.push(m)}const c=new Cs(r),h=new Oi(c,14,.085,5,!1),d=new Ue({color:s%2===0?e:8320767,transparent:!0,opacity:1}),u=new $(h,d);this.scene.add(u),this.lightnings.push({mesh:u,life:.22+Math.random()*.12,maxLife:.32})}}spawnFlashLight(t,e=16746547,n=65,i=38,s=.35){const r=new Ou(e,n,i,1.5);r.position.copy(t),this.scene.add(r),this.flashLights.push({light:r,life:s,maxLife:s,baseIntensity:n})}spawnHitBurst(t,e=16768853,n=18){for(let i=0;i<n;i++){const s=new C((Math.random()-.5)*28,Math.random()*18+3,(Math.random()-.5)*28);this._spawnSprite(t,i%3===0?16777215:e,.55+Math.random()*1,s,.38+Math.random()*.32,24,-.8,!0)}this.spawnFlashLight(t,e,32,18,.16)}spawnExplosion(t,e=16737826,n=1){this.spawnFlashLight(t,e,95*n,52*n,.45);const i=new Ue({color:e===5628671?12777727:16771230});this._spawnCelPuff(t,i,1.2*n,new C(0,1.2,0),.22,0,11*n);const s=Math.round(9*n);for(let a=0;a<s;a++){const l=new C((Math.random()-.5)*18*n,(Math.random()*12+3)*n,(Math.random()-.5)*18*n),c=a%2===0&&e!==5628671;this._spawnCelPuff(t.clone().add(new C((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2)),c?this.darkSmokeMat:this.smokePuffMat,(.85+Math.random()*.95)*n,l,.62+Math.random()*.5,-3.5,2.4*n)}const r=Math.round(24*n);for(let a=0;a<r;a++){const l=a%3===0?16777215:e,c=new C((Math.random()-.5)*38*n,(Math.random()*22+5)*n,(Math.random()-.5)*38*n);this._spawnSprite(t,l,(1.1+Math.random()*1.6)*n,c,.42+Math.random()*.4,16,1.6*n,!0)}this.spawnLightningBurst(t,e===5628671?8321279:16768341,6,8.5*n),this.spawnShockwave(t,e,16*n),this.spawnShockwave(t.clone().add(new C(0,.35,0)),16777215,11*n)}spawnSteam(t,e=1){const n=new C((Math.random()-.5)*3,3.8+Math.random()*4,(Math.random()-.5)*3);this._spawnSprite(t,11846376,1.15*e,n,.62,-2.5,2.5*e,!1)}spawnGasPuff(t,e){const n=e.clone().multiplyScalar(-6).add(new C((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2));this._spawnSprite(t,12119807,.72,n,.24,-1,2,!0)}spawnShockwave(t,e=16755251,n=18){const i=new Ue({color:e,side:Te,transparent:!0,opacity:.92,blending:rn,depthWrite:!1}),s=new $(this.ringGeo,i);s.position.copy(t),s.rotation.x=-Math.PI/2,this.scene.add(s),this.shockwaves.push({mesh:s,life:.52,maxLife:.52,maxRadius:n})}spawnSlashArc(t,e,n,i=!1){const s=new Rs(1.3,4.8,48,2,-Math.PI*.85,Math.PI*1.7),r=new ye({side:Te,transparent:!0,depthWrite:!1,uniforms:{uPrimary:{value:new Mt(i?16750872:3066111)},uSecondary:{value:new Mt(i?14161960:937141)},uProgress:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform float uProgress;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

        void main() {
          float arcFade = sin(vUv.x * 3.14159265);
          float n = noise(vec2(vUv.x * 16.0 - uProgress * 8.0, vUv.y * 6.0)) * 0.65
                  + noise(vec2(vUv.x * 32.0, vUv.y * 12.0)) * 0.35;

          float radial = abs(vUv.y - 0.58) * 2.0 + (n - 0.5) * 0.45;
          if (radial > 0.92) discard;

          // Ukiyo-e layers: white foam/flame crest + elemental wave + dark sumi-e ink outline!
          vec3 col = mix(uSecondary, uPrimary, smoothstep(0.75, 0.2, radial));
          float whiteCrest = smoothstep(0.28, 0.04, radial) + smoothstep(0.78, 0.90, radial) * 0.9;
          col = mix(col, vec3(1.0, 0.99, 0.94), clamp(whiteCrest, 0.0, 1.0));
          float inkBorder = smoothstep(0.84, 0.92, radial);
          col = mix(col, vec3(0.05, 0.04, 0.09), inkBorder * 0.9);

          float alpha = pow(arcFade, 0.55) * (1.0 - uProgress);
          gl_FragColor = vec4(col, alpha);
        }
      `}),a=new $(s,r);a.position.copy(t),a.rotation.order="YXZ",a.rotation.y=e,a.rotation.x=Math.PI/2+n*.4+(Math.random()-.5)*.5,a.rotation.z=Math.random()*Math.PI*2,this.scene.add(a),this.slashes.push({mesh:a,life:.3,maxLife:.3})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t);const i=n.life/n.maxLife;n.mesh.material.opacity=i*n.baseOpacity;const s=Math.max(.08,n.mesh.scale.x+n.grow*t);n.mesh.scale.setScalar(s)}for(let e=this.celPuffs.length-1;e>=0;e--){const n=this.celPuffs[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),this.celPuffs.splice(e,1);continue}n.vel.y-=n.gravity*t,n.vel.multiplyScalar(Math.pow(.25,t)),n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=t*1.8,n.mesh.rotation.y+=t*1.4;const i=n.life/n.maxLife,s=i>.35?1+(1-i)*n.grow:i/.35*(1+.65*n.grow);n.mesh.scale.setScalar(Math.max(.05,n.initSize*s))}for(let e=this.lightnings.length-1;e>=0;e--){const n=this.lightnings[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.lightnings.splice(e,1);continue}n.mesh.material.opacity=n.life/n.maxLife*(Math.random()>.25?1:.2)}for(let e=this.flashLights.length-1;e>=0;e--){const n=this.flashLights[e];if(n.life-=t,n.life<=0){this.scene.remove(n.light),this.flashLights.splice(e,1);continue}n.light.intensity=n.baseIntensity*(n.life/n.maxLife)}for(let e=this.shockwaves.length-1;e>=0;e--){const n=this.shockwaves[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.shockwaves.splice(e,1);continue}const i=1-n.life/n.maxLife,s=1+i*n.maxRadius;n.mesh.scale.set(s,s,s),n.mesh.material.opacity=(1-i)*.9}for(let e=this.slashes.length-1;e>=0;e--){const n=this.slashes[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.slashes.splice(e,1);continue}const i=1-n.life/n.maxLife;n.mesh.rotation.z+=t*18,n.mesh.scale.setScalar(1+i*.85),n.mesh.material.uniforms.uProgress.value=i}}}const fr=[{id:0,type:"blades",key:"1",name:"日輪雙刃",short:"呼吸法斬擊",desc:"水之呼吸／火之神神樂！速度越快傷害越高，後頸 4 倍爆擊",cooldown:.3,maxAmmo:1/0,reloadTime:0,color:"#52e5ff"},{id:1,type:"spear",key:"2",name:"霹靂雷槍",short:"雷之貫穿",desc:"纏繞雷電貫穿巨人身軀並轟雷引爆，高爆發破甲",cooldown:.42,maxAmmo:6,reloadTime:3,color:"#ffaa38"},{id:2,type:"cannon",key:"3",name:"煉獄炎砲",short:"炎之重砲",desc:"拋物線實體赤炎砲彈，震飛雜物並大幅累積失衡值",cooldown:.65,maxAmmo:5,reloadTime:3.4,color:"#ff6844"},{id:3,type:"cryo",key:"4",name:"霞冰爆陣",short:"冰霧封鎖",desc:"凍結減緩巨人行動 55% 並強制震暈失衡",cooldown:.95,maxAmmo:3,reloadTime:5.5,color:"#73d8ff"}],nM={id:4,type:"shield",key:"1",name:"台積電盾牌",short:"晶圓回旋盾",desc:"丟出晶圓盾牌，命中後自動彈射下一個部位再飛回手上；速度越快越痛，後頸照樣爆擊",cooldown:.22,maxAmmo:1/0,reloadTime:0,color:"#ff4655"},iM={scout:fr,captain:[nM,...fr.slice(1)]};class sM{constructor(t,e,n,i,s,r,a,l,c,h=fr){this.scene=t,this.physWorld=e,this.gameWorld=n,this.boss=i,this.vfx=s,this.onDamagePopup=r,this.onCameraShake=a,this.onWeaponSelect=l,this.onImpact=c,this.list=h,this.currentWeapon=0,this.cooldown=0,this.ammo=this.list.map(d=>d.maxAmmo),this.reloadTimers=this.list.map(()=>0),this.projectiles=[],this.raycaster=new Vu,this.time=0,this.shieldRibbon=null,this.lastShieldPos=new C}selectWeapon(t){t>=0&&t<this.list.length&&(this.currentWeapon=t,this.onWeaponSelect&&this.onWeaponSelect(t))}refillAllAmmo(){for(let t=0;t<this.list.length;t++)this.ammo[t]=this.list[t].maxAmmo,this.reloadTimers[t]=0}fire(t,e){if(this.cooldown>0)return;const n=this.list[this.currentWeapon];if(!(n.type==="shield"&&!t.shieldInHand)){if(n.maxAmmo!==1/0&&this.ammo[this.currentWeapon]<=0){Dt.playBeep(320);return}this.cooldown=n.cooldown,n.maxAmmo!==1/0&&this.ammo[this.currentWeapon]--,n.type==="blades"?this._fireBlades(t,e):n.type==="spear"?this._fireThunderSpear(t,e):n.type==="cannon"?this._fireCannonball(t,e):n.type==="cryo"?this._fireCryoBomb(t,e):n.type==="shield"&&this._fireShield(t,e)}}_fireShield(t,e){const n=this._getAimDirection(t,e),i=t.getShieldAnchor().addScaledVector(n,.9),s=ul(.46);s.scale.setScalar(1.3),s.position.copy(i),this.scene.add(s),t.setShieldInHand(!1),t.triggerThrowAnimation(),Dt.playBladeSlash(.85),this.shieldRibbon||(this.shieldRibbon=new lr(this.scene,22,.8,16729685,.85),this.shieldRibbon.setColor(16729685,2372986)),this.projectiles.push({type:"shield",mesh:s,player:t,pos:i.clone(),vel:n.clone().multiplyScalar(76),phase:"out",traveled:0,maxDist:64,ricochets:2,hitObjects:new Set,returnHits:new Set,retSpeed:55,spin:0,life:7,power:1+Math.min(1,t.getSpeed()/34)*.9})}_shieldStrikeBoss(t,e,n,i=1){const s=e.userData.bossPart,r=this.boss.takeDamage(Math.round(200*t.power*i),s,n,1.5);t.hitObjects.add(e),Dt.playHit(r.isCrit),this.vfx.spawnHitBurst(n,16729685,16),this.vfx.spawnHitBurst(n,14674431,10),r.isCrit&&(this.vfx.spawnLightningBurst(n,16738938,5,6.5),this.onImpact&&this.onImpact(.9)),this.onDamagePopup(n,r.finalDamage,r.isCrit,r.label||"台積電盾擊!"),this.onCameraShake(r.isCrit?.6:.26)}_shieldNextTarget(t,e){let n=null,i=1/0;const s=new C;for(const r of this.boss.hitMeshes){if(t.hitObjects.has(r)||r.userData.bossPart==="nape")continue;r.getWorldPosition(s);const a=s.distanceTo(e);a>24||a<.5||a<i&&(i=a,n={obj:r,pos:s.clone(),dist:a})}return n}_updateShield(t,e,n,i){if(t.spin+=e*24,t.phase==="out"){const r=t.vel.clone().multiplyScalar(e),a=r.length();this.raycaster.set(t.pos,r.clone().divideScalar(a)),this.raycaster.far=a+.6;const l=this.raycaster.intersectObjects(n,!1).find(c=>!t.hitObjects.has(c.object));if(l)if(t.pos.copy(l.point),l.object.userData.isBoss){this._shieldStrikeBoss(t,l.object,l.point,t.bounced?.6:1),t.bounced=!0;const c=t.ricochets>0?this._shieldNextTarget(t,l.point):null;c?(t.ricochets--,t.vel.copy(c.pos).sub(l.point).normalize().multiplyScalar(76),t.traveled=0,t.maxDist=c.dist+6):t.phase="return"}else Dt.playBeep(2300),this.vfx.spawnHitBurst(l.point,15265535,10),this.gameWorld.applyExplosionImpulse(l.point,4.5,9),t.phase="return";else t.pos.add(r),t.traveled+=a,t.traveled>t.maxDist&&(t.phase="return"),t.pos.y<.35&&(t.pos.y=.35,Dt.playBeep(2e3),this.vfx.spawnHitBurst(t.pos,15265535,8),t.phase="return")}else{const a=t.player.getPosition().add(new C(0,.9,0)).sub(t.pos),l=a.length();if(t.retSpeed=Math.min(115,t.retSpeed+90*e),l<Math.max(1.5,t.retSpeed*e)||t.life<=0){this.scene.remove(t.mesh),t.player.setShieldInHand(!0),Dt.playGrappleAttach(),this.vfx.spawnHitBurst(t.player.getPosition().add(new C(0,.9,0)),16729685,6),this.projectiles.splice(i,1);return}t.pos.addScaledVector(a.divideScalar(l),t.retSpeed*e);const c=this._findClosestBossPart(t.pos,.6);if(c&&c.part!=="nape"&&!t.returnHits.has(c.part)){t.returnHits.add(c.part);const h=this.boss.hitMeshes.find(d=>d.userData.bossPart===c.part);h&&this._shieldStrikeBoss(t,h,t.pos.clone(),.4)}}t.mesh.position.copy(t.pos),t.mesh.rotation.set(-Math.PI/2+.22,0,t.spin);const s=new C().crossVectors(t.vel.lengthSq()>0&&t.phase==="out"?t.vel:new C(1,0,0),new C(0,1,0));s.lengthSq()<1e-6&&s.set(1,0,0),this.shieldRibbon.pushPoint(t.pos,s.normalize(),!0,this.time),this.lastShieldPos.copy(t.pos)}_getAimDirection(t,e){const n=new C;e.getWorldDirection(n),this.raycaster.setFromCamera(new it(0,0),e);const i=[...this.boss.hitMeshes,...this.gameWorld.grappleTargets],s=this.raycaster.intersectObjects(i,!1),r=t.getPosition().add(new C(0,.9,0));return s.length>0&&s[0].distance>3.5?s[0].point.clone().sub(r).normalize():n}_fireBlades(t,e){const n=t.getPosition(),i=t.getSpeed(),s=Math.min(1,i/34);Dt.playBladeSlash(s),t.triggerSpinAnimation();const r=new C;e.getWorldDirection(r);const a=n.clone().addScaledVector(r,2.8);let l=null,c=1/0;const h=this.boss.getNapeWorldPos(),d=a.distanceTo(h);if(d<6.4)l={part:"nape",point:h.clone(),dist:d};else for(const u of this.boss.kinematicParts){const f=new C(u.body.position.x,u.body.position.y,u.body.position.z),v=(u.body.shapes[0].radius||u.body.shapes[0].radiusTop||2)+4.8+s*1.8,g=a.distanceTo(f);if(g<v){const p=u.mesh.userData.bossPart==="nape"?g*.3:g;if(p<c){c=p;const x=a.clone().lerp(f,.55);l={part:u.mesh.userData.bossPart,point:x,dist:g}}}}if(l){const u=135+i*11.5,f=this.boss.takeDamage(u,l.part,l.point,1.35);this.vfx.spawnSlashArc(l.point,t.yaw,t.pitch,f.isCrit),f.isCrit&&(this.vfx.spawnSlashArc(l.point,t.yaw+.5,-t.pitch,!0),this.vfx.spawnLightningBurst(l.point,16766282,6,7.5),this.onImpact&&this.onImpact(1)),this.onDamagePopup(l.point,f.finalDamage,f.isCrit,f.label),this.onCameraShake(f.isCrit?.65:.24),l.part==="nape"&&!t.isGrounded&&(t.body.velocity.y=Math.max(t.body.velocity.y,11))}else this.vfx.spawnSlashArc(a,t.yaw,t.pitch,s>.65),this.gameWorld.applyExplosionImpulse(a,6.5,10)}_fireThunderSpear(t,e){Dt.playRocketLaunch();const n=t.getPosition().add(new C(0,1.1,0)),i=this._getAimDirection(t,e);n.addScaledVector(i,1.4);const s=new ve,r=new $(new we(.1,.13,2.2,8),new Se({color:3817546,metalness:.7,roughness:.3}));r.rotation.x=Math.PI/2,s.add(r);const a=new $(new br(.18,.55,8),new Se({color:16759603,emissive:16742144,emissiveIntensity:2.4}));a.rotation.x=Math.PI/2,a.position.z=1.25,s.add(a),s.position.copy(n),s.lookAt(n.clone().add(i)),this.scene.add(s),this.projectiles.push({type:"spear",mesh:s,tipMat:a.material,pos:n.clone(),vel:i.clone().multiplyScalar(82),life:4.5,stuck:!1,stuckMesh:null,stuckLocalPos:null,stuckPart:null,fuseTimer:.95,beepAccum:0})}_fireCannonball(t,e){Dt.playCannonFire(),this.onCameraShake(.28);const n=t.getPosition().add(new C(0,1.2,0)),i=this._getAimDirection(t,e);n.addScaledVector(i,1.8);const s=.52,r=new $(new hn(s,14,12),new Se({color:16733474,emissive:16729088,emissiveIntensity:2,roughness:.3}));r.castShadow=!0,r.position.copy(n),this.scene.add(r);const a=new ut({mass:48,shape:new po(s),linearDamping:.02});a.position.set(n.x,n.y,n.z);const l=64;a.velocity.set(i.x*l,i.y*l+4.5,i.z*l),this.physWorld.addBody(a),this.projectiles.push({type:"cannon",mesh:r,body:a,life:5,exploded:!1})}_fireCryoBomb(t,e){Dt.playRocketLaunch();const n=t.getPosition().add(new C(0,1.2,0)),i=this._getAimDirection(t,e);n.addScaledVector(i,1.5);const s=.48,r=new $(new zi(s,1),new Se({color:7531775,emissive:1882367,emissiveIntensity:2.2,roughness:.15}));r.position.copy(n),this.scene.add(r);const a=new ut({mass:16,shape:new po(s),linearDamping:.04});a.position.set(n.x,n.y,n.z);const l=52;a.velocity.set(i.x*l,i.y*l+6.5,i.z*l),this.physWorld.addBody(a),this.projectiles.push({type:"cryo",mesh:r,body:a,life:4.5,exploded:!1})}_detonateSpear(t){const e=t.mesh.position.clone();if(Dt.playExplosion(1.25),this.vfx.spawnExplosion(e,16755234,1.45),this.vfx.spawnLightningBurst(e,16772693,8,12),this.gameWorld.applyExplosionImpulse(e,22,32),this.onCameraShake(.65),this.onImpact&&this.onImpact(.75),t.stuckPart){const n=this.boss.takeDamage(620,t.stuckPart,e,1.6);this.onDamagePopup(e,n.finalDamage,n.isCrit,n.label||"霹靂雷槍爆破!")}else{const n=this._findClosestBossPart(e,9.5);if(n){const i=this.boss.takeDamage(460,n.part,e,1.4);this.onDamagePopup(e,i.finalDamage,i.isCrit,i.label||"雷槍波及!")}}this.scene.remove(t.mesh)}_findClosestBossPart(t,e){let n=null,i=1/0;for(const s of this.boss.kinematicParts){const r=new C(s.body.position.x,s.body.position.y,s.body.position.z),a=s.body.shapes[0].radius||s.body.shapes[0].radiusTop||2,l=t.distanceTo(r)-a;l<e&&l<i&&(i=l,n={part:s.mesh.userData.bossPart,point:r})}return n}update(t){this.cooldown>0&&(this.cooldown-=t),this.time+=t;for(let i=0;i<this.list.length;i++){const s=this.list[i];s.maxAmmo!==1/0&&this.ammo[i]<s.maxAmmo&&(this.reloadTimers[i]+=t,this.reloadTimers[i]>=s.reloadTime&&(this.reloadTimers[i]=0,this.ammo[i]++))}const e=[...this.boss.hitMeshes,...this.gameWorld.grappleTargets];let n=!1;for(let i=this.projectiles.length-1;i>=0;i--){const s=this.projectiles[i];if(s.life-=t,s.type==="shield"){n=!0,this._updateShield(s,t,e,i);continue}if(s.type==="spear")if(s.stuck){if(s.stuckMesh){const r=s.stuckLocalPos.clone();s.stuckMesh.localToWorld(r),s.mesh.position.copy(r)}s.fuseTimer-=t,s.beepAccum+=t,s.beepAccum>.2&&(s.beepAccum=0,Dt.playBeep(1450),s.tipMat.emissiveIntensity=s.tipMat.emissiveIntensity>2.5?.6:5.2,this.vfx.spawnLightningBurst(s.mesh.position,16770133,2,3.2)),s.fuseTimer<=0&&(this._detonateSpear(s),this.projectiles.splice(i,1))}else{const r=s.vel.clone().multiplyScalar(t);s.vel.y-=6.5*t;const a=r.length();if(a>.001){this.raycaster.set(s.pos,r.clone().normalize()),this.raycaster.far=a+.6;const l=this.raycaster.intersectObjects(e,!1);if(l.length>0){const c=l[0];s.stuck=!0,s.stuckMesh=c.object,s.stuckLocalPos=c.object.worldToLocal(c.point.clone()),s.stuckPart=c.object.userData.isBoss?c.object.userData.bossPart:null,s.mesh.position.copy(c.point),Dt.playGrappleAttach(),this.vfx.spawnLightningBurst(c.point,16770133,4,4.5);continue}}s.pos.add(r),s.mesh.position.copy(s.pos),s.mesh.lookAt(s.pos.clone().add(s.vel)),Math.random()<.35&&this.vfx.spawnLightningBurst(s.pos,16770133,1,2.2),(s.pos.y<=.2||s.life<=0)&&(this._detonateSpear(s),this.projectiles.splice(i,1))}else if(s.type==="cannon"||s.type==="cryo"){s.mesh.position.copy(s.body.position),s.mesh.quaternion.copy(s.body.quaternion),s.type==="cryo"?(s.mesh.rotation.x+=t*7,s.mesh.rotation.y+=t*5):Math.random()<.7&&this.vfx.spawnHitBurst(s.mesh.position,16742178,2);const r=this._findClosestBossPart(s.mesh.position,s.type==="cannon"?2.6:3.2),a=s.mesh.position.y<=.75;if(r||a||s.life<=0){const l=s.mesh.position.clone();if(s.type==="cannon"){Dt.playExplosion(1),this.vfx.spawnExplosion(l,16733474,1.3),this.gameWorld.applyExplosionImpulse(l,20,38),this.onCameraShake(.48),this.onImpact&&this.onImpact(.5);const c=r||this._findClosestBossPart(l,8.5);if(c){const h=this.boss.takeDamage(430,c.part,l,2.3);this.onDamagePopup(l,h.finalDamage,h.isCrit,h.label||"煉獄炎砲!")}}else{Dt.playIceBurst(),this.vfx.spawnExplosion(l,5628671,1.42),this.gameWorld.applyExplosionImpulse(l,24,24),this.onCameraShake(.38),this.onImpact&&this.onImpact(.55);const c=r||this._findClosestBossPart(l,15);if(c){this.boss.applyCryoSlow(5.5,36);const h=this.boss.takeDamage(260,c.part,l,1.5);this.onDamagePopup(l,h.finalDamage,!0,"霞冰爆凍結 + 失衡!")}}this.scene.remove(s.mesh),this.physWorld.removeBody(s.body),this.projectiles.splice(i,1)}}}!n&&this.shieldRibbon&&this.shieldRibbon.pushPoint(this.lastShieldPos,new C(1,0,0),!1,this.time)}}const gi=document.getElementById("game-canvas"),oM=document.getElementById("hud"),rM=document.getElementById("start-screen"),go=document.getElementById("pause-screen"),sd=document.getElementById("end-screen"),aM=document.getElementById("world-overlay"),to=document.getElementById("nape-indicator"),lM=document.getElementById("speed-lines"),Gh=document.getElementById("damage-vignette"),cM=document.getElementById("boss-hp-fill"),hM=document.getElementById("boss-hp-text"),uM=document.getElementById("boss-stagger-fill"),Wh=document.getElementById("boss-phase-badge"),dM=document.getElementById("boss-avatar-wrap"),Ei=document.getElementById("boss-alert"),tr=document.getElementById("crosshair"),er=document.getElementById("ch-label"),fM=document.getElementById("speed-val"),pM=document.getElementById("speed-mult"),mM=document.getElementById("player-hp-fill"),gM=document.getElementById("player-hp-text"),vM=document.getElementById("player-gas-fill"),xM=document.getElementById("player-gas-text"),qh=document.getElementById("weapon-bar"),_M=document.getElementById("toast-area"),ii=new Tv({canvas:gi,antialias:!0,powerPreference:"high-performance"});ii.setSize(window.innerWidth,window.innerHeight);ii.setPixelRatio(Math.min(window.devicePixelRatio,2));ii.shadowMap.enabled=!0;ii.shadowMap.type=jh;ii.toneMapping=xl;ii.toneMappingExposure=1.08;const qe=new Ke(72,window.innerWidth/window.innerHeight,.2,480),yM=new rl(ii),MM=yM.fromScene(new Dy,.04);let qn,jn,ps,ms,Kt,At,Pe,on,pr,Be="title",od="normal";const rd="titanBoss.captainUnlocked";function Wl(){try{return localStorage.getItem(rd)==="1"}catch{return!1}}function wM(o){try{o&&localStorage.setItem(rd,"1")}catch{}ad(o)}const Di={name:"台積電隊長",desc:"丟出晶圓盾牌・彈射回旋",avatar:"./assets/captain_avatar.png"};function ad(o=Wl()){const t=document.getElementById("hero-opt-captain");if(!t)return;const e=t.querySelector("input");t.classList.toggle("locked",!o),e.disabled=!o,t.title=o?"":"擊敗「魔王降臨」難度的大魔王即可解鎖";const n=t.querySelector(".hero-icon, img");if(o&&n.tagName!=="IMG"){const i=document.createElement("img");i.src=Di.avatar,i.alt=Di.name,n.replaceWith(i)}else if(!o&&n.tagName==="IMG"){const i=document.createElement("span");i.className="hero-icon hero-mystery",i.textContent="？",n.replaceWith(i)}t.querySelector(".hero-name").textContent=o?Di.name:"？？？",t.querySelector(".hero-desc").textContent=o?Di.desc:"",!o&&e.checked&&(document.querySelector('input[name="hero"][value="scout"]').checked=!0)}ad();let Ar=new ku,mr=0,ql=0,gr=0,ys=0,vr=0,Ms=0,dl=100,fl=1,cr=!1,io=0;const SM={uniforms:{tDiffuse:{value:null},uImpact:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uImpact;
    varying vec2 vUv;

    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir);

      // Subtle radial chromatic aberration that spikes dramatically on CRIT / Explosion impacts!
      float ca = 0.0012 + uImpact * 0.014;
      vec2 off = dir * ca;
      float r = texture2D(tDiffuse, vUv + off).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - off).b;
      vec3 col = vec3(r, g, b);

      // Anime Blu-ray warm golden-hour vibrancy & crisp contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.16);
      col *= vec3(1.03, 1.005, 0.98);
      col = smoothstep(vec3(-0.02), vec3(1.02), col);

      // Brief high-contrast sakuga impact luminance flash on CRIT!
      col += vec3(0.26, 0.22, 0.14) * uImpact * uImpact;

      // Soft cinematic anime film edge vignette
      float vig = smoothstep(0.95, 0.38, dist);
      col *= mix(0.76, 1.0, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `},pl=[];function ld(){qh.innerHTML="",pl.length=0;for(const o of Pe?Pe.list:fr){const t=document.createElement("div");t.className="weapon-slot",t.style.setProperty("--w-color",o.color),t.innerHTML=`
      <div class="w-top">
        <span class="w-key">${o.key}</span>
        <span class="w-ammo">∞</span>
      </div>
      <div class="w-name">${o.name}</div>
      <div class="w-reload-track"><div class="w-reload-fill"></div></div>
    `,qh.appendChild(t),pl.push({el:t,ammoEl:t.querySelector(".w-ammo"),reloadEl:t.querySelector(".w-reload-fill")})}}ld();function vo(o){const t=document.createElement("div");t.className="toast",t.textContent=o,_M.appendChild(t),setTimeout(()=>t.remove(),2200)}function cd(o){ys=Math.min(1.6,Math.max(ys,o))}function bM(o,t,e,n){if(t<=0)return;ql++,t>gr&&(gr=t);const i=o.clone().project(qe);if(i.z>1)return;const s=(i.x*.5+.5)*window.innerWidth,r=(-i.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className=`dmg-popup ${e?"crit":"normal"}`,a.style.left=`${s}px`,a.style.top=`${r}px`,a.innerHTML=`${e?"💥 ":""}${t}${n?`<span class="dmg-sub">${n}</span>`:""}`,aM.appendChild(a),setTimeout(()=>a.remove(),960)}let Xl=null,hd=null,ud=null;function dd(o="normal",t="scout"){qn=new Ru,qn.environment=MM.texture,qn.environmentIntensity=.45,jn=new vy({gravity:new S(0,-24,0)}),jn.broadphase=new fs(jn),jn.allowSleep=!0,ms=new eM(qn),ps=new Gy(qn,jn),Kt=new $y(qn,jn,ps,ms,Xl,o),At=new tM(qn,jn,ps,Kt,ms,hd,()=>{Pe.refillAllAmmo(),vo("⚡ 補給完成！瓦斯・彈藥已全滿 +30 HP")},t,ud),Pe=new sM(qn,jn,ps,Kt,ms,bM,cd,n=>At.setEquippedWeapon(n),n=>{Ms=Math.min(1,Math.max(Ms,n)),n>=.85&&(vr=.048)},iM[At.heroType]),ld(),on&&on.dispose(),on=new Cy(ii),on.addPass(new Ry(qn,qe));const e=new Ps(new it(window.innerWidth,window.innerHeight),.42,.55,1.12);on.addPass(e),pr=new Qu(SM),on.addPass(pr),on.addPass(new Iy),mr=0,ql=0,gr=0,ys=0,vr=0,Ms=0,dl=At.hp,fl=1,cr=!1,io=0}const ya=document.getElementById("btn-start"),EM="開始討伐！獻出心臟！";Promise.all([cs("./assets/boss_sculpt.bin"),cs("./assets/hero_sculpt.bin"),cs("./assets/boss_head.bin"),cs("./assets/boss_hair.bin"),cs("./assets/boss_hand.bin"),cs("./assets/captain.bin").catch(()=>null)]).then(([o,t,e,n,i,s])=>{Xl={body:o,head:e,hair:n,hand:i},hd=t,ud=s,dd("normal"),fd(),ya.disabled=!1,ya.textContent=EM}).catch(o=>{console.error(o),ya.textContent="模型載入失敗，請重新整理頁面"});function Cr(){if(gi.requestPointerLock)try{const o=gi.requestPointerLock();o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}}function Yl(){if(!Xl)return;Dt.init();const o=document.querySelector('input[name="difficulty"]:checked'),t=o?o.value:"normal",e=document.querySelector('input[name="hero"]:checked');let n=e?e.value:"scout";n==="captain"&&!Wl()&&(n="scout"),od=t,dd(t,n),rM.classList.add("hidden"),go.classList.add("hidden"),sd.classList.add("hidden"),oM.classList.remove("hidden"),Be="playing",Ar.getDelta(),Cr(),vo("⚔️ 鎖定高塔或巨人按「右鍵」飛躍！削弱腳踝或直取發光後頸！")}function Xh(o){Be=o?"victory":"defeat",document.pointerLockElement&&document.exitPointerLock(),Dt.setGasJet(!1);const t=document.getElementById("end-badge"),e=document.getElementById("end-title"),n=document.getElementById("end-desc"),i=document.getElementById("end-stats"),s=document.getElementById("end-unlock");s.classList.add("hidden"),o?(t.textContent="VICTORY",t.className="end-badge",e.textContent="大魔王討伐成功！",n.textContent="後頸已被精準貫穿，32 公尺針織大魔王化作蒸氣倒下！人類獲得了勝利！",od==="nightmare"&&!Wl()&&(wM(!0),document.querySelector('input[name="hero"][value="captain"]').checked=!0,s.innerHTML=`
        <img src="${Di.avatar}" alt="${Di.name}" />
        <div><b>新角色解鎖：${Di.name}！</b><small>已自動選用，按「再戰一場」就能丟出晶圓盾牌</small></div>`,s.classList.remove("hidden"),e.textContent="魔王降臨・討伐成功！")):(t.textContent="DEFEAT",t.className="end-badge defeat",e.textContent="討伐失敗...",n.textContent="大魔王的壓倒性力量將你擊飛！利用綠色補給箱與冰爆彈再試一次！");const r=Math.floor(mr/60),a=Math.floor(mr%60).toString().padStart(2,"0");i.innerHTML=`
    <div class="stat-box"><div class="sv">${r}:${a}</div><div class="sl">戰鬥時間</div></div>
    <div class="stat-box"><div class="sv">${gr}</div><div class="sl">最高單擊傷害</div></div>
    <div class="stat-box"><div class="sv">${ql}</div><div class="sl">總命中次數</div></div>
  `,sd.classList.remove("hidden")}document.getElementById("btn-start").addEventListener("click",Yl);document.getElementById("btn-restart").addEventListener("click",Yl);document.getElementById("btn-restart-pause").addEventListener("click",Yl);document.getElementById("btn-resume").addEventListener("click",()=>{go.classList.add("hidden"),Be="playing",Ar.getDelta(),Cr()});function jl(){At&&(At.keys={},At.mouseRight=!1,At.releaseHook(0),At.releaseHook(1))}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==gi&&Be==="playing"&&(Be="paused",Dt.setGasJet(!1),jl(),go.classList.remove("hidden"))});window.addEventListener("blur",()=>{Rr=!1,jl(),Dt.setGasJet(!1)});let Rr=!1,ml=0,gl=0;window.addEventListener("keydown",o=>{if(o.code==="KeyP"||o.code==="Escape"&&document.pointerLockElement!==gi){if(Be==="playing"){Be="paused",Dt.setGasJet(!1),jl(),go.classList.remove("hidden");return}else if(Be==="paused"){go.classList.add("hidden"),Be="playing",Ar.getDelta(),Cr();return}}Be==="playing"&&(At.keys[o.code]=!0,o.code==="Digit1"&&Pe.selectWeapon(0),o.code==="Digit2"&&Pe.selectWeapon(1),o.code==="Digit3"&&Pe.selectWeapon(2),o.code==="Digit4"&&Pe.selectWeapon(3),o.code==="KeyQ"&&!o.repeat&&At.shootHook(0,qe),o.code==="KeyE"&&!o.repeat&&At.shootHook(1,qe),o.code==="KeyM"&&(Dt.muted=!Dt.muted,vo(Dt.muted?"🔇 音效已靜音":"🔊 音效已開啟")))});window.addEventListener("keyup",o=>{At&&(At.keys[o.code]=!1,o.code==="KeyQ"&&At.releaseHook(0),o.code==="KeyE"&&At.releaseHook(1))});window.addEventListener("mousemove",o=>{if(Be!=="playing")return;const t=.0022;if(document.pointerLockElement===gi)At.yaw-=o.movementX*t,At.pitch=Jt.clamp(At.pitch-o.movementY*t,-1.15,1.25);else if(Rr){const e=o.clientX-ml,n=o.clientY-gl;ml=o.clientX,gl=o.clientY,At.yaw-=e*.0045,At.pitch=Jt.clamp(At.pitch-n*.0045,-1.15,1.25)}});window.addEventListener("mousedown",o=>{Be==="playing"&&o.target===gi&&(document.pointerLockElement!==gi&&Cr(),o.button===0?(Pe.fire(At,qe),Rr=!0,ml=o.clientX,gl=o.clientY):o.button===2&&(At.mouseRight=!0,At.shootHook(1,qe)))});window.addEventListener("mouseup",o=>{Rr=!1,At&&o.button===2&&(At.mouseRight=!1,At.releaseHook(1))});window.addEventListener("wheel",o=>{if(Be!=="playing")return;const t=Math.sign(o.deltaY),e=(Pe.currentWeapon+t+Pe.list.length)%Pe.list.length;Pe.selectWeapon(e)});window.addEventListener("contextmenu",o=>o.preventDefault());window.addEventListener("resize",()=>{qe.aspect=window.innerWidth/window.innerHeight,qe.updateProjectionMatrix(),ii.setSize(window.innerWidth,window.innerHeight),on&&on.setSize(window.innerWidth,window.innerHeight)});function TM(o){const t=Kt.hp/Kt.maxHp*100;if(cM.style.width=`${t}%`,hM.textContent=`${Math.ceil(Kt.hp)} / ${Kt.maxHp}`,uM.style.width=`${Kt.stagger/Kt.maxStagger*100}%`,Kt.phase===2&&fl===1&&(fl=2,Wh.textContent="PHASE 2 眼鏡覺醒!",Wh.classList.add("phase2"),dM.classList.add("rage"),vo("🔥 大魔王進入第二階段！小心紅色眼鏡雷射！")),Kt.state==="stagger"&&!cr?(cr=!0,vo("💥 大魔王失衡單膝跪地！快用鉤索飛去砍後頸！")):Kt.state!=="stagger"&&(cr=!1),Kt.state==="stagger")Ei.classList.remove("hidden"),Ei.textContent=`⭐ 大魔王跪地硬直中！剩餘 ${Kt.stateTimer.toFixed(1)}s — 直攻發光後頸！`;else if(Kt.state==="telegraph"){Ei.classList.remove("hidden");const r={stomp:"⚠️ 大魔王抬腳震地重踏！快往空中飛躍閃避！",sweep:"⚠️ 巨掌橫掃來襲！拉高高度或向後拉線！",slam:"⚠️ 雙掌重擊鎖定地面！遠離紅色警戒圈！",laser:"🔴 眼鏡充能中！準備橫向高速擺盪閃避死光！"};Ei.textContent=r[Kt.attackType]||"⚠️ 大魔王即將攻擊！"}else Kt.slowTimer>0?(Ei.classList.remove("hidden"),Ei.textContent=`❄️ 冰爆凍結緩速中 (${Kt.slowTimer.toFixed(1)}s)`):Ei.classList.add("hidden");const e=At.checkAimTarget(qe);if(tr.classList.remove("grapple-ready","boss-target","nape-lock"),e.inRange)if(e.bossPart==="nape")tr.classList.add("nape-lock"),er.textContent=`後頸弱點 ${Math.round(e.distance)}m [右鍵抓取]`;else if(e.isBoss){tr.classList.add("boss-target");const r={head:"眼鏡頭部",leg:"腳踝(易倒地)",torso:"巨人軀幹",arm:"手臂",hand:"巨掌"};er.textContent=`${r[e.bossPart]||"巨人"} ${Math.round(e.distance)}m`}else tr.classList.add("grapple-ready"),er.textContent=`鉤索錨點 ${Math.round(e.distance)}m`;else er.textContent="";if(Kt.isDead)to.classList.add("hidden");else{const r=Kt.getNapeWorldPos(),a=new C(Math.sin(Kt.yaw),0,Math.cos(Kt.yaw)),l=new C().subVectors(qe.position,Kt.root.position).normalize(),c=a.dot(l)<.25||qe.position.y>22||Kt.state==="stagger",h=r.clone().project(qe);c&&h.z<1&&h.x>-1&&h.x<1&&h.y>-1&&h.y<1?(to.classList.remove("hidden"),to.style.left=`${(h.x*.5+.5)*window.innerWidth}px`,to.style.top=`${(-h.y*.5+.5)*window.innerHeight}px`):to.classList.add("hidden")}const n=At.getSpeed(),i=Math.round(n*3.6),s=(1+n*11.5/135).toFixed(1);fM.textContent=i,pM.textContent=`雙刃 x${s}`,lM.style.opacity=Math.max(0,Math.min(.85,(i-62)/65)),mM.style.width=`${At.hp/At.maxHp*100}%`,gM.textContent=Math.ceil(At.hp),vM.style.width=`${At.gas/At.maxGas*100}%`,xM.textContent=`${Math.round(At.gas)}%`,At.hp<dl&&(Gh.style.opacity="1",setTimeout(()=>{Gh.style.opacity="0"},260)),dl=At.hp;for(let r=0;r<Pe.list.length;r++){const a=Pe.list[r],l=pl[r];l.el.classList.toggle("active",Pe.currentWeapon===r),a.type==="shield"?l.ammoEl.textContent=At.shieldInHand?"∞":"↺":l.ammoEl.textContent=a.maxAmmo===1/0?"∞":`${Pe.ammo[r]}/${a.maxAmmo}`,a.maxAmmo!==1/0&&Pe.ammo[r]<a.maxAmmo?l.reloadEl.style.width=`${Pe.reloadTimers[r]/a.reloadTime*100}%`:l.reloadEl.style.width="100%"}}let Xn=0;function fd(){requestAnimationFrame(fd);const o=Math.min(.05,Ar.getDelta());if(Xn+=o,Be==="title"){const t=Xn*.22,e=34;qe.position.set(Kt.root.position.x+Math.sin(t)*e,15+Math.sin(Xn*.5)*3,Kt.root.position.z+Math.cos(t)*e),qe.lookAt(Kt.root.position.x,18,Kt.root.position.z),Kt.update(o,Xn,null,null),ps.update(o,Xn,null),on.render();return}if(Be==="playing"){if(Ms=Math.max(0,Ms-o*4.5),pr&&(pr.uniforms.uImpact.value=Ms),vr>0){vr-=o,on.render();return}const t=2.1*o;At.keys.ArrowLeft&&(At.yaw+=t),At.keys.ArrowRight&&(At.yaw-=t),At.keys.ArrowUp&&(At.pitch=Jt.clamp(At.pitch+t*.7,-1.15,1.25)),At.keys.ArrowDown&&(At.pitch=Jt.clamp(At.pitch-t*.7,-1.15,1.25));const e=Kt.isDead?.42:1,n=o*e;mr+=o,jn.step(1/60,n,3),ps.update(n,Xn,At),Kt.update(n,Xn,At,cd),At.update(n,Xn,qe,ys),Pe.update(n),ms.update(n),ys=Math.max(0,ys-o*2.4),TM(),Kt.isDead?(io+=o,io>3.2&&Xh(!0)):At.isDead&&(io+=o,io>1.4&&Xh(!1))}else if(Be==="victory"||Be==="defeat"){const t=o*.5;ms.update(t),Kt.update(t,Xn,At,()=>{})}on.render()}
