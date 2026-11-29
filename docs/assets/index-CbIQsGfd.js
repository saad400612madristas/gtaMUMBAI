var rc=Object.defineProperty;var ac=(o,t,e)=>t in o?rc(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var N=(o,t,e)=>ac(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wr="174",lc=0,Kr=1,cc=2,sl=1,ol=2,gn=3,In=0,Le=1,Ee=2,Mn=0,Mi=1,Qn=2,$r=3,Jr=4,hc=5,qn=100,uc=101,dc=102,fc=103,pc=104,mc=200,gc=201,_c=202,xc=203,Co=204,Ro=205,vc=206,Mc=207,Sc=208,wc=209,yc=210,Ec=211,Tc=212,bc=213,Ac=214,Po=0,Lo=1,Io=2,yi=3,Do=4,Uo=5,No=6,Fo=7,rl=0,Cc=1,Rc=2,Ln=0,al=1,ll=2,cl=3,yr=4,hl=5,ul=6,dl=7,fl=300,Ei=301,Ti=302,Oo=303,zo=304,Fs=306,Te=1e3,$n=1001,Bo=1002,We=1003,Pc=1004,ts=1005,an=1006,Gs=1007,Jn=1008,yn=1009,pl=1010,ml=1011,qi=1012,Er=1013,ti=1014,xn=1015,Sn=1016,Tr=1017,br=1018,bi=1020,gl=35902,_l=1021,xl=1022,Ke=1023,vl=1024,Ml=1025,Si=1026,Ai=1027,Sl=1028,Ar=1029,wl=1030,Cr=1031,Rr=1033,As=33776,Cs=33777,Rs=33778,Ps=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Ko=37810,$o=37811,Jo=37812,jo=37813,Qo=37814,tr=37815,er=37816,nr=37817,ir=37818,sr=37819,or=37820,rr=37821,Ls=36492,ar=36494,lr=36495,yl=36283,cr=36284,hr=36285,ur=36286,Lc=3200,Ic=3201,El=0,Dc=1,Pn="",Se="srgb",Ci="srgb-linear",Ds="linear",se="srgb",ni=7680,jr=519,Uc=512,Nc=513,Fc=514,Tl=515,Oc=516,zc=517,Bc=518,kc=519,Qr=35044,ta="300 es",vn=2e3,Us=2001;class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ws=Math.PI/180,dr=180/Math.PI;function Zi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[o&255]+Ce[o>>8&255]+Ce[o>>16&255]+Ce[o>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Xt(o,t,e){return Math.max(t,Math.min(e,o))}function Vc(o,t){return(o%t+t)%t}function Xs(o,t,e){return(1-e)*o+e*t}function Oi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ze(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,s,r,a,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],M=i[4],v=i[7],E=i[2],T=i[5],A=i[8];return s[0]=r*_+a*x+l*E,s[3]=r*m+a*M+l*T,s[6]=r*p+a*v+l*A,s[1]=c*_+h*x+d*E,s[4]=c*m+h*M+d*T,s[7]=c*p+h*v+d*A,s[2]=u*_+f*x+g*E,s[5]=u*m+f*M+g*T,s[8]=u*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*s,f=c*s-r*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qs.makeScale(t,e)),this}rotate(t){return this.premultiply(qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qs=new Vt;function bl(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ns(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Hc(){const o=Ns("canvas");return o.style.display="block",o}const ea={};function Hn(o){o in ea||(ea[o]=!0,console.warn(o))}function Gc(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Wc(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xc(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const na=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ia=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qc(){const o={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===se&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===se&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?Ds:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Ci]:{primaries:t,whitePoint:n,transfer:Ds,toXYZ:na,fromXYZ:ia,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:se,toXYZ:na,fromXYZ:ia,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),o}const jt=qc();function wn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function wi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ii;class Yc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ii===void 0&&(ii=Ns("canvas")),ii.width=t.width,ii.height=t.height;const n=ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ii}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=wn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zc=0;class Pr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Ys(i[r].image)):s.push(Ys(i[r]))}else s=Ys(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ys(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Yc.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kc=0;class Ie extends Li{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=$n,i=$n,s=an,r=Jn,a=Ke,l=yn,c=Ie.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Zi(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Te:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Te:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=fl;Ie.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,E=(p+1)/2,T=(h+u)/4,A=(d+_)/4,P=(g+m)/4;return M>v&&M>E?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=A/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=P/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=A/s,i=P/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $c extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends $c{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jc extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),T=Math.atan2(E,p*x);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}const v=a*x;if(l=l*m+u*v,c=c*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zs.copy(this).projectOnVector(t),this.sub(Zs)}reflect(t){return this.sub(Zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zs=new I,sa=new Ki;class $i{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Qe):Qe.fromBufferAttribute(s,r),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(t.matrixWorld),this.union(es)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),ns.subVectors(this.max,zi),si.subVectors(t.a,zi),oi.subVectors(t.b,zi),ri.subVectors(t.c,zi),En.subVectors(oi,si),Tn.subVectors(ri,oi),Fn.subVectors(si,ri);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Fn.z,Fn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Fn.z,0,-Fn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Fn.y,Fn.x,0];return!Ks(e,si,oi,ri,ns)||(e=[1,0,0,0,1,0,0,0,1],!Ks(e,si,oi,ri,ns))?!1:(is.crossVectors(En,Tn),e=[is.x,is.y,is.z],Ks(e,si,oi,ri,ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const un=[new I,new I,new I,new I,new I,new I,new I,new I],Qe=new I,es=new $i,si=new I,oi=new I,ri=new I,En=new I,Tn=new I,Fn=new I,zi=new I,ns=new I,is=new I,On=new I;function Ks(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){On.fromArray(o,s);const a=i.x*Math.abs(On.x)+i.y*Math.abs(On.y)+i.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),h=n.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jc=new $i,Bi=new I,$s=new I;class Os{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jc.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bi.subVectors(t,this.center);const e=Bi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($s.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bi.copy(t.center).add($s)),this.expandByPoint(Bi.copy(t.center).sub($s))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new I,Js=new I,ss=new I,bn=new I,js=new I,os=new I,Qs=new I;class Cl{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Js.copy(t).add(e).multiplyScalar(.5),ss.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(Js);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ss),a=bn.dot(this.direction),l=-bn.dot(ss),c=bn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-a,u=r*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Js).addScaledVector(ss,u),f}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const n=dn.dot(this.direction),i=dn.dot(dn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,i,s){js.subVectors(e,t),os.subVectors(n,t),Qs.crossVectors(js,os);let r=this.direction.dot(Qs),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;bn.subVectors(this.origin,t);const l=a*this.direction.dot(os.crossVectors(bn,os));if(l<0)return null;const c=a*this.direction.dot(js.cross(bn));if(c<0||l+c>r)return null;const h=-a*bn.dot(Qs);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,s,r,a,l,c,h,d,u,f,g,_,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,d,u,f,g,_,m)}set(t,e,n,i,s,r,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ai.setFromMatrixColumn(t,0).length(),s=1/ai.setFromMatrixColumn(t,1).length(),r=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qc,t,th)}lookAt(t,e,n){const i=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),An.crossVectors(n,Ve),An.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),An.crossVectors(n,Ve)),An.normalize(),rs.crossVectors(Ve,An),i[0]=An.x,i[4]=rs.x,i[8]=Ve.x,i[1]=An.y,i[5]=rs.y,i[9]=Ve.y,i[2]=An.z,i[6]=rs.z,i[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],E=n[15],T=i[0],A=i[4],P=i[8],w=i[12],S=i[1],L=i[5],k=i[9],z=i[13],Z=i[2],K=i[6],W=i[10],et=i[14],Y=i[3],ht=i[7],xt=i[11],bt=i[15];return s[0]=r*T+a*S+l*Z+c*Y,s[4]=r*A+a*L+l*K+c*ht,s[8]=r*P+a*k+l*W+c*xt,s[12]=r*w+a*z+l*et+c*bt,s[1]=h*T+d*S+u*Z+f*Y,s[5]=h*A+d*L+u*K+f*ht,s[9]=h*P+d*k+u*W+f*xt,s[13]=h*w+d*z+u*et+f*bt,s[2]=g*T+_*S+m*Z+p*Y,s[6]=g*A+_*L+m*K+p*ht,s[10]=g*P+_*k+m*W+p*xt,s[14]=g*w+_*z+m*et+p*bt,s[3]=x*T+M*S+v*Z+E*Y,s[7]=x*A+M*L+v*K+E*ht,s[11]=x*P+M*k+v*W+E*xt,s[15]=x*w+M*z+v*et+E*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+_*(+e*l*f-e*c*u+s*r*u-i*r*f+i*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*r*d+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,M=g*u*c-h*m*c-g*l*f+r*m*f+h*l*p-r*u*p,v=h*_*c-g*d*c+g*a*f-r*_*f-h*a*p+r*d*p,E=g*d*l-h*_*l-g*a*u+r*_*u+h*a*m-r*d*m,T=e*x+n*M+i*v+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(_*u*s-d*m*s-_*i*f+n*m*f+d*i*p-n*u*p)*A,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*A,t[4]=M*A,t[5]=(h*m*s-g*u*s+g*i*f-e*m*f-h*i*p+e*u*p)*A,t[6]=(g*l*s-r*m*s-g*i*c+e*m*c+r*i*p-e*l*p)*A,t[7]=(r*u*s-h*l*s+h*i*c-e*u*c-r*i*f+e*l*f)*A,t[8]=v*A,t[9]=(g*d*s-h*_*s-g*n*f+e*_*f+h*n*p-e*d*p)*A,t[10]=(r*_*s-g*a*s+g*n*c-e*_*c-r*n*p+e*a*p)*A,t[11]=(h*a*s-r*d*s-h*n*c+e*d*c+r*n*f-e*a*f)*A,t[12]=E*A,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*A,t[14]=(g*a*i-r*_*i-g*n*l+e*_*l+r*n*m-e*a*m)*A,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,d=a+a,u=s*c,f=s*h,g=s*d,_=r*h,m=r*d,p=a*d,x=l*c,M=l*h,v=l*d,E=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+v)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(u+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+M)*A,i[9]=(m-x)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ai.set(i[0],i[1],i[2]).length();const r=ai.set(i[4],i[5],i[6]).length(),a=ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],tn.copy(this);const c=1/s,h=1/r,d=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,e.setFromRotationMatrix(tn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=vn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===vn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Us)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=vn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-s),u=(e+t)*c,f=(n+i)*h;let g,_;if(a===vn)g=(r+s)*d,_=-2*d;else if(a===Us)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ai=new I,tn=new ce,Qc=new I(0,0,0),th=new I(1,1,1),An=new I,rs=new I,Ve=new I,oa=new ce,ra=new Ki;class ln{constructor(t=0,e=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ra.setFromEuler(this),this.setFromQuaternion(ra,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let eh=0;const aa=new I,li=new Ki,fn=new ce,as=new I,ki=new I,nh=new I,ih=new Ki,la=new I(1,0,0),ca=new I(0,1,0),ha=new I(0,0,1),ua={type:"added"},sh={type:"removed"},ci={type:"childadded",child:null},to={type:"childremoved",child:null};class we extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new ln,n=new Ki,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Vt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(la,t)}rotateY(t){return this.rotateOnAxis(ca,t)}rotateZ(t){return this.rotateOnAxis(ha,t)}translateOnAxis(t,e){return aa.copy(t).applyQuaternion(this.quaternion),this.position.add(aa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(la,t)}translateY(t){return this.translateOnAxis(ca,t)}translateZ(t){return this.translateOnAxis(ha,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?as.copy(t):as.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(ki,as,this.up):fn.lookAt(as,ki,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),li.setFromRotationMatrix(fn),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ua),ci.child=t,this.dispatchEvent(ci),ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sh),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ua),ci.child=t,this.dispatchEvent(ci),ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,t,nh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new I,pn=new I,eo=new I,mn=new I,hi=new I,ui=new I,da=new I,no=new I,io=new I,so=new I,oo=new re,ro=new re,ao=new re;class nn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),en.subVectors(t,e),i.cross(en);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){en.subVectors(i,e),pn.subVectors(n,e),eo.subVectors(t,e);const r=en.dot(en),a=en.dot(pn),l=en.dot(eo),c=pn.dot(pn),h=pn.dot(eo),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(r*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mn.x),l.addScaledVector(r,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return oo.setScalar(0),ro.setScalar(0),ao.setScalar(0),oo.fromBufferAttribute(t,e),ro.fromBufferAttribute(t,n),ao.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(oo,s.x),r.addScaledVector(ro,s.y),r.addScaledVector(ao,s.z),r}static isFrontFacing(t,e,n,i){return en.subVectors(n,e),pn.subVectors(t,e),en.cross(pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),en.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;hi.subVectors(i,n),ui.subVectors(s,n),no.subVectors(t,n);const l=hi.dot(no),c=ui.dot(no);if(l<=0&&c<=0)return e.copy(n);io.subVectors(t,i);const h=hi.dot(io),d=ui.dot(io);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(hi,r);so.subVectors(t,s);const f=hi.dot(so),g=ui.dot(so);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ui,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return da.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(da,a);const p=1/(m+_+u);return r=_*p,a=u*p,e.copy(n).addScaledVector(hi,r).addScaledVector(ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function lo(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Vc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=lo(r,s,t+1/3),this.g=lo(r,s,t),this.b=lo(r,s,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Pl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return jt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Xt(Re.r*255,0,255))*65536+Math.round(Xt(Re.g*255,0,255))*256+Math.round(Xt(Re.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,s=Re.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Se){jt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(ls);const n=Xs(Cn.h,ls.h,e),i=Xs(Cn.s,ls.s,e),s=Xs(Cn.l,ls.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Ct;Ct.NAMES=Pl;let oh=0;class Ii extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Mi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new I,cs=new ut;let rh=0;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qr,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qr&&(t.usage=this.usage),t}}class Ll extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Il extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ah=0;const Ze=new ce,co=new we,di=new I,He=new $i,Vi=new $i,Me=new I;class be extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Il:Ll)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return co.lookAt(t),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];He.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Vi.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(He.min,Vi.min),He.expandByPoint(Me),Me.addVectors(He.max,Vi.max),He.expandByPoint(Me)):(He.expandByPoint(Vi.min),He.expandByPoint(Vi.max))}He.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Me.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Me.fromBufferAttribute(a,c),l&&(di.fromBufferAttribute(t,c),Me.add(di)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,u=new ut,f=new ut,g=new ut,_=new I,m=new I;function p(P,w,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(_),a[w].add(_),a[S].add(_),l[P].add(m),l[w].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,w=x.length;P<w;++P){const S=x[P],L=S.start,k=S.count;for(let z=L,Z=L+k;z<Z;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new I,v=new I,E=new I,T=new I;function A(P){E.fromBufferAttribute(i,P),T.copy(E);const w=a[P];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(T,w);const L=v.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,w=x.length;P<w;++P){const S=x[P],L=S.start,k=S.count;for(let z=L,Z=L+k;z<Z;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,s=new I,r=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new on(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fa=new ce,zn=new Cl,hs=new Os,pa=new I,us=new I,ds=new I,fs=new I,ho=new I,ps=new I,ma=new I,ms=new I;class R extends we{constructor(t=new be,e=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(ho.fromBufferAttribute(d,t),r?ps.addScaledVector(ho,h):ps.addScaledVector(ho.sub(e),h))}e.add(ps)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(hs.containsPoint(zn.origin)===!1&&(zn.intersectSphere(hs,pa)===null||zn.origin.distanceToSquared(pa)>(t.far-t.near)**2))&&(fa.copy(s).invert(),zn.copy(t.ray).applyMatrix4(fa),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,E=M;v<E;v+=3){const T=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);i=gs(this,p,t,n,c,h,d,T,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=gs(this,r,t,n,c,h,d,x,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,E=M;v<E;v+=3){const T=v,A=v+1,P=v+2;i=gs(this,p,t,n,c,h,d,T,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,M=m+1,v=m+2;i=gs(this,r,t,n,c,h,d,x,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function lh(o,t,e,n,i,s,r,a){let l;if(t.side===Le?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===In,a),l===null)return null;ms.copy(a),ms.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(ms);return c<e.near||c>e.far?null:{distance:c,point:ms.clone(),object:o}}function gs(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,us),o.getVertexPosition(l,ds),o.getVertexPosition(c,fs);const h=lh(o,t,e,n,us,ds,fs,ma);if(h){const d=new I;nn.getBarycoord(ma,us,ds,fs,d),i&&(h.uv=nn.getInterpolatedAttribute(i,a,l,c,d,new ut)),s&&(h.uv1=nn.getInterpolatedAttribute(s,a,l,c,d,new ut)),r&&(h.normal=nn.getInterpolatedAttribute(r,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};nn.getNormal(us,ds,fs,u.normal),h.face=u,h.barycoord=d}return h}class q extends be{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(_,m,p,x,M,v,E,T,A,P,w){const S=v/A,L=E/P,k=v/2,z=E/2,Z=T/2,K=A+1,W=P+1;let et=0,Y=0;const ht=new I;for(let xt=0;xt<W;xt++){const bt=xt*L-z;for(let it=0;it<K;it++){const Ft=it*S-k;ht[_]=Ft*x,ht[m]=bt*M,ht[p]=Z,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),d.push(it/A),d.push(1-xt/P),et+=1}}for(let xt=0;xt<P;xt++)for(let bt=0;bt<A;bt++){const it=u+bt+K*xt,Ft=u+bt+K*(xt+1),J=u+(bt+1)+K*(xt+1),st=u+(bt+1)+K*xt;l.push(it,Ft,st),l.push(Ft,J,st),Y+=6}a.addGroup(f,Y,w),f+=Y,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new q(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ri(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(o){const t={};for(let e=0;e<o.length;e++){const n=Ri(o[e]);for(const i in n)t[i]=n[i]}return t}function ch(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Dl(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Yi={clone:Ri,merge:Fe};var hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hh,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ul extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new I,ga=new ut,_a=new ut;class Ge extends Ul{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,ga,_a),e.subVectors(_a,ga)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fi=-90,pi=1;class dh extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(fi,pi,t,e);i.layers=this.layers,this.add(i);const s=new Ge(fi,pi,t,e);s.layers=this.layers,this.add(s);const r=new Ge(fi,pi,t,e);r.layers=this.layers,this.add(r);const a=new Ge(fi,pi,t,e);a.layers=this.layers,this.add(a);const l=new Ge(fi,pi,t,e);l.layers=this.layers,this.add(l);const c=new Ge(fi,pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nl extends Ie{constructor(t,e,n,i,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fh extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Nl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new q(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Mn});s.uniforms.tEquirect.value=e;const r=new R(i,s),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=an),new dh(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class At extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ph={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new zs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fl extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mh extends Ie{constructor(t=null,e=1,n=1,i,s,r,a,l,c=We,h=We,d,u){super(null,r,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fo=new I,gh=new I,_h=new Vt;class Gn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fo.subVectors(n,e).cross(gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_h.getNormalMatrix(t),i=this.coplanarPoint(fo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new Os,_s=new I;class Lr{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,s=new Gn,r=new Gn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn){const n=this.planes,i=t.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,u-c,m-f,v-p).normalize(),n[1].setComponents(l+s,u+c,m+f,v+p).normalize(),n[2].setComponents(l+r,u+h,m+g,v+x).normalize(),n[3].setComponents(l-r,u-h,m-g,v-x).normalize(),n[4].setComponents(l-a,u-d,m-_,v-M).normalize(),e===vn)n[5].setComponents(l+a,u+d,m+_,v+M).normalize();else if(e===Us)n[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_s.x=i.normal.x>0?t.max.x:t.min.x,_s.y=i.normal.y>0?t.max.y:t.min.y,_s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ol extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xa=new ce,fr=new Cl,xs=new Os,vs=new I;class xh extends we{constructor(t=new be,e=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(i),xs.radius+=s,t.ray.intersectsSphere(xs)===!1)return;xa.copy(i).invert(),fr.copy(t.ray).applyMatrix4(xa);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);vs.fromBufferAttribute(d,m),va(vs,m,l,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,_=f;g<_;g++)vs.fromBufferAttribute(d,g),va(vs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function va(o,t,e,n,i,s,r){const a=fr.distanceSqToPoint(o);if(a<e){const l=new I;fr.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class $e extends Ie{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zl extends Ie{constructor(t,e,n,i,s,r,a,l,c,h=Si){if(h!==Si&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Si&&(n=ti),n===void 0&&h===Ai&&(n=bi),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new ut:new I);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],s=[],r=[],a=new I,l=new ce;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}s[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Xt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Xt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ir extends cn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vh extends Ir{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Dr(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,d){let u=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Ms=new I,po=new Dr,mo=new Dr,go=new Dr;class Mh extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ms.subVectors(i[0],i[1]).add(i[0]),c=Ms);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ms.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),po.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),mo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),go.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(po.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),mo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),go.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(po.calc(l),mo.calc(l),go.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ma(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Sh(o,t){const e=1-o;return e*e*t}function wh(o,t){return 2*(1-o)*o*t}function yh(o,t){return o*o*t}function Wi(o,t,e,n){return Sh(o,t)+wh(o,e)+yh(o,n)}function Eh(o,t){const e=1-o;return e*e*e*t}function Th(o,t){const e=1-o;return 3*e*e*o*t}function bh(o,t){return 3*(1-o)*o*o*t}function Ah(o,t){return o*o*o*t}function Xi(o,t,e,n,i){return Eh(o,t)+Th(o,e)+bh(o,n)+Ah(o,i)}class Bl extends cn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xi(t,i.x,s.x,r.x,a.x),Xi(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ch extends cn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xi(t,i.x,s.x,r.x,a.x),Xi(t,i.y,s.y,r.y,a.y),Xi(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kl extends cn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends cn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vl extends cn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Wi(t,i.x,s.x,r.x),Wi(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends cn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Wi(t,i.x,s.x,r.x),Wi(t,i.y,s.y,r.y),Wi(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Ma(a,l.x,c.x,h.x,d.x),Ma(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var Sa=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:Mh,CubicBezierCurve:Bl,CubicBezierCurve3:Ch,EllipseCurve:Ir,LineCurve:kl,LineCurve3:Rh,QuadraticBezierCurve:Vl,QuadraticBezierCurve3:Ph,SplineCurve:Hl});class Lh extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Sa[i.type]().fromJSON(i))}return this}}class Ih extends Lh{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kl(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Vl(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new Bl(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new Ir(t,e,n,i,s,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ur extends be{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Xt(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,d=new I,u=new ut,f=new I,g=new I,_=new I;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*h*i,v=Math.sin(M),E=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*v,d.y=t[T].y,d.z=t[T].x*E,r.push(d.x,d.y,d.z),u.x=x/e,u.y=T/(t.length-1),a.push(u.x,u.y);const A=l[3*T+0]*v,P=l[3*T+1],w=l[3*T+0]*E;c.push(A,P,w)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,E=v,T=v+t.length,A=v+t.length+1,P=v+1;s.push(E,T,P),s.push(A,P,T)}this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.points,t.segments,t.phiStart,t.phiLength)}}class Yn extends Ur{constructor(t=1,e=1,n=4,i=8){const s=new Ih;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Yn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Nr extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new I,h=new ut;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zt extends be{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function x(){const v=new I,E=new I;let T=0;const A=(e-t)/n;for(let P=0;P<=s;P++){const w=[],S=P/s,L=S*(e-t)+t;for(let k=0;k<=i;k++){const z=k/i,Z=z*l+a,K=Math.sin(Z),W=Math.cos(Z);E.x=L*K,E.y=-S*n+m,E.z=L*W,d.push(E.x,E.y,E.z),v.set(K,A,W).normalize(),u.push(v.x,v.y,v.z),f.push(z,1-S),w.push(g++)}_.push(w)}for(let P=0;P<i;P++)for(let w=0;w<s;w++){const S=_[w][P],L=_[w+1][P],k=_[w+1][P+1],z=_[w][P+1];(t>0||w!==0)&&(h.push(S,L,z),T+=3),(e>0||w!==s-1)&&(h.push(L,k,z),T+=3)}c.addGroup(p,T,0),p+=T}function M(v){const E=g,T=new ut,A=new I;let P=0;const w=v===!0?t:e,S=v===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const Z=k/i*l+a,K=Math.cos(Z),W=Math.sin(Z);A.x=w*W,A.y=m*S,A.z=w*K,d.push(A.x,A.y,A.z),u.push(0,S,0),T.x=K*.5+.5,T.y=W*.5*S+.5,f.push(T.x,T.y),g++}for(let k=0;k<i;k++){const z=E+k,Z=L+k;v===!0?h.push(Z,Z+1,z):h.push(Z+1,Z,z),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xe extends zt{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Xe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fr extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new I,v=new I,E=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],v),f(e[T+2],E),l(M,v,E,x)}function l(x,M,v,E){const T=E+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const w=x.clone().lerp(v,P/T),S=M.clone().lerp(v,P/T),L=T-P;for(let k=0;k<=L;k++)k===0&&P===T?A[P][k]=w:A[P][k]=w.clone().lerp(S,k/L)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const S=Math.floor(w/2);w%2===0?(u(A[P][S+1]),u(A[P+1][S]),u(A[P][S])):(u(A[P][S+1]),u(A[P+1][S+1]),u(A[P+1][S]))}}function c(x){const M=new I;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){const x=new I;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;r.push(v,1-E)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){const M=r[x+0],v=r[x+2],E=r[x+4],T=Math.max(M,v,E),A=Math.min(M,v,E);T>.9&&A<.1&&(M<.2&&(r[x+0]+=1),v<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new I,M=new I,v=new I,E=new I,T=new ut,A=new ut,P=new ut;for(let w=0,S=0;w<s.length;w+=9,S+=6){x.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),T.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),E.copy(x).add(M).add(v).divideScalar(3);const L=m(E);_(T,S+0,x,L),_(A,S+2,M,L),_(P,S+4,v,L)}}function _(x,M,v,E){E<0&&x.x===1&&(r[M]=x.x-1),v.x===0&&v.z===0&&(r[M]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.vertices,t.indices,t.radius,t.details)}}class Di extends Fr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Di(t.radius,t.detail)}}class oe extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*u-r;for(let M=0;M<c;M++){const v=M*d-s;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,v=x+c*(p+1),E=x+1+c*(p+1),T=x+1+c*p;f.push(M,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ji extends be{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new I,g=new ut;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,v=x+n+1,E=x+n+2,T=x+1;a.push(M,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ue extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const T=E/e;d.x=-t*Math.cos(i+T*s)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(i+T*s)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],E=h[p+1][x],T=h[p+1][x+1];(p!==0||r>0)&&f.push(M,v,T),(p!==n-1||l<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bs extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(_,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dh extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class H extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uh extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nh extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Or extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fh extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new ce,wa=new I,ya=new I;class Gl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wa.setFromMatrixPosition(t.matrixWorld),e.position.copy(wa),ya.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ya),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ea=new ce,Hi=new I,xo=new I;class Oh extends Gl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Hi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hi),xo.copy(n.position),xo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xo),n.updateMatrixWorld(),i.makeTranslation(-Hi.x,-Hi.y,-Hi.z),Ea.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea)}}class zh extends Or{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zr extends Ul{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bh extends Gl{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kh extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Vh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ta(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ta();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ta(){return performance.now()}function ba(o,t,e,n){const i=Hh(n);switch(e){case _l:return o*t;case vl:return o*t;case Ml:return o*t*2;case Sl:return o*t/i.components*i.byteLength;case Ar:return o*t/i.components*i.byteLength;case wl:return o*t*2/i.components*i.byteLength;case Cr:return o*t*2/i.components*i.byteLength;case xl:return o*t*3/i.components*i.byteLength;case Ke:return o*t*4/i.components*i.byteLength;case Rr:return o*t*4/i.components*i.byteLength;case As:case Cs:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Rs:case Ps:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(o,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(o,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case tr:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case er:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case nr:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case ir:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case sr:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case or:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case rr:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ls:case ar:case lr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case yl:case cr:return Math.ceil(o/4)*Math.ceil(t/4)*8;case hr:case ur:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hh(o){switch(o){case yn:case pl:return{byteLength:1,components:1};case qi:case ml:case Sn:return{byteLength:2,components:1};case Tr:case br:return{byteLength:2,components:4};case ti:case Er:case xn:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xl(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Gh(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];o.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$h=`#ifdef USE_AOMAP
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
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iu=`#ifdef USE_IRIDESCENCE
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
#endif`,su=`#ifdef USE_BUMPMAP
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fu=`#define PI 3.141592653589793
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
} // validated`,pu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mu=`vec3 transformedNormal = objectNormal;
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
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Su=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ru=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lu=`#ifdef USE_GRADIENTMAP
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
}`,Iu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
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
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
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
#endif`,Hu=`struct PhysicalMaterial {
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
}`,Gu=`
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ju=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qu=`#if defined( USE_POINTS_UV )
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
#endif`,td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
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
#endif`,fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cd=`float getShadowMask() {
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
}`,Rd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wd=`uniform sampler2D t2D;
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,$d=`#if DEPTH_PACKING == 3200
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
}`,Jd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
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
}`,nf=`uniform vec3 diffuse;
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
}`,sf=`#include <common>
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
}`,of=`uniform vec3 diffuse;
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
}`,rf=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,lf=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,hf=`#define NORMAL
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
}`,uf=`#define NORMAL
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
}`,df=`#define PHONG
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
}`,ff=`#define PHONG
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
}`,pf=`#define STANDARD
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
}`,mf=`#define STANDARD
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
}`,gf=`#define TOON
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
}`,_f=`#define TOON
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
}`,xf=`uniform float size;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,Sf=`uniform vec3 color;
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
}`,wf=`uniform float rotation;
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
}`,yf=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:Zh,alphatest_pars_fragment:Kh,aomap_fragment:$h,aomap_pars_fragment:Jh,batching_pars_vertex:jh,batching_vertex:Qh,begin_vertex:tu,beginnormal_vertex:eu,bsdfs:nu,iridescence_fragment:iu,bumpmap_pars_fragment:su,clipping_planes_fragment:ou,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:au,clipping_planes_vertex:lu,color_fragment:cu,color_pars_fragment:hu,color_pars_vertex:uu,color_vertex:du,common:fu,cube_uv_reflection_fragment:pu,defaultnormal_vertex:mu,displacementmap_pars_vertex:gu,displacementmap_vertex:_u,emissivemap_fragment:xu,emissivemap_pars_fragment:vu,colorspace_fragment:Mu,colorspace_pars_fragment:Su,envmap_fragment:wu,envmap_common_pars_fragment:yu,envmap_pars_fragment:Eu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Fu,envmap_vertex:bu,fog_vertex:Au,fog_pars_vertex:Cu,fog_fragment:Ru,fog_pars_fragment:Pu,gradientmap_pars_fragment:Lu,lightmap_pars_fragment:Iu,lights_lambert_fragment:Du,lights_lambert_pars_fragment:Uu,lights_pars_begin:Nu,lights_toon_fragment:Ou,lights_toon_pars_fragment:zu,lights_phong_fragment:Bu,lights_phong_pars_fragment:ku,lights_physical_fragment:Vu,lights_physical_pars_fragment:Hu,lights_fragment_begin:Gu,lights_fragment_maps:Wu,lights_fragment_end:Xu,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Yu,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:Ku,map_fragment:$u,map_pars_fragment:Ju,map_particle_fragment:ju,map_particle_pars_fragment:Qu,metalnessmap_fragment:td,metalnessmap_pars_fragment:ed,morphinstance_vertex:nd,morphcolor_vertex:id,morphnormal_vertex:sd,morphtarget_pars_vertex:od,morphtarget_vertex:rd,normal_fragment_begin:ad,normal_fragment_maps:ld,normal_pars_fragment:cd,normal_pars_vertex:hd,normal_vertex:ud,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:fd,clearcoat_normal_fragment_maps:pd,clearcoat_pars_fragment:md,iridescence_pars_fragment:gd,opaque_fragment:_d,packing:xd,premultiplied_alpha_fragment:vd,project_vertex:Md,dithering_fragment:Sd,dithering_pars_fragment:wd,roughnessmap_fragment:yd,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:bd,shadowmap_vertex:Ad,shadowmask_pars_fragment:Cd,skinbase_vertex:Rd,skinning_pars_vertex:Pd,skinning_vertex:Ld,skinnormal_vertex:Id,specularmap_fragment:Dd,specularmap_pars_fragment:Ud,tonemapping_fragment:Nd,tonemapping_pars_fragment:Fd,transmission_fragment:Od,transmission_pars_fragment:zd,uv_pars_fragment:Bd,uv_pars_vertex:kd,uv_vertex:Vd,worldpos_vertex:Hd,background_vert:Gd,background_frag:Wd,backgroundCube_vert:Xd,backgroundCube_frag:qd,cube_vert:Yd,cube_frag:Zd,depth_vert:Kd,depth_frag:$d,distanceRGBA_vert:Jd,distanceRGBA_frag:jd,equirect_vert:Qd,equirect_frag:tf,linedashed_vert:ef,linedashed_frag:nf,meshbasic_vert:sf,meshbasic_frag:of,meshlambert_vert:rf,meshlambert_frag:af,meshmatcap_vert:lf,meshmatcap_frag:cf,meshnormal_vert:hf,meshnormal_frag:uf,meshphong_vert:df,meshphong_frag:ff,meshphysical_vert:pf,meshphysical_frag:mf,meshtoon_vert:gf,meshtoon_frag:_f,points_vert:xf,points_frag:vf,shadow_vert:Mf,shadow_frag:Sf,sprite_vert:wf,sprite_frag:yf},dt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},rn={basic:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Fe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Fe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Fe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Fe([dt.points,dt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Fe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Fe([dt.common,dt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Fe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Fe([dt.sprite,dt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Fe([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Fe([dt.lights,dt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};rn.physical={uniforms:Fe([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Ss={r:0,b:0,g:0},kn=new ln,Ef=new ce;function Tf(o,t,e,n,i,s,r){const a=new Ct(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const E=g(M);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===Fs)?(h===void 0&&(h=new R(new q(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Ri(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),kn.copy(v.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ef.makeRotationFromEuler(kn)),h.material.toneMapped=jt.getTransfer(E.colorSpace)!==se,(d!==E||u!==E.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new R(new oe(2,2),new Pe({name:"BackgroundMaterial",uniforms:Ri(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(E.colorSpace)!==se,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Ss,Dl(o)),n.buffers.color.setClear(Ss.r,Ss.g,Ss.b,v,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:x}}function bf(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,r=!1;function a(S,L,k,z,Z){let K=!1;const W=d(z,k,L);s!==W&&(s=W,c(s.object)),K=f(S,z,k,Z),K&&g(S,z,k,Z),Z!==null&&t.update(Z,o.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,v(S,L,k,z),Z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return o.createVertexArray()}function c(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function d(S,L,k){const z=k.wireframe===!0;let Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let K=Z[L.id];K===void 0&&(K={},Z[L.id]=K);let W=K[z];return W===void 0&&(W=u(l()),K[z]=W),W}function u(S){const L=[],k=[],z=[];for(let Z=0;Z<e;Z++)L[Z]=0,k[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,L,k,z){const Z=s.attributes,K=L.attributes;let W=0;const et=k.getAttributes();for(const Y in et)if(et[Y].location>=0){const xt=Z[Y];let bt=K[Y];if(bt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(bt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(bt=S.instanceColor)),xt===void 0||xt.attribute!==bt||bt&&xt.data!==bt.data)return!0;W++}return s.attributesNum!==W||s.index!==z}function g(S,L,k,z){const Z={},K=L.attributes;let W=0;const et=k.getAttributes();for(const Y in et)if(et[Y].location>=0){let xt=K[Y];xt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));const bt={};bt.attribute=xt,xt&&xt.data&&(bt.data=xt.data),Z[Y]=bt,W++}s.attributes=Z,s.attributesNum=W,s.index=z}function _(){const S=s.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const k=s.newAttributes,z=s.enabledAttributes,Z=s.attributeDivisors;k[S]=1,z[S]===0&&(o.enableVertexAttribArray(S),z[S]=1),Z[S]!==L&&(o.vertexAttribDivisor(S,L),Z[S]=L)}function x(){const S=s.newAttributes,L=s.enabledAttributes;for(let k=0,z=L.length;k<z;k++)L[k]!==S[k]&&(o.disableVertexAttribArray(k),L[k]=0)}function M(S,L,k,z,Z,K,W){W===!0?o.vertexAttribIPointer(S,L,k,Z,K):o.vertexAttribPointer(S,L,k,z,Z,K)}function v(S,L,k,z){_();const Z=z.attributes,K=k.getAttributes(),W=L.defaultAttributeValues;for(const et in K){const Y=K[et];if(Y.location>=0){let ht=Z[et];if(ht===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),ht!==void 0){const xt=ht.normalized,bt=ht.itemSize,it=t.get(ht);if(it===void 0)continue;const Ft=it.buffer,J=it.type,st=it.bytesPerElement,vt=J===o.INT||J===o.UNSIGNED_INT||ht.gpuType===Er;if(ht.isInterleavedBufferAttribute){const lt=ht.data,Rt=lt.stride,Zt=ht.offset;if(lt.isInstancedInterleavedBuffer){for(let It=0;It<Y.locationSize;It++)p(Y.location+It,lt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<Y.locationSize;It++)m(Y.location+It);o.bindBuffer(o.ARRAY_BUFFER,Ft);for(let It=0;It<Y.locationSize;It++)M(Y.location+It,bt/Y.locationSize,J,xt,Rt*st,(Zt+bt/Y.locationSize*It)*st,vt)}else{if(ht.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)p(Y.location+lt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);o.bindBuffer(o.ARRAY_BUFFER,Ft);for(let lt=0;lt<Y.locationSize;lt++)M(Y.location+lt,bt/Y.locationSize,J,xt,bt*st,bt/Y.locationSize*lt*st,vt)}}else if(W!==void 0){const xt=W[et];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(Y.location,xt);break;case 3:o.vertexAttrib3fv(Y.location,xt);break;case 4:o.vertexAttrib4fv(Y.location,xt);break;default:o.vertexAttrib1fv(Y.location,xt)}}}}x()}function E(){P();for(const S in n){const L=n[S];for(const k in L){const z=L[k];for(const Z in z)h(z[Z].object),delete z[Z];delete L[k]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const k in L){const z=L[k];for(const Z in z)h(z[Z].object),delete z[Z];delete L[k]}delete n[S.id]}function A(S){for(const L in n){const k=n[L];if(k[S.id]===void 0)continue;const z=k[S.id];for(const Z in z)h(z[Z].object),delete z[Z];delete k[S.id]}}function P(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Af(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(o.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cf(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Ke&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yn&&n.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!P)}function l(A){if(A==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function Rf(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Gn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=o.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;l.value=v,v=h(g,u,M,f);for(let E=0;E!==M;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)r.copy(d[M]).applyMatrix4(x,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pf(o){let t=new WeakMap;function e(r,a){return a===Oo?r.mapping=Ei:a===zo&&(r.mapping=Ti),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Oo||a===zo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new fh(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const xi=4,Aa=[.125,.215,.35,.446,.526,.582],Zn=20,vo=new zr,Ca=new Ct;let Mo=null,So=0,wo=0,yo=!1;const Wn=(1+Math.sqrt(5))/2,mi=1/Wn,Ra=[new I(-Wn,mi,0),new I(Wn,mi,0),new I(-mi,0,Wn),new I(mi,0,Wn),new I(0,Wn,-mi),new I(0,Wn,mi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Lf=new I;class pr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=Lf}=s;Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ia(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=La(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,So,wo),this._renderer.xr.enabled=yo,t.scissorTest=!1,ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Sn,format:Ke,colorSpace:Ci,depthBuffer:!1},i=Pa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=If(s)),this._blurMaterial=Df(s,t,e)}return i}_compileMaterial(t){const e=new R(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,i,s){const l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ca),d.toneMapping=Ln,d.autoClear=!1;const g=new Bt({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),_=new R(new q,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ca),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const v=this._cubeSize;ws(i,M*v,x>2?v:0,v,v),d.setRenderTarget(i),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ei||t.mapping===Ti;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ia()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=La());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new R(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ws(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ra[(i-s-1)%Ra.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new R(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zn-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Zn;m>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zn}`);const p=[];let x=0;for(let A=0;A<Zn;++A){const P=A/_,w=Math.exp(-P*P/2);p.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const v=this._sizeLods[i],E=3*v*(i>M-xi?i-M+xi:0),T=4*(this._cubeSize-v);ws(e,E,T,3*v,2*v),l.setRenderTarget(e),l.render(d,vo)}}function If(o){const t=[],e=[],n=[];let i=o;const s=o-xi+1+Aa.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-xi?l=Aa[r-o+xi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(w,_*g*T),M.set(u,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const E=new be;E.setAttribute("position",new on(x,_)),E.setAttribute("uv",new on(M,m)),E.setAttribute("faceIndex",new on(v,p)),t.push(E),i>xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pa(o,t,e){const n=new sn(o,t,e);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ws(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Df(o,t,e){const n=new Float32Array(Zn),i=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Br(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function La(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Br(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ia(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Br(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Br(){return`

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
	`}function Uf(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oo||l===zo,h=l===Ei||l===Ti;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new pr(o)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new pr(o)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Nf(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ff(o,t,e,n){const i={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],o.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const E=x[M+0],T=x[M+1],A=x[M+2];u.push(E,T,T,A,A,E)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const E=M+0,T=M+1,A=M+2;u.push(E,T,T,A,A,E)}}else return;const m=new(bl(u)?Il:Ll)(u,1);m.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Of(o,t,e){let n;function i(u){n=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function l(u,f){o.drawElements(n,f,s,u*r),e.update(f,n,1)}function c(u,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,u*r,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function zf(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bf(o,t,e){const n=new WeakMap,i=new re;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let E=a.attributes.position.count*v,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*T*4*d),P=new Al(A,E,T,d);P.type=xn,P.needsUpdate=!0;const w=v*4;for(let L=0;L<d;L++){const k=p[L],z=x[L],Z=M[L],K=E*T*4*L;for(let W=0;W<k.count;W++){const et=W*w;g===!0&&(i.fromBufferAttribute(k,W),A[K+et+0]=i.x,A[K+et+1]=i.y,A[K+et+2]=i.z,A[K+et+3]=0),_===!0&&(i.fromBufferAttribute(z,W),A[K+et+4]=i.x,A[K+et+5]=i.y,A[K+et+6]=i.z,A[K+et+7]=0),m===!0&&(i.fromBufferAttribute(Z,W),A[K+et+8]=i.x,A[K+et+9]=i.y,A[K+et+10]=i.z,A[K+et+11]=Z.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new ut(E,T)},n.set(a,u),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",_),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function kf(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const ql=new Ie,Da=new zl(1,1),Yl=new Al,Zl=new Jc,Kl=new Nl,Ua=[],Na=[],Fa=new Float32Array(16),Oa=new Float32Array(9),za=new Float32Array(4);function Ui(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Ua[i];if(s===void 0&&(s=new Float32Array(i),Ua[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function xe(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function ve(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ks(o,t){let e=Na[t];e===void 0&&(e=new Int32Array(t),Na[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Vf(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Hf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;o.uniform2fv(this.addr,t),ve(e,t)}}function Gf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;o.uniform3fv(this.addr,t),ve(e,t)}}function Wf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;o.uniform4fv(this.addr,t),ve(e,t)}}function Xf(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;za.set(n),o.uniformMatrix2fv(this.addr,!1,za),ve(e,n)}}function qf(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Oa.set(n),o.uniformMatrix3fv(this.addr,!1,Oa),ve(e,n)}}function Yf(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Fa.set(n),o.uniformMatrix4fv(this.addr,!1,Fa),ve(e,n)}}function Zf(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Kf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;o.uniform2iv(this.addr,t),ve(e,t)}}function $f(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;o.uniform3iv(this.addr,t),ve(e,t)}}function Jf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;o.uniform4iv(this.addr,t),ve(e,t)}}function jf(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Qf(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;o.uniform2uiv(this.addr,t),ve(e,t)}}function tp(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;o.uniform3uiv(this.addr,t),ve(e,t)}}function ep(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;o.uniform4uiv(this.addr,t),ve(e,t)}}function np(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Da.compareFunction=Tl,s=Da):s=ql,e.setTexture2D(t||s,i)}function ip(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Zl,i)}function sp(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Kl,i)}function op(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yl,i)}function rp(o){switch(o){case 5126:return Vf;case 35664:return Hf;case 35665:return Gf;case 35666:return Wf;case 35674:return Xf;case 35675:return qf;case 35676:return Yf;case 5124:case 35670:return Zf;case 35667:case 35671:return Kf;case 35668:case 35672:return $f;case 35669:case 35673:return Jf;case 5125:return jf;case 36294:return Qf;case 36295:return tp;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return op}}function ap(o,t){o.uniform1fv(this.addr,t)}function lp(o,t){const e=Ui(t,this.size,2);o.uniform2fv(this.addr,e)}function cp(o,t){const e=Ui(t,this.size,3);o.uniform3fv(this.addr,e)}function hp(o,t){const e=Ui(t,this.size,4);o.uniform4fv(this.addr,e)}function up(o,t){const e=Ui(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function dp(o,t){const e=Ui(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function fp(o,t){const e=Ui(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function pp(o,t){o.uniform1iv(this.addr,t)}function mp(o,t){o.uniform2iv(this.addr,t)}function gp(o,t){o.uniform3iv(this.addr,t)}function _p(o,t){o.uniform4iv(this.addr,t)}function xp(o,t){o.uniform1uiv(this.addr,t)}function vp(o,t){o.uniform2uiv(this.addr,t)}function Mp(o,t){o.uniform3uiv(this.addr,t)}function Sp(o,t){o.uniform4uiv(this.addr,t)}function wp(o,t,e){const n=this.cache,i=t.length,s=ks(e,i);xe(n,s)||(o.uniform1iv(this.addr,s),ve(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||ql,s[r])}function yp(o,t,e){const n=this.cache,i=t.length,s=ks(e,i);xe(n,s)||(o.uniform1iv(this.addr,s),ve(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Zl,s[r])}function Ep(o,t,e){const n=this.cache,i=t.length,s=ks(e,i);xe(n,s)||(o.uniform1iv(this.addr,s),ve(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Kl,s[r])}function Tp(o,t,e){const n=this.cache,i=t.length,s=ks(e,i);xe(n,s)||(o.uniform1iv(this.addr,s),ve(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Yl,s[r])}function bp(o){switch(o){case 5126:return ap;case 35664:return lp;case 35665:return cp;case 35666:return hp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return _p;case 5125:return xp;case 36294:return vp;case 36295:return Mp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Tp}}class Ap{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rp(e.type)}}class Cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bp(e.type)}}class Rp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function Ba(o,t){o.seq.push(t),o.map[t.id]=t}function Pp(o,t,e){const n=o.name,i=n.length;for(Eo.lastIndex=0;;){const s=Eo.exec(n),r=Eo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ba(e,c===void 0?new Ap(a,o,t):new Cp(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new Rp(a),Ba(e,d)),e=d}}}class Is{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Pp(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function ka(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Lp=37297;let Ip=0;function Dp(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Va=new Vt;function Up(o){jt._getMatrix(Va,jt.workingColorSpace,o);const t=`mat3( ${Va.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(o)){case Ds:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ha(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Dp(o.getShaderSource(t),r)}else return i}function Np(o,t){const e=Up(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fp(o,t){let e;switch(t){case al:e="Linear";break;case ll:e="Reinhard";break;case cl:e="Cineon";break;case yr:e="ACESFilmic";break;case ul:e="AgX";break;case dl:e="Neutral";break;case hl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ys=new I;function Op(){jt.getLuminanceCoefficients(ys);const o=ys.x.toFixed(4),t=ys.y.toFixed(4),e=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gi).join(`
`)}function Bp(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kp(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Gi(o){return o!==""}function Ga(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wa(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function mr(o){return o.replace(Vp,Gp)}const Hp=new Map;function Gp(o,t){let e=Wt[t];if(e===void 0){const n=Hp.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mr(e)}const Wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xa(o){return o.replace(Wp,Xp)}function Xp(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qa(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function qp(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Yp(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ei:case Ti:t="ENVMAP_TYPE_CUBE";break;case Fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zp(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function Kp(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Cc:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function $p(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jp(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=qp(e),c=Yp(e),h=Zp(e),d=Kp(e),u=$p(e),f=zp(e),g=Bp(s),_=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gi).join(`
`),p.length>0&&(p+=`
`)):(m=[qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),p=[qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Np("linearToOutputTexel",e.outputColorSpace),Op(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gi).join(`
`)),r=mr(r),r=Ga(r,e),r=Wa(r,e),a=mr(a),a=Ga(a,e),a=Wa(a,e),r=Xa(r),a=Xa(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+r,v=x+p+a,E=ka(i,i.VERTEX_SHADER,M),T=ka(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(o.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(E).trim(),Z=i.getShaderInfoLog(T).trim();let K=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,_,E,T);else{const et=Ha(i,E,"vertex"),Y=Ha(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+et+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||Z==="")&&(W=!1);W&&(L.diagnostics={runnable:K,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(E),i.deleteShader(T),P=new Is(i,_),w=kp(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Lp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ip++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}let jp=0;class Qp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tm(t),e.set(t,n)),n}}class tm{constructor(t){this.id=jp++,this.code=t,this.usedTimes=0}}function em(o,t,e,n,i,s,r){const a=new Rl,l=new Qp,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,L,k,z){const Z=k.fog,K=z.geometry,W=w.isMeshStandardMaterial?k.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),Y=et&&et.mapping===Fs?et.image.height:null,ht=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const xt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=xt!==void 0?xt.length:0;let it=0;K.morphAttributes.position!==void 0&&(it=1),K.morphAttributes.normal!==void 0&&(it=2),K.morphAttributes.color!==void 0&&(it=3);let Ft,J,st,vt;if(ht){const ie=rn[ht];Ft=ie.vertexShader,J=ie.fragmentShader}else Ft=w.vertexShader,J=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),vt=l.getFragmentShaderID(w);const lt=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Zt=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,de=!!w.map,ae=!!w.matcap,Yt=!!et,U=!!w.aoMap,Ue=!!w.lightMap,qt=!!w.bumpMap,Ht=!!w.normalMap,D=!!w.displacementMap,ct=!!w.emissiveMap,at=!!w.metalnessMap,C=!!w.roughnessMap,y=w.anisotropy>0,V=w.clearcoat>0,Q=w.dispersion>0,tt=w.iridescence>0,j=w.sheen>0,Tt=w.transmission>0,mt=y&&!!w.anisotropyMap,St=V&&!!w.clearcoatMap,$t=V&&!!w.clearcoatNormalMap,rt=V&&!!w.clearcoatRoughnessMap,wt=tt&&!!w.iridescenceMap,Dt=tt&&!!w.iridescenceThicknessMap,Ut=j&&!!w.sheenColorMap,yt=j&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Gt=!!w.specularColorMap,le=!!w.specularIntensityMap,F=Tt&&!!w.transmissionMap,ft=Tt&&!!w.thicknessMap,$=!!w.gradientMap,nt=!!w.alphaMap,_t=w.alphaTest>0,gt=!!w.alphaHash,kt=!!w.extensions;let fe=Ln;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(fe=o.toneMapping);const Ae={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Ft,fragmentShader:J,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&z.instanceColor!==null,instancingMorph:Zt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ci,alphaToCoverage:!!w.alphaToCoverage,map:de,matcap:ae,envMap:Yt,envMapMode:Yt&&et.mapping,envMapCubeUVHeight:Y,aoMap:U,lightMap:Ue,bumpMap:qt,normalMap:Ht,displacementMap:u&&D,emissiveMap:ct,normalMapObjectSpace:Ht&&w.normalMapType===Dc,normalMapTangentSpace:Ht&&w.normalMapType===El,metalnessMap:at,roughnessMap:C,anisotropy:y,anisotropyMap:mt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:$t,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:Dt,sheen:j,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:le,transmission:Tt,transmissionMap:F,thicknessMap:ft,gradientMap:$,opaque:w.transparent===!1&&w.blending===Mi&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:_t,alphaHash:gt,combine:w.combine,mapUv:de&&_(w.map.channel),aoMapUv:U&&_(w.aoMap.channel),lightMapUv:Ue&&_(w.lightMap.channel),bumpMapUv:qt&&_(w.bumpMap.channel),normalMapUv:Ht&&_(w.normalMap.channel),displacementMapUv:D&&_(w.displacementMap.channel),emissiveMapUv:ct&&_(w.emissiveMap.channel),metalnessMapUv:at&&_(w.metalnessMap.channel),roughnessMapUv:C&&_(w.roughnessMap.channel),anisotropyMapUv:mt&&_(w.anisotropyMap.channel),clearcoatMapUv:St&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:Gt&&_(w.specularColorMap.channel),specularIntensityMapUv:le&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:ft&&_(w.thicknessMap.channel),alphaMapUv:nt&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ht||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(de||nt),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:de&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ct&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ee,flipSided:w.side===Le,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:kt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&w.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(S,w),M(S,w),S.push(o.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function x(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const S=g[w.type];let L;if(S){const k=rn[S];L=Yi.clone(k.uniforms)}else L=w.uniforms;return L}function E(w,S){let L;for(let k=0,z=h.length;k<z;k++){const Z=h[k];if(Z.cacheKey===S){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new Jp(o,S,w,s),h.push(L)),L}function T(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function nm(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function im(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Ya(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Za(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,g,_,m){let p=o[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},o[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||im),n.length>1&&n.sort(u||Ya),i.length>1&&i.sort(u||Ya)}function h(){for(let d=t,u=o.length;d<u;d++){const f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function sm(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Za,o.set(n,[r])):i>=s.length?(r=new Za,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function om(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return o[t.id]=e,e}}}function rm(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let am=0;function lm(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function cm(o){const t=new om,e=rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new ce,r=new ce;function a(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,E=0,T=0,A=0;c.sort(lm);for(let w=0,S=c.length;w<S;w++){const L=c[w],k=L.color,z=L.intensity,Z=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*z,d+=k.g*z,u+=k.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],z);A++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(k).multiplyScalar(z),W.distance=Z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;const et=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,et.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=et.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=K,v++}_++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(k).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const et=L.shadow,Y=e.get(L);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,Y.shadowCameraNear=et.camera.near,Y.shadowCameraFar=et.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=A,n.version=am++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Ka(o){const t=new cm(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function hm(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new Ka(o),t.set(i,[a])):s>=r.length?(a=new Ka(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dm=`uniform sampler2D shadow_pass;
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
}`;function fm(o,t,e){let n=new Lr;const i=new ut,s=new ut,r=new re,a=new Uh({depthPacking:Ic}),l=new Nh,c={},h=e.maxTextureSize,d={[In]:Le,[Le]:In,[Ee]:Ee},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:um,fragmentShader:dm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new R(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=o.getRenderTarget(),S=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),k=o.state;k.setBlending(Mn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=p!==gn&&this.type===gn,Z=p===gn&&this.type!==gn;for(let K=0,W=T.length;K<W;K++){const et=T[K],Y=et.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const ht=Y.getFrameExtents();if(i.multiply(ht),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ht.x),i.x=s.x*ht.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ht.y),i.y=s.y*ht.y,Y.mapSize.y=s.y)),Y.map===null||z===!0||Z===!0){const bt=this.type!==gn?{minFilter:We,magFilter:We}:{};Y.map!==null&&Y.map.dispose(),Y.map=new sn(i.x,i.y,bt),Y.map.texture.name=et.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const xt=Y.getViewportCount();for(let bt=0;bt<xt;bt++){const it=Y.getViewport(bt);r.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),k.viewport(r),Y.updateMatrices(et,bt),n=Y.getFrustum(),v(A,P,Y.camera,et,this.type)}Y.isPointLightShadow!==!0&&this.type===gn&&x(Y,P),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(w,S,L)};function x(T,A){const P=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(A,null,P,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(A,null,P,f,_,null)}function M(T,A,P,w){let S=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,o.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=S.uuid,z=A.uuid;let Z=c[k];Z===void 0&&(Z={},c[k]=Z);let K=Z[z];K===void 0&&(K=S.clone(),Z[z]=K,A.addEventListener("dispose",E)),S=K}if(S.visible=A.visible,S.wireframe=A.wireframe,w===gn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=o.properties.get(S);k.light=P}return S}function v(T,A,P,w,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const z=t.update(T),Z=T.material;if(Array.isArray(Z)){const K=z.groups;for(let W=0,et=K.length;W<et;W++){const Y=K[W],ht=Z[Y.materialIndex];if(ht&&ht.visible){const xt=M(T,ht,w,S);T.onBeforeShadow(o,T,A,P,z,xt,Y),o.renderBufferDirect(P,null,z,xt,T,Y),T.onAfterShadow(o,T,A,P,z,xt,Y)}}}else if(Z.visible){const K=M(T,Z,w,S);T.onBeforeShadow(o,T,A,P,z,K,null),o.renderBufferDirect(P,null,z,K,T,null),T.onAfterShadow(o,T,A,P,z,K,null)}}const k=T.children;for(let z=0,Z=k.length;z<Z;z++)v(k[z],A,P,w,S)}function E(T){T.target.removeEventListener("dispose",E);for(const P in c){const w=c[P],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const pm={[Po]:Lo,[Io]:No,[Do]:Fo,[yi]:Uo,[Lo]:Po,[No]:Io,[Fo]:Do,[Uo]:yi};function mm(o,t){function e(){let F=!1;const ft=new re;let $=null;const nt=new re(0,0,0,0);return{setMask:function(_t){$!==_t&&!F&&(o.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){F=_t},setClear:function(_t,gt,kt,fe,Ae){Ae===!0&&(_t*=fe,gt*=fe,kt*=fe),ft.set(_t,gt,kt,fe),nt.equals(ft)===!1&&(o.clearColor(_t,gt,kt,fe),nt.copy(ft))},reset:function(){F=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,$=null,nt=null,_t=null;return{setReversed:function(gt){if(ft!==gt){const kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const fe=_t;_t=null,this.setClear(fe)}ft=gt},getReversed:function(){return ft},setTest:function(gt){gt?lt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(gt){$!==gt&&!F&&(o.depthMask(gt),$=gt)},setFunc:function(gt){if(ft&&(gt=pm[gt]),nt!==gt){switch(gt){case Po:o.depthFunc(o.NEVER);break;case Lo:o.depthFunc(o.ALWAYS);break;case Io:o.depthFunc(o.LESS);break;case yi:o.depthFunc(o.LEQUAL);break;case Do:o.depthFunc(o.EQUAL);break;case Uo:o.depthFunc(o.GEQUAL);break;case No:o.depthFunc(o.GREATER);break;case Fo:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}nt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){_t!==gt&&(ft&&(gt=1-gt),o.clearDepth(gt),_t=gt)},reset:function(){F=!1,$=null,nt=null,_t=null,ft=!1}}}function i(){let F=!1,ft=null,$=null,nt=null,_t=null,gt=null,kt=null,fe=null,Ae=null;return{setTest:function(ie){F||(ie?lt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(ie){ft!==ie&&!F&&(o.stencilMask(ie),ft=ie)},setFunc:function(ie,Je,hn){($!==ie||nt!==Je||_t!==hn)&&(o.stencilFunc(ie,Je,hn),$=ie,nt=Je,_t=hn)},setOp:function(ie,Je,hn){(gt!==ie||kt!==Je||fe!==hn)&&(o.stencilOp(ie,Je,hn),gt=ie,kt=Je,fe=hn)},setLocked:function(ie){F=ie},setClear:function(ie){Ae!==ie&&(o.clearStencil(ie),Ae=ie)},reset:function(){F=!1,ft=null,$=null,nt=null,_t=null,gt=null,kt=null,fe=null,Ae=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,E=null,T=null,A=new Ct(0,0,0),P=0,w=!1,S=null,L=null,k=null,z=null,Z=null;const K=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,et=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=et>=2);let ht=null,xt={};const bt=o.getParameter(o.SCISSOR_BOX),it=o.getParameter(o.VIEWPORT),Ft=new re().fromArray(bt),J=new re().fromArray(it);function st(F,ft,$,nt){const _t=new Uint8Array(4),gt=o.createTexture();o.bindTexture(F,gt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let kt=0;kt<$;kt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(ft,0,o.RGBA,1,1,nt,0,o.RGBA,o.UNSIGNED_BYTE,_t):o.texImage2D(ft+kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,_t);return gt}const vt={};vt[o.TEXTURE_2D]=st(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=st(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=st(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=st(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),lt(o.DEPTH_TEST),r.setFunc(yi),qt(!1),Ht(Kr),lt(o.CULL_FACE),U(Mn);function lt(F){h[F]!==!0&&(o.enable(F),h[F]=!0)}function Rt(F){h[F]!==!1&&(o.disable(F),h[F]=!1)}function Zt(F,ft){return d[F]!==ft?(o.bindFramebuffer(F,ft),d[F]=ft,F===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=ft),F===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=ft),!0):!1}function It(F,ft){let $=f,nt=!1;if(F){$=u.get(ft),$===void 0&&($=[],u.set(ft,$));const _t=F.textures;if($.length!==_t.length||$[0]!==o.COLOR_ATTACHMENT0){for(let gt=0,kt=_t.length;gt<kt;gt++)$[gt]=o.COLOR_ATTACHMENT0+gt;$.length=_t.length,nt=!0}}else $[0]!==o.BACK&&($[0]=o.BACK,nt=!0);nt&&o.drawBuffers($)}function de(F){return g!==F?(o.useProgram(F),g=F,!0):!1}const ae={[qn]:o.FUNC_ADD,[uc]:o.FUNC_SUBTRACT,[dc]:o.FUNC_REVERSE_SUBTRACT};ae[fc]=o.MIN,ae[pc]=o.MAX;const Yt={[mc]:o.ZERO,[gc]:o.ONE,[_c]:o.SRC_COLOR,[Co]:o.SRC_ALPHA,[yc]:o.SRC_ALPHA_SATURATE,[Sc]:o.DST_COLOR,[vc]:o.DST_ALPHA,[xc]:o.ONE_MINUS_SRC_COLOR,[Ro]:o.ONE_MINUS_SRC_ALPHA,[wc]:o.ONE_MINUS_DST_COLOR,[Mc]:o.ONE_MINUS_DST_ALPHA,[Ec]:o.CONSTANT_COLOR,[Tc]:o.ONE_MINUS_CONSTANT_COLOR,[bc]:o.CONSTANT_ALPHA,[Ac]:o.ONE_MINUS_CONSTANT_ALPHA};function U(F,ft,$,nt,_t,gt,kt,fe,Ae,ie){if(F===Mn){_===!0&&(Rt(o.BLEND),_=!1);return}if(_===!1&&(lt(o.BLEND),_=!0),F!==hc){if(F!==m||ie!==w){if((p!==qn||v!==qn)&&(o.blendEquation(o.FUNC_ADD),p=qn,v=qn),ie)switch(F){case Mi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Qn:o.blendFunc(o.ONE,o.ONE);break;case $r:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jr:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Mi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Qn:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case $r:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jr:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,E=null,T=null,A.set(0,0,0),P=0,m=F,w=ie}return}_t=_t||ft,gt=gt||$,kt=kt||nt,(ft!==p||_t!==v)&&(o.blendEquationSeparate(ae[ft],ae[_t]),p=ft,v=_t),($!==x||nt!==M||gt!==E||kt!==T)&&(o.blendFuncSeparate(Yt[$],Yt[nt],Yt[gt],Yt[kt]),x=$,M=nt,E=gt,T=kt),(fe.equals(A)===!1||Ae!==P)&&(o.blendColor(fe.r,fe.g,fe.b,Ae),A.copy(fe),P=Ae),m=F,w=!1}function Ue(F,ft){F.side===Ee?Rt(o.CULL_FACE):lt(o.CULL_FACE);let $=F.side===Le;ft&&($=!$),qt($),F.blending===Mi&&F.transparent===!1?U(Mn):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function qt(F){S!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),S=F)}function Ht(F){F!==lc?(lt(o.CULL_FACE),F!==L&&(F===Kr?o.cullFace(o.BACK):F===cc?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),L=F}function D(F){F!==k&&(W&&o.lineWidth(F),k=F)}function ct(F,ft,$){F?(lt(o.POLYGON_OFFSET_FILL),(z!==ft||Z!==$)&&(o.polygonOffset(ft,$),z=ft,Z=$)):Rt(o.POLYGON_OFFSET_FILL)}function at(F){F?lt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function C(F){F===void 0&&(F=o.TEXTURE0+K-1),ht!==F&&(o.activeTexture(F),ht=F)}function y(F,ft,$){$===void 0&&(ht===null?$=o.TEXTURE0+K-1:$=ht);let nt=xt[$];nt===void 0&&(nt={type:void 0,texture:void 0},xt[$]=nt),(nt.type!==F||nt.texture!==ft)&&(ht!==$&&(o.activeTexture($),ht=$),o.bindTexture(F,ft||vt[F]),nt.type=F,nt.texture=ft)}function V(){const F=xt[ht];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{o.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{o.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{o.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{o.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{o.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{o.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{o.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{o.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Ft.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Ft.copy(F))}function yt(F){J.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function Kt(F,ft){let $=c.get(ft);$===void 0&&($=new WeakMap,c.set(ft,$));let nt=$.get(F);nt===void 0&&(nt=o.getUniformBlockIndex(ft,F.name),$.set(F,nt))}function Gt(F,ft){const nt=c.get(ft).get(F);l.get(ft)!==nt&&(o.uniformBlockBinding(ft,nt,F.__bindingPointIndex),l.set(ft,nt))}function le(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ht=null,xt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,E=null,T=null,A=new Ct(0,0,0),P=0,w=!1,S=null,L=null,k=null,z=null,Z=null,Ft.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:lt,disable:Rt,bindFramebuffer:Zt,drawBuffers:It,useProgram:de,setBlending:U,setMaterial:Ue,setFlipSided:qt,setCullFace:Ht,setLineWidth:D,setPolygonOffset:ct,setScissorTest:at,activeTexture:C,bindTexture:y,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:wt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:$t,texStorage3D:rt,texSubImage2D:j,texSubImage3D:Tt,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:Ut,viewport:yt,reset:le}}function gm(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Ns("canvas")}function _(C,y,V){let Q=1;const tt=at(C);if((tt.width>V||tt.height>V)&&(Q=V/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(Q*tt.width),Tt=Math.floor(Q*tt.height);d===void 0&&(d=g(j,Tt));const mt=y?g(j,Tt):d;return mt.width=j,mt.height=Tt,mt.getContext("2d").drawImage(C,0,0,j,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+Tt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){o.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?o.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(C,y,V,Q,tt=!1){if(C!==null){if(o[C]!==void 0)return o[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===o.RED&&(V===o.FLOAT&&(j=o.R32F),V===o.HALF_FLOAT&&(j=o.R16F),V===o.UNSIGNED_BYTE&&(j=o.R8)),y===o.RED_INTEGER&&(V===o.UNSIGNED_BYTE&&(j=o.R8UI),V===o.UNSIGNED_SHORT&&(j=o.R16UI),V===o.UNSIGNED_INT&&(j=o.R32UI),V===o.BYTE&&(j=o.R8I),V===o.SHORT&&(j=o.R16I),V===o.INT&&(j=o.R32I)),y===o.RG&&(V===o.FLOAT&&(j=o.RG32F),V===o.HALF_FLOAT&&(j=o.RG16F),V===o.UNSIGNED_BYTE&&(j=o.RG8)),y===o.RG_INTEGER&&(V===o.UNSIGNED_BYTE&&(j=o.RG8UI),V===o.UNSIGNED_SHORT&&(j=o.RG16UI),V===o.UNSIGNED_INT&&(j=o.RG32UI),V===o.BYTE&&(j=o.RG8I),V===o.SHORT&&(j=o.RG16I),V===o.INT&&(j=o.RG32I)),y===o.RGB_INTEGER&&(V===o.UNSIGNED_BYTE&&(j=o.RGB8UI),V===o.UNSIGNED_SHORT&&(j=o.RGB16UI),V===o.UNSIGNED_INT&&(j=o.RGB32UI),V===o.BYTE&&(j=o.RGB8I),V===o.SHORT&&(j=o.RGB16I),V===o.INT&&(j=o.RGB32I)),y===o.RGBA_INTEGER&&(V===o.UNSIGNED_BYTE&&(j=o.RGBA8UI),V===o.UNSIGNED_SHORT&&(j=o.RGBA16UI),V===o.UNSIGNED_INT&&(j=o.RGBA32UI),V===o.BYTE&&(j=o.RGBA8I),V===o.SHORT&&(j=o.RGBA16I),V===o.INT&&(j=o.RGBA32I)),y===o.RGB&&V===o.UNSIGNED_INT_5_9_9_9_REV&&(j=o.RGB9_E5),y===o.RGBA){const Tt=tt?Ds:jt.getTransfer(Q);V===o.FLOAT&&(j=o.RGBA32F),V===o.HALF_FLOAT&&(j=o.RGBA16F),V===o.UNSIGNED_BYTE&&(j=Tt===se?o.SRGB8_ALPHA8:o.RGBA8),V===o.UNSIGNED_SHORT_4_4_4_4&&(j=o.RGBA4),V===o.UNSIGNED_SHORT_5_5_5_1&&(j=o.RGB5_A1)}return(j===o.R16F||j===o.R32F||j===o.RG16F||j===o.RG32F||j===o.RGBA16F||j===o.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(C,y){let V;return C?y===null||y===ti||y===bi?V=o.DEPTH24_STENCIL8:y===xn?V=o.DEPTH32F_STENCIL8:y===qi&&(V=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ti||y===bi?V=o.DEPTH_COMPONENT24:y===xn?V=o.DEPTH_COMPONENT32F:y===qi&&(V=o.DEPTH_COMPONENT16),V}function E(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==an?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),S(y)}function P(C){const y=n.get(C);if(y.__webglInit===void 0)return;const V=C.source,Q=u.get(V);if(Q){const tt=Q[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(C),Object.keys(Q).length===0&&u.delete(V)}n.remove(C)}function w(C){const y=n.get(C);o.deleteTexture(y.__webglTexture);const V=C.source,Q=u.get(V);delete Q[y.__cacheKey],r.memory.textures--}function S(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let tt=0;tt<y.__webglFramebuffer[Q].length;tt++)o.deleteFramebuffer(y.__webglFramebuffer[Q][tt]);else o.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&o.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)o.deleteFramebuffer(y.__webglFramebuffer[Q]);else o.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&o.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&o.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&o.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&o.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=C.textures;for(let Q=0,tt=V.length;Q<tt;Q++){const j=n.get(V[Q]);j.__webglTexture&&(o.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(V[Q])}n.remove(C)}let L=0;function k(){L=0}function z(){const C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function Z(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){const V=n.get(C);if(C.isVideoTexture&&D(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,y);return}}e.bindTexture(o.TEXTURE_2D,V.__webglTexture,o.TEXTURE0+y)}function W(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,y);return}e.bindTexture(o.TEXTURE_2D_ARRAY,V.__webglTexture,o.TEXTURE0+y)}function et(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,y);return}e.bindTexture(o.TEXTURE_3D,V.__webglTexture,o.TEXTURE0+y)}function Y(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){st(V,C,y);return}e.bindTexture(o.TEXTURE_CUBE_MAP,V.__webglTexture,o.TEXTURE0+y)}const ht={[Te]:o.REPEAT,[$n]:o.CLAMP_TO_EDGE,[Bo]:o.MIRRORED_REPEAT},xt={[We]:o.NEAREST,[Pc]:o.NEAREST_MIPMAP_NEAREST,[ts]:o.NEAREST_MIPMAP_LINEAR,[an]:o.LINEAR,[Gs]:o.LINEAR_MIPMAP_NEAREST,[Jn]:o.LINEAR_MIPMAP_LINEAR},bt={[Uc]:o.NEVER,[kc]:o.ALWAYS,[Nc]:o.LESS,[Tl]:o.LEQUAL,[Fc]:o.EQUAL,[Bc]:o.GEQUAL,[Oc]:o.GREATER,[zc]:o.NOTEQUAL};function it(C,y){if(y.type===xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===an||y.magFilter===Gs||y.magFilter===ts||y.magFilter===Jn||y.minFilter===an||y.minFilter===Gs||y.minFilter===ts||y.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(C,o.TEXTURE_WRAP_S,ht[y.wrapS]),o.texParameteri(C,o.TEXTURE_WRAP_T,ht[y.wrapT]),(C===o.TEXTURE_3D||C===o.TEXTURE_2D_ARRAY)&&o.texParameteri(C,o.TEXTURE_WRAP_R,ht[y.wrapR]),o.texParameteri(C,o.TEXTURE_MAG_FILTER,xt[y.magFilter]),o.texParameteri(C,o.TEXTURE_MIN_FILTER,xt[y.minFilter]),y.compareFunction&&(o.texParameteri(C,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(C,o.TEXTURE_COMPARE_FUNC,bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===We||y.minFilter!==ts&&y.minFilter!==Jn||y.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");o.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ft(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const Q=y.source;let tt=u.get(Q);tt===void 0&&(tt={},u.set(Q,tt));const j=Z(y);if(j!==C.__cacheKey){tt[j]===void 0&&(tt[j]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[j].usedTimes++;const Tt=tt[C.__cacheKey];Tt!==void 0&&(tt[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(y)),C.__cacheKey=j,C.__webglTexture=tt[j].texture}return V}function J(C,y,V){let Q=o.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=o.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=o.TEXTURE_3D);const tt=Ft(C,y),j=y.source;e.bindTexture(Q,C.__webglTexture,o.TEXTURE0+V);const Tt=n.get(j);if(j.version!==Tt.__version||tt===!0){e.activeTexture(o.TEXTURE0+V);const mt=jt.getPrimaries(jt.workingColorSpace),St=y.colorSpace===Pn?null:jt.getPrimaries(y.colorSpace),$t=y.colorSpace===Pn||mt===St?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,y.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,y.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let rt=_(y.image,!1,i.maxTextureSize);rt=ct(y,rt);const wt=s.convert(y.format,y.colorSpace),Dt=s.convert(y.type);let Ut=M(y.internalFormat,wt,Dt,y.colorSpace,y.isVideoTexture);it(Q,y);let yt;const Kt=y.mipmaps,Gt=y.isVideoTexture!==!0,le=Tt.__version===void 0||tt===!0,F=j.dataReady,ft=E(y,rt);if(y.isDepthTexture)Ut=v(y.format===Ai,y.type),le&&(Gt?e.texStorage2D(o.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(o.TEXTURE_2D,0,Ut,rt.width,rt.height,0,wt,Dt,null));else if(y.isDataTexture)if(Kt.length>0){Gt&&le&&e.texStorage2D(o.TEXTURE_2D,ft,Ut,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)yt=Kt[$],Gt?F&&e.texSubImage2D(o.TEXTURE_2D,$,0,0,yt.width,yt.height,wt,Dt,yt.data):e.texImage2D(o.TEXTURE_2D,$,Ut,yt.width,yt.height,0,wt,Dt,yt.data);y.generateMipmaps=!1}else Gt?(le&&e.texStorage2D(o.TEXTURE_2D,ft,Ut,rt.width,rt.height),F&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,rt.width,rt.height,wt,Dt,rt.data)):e.texImage2D(o.TEXTURE_2D,0,Ut,rt.width,rt.height,0,wt,Dt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Gt&&le&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ft,Ut,Kt[0].width,Kt[0].height,rt.depth);for(let $=0,nt=Kt.length;$<nt;$++)if(yt=Kt[$],y.format!==Ke)if(wt!==null)if(Gt){if(F)if(y.layerUpdates.size>0){const _t=ba(yt.width,yt.height,y.format,y.type);for(const gt of y.layerUpdates){const kt=yt.data.subarray(gt*_t/yt.data.BYTES_PER_ELEMENT,(gt+1)*_t/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,$,0,0,gt,yt.width,yt.height,1,wt,kt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,rt.depth,wt,yt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,rt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,rt.depth,wt,Dt,yt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,rt.depth,0,wt,Dt,yt.data)}else{Gt&&le&&e.texStorage2D(o.TEXTURE_2D,ft,Ut,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)yt=Kt[$],y.format!==Ke?wt!==null?Gt?F&&e.compressedTexSubImage2D(o.TEXTURE_2D,$,0,0,yt.width,yt.height,wt,yt.data):e.compressedTexImage2D(o.TEXTURE_2D,$,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(o.TEXTURE_2D,$,0,0,yt.width,yt.height,wt,Dt,yt.data):e.texImage2D(o.TEXTURE_2D,$,Ut,yt.width,yt.height,0,wt,Dt,yt.data)}else if(y.isDataArrayTexture)if(Gt){if(le&&e.texStorage3D(o.TEXTURE_2D_ARRAY,ft,Ut,rt.width,rt.height,rt.depth),F)if(y.layerUpdates.size>0){const $=ba(rt.width,rt.height,y.format,y.type);for(const nt of y.layerUpdates){const _t=rt.data.subarray(nt*$/rt.data.BYTES_PER_ELEMENT,(nt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,wt,Dt,_t)}y.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Dt,rt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,wt,Dt,rt.data);else if(y.isData3DTexture)Gt?(le&&e.texStorage3D(o.TEXTURE_3D,ft,Ut,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Dt,rt.data)):e.texImage3D(o.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,wt,Dt,rt.data);else if(y.isFramebufferTexture){if(le)if(Gt)e.texStorage2D(o.TEXTURE_2D,ft,Ut,rt.width,rt.height);else{let $=rt.width,nt=rt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(o.TEXTURE_2D,_t,Ut,$,nt,0,wt,Dt,null),$>>=1,nt>>=1}}else if(Kt.length>0){if(Gt&&le){const $=at(Kt[0]);e.texStorage2D(o.TEXTURE_2D,ft,Ut,$.width,$.height)}for(let $=0,nt=Kt.length;$<nt;$++)yt=Kt[$],Gt?F&&e.texSubImage2D(o.TEXTURE_2D,$,0,0,wt,Dt,yt):e.texImage2D(o.TEXTURE_2D,$,Ut,wt,Dt,yt);y.generateMipmaps=!1}else if(Gt){if(le){const $=at(rt);e.texStorage2D(o.TEXTURE_2D,ft,Ut,$.width,$.height)}F&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,wt,Dt,rt)}else e.texImage2D(o.TEXTURE_2D,0,Ut,wt,Dt,rt);m(y)&&p(Q),Tt.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function st(C,y,V){if(y.image.length!==6)return;const Q=Ft(C,y),tt=y.source;e.bindTexture(o.TEXTURE_CUBE_MAP,C.__webglTexture,o.TEXTURE0+V);const j=n.get(tt);if(tt.version!==j.__version||Q===!0){e.activeTexture(o.TEXTURE0+V);const Tt=jt.getPrimaries(jt.workingColorSpace),mt=y.colorSpace===Pn?null:jt.getPrimaries(y.colorSpace),St=y.colorSpace===Pn||Tt===mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,y.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,y.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const $t=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let nt=0;nt<6;nt++)!$t&&!rt?wt[nt]=_(y.image[nt],!0,i.maxCubemapSize):wt[nt]=rt?y.image[nt].image:y.image[nt],wt[nt]=ct(y,wt[nt]);const Dt=wt[0],Ut=s.convert(y.format,y.colorSpace),yt=s.convert(y.type),Kt=M(y.internalFormat,Ut,yt,y.colorSpace),Gt=y.isVideoTexture!==!0,le=j.__version===void 0||Q===!0,F=tt.dataReady;let ft=E(y,Dt);it(o.TEXTURE_CUBE_MAP,y);let $;if($t){Gt&&le&&e.texStorage2D(o.TEXTURE_CUBE_MAP,ft,Kt,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){$=wt[nt].mipmaps;for(let _t=0;_t<$.length;_t++){const gt=$[_t];y.format!==Ke?Ut!==null?Gt?F&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,gt.width,gt.height,Ut,gt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Kt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,gt.width,gt.height,Ut,yt,gt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Kt,gt.width,gt.height,0,Ut,yt,gt.data)}}}else{if($=y.mipmaps,Gt&&le){$.length>0&&ft++;const nt=at(wt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,ft,Kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Gt?F&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,wt[nt].width,wt[nt].height,Ut,yt,wt[nt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,wt[nt].width,wt[nt].height,0,Ut,yt,wt[nt].data);for(let _t=0;_t<$.length;_t++){const kt=$[_t].image[nt].image;Gt?F&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,kt.width,kt.height,Ut,yt,kt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Kt,kt.width,kt.height,0,Ut,yt,kt.data)}}else{Gt?F&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,yt,wt[nt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Ut,yt,wt[nt]);for(let _t=0;_t<$.length;_t++){const gt=$[_t];Gt?F&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Ut,yt,gt.image[nt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Kt,Ut,yt,gt.image[nt])}}}m(y)&&p(o.TEXTURE_CUBE_MAP),j.__version=tt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function vt(C,y,V,Q,tt,j){const Tt=s.convert(V.format,V.colorSpace),mt=s.convert(V.type),St=M(V.internalFormat,Tt,mt,V.colorSpace),$t=n.get(y),rt=n.get(V);if(rt.__renderTarget=y,!$t.__hasExternalTextures){const wt=Math.max(1,y.width>>j),Dt=Math.max(1,y.height>>j);tt===o.TEXTURE_3D||tt===o.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,St,wt,Dt,y.depth,0,Tt,mt,null):e.texImage2D(tt,j,St,wt,Dt,0,Tt,mt,null)}e.bindFramebuffer(o.FRAMEBUFFER,C),Ht(y)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Q,tt,rt.__webglTexture,0,qt(y)):(tt===o.TEXTURE_2D||tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Q,tt,rt.__webglTexture,j),e.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(C,y,V){if(o.bindRenderbuffer(o.RENDERBUFFER,C),y.depthBuffer){const Q=y.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,j=v(y.stencilBuffer,tt),Tt=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=qt(y);Ht(y)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,mt,j,y.width,y.height):V?o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,j,y.width,y.height):o.renderbufferStorage(o.RENDERBUFFER,j,y.width,y.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,C)}else{const Q=y.textures;for(let tt=0;tt<Q.length;tt++){const j=Q[tt],Tt=s.convert(j.format,j.colorSpace),mt=s.convert(j.type),St=M(j.internalFormat,Tt,mt,j.colorSpace),$t=qt(y);V&&Ht(y)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,St,y.width,y.height):Ht(y)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,St,y.width,y.height):o.renderbufferStorage(o.RENDERBUFFER,St,y.width,y.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const tt=Q.__webglTexture,j=qt(y);if(y.depthTexture.format===Si)Ht(y)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Ai)Ht(y)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Zt(C){const y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=Q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Rt(y.__webglFramebuffer,C)}else if(V){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(o.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=o.createRenderbuffer(),lt(y.__webglDepthbuffer[Q],C,!1);else{const tt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[Q];o.bindRenderbuffer(o.RENDERBUFFER,j),o.framebufferRenderbuffer(o.FRAMEBUFFER,tt,o.RENDERBUFFER,j)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=o.createRenderbuffer(),lt(y.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,tt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function It(C,y,V){const Q=n.get(C);y!==void 0&&vt(Q.__webglFramebuffer,C,C.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),V!==void 0&&Zt(C)}function de(C){const y=C.texture,V=n.get(C),Q=n.get(y);C.addEventListener("dispose",A);const tt=C.textures,j=C.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(Q.__webglTexture===void 0&&(Q.__webglTexture=o.createTexture()),Q.__version=y.version,r.memory.textures++),j){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let St=0;St<y.mipmaps.length;St++)V.__webglFramebuffer[mt][St]=o.createFramebuffer()}else V.__webglFramebuffer[mt]=o.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<y.mipmaps.length;mt++)V.__webglFramebuffer[mt]=o.createFramebuffer()}else V.__webglFramebuffer=o.createFramebuffer();if(Tt)for(let mt=0,St=tt.length;mt<St;mt++){const $t=n.get(tt[mt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),r.memory.textures++)}if(C.samples>0&&Ht(C)===!1){V.__webglMultisampledFramebuffer=o.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const St=tt[mt];V.__webglColorRenderbuffer[mt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const $t=s.convert(St.format,St.colorSpace),rt=s.convert(St.type),wt=M(St.internalFormat,$t,rt,St.colorSpace,C.isXRRenderTarget===!0),Dt=qt(C);o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,wt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+mt,o.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}o.bindRenderbuffer(o.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(j){e.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture),it(o.TEXTURE_CUBE_MAP,y);for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)vt(V.__webglFramebuffer[mt][St],C,y,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else vt(V.__webglFramebuffer[mt],C,y,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(y)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let mt=0,St=tt.length;mt<St;mt++){const $t=tt[mt],rt=n.get($t);e.bindTexture(o.TEXTURE_2D,rt.__webglTexture),it(o.TEXTURE_2D,$t),vt(V.__webglFramebuffer,C,$t,o.COLOR_ATTACHMENT0+mt,o.TEXTURE_2D,0),m($t)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let mt=o.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),it(mt,y),y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)vt(V.__webglFramebuffer[St],C,y,o.COLOR_ATTACHMENT0,mt,St);else vt(V.__webglFramebuffer,C,y,o.COLOR_ATTACHMENT0,mt,0);m(y)&&p(mt),e.unbindTexture()}C.depthBuffer&&Zt(C)}function ae(C){const y=C.textures;for(let V=0,Q=y.length;V<Q;V++){const tt=y[V];if(m(tt)){const j=x(C),Tt=n.get(tt).__webglTexture;e.bindTexture(j,Tt),p(j),e.unbindTexture()}}}const Yt=[],U=[];function Ue(C){if(C.samples>0){if(Ht(C)===!1){const y=C.textures,V=C.width,Q=C.height;let tt=o.COLOR_BUFFER_BIT;const j=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Tt=n.get(C),mt=y.length>1;if(mt)for(let St=0;St<y.length;St++)e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<y.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=o.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=o.STENCIL_BUFFER_BIT)),mt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const $t=n.get(y[St]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,$t,0)}o.blitFramebuffer(0,0,V,Q,0,0,V,Q,tt,o.NEAREST),l===!0&&(Yt.length=0,U.length=0,Yt.push(o.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Yt.push(j),U.push(j),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,U)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<y.length;St++){e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const $t=n.get(y[St]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.TEXTURE_2D,$t,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[y])}}}function qt(C){return Math.min(i.maxSamples,C.samples)}function Ht(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function D(C){const y=r.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function ct(C,y){const V=C.colorSpace,Q=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ci&&V!==Pn&&(jt.getTransfer(V)===se?(Q!==Ke||tt!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=Y,this.rebindTextures=It,this.setupRenderTarget=de,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ht}function _m(o,t){function e(n,i=Pn){let s;const r=jt.getTransfer(i);if(n===yn)return o.UNSIGNED_BYTE;if(n===Tr)return o.UNSIGNED_SHORT_4_4_4_4;if(n===br)return o.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return o.BYTE;if(n===ml)return o.SHORT;if(n===qi)return o.UNSIGNED_SHORT;if(n===Er)return o.INT;if(n===ti)return o.UNSIGNED_INT;if(n===xn)return o.FLOAT;if(n===Sn)return o.HALF_FLOAT;if(n===_l)return o.ALPHA;if(n===xl)return o.RGB;if(n===Ke)return o.RGBA;if(n===vl)return o.LUMINANCE;if(n===Ml)return o.LUMINANCE_ALPHA;if(n===Si)return o.DEPTH_COMPONENT;if(n===Ai)return o.DEPTH_STENCIL;if(n===Sl)return o.RED;if(n===Ar)return o.RED_INTEGER;if(n===wl)return o.RG;if(n===Cr)return o.RG_INTEGER;if(n===Rr)return o.RGBA_INTEGER;if(n===As||n===Cs||n===Rs||n===Ps)if(r===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wo||n===Xo)return r===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Zo||n===Ko||n===$o||n===Jo||n===jo||n===Qo||n===tr||n===er||n===nr||n===ir||n===sr||n===or||n===rr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===er)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ir)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===or)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===ar||n===lr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ls)return r===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ar)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===cr||n===hr||n===ur)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ls)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ur)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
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

}`;class Mm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:xm,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new R(new oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sm extends Li{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new Mm,m=e.getContextAttributes();let p=null,x=null;const M=[],v=[],E=new ut;let T=null;const A=new Ge;A.viewport=new re;const P=new Ge;P.viewport=new re;const w=[A,P],S=new kh;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=M[J];return st===void 0&&(st=new uo,M[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=M[J];return st===void 0&&(st=new uo,M[J]=st),st.getGripSpace()},this.getHand=function(J){let st=M[J];return st===void 0&&(st=new uo,M[J]=st),st.getHandSpace()};function z(J){const st=v.indexOf(J.inputSource);if(st===-1)return;const vt=M[st];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||r),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function Z(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",K);for(let J=0;J<M.length;J++){const st=v[J];st!==null&&(v[J]=null,M[J].disconnect(st))}L=null,k=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,lt=null,Rt=null;m.depth&&(Rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Ai:Si,lt=m.stencil?bi:ti);const Zt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new sn(u.textureWidth,u.textureHeight,{format:Ke,type:yn,depthTexture:new zl(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(J){for(let st=0;st<J.removed.length;st++){const vt=J.removed[st],lt=v.indexOf(vt);lt>=0&&(v[lt]=null,M[lt].disconnect(vt))}for(let st=0;st<J.added.length;st++){const vt=J.added[st];let lt=v.indexOf(vt);if(lt===-1){for(let Zt=0;Zt<M.length;Zt++)if(Zt>=v.length){v.push(vt),lt=Zt;break}else if(v[Zt]===null){v[Zt]=vt,lt=Zt;break}if(lt===-1)break}const Rt=M[lt];Rt&&Rt.connect(vt)}}const W=new I,et=new I;function Y(J,st,vt){W.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(vt.matrixWorld);const lt=W.distanceTo(et),Rt=st.projectionMatrix.elements,Zt=vt.projectionMatrix.elements,It=Rt[14]/(Rt[10]-1),de=Rt[14]/(Rt[10]+1),ae=(Rt[9]+1)/Rt[5],Yt=(Rt[9]-1)/Rt[5],U=(Rt[8]-1)/Rt[0],Ue=(Zt[8]+1)/Zt[0],qt=It*U,Ht=It*Ue,D=lt/(-U+Ue),ct=D*-U;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ct),J.translateZ(D),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const at=It+D,C=de+D,y=qt-ct,V=Ht+(lt-ct),Q=ae*de/C*at,tt=Yt*de/C*at;J.projectionMatrix.makePerspective(y,V,Q,tt,at,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ht(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let st=J.near,vt=J.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),S.near=P.near=A.near=st,S.far=P.far=A.far=vt,(L!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,k=S.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,S.layers.mask=A.layers.mask|P.layers.mask;const lt=J.parent,Rt=S.cameras;ht(S,lt);for(let Zt=0;Zt<Rt.length;Zt++)ht(Rt[Zt],lt);Rt.length===2?Y(S,A,P):S.projectionMatrix.copy(A.projectionMatrix),xt(J,S,lt)};function xt(J,st,vt){vt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let bt=null;function it(J,st){if(h=st.getViewerPose(c||r),g=st,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let lt=!1;vt.length!==S.cameras.length&&(S.cameras.length=0,lt=!0);for(let It=0;It<vt.length;It++){const de=vt[It];let ae=null;if(f!==null)ae=f.getViewport(de);else{const U=d.getViewSubImage(u,de);ae=U.viewport,It===0&&(t.setRenderTargetTextures(x,U.colorTexture,u.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(x))}let Yt=w[It];Yt===void 0&&(Yt=new Ge,Yt.layers.enable(It),Yt.viewport=new re,w[It]=Yt),Yt.matrix.fromArray(de.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(de.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ae.x,ae.y,ae.width,ae.height),It===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),lt===!0&&S.cameras.push(Yt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const It=d.getDepthInformation(vt[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let vt=0;vt<M.length;vt++){const lt=v[vt],Rt=M[vt];lt!==null&&Rt!==void 0&&Rt.update(lt,st,c||r)}bt&&bt(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Ft=new Xl;Ft.setAnimationLoop(it),this.setAnimationLoop=function(J){bt=J},this.dispose=function(){}}}const Vn=new ln,wm=new ce;function ym(o,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dl(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Vn.copy(v),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),m.envMapRotation.value.setFromMatrix4(wm.makeRotationFromEuler(Vn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Em(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=i[x.id];v===void 0&&(g(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(x,E);const T=t.render.frame;s[x.id]!==T&&(u(x),s[x.id]=T)}function h(x){const M=d();x.__bindingPointIndex=M;const v=o.createBuffer(),E=x.__size,T=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,v),o.bufferData(o.UNIFORM_BUFFER,E,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=i[x.id],v=x.uniforms,E=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){const P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,S=P.length;w<S;w++){const L=P[w];if(f(L,T,w,E)===!0){const k=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let K=0;K<z.length;K++){const W=z[K],et=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,k+Z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,Z),Z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,M,v,E){const T=x.value,A=M+"_"+v;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const P=E[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(x){const M=x.uniforms;let v=0;const E=16;for(let A=0,P=M.length;A<P;A++){const w=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,L=w.length;S<L;S++){const k=w[S],z=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,K=z.length;Z<K;Z++){const W=z[Z],et=_(W),Y=v%E,ht=Y%et.boundary,xt=Y+ht;v+=ht,xt!==0&&E-xt<et.storage&&(v+=E-xt),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=et.storage}}}const T=v%E;return T>0&&(v+=E-T),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Tm{constructor(t={}){const{canvas:e=Hc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Ln,this.toneMappingExposure=1;const v=this;let E=!1,T=0,A=0,P=null,w=-1,S=null;const L=new re,k=new re;let z=null;const Z=new Ct(0);let K=0,W=e.width,et=e.height,Y=1,ht=null,xt=null;const bt=new re(0,0,W,et),it=new re(0,0,W,et);let Ft=!1;const J=new Lr;let st=!1,vt=!1;this.transmissionResolutionScale=1;const lt=new ce,Rt=new ce,Zt=new I,It=new re,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Yt(){return P===null?Y:1}let U=n;function Ue(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wr}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){const O="webgl2";if(U=Ue(O,b),U===null)throw Ue(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let qt,Ht,D,ct,at,C,y,V,Q,tt,j,Tt,mt,St,$t,rt,wt,Dt,Ut,yt,Kt,Gt,le,F;function ft(){qt=new Nf(U),qt.init(),Gt=new _m(U,qt),Ht=new Cf(U,qt,t,Gt),D=new mm(U,qt),Ht.reverseDepthBuffer&&u&&D.buffers.depth.setReversed(!0),ct=new zf(U),at=new nm,C=new gm(U,qt,D,at,Ht,Gt,ct),y=new Pf(v),V=new Uf(v),Q=new Gh(U),le=new bf(U,Q),tt=new Ff(U,Q,ct,le),j=new kf(U,tt,Q,ct),Ut=new Bf(U,Ht,C),rt=new Rf(at),Tt=new em(v,y,V,qt,Ht,le,rt),mt=new ym(v,at),St=new sm,$t=new hm(qt),Dt=new Tf(v,y,V,D,j,f,l),wt=new fm(v,j,Ht),F=new Em(U,ct,Ht,D),yt=new Af(U,qt,ct),Kt=new Of(U,qt,ct),ct.programs=Tt.programs,v.capabilities=Ht,v.extensions=qt,v.properties=at,v.renderLists=St,v.shadowMap=wt,v.state=D,v.info=ct}ft();const $=new Sm(v,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=qt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=qt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(W,et,!1))},this.getSize=function(b){return b.set(W,et)},this.setSize=function(b,O,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,et=O,e.width=Math.floor(b*Y),e.height=Math.floor(O*Y),G===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(W*Y,et*Y).floor()},this.setDrawingBufferSize=function(b,O,G){W=b,et=O,Y=G,e.width=Math.floor(b*G),e.height=Math.floor(O*G),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,O,G,X){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,O,G,X),D.viewport(L.copy(bt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,O,G,X){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,O,G,X),D.scissor(k.copy(it).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(b){D.setScissorTest(Ft=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){xt=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,G=!0){let X=0;if(b){let B=!1;if(P!==null){const ot=P.texture.format;B=ot===Rr||ot===Cr||ot===Ar}if(B){const ot=P.texture.type,pt=ot===yn||ot===ti||ot===qi||ot===bi||ot===Tr||ot===br,Mt=Dt.getClearColor(),Et=Dt.getClearAlpha(),Nt=Mt.r,Ot=Mt.g,Pt=Mt.b;pt?(g[0]=Nt,g[1]=Ot,g[2]=Pt,g[3]=Et,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Nt,_[1]=Ot,_[2]=Pt,_[3]=Et,U.clearBufferiv(U.COLOR,0,_))}else X|=U.COLOR_BUFFER_BIT}O&&(X|=U.DEPTH_BUFFER_BIT),G&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt.dispose(),St.dispose(),$t.dispose(),at.dispose(),y.dispose(),V.dispose(),j.dispose(),le.dispose(),F.dispose(),Tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Hr),$.removeEventListener("sessionend",Gr),Un.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=ct.autoReset,O=wt.enabled,G=wt.autoUpdate,X=wt.needsUpdate,B=wt.type;ft(),ct.autoReset=b,wt.enabled=O,wt.autoUpdate=G,wt.needsUpdate=X,wt.type=B}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function kt(b){const O=b.target;O.removeEventListener("dispose",kt),fe(O)}function fe(b){Ae(b),at.remove(b)}function Ae(b){const O=at.get(b).programs;O!==void 0&&(O.forEach(function(G){Tt.releaseProgram(G)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,G,X,B,ot){O===null&&(O=de);const pt=B.isMesh&&B.matrixWorld.determinant()<0,Mt=tc(b,O,G,X,B);D.setMaterial(X,pt);let Et=G.index,Nt=1;if(X.wireframe===!0){if(Et=tt.getWireframeAttribute(G),Et===void 0)return;Nt=2}const Ot=G.drawRange,Pt=G.attributes.position;let Jt=Ot.start*Nt,te=(Ot.start+Ot.count)*Nt;ot!==null&&(Jt=Math.max(Jt,ot.start*Nt),te=Math.min(te,(ot.start+ot.count)*Nt)),Et!==null?(Jt=Math.max(Jt,0),te=Math.min(te,Et.count)):Pt!=null&&(Jt=Math.max(Jt,0),te=Math.min(te,Pt.count));const ge=te-Jt;if(ge<0||ge===1/0)return;le.setup(B,X,Mt,G,Et);let pe,Qt=yt;if(Et!==null&&(pe=Q.get(Et),Qt=Kt,Qt.setIndex(pe)),B.isMesh)X.wireframe===!0?(D.setLineWidth(X.wireframeLinewidth*Yt()),Qt.setMode(U.LINES)):Qt.setMode(U.TRIANGLES);else if(B.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),D.setLineWidth(Lt*Yt()),B.isLineSegments?Qt.setMode(U.LINES):B.isLineLoop?Qt.setMode(U.LINE_LOOP):Qt.setMode(U.LINE_STRIP)}else B.isPoints?Qt.setMode(U.POINTS):B.isSprite&&Qt.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Hn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Lt=B._multiDrawStarts,ye=B._multiDrawCounts,ee=B._multiDrawCount,je=Et?Q.get(Et).bytesPerElement:1,ei=at.get(X).currentProgram.getUniforms();for(let ke=0;ke<ee;ke++)ei.setValue(U,"_gl_DrawID",ke),Qt.render(Lt[ke]/je,ye[ke])}else if(B.isInstancedMesh)Qt.renderInstances(Jt,ge,B.count);else if(G.isInstancedBufferGeometry){const Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ye=Math.min(G.instanceCount,Lt);Qt.renderInstances(Jt,ge,ye)}else Qt.render(Jt,ge)};function ie(b,O,G){b.transparent===!0&&b.side===Ee&&b.forceSinglePass===!1?(b.side=Le,b.needsUpdate=!0,Qi(b,O,G),b.side=In,b.needsUpdate=!0,Qi(b,O,G),b.side=Ee):Qi(b,O,G)}this.compile=function(b,O,G=null){G===null&&(G=b),p=$t.get(G),p.init(O),M.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==G&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ot=B.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){const Mt=ot[pt];ie(Mt,G,B),X.add(Mt)}else ie(ot,G,B),X.add(ot)}),p=M.pop(),X},this.compileAsync=function(b,O,G=null){const X=this.compile(b,O,G);return new Promise(B=>{function ot(){if(X.forEach(function(pt){at.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){B(b);return}setTimeout(ot,10)}qt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Je=null;function hn(b){Je&&Je(b)}function Hr(){Un.stop()}function Gr(){Un.start()}const Un=new Xl;Un.setAnimationLoop(hn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(b){Je=b,$.setAnimationLoop(b),b===null?Un.stop():Un.start()},$.addEventListener("sessionstart",Hr),$.addEventListener("sessionend",Gr),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,O,P),p=$t.get(b,M.length),p.init(O),M.push(p),Rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(Rt),vt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,vt),m=St.get(b,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&Vs(ot,O,-1/0,v.sortObjects)}Vs(b,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,xt),ae=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ae&&Dt.addToRenderList(m,b),this.info.render.frame++,st===!0&&rt.beginShadows();const G=p.state.shadowsArray;wt.render(G,b,O),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ot=O.cameras;if(B.length>0)for(let pt=0,Mt=ot.length;pt<Mt;pt++){const Et=ot[pt];Xr(X,B,b,Et)}ae&&Dt.render(b);for(let pt=0,Mt=ot.length;pt<Mt;pt++){const Et=ot[pt];Wr(m,b,Et,Et.viewport)}}else B.length>0&&Xr(X,B,b,O),ae&&Dt.render(b),Wr(m,b,O);P!==null&&A===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,O),le.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Vs(b,O,G,X){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){X&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);const pt=j.update(b),Mt=b.material;Mt.visible&&m.push(b,pt,Mt,G,It.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const pt=j.update(b),Mt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),It.copy(pt.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(Mt)){const Et=pt.groups;for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){const Pt=Et[Nt],Jt=Mt[Pt.materialIndex];Jt&&Jt.visible&&m.push(b,pt,Jt,G,It.z,Pt)}}else Mt.visible&&m.push(b,pt,Mt,G,It.z,null)}}const ot=b.children;for(let pt=0,Mt=ot.length;pt<Mt;pt++)Vs(ot[pt],O,G,X)}function Wr(b,O,G,X){const B=b.opaque,ot=b.transmissive,pt=b.transparent;p.setupLightsView(G),st===!0&&rt.setGlobalState(v.clippingPlanes,G),X&&D.viewport(L.copy(X)),B.length>0&&ji(B,O,G),ot.length>0&&ji(ot,O,G),pt.length>0&&ji(pt,O,G),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Xr(b,O,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new sn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Sn:yn,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],pt=X.viewport||L;ot.setSize(pt.z*v.transmissionResolutionScale,pt.w*v.transmissionResolutionScale);const Mt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(Z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),ae&&Dt.render(G);const Et=v.toneMapping;v.toneMapping=Ln;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&rt.setGlobalState(v.clippingPlanes,X),ji(b,G,X),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Pt=0,Jt=O.length;Pt<Jt;Pt++){const te=O[Pt],ge=te.object,pe=te.geometry,Qt=te.material,Lt=te.group;if(Qt.side===Ee&&ge.layers.test(X.layers)){const ye=Qt.side;Qt.side=Le,Qt.needsUpdate=!0,qr(ge,G,X,pe,Qt,Lt),Qt.side=ye,Qt.needsUpdate=!0,Ot=!0}}Ot===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}v.setRenderTarget(Mt),v.setClearColor(Z,K),Nt!==void 0&&(X.viewport=Nt),v.toneMapping=Et}function ji(b,O,G){const X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=b.length;B<ot;B++){const pt=b[B],Mt=pt.object,Et=pt.geometry,Nt=X===null?pt.material:X,Ot=pt.group;Mt.layers.test(G.layers)&&qr(Mt,O,G,Et,Nt,Ot)}}function qr(b,O,G,X,B,ot){b.onBeforeRender(v,O,G,X,B,ot),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,O,G,X,b,ot),B.transparent===!0&&B.side===Ee&&B.forceSinglePass===!1?(B.side=Le,B.needsUpdate=!0,v.renderBufferDirect(G,O,X,B,b,ot),B.side=In,B.needsUpdate=!0,v.renderBufferDirect(G,O,X,B,b,ot),B.side=Ee):v.renderBufferDirect(G,O,X,B,b,ot),b.onAfterRender(v,O,G,X,B,ot)}function Qi(b,O,G){O.isScene!==!0&&(O=de);const X=at.get(b),B=p.state.lights,ot=p.state.shadowsArray,pt=B.state.version,Mt=Tt.getParameters(b,B.state,ot,O,G),Et=Tt.getProgramCacheKey(Mt);let Nt=X.programs;X.environment=b.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(b.isMeshStandardMaterial?V:y).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",kt),Nt=new Map,X.programs=Nt);let Ot=Nt.get(Et);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===pt)return Zr(b,Mt),Ot}else Mt.uniforms=Tt.getUniforms(b),b.onBeforeCompile(Mt,v),Ot=Tt.acquireProgram(Mt,Et),Nt.set(Et,Ot),X.uniforms=Mt.uniforms;const Pt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),Zr(b,Mt),X.needsLights=nc(b),X.lightsStateVersion=pt,X.needsLights&&(Pt.ambientLightColor.value=B.state.ambient,Pt.lightProbe.value=B.state.probe,Pt.directionalLights.value=B.state.directional,Pt.directionalLightShadows.value=B.state.directionalShadow,Pt.spotLights.value=B.state.spot,Pt.spotLightShadows.value=B.state.spotShadow,Pt.rectAreaLights.value=B.state.rectArea,Pt.ltc_1.value=B.state.rectAreaLTC1,Pt.ltc_2.value=B.state.rectAreaLTC2,Pt.pointLights.value=B.state.point,Pt.pointLightShadows.value=B.state.pointShadow,Pt.hemisphereLights.value=B.state.hemi,Pt.directionalShadowMap.value=B.state.directionalShadowMap,Pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pt.spotShadowMap.value=B.state.spotShadowMap,Pt.spotLightMatrix.value=B.state.spotLightMatrix,Pt.spotLightMap.value=B.state.spotLightMap,Pt.pointShadowMap.value=B.state.pointShadowMap,Pt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Yr(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Is.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Zr(b,O){const G=at.get(b);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function tc(b,O,G,X,B){O.isScene!==!0&&(O=de),C.resetTextureUnits();const ot=O.fog,pt=X.isMeshStandardMaterial?O.environment:null,Mt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ci,Et=(X.isMeshStandardMaterial?V:y).get(X.envMap||pt),Nt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!G.morphAttributes.position,Jt=!!G.morphAttributes.normal,te=!!G.morphAttributes.color;let ge=Ln;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=v.toneMapping);const pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qt=pe!==void 0?pe.length:0,Lt=at.get(X),ye=p.state.lights;if(st===!0&&(vt===!0||b!==S)){const Ne=b===S&&X.id===w;rt.setState(X,b,Ne)}let ee=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ye.state.version||Lt.outputColorSpace!==Mt||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==Et||X.fog===!0&&Lt.fog!==ot||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Nt||Lt.vertexTangents!==Ot||Lt.morphTargets!==Pt||Lt.morphNormals!==Jt||Lt.morphColors!==te||Lt.toneMapping!==ge||Lt.morphTargetsCount!==Qt)&&(ee=!0):(ee=!0,Lt.__version=X.version);let je=Lt.currentProgram;ee===!0&&(je=Qi(X,O,B));let ei=!1,ke=!1,Fi=!1;const he=je.getUniforms(),qe=Lt.uniforms;if(D.useProgram(je.program)&&(ei=!0,ke=!0,Fi=!0),X.id!==w&&(w=X.id,ke=!0),ei||S!==b){D.buffers.depth.getReversed()?(lt.copy(b.projectionMatrix),Wc(lt),Xc(lt),he.setValue(U,"projectionMatrix",lt)):he.setValue(U,"projectionMatrix",b.projectionMatrix),he.setValue(U,"viewMatrix",b.matrixWorldInverse);const Oe=he.map.cameraPosition;Oe!==void 0&&Oe.setValue(U,Zt.setFromMatrixPosition(b.matrixWorld)),Ht.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,ke=!0,Fi=!0)}if(B.isSkinnedMesh){he.setOptional(U,B,"bindMatrix"),he.setOptional(U,B,"bindMatrixInverse");const Ne=B.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),he.setValue(U,"boneTexture",Ne.boneTexture,C))}B.isBatchedMesh&&(he.setOptional(U,B,"batchingTexture"),he.setValue(U,"batchingTexture",B._matricesTexture,C),he.setOptional(U,B,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",B._indirectTexture,C),he.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",B._colorsTexture,C));const Ye=G.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&Ut.update(B,G,je),(ke||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,he.setValue(U,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(qe.envMap.value=Et,qe.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(qe.envMapIntensity.value=O.environmentIntensity),ke&&(he.setValue(U,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&ec(qe,Fi),ot&&X.fog===!0&&mt.refreshFogUniforms(qe,ot),mt.refreshMaterialUniforms(qe,X,Y,et,p.state.transmissionRenderTarget[b.id]),Is.upload(U,Yr(Lt),qe,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Is.upload(U,Yr(Lt),qe,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(U,"center",B.center),he.setValue(U,"modelViewMatrix",B.modelViewMatrix),he.setValue(U,"normalMatrix",B.normalMatrix),he.setValue(U,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ne=X.uniformsGroups;for(let Oe=0,Hs=Ne.length;Oe<Hs;Oe++){const Nn=Ne[Oe];F.update(Nn,je),F.bind(Nn,je)}}return je}function ec(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function nc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,O,G){at.get(b.texture).__webglTexture=O,at.get(b.depthTexture).__webglTexture=G;const X=at.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const G=at.get(b);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const ic=U.createFramebuffer();this.setRenderTarget=function(b,O=0,G=0){P=b,T=O,A=G;let X=!0,B=null,ot=!1,pt=!1;if(b){const Et=at.get(b);if(Et.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Et.__hasExternalTextures)C.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Pt=b.depthTexture;if(Et.__boundDepthTexture!==Pt){if(Pt!==null&&at.has(Pt)&&(b.width!==Pt.image.width||b.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Nt=b.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);const Ot=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?B=Ot[O][G]:B=Ot[O],ot=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?B=at.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[G]:B=Ot,L.copy(b.viewport),k.copy(b.scissor),z=b.scissorTest}else L.copy(bt).multiplyScalar(Y).floor(),k.copy(it).multiplyScalar(Y).floor(),z=Ft;if(G!==0&&(B=ic),D.bindFramebuffer(U.FRAMEBUFFER,B)&&X&&D.drawBuffers(b,B),D.viewport(L),D.scissor(k),D.setScissorTest(z),ot){const Et=at.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,G)}else if(pt){const Et=at.get(b.texture),Nt=O;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,G,Nt)}else if(b!==null&&G!==0){const Et=at.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(b,O,G,X,B,ot,pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){D.bindFramebuffer(U.FRAMEBUFFER,Mt);try{const Et=b.texture,Nt=Et.format,Ot=Et.type;if(!Ht.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-X&&G>=0&&G<=b.height-B&&U.readPixels(O,G,X,B,Gt.convert(Nt),Gt.convert(Ot),ot)}finally{const Et=P!==null?at.get(P).__webglFramebuffer:null;D.bindFramebuffer(U.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,O,G,X,B,ot,pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const Et=b.texture,Nt=Et.format,Ot=Et.type;if(!Ht.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-X&&G>=0&&G<=b.height-B){D.bindFramebuffer(U.FRAMEBUFFER,Mt);const Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(O,G,X,B,Gt.convert(Nt),Gt.convert(Ot),0);const Jt=P!==null?at.get(P).__webglFramebuffer:null;D.bindFramebuffer(U.FRAMEBUFFER,Jt);const te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Gc(U,te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.deleteBuffer(Pt),U.deleteSync(te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,G=0){b.isTexture!==!0&&(Hn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-G),B=Math.floor(b.image.width*X),ot=Math.floor(b.image.height*X),pt=O!==null?O.x:0,Mt=O!==null?O.y:0;C.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,pt,Mt,B,ot),D.unbindTexture()};const sc=U.createFramebuffer(),oc=U.createFramebuffer();this.copyTextureToTexture=function(b,O,G=null,X=null,B=0,ot=null){b.isTexture!==!0&&(Hn("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],O=arguments[2],ot=arguments[3]||0,G=null),ot===null&&(B!==0?(Hn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=B,B=0):ot=0);let pt,Mt,Et,Nt,Ot,Pt,Jt,te,ge;const pe=b.isCompressedTexture?b.mipmaps[ot]:b.image;if(G!==null)pt=G.max.x-G.min.x,Mt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,Ot=G.min.y,Pt=G.isBox3?G.min.z:0;else{const Ye=Math.pow(2,-B);pt=Math.floor(pe.width*Ye),Mt=Math.floor(pe.height*Ye),b.isDataArrayTexture?Et=pe.depth:b.isData3DTexture?Et=Math.floor(pe.depth*Ye):Et=1,Nt=0,Ot=0,Pt=0}X!==null?(Jt=X.x,te=X.y,ge=X.z):(Jt=0,te=0,ge=0);const Qt=Gt.convert(O.format),Lt=Gt.convert(O.type);let ye;O.isData3DTexture?(C.setTexture3D(O,0),ye=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),ye=U.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),ye=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const ee=U.getParameter(U.UNPACK_ROW_LENGTH),je=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ei=U.getParameter(U.UNPACK_SKIP_PIXELS),ke=U.getParameter(U.UNPACK_SKIP_ROWS),Fi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pt);const he=b.isDataArrayTexture||b.isData3DTexture,qe=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const Ye=at.get(b),Ne=at.get(O),Oe=at.get(Ye.__renderTarget),Hs=at.get(Ne.__renderTarget);D.bindFramebuffer(U.READ_FRAMEBUFFER,Oe.__webglFramebuffer),D.bindFramebuffer(U.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let Nn=0;Nn<Et;Nn++)he&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.get(b).__webglTexture,B,Pt+Nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.get(O).__webglTexture,ot,ge+Nn)),U.blitFramebuffer(Nt,Ot,pt,Mt,Jt,te,pt,Mt,U.DEPTH_BUFFER_BIT,U.NEAREST);D.bindFramebuffer(U.READ_FRAMEBUFFER,null),D.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||at.has(b)){const Ye=at.get(b),Ne=at.get(O);D.bindFramebuffer(U.READ_FRAMEBUFFER,sc),D.bindFramebuffer(U.DRAW_FRAMEBUFFER,oc);for(let Oe=0;Oe<Et;Oe++)he?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,B,Pt+Oe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,B),qe?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,ot,ge+Oe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ot),B!==0?U.blitFramebuffer(Nt,Ot,pt,Mt,Jt,te,pt,Mt,U.COLOR_BUFFER_BIT,U.NEAREST):qe?U.copyTexSubImage3D(ye,ot,Jt,te,ge+Oe,Nt,Ot,pt,Mt):U.copyTexSubImage2D(ye,ot,Jt,te,Nt,Ot,pt,Mt);D.bindFramebuffer(U.READ_FRAMEBUFFER,null),D.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qe?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ye,ot,Jt,te,ge,pt,Mt,Et,Qt,Lt,pe.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ye,ot,Jt,te,ge,pt,Mt,Et,Qt,pe.data):U.texSubImage3D(ye,ot,Jt,te,ge,pt,Mt,Et,Qt,Lt,pe):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,Jt,te,pt,Mt,Qt,Lt,pe.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,Jt,te,pe.width,pe.height,Qt,pe.data):U.texSubImage2D(U.TEXTURE_2D,ot,Jt,te,pt,Mt,Qt,Lt,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ee),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ei),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fi),ot===0&&O.generateMipmaps&&U.generateMipmap(ye),D.unbindTexture()},this.copyTextureToTexture3D=function(b,O,G=null,X=null,B=0){return b.isTexture!==!0&&(Hn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,b=arguments[2],O=arguments[3],B=arguments[4]||0),Hn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,G,X,B)},this.initRenderTarget=function(b){at.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),D.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,D.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class bm extends Fl{constructor(){super();const t=new q;t.deleteAttribute("uv");const e=new H({side:Le}),n=new H,i=new zh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new R(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new R(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new R(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new R(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new R(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new R(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new R(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new R(t,gi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new R(t,gi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new R(t,gi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new R(t,gi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new R(t,gi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new R(t,gi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function gi(o){const t=new Bt;return t.color.setScalar(o),t}const $l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ni{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Am=new zr(-1,1,1,-1,0,1);class Cm extends be{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const Rm=new Cm;class kr{constructor(t){this._mesh=new R(Rm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Am)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Pm extends Ni{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Yi.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $a extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Lm extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Im{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pm($l),this.copyPass.material.blending=Mn,this.clock=new Vh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$a!==void 0&&(r instanceof $a?n=!0:r instanceof Lm&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Dm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Um extends Ni{constructor(){super();const t=Dm;this.uniforms=Yi.clone(t.uniforms),this.material=new Dh({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nm extends Ni{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ct}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Fm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pi extends Ni{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(s,r,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new sn(s,r,{type:Sn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new sn(s,r,{type:Sn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const a=Fm;this.highPassUniforms=Yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ut(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=$l;this.copyUniforms=Yi.clone(h.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ct,this.oldClearAlpha=1,this.basic=new Bt,this.fsQuad=new kr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ut(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pi.BlurDirectionX=new ut(1,0);Pi.BlurDirectionY=new ut(0,1);class Om{constructor(){N(this,"ctx",null);N(this,"hornOscA",null);N(this,"hornOscB",null);N(this,"hornGain",null);N(this,"isHornPlaying",!1);N(this,"sirenOsc",null);N(this,"sirenLfo",null);N(this,"sirenGain",null);N(this,"isSirenPlaying",!1)}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}startHorn(t){if(this.isHornPlaying)return;const e=this.ensureContext();if(!e)return;const n=e.createGain();n.gain.setValueAtTime(.001,e.currentTime),n.gain.exponentialRampToValueAtTime(.09,e.currentTime+.03),n.connect(e.destination);const i=e.createOscillator(),s=e.createOscillator();i.type="sawtooth",s.type="triangle",i.frequency.setValueAtTime(t[0],e.currentTime),s.frequency.setValueAtTime(t[1],e.currentTime),i.connect(n),s.connect(n),i.start(),s.start(),this.hornOscA=i,this.hornOscB=s,this.hornGain=n,this.isHornPlaying=!0}stopHorn(){if(!this.isHornPlaying||!this.ctx||!this.hornGain)return;const t=this.ctx.currentTime;this.hornGain.gain.cancelScheduledValues(t),this.hornGain.gain.setValueAtTime(Math.max(this.hornGain.gain.value,.001),t),this.hornGain.gain.exponentialRampToValueAtTime(1e-4,t+.05);const e=this.hornOscA,n=this.hornOscB;setTimeout(()=>{e==null||e.stop(),n==null||n.stop(),e==null||e.disconnect(),n==null||n.disconnect()},70),this.hornOscA=null,this.hornOscB=null,this.hornGain=null,this.isHornPlaying=!1}playDoorClick(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="square",n.frequency.setValueAtTime(170,e),n.frequency.exponentialRampToValueAtTime(75,e+.06),i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(.001,e+.07),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.075)}playTone(t,e,n,i="sine"){const s=this.ensureContext();if(!s)return;const r=s.currentTime+e,a=s.createOscillator(),l=s.createGain();a.type=i,a.frequency.setValueAtTime(t,r),l.gain.setValueAtTime(.001,r),l.gain.exponentialRampToValueAtTime(.08,r+.015),l.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(l),l.connect(s.destination),a.start(r),a.stop(r+n+.01)}playPickupChime(){this.playTone(523.25,0,.11,"triangle"),this.playTone(659.25,.09,.16,"triangle")}playCashRegister(){this.playTone(587.33,0,.1,"triangle"),this.playTone(783.99,.08,.1,"triangle"),this.playTone(1046.5,.16,.22,"triangle")}playHealSound(){this.playTone(440,0,.12,"sine"),this.playTone(554.37,.09,.18,"sine")}startPoliceSiren(){if(this.isSirenPlaying)return;const t=this.ensureContext();if(!t)return;const e=t.createGain();e.gain.setValueAtTime(.001,t.currentTime),e.connect(t.destination);const n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(620,t.currentTime);const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(1.15,t.currentTime);const s=t.createGain();s.gain.setValueAtTime(115,t.currentTime),i.connect(s),s.connect(n.frequency),n.connect(e),i.start(),n.start(),this.sirenOsc=n,this.sirenLfo=i,this.sirenGain=e,this.isSirenPlaying=!0}updatePoliceSirenProximity(t){if(!this.isSirenPlaying||!this.ctx||!this.sirenGain)return;const e=Math.max(0,Math.min(1,1-t/55)),n=.001+e*e*.015;this.sirenGain.gain.setTargetAtTime(n,this.ctx.currentTime,.08)}stopPoliceSiren(){if(!this.isSirenPlaying||!this.ctx||!this.sirenGain)return;const t=this.ctx.currentTime;this.sirenGain.gain.cancelScheduledValues(t),this.sirenGain.gain.setValueAtTime(Math.max(this.sirenGain.gain.value,.001),t),this.sirenGain.gain.exponentialRampToValueAtTime(1e-4,t+.08);const e=this.sirenOsc,n=this.sirenLfo;setTimeout(()=>{e==null||e.stop(),n==null||n.stop(),e==null||e.disconnect(),n==null||n.disconnect()},90),this.sirenOsc=null,this.sirenLfo=null,this.sirenGain=null,this.isSirenPlaying=!1}playCrimeAlert(){this.playTone(340,0,.08,"sine")}playBustedSound(){this.playTone(220,0,.15,"sawtooth"),this.playTone(164.81,.15,.15,"sawtooth"),this.playTone(110,.3,.35,"sawtooth")}playWeaponSwitch(){this.playTone(520,0,.045,"triangle")}playPistolShot(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(75,e+.09),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.11)}playAKShot(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="square",n.frequency.setValueAtTime(280,e),n.frequency.exponentialRampToValueAtTime(58,e+.07),i.gain.setValueAtTime(.08,e),i.gain.exponentialRampToValueAtTime(.001,e+.08),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.085)}playRpgLaunch(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=Math.floor(t.sampleRate*.32),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);for(let c=0;c<n;c++)s[c]=(Math.random()*2-1)*(1-c/n);const r=t.createBufferSource();r.buffer=i;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(480,e);const l=t.createGain();l.gain.setValueAtTime(.16,e),l.gain.exponentialRampToValueAtTime(.001,e+.32),r.connect(a),a.connect(l),l.connect(t.destination),r.start(e)}playGrenadeThrow(){this.playTone(260,0,.07,"sine")}playPunchHit(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(145,e),n.frequency.exponentialRampToValueAtTime(42,e+.09),i.gain.setValueAtTime(.14,e),i.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.11)}playCrashThud(t=1){const e=this.ensureContext();if(!e)return;const n=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(34,n+.16),s.gain.setValueAtTime(Math.min(.14,.05*t),n),s.gain.exponentialRampToValueAtTime(.001,n+.17),i.connect(s),s.connect(e.destination),i.start(n),i.stop(n+.18)}playExplosion(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(24,e+.55),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.6),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.62);const s=Math.floor(t.sampleRate*.55),r=t.createBuffer(1,s,t.sampleRate),a=r.getChannelData(0);for(let d=0;d<s;d++)a[d]=(Math.random()*2-1)*(1-d/s);const l=t.createBufferSource();l.buffer=r;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(900,e),c.frequency.exponentialRampToValueAtTime(120,e+.55);const h=t.createGain();h.gain.setValueAtTime(.18,e),h.gain.exponentialRampToValueAtTime(.001,e+.55),l.connect(c),c.connect(h),h.connect(t.destination),l.start(e)}playDogBark(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(360,e),n.frequency.exponentialRampToValueAtTime(190,e+.12),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.08,e+.02),i.gain.exponentialRampToValueAtTime(.001,e+.15);const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(750,e),s.Q.setValueAtTime(3.2,e),n.connect(s),s.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.16)}playJetFlyover(t=.14){const e=this.ensureContext();if(!e)return;const n=e.currentTime,i=4.2,s=Math.floor(e.sampleRate*i),r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);let l=0,c=0,h=0;for(let g=0;g<s;g++){const _=Math.random()*2-1;l=.99886*l+_*.0555179,c=.99332*c+_*.0750759,h=.969*h+_*.153852,a[g]=(l+c+h)*.18}const d=e.createBufferSource();d.buffer=r;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(340,n),u.frequency.linearRampToValueAtTime(580,n+i*.45),u.frequency.exponentialRampToValueAtTime(180,n+i);const f=e.createGain();f.gain.setValueAtTime(.001,n),f.gain.linearRampToValueAtTime(t,n+i*.4),f.gain.exponentialRampToValueAtTime(.001,n+i),d.connect(u),u.connect(f),f.connect(e.destination),d.start(n)}}const gr=[{name:"Indie Fawn / Tan",main:11817737,snout:1841431,belly:16707722},{name:"Mustard Desi",main:14251782,snout:2696484,belly:16710083},{name:"Piebald Black & White",main:1579035,snout:1579035,belly:16317180},{name:"Dusty Mumbai Cream",main:14078929,snout:4472892,belly:16448249}];function zm(o,t,e){const n=gr[o%gr.length],i=new At;i.position.set(t,0,e);const s=new H({color:n.main,roughness:.85}),r=new H({color:n.belly,roughness:.9}),a=new H({color:n.snout,roughness:.7}),l=new R(new q(.36,.42,.82),s);l.position.y=.48,l.castShadow=!0,i.add(l);const c=new R(new q(.34,.12,.72),r);c.position.set(0,.35,0),i.add(c);const h=new At;h.position.set(0,.72,.48);const d=new R(new q(.26,.24,.28),s);d.castShadow=!0,h.add(d);const u=new R(new q(.16,.14,.24),a);u.position.set(0,-.05,.22),h.add(u);const f=new R(new q(.08,.06,.06),a);f.position.set(0,-.01,.35),h.add(f);const g=new H({color:n.main,roughness:.9}),_=new R(new Xe(.06,.18,4),g);_.position.set(-.11,.18,-.02),_.rotation.z=-.15,h.add(_);const m=new R(new Xe(.06,.18,4),g);m.position.set(.11,.18,-.02),m.rotation.z=.15,h.add(m),i.add(h);const p=new H({color:n.main,roughness:.9}),x=[[-.14,.25,.28],[.14,.25,.28],[-.14,.25,-.28],[.14,.25,-.28]],M=[];for(const[A,P,w]of x){const S=new R(new q(.1,.5,.11),p);S.position.set(A,P,w),S.castShadow=!0,i.add(S),M.push(S)}const v=new At;v.position.set(0,.62,-.42);const E=new R(new q(.08,.22,.08),s);E.position.set(0,.1,-.05),E.rotation.x=-.45,v.add(E);const T=new R(new q(.07,.18,.07),r);return T.position.set(0,.22,-.12),T.rotation.x=-.85,v.add(T),i.add(v),{mesh:i,homeX:t,homeZ:e,currentX:t,currentZ:e,yaw:Math.random()*Math.PI*2,targetYaw:Math.random()*Math.PI*2,state:"idle",stateTimer:3+Math.random()*4,walkSpeed:1.8+Math.random()*.6,legPhase:0,tailPhase:Math.random()*Math.PI,legs:M,tail:v,head:h,lastBarkTime:0}}class Bm{constructor(){N(this,"dogs",[]);[{coat:0,x:38,z:-36,name:"Dongri Alley Stray"},{coat:1,x:-94,z:26,name:"Chowpatty Beach Stray"},{coat:2,x:-46,z:-58,name:"Colaba Heritage Stray"},{coat:3,x:34,z:42,name:"Bandra Market Stray"},{coat:0,x:10,z:10,name:"Marine Drive Stray"},{coat:1,x:-20,z:-30,name:"Dadar Sidewalk Stray"},{coat:2,x:50,z:-10,name:"Andheri Park Stray"},{coat:3,x:-60,z:40,name:"Vashi Riverside Stray"}].forEach((e,n)=>{this.dogs.push(zm(n%gr.length,e.x,e.z))})}addToScene(t){for(const e of this.dogs)t.add(e.mesh)}update(t,e,n,i,s){for(const r of this.dogs){r.stateTimer-=t,r.tailPhase+=t*6.5,r.tail.rotation.y=Math.sin(r.tailPhase)*.35,r.tail.rotation.z=Math.cos(r.tailPhase*.5)*.12;const a=n.x-r.currentX,l=n.z-r.currentZ,c=Math.hypot(a,l);let h=!1;for(const u of i)if(Math.abs(u.speed)>2.5&&Math.hypot(u.x-r.currentX,u.z-r.currentZ)<6.5){h=!0,r.state="fleeing",r.stateTimer=2.5,r.targetYaw=Math.atan2(r.currentX-u.x,r.currentZ-u.z);break}if(c<6&&e-r.lastBarkTime>28e3&&Math.random()<.08&&(r.lastBarkTime=e,s.playDogBark(),r.head.rotation.x=-.25),r.stateTimer<=0&&!h){const u=Math.random();if(u<.35){r.state="walking",r.stateTimer=4+Math.random()*5;const f=r.currentX-r.homeX,g=r.currentZ-r.homeZ;Math.hypot(f,g)>12?r.targetYaw=Math.atan2(-f,-g)+(Math.random()-.5)*.5:r.targetYaw=Math.random()*Math.PI*2}else u<.7?(r.state="sniffing",r.stateTimer=3+Math.random()*4):u<.88?(r.state="idle",r.stateTimer=3+Math.random()*4):(r.state="resting",r.stateTimer=6+Math.random()*7)}let d=r.targetYaw-r.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;if(r.yaw+=d*Math.min(1,t*5),r.state==="walking"||r.state==="fleeing"){const u=r.state==="fleeing"?r.walkSpeed*2.2:r.walkSpeed,f=u*t;r.currentX+=Math.sin(r.yaw)*f,r.currentZ+=Math.cos(r.yaw)*f,r.legPhase+=t*(u*4.8);const g=Math.sin(r.legPhase)*.45;r.legs[0].rotation.x=g,r.legs[1].rotation.x=-g,r.legs[2].rotation.x=-g,r.legs[3].rotation.x=g,r.head.position.y=.72+Math.abs(Math.sin(r.legPhase))*.05,r.head.rotation.x=-.05}else if(r.state==="sniffing"){r.head.rotation.x=.38,r.head.position.y=.58;for(const u of r.legs)u.rotation.x=0}else if(r.state==="resting"){r.mesh.position.y=-.16,r.head.rotation.x=.1;for(const u of r.legs)u.rotation.x=.45}else{r.mesh.position.y=0,r.head.rotation.x=c<5?-.15:0;for(const u of r.legs)u.rotation.x=0}r.state!=="resting"&&(r.mesh.position.y=0),r.mesh.position.x=r.currentX,r.mesh.position.z=r.currentZ,r.mesh.rotation.y=r.yaw}}}let To=null;function Jl(){if(To)return To;const o=128,t=document.createElement("canvas");t.width=o,t.height=o;const e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,o,o);for(let i=0;i<o;i+=2)for(let s=0;s<o;s+=2){const r=((s+i)%4===0?22:-18)+((s*13+i*7)%15-7),a=Math.max(0,Math.min(255,128+r));e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(s,i,2,2)}const n=new $e(t);return n.wrapS=Te,n.wrapT=Te,n.repeat.set(4,4),To=n,n}const Ja=new Map;function jl(o,t=!1){const e=o*2+(t?1:0),n=Ja.get(e);if(n)return n;const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d"),r="#"+new Ct(o).getHexString();s.fillStyle=r,s.fillRect(0,0,256,128),s.fillStyle="rgba(0,0,0,0.08)",s.fillRect(0,0,256,36),s.fillRect(120,56,16,20),s.fillStyle="#14171f",s.fillRect(0,0,256,34),s.fillRect(0,0,72,108),s.fillRect(184,0,72,108),s.fillStyle="#111827",s.fillRect(102,46,18,4),s.fillRect(136,46,18,4),s.fillStyle="#f8fafc",s.fillRect(104,53,14,7),s.fillRect(138,53,14,7),s.fillStyle="#1e1b18",s.fillRect(109,53,6,7),s.fillRect(141,53,6,7),t&&(s.fillStyle="rgba(17, 24, 39, 0.72)",s.fillRect(114,78,28,5),s.fillStyle="rgba(17, 24, 39, 0.32)",s.fillRect(96,80,64,42)),s.fillStyle="rgba(120, 50, 45, 0.65)",s.fillRect(119,85,18,4);const a=new $e(i);return a.colorSpace=Se,Ja.set(e,a),a}const me=(()=>{const o=new zt(.22,.175,.58,14);o.scale(1.12,1,.68);const t=new zt(.185,.175,.16,14);t.scale(1.08,1,.7);const e=new Bs(.105,.025,8,14);e.rotateX(Math.PI/2);const n=new zt(.062,.072,.13,12),i=new ue(.155,18,14);i.rotateY(-Math.PI/2),i.scale(.95,1.12,1);const s=new ue(.162,16,10,0,Math.PI*2,0,Math.PI*.56);s.scale(.97,1.14,1.02);const r=new Yn(.068,.2,6,10);r.translate(0,-.13,0);const a=new Yn(.052,.22,6,10);a.translate(0,-.35,0);const l=new ue(.052,10,8);l.scale(.85,1.15,.95),l.translate(0,-.5,0);const c=new Yn(.082,.46,6,10);c.translate(0,-.32,0);const h=new Yn(.065,.14,6,10);h.rotateX(Math.PI/2),h.scale(1.15,.8,1),h.translate(0,-.68,.05);const d=new Yn(.068,.145,4,10);return d.rotateX(Math.PI/2),d.scale(1.18,.35,1.02),d.translate(0,-.72,.05),{torso:o,pelvis:t,collar:e,neck:n,head:i,hairCap:s,armSleeve:r,armFore:a,hand:l,leg:c,shoeUpper:h,shoeSole:d}})(),km=["fists","pistol","ak47","rpg","grenade"],Kn={fists:{id:"fists",name:"Fists (Melee)",shortName:"Fists",keyNum:"1",fireRate:.36,automatic:!1,damage:34,range:2.4},pistol:{id:"pistol",name:"9mm Pistol",shortName:"Pistol",keyNum:"2",fireRate:.28,automatic:!1,damage:45,range:55},ak47:{id:"ak47",name:"AK-47 Rifle",shortName:"AK-47",keyNum:"3",fireRate:.1,automatic:!0,damage:34,range:70},rpg:{id:"rpg",name:"RPG-7 Launcher",shortName:"RPG",keyNum:"4",fireRate:1.1,automatic:!1,damage:160,range:95},grenade:{id:"grenade",name:"Frag Grenade",shortName:"Grenade",keyNum:"5",fireRate:.75,automatic:!1,damage:140,range:25}};function Vm(o){const t=new At,e=new H({color:1976635,metalness:.7,roughness:.35}),n=new H({color:9584654,roughness:.75}),i=new H({color:4153874,roughness:.65});if(o==="pistol"){const s=new R(new q(.07,.09,.32),e);s.position.set(0,.04,.12),t.add(s);const r=new R(new q(.06,.16,.09),e);r.position.set(0,-.05,0),r.rotation.x=.2,t.add(r)}else if(o==="ak47"){const s=new R(new q(.08,.11,.42),e);s.position.set(0,.02,.12),t.add(s);const r=new R(new zt(.022,.022,.48,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.035,.52),t.add(r);const a=new R(new q(.075,.08,.24),n);a.position.set(0,.015,.4),t.add(a);const l=new R(new q(.07,.12,.28),n);l.position.set(0,-.01,-.2),l.rotation.x=.12,t.add(l);const c=new R(new q(.055,.22,.09),e);c.position.set(0,-.12,.2),c.rotation.x=-.3,t.add(c)}else if(o==="rpg"){const s=new R(new zt(.065,.065,1.15,10),i);s.rotation.x=Math.PI/2,s.position.set(0,.06,.1),t.add(s);const r=new R(new zt(.075,.075,.35,10),n);r.rotation.x=Math.PI/2,r.position.set(0,.06,.18),t.add(r);const a=new R(new Xe(.09,.32,10),i);a.rotation.x=Math.PI/2,a.position.set(0,.06,.8),t.add(a)}else if(o==="grenade"){const s=new R(new ue(.085,10,10),i);s.position.set(0,.02,.04),t.add(s);const r=new R(new q(.04,.05,.04),e);r.position.set(0,.11,.04),t.add(r)}return t}class Hm{constructor(t,e){N(this,"mesh");N(this,"position");N(this,"yaw",0);N(this,"verticalVel",0);N(this,"isGrounded",!0);N(this,"radius",.48);N(this,"visible",!0);N(this,"equippedWeapon","fists");N(this,"leftArm");N(this,"rightArm");N(this,"leftLeg");N(this,"rightLeg");N(this,"torso");N(this,"handMount");N(this,"weaponMesh",null);N(this,"walkPhase",0);N(this,"fireAnimTimer",0);N(this,"fireAnimDuration",.28);this.position=new I(t,0,e),this.mesh=new At,this.mesh.position.copy(this.position);const n=Jl(),i=new H({color:13010524,roughness:.62}),s=new H({map:jl(13010524,!0),roughness:.58}),r=new H({color:223649,bumpMap:n,bumpScale:.015,roughness:.72}),a=new H({color:1976635,bumpMap:n,bumpScale:.015,roughness:.78}),l=new H({color:1976635,bumpMap:n,bumpScale:.018,roughness:.84}),c=new H({color:1120295,roughness:.85}),h=new H({color:14870768,roughness:.55}),d=new H({color:988970,roughness:.8}),u=new At;u.position.y=1.12;const f=new R(me.torso,r);f.castShadow=!0,f.receiveShadow=!0,u.add(f);const g=new R(me.pelvis,l);g.position.y=-.32,u.add(g);const _=new R(me.collar,a);_.position.y=.28,u.add(_),this.torso=u,this.mesh.add(this.torso);const m=new R(me.neck,i);m.position.y=1.44,this.mesh.add(m);const p=new R(me.head,s);p.position.y=1.63,p.castShadow=!0,this.mesh.add(p);const x=new R(me.hairCap,c);x.position.set(0,1.64,-.01),x.castShadow=!0,this.mesh.add(x);const M=E=>{const T=new At;T.position.set(E,1.38,0);const A=new R(me.armSleeve,r);A.castShadow=!0,T.add(A);const P=new R(me.armFore,i);P.castShadow=!0,T.add(P);const w=new R(me.hand,i);return T.add(w),T};this.leftArm=M(-.29),this.mesh.add(this.leftArm),this.rightArm=M(.29),this.mesh.add(this.rightArm),this.handMount=new At,this.handMount.position.set(0,-.49,.07),this.handMount.rotation.x=Math.PI/2,this.rightArm.add(this.handMount);const v=E=>{const T=new At;T.position.set(E,.78,0);const A=new R(me.leg,l);A.castShadow=!0,T.add(A);const P=new R(me.shoeUpper,h);P.castShadow=!0,T.add(P);const w=new R(me.shoeSole,d);return T.add(w),T};this.leftLeg=v(-.12),this.mesh.add(this.leftLeg),this.rightLeg=v(.12),this.mesh.add(this.rightLeg)}setVisible(t){this.visible=t,this.mesh.visible=t}setWeapon(t){this.equippedWeapon=t,this.weaponMesh&&(this.handMount.remove(this.weaponMesh),this.weaponMesh=null),t!=="fists"&&(this.weaponMesh=Vm(t),this.handMount.add(this.weaponMesh)),this.fireAnimTimer=0}triggerFireAnim(t){this.fireAnimDuration=t==="ak47"?.11:t==="pistol"?.18:t==="rpg"?.42:t==="grenade"?.45:.28,this.fireAnimTimer=this.fireAnimDuration}getMuzzleWorldPosition(){const t=new I;if(this.weaponMesh){this.mesh.updateMatrixWorld(!0),this.handMount.getWorldPosition(t);const e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.equippedWeapon==="rpg"?.9:this.equippedWeapon==="ak47"?.72:.38;return t.x+=e*i,t.z+=n*i,t}return t.set(this.position.x+Math.sin(this.yaw)*.55,this.position.y+1.35,this.position.z+Math.cos(this.yaw)*.55),t}updateAnimation(t,e){this.fireAnimTimer>0&&(this.fireAnimTimer=Math.max(0,this.fireAnimTimer-e));const n=Math.min(1,e*12);if(t>.2&&this.isGrounded){this.walkPhase+=e*(t*1.9);const r=Math.sin(this.walkPhase)*.65;this.leftLeg.rotation.x=r,this.rightLeg.rotation.x=-r,this.leftArm.rotation.x=-r*.85,this.rightArm.rotation.x=r*.85}else this.leftLeg.rotation.x*=1-n,this.rightLeg.rotation.x*=1-n,this.leftArm.rotation.x*=1-n,this.rightArm.rotation.x*=1-n;this.leftArm.rotation.z*=1-n,this.rightArm.rotation.z*=1-n,this.torso.rotation.x*=1-n,this.torso.rotation.y*=1-n;const i=this.fireAnimTimer>0?1-this.fireAnimTimer/this.fireAnimDuration:0,s=this.fireAnimTimer>0?Math.sin(i*Math.PI):0;this.equippedWeapon==="fists"?this.fireAnimTimer>0&&(this.rightArm.rotation.x=-s*1.65,this.leftArm.rotation.x=s*.45,this.torso.rotation.y=s*.28):this.equippedWeapon==="pistol"?(this.rightArm.rotation.x=-1.48-s*.36,this.rightArm.rotation.z=.08):this.equippedWeapon==="ak47"?(this.rightArm.rotation.x=-1.35-s*.16,this.rightArm.rotation.z=.12,this.leftArm.rotation.x=-1.32-s*.14,this.leftArm.rotation.z=-.38,this.torso.rotation.x=-s*.06):this.equippedWeapon==="rpg"?(this.rightArm.rotation.x=-1.56-s*.42,this.leftArm.rotation.x=-1.48-s*.3,this.leftArm.rotation.z=-.4,this.torso.rotation.x=-s*.22):this.equippedWeapon==="grenade"&&this.fireAnimTimer>0&&(this.rightArm.rotation.x=.9-i*3,this.leftArm.rotation.x=-.6*(1-i),this.torso.rotation.x=(i-.5)*.35),this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw}}const Gm={auto:{kind:"auto",label:"Kaali-Peeli Auto",maxSpeed:21,reverseSpeed:8,accel:18,brakeDecel:26,drag:4.5,turnSpeed:2.8,radius:1.55,halfLength:1.45,halfWidth:.85,hornFreqs:[490,615],exitOffsetX:-1.65,maxHp:75},taxi:{kind:"taxi",label:"Kaali-Peeli Taxi",maxSpeed:28,reverseSpeed:10,accel:19,brakeDecel:28,drag:3.8,turnSpeed:2.3,radius:2.1,halfLength:2.1,halfWidth:1,hornFreqs:[370,466],exitOffsetX:-1.85,maxHp:110},bus:{kind:"bus",label:"BEST City Bus",maxSpeed:19,reverseSpeed:7,accel:11,brakeDecel:20,drag:3,turnSpeed:1.5,radius:3.5,halfLength:4.2,halfWidth:1.35,hornFreqs:[185,233],exitOffsetX:-2.4,maxHp:200},hatchback:{kind:"hatchback",label:"Desi Hatchback",maxSpeed:30,reverseSpeed:11,accel:21,brakeDecel:30,drag:3.6,turnSpeed:2.45,radius:2,halfLength:1.95,halfWidth:.96,hornFreqs:[410,515],exitOffsetX:-1.8,maxHp:100},police:{kind:"police",label:"Mumbai Police Jeep",maxSpeed:33,reverseSpeed:12,accel:25,brakeDecel:32,drag:3.4,turnSpeed:2.7,radius:2.2,halfLength:2.15,halfWidth:1.05,hornFreqs:[480,580],exitOffsetX:-1.9,maxHp:140},scooter:{kind:"scooter",label:"Hero Splendor Scooter",maxSpeed:22,reverseSpeed:5,accel:20,brakeDecel:24,drag:5,turnSpeed:3.4,radius:.9,halfLength:.95,halfWidth:.42,hornFreqs:[600,740],exitOffsetX:-1,maxHp:40},sumo:{kind:"sumo",label:"Tata Sumo",maxSpeed:26,reverseSpeed:9,accel:16,brakeDecel:24,drag:3.5,turnSpeed:2,radius:2.4,halfLength:2.4,halfWidth:1.15,hornFreqs:[300,380],exitOffsetX:-2,maxHp:160},ambassador:{kind:"ambassador",label:"Hindustan Ambassador",maxSpeed:24,reverseSpeed:9,accel:15,brakeDecel:22,drag:4,turnSpeed:2.1,radius:2,halfLength:2,halfWidth:1,hornFreqs:[340,430],exitOffsetX:-1.85,maxHp:120},tempo:{kind:"tempo",label:"Vikram Tempo",maxSpeed:18,reverseSpeed:7,accel:13,brakeDecel:20,drag:4.2,turnSpeed:2.2,radius:1.8,halfLength:1.9,halfWidth:1,hornFreqs:[420,530],exitOffsetX:-1.7,maxHp:90}};function De(o,t){const e=new zt(o,o,t,16);e.rotateZ(Math.PI/2);const n=new H({color:1579035,roughness:.85}),i=new R(e,n);i.castShadow=!0;const s=new R(new zt(o*.52,o*.52,t+.02,10),new H({color:13948120,metalness:.6,roughness:.35}));return s.rotation.z=Math.PI/2,i.add(s),i}function Dn(o,t,e){const n=new At,i=new Bt({color:16776679,transparent:!0,opacity:.16,depthWrite:!1,blending:Qn}),s=t>0?[-t,t]:[0];for(const l of s){const c=new R(new Xe(2.2,16,10,1,!0),i);c.rotation.x=-Math.PI/2,c.position.set(l,e,o+8),n.add(c)}const r=new Bt({color:16707722,transparent:!0,opacity:.28,depthWrite:!1,blending:Qn}),a=new R(new oe(Math.max(3.2,t*2.8),14),r);return a.rotation.x=-Math.PI/2,a.position.set(0,.05,o+7.5),n.add(a),n.visible=!1,n}function Wm(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:1579035,roughness:.45}),r=new H({color:16436245,roughness:.5}),a=new H({color:8246268,transparent:!0,opacity:.55}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new R(new q(1.42,.55,2.55),s);h.position.set(0,.52,0),h.castShadow=!0,o.add(h);const d=new R(new q(1.42,.95,1.15),s);d.position.set(0,1.22,-.7),d.castShadow=!0,o.add(d);const u=new R(new q(1.46,.28,2.3),r);u.position.set(0,1.82,-.05),u.castShadow=!0,o.add(u);const f=new R(new q(1.45,.14,2.56),r);f.position.set(0,.72,0),o.add(f);const g=new R(new q(.92,.65,.55),s);g.position.set(0,.85,1.05),g.castShadow=!0,o.add(g);const _=new R(new q(1.12,.62,.08),a);_.position.set(0,1.42,.95),_.rotation.x=-.22,o.add(_);for(const v of[-.62,.62]){const E=new R(new q(.07,1.05,.08),s);E.position.set(v,1.32,.92),o.add(E)}const m=new R(new zt(.12,.12,.08,12),l);m.rotation.x=Math.PI/2,m.position.set(0,.85,1.34),o.add(m),n.push(m);for(const v of[-.52,.52]){const E=new R(new q(.18,.12,.06),c);E.position.set(v,.66,-1.29),o.add(E),i.push(E)}const p=Dn(1.34,0,.85);o.add(p);const x=new At;x.position.set(0,.28,1.08);const M=De(.28,.18);x.add(M),o.add(x),e.push(x),t.push(M);for(const v of[-.72,.72]){const E=De(.28,.18);E.position.set(v,.28,-.78),o.add(E),t.push(E)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:p}}function ja(o,t,e){const n=new At,i=[],s=[],r=[],a=[],l=new H({color:o,roughness:.35,metalness:.2}),c=new H({color:t,roughness:.35,metalness:.15}),h=new H({color:988970,roughness:.15,metalness:.6}),d=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),u=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),f=new H({color:13948120,metalness:.75,roughness:.25}),g=new R(new q(1.82,.68,3.85),l);g.position.set(0,.62,0),g.castShadow=!0,g.receiveShadow=!0,n.add(g);const _=new R(new q(1.62,.56,2.05),c);_.position.set(0,1.24,-.15),_.castShadow=!0,n.add(_);const m=new R(new q(1.66,.42,1.92),h);m.position.set(0,1.2,-.15),n.add(m);const p=new R(new q(1.88,.16,.14),f);p.position.set(0,.42,1.95),n.add(p);const x=new R(new q(1.88,.16,.14),f);x.position.set(0,.42,-1.95),n.add(x);for(const A of[-.64,.64]){const P=new R(new q(.26,.16,.08),d);P.position.set(A,.68,1.93),n.add(P),r.push(P);const w=new R(new q(.28,.14,.08),u);w.position.set(A,.68,-1.93),n.add(w),a.push(w)}const M=Dn(1.93,.64,.68);if(n.add(M),e){const A=new R(new q(.65,.18,.28),new H({color:16707722,emissive:16436245,emissiveIntensity:.45}));A.position.set(0,1.61,.15),n.add(A)}const v=1.18,E=-1.18,T=.9;for(const A of[-T,T]){const P=new At;P.position.set(A,.34,v);const w=De(.34,.22);P.add(w),n.add(P),s.push(P),i.push(w);const S=De(.34,.22);S.position.set(A,.34,E),n.add(S),i.push(S)}return{mesh:n,wheels:i,frontSteerPivots:s,headlightMeshes:r,taillightMeshes:a,headlightBeams:M}}function Xm(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:16317180,roughness:.35}),r=new H({color:1981066,roughness:.4}),a=new H({color:988970,roughness:.15,metalness:.6}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.85}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.6}),h=new H({color:3359061,roughness:.5}),d=new R(new q(1.95,.76,4.1),s);d.position.set(0,.68,0),d.castShadow=!0,d.receiveShadow=!0,o.add(d);const u=new R(new q(1.97,.22,4.12),r);u.position.set(0,.72,0),o.add(u);const f=new R(new q(1.78,.72,2.3),s);f.position.set(0,1.38,-.2),f.castShadow=!0,o.add(f);const g=new R(new q(1.82,.46,2.2),a);g.position.set(0,1.34,-.2),o.add(g);const _=new R(new q(2.02,.38,.2),h);_.position.set(0,.56,2.1),_.castShadow=!0,o.add(_);const m=new R(new q(2,.2,.14),h);m.position.set(0,.46,-2.1),o.add(m);for(const P of[-.68,.68]){const w=new R(new q(.28,.18,.08),l);w.position.set(P,.72,2.06),o.add(w),n.push(w);const S=new R(new q(.28,.16,.08),c);S.position.set(P,.72,-2.06),o.add(S),i.push(S)}const p=Dn(2.06,.68,.72);o.add(p);const x=new R(new q(1.15,.08,.24),new H({color:1579035,metalness:.8,roughness:.2}));x.position.set(0,1.78,-.05),o.add(x);const M=new R(new q(.48,.16,.22),new H({color:15680580,emissive:14427686,emissiveIntensity:1.2,roughness:.2}));M.position.set(-.28,1.88,-.05),o.add(M);const v=new R(new q(.48,.16,.22),new H({color:3900150,emissive:2450411,emissiveIntensity:1.2,roughness:.2}));v.position.set(.28,1.88,-.05),o.add(v);const E=1.24,T=-1.24,A=.98;for(const P of[-A,A]){const w=new At;w.position.set(P,.38,E);const S=De(.38,.25);w.add(S),o.add(w),e.push(w),t.push(S);const L=De(.38,.25);L.position.set(P,.38,T),o.add(L),t.push(L)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:p,policeLights:{red:M,blue:v}}}function qm(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:14427686,roughness:.4}),r=new H({color:16317180,roughness:.5}),a=new H({color:988970,roughness:.15,metalness:.5}),l=new H({color:16710083,emissive:0,roughness:.2}),c=new H({color:15680580,emissive:0,roughness:.2}),h=new R(new q(2.55,2.55,8.2),s);h.position.set(0,1.75,0),h.castShadow=!0,h.receiveShadow=!0,o.add(h);const d=new R(new q(2.58,.28,8.24),r);d.position.set(0,1.4,0),o.add(d);const u=new R(new q(2.59,.82,7.2),a);u.position.set(0,2.25,-.1),o.add(u);const f=new R(new q(2.25,1,.08),a);f.position.set(0,2.1,4.1),o.add(f);const g=new R(new q(1.5,.26,.08),new Bt({color:16436245}));g.position.set(0,2.82,4.11),o.add(g);for(const m of[-.88,.88]){const p=new R(new q(.32,.2,.08),l);p.position.set(m,.85,4.11),o.add(p),n.push(p);const x=new R(new q(.3,.22,.08),c);x.position.set(m,.9,-4.11),o.add(x),i.push(x)}const _=Dn(4.11,.88,.85);o.add(_);for(const m of[-1.25,1.25]){const p=new At;p.position.set(m,.52,2.55);const x=De(.52,.3);p.add(x),o.add(p),e.push(p),t.push(x);const M=De(.52,.3);M.position.set(m,.52,-2.55),o.add(M),t.push(M)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:_}}function Ym(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:14427686,roughness:.4,metalness:.3}),r=new H({color:1579035,roughness:.5}),a=new H({color:13948120,metalness:.9,roughness:.1}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new R(new q(.22,.28,1.5),s);h.position.set(0,.55,0),h.castShadow=!0,o.add(h);const d=new R(new q(.3,.22,.6),s);d.position.set(0,.78,.15),d.castShadow=!0,o.add(d);const u=new R(new q(.28,.1,.65),r);u.position.set(0,.9,-.12),o.add(u);const f=new R(new q(.24,.12,.38),s);f.position.set(0,.72,-.65),o.add(f);const g=new R(new zt(.04,.05,.6,6),a);g.rotation.z=Math.PI/2,g.position.set(.18,.4,-.3),o.add(g);const _=new R(new q(.6,.06,.06),a);_.position.set(0,1.05,.62),o.add(_);const m=new R(new q(.07,.42,.07),a);m.position.set(0,.62,.72),o.add(m);const p=new R(new zt(.1,.1,.07,10),l);p.rotation.x=Math.PI/2,p.position.set(0,.88,.8),o.add(p),n.push(p);const x=new R(new q(.14,.08,.06),c);x.position.set(0,.78,-.82),o.add(x),i.push(x);const M=Dn(.8,0,.88);o.add(M);const v=new At;v.position.set(0,.26,.72);const E=De(.26,.14);v.add(E),o.add(v),e.push(v),t.push(E);const T=De(.26,.14);T.position.set(0,.26,-.72),o.add(T),t.push(T);const A=new At,P=new H({color:1982639,roughness:.8}),w=new H({color:16498468,roughness:.7}),S=new R(new q(.3,.45,.28),P);S.position.set(0,1.22,-.1),A.add(S);const L=new R(new q(.22,.22,.22),w);L.position.set(0,1.56,-.08),A.add(L);for(const k of[-.22,.22]){const z=new R(new q(.08,.08,.38),P);z.position.set(k,1.12,.22),A.add(z)}for(const k of[-.14,.14]){const z=new R(new q(.1,.38,.1),P);z.position.set(k,.98,-.08),A.add(z)}return o.add(A),{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:M,...(o.userData.npcRiderGroup=A,{})}}function Zm(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:7893356,roughness:.4,metalness:.15}),r=new H({color:988970,roughness:.15,metalness:.6}),a=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),l=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),c=new H({color:4472892,roughness:.6}),h=new R(new q(2,.85,4.4),s);h.position.set(0,.72,0),h.castShadow=!0,h.receiveShadow=!0,o.add(h);const d=new R(new q(1.88,1.05,3.8),s);d.position.set(0,1.6,-.05),d.castShadow=!0,o.add(d);const u=new R(new q(1.92,.68,3.65),r);u.position.set(0,1.6,-.05),o.add(u);const f=new R(new q(1.95,.4,.12),c);f.position.set(0,.72,2.22),o.add(f);const g=new R(new q(2.06,.22,.18),c);g.position.set(0,.42,2.22),o.add(g);const _=new R(new q(2.06,.18,.14),c);_.position.set(0,.42,-2.22),o.add(_);const m=new R(new zt(.38,.38,.22,12),c);m.rotation.x=Math.PI/2,m.position.set(0,1.1,-2.3),o.add(m);for(const x of[-.68,.68]){const M=new R(new q(.3,.2,.08),a);M.position.set(x,.8,2.22),o.add(M),n.push(M);const v=new R(new q(.3,.18,.08),l);v.position.set(x,.8,-2.22),o.add(v),i.push(v)}const p=Dn(2.22,.68,.8);o.add(p);for(const x of[-.98,.98]){const M=new At;M.position.set(x,.4,1.3);const v=De(.4,.26);M.add(v),o.add(M),e.push(M),t.push(v);const E=De(.4,.26);E.position.set(x,.4,-1.3),o.add(E),t.push(E)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:p}}function Km(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:16710083,roughness:.35,metalness:.2}),r=new H({color:988970,roughness:.15,metalness:.6}),a=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),l=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),c=new H({color:13948120,metalness:.9,roughness:.1}),h=new R(new q(1.78,.72,3.65),s);h.position.set(0,.6,0),h.castShadow=!0,h.receiveShadow=!0,o.add(h);const d=new R(new q(1.52,.68,1.9),s);d.position.set(0,1.26,-.1),d.castShadow=!0,o.add(d);const u=new R(new q(1.56,.5,1.78),r);u.position.set(0,1.22,-.1),o.add(u);const f=new R(new q(1.6,.32,.1),c);f.position.set(0,.65,1.84),o.add(f);for(const _ of[-.5,.5]){const m=new R(new zt(.14,.14,.09,12),a);m.rotation.x=Math.PI/2,m.position.set(_,.68,1.85),o.add(m),n.push(m)}for(const _ of[-.52,.52]){const m=new R(new q(.22,.14,.08),l);m.position.set(_,.68,-1.85),o.add(m),i.push(m)}const g=Dn(1.85,.5,.68);o.add(g);for(const _ of[-.88,.88]){const m=new At;m.position.set(_,.35,1.1);const p=De(.35,.22);m.add(p),o.add(m),e.push(m),t.push(p);const x=De(.35,.22);x.position.set(_,.35,-1.1),o.add(x),t.push(x)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:g}}function $m(){const o=new At,t=[],e=[],n=[],i=[],s=new H({color:1467700,roughness:.5}),r=new H({color:16436245,roughness:.5}),a=new H({color:988970,roughness:.15,metalness:.5}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new R(new q(1.6,1,1.4),s);h.position.set(0,.85,.85),h.castShadow=!0,h.receiveShadow=!0,o.add(h);const d=new R(new q(1.62,.18,1.42),r);d.position.set(0,.72,.85),o.add(d);const u=new R(new q(1.4,.55,.08),a);u.position.set(0,1.1,1.56),o.add(u);const f=new R(new q(1.72,.22,2.2),s);f.position.set(0,.62,-.9),f.castShadow=!0,f.receiveShadow=!0,o.add(f);for(const[x,M,v,E]of[[0,-2,1.72,.1],[-.86,-.9,.1,2.2],[.86,-.9,.1,2.2]]){const T=new R(new q(v,.5,E),s);T.position.set(x,.9,M),o.add(T)}for(const x of[-.42,.42]){const M=new R(new q(.22,.14,.08),l);M.position.set(x,.86,1.56),o.add(M),n.push(M)}const g=new R(new q(.3,.14,.08),c);g.position.set(0,.72,-2),o.add(g),i.push(g);const _=Dn(1.56,.42,.86);o.add(_);const m=new At;m.position.set(0,.3,1.3);const p=De(.3,.2);m.add(p),o.add(m),e.push(m),t.push(p);for(const x of[-.78,.78]){const M=De(.3,.2);M.position.set(x,.3,-.85),o.add(M),t.push(M)}return{mesh:o,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:_}}function Jm(o,t,e){for(const n of o){const i=n===t,s=e&&!n.wrecked;if(n.headlightBeams&&(n.headlightBeams.visible=s,i&&s?n.headlightBeams.scale.set(1.15,1,1.25):n.headlightBeams.scale.set(1,1,1)),n.headlightMeshes)for(const r of n.headlightMeshes){const a=r.material;a&&(a.emissive.setHex(s?16710083:0),a.emissiveIntensity=s?1.8:0)}if(n.taillightMeshes)for(const r of n.taillightMeshes){const a=r.material;a&&(a.emissive.setHex(s?15680580:0),a.emissiveIntensity=s?1.2:0)}}}function Vr(o,t,e,n,i,s=!1){const r=Gm[t];let a,l,c;if(t==="auto")c=Wm();else if(t==="taxi")c=ja(1120295,16436245,!0);else if(t==="bus")c=qm();else if(t==="police"){const h=Xm();c=h,a=h.policeLights}else if(t==="scooter")c=Ym(),l=c.mesh.userData.npcRiderGroup,l&&(l.visible=s);else if(t==="sumo")c=Zm();else if(t==="ambassador")c=Km();else if(t==="tempo")c=$m();else{const h=[14870768,16707722,12573694,12318672,16698058,16119284],d=h[Math.floor(Math.random()*h.length)];c=ja(d,d,!1)}return c.mesh.position.set(e,0,n),c.mesh.rotation.y=i,{id:o,config:r,mesh:c.mesh,wheels:c.wheels,frontSteerPivots:c.frontSteerPivots,headlightMeshes:c.headlightMeshes,taillightMeshes:c.taillightMeshes,headlightBeams:c.headlightBeams,position:new I(e,0,n),yaw:i,speed:0,steerAngle:0,occupied:!1,isAI:s,isPolice:t==="police",policeLights:a,hp:r.maxHp,maxHp:r.maxHp,wrecked:!1,wreckTimer:0,isScooter:t==="scooter",npcRiderMesh:l}}function jm(o){const t=new H({color:1841431,roughness:.95,metalness:.1});o.mesh.traverse(e=>{e instanceof R&&(e.material=t)})}function Qm(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class t0{constructor(){N(this,"yaw",Math.PI);N(this,"pitch",.28);N(this,"currentPos",new I(0,6,-10));N(this,"currentLook",new I(0,1.5,0));N(this,"lastLookInputTime",0)}onMouseMove(t,e){this.yaw-=t*.0028,this.pitch=Math.max(-.15,Math.min(1.05,this.pitch+e*.0024)),this.lastLookInputTime=performance.now()}getPlanarBasis(){return{forwardX:-Math.sin(this.yaw),forwardZ:-Math.cos(this.yaw),rightX:Math.cos(this.yaw),rightZ:-Math.sin(this.yaw)}}getAimDirection(t){const e=new I;return t.getWorldDirection(e),e.normalize()}update(t,e,n,i,s,r){const a=performance.now()-this.lastLookInputTime;if(i&&a>1800&&Math.abs(s)>1.5){const M=n+Math.PI,v=Qm(M-this.yaw);this.yaw+=v*Math.min(1,r*2.4)}const l=i?9.5+Math.min(3.5,Math.abs(s)*.1):5.4,c=i?2.1:1.65,h=Math.cos(this.pitch)*l,d=Math.sin(this.pitch)*l,u=i?0:.72,f=Math.cos(this.yaw)*u,g=-Math.sin(this.yaw)*u,_=new I(e.x+f+Math.sin(this.yaw)*h,Math.max(1.1,e.y+c+d),e.z+g+Math.cos(this.yaw)*h),m=new I(e.x+f*.65,e.y+(i?1.35:1.55)-Math.sin(this.pitch)*.8,e.z+g*.65),p=Math.min(1,r*12),x=Math.min(1,r*15);this.currentPos.lerp(_,p),this.currentLook.lerp(m,x),t.position.copy(this.currentPos),t.lookAt(this.currentLook)}}const bo=new Di(.45,0),e0=new ue(.09,6,6),n0=new Nr(.55,14),i0=new Ji(.8,1.4,24),s0=new q(.06,.06,1);class o0{constructor(){N(this,"group",new At);N(this,"particles",[])}spawnSmoke(t,e,n,i=!1){if(this.particles.length>180)return;const s=i?Math.random()<.55?16347926:15680580:4674921,r=new Bt({color:s,transparent:!0,opacity:i?.85:.6}),a=new R(bo,r);a.position.set(t+(Math.random()-.5)*.6,e,n+(Math.random()-.5)*.6),this.group.add(a),this.particles.push({mesh:a,vx:(Math.random()-.5)*1.1,vy:2.2+Math.random()*1.8,vz:(Math.random()-.5)*1.1,gravity:0,age:0,maxAge:i?.55:1,startScale:i?.55:.45,endScale:i?1.3:1.7,baseOpacity:i?.85:.6})}spawnMuzzleFlash(t,e,n){const i=new Bt({color:16707722,transparent:!0,opacity:.95}),s=new R(bo,i);s.position.set(t,e,n),this.group.add(s),this.particles.push({mesh:s,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.07,startScale:.45,endScale:.15,baseOpacity:.95})}spawnBulletTracer(t,e){const n=t.distanceTo(e);if(n<.2)return;const i=new Bt({color:16638023,transparent:!0,opacity:.85}),s=new R(s0,i);s.position.copy(t).lerp(e,.5),s.scale.set(1,1,n),s.lookAt(e),this.group.add(s),this.particles.push({mesh:s,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.075,startScale:-1,endScale:-1,baseOpacity:.85})}spawnBloodSplatter(t,e,n,i,s,r=!1){const a=r?14:9;for(let h=0;h<a&&!(this.particles.length>220);h++){const d=new Bt({color:h%3===0?8330525:14427686,transparent:!0,opacity:.95}),u=new R(e0,d);u.position.set(t,e,n),this.group.add(u);const f=2.6;this.particles.push({mesh:u,vx:i*(2.5+Math.random()*3.5)+(Math.random()-.5)*f,vy:1.5+Math.random()*2.8,vz:s*(2.5+Math.random()*3.5)+(Math.random()-.5)*f,gravity:16,age:0,maxAge:.45+Math.random()*.25,startScale:.7+Math.random()*.6,endScale:.35,baseOpacity:.95})}const l=new Bt({color:8330525,transparent:!0,opacity:.78,depthWrite:!1}),c=new R(n0,l);c.rotation.x=-Math.PI/2,c.position.set(t+(Math.random()-.5)*.4,.23,n+(Math.random()-.5)*.4),this.group.add(c),this.particles.push({mesh:c,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:7.5,startScale:r?1.1:.7,endScale:r?1.45:.95,baseOpacity:.78})}spawnExplosion(t,e){const n=new Bt({color:16436245,side:Ee,transparent:!0,opacity:.9}),i=new R(i0,n);i.rotation.x=-Math.PI/2,i.position.set(t,.25,e),this.group.add(i),this.particles.push({mesh:i,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.55,startScale:.8,endScale:6.5,baseOpacity:.9});for(let s=0;s<20;s++){const r=s<12,a=new Bt({color:r?s%2===0?16347926:16436245:1976635,transparent:!0,opacity:r?.95:.78}),l=new R(bo,a);l.position.set(t,.9,e),this.group.add(l);const c=Math.random()*Math.PI*2,h=r?3+Math.random()*6:2+Math.random()*4;this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:(r?4:5.5)+Math.random()*5,vz:Math.sin(c)*h,gravity:0,age:0,maxAge:r?.65+Math.random()*.25:1.2+Math.random()*.5,startScale:r?1.1:.9,endScale:r?2.6:3.2,baseOpacity:r?.95:.78})}}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.age+=t,n.age>=n.maxAge){this.group.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}const i=n.age/n.maxAge;if(n.gravity>0&&(n.vy-=n.gravity*t),n.mesh.position.x+=n.vx*t,n.mesh.position.y=Math.max(.08,n.mesh.position.y+n.vy*t),n.mesh.position.z+=n.vz*t,n.startScale>=0){const r=n.startScale+(n.endScale-n.startScale)*i;n.mesh.scale.set(r,r,r)}const s=n.mesh.material;s.opacity=(1-i)*n.baseOpacity}}}const Es=[{name:"Leopold Cafe, Colaba",x:-57,z:-7.5},{name:"Marine Drive Sunset Point",x:-88.5,z:0},{name:"Nariman Point Towers",x:-57,z:22},{name:"Dongri Slum Market",x:55,z:-25},{name:"Dongri Fish Wharf",x:72,z:-55},{name:"Bandra Bakery",x:25,z:7.5},{name:"Bandra West Promenade",x:74.5,z:42},{name:"Girgaon Chowpatty Beach",x:-102,z:45}];class r0{constructor(){N(this,"group",new At);N(this,"phase","idle");N(this,"pickupStop",null);N(this,"dropoffStop",null);N(this,"timeLeft",0);N(this,"baseFare",0);N(this,"cooldownTimer",0);N(this,"exitGraceTimer",0);N(this,"beaconRing");N(this,"beaconBeam");N(this,"passengerMesh");N(this,"wavingArm");this.beaconRing=new R(new Ji(2.4,3.1,32),new Bt({color:3718648,side:Ee,transparent:!0,opacity:.85})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.08,this.group.add(this.beaconRing),this.beaconBeam=new R(new zt(.45,1.1,14,16,1,!0),new Bt({color:3718648,transparent:!0,opacity:.22,side:Ee,depthWrite:!1})),this.beaconBeam.position.y=7,this.group.add(this.beaconBeam),this.passengerMesh=new At;const t=new R(new q(.48,.68,.26),new H({color:14753096,roughness:.7}));t.position.y=1.1,this.passengerMesh.add(t);const e=new R(new q(.44,.72,.24),new H({color:1976635,roughness:.8}));e.position.y=.38,this.passengerMesh.add(e);const n=new R(new q(.3,.32,.3),new H({color:13010524,roughness:.7}));n.position.y=1.62,this.passengerMesh.add(n);const i=new q(.14,.56,.14);i.translate(0,.24,0),this.wavingArm=new R(i,new H({color:14753096,roughness:.7})),this.wavingArm.position.set(.32,1.38,0),this.passengerMesh.add(this.wavingArm),this.group.add(this.passengerMesh),this.group.visible=!1}isTaxiOrAuto(t){return!!(t&&(t.config.kind==="auto"||t.config.kind==="taxi"))}pickRandomStop(t,e=35){const n=Es.filter(s=>t?Math.hypot(s.x-t.x,s.z-t.z)>=e:!0),i=n.length>0?n:Es;return i[Math.floor(Math.random()*i.length)]}setBeaconColor(t){this.beaconRing.material.color.setHex(t),this.beaconBeam.material.color.setHex(t)}startPickup(t){const e=Es.filter(i=>Math.hypot(i.x-t.x,i.z-t.z)>=22),n=e.length>0?e:Es;this.pickupStop=n[Math.floor(Math.random()*n.length)],this.dropoffStop=null,this.phase="pickup",this.exitGraceTimer=0,this.group.position.set(this.pickupStop.x,0,this.pickupStop.z),this.setBeaconColor(3718648),this.passengerMesh.visible=!0,this.group.visible=!0}cancelMission(){this.phase="idle",this.pickupStop=null,this.dropoffStop=null,this.group.visible=!1}update(t,e,n,i,s,r){const a=this.isTaxiOrAuto(n);if(this.phase==="cooldown"&&(this.cooldownTimer-=t,this.cooldownTimer<=0&&(this.phase="idle")),this.phase==="idle"){a&&n&&this.startPickup(n.position);return}if(a)this.exitGraceTimer=0;else{if(this.phase==="pickup"){this.cancelMission();return}if(this.phase==="dropoff"){this.exitGraceTimer+=t,this.exitGraceTimer>=12&&(this.cancelMission(),r("Passenger left — fare cancelled!"));return}}const l=1+Math.sin(e*.006)*.1;if(this.beaconRing.scale.set(l,l,1),this.wavingArm.rotation.z=-.35+Math.sin(e*.01)*.45,!!n){if(this.phase==="pickup"&&this.pickupStop){if(Math.hypot(n.position.x-this.pickupStop.x,n.position.z-this.pickupStop.z)<5&&Math.abs(n.speed)<6.5){const h=this.pickRandomStop(this.pickupStop,55),d=Math.hypot(h.x-this.pickupStop.x,h.z-this.pickupStop.z);this.dropoffStop=h,this.baseFare=Math.round(90+d*1.45),this.timeLeft=Math.round(24+d*.28),this.phase="dropoff",this.group.position.set(h.x,0,h.z),this.setBeaconColor(4906624),this.passengerMesh.visible=!1,i.playPickupChime(),r(`Passenger boarded! Drop at ${h.name}`)}}else if(this.phase==="dropoff"&&this.dropoffStop){if(this.timeLeft-=t,this.timeLeft<=0){this.cancelMission(),this.phase="cooldown",this.cooldownTimer=2,r("Time up! Passenger got out.");return}if(Math.hypot(n.position.x-this.dropoffStop.x,n.position.z-this.dropoffStop.z)<5.5&&Math.abs(n.speed)<7.5){const h=Math.max(0,Math.round(this.timeLeft*2.5)),d=this.baseFare+h;i.playCashRegister(),s(d,`FARE COMPLETE! +₹ ${d}`),this.group.visible=!1,this.pickupStop=null,this.dropoffStop=null,this.phase="cooldown",this.cooldownTimer=2.2}}}}getTargetForMinimap(){return this.phase==="pickup"&&this.pickupStop?{x:this.pickupStop.x,z:this.pickupStop.z,color:"#38bdf8"}:this.phase==="dropoff"&&this.dropoffStop?{x:this.dropoffStop.x,z:this.dropoffStop.z,color:"#4ade80"}:null}getHudInfo(t){return this.phase==="pickup"&&this.pickupStop?{title:"PASSENGER WAITING",subtitle:`Stop near ${this.pickupStop.name}`,accent:"cyan"}:this.phase==="dropoff"&&this.dropoffStop?this.isTaxiOrAuto(t)?{title:`DROP AT ${this.dropoffStop.name.toUpperCase()}`,subtitle:`${Math.ceil(this.timeLeft)}s left • Base Fare ₹ ${this.baseFare}`,accent:"green"}:{title:"RETURN TO AUTO / TAXI",subtitle:`Passenger waiting (${Math.max(0,Math.ceil(12-this.exitGraceTimer))}s)`,accent:"amber"}:t?null:{title:"MUMBAI STREETS",subtitle:"Hop into an Auto/Taxi [E] for fares • Eat at Vada Pav stalls [B]",accent:"amber"}}}const Qa=[15357964,1013358,10424889,14870768,13273604,1920728,1409085,8138002],tl=[13933162,13010524,10840391,9262372];class a0{constructor(t,e,n,i,s=.2){N(this,"mesh");N(this,"position");N(this,"yaw",0);N(this,"radius",.42);N(this,"route");N(this,"waypointIndex",1);N(this,"walkSpeed");N(this,"knockVelX",0);N(this,"knockVelZ",0);N(this,"stunTimer",0);N(this,"hp",100);N(this,"dead",!1);N(this,"respawnTimer",0);N(this,"baseGroundY");N(this,"leftArm");N(this,"rightArm");N(this,"leftLeg");N(this,"rightLeg");N(this,"walkPhase");this.route=e,this.baseGroundY=s;const r=e[n],a=(n+1)%e.length,l=e[a];this.waypointIndex=a;const c=r.x+(l.x-r.x)*i,h=r.z+(l.z-r.z)*i;this.position=new I(c,s,h),this.yaw=Math.atan2(l.x-r.x,l.z-r.z),this.walkSpeed=1.8+t%4*.28,this.walkPhase=t*1.3,this.mesh=new At,this.mesh.position.copy(this.position);const d=tl[t%tl.length],u=Jl(),f=new H({color:d,roughness:.65}),g=new H({map:jl(d,t%3===0),roughness:.6}),_=new H({color:Qa[t%Qa.length],bumpMap:u,bumpScale:.015,roughness:.75}),m=new H({color:t%2===0?1976635:4144966,bumpMap:u,bumpScale:.018,roughness:.85}),p=new H({color:1120295,roughness:.88}),x=new H({color:2565930,roughness:.7}),M=new R(me.torso,_);M.position.y=1.09,M.scale.setScalar(.95),M.castShadow=!0,this.mesh.add(M);const v=new R(me.pelvis,m);v.position.y=.79,v.scale.setScalar(.94),this.mesh.add(v);const E=new R(me.neck,f);E.position.y=1.4,this.mesh.add(E);const T=new R(me.head,g);T.position.y=1.58,T.scale.setScalar(.95),T.castShadow=!0,this.mesh.add(T);const A=new R(me.hairCap,p);A.position.set(0,1.59,-.01),A.scale.setScalar(.96),this.mesh.add(A);const P=S=>{const L=new At;L.position.set(S,1.34,0);const k=new R(me.armSleeve,_);k.castShadow=!0,L.add(k);const z=new R(me.armFore,f);z.castShadow=!0,L.add(z);const Z=new R(me.hand,f);return L.add(Z),L};this.leftArm=P(-.27),this.mesh.add(this.leftArm),this.rightArm=P(.27),this.mesh.add(this.rightArm);const w=S=>{const L=new At;L.position.set(S,.75,0);const k=new R(me.leg,m);k.castShadow=!0,L.add(k);const z=new R(me.shoeUpper,x);return L.add(z),L};this.leftLeg=w(-.11),this.mesh.add(this.leftLeg),this.rightLeg=w(.11),this.mesh.add(this.rightLeg)}respawn(){this.hp=100,this.dead=!1,this.respawnTimer=0,this.stunTimer=0,this.knockVelX=0,this.knockVelZ=0;const t=this.route[0];this.waypointIndex=1%this.route.length,this.position.set(t.x,this.baseGroundY,t.z),this.mesh.rotation.x=0,this.mesh.position.copy(this.position)}updateAnim(t,e){if(this.dead){this.mesh.position.set(this.position.x,this.baseGroundY+.22,this.position.z),this.mesh.rotation.y=this.yaw,this.mesh.rotation.x=Math.PI/2;return}if(this.mesh.rotation.x=0,t>.15){this.walkPhase+=e*t*2.4;const n=Math.sin(this.walkPhase)*.55;this.leftLeg.rotation.x=n,this.rightLeg.rotation.x=-n,this.leftArm.rotation.x=-n*.75,this.rightArm.rotation.x=n*.75}else{const n=Math.min(1,e*10);this.leftLeg.rotation.x*=1-n,this.rightLeg.rotation.x*=1-n,this.leftArm.rotation.x*=1-n,this.rightArm.rotation.x*=1-n}this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw}}function vi(o,t,e,n,i){let s=o,r=t,a=!1;s-e<i.minX?(s=i.minX+e,a=!0):s+e>i.maxX&&(s=i.maxX-e,a=!0),r-e<i.minZ?(r=i.minZ+e,a=!0):r+e>i.maxZ&&(r=i.maxZ-e,a=!0);for(let l=0;l<2;l++)for(let c=0;c<n.length;c++){const h=n[c],d=Math.max(h.minX,Math.min(s,h.maxX)),u=Math.max(h.minZ,Math.min(r,h.maxZ)),f=s-d,g=r-u,_=f*f+g*g;if(_<e*e){a=!0;const m=Math.sqrt(_);if(m>1e-4){const p=e-m;s+=f/m*p,r+=g/m*p}else{const p=Math.abs(s-h.minX),x=Math.abs(h.maxX-s),M=Math.abs(r-h.minZ),v=Math.abs(h.maxZ-r),E=Math.min(p,x,M,v);E===p?s=h.minX-e:E===x?s=h.maxX+e:E===M?r=h.minZ-e:r=h.maxZ+e}}}return{x:s,z:r,hit:a}}function l0(o){const t=[];for(let e=0;e<o.length;e++)for(let n=e+1;n<o.length;n++){const i=o[e],s=o[n],r=s.position.x-i.position.x,a=s.position.z-i.position.z,l=i.config.radius+s.config.radius,c=r*r+a*a;if(c<l*l&&c>1e-4){const h=Math.sqrt(c),d=l-h,u=r/h,f=a/h,g=Math.abs(i.speed)+Math.abs(s.speed);t.push({a:i,b:s,impact:g});const _=i.config.kind==="bus"?3:i.config.kind==="police"?1.5:1,m=s.config.kind==="bus"?3:s.config.kind==="police"?1.5:1,p=_+m;i.position.x-=u*d*(m/p),i.position.z-=f*d*(m/p),s.position.x+=u*d*(_/p),s.position.z+=f*d*(_/p),i.speed*=.85,s.speed*=.85}}return t}function c0(o,t,e,n){let i=o,s=t;for(let r=0;r<n.length;r++){const a=n[r];if(a.occupied)continue;const l=i-a.position.x,c=s-a.position.z,h=e+a.config.radius*.78,d=l*l+c*c;if(d<h*h&&d>1e-4){const u=Math.sqrt(d),f=h-u;i+=l/u*f,s+=c/u*f}}return{x:i,z:s}}function h0(o,t,e){let n=t-o;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return o+n*e}const el=[{groundY:.21,waypoints:[{x:-101,z:-115},{x:-101,z:115},{x:-97.5,z:115},{x:-97.5,z:-115}]},{groundY:.22,waypoints:[{x:-41,z:-69},{x:-41,z:-12},{x:-70,z:-12},{x:-70,z:-69}]},{groundY:.22,waypoints:[{x:41,z:-69},{x:41,z:-12},{x:12,z:-12},{x:12,z:-69}]},{groundY:.22,waypoints:[{x:-41,z:12},{x:-41,z:69},{x:-12,z:69},{x:-12,z:12}]},{groundY:.22,waypoints:[{x:41,z:12},{x:41,z:69},{x:70,z:69},{x:70,z:12}]}];class u0{constructor(){N(this,"pedestrians",[])}spawnPedestrians(t){let e=0;for(const n of el){const i=n===el[0]?6:4;for(let s=0;s<i;s++){const r=s%n.waypoints.length,a=s*.27%1,l=new a0(e++,n.waypoints,r,a,n.groundY);this.pedestrians.push(l),t.add(l.mesh)}}}damagePedestrian(t,e,n,i,s,r){return t.dead?!1:(r.spawnBloodSplatter(t.position.x,1.15,t.position.z,n,i,e>=40),t.hp-=e,t.knockVelX=n*s,t.knockVelZ=i*s,t.stunTimer=.9,t.hp<=0?(t.hp=0,t.dead=!0,t.respawnTimer=8,!0):!1)}update(t,e,n,i,s,r){for(const a of this.pedestrians){if(a.dead){a.respawnTimer-=t,a.position.x+=a.knockVelX*t,a.position.z+=a.knockVelZ*t,a.knockVelX*=Math.max(0,1-t*6),a.knockVelZ*=Math.max(0,1-t*6),a.updateAnim(0,t),a.respawnTimer<=0&&a.respawn();continue}for(const h of e){const d=a.position.x-h.position.x,u=a.position.z-h.position.z,f=a.radius+h.config.radius*.8,g=d*d+u*u;if(g<f*f&&g>1e-4){const _=Math.sqrt(g),m=d/_,p=u/_,x=f-_;if(a.position.x+=m*x,a.position.z+=p*x,Math.abs(h.speed)>4){const M=Math.min(12,Math.abs(h.speed)*.8);this.damagePedestrian(a,Math.round(Math.abs(h.speed)*3.5),m,p,M,s),h.occupied&&r&&r()}}}let l=0;if(a.stunTimer>0)a.stunTimer-=t,a.position.x+=a.knockVelX*t,a.position.z+=a.knockVelZ*t,a.knockVelX*=Math.max(0,1-t*5),a.knockVelZ*=Math.max(0,1-t*5);else{const h=a.route[a.waypointIndex],d=h.x-a.position.x,u=h.z-a.position.z;Math.hypot(d,u)<1.2&&(a.waypointIndex=(a.waypointIndex+1)%a.route.length);const g=a.route[a.waypointIndex],_=g.x-a.position.x,m=g.z-a.position.z,p=Math.hypot(_,m);if(p>.01){const x=_/p,M=m/p;l=a.walkSpeed,a.position.x+=x*l*t,a.position.z+=M*l*t;const v=Math.atan2(x,M);a.yaw=h0(a.yaw,v,Math.min(1,t*8))}}const c=vi(a.position.x,a.position.z,a.radius,n,i);a.position.x=c.x,a.position.z=c.z,a.updateAnim(l,t)}}}function d0(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}const f0=[[{x:-86.2,z:-86.2},{x:4.2,z:-86.2},{x:4.2,z:4.2},{x:-86.2,z:4.2}],[{x:-77.8,z:-77.8},{x:-77.8,z:77.8},{x:77.8,z:77.8},{x:77.8,z:-77.8}],[{x:-4.2,z:-86.2},{x:86.2,z:-86.2},{x:86.2,z:86.2},{x:-4.2,z:86.2}],[{x:-4.2,z:77.8},{x:-4.2,z:-86.2},{x:86.2,z:-86.2},{x:86.2,z:4.2},{x:-77.8,z:4.2},{x:-77.8,z:77.8}]];class p0{constructor(){N(this,"drivers",new Map)}spawnTraffic(t,e){[{kind:"auto",loopIdx:0,wpIdx:0,t:.25,cruise:11.5},{kind:"taxi",loopIdx:0,wpIdx:1,t:.5,cruise:13.5},{kind:"bus",loopIdx:0,wpIdx:2,t:.3,cruise:9.5},{kind:"auto",loopIdx:1,wpIdx:0,t:.2,cruise:12},{kind:"hatchback",loopIdx:1,wpIdx:1,t:.45,cruise:14.5},{kind:"taxi",loopIdx:1,wpIdx:2,t:.35,cruise:13.5},{kind:"bus",loopIdx:1,wpIdx:3,t:.6,cruise:9.5},{kind:"auto",loopIdx:2,wpIdx:0,t:.4,cruise:11.5},{kind:"taxi",loopIdx:2,wpIdx:1,t:.55,cruise:13},{kind:"hatchback",loopIdx:2,wpIdx:3,t:.25,cruise:14},{kind:"auto",loopIdx:3,wpIdx:1,t:.35,cruise:12},{kind:"taxi",loopIdx:3,wpIdx:3,t:.45,cruise:13.5},{kind:"scooter",loopIdx:0,wpIdx:0,t:.6,cruise:13},{kind:"scooter",loopIdx:1,wpIdx:2,t:.7,cruise:14},{kind:"scooter",loopIdx:2,wpIdx:1,t:.3,cruise:12.5},{kind:"scooter",loopIdx:3,wpIdx:0,t:.5,cruise:13.5},{kind:"sumo",loopIdx:1,wpIdx:0,t:.65,cruise:12},{kind:"ambassador",loopIdx:2,wpIdx:2,t:.4,cruise:11},{kind:"tempo",loopIdx:3,wpIdx:2,t:.55,cruise:10}].forEach((i,s)=>{const r=f0[i.loopIdx],a=r[i.wpIdx],l=(i.wpIdx+1)%r.length,c=r[l],h=a.x+(c.x-a.x)*i.t,d=a.z+(c.z-a.z)*i.t,u=Math.atan2(c.x-a.x,c.z-a.z),f=Vr(`ai-veh-${s}`,i.kind,h,d,u,!0);f.speed=i.cruise*.6,e.push(f),t.add(f.mesh),this.drivers.set(f.id,{vehicle:f,route:r,waypointIndex:l,cruiseSpeed:i.cruise,blockedTimer:0})})}releaseVehicle(t){const e=this.drivers.get(t);e&&(e.vehicle.isAI=!1,this.drivers.delete(t))}update(t,e,n,i,s){for(const r of this.drivers.values()){const a=r.vehicle;if(a.occupied||a.wrecked)continue;const l=r.route[r.waypointIndex],c=l.x-a.position.x,h=l.z-a.position.z;Math.hypot(c,h)<4.2&&(r.waypointIndex=(r.waypointIndex+1)%r.route.length);const u=r.route[r.waypointIndex],f=Math.atan2(u.x-a.position.x,u.z-a.position.z),g=d0(f-a.yaw),m=Math.max(-1,Math.min(1,g*2.1))*.4;if(a.steerAngle+=(m-a.steerAngle)*Math.min(1,t*8),Math.abs(a.speed)>.25){const A=a.config.turnSpeed*.95*t;a.yaw+=Math.max(-A,Math.min(A,g))}const p=Math.sin(a.yaw),x=Math.cos(a.yaw);let M=r.cruiseSpeed;Math.abs(g)>.45&&(M=Math.min(M,8.5)),n.shouldStop(a.position.x,a.position.z,p,x)&&(M=0);const v=a.config.halfLength+4.8,E=a.config.halfLength+9.5;for(const T of e){if(T.id===a.id)continue;const A=T.position.x-a.position.x,P=T.position.z-a.position.z,w=A*p+P*x;if(w<=0||w>E+T.config.halfLength)continue;const S=Math.abs(A*x-P*p),L=a.config.halfWidth+T.config.halfWidth+.65;if(S<L)if(w<v+T.config.halfLength){M=0;break}else M=Math.min(M,Math.max(2,T.speed))}if(s&&M>0){const T=i.x-a.position.x,A=i.z-a.position.z,P=T*p+A*x;P>0&&P<v+1.5&&Math.abs(T*x-A*p)<a.config.halfWidth+1.1&&(M=0)}a.speed<M?a.speed=Math.min(M,a.speed+a.config.accel*.75*t):a.speed>M&&(a.speed=Math.max(M,a.speed-a.config.brakeDecel*.9*t)),a.speed<.2?r.blockedTimer+=t:r.blockedTimer=0}}}function m0(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class g0{constructor(){N(this,"wantedStars",0);N(this,"isEvading",!1);N(this,"evasionTimeLeft",0);N(this,"heat",0);N(this,"lastCrimeTime",0);N(this,"arrestProgress",0);N(this,"policeVehicles",[]);N(this,"spawnCooldown",0);N(this,"lightFlashTimer",0);N(this,"lightState",!1)}getPoliceVehicles(){return this.policeVehicles}reportCrime(t,e,n){const i=performance.now();if(i-this.lastCrimeTime<750&&t!=="ram_police")return;this.lastCrimeTime=i;const s=this.wantedStars;t==="hit_pedestrian"?this.heat=Math.min(5.5,this.heat+.65):t==="weapon_rampage"?this.heat=Math.min(5.5,this.heat+.85):t==="ram_police"?this.heat=Math.min(5.5,Math.max(1.2,this.heat+1)):t==="carjacking"?(this.heat=Math.min(5.5,this.heat+.55),this.heat<1&&n("Watch it! Police are noticing vehicle thefts.",2200)):t==="hit_vehicle"&&(this.heat=Math.min(5.5,this.heat+.35)),this.wantedStars=Math.min(5,Math.floor(this.heat)),this.wantedStars>s&&(e.playCrimeAlert(),n(`WANTED LEVEL ${this.wantedStars}★`,2400)),this.wantedStars>0&&(this.isEvading=!1,this.evasionTimeLeft=10,this.arrestProgress=0)}clearWanted(){this.wantedStars=0,this.heat=0,this.isEvading=!1,this.evasionTimeLeft=0,this.arrestProgress=0}getDesiredPoliceCount(){return this.wantedStars===0?0:this.wantedStars===1?1:this.wantedStars===2?2:this.wantedStars===3?3:this.wantedStars===4?4:5}spawnPoliceUnit(t,e,n){const i=Math.random()*Math.PI*2,s=55+Math.random()*25,r=Math.max(-95,Math.min(130,n.x+Math.cos(i)*s)),a=Math.max(-130,Math.min(130,n.z+Math.sin(i)*s)),l=Math.atan2(n.x-r,n.z-a),c=Vr(`police-${Date.now()}-${Math.random()}`,"police",r,a,l,!0);c.speed=10,c.isAI=!0,c.isPolice=!0,this.policeVehicles.push(c),e.push(c),t.add(c.mesh)}removePoliceUnit(t,e,n){e.remove(t.mesh);const i=n.indexOf(t);i!==-1&&n.splice(i,1);const s=this.policeVehicles.indexOf(t);s!==-1&&this.policeVehicles.splice(s,1)}update(t,e,n,i,s,r,a,l,c,h){const d=this.getDesiredPoliceCount();if(this.spawnCooldown-=t,this.policeVehicles.length<d&&this.spawnCooldown<=0&&(this.spawnPoliceUnit(e,n,r),this.spawnCooldown=3.5),this.policeVehicles.length>d)for(let g=this.policeVehicles.length-1;g>=d;g--){const _=this.policeVehicles[g];(Math.hypot(_.position.x-r.x,_.position.z-r.z)>40||d===0)&&this.removePoliceUnit(_,e,n)}this.lightFlashTimer+=t,this.lightFlashTimer>.12&&(this.lightFlashTimer=0,this.lightState=!this.lightState);let u=1/0;for(let g=this.policeVehicles.length-1;g>=0;g--){const _=this.policeVehicles[g];if(_.wrecked&&_.wreckTimer>8){this.removePoliceUnit(_,e,n);continue}if(_.occupied||_.wrecked)continue;if(_.policeLights){const L=_.policeLights.red.material,k=_.policeLights.blue.material;this.lightState?(L.emissiveIntensity=2.2,k.emissiveIntensity=.1):(L.emissiveIntensity=.1,k.emissiveIntensity=2.2)}const m=r.x-_.position.x,p=r.z-_.position.z,x=Math.hypot(m,p);x<u&&(u=x);const M=Math.atan2(m,p),v=m0(M-_.yaw),E=Math.max(-1,Math.min(1,v*2.8));if(_.steerAngle+=(E*.45-_.steerAngle)*Math.min(1,t*9),Math.abs(_.speed)>.3){const k=_.config.turnSpeed*(this.wantedStars>=3?1.25:1)*t;_.yaw+=Math.max(-k,Math.min(k,v))}const T=_.config.maxSpeed+(this.wantedStars-1)*2.5,A=Math.min(T,Math.max(12,x*.9));_.speed<A?_.speed=Math.min(A,_.speed+_.config.accel*t):_.speed=Math.max(A,_.speed-_.config.brakeDecel*t);const P=Math.sin(_.yaw),w=Math.cos(_.yaw);_.position.x+=P*_.speed*t,_.position.z+=w*_.speed*t;const S=vi(_.position.x,_.position.z,_.config.radius*.85,i,s);_.position.x=S.x,_.position.z=S.z,S.hit&&(_.speed*=.6);for(const L of _.frontSteerPivots)L.rotation.y=_.steerAngle;for(const L of _.wheels)L.rotation.x+=_.speed*t*2.5;_.mesh.position.copy(_.position),_.mesh.rotation.y=_.yaw}this.wantedStars===0&&this.heat>0&&(this.heat=Math.max(0,this.heat-t*.08)),this.wantedStars>0&&u<55?(l.startPoliceSiren(),l.updatePoliceSirenProximity(u)):l.stopPoliceSiren();const f=a?Math.abs(a.speed):0;if(this.wantedStars>0&&u<5.2&&f<2){if(this.arrestProgress+=t*.34,this.arrestProgress>=1){this.clearWanted(),l.stopPoliceSiren(),l.playBustedSound(),c();return}}else this.arrestProgress=Math.max(0,this.arrestProgress-t*.9);this.wantedStars>0&&(u>42?(this.isEvading=!0,this.evasionTimeLeft-=t,this.evasionTimeLeft<=0&&(this.clearWanted(),l.stopPoliceSiren(),h())):(this.isEvading=!1,this.evasionTimeLeft=10))}dispose(t,e,n){n.stopPoliceSiren();for(const i of this.policeVehicles){t.remove(i.mesh);const s=e.indexOf(i);s!==-1&&e.splice(s,1)}this.policeVehicles=[]}}class _0{constructor(t,e,n,i,s,r,a){N(this,"modalEl");N(this,"canvas");N(this,"ctx");N(this,"closeBtn");N(this,"zoomInBtn");N(this,"zoomOutBtn");N(this,"resetBtn");N(this,"isOpen",!1);N(this,"zoom",1);N(this,"panX",0);N(this,"panZ",0);N(this,"isDragging",!1);N(this,"dragStartX",0);N(this,"dragStartY",0);this.onToggleCallback=a,this.modalEl=t,this.canvas=e,this.ctx=e.getContext("2d"),this.closeBtn=n,this.zoomInBtn=i,this.zoomOutBtn=s,this.resetBtn=r,this.closeBtn.addEventListener("click",()=>this.close()),this.zoomInBtn.addEventListener("click",()=>{this.zoom=Math.min(2.5,this.zoom+.25)}),this.zoomOutBtn.addEventListener("click",()=>{this.zoom=Math.max(.6,this.zoom-.25)}),this.resetBtn.addEventListener("click",()=>{this.zoom=1,this.panX=0,this.panZ=0}),this.canvas.addEventListener("mousedown",l=>{this.isDragging=!0,this.dragStartX=l.clientX-this.panX,this.dragStartY=l.clientY-this.panZ}),window.addEventListener("mousemove",l=>{this.isDragging&&(this.panX=l.clientX-this.dragStartX,this.panZ=l.clientY-this.dragStartY)}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),this.canvas.addEventListener("wheel",l=>{l.preventDefault();const c=l.deltaY<0?.15:-.15;this.zoom=Math.max(.6,Math.min(2.5,this.zoom+c))},{passive:!1})}get visible(){return this.isOpen}open(){this.isOpen=!0,this.modalEl.classList.remove("hidden"),this.onToggleCallback&&this.onToggleCallback(!0)}close(){this.isOpen=!1,this.modalEl.classList.add("hidden"),this.onToggleCallback&&this.onToggleCallback(!1)}toggle(){this.isOpen?this.close():this.open()}render(t,e,n,i,s,r,a,l,c,h,d){if(!this.isOpen)return;const u=this.ctx,f=this.canvas.width,g=this.canvas.height;u.clearRect(0,0,f,g),u.fillStyle="#0284c7",u.fillRect(0,0,f,g),u.save(),u.translate(f/2+this.panX,g/2+this.panZ),u.scale(this.zoom,this.zoom);const _=1.6,m=E=>E*_,p=E=>E*_;u.fillStyle="#d4b483",u.fillRect(m(-124),p(-158),264*_,298*_),u.fillStyle="#1e293b",u.fillRect(m(-104),p(-138),242*_,276*_);const x={"NARIMAN POINT DOWNTOWN":"rgba(2, 132, 199, 0.15)","DONGRI SLUMS & BAZAAR":"rgba(180, 83, 9, 0.15)","COLABA CAUSEWAY":"rgba(168, 85, 247, 0.12)","BANDRA WEST":"rgba(34, 197, 94, 0.12)","CHOWPATTY BEACH":"rgba(250, 204, 21, 0.18)","MARINE DRIVE & PROMENADE":"rgba(14, 165, 233, 0.12)"};for(const E of i){const T=m(E.minX),A=p(E.minZ),P=(E.maxX-E.minX)*_,w=(E.maxZ-E.minZ)*_;u.fillStyle=x[E.name]||"rgba(255, 255, 255, 0.05)",u.fillRect(T,A,P,w),u.strokeStyle="rgba(255, 255, 255, 0.15)",u.lineWidth=1,u.strokeRect(T,A,P,w),u.fillStyle="rgba(15, 23, 42, 0.85)",u.fillRect(T+6,A+6,P-12,18),u.fillStyle="#fde047",u.font='bold 9px "Segoe UI", Arial, sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(E.name,T+P/2,A+15)}u.fillStyle="#334155";for(const E of s)u.fillRect(m(E.x),p(E.z),E.width*_,E.depth*_);u.strokeStyle="#fde047",u.lineWidth=1.2,u.setLineDash([4,4]);for(const E of s)E.width>E.depth?(u.beginPath(),u.moveTo(m(E.x),p(E.z+E.depth/2)),u.lineTo(m(E.x+E.width),p(E.z+E.depth/2)),u.stroke()):(u.beginPath(),u.moveTo(m(E.x+E.width/2),p(E.z)),u.lineTo(m(E.x+E.width/2),p(E.z+E.depth)),u.stroke());u.setLineDash([]);for(const E of r){if(E.kind!=="building")continue;const T=m(E.minX),A=p(E.minZ),P=(E.maxX-E.minX)*_,w=(E.maxZ-E.minZ)*_;E.height>60?(u.fillStyle="#0284c7",u.fillRect(T,A,P,w),u.strokeStyle="#38bdf8",u.lineWidth=1.5,u.strokeRect(T,A,P,w)):E.id.startsWith("dongri")?(u.fillStyle="#78350f",u.fillRect(T,A,P,w),u.strokeStyle="#1d4ed8",u.lineWidth=1,u.strokeRect(T,A,P,w)):(u.fillStyle="#475569",u.fillRect(T,A,P,w),u.strokeStyle="#64748b",u.lineWidth=.8,u.strokeRect(T,A,P,w))}for(const E of c){const T=m(E.position.x),A=p(E.position.z);u.fillStyle="#f97316",u.beginPath(),u.arc(T,A,4.5,0,Math.PI*2),u.fill(),u.strokeStyle="#ffffff",u.lineWidth=1.5,u.stroke()}for(const E of l){const T=m(E.x),A=p(E.z);u.fillStyle="#22c55e",u.beginPath(),u.arc(T,A,5.5,0,Math.PI*2),u.fill(),u.strokeStyle="#ffffff",u.lineWidth=1.5,u.stroke(),u.fillStyle="#ffffff",u.font="bold 8px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("+",T,A)}for(const E of a){if(E.wrecked)continue;const T=m(E.position.x),A=p(E.position.z);E.isPolice?(u.fillStyle="#ef4444",u.beginPath(),u.arc(T,A,5,0,Math.PI*2),u.fill(),u.strokeStyle="#38bdf8",u.lineWidth=2,u.stroke()):(u.fillStyle="#facc15",u.fillRect(T-2.5,A-2.5,5,5))}for(const E of h){const T=m(E.currentX),A=p(E.currentZ);u.fillStyle="#d97706",u.beginPath(),u.arc(T,A,3.2,0,Math.PI*2),u.fill(),u.strokeStyle="#fef08a",u.lineWidth=1,u.stroke()}if(d){const E=m(d.x),T=p(d.z),A=7+Math.sin(Date.now()*.007)*3;u.strokeStyle=d.color,u.lineWidth=3,u.beginPath(),u.arc(E,T,A,0,Math.PI*2),u.stroke(),u.fillStyle=d.color,u.beginPath(),u.arc(E,T,4.5,0,Math.PI*2),u.fill()}const M=m(t),v=p(e);u.save(),u.translate(M,v),u.rotate(-n),u.fillStyle="rgba(239, 68, 68, 0.35)",u.beginPath(),u.arc(0,0,14,0,Math.PI*2),u.fill(),u.fillStyle="#ef4444",u.strokeStyle="#ffffff",u.lineWidth=2,u.beginPath(),u.moveTo(0,10),u.lineTo(-7,-8),u.lineTo(0,-4),u.lineTo(7,-8),u.closePath(),u.fill(),u.stroke(),u.restore(),u.restore()}}class x0{constructor(t,e){N(this,"districtEl");N(this,"cashEl");N(this,"timeEl");N(this,"hpBarEl");N(this,"promptEl");N(this,"missionEl");N(this,"missionTitleEl");N(this,"missionSubEl");N(this,"toastEl");N(this,"toastTimeoutId",null);N(this,"speedoWrapEl");N(this,"speedoVehicleEl");N(this,"speedoValueEl");N(this,"speedoHpFillEl");N(this,"starsEls");N(this,"controlsListEl");N(this,"toggleControlsBtn");N(this,"minimapCtx");N(this,"crosshairEl");N(this,"weaponCardEl");N(this,"weaponKeyEl");N(this,"weaponNameEl");N(this,"weaponWheelEl");N(this,"wheelSlotsEl");N(this,"bustedPopupEl");N(this,"bustedSubEl");N(this,"bustedTimeoutId",null);N(this,"onOpenMapCb");this.districtEl=document.getElementById("hud-district"),this.cashEl=document.getElementById("hud-cash"),this.timeEl=document.getElementById("hud-time"),this.hpBarEl=document.getElementById("hud-hp-bar"),this.promptEl=document.getElementById("hud-prompt"),this.missionEl=document.getElementById("hud-mission"),this.missionTitleEl=document.getElementById("mission-title"),this.missionSubEl=document.getElementById("mission-sub"),this.toastEl=document.getElementById("hud-toast"),this.speedoWrapEl=document.getElementById("hud-speedo"),this.speedoVehicleEl=document.getElementById("speedo-vehicle"),this.speedoValueEl=document.getElementById("speedo-value"),this.speedoHpFillEl=document.getElementById("speedo-hp-fill"),this.starsEls=document.querySelectorAll("#hud-stars .star"),this.controlsListEl=document.getElementById("controls-list"),this.toggleControlsBtn=document.getElementById("toggle-controls-btn"),this.crosshairEl=document.getElementById("hud-crosshair"),this.weaponCardEl=document.getElementById("hud-weapon"),this.weaponKeyEl=document.getElementById("hud-weapon-key"),this.weaponNameEl=document.getElementById("hud-weapon-name"),this.weaponWheelEl=document.getElementById("weapon-wheel"),this.wheelSlotsEl=document.getElementById("wheel-slots"),this.bustedPopupEl=document.getElementById("busted-popup"),this.bustedSubEl=document.getElementById("busted-sub"),this.onOpenMapCb=e;const n=document.getElementById("minimap-canvas");this.minimapCtx=n.getContext("2d");const i=document.getElementById("minimap-wrap");i&&i.addEventListener("click",s=>{s.stopPropagation(),this.onOpenMapCb&&this.onOpenMapCb()}),this.toggleControlsBtn.addEventListener("click",()=>this.toggleControls()),this.buildWeaponWheelSlots(t)}setTimeString(t){this.timeEl&&(this.timeEl.textContent=t)}buildWeaponWheelSlots(t){this.wheelSlotsEl.innerHTML="";for(const e of km){const n=Kn[e],i=document.createElement("div");i.className="wheel-slot",i.dataset.wid=e,i.innerHTML=`<span class="slot-num">[${n.keyNum}]</span><span class="slot-name">${n.shortName}</span>`,i.addEventListener("click",()=>{t&&t(e)}),this.wheelSlotsEl.appendChild(i)}}setWeapon(t){const e=Kn[t];this.weaponKeyEl.textContent=`[${e.keyNum}]`,this.weaponNameEl.textContent=e.name,this.wheelSlotsEl.querySelectorAll(".wheel-slot").forEach(i=>{i.classList.toggle("active",i.dataset.wid===t)})}setCrosshairVisible(t){this.crosshairEl.classList.toggle("hidden",!t)}setWeaponCardVisible(t){this.weaponCardEl.classList.toggle("hidden",!t)}showWeaponWheel(t){this.weaponWheelEl.classList.toggle("hidden",!t)}isWeaponWheelOpen(){return!this.weaponWheelEl.classList.contains("hidden")}showBustedScreen(t,e=3800){this.bustedSubEl.textContent=`ARRESTED BY MUMBAI POLICE • FINED ₹ ${t}`,this.bustedPopupEl.classList.remove("hidden"),this.bustedTimeoutId!==null&&window.clearTimeout(this.bustedTimeoutId),this.bustedTimeoutId=window.setTimeout(()=>{this.bustedPopupEl.classList.add("hidden"),this.bustedTimeoutId=null},e)}toggleControls(){const t=this.controlsListEl.classList.toggle("collapsed");this.toggleControlsBtn.textContent=t?"Show [C]":"Hide [C]"}setCash(t){this.cashEl.textContent=`₹ ${t.toLocaleString("en-IN")}`}setHealth(t){const e=Math.max(0,Math.min(100,t));this.hpBarEl.style.width=`${e}%`}setWantedStars(t,e=!1){const n=e&&Math.floor(Date.now()/250)%2===0;this.starsEls.forEach((i,s)=>{const r=s<t;i.classList.toggle("active",r&&!n)})}setPrompt(t){t?(this.promptEl.classList.remove("hidden"),this.promptEl.textContent=t):(this.promptEl.classList.add("hidden"),this.promptEl.textContent="")}setMission(t){if(!t){this.missionEl.classList.add("hidden");return}this.missionEl.classList.remove("hidden","accent-cyan","accent-green","accent-amber"),this.missionEl.classList.add(`accent-${t.accent}`),this.missionTitleEl.textContent=t.title,this.missionSubEl.textContent=t.subtitle}showToast(t,e=2600){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimeoutId!==null&&window.clearTimeout(this.toastTimeoutId),this.toastTimeoutId=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimeoutId=null},e)}setSpeedometer(t){if(!t){this.speedoWrapEl.classList.add("hidden");return}this.speedoWrapEl.classList.remove("hidden"),this.speedoVehicleEl.textContent=t.config.label;const e=Math.round(Math.abs(t.speed)*3.6);this.speedoValueEl.textContent=`${e}`;const n=Math.max(0,Math.min(100,t.hp/t.maxHp*100));this.speedoHpFillEl.style.width=`${n}%`,this.speedoHpFillEl.style.background=n>50?"#4ade80":n>22?"#facc15":"#ef4444"}updateDistrict(t,e,n){for(const i of n)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ){this.districtEl.textContent!==i.name&&(this.districtEl.textContent=i.name);return}this.districtEl.textContent="MUMBAI"}drawMinimap(t,e,n,i,s,r,a,l){const c=this.minimapCtx,h=180,d=.85;c.clearRect(0,0,h,h),c.fillStyle="#1e293b",c.fillRect(0,0,h,h),c.save(),c.translate(h/2,h/2);const u=x=>(x-t)*d,f=x=>(x-e)*d;c.fillStyle="#d4b483",c.fillRect(u(-122),-h,20*d,h*2),c.fillRect(u(136),-h,20*d,h*2),c.fillRect(-h,f(-156),h*2,20*d),c.fillRect(-h,f(136),h*2,20*d),c.fillStyle="#0284c7";const g=u(-122);g>-h&&c.fillRect(-h,-h,g+h,h*2);const _=u(154);_<h&&c.fillRect(_,-h,h-_,h*2);const m=f(-156);m>-h&&c.fillRect(-h,-h,h*2,m+h);const p=f(154);p<h&&c.fillRect(-h,p,h*2,h-p),c.fillStyle="#334155";for(const x of i)c.fillRect(u(x.x),f(x.z),x.width*d,x.depth*d);for(const x of s){if(x.kind!=="building")continue;c.fillStyle="#475569";const M=(x.maxX-x.minX)*d,v=(x.maxZ-x.minZ)*d;c.fillRect(u(x.minX),f(x.minZ),M,v)}for(const x of r){if(x.occupied||x.wrecked)continue;const M=u(x.position.x),v=f(x.position.z);if(x.isPolice){const E=Math.floor(Date.now()/160)%2===0;c.fillStyle=E?"#3b82f6":"#ef4444",c.beginPath(),c.arc(M,v,4.2,0,Math.PI*2),c.fill(),c.strokeStyle="#ffffff",c.lineWidth=1.2,c.stroke()}else c.fillStyle=x.config.kind==="auto"?"#facc15":x.config.kind==="bus"?"#ef4444":x.config.kind==="taxi"?"#fde047":"#e2e8f0",c.beginPath(),c.arc(M,v,3.2,0,Math.PI*2),c.fill()}for(const x of a){const M=u(x.x),v=f(x.z);c.fillStyle="#f97316",c.fillRect(M-3,v-3,6,6),c.strokeStyle="#fff7ed",c.lineWidth=1,c.strokeRect(M-3,v-3,6,6)}if(l){const x=u(l.x),M=f(l.z);c.save(),c.setLineDash([4,4]),c.strokeStyle=l.color,c.lineWidth=1.6,c.beginPath(),c.moveTo(0,0),c.lineTo(x,M),c.stroke(),c.restore();const v=h/2-8,E=Math.max(-v,Math.min(v,x)),T=Math.max(-v,Math.min(v,M));c.fillStyle=l.color,c.strokeStyle="#0f172a",c.lineWidth=1.5,c.beginPath(),c.arc(E,T,5.2,0,Math.PI*2),c.fill(),c.stroke()}c.save(),c.rotate(-n),c.fillStyle="#4ade80",c.strokeStyle="#052e16",c.lineWidth=1.5,c.beginPath(),c.moveTo(0,7),c.lineTo(-5,-5),c.lineTo(0,-2.5),c.lineTo(5,-5),c.closePath(),c.fill(),c.stroke(),c.restore(),c.restore()}}function jn(o,t,e,n,i="#fbbf24"){const s=document.createElement("canvas");s.width=512,s.height=128;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,s.height);a.addColorStop(0,e),a.addColorStop(1,"#09090b"),r.fillStyle=e,r.fillRect(0,0,s.width,s.height),r.globalAlpha=.22,r.fillStyle=a,r.fillRect(0,0,s.width,s.height),r.globalAlpha=1,r.strokeStyle=i,r.lineWidth=6,r.strokeRect(5,5,s.width-10,s.height-10),r.fillStyle=n,r.font='bold 34px "Segoe UI", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(o,s.width/2,46),r.fillStyle="#fde68a",r.font='bold 20px "Segoe UI", Arial, sans-serif',r.fillText(t,s.width/2,92);const l=new $e(s);return l.colorSpace=Se,l.anisotropy=4,l}let Ts=null;function v0(){if(Ts)return Ts;const o=document.createElement("canvas");o.width=128,o.height=128;const t=o.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(254, 240, 138, 0.90)"),e.addColorStop(.35,"rgba(251, 191, 36, 0.58)"),e.addColorStop(.7,"rgba(217, 119, 6, 0.20)"),e.addColorStop(1,"rgba(217, 119, 6, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ts=new $e(o),Ts}function M0(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");e.fillStyle="#212730",e.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256),e.fillStyle="rgba(15, 20, 26, 0.28)",e.fillRect(46,0,44,256),e.fillRect(166,0,44,256);for(let a=0;a<4200;a++){const l=a*73%256,c=(a*197+Math.floor(a/3)*19)%256,h=a%5*14+24;e.fillStyle=a%3===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",e.fillRect(l,c,2,2),i.fillStyle=`rgb(${110+h}, ${110+h}, ${110+h})`,i.fillRect(l,c,2,2)}e.strokeStyle="rgba(10, 12, 16, 0.45)",e.lineWidth=2,e.beginPath(),e.moveTo(20,40),e.lineTo(80,95),e.lineTo(130,110),e.stroke();const s=new $e(t);s.wrapS=Te,s.wrapT=Te,s.repeat.set(3,42),s.colorSpace=Se,s.anisotropy=4;const r=new $e(n);return r.wrapS=Te,r.wrapT=Te,r.repeat.set(3,42),{map:s,bumpMap:r}}function _i(o,t,e,n){const s=document.createElement("canvas");s.width=256,s.height=256;const r=s.getContext("2d");r.fillStyle=o,r.fillRect(0,0,256,256);for(let c=0;c<1800;c++){const h=c*97%256,d=c*151%256;r.fillStyle=c%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(h,d,2,2)}r.strokeStyle="rgba(0, 0, 0, 0.16)",r.lineWidth=2;const a=256/t;for(let c=0;c<=256;c+=a)r.beginPath(),r.moveTo(c,0),r.lineTo(c,256),r.stroke(),r.beginPath(),r.moveTo(0,c),r.lineTo(256,c),r.stroke();const l=new $e(s);return l.wrapS=Te,l.wrapT=Te,l.repeat.set(e,n),l.colorSpace=Se,l.anisotropy=4,l}function S0(){const t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const s=i/256*Math.PI*2,r=n/256*Math.PI*2,a=Math.cos(s*3+r*2)*.35+Math.cos(s*6-r*4)*.22+Math.sin(s*10+r*7)*.12,l=Math.sin(r*4+s*2)*.35+Math.cos(r*7+s*5)*.22+Math.cos(r*11-s*6)*.12,c=-a*.5,h=-l*.5,d=1,u=Math.hypot(c,h,d),f=(n*256+i)*4;t[f]=Math.round((c/u*.5+.5)*255),t[f+1]=Math.round((h/u*.5+.5)*255),t[f+2]=Math.round((d/u*.5+.5)*255),t[f+3]=255}const e=new mh(t,256,256,Ke);return e.wrapS=Te,e.wrapT=Te,e.repeat.set(28,28),e.needsUpdate=!0,e}function _r(o,t,e,n){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d"),r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256);for(let h=0;h<42;h++){const d=h*37%256,u=24+h*53%70;s.fillStyle=h%2===0?"rgba(0,0,0,0.055)":"rgba(255,255,255,0.05)",s.fillRect(d,0,5+h%6,u),s.fillRect((d+19)%256,128,4,u)}if(a.fillStyle="#000000",a.fillRect(0,0,256,256),n==="glass"){s.fillStyle=t,s.fillRect(4,4,248,248),s.strokeStyle="#94a3b8",s.lineWidth=3;for(let h=0;h<=256;h+=32)s.beginPath(),s.moveTo(h,0),s.lineTo(h,256),s.stroke();for(let h=0;h<=256;h+=48)s.beginPath(),s.moveTo(0,h),s.lineTo(256,h),s.stroke();s.fillStyle=e,s.fillRect(36,12,54,232),s.fillRect(160,48,48,160),a.fillStyle=e,a.fillRect(36,12,54,232),a.fillRect(160,48,48,160),a.fillStyle="#38bdf8",a.fillRect(96,24,52,90),a.fillRect(16,110,60,100)}else if(n==="indian_society")for(let g=0;g<5;g++){s.fillStyle="rgba(0,0,0,0.16)",s.fillRect(0,g*51.2,256,4);for(let _=0;_<4;_++){const m=_*64+7,p=g*51.2+8,x=50,M=51.2-14;s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(m-2,p-3,x+4,4),s.fillStyle="#1e293b",s.fillRect(m,p,x,M*.72);const v=(g*7+_*5)%3!==0,T=(g+_)%2===0?e:"#e0f2fe";s.fillStyle=v?T:t,s.fillRect(m+3,p+3,x-6,M*.72-6),s.fillStyle="#0f172a",s.fillRect(m+x/2-1,p,2,M*.72),s.fillStyle="rgba(15, 23, 42, 0.55)";for(let A=p+5;A<p+M*.7;A+=5)s.fillRect(m+2,A,x-4,1);s.fillStyle="rgba(30, 41, 59, 0.25)",s.fillRect(m-1,p+M*.72,x+2,M*.28),s.fillStyle="#334155",s.fillRect(m-1,p+M*.72,x+2,2),(g*3+_)%4===1&&(s.fillStyle="#e2e8f0",s.fillRect(m+x-13,p+M*.75,11,8),s.fillStyle="#475569",s.fillRect(m+x-11,p+M*.77,6,5)),(g*5+_*2)%7===0&&(s.fillStyle=_%2===0?"#ea580c":"#0284c7",s.fillRect(m+5,p+M*.75,10,9)),v&&(a.fillStyle=T,a.fillRect(m+3,p+3,x-6,M*.72-6))}}else if(n==="slum"){s.fillStyle="#451a03";for(let h=0;h<256;h+=16)s.fillRect(0,h,256,3);s.fillStyle="#1d4ed8",s.fillRect(12,18,64,48),s.fillRect(140,110,80,52),s.fillStyle="#78350f",s.fillRect(80,40,70,75),s.fillRect(20,150,90,80),s.fillStyle="#1c1917",s.fillRect(170,40,40,40),s.fillStyle="#fef08a",s.fillRect(175,45,12,12),a.fillStyle="#f59e0b",a.fillRect(170,40,40,40),a.fillStyle="#fef08a",a.fillRect(175,45,12,12)}else for(let m=0;m<4;m++){s.fillStyle="rgba(0,0,0,0.14)",s.fillRect(0,m*64,256,4);for(let p=0;p<4;p++){const x=p*64+7,M=m*64+16*.5,v=50,E=48;s.fillStyle="#3f2e21",s.fillRect(x-3,M-3,v+6,E+6);const T=(m*5+p*3)%2===0;s.fillStyle=T?e:t,s.fillRect(x,M,v,E),s.fillStyle="#78350f",s.fillRect(x-2,M-4,v+4,4),s.fillRect(x+v/2-1,M,2,E),T&&(a.fillStyle=e,a.fillRect(x,M,v,E))}}const l=new $e(i);l.wrapS=Te,l.wrapT=Te,l.colorSpace=Se,l.anisotropy=4;const c=new $e(r);return c.wrapS=Te,c.wrapT=Te,{map:l,emissiveMap:c}}function xr(o,t,e,n,i,s,r,a,l,c,h,d,u){const f=jn(a,l,c,h),g=new R(new oe(d,u),new Bt({map:f})),_=.34;r==="S"?g.position.set(t,s,e+i/2+_):r==="N"?(g.position.set(t,s,e-i/2-_),g.rotation.y=Math.PI):r==="E"?(g.position.set(t+n/2+_,s,e),g.rotation.y=Math.PI/2):(g.position.set(t-n/2-_,s,e),g.rotation.y=-Math.PI/2),o.add(g)}function bs(o,t,e,n){const{x:i,z:s,w:r,d:a,h:l,floors:c}=o,h=_r(o.wallColor,o.winColor??"#1e293b",o.litColor??"#fde68a",o.style??"indian_society"),d=Math.max(1,Math.round(r/9));h.map.repeat.set(d,1),h.emissiveMap.repeat.set(d,1);const u=new H({map:h.map,emissiveMap:h.emissiveMap,emissive:new Ct(16777215),emissiveIntensity:.9,roughness:.85});n.push(u);const f=new R(new q(r,l,a),u);f.position.set(i,l/2+.2,s),f.castShadow=!0,f.receiveShadow=!0,t.add(f);const g=new H({color:o.trimColor??14078929,roughness:.88}),_=new R(new q(r+.35,1,a+.35),g);_.position.set(i,.7,s),_.receiveShadow=!0,t.add(_);const m=l/c,p=new H({color:3359061,roughness:.7,metalness:.3});for(let z=1;z<c;z++){const Z=.2+z*m,K=new R(new q(r+.56,.22,a+.56),g);K.position.set(i,Z,s),K.castShadow=!0,K.receiveShadow=!0,t.add(K);const W=new R(new q(r+.58,.14,a+.58),p);W.position.set(i,Z+.42,s),t.add(W)}const x=l+.2,M=.95,v=.4,E=new R(new q(r+.4,M,v),g);E.position.set(i,x+M/2,s-a/2),E.castShadow=!0,t.add(E);const T=new R(new q(r+.4,M,v),g);T.position.set(i,x+M/2,s+a/2),T.castShadow=!0,t.add(T);const A=new R(new q(v,M,a),g);A.position.set(i-r/2,x+M/2,s),A.castShadow=!0,t.add(A);const P=new R(new q(v,M,a),g);P.position.set(i+r/2,x+M/2,s),P.castShadow=!0,t.add(P);const w=new R(new q(Math.min(4.2,r*.25),2.5,Math.min(4.2,a*.25)),new H({color:o.wallColor,roughness:.88}));w.position.set(i-r*.18,x+1.25,s-a*.18),w.castShadow=!0,t.add(w);const S=new H({color:1579035,roughness:.55,metalness:.1}),L=new H({color:165063,roughness:.55});for(let z=0;z<2;z++){const Z=i+r*.22-z*2.1,K=s+a*.16,W=new R(new q(1.3,.5,1.3),g);W.position.set(Z,x+.25,K),t.add(W);const et=new R(new zt(.62,.62,1.45,12),z===0?S:L);et.position.set(Z,x+1.22,K),et.castShadow=!0,t.add(et)}const k=new H({color:15857145,roughness:.45,side:Ee});for(const z of[-r*.28,r*.3]){const Z=new R(new zt(.55,.1,.22,10),k);Z.position.set(i+z,x+1.2,s+a*.36),Z.rotation.x=Math.PI*.32,t.add(Z)}if(xr(t,i,s,r,a,Math.min(l-1.2,6.2),o.societySign.side,o.societySign.title,o.societySign.subtitle,o.societySign.bg,o.societySign.fg,Math.min(r-2.5,12.5),2.2),o.shopSign){xr(t,i,s,r,a,3.55,o.shopSign.side,o.shopSign.title,o.shopSign.subtitle,o.shopSign.bg,o.shopSign.fg,Math.min(r-3,11.2),1.9);const z=new H({color:o.shopSign.awningColor,roughness:.72});let Z=Math.min(r-2.5,12),K=2,W=i,et=s;o.shopSign.side==="S"?et=s+a/2+1:o.shopSign.side==="N"?et=s-a/2-1:o.shopSign.side==="E"?(Z=2,K=Math.min(a-2.5,12),W=i+r/2+1):(Z=2,K=Math.min(a-2.5,12),W=i-r/2-1);const Y=new R(new q(Z,.22,K),z);Y.position.set(W,2.35,et),Y.castShadow=!0,t.add(Y)}e.push({id:o.id,minX:i-r/2,maxX:i+r/2,minZ:s-a/2,maxZ:s+a/2,height:l,kind:"building"})}function nl(o,t){const e=new At;e.position.set(o,0,t);const n=new H({color:8147768,roughness:.9}),i=new H({color:3046706,roughness:.75,side:Ee}),s=new R(new zt(.22,.36,7.2,7),n);s.position.y=3.6,s.rotation.z=(Math.random()-.5)*.15,s.castShadow=!0,e.add(s);for(let r=0;r<7;r++){const a=r/7*Math.PI*2,l=new R(new Xe(.95,3.4,4),i);l.position.set(Math.cos(a)*1.2,7.1,Math.sin(a)*1.2),l.rotation.z=-Math.cos(a)*1.15,l.rotation.x=Math.sin(a)*1.15,l.castShadow=!0,e.add(l)}return e}function Ao(o,t,e=1,n=1409085){const i=new At;i.position.set(o,0,t),i.scale.setScalar(e);const s=new H({color:4528643,roughness:.95}),r=new R(new zt(.32,.48,4.8,7),s);r.position.y=2.4,r.rotation.z=(Math.random()-.5)*.12,r.castShadow=!0,i.add(r);const a=new H({color:n,roughness:.85}),l=[{x:0,y:5.2,z:0,r:2.4},{x:-1.2,y:4.8,z:.8,r:1.8},{x:1.1,y:4.9,z:-.7,r:1.9},{x:.6,y:6.1,z:.6,r:1.7}];for(const c of l){const h=new R(new Di(c.r,1),a);h.position.set(c.x,c.y,c.z),h.castShadow=!0,i.add(h)}return i}function w0(o,t,e,n){const i=new At;i.position.set(t,0,e),i.rotation.y=n;const s=new H({color:7877903,roughness:.9}),r=new R(new q(2.4,.22,1.4),s);r.position.y=1,r.castShadow=!0,i.add(r);const a=new H({color:2696484,roughness:.7});for(const[v,E]of[[-1,-.55],[1,-.55],[-1,.55],[1,.55]]){const T=new R(new zt(.04,.04,.95,6),a);T.position.set(v,.48,E),i.add(T)}const l=new H({color:1841431,roughness:.8});for(const v of[-.9,.9]){const E=new R(new zt(.42,.42,.12,12),l);E.rotation.z=Math.PI/2,E.position.set(v,.42,0),i.add(E)}const c=new At;c.position.set(0,0,-1.05);const h=new H({color:14251782,roughness:.8}),d=new R(new q(.45,.95,.3),h);d.position.y=.48,c.add(d);const u=new H({color:16317180,roughness:.8}),f=new R(new q(.5,.75,.35),u);f.position.y=1.32,c.add(f);const g=new H({color:10576391,roughness:.8}),_=new R(new ue(.18,8,8),g);_.position.y=1.85,c.add(_);const m=new H({color:16777215,roughness:.8}),p=new R(new q(.24,.12,.3),m);p.position.y=2,c.add(p),i.add(c);let x="STREET VENDOR";if(o==="coconut"){x="NARIYAL PANI (TENDER COCONUT)";const v=new H({color:6660877,roughness:.6});for(let P=0;P<3;P++)for(let w=-.9;w<=.9-P*.45;w+=.5){const S=new R(new ue(.18,7,7),v);S.position.set(w,1.22+P*.28,(Math.random()-.5)*.25),S.castShadow=!0,i.add(S)}const E=new R(new zt(.22,.26,.38,8),s);E.position.set(.7,1.22,.1),i.add(E);const T=jn("FRESH NARIYAL PANI","SWEET COCONUT WATER ₹40","#15803d","#fef08a"),A=new R(new oe(1.8,.45),new Bt({map:T}));A.position.set(0,.65,.72),i.add(A)}else if(o==="bhutta"){x="GARAM BHUTTA (ROASTED CORN)";const v=new R(new zt(.38,.32,.42,10),new H({color:2565930,roughness:.8}));v.position.set(-.4,1.3,0),i.add(v);const E=new R(new zt(.35,.35,.05,10),new Bt({color:16347926}));E.position.set(-.4,1.48,0),i.add(E);const T=new H({color:15381256,roughness:.7});for(let w=0;w<4;w++){const S=new R(new zt(.06,.06,.38,6),T);S.rotation.z=Math.PI/2+(w-1.5)*.15,S.position.set(-.4+(w-1.5)*.12,1.54,0),i.add(S)}const A=jn("GARAM BHUTTA","SPICY LEMON CORN ₹30","#c2410c","#fef08a"),P=new R(new oe(1.8,.45),new Bt({map:A}));P.position.set(0,.65,.72),i.add(P)}else if(o==="chai"){x="CUTTING CHAI TAPRI";const v=new R(new zt(.2,.25,.45,8),new H({color:14251782,metalness:.8,roughness:.3}));v.position.set(-.5,1.32,0),i.add(v);const E=new H({color:14742270,roughness:.2,transparent:!0,opacity:.85});for(let w=.1;w<=.6;w+=.25)for(let S=-.2;S<=.2;S+=.25){const L=new R(new zt(.05,.04,.14,6),E);L.position.set(w,1.18,S),i.add(L)}const T=new R(new q(.5,.48,.5),new H({color:2450411,roughness:.6}));T.position.set(1.4,.24,.4),i.add(T);const A=jn("SPECIAL CUTTING CHAI","MASALA TEA & BISCUITS ₹10","#78350f","#fde047"),P=new R(new oe(1.8,.45),new Bt({map:A}));P.position.set(0,.65,.72),i.add(P)}else{x="CHANA CHOR GARAM & CHAAT";const v=new R(new zt(.04,.04,2.2,6),a);v.position.set(0,2,0),i.add(v);const E=new R(new Xe(1.5,.5,10),new H({color:15680580,roughness:.7}));E.position.set(0,2.9,0),i.add(E);const T=new H({color:16436245,roughness:.4});for(let w=-.6;w<=.6;w+=.4){const S=new R(new zt(.1,.1,.22,7),T);S.position.set(w,1.22,.2),i.add(S)}const A=jn("CHANA CHOR GARAM","CRUNCHY BOMBAY CHAAT ₹25","#b91c1c","#fef08a"),P=new R(new oe(1.8,.45),new Bt({map:A}));P.position.set(0,.65,.72),i.add(P)}const M={id:`vendor-${o}-${Math.round(t)}-${Math.round(e)}`,minX:t-1.4,maxX:t+1.4,minZ:e-1.4,maxZ:e+1.4,height:2.2,kind:"prop"};return{group:i,label:x,collider:M}}function y0(o,t,e,n){const i=new At;i.position.set(o,0,t),i.rotation.y=e;const s=new H({color:14427686,roughness:.5,metalness:.35}),r=new H({color:6583435,roughness:.4,metalness:.7}),a=new R(new q(3.8,.16,1.4),s);a.position.set(0,2.55,0),a.castShadow=!0,i.add(a);for(const f of[-1.6,1.6]){const g=new R(new zt(.06,.06,2.55,8),r);g.position.set(f,1.28,-.45),g.castShadow=!0,i.add(g)}const l=new R(new q(3.2,1.4,.08),r);l.position.set(0,1.45,-.48),i.add(l);const c=new R(new q(2.6,.1,.45),r);c.position.set(0,.55,-.15),i.add(c);const h=jn("BEST BUS STOP",n,"#b91c1c","#ffffff","#facc15"),d=new R(new oe(3.2,.55),new Bt({map:h}));d.position.set(0,2.85,.55),i.add(d);const u={id:`bus-stop-${Math.round(o)}-${Math.round(t)}`,minX:o-1.2,maxX:o+1.2,minZ:t-1.2,maxZ:t+1.2,height:2.8,kind:"prop"};return{group:i,collider:u}}function E0(o,t){const e=new At;e.position.set(o,0,t);const n=new H({color:16317180,roughness:.4}),i=new H({color:16347926,roughness:.6}),s=new H({color:16436245,metalness:.75,roughness:.3}),r=new R(new q(2.4,.5,2.4),n);r.position.y=.25,r.receiveShadow=!0,e.add(r);const a=new R(new q(1.5,1.4,1.5),n);a.position.y=1.2,a.castShadow=!0,e.add(a);const l=new R(new Xe(1.15,1.5,4),i);l.rotation.y=Math.PI/4,l.position.y=2.65,l.castShadow=!0,e.add(l);const c=new R(new ue(.18,8,8),s);c.position.y=3.48,e.add(c);const h=new R(new ue(.14,8,8),new Bt({color:16498468}));return h.position.set(0,1.15,.78),e.add(h),{group:e,collider:{id:`mandir-${Math.round(o)}-${Math.round(t)}`,minX:o-1.3,maxX:o+1.3,minZ:t-1.3,maxZ:t+1.3,height:3.5,kind:"prop"}}}function T0(){const o=new At,t=[],e=[],n=[],i=[],s={minX:-104,maxX:138,minZ:-138,maxZ:138},r=[{name:"MARINE DRIVE & PROMENADE",minX:-115,maxX:-60,minZ:-145,maxZ:20},{name:"CHOWPATTY BEACH",minX:-115,maxX:-60,minZ:20,maxZ:145},{name:"COLABA CAUSEWAY",minX:-60,maxX:0,minZ:-145,maxZ:0},{name:"DONGRI SLUMS & BAZAAR",minX:0,maxX:145,minZ:-145,maxZ:0},{name:"NARIMAN POINT DOWNTOWN",minX:-60,maxX:0,minZ:0,maxZ:145},{name:"BANDRA WEST",minX:0,maxX:145,minZ:0,maxZ:145}],a=S0(),l=new H({color:223649,roughness:.14,metalness:.78,normalMap:a,normalScale:new ut(.55,.55),envMapIntensity:1.35}),c=new R(new oe(800,800),l);c.rotation.x=-Math.PI/2,c.position.set(16,-.65,0),c.receiveShadow=!0,o.add(c);const h=_i("#d4b483",2,12,48),d=new H({map:h,roughness:.92}),u=new R(new oe(36,320),d);u.rotation.x=-Math.PI/2,u.position.set(-118,-.15,0),u.receiveShadow=!0,o.add(u);const f=new R(new oe(38,320),d);f.rotation.x=-Math.PI/2,f.position.set(154,-.15,0),f.receiveShadow=!0,o.add(f);const g=new R(new oe(320,38),d);g.rotation.x=-Math.PI/2,g.position.set(18,-.15,-154),g.receiveShadow=!0,o.add(g);const _=new R(new oe(320,38),d);_.rotation.x=-Math.PI/2,_.position.set(18,-.15,154),_.receiveShadow=!0,o.add(_);const m=[15680580,3900150,16436245,1096065];for(let D=-110;D<=110;D+=24){const ct=new At;ct.position.set(-114,0,D);const at=m[Math.abs(D)%m.length],C=new R(new Xe(1.4,.45,8),new H({color:at,roughness:.6}));C.position.y=1.9;const y=new R(new zt(.04,.04,2,6),new H({color:16317180}));y.position.y=1,ct.add(y),ct.add(C),o.add(ct)}const p=_i("#64748b",6,36,40),x=new R(new oe(242,276),new H({map:p,roughness:.92}));x.rotation.x=-Math.PI/2,x.position.set(18,-.04,0),x.receiveShadow=!0,o.add(x);const M=_i("#c2b29b",4,4,56),v=new R(new q(16,.35,280),new H({map:M,roughness:.88}));v.position.set(-99,.12,0),v.receiveShadow=!0,o.add(v);const E=new R(new q(1.6,1.25,280),new H({color:10265519,roughness:.85}));E.position.set(-106.2,.6,0),E.castShadow=!0,E.receiveShadow=!0,o.add(E),t.push({id:"seawall",minX:-108,maxX:-104,minZ:-145,maxZ:145,height:1.5,kind:"seawall"});const T=new H({color:6583435,roughness:.9});for(let D=-128;D<=128;D+=12){const ct=new R(new Di(1.3,0),T);ct.position.set(-108.8,0,D),ct.rotation.set(D*.25,D*.35,0),o.add(ct)}for(let D=-120;D<=120;D+=18)o.add(nl(-94,D));const A=M0(),P=new H({map:A.map,bumpMap:A.bumpMap,bumpScale:.04,roughness:.86,metalness:.06}),w=new Bt({color:16436245}),S=new Bt({color:16317180}),L=[-82,0,82],k=[-82,0,82],z=18,Z=276;for(const D of L){const ct=new R(new oe(z,Z),P);ct.rotation.x=-Math.PI/2,ct.position.set(D,.01,0),ct.receiveShadow=!0,o.add(ct),e.push({x:D-z/2,z:-Z/2,width:z,depth:Z});for(let at=-130;at<=130;at+=10){if(k.some(y=>Math.abs(at-y)<10))continue;const C=new R(new oe(.32,4.5),w);C.rotation.x=-Math.PI/2,C.position.set(D,.025,at),o.add(C)}}const K=P.clone(),W=A.map.clone();W.needsUpdate=!0,W.repeat.set(36,3),K.map=W;for(const D of k){const ct=new R(new oe(240,z),K);ct.rotation.x=-Math.PI/2,ct.position.set(22,.015,D),ct.receiveShadow=!0,o.add(ct),e.push({x:-98,z:D-z/2,width:240,depth:z});for(let at=-72;at<=132;at+=10){if(L.some(y=>Math.abs(at-y)<10))continue;const C=new R(new oe(4.5,.32),S);C.rotation.x=-Math.PI/2,C.position.set(at,.025,D),o.add(C)}}for(let D=-3;D<=3;D++){const ct=new R(new oe(1.4,3.8),S);ct.rotation.x=-Math.PI/2,ct.position.set(D*2.3,.03,-11.5),o.add(ct);const at=new R(new oe(1.4,3.8),S);at.rotation.x=-Math.PI/2,at.position.set(D*2.3,.03,11.5),o.add(at)}const et=new H({color:16436245,roughness:.7}),Y=new H({color:1579035,roughness:.8});for(let D=-66;D<=66;D+=4){if(Math.abs(D)<12)continue;const ct=Math.floor((D+100)/4)%2===0?et:Y;for(const at of[-9.4,9.4]){const C=new R(new q(.45,.14,3.8),ct);C.position.set(at,.07,D),o.add(C)}}const ht=new R(new q(62,.28,62),new H({map:_i("#475569",5,10,10),roughness:.85}));ht.position.set(-41,.14,41),ht.receiveShadow=!0,o.add(ht);const xt=[{id:"tower-air-india",x:-56,z:26,w:19,d:19,h:78,wallColor:"#0284c7",winColor:"#0369a1",litColor:"#e0f2fe",spireHeight:12,nameSign:"AIR INDIA TOWER"},{id:"tower-express",x:-56,z:56,w:20,d:18,h:66,wallColor:"#334155",winColor:"#38bdf8",litColor:"#ffffff",spireHeight:9,nameSign:"EXPRESS TOWERS"},{id:"tower-oberoi",x:-26,z:56,w:18,d:20,h:72,wallColor:"#0f172a",winColor:"#0ea5e9",litColor:"#fef08a",antenna:!0,hasHelipad:!0,nameSign:"THE TRIDENT NARIMAN"}];for(const D of xt){const ct=_r(D.wallColor,D.winColor,D.litColor,"glass"),at=Math.round(D.w/4),C=Math.round(D.h/7);ct.map.repeat.set(at,C),ct.emissiveMap.repeat.set(at,C);const y=new H({map:ct.map,emissiveMap:ct.emissiveMap,emissive:new Ct(16777215),emissiveIntensity:.9,metalness:.82,roughness:.16,envMapIntensity:1.4});n.push(y);const V=new R(new q(D.w,D.h,D.d),y);V.position.set(D.x,D.h/2+.2,D.z),V.castShadow=!0,V.receiveShadow=!0,o.add(V);const Q=new R(new q(D.w-1,3.5,D.d-1),new H({color:165063,metalness:.85,roughness:.18}));if(Q.position.set(D.x,D.h+1.8,D.z),Q.castShadow=!0,o.add(Q),D.spireHeight){const tt=new R(new Xe(1.2,D.spireHeight,8),new H({color:14870768,metalness:.9,roughness:.2}));tt.position.set(D.x,D.h+3.5+D.spireHeight/2,D.z),o.add(tt);const j=new R(new ue(.35,8,8),new Bt({color:15680580}));j.position.set(D.x,D.h+3.5+D.spireHeight+.35,D.z),o.add(j)}if(D.antenna){const tt=new R(new zt(.18,.28,12,6),new H({color:9741240,metalness:.9}));tt.position.set(D.x,D.h+9,D.z),o.add(tt);const j=new R(new ue(.35,8,8),new Bt({color:15680580}));j.position.set(D.x,D.h+15,D.z),o.add(j)}if(D.hasHelipad){const tt=new R(new oe(11,11),new Bt({color:16436245}));tt.rotation.x=-Math.PI/2,tt.position.set(D.x,D.h+3.6,D.z),o.add(tt)}D.nameSign&&xr(o,D.x,D.z,D.w,D.d,4.2,"N",D.nameSign,"NARIMAN POINT • DOWNTOWN","#0f172a","#38bdf8",Math.min(D.w-2,14),2.4),t.push({id:D.id,minX:D.x-D.w/2,maxX:D.x+D.w/2,minZ:D.z-D.d/2,maxZ:D.z+D.d/2,height:D.h,kind:"building"})}bs({id:"nariman-samudra-chs",x:-26,z:26,w:20,d:20,h:17.5,floors:5,wallColor:"#f3e8d2",trimColor:12759707,societySign:{title:"SAMUDRA DARSHAN C.H.S.",subtitle:"5 FLOORS • NARIMAN POINT • EST 1986",bg:"#1e3a5f",fg:"#ffffff",side:"N"}},o,t,n);const bt=new R(new q(62,.18,62),new H({color:7893356,roughness:.96}));bt.position.set(41,.09,-41),bt.receiveShadow=!0,o.add(bt);const it=jn("DONGRI BAZAAR","FISH WHARF • CHAWLS • NAKA","#451a03","#facc15"),Ft=new R(new oe(16,2.8),new Bt({map:it}));Ft.position.set(16,5.2,-12),o.add(Ft);const J=[{id:"dongri-1",x:22,z:-58,w:9,d:8,h:6.5,tint:"#b45309",roofTarp:1920728,angle:.05},{id:"dongri-2",x:33,z:-58,w:10,d:9,h:7.2,tint:"#78350f",roofTarp:2450411,angle:-.08},{id:"dongri-3",x:45,z:-58,w:8,d:8,h:5.8,tint:"#92400e",roofTarp:165063,angle:.12},{id:"dongri-4",x:57,z:-58,w:10,d:8,h:7.5,tint:"#a16207",roofTarp:366185,angle:-.06},{id:"dongri-5",x:22,z:-43,w:8,d:9,h:7,tint:"#713f12",roofTarp:1981066,angle:-.1},{id:"dongri-6",x:33,z:-43,w:9,d:8,h:6.2,tint:"#854d0e",roofTarp:14251782,angle:.08},{id:"dongri-7",x:45,z:-43,w:9,d:9,h:8,tint:"#451a03",roofTarp:2450411,angle:-.04},{id:"dongri-8",x:57,z:-43,w:8,d:8,h:6.4,tint:"#78350f",roofTarp:1409085,angle:.15},{id:"dongri-9",x:22,z:-27,w:9,d:8,h:6.8,tint:"#a16207",roofTarp:1920728,angle:.08},{id:"dongri-10",x:33,z:-27,w:8,d:9,h:7.4,tint:"#713f12",roofTarp:11817737,angle:-.12},{id:"dongri-11",x:45,z:-27,w:10,d:8,h:5.9,tint:"#854d0e",roofTarp:2450411,angle:.04},{id:"dongri-12",x:57,z:-27,w:8,d:8,h:7.1,tint:"#451a03",roofTarp:165063,angle:-.07}];for(const D of J){const ct=new At;ct.position.set(D.x,.2,D.z),ct.rotation.y=D.angle;const at=_r(D.tint,"#0f172a","#fef08a","slum"),C=new H({map:at.map,emissiveMap:at.emissiveMap,emissive:new Ct(16777215),emissiveIntensity:.9,roughness:.95});n.push(C);const y=new R(new q(D.w,D.h,D.d),C);y.position.y=D.h/2,y.castShadow=!0,y.receiveShadow=!0,ct.add(y);const V=new H({color:D.roofTarp,roughness:.7,side:Ee}),Q=new R(new q(D.w+.8,.22,D.d+.8),V);Q.position.set(0,D.h+.2,0),Q.rotation.x=.08,Q.rotation.z=(Math.random()-.5)*.08,Q.castShadow=!0,ct.add(Q);const tt=new R(new Bs(.65,.2,8,12),new H({color:1579035,roughness:.9}));tt.rotation.x=Math.PI/2,tt.position.set((Math.random()-.5)*(D.w*.4),D.h+.45,(Math.random()-.5)*(D.d*.4)),ct.add(tt),o.add(ct),t.push({id:D.id,minX:D.x-D.w/2,maxX:D.x+D.w/2,minZ:D.z-D.d/2,maxZ:D.z+D.d/2,height:D.h,kind:"building"})}const st=new R(new q(62,.22,62),new H({map:_i("#94a3b8",5,10,10),roughness:.9}));st.position.set(-41,.11,-41),st.receiveShadow=!0,o.add(st);const vt=[{id:"colaba-leopold",x:-57,z:-57,w:22,d:22,h:16.5,floors:5,wallColor:"#e9d8a6",trimColor:11836531,style:"colonial",societySign:{title:"NAVRANG MANSION C.H.S.",subtitle:"5 FLOORS • COLABA CAUSEWAY",bg:"#451a03",fg:"#fef08a",side:"S"},shopSign:{title:"LEOPOLD CAFE",subtitle:"COLABA • EST 1871",bg:"#7f1d1d",fg:"#ffffff",side:"S",awningColor:12131356}},{id:"colaba-hotel",x:-25,z:-57,w:22,d:22,h:17.5,floors:5,wallColor:"#df8c6c",trimColor:15194313,style:"colonial",societySign:{title:"LAXMI NIWAS C.H.S. LTD.",subtitle:"HERITAGE WING • 5 FLOORS",bg:"#7c2d12",fg:"#fde68a",side:"E"}},{id:"colaba-vadapav",x:-57,z:-25,w:22,d:22,h:14.5,floors:4,wallColor:"#f3e8d2",trimColor:14075826,style:"indian_society",societySign:{title:"SEAGULL APARTMENTS C.H.S.",subtitle:"4 FLOORS • COLABA WEST",bg:"#1e3a5f",fg:"#ffffff",side:"S"},shopSign:{title:"SHARMA VADA PAV",subtitle:"GARAM CHAI & SNACKS",bg:"#065f46",fg:"#ffffff",side:"S",awningColor:14251782}},{id:"colaba-arcade",x:-25,z:-25,w:22,d:22,h:16,floors:5,wallColor:"#d9e2ec",trimColor:9741240,style:"indian_society",societySign:{title:"SAHYADRI CO-OP SOCIETY",subtitle:"5 FLOORS • A & B WING • COLABA",bg:"#0f172a",fg:"#fde047",side:"E"}}];for(const D of vt)bs(D,o,t,n);const lt=new R(new q(62,.22,62),new H({map:_i("#94a3b8",5,10,10),roughness:.9}));lt.position.set(41,.11,41),lt.receiveShadow=!0,o.add(lt);const Rt=[{id:"bandra-bakery",x:22,z:25,w:16,d:18,h:15.5,floors:4,wallColor:"#f4ccb4",trimColor:15194313,style:"indian_society",societySign:{title:"SHREE GANESH C.H.S.",subtitle:"4 FLOORS • PALI HILL BANDRA",bg:"#7c2d12",fg:"#fef08a",side:"N"},shopSign:{title:"BANDRA BAKERY",subtitle:"PAV • BUN MASKA • BISCUITS",bg:"#831843",fg:"#ffffff",side:"S",awningColor:12456508}},{id:"bandra-apts",x:57,z:25,w:22,d:22,h:18,floors:5,wallColor:"#f5e1a4",trimColor:14075826,style:"indian_society",societySign:{title:"GOKULDHAM CO-OP SOCIETY",subtitle:"5 FLOORS • B-WING • BANDRA WEST",bg:"#15803d",fg:"#fef08a",side:"N"}},{id:"bandra-medical",x:25,z:57,w:21,d:21,h:14.5,floors:4,wallColor:"#cde2d8",trimColor:9741240,style:"indian_society",societySign:{title:"AASHIRWAD PALACE C.H.S.",subtitle:"4 FLOORS • MUMBAI-400050",bg:"#1e3a8a",fg:"#ffffff",side:"W"},shopSign:{title:"MUMBAI MEDICAL",subtitle:"24 HRS CHEMIST & DRUGS",bg:"#047857",fg:"#ffffff",side:"S",awningColor:366185}},{id:"bandra-mall",x:57,z:57,w:22,d:22,h:17.5,floors:5,wallColor:"#e4d4d8",trimColor:13358561,style:"indian_society",societySign:{title:"OM SAI KRIPA APARTMENTS",subtitle:"5 FLOORS • BANDRA WEST C.H.S.",bg:"#581c87",fg:"#fef08a",side:"N"}}];for(const D of Rt)bs(D,o,t,n);const Zt=[{id:"north-w",x:-41,z:-118,w:22,d:24,h:16.5,floors:5,wallColor:"#eadbc8",trimColor:12363918,societySign:{title:"MATOSHREE SADAN C.H.S.",subtitle:"5 FLOORS • NORTH COLABA",bg:"#9a3412",fg:"#fef08a",side:"S"}},{id:"north-e",x:41,z:-118,w:24,d:24,h:14.5,floors:4,wallColor:"#e5a88b",trimColor:14078929,societySign:{title:"SHIV SHAKTI RESIDENCY",subtitle:"4 FLOORS • DONGRI HEIGHTS",bg:"#7f1d1d",fg:"#ffffff",side:"S"}},{id:"south-w",x:-41,z:118,w:24,d:24,h:17.5,floors:5,wallColor:"#dbe7f3",trimColor:9741240,societySign:{title:"MARINE VIEW CO-OP SOCIETY",subtitle:"5 FLOORS • NARIMAN SOUTH",bg:"#0f172a",fg:"#38bdf8",side:"N"}},{id:"south-e",x:41,z:118,w:24,d:24,h:15,floors:4,wallColor:"#f6e7c1",trimColor:12759707,societySign:{title:"MANGAL MURTI C.H.S. LTD.",subtitle:"4 FLOORS • SOUTH BANDRA",bg:"#166534",fg:"#fef08a",side:"N"}},{id:"east-n",x:118,z:-41,w:24,d:24,h:14,floors:4,wallColor:"#d9a074",trimColor:7893356,societySign:{title:"SANGAM NAGAR CHAWL C.H.S.",subtitle:"4 FLOORS • EAST BAZAAR",bg:"#451a03",fg:"#facc15",side:"W"}},{id:"east-s",x:118,z:41,w:24,d:24,h:17,floors:5,wallColor:"#e9d5e8",trimColor:9741240,societySign:{title:"VASANT VIHAR APARTMENTS",subtitle:"5 FLOORS • BANDRA EAST",bg:"#1e3a5f",fg:"#fef9c3",side:"W"}}];for(const D of Zt)bs(D,o,t,n);for(let D=-120;D<=120;D+=24){if(Math.abs(D)<14)continue;o.add(nl(-102,D));const ct=Math.abs(D)%48===0?10033947:1409085;o.add(Ao(-78,D,1.05,ct))}const It=[[-68,-45],[-68,-15],[-68,15],[-14,-68],[-14,-40],[-14,-18]];for(const[D,ct]of It)o.add(Ao(D,ct,.95,1467700));const de=[[14,-68],[14,-45],[14,-18],[68,-68],[68,-35],[68,-12],[14,18],[14,45],[14,68],[68,18],[68,48],[68,70],[-68,45],[-68,70],[-14,45],[-14,70]];for(const[D,ct]of de)o.add(Ao(D,ct,1,1409085));const ae=[],Yt=[{type:"coconut",x:-92,z:42,yaw:-Math.PI/2},{type:"bhutta",x:-92,z:12,yaw:-Math.PI/2},{type:"coconut",x:-92,z:-45,yaw:-Math.PI/2},{type:"chai",x:15,z:-25,yaw:Math.PI/2},{type:"chai",x:-38,z:-46,yaw:0},{type:"chaat",x:28,z:15,yaw:Math.PI},{type:"chaat",x:-35,z:15,yaw:0}];for(const D of Yt){const ct=w0(D.type,D.x,D.z,D.yaw);o.add(ct.group),t.push(ct.collider),ae.push({name:ct.label,position:new I(D.x,0,D.z),type:D.type})}const U=[{x:-93,z:-30,yaw:Math.PI/2,name:"MARINE DRIVE • ROUTE 101"},{x:11.5,z:36,yaw:-Math.PI/2,name:"BANDRA WEST • ROUTE 211"},{x:-11.5,z:-30,yaw:Math.PI/2,name:"COLABA DEPOT • ROUTE 1"}];for(const D of U){const ct=y0(D.x,D.z,D.yaw,D.name);o.add(ct.group),t.push(ct.collider)}const Ue=E0(-11.8,-56);o.add(Ue.group),t.push(Ue.collider);const qt=[];function Ht(D,ct,at){const C=new At;C.position.set(D,0,ct);const y=new R(new zt(.12,.16,6.2,6),new H({color:3359061}));y.position.y=3.1,C.add(y);const V=new R(new q(1.6,.12,.12),new H({color:3359061}));V.position.set(at*.6,6.1,0),C.add(V);const Q=new H({color:16777215,emissive:0,roughness:.2}),tt=new R(new ue(.24,8,8),Q);tt.position.set(at*1.2,5.9,0),C.add(tt),qt.push(tt),o.add(C);const j=new Bt({map:v0(),transparent:!0,opacity:0,depthWrite:!1,blending:Qn}),Tt=new R(new oe(16,16),j);Tt.rotation.x=-Math.PI/2,Tt.position.set(D+at*1.2,.04,ct),o.add(Tt),i.push(Tt)}for(let D=-120;D<=120;D+=24)Math.abs(D)<12||(Ht(-10,D,1),Ht(10,D,-1));for(let D=-120;D<=120;D+=18)Ht(-92,D,1);for(let D=-80;D<=120;D+=32)Math.abs(D)<16||(Ht(D,-10,1),Ht(D,10,-1));return{group:o,colliders:t,roads:e,districts:r,worldBounds:s,waterMesh:c,waterNormalMap:a,streetlightBulbs:qt,streetGroundLightPools:i,buildingMaterials:n,vendorStalls:ae}}const _n=class _n{constructor(t){N(this,"elapsedGameSeconds",60);N(this,"cloudsGroup",new At);N(this,"starfield");N(this,"moonLight");N(this,"moonGroup");N(this,"activePlane",null);N(this,"nextPlaneTimer",25);N(this,"skyDome");N(this,"skyMat");N(this,"cloudMat");this.skyMat=new Pe({side:Le,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:new Ct(1920728)},uHorizonColor:{value:new Ct(12248829)},uSunDir:{value:new I(.4,.7,.4).normalize()},uSunColor:{value:new Ct(16776171)},uSunStrength:{value:1}},vertexShader:`
        varying vec3 vLocalDir;
        void main() {
          vLocalDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunStrength;
        varying vec3 vLocalDir;
        void main() {
          float h = clamp(vLocalDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.52));
          float sunDot = max(dot(normalize(vLocalDir), normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 12.0) * 0.38 * uSunStrength;
          float core = smoothstep(0.9975, 0.9994, sunDot) * 1.45 * uSunStrength;
          col += uSunColor * (halo + core);
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyDome=new R(new ue(430,32,20),this.skyMat),t.add(this.skyDome);const e=1400,n=new be,i=new Float32Array(e*3);for(let a=0;a<e;a++){const l=Math.random(),c=Math.random(),h=l*2*Math.PI,d=Math.acos(2*c-1)*.5,u=380+Math.random()*40;i[a*3]=u*Math.sin(d)*Math.cos(h),i[a*3+1]=Math.max(25,u*Math.cos(d)),i[a*3+2]=u*Math.sin(d)*Math.sin(h)}n.setAttribute("position",new on(i,3));const s=new Ol({color:16777215,size:1.8,transparent:!0,opacity:0,depthWrite:!1});this.starfield=new xh(n,s),t.add(this.starfield),this.moonLight=new Wl(10859772,0),this.moonLight.position.set(-50,70,-40),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=10,this.moonLight.shadow.camera.far=350;const r=65;this.moonLight.shadow.camera.left=-r,this.moonLight.shadow.camera.right=r,this.moonLight.shadow.camera.top=r,this.moonLight.shadow.camera.bottom=-r,this.moonLight.shadow.bias=-5e-4,t.add(this.moonLight),t.add(this.moonLight.target),this.moonGroup=this.buildMoonMesh(),t.add(this.moonGroup),this.cloudMat=new H({color:16777215,roughness:.95,transparent:!0,opacity:.88}),this.generateClouds(),t.add(this.cloudsGroup)}buildMoonMesh(){const t=new At,e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#fefce8",n.fillRect(0,0,256,256),n.fillStyle="#94a3b8";const i=[{x:90,y:80,r:42},{x:155,y:70,r:35},{x:110,y:150,r:52},{x:175,y:145,r:44},{x:60,y:130,r:28}];for(const g of i)n.beginPath(),n.arc(g.x,g.y,g.r,0,Math.PI*2),n.fill();n.fillStyle="#64748b";for(let g=0;g<24;g++){const _=g*47%256,m=g*73%256;n.beginPath(),n.arc(_,m,5+g%5,0,Math.PI*2),n.fill()}const s=new $e(e),r=new Bt({map:s}),a=new R(new ue(9.5,24,24),r);t.add(a);const l=document.createElement("canvas");l.width=128,l.height=128;const c=l.getContext("2d"),h=c.createRadialGradient(64,64,28,64,64,64);h.addColorStop(0,"rgba(254, 252, 232, 0.7)"),h.addColorStop(.4,"rgba(147, 197, 253, 0.35)"),h.addColorStop(1,"rgba(147, 197, 253, 0)"),c.fillStyle=h,c.fillRect(0,0,128,128);const d=new $e(l),u=new Bt({map:d,transparent:!0,blending:Qn,depthWrite:!1}),f=new R(new oe(36,36),u);return t.add(f),t.visible=!1,t}generateClouds(){for(let t=0;t<20;t++){const e=new At,n=(Math.random()-.5)*500,i=80+Math.random()*35,s=(Math.random()-.5)*500;e.position.set(n,i,s);const r=5+Math.floor(Math.random()*3);for(let a=0;a<r;a++){const l=9+Math.random()*7,c=new R(new Di(l,1),this.cloudMat);c.position.set((Math.random()-.5)*24,(Math.random()-.5)*8,(Math.random()-.5)*18),c.scale.set(1.4,.7,1),e.add(c)}this.cloudsGroup.add(e)}}createAeroplaneMesh(){const t=new At,e=new H({color:16317180,roughness:.4}),n=new R(new zt(1.6,1.8,28,12),e);n.rotation.x=Math.PI/2,n.castShadow=!1,t.add(n);const i=new R(new Xe(1.6,4.5,12),e);i.rotation.x=-Math.PI/2,i.position.z=16.2,t.add(i);const s=new H({color:14870768,roughness:.45}),r=new R(new q(32,.45,6.5),s);r.position.set(0,-.2,2.5),r.rotation.y=.05,t.add(r);const a=new H({color:3359061,roughness:.6});for(const g of[-6.8,6.8]){const _=new R(new zt(.85,.85,4.2,10),a);_.rotation.x=Math.PI/2,_.position.set(g,-1.2,2),t.add(_)}const l=new R(new q(11,.35,3.2),s);l.position.set(0,.4,-12.5),t.add(l);const c=new H({color:14251782,roughness:.5}),h=new R(new q(.4,5.8,4.2),c);h.position.set(0,3.8,-12.2),h.rotation.x=.35,t.add(h);const d=new R(new ue(.35,6,6),new Bt({color:15680580}));d.position.set(-15.8,-.2,2.5),t.add(d);const u=new R(new ue(.35,6,6),new Bt({color:2278750}));u.position.set(15.8,-.2,2.5),t.add(u);const f=new R(new ue(.45,6,6),new Bt({color:16777215}));return f.position.set(0,6.8,-13.5),t.add(f),{group:t,strobe:f}}update(t,e,n,i,s,r,a,l,c){this.elapsedGameSeconds=(this.elapsedGameSeconds+t)%_n.TOTAL_CYCLE;const h=this.elapsedGameSeconds/_n.TOTAL_CYCLE,d=h<.5,u=h<.5?h/.5:(h-.5)/.5;let f,g;if(d){const it=360+u*720;f=Math.floor(it/60)%24,g=Math.floor(it%60)}else{const it=1080+u*720;f=Math.floor(it/60)%24,g=Math.floor(it%60)}const _=f.toString().padStart(2,"0"),m=g.toString().padStart(2,"0"),M=`${_}:${m} ${d?"☀️":"🌙"} ${d?"DAY":"NIGHT"}`,v=h*Math.PI*2,E=Math.sin(v),T=Math.cos(v),A=new Ct(1925031),P=new Ct(12379130),w=new Ct(3616931),S=new Ct(16486972),L=new Ct(198418),k=new Ct(1121336),z=new Ct(5195493),Z=new Ct(16622767),K=new Ct,W=new Ct;if(h<.08){const it=h/.08;K.copy(L).lerp(z,it*.7).lerp(A,it),W.copy(k).lerp(Z,it*.75).lerp(P,it)}else if(h<.42)K.copy(A),W.copy(P);else if(h<.5){const it=(h-.42)/.08;K.copy(A).lerp(w,it),W.copy(P).lerp(S,it)}else if(h<.58){const it=(h-.5)/.08;K.copy(w).lerp(L,it),W.copy(S).lerp(k,it)}else K.copy(L),W.copy(k);if(this.skyDome.position.set(l.x,0,l.z),this.skyMat.uniforms.uTopColor.value.copy(K),this.skyMat.uniforms.uHorizonColor.value.copy(W),this.skyMat.uniforms.uSunDir.value.set(T,Math.max(-.2,E),.45).normalize(),this.skyMat.uniforms.uSunStrength.value=Math.max(0,Math.min(1,E*3+.15)),this.skyMat.uniforms.uSunColor.value.setHex(h>.4&&h<.52?16628340:16776171),e.background=W.clone(),e.fog instanceof zs?(e.fog.color.copy(W),e.fog.density=d?.002:.0026):e.fog&&e.fog.color.copy(W),E>0){const it=Math.min(2.1,E*2.3);n.intensity=it,n.color.setHex(E<.35?16765597:16774885),n.position.set(l.x+T*85,Math.max(16,E*95),l.z+42),this.moonLight.intensity=0,this.moonGroup.visible=!1}else{n.intensity=0;const it=-E;this.moonGroup.visible=!0;const Ft=l.x-T*220,J=Math.max(45,it*190),st=l.z-110;this.moonGroup.position.set(Ft,J,st),this.moonGroup.children[1]&&this.moonGroup.children[1].lookAt(l.x,l.y,l.z),this.moonLight.intensity=Math.min(.9,it*1.2),this.moonLight.position.set(Ft,J,st),this.moonLight.target.position.set(l.x,0,l.z)}d?(i.color.setHex(14742270),i.groundColor.setHex(6583435),i.intensity=.78,e.environmentIntensity=.85):(i.color.setHex(6333946),i.groundColor.setHex(11817737),i.intensity=.68,e.environmentIntensity=.32);const et=Math.max(0,Math.min(1,(-E-.05)*2.2));this.starfield.material.opacity=et,this.starfield.position.set(l.x,0,l.z);const Y=!d||h>.46||h<.04;for(const it of s){const Ft=it.material;Ft&&(Ft.emissive.setHex(Y?16707722:0),Ft.emissiveIntensity=Y?1.6:0)}for(const it of r){const Ft=it.material;Ft&&(Ft.opacity=Y?.72:0)}const ht=Y?1.35:.05;for(const it of a)it.emissiveIntensity=ht;const xt=3.5;for(const it of this.cloudsGroup.children)it.position.x+=xt*t,it.position.x>260&&(it.position.x=-260,it.position.z=(Math.random()-.5)*450);if(d?this.cloudMat.color.setHex(h>.42?16639626:16777215):this.cloudMat.color.setHex(3359061),this.nextPlaneTimer-=t,this.nextPlaneTimer<=0&&!this.activePlane){const{group:it,strobe:Ft}=this.createAeroplaneMesh(),J=88+Math.random()*26,st=-220,vt=-140+(Math.random()-.5)*80,lt=220,Rt=140+(Math.random()-.5)*80;it.position.set(st,J,vt);const Zt=Math.atan2(lt-st,Rt-vt);it.rotation.y=Zt,e.add(it),this.activePlane={mesh:it,startX:st,startZ:vt,endX:lt,endZ:Rt,altitude:J,progress:0,speed:26+Math.random()*6,strobeTimer:0,strobeMesh:Ft,hasTriggeredSound:!1},this.nextPlaneTimer=50+Math.random()*35}if(this.activePlane){const it=this.activePlane,Ft=Math.hypot(it.endX-it.startX,it.endZ-it.startZ);it.progress+=it.speed*t/Ft;const J=it.startX+(it.endX-it.startX)*it.progress,st=it.startZ+(it.endZ-it.startZ)*it.progress;it.mesh.position.set(J,it.altitude,st),it.strobeTimer+=t*3,it.strobeMesh.visible=Math.floor(it.strobeTimer)%2===0,Math.hypot(J-l.x,st-l.z)<160&&!it.hasTriggeredSound&&(it.hasTriggeredSound=!0,c.playJetFlyover(.12)),it.progress>=1&&(e.remove(it.mesh),this.activePlane=null)}const bt=d?h>.42?.34:.24:.48;return{timeString:M,isNight:!d,bloomStrength:bt}}};N(_n,"DAY_DURATION",300),N(_n,"NIGHT_DURATION",300),N(_n,"TOTAL_CYCLE",_n.DAY_DURATION+_n.NIGHT_DURATION);let vr=_n;function b0(o){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="#9a3412",e.fillRect(0,0,256,64),e.strokeStyle="#fbbf24",e.lineWidth=4,e.strokeRect(3,3,250,58),e.fillStyle="#fef3c7",e.font='bold 24px "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(o,128,32);const n=new $e(t);return n.colorSpace=Se,n}function A0(){const o=new At,t=[],e=[],n=[{id:"stall-colaba",name:"Raju Vada Pav & Chai",x:-11.8,z:-11.8,rotY:Math.PI*.25},{id:"stall-marine",name:"Marine Drive Cutting Chai",x:-95.5,z:10,rotY:Math.PI*.5},{id:"stall-dadar",name:"Dadar Garam Samosa Cart",x:11.8,z:-11.8,rotY:-Math.PI*.25},{id:"stall-bandra",name:"Bandra Bhel Puri Corner",x:30.5,z:22.1,rotY:Math.PI*.75},{id:"stall-chowpatty",name:"Chowpatty Pav Bhaji",x:5.2,z:-65.3,rotY:Math.PI*.1},{id:"stall-colaba2",name:"Colaba Chaat & Masala",x:-45,z:-5,rotY:Math.PI*.3}],i=new H({color:11817737,roughness:.75}),s=new H({color:13948120,metalness:.6,roughness:.3}),r=new H({color:16347926,roughness:.65,side:Ee}),a=new H({color:16707722,emissive:16096779,emissiveIntensity:.9});for(const l of n){const c=new At;c.position.set(l.x,.2,l.z),c.rotation.y=l.rotY;const h=new R(new q(1.7,.95,1),i);h.position.y=.55,h.castShadow=!0,h.receiveShadow=!0,c.add(h);const d=new R(new q(1.8,.08,1.08),s);d.position.y=1.06,c.add(d);const u=new R(new zt(.16,.2,.34,10),s);u.position.set(-.45,1.27,0),c.add(u);const f=new R(new q(.55,.08,.45),new H({color:16436245,roughness:.6}));f.position.set(.32,1.14,.05),c.add(f);const g=new R(new oe(1.5,.38),new Bt({map:b0(l.name.toUpperCase())}));g.position.set(0,.62,.52),c.add(g);const _=new R(new zt(.04,.04,2.3,6),s);_.position.set(0,1.85,-.2),c.add(_);const m=new R(new Xe(1.45,.55,8),r);m.position.set(0,3.05,-.2),m.castShadow=!0,c.add(m);const p=new R(new ue(.09,8,8),a);p.position.set(0,2.55,.2),c.add(p),o.add(c);const x=new R(new Ji(2.1,2.45,28),new Bt({color:4906624,side:Ee,transparent:!0,opacity:.75}));x.rotation.x=-Math.PI/2,x.position.set(l.x,.25,l.z),o.add(x),e.push({id:l.id,minX:l.x-.95,maxX:l.x+.95,minZ:l.z-.65,maxZ:l.z+.65,height:1.5,kind:"prop"}),t.push({id:l.id,name:l.name,x:l.x,z:l.z,cost:30,healAmount:40,ringMesh:x})}return{group:o,stalls:t,colliders:e}}const Mr=7.5,C0=2,Xn=Mr+C0,il=Xn*2;class R0{constructor(){N(this,"group",new At);N(this,"junctions",[]);const t=[[0,0,0],[0,-82,Xn*.5],[0,82,Xn*.5],[-82,0,Xn],[82,0,Xn]];for(const[e,n,i]of t)this.createJunction(e,n,i)}buildSignalHead(t,e,n){const i=new H({color:1976635,roughness:.5}),s=new H({color:988970,roughness:.6}),r=new R(new zt(.11,.14,4.6,6),i);r.position.set(t,2.3,e),r.castShadow=!0,this.group.add(r);const a=new At;a.position.set(t,4.4,e),a.rotation.y=n;const l=new R(new q(.5,1.35,.36),s);a.add(l);const c=f=>{const g=new R(new ue(.14,10,10),new Bt({color:3359061}));return g.position.set(0,f,.18),a.add(g),g},h=c(.42),d=c(0),u=c(-.42);return this.group.add(a),{red:h,yellow:d,green:u}}createJunction(t,e,n){const i=this.buildSignalHead(t-10.2,e-10.2,0),s=this.buildSignalHead(t+10.2,e+10.2,-Math.PI/2);this.junctions.push({x:t,z:e,timer:n%il,nsColor:"green",ewColor:"red",nsMeshes:i,ewMeshes:s})}applyBulbColors(t,e){t.red.material.color.setHex(e==="red"?15680580:2757141),t.yellow.material.color.setHex(e==="yellow"?16436245:2827280),t.green.material.color.setHex(e==="green"?2278750:993562)}update(t){for(const e of this.junctions){e.timer=(e.timer+t)%il;const n=e.timer;n<Mr?(e.nsColor="green",e.ewColor="red"):n<Xn?(e.nsColor="yellow",e.ewColor="red"):n<Xn+Mr?(e.nsColor="red",e.ewColor="green"):(e.nsColor="red",e.ewColor="yellow"),this.applyBulbColors(e.nsMeshes,e.nsColor),this.applyBulbColors(e.ewMeshes,e.ewColor)}}shouldStop(t,e,n,i){const s=Math.abs(i)>Math.abs(n);for(const r of this.junctions)if((s?r.nsColor:r.ewColor)!=="green")if(s){if(Math.abs(t-r.x)>10)continue;const l=(r.z-e)*Math.sign(i);if(l>9.8&&l<16.5)return!0}else{if(Math.abs(e-r.z)>10)continue;const l=(r.x-t)*Math.sign(n);if(l>9.8&&l<16.5)return!0}return!1}}function P0(o,t=1){const e=new At,n=o==="cargo"?1981023:o==="tanker"?8330525:988970,i=new H({color:n,roughness:.72,metalness:.15}),s=new H({color:12131356,roughness:.78}),r=new H({color:o==="tanker"?4674921:6583435,roughness:.82}),a=new H({color:16317180,roughness:.55}),l=new H({color:988970,emissive:16707722,emissiveIntensity:.45,roughness:.2,metalness:.7}),c=new R(new q(3.4*t,.45*t,9.2*t),s);c.position.y=-.25*t,e.add(c);const h=new R(new q(3.5*t,1*t,9.4*t),i);h.position.y=.45*t,h.castShadow=!0,h.receiveShadow=!0,e.add(h);const d=new R(new q(2.3*t,1.15*t,1.8*t),i);d.position.set(0,.45*t,5.2*t),d.castShadow=!0,e.add(d);const u=new R(new q(1.1*t,1.25*t,1.4*t),i);u.position.set(0,.5*t,6.4*t),u.castShadow=!0,e.add(u);const f=new R(new q(3.25*t,.18*t,8.8*t),r);f.position.y=1*t,f.receiveShadow=!0,e.add(f);const g=o==="ferry"?.4*t:-2.6*t,_=o==="ferry"?5.2*t:2.3*t,m=new R(new q(2.7*t,1.5*t,_),a);m.position.set(0,1.8*t,g),m.castShadow=!0,e.add(m);const p=new R(new q(2.2*t,.9*t,1.6*t),a);p.position.set(0,2.9*t,g+(o==="ferry"?1*t:0)),p.castShadow=!0,e.add(p);const x=new R(new q(2.26*t,.36*t,1.1*t),l);x.position.set(0,3*t,g+(o==="ferry"?1.1*t:.15*t)),e.add(x);const M=new R(new zt(.3*t,.38*t,1.5*t,10),new H({color:15357964,roughness:.65}));M.position.set(0,3.95*t,g-.55*t),M.castShadow=!0,e.add(M);const v=new R(new zt(.32*t,.31*t,.3*t,10),new H({color:988970,roughness:.8}));if(v.position.set(0,4.75*t,g-.55*t),e.add(v),o==="cargo"){const L=[14427686,165063,14251782,1483594,1920728];let k=0;for(let z=-.3;z<=3.6;z+=1.9)for(const Z of[-.75,.75]){const K=k%2+1;for(let W=0;W<K;W++){const et=new H({color:L[k%L.length],roughness:.72}),Y=new R(new q(1.15*t,.85*t,1.65*t),et);Y.position.set(Z*t,(1.5+W*.86)*t,z*t),Y.castShadow=!0,e.add(Y),k++}}}else if(o==="tanker"){const L=new H({color:14870768,metalness:.5,roughness:.4}),k=new R(new zt(.25*t,.25*t,5.4*t,8),L);k.rotation.x=Math.PI/2,k.position.set(0,1.35*t,1.8*t),e.add(k)}const E=new R(new zt(.05*t,.08*t,2.4*t,6),new H({color:9741240,metalness:.7}));E.position.set(0,4.4*t,g+.3*t),e.add(E);const T=new R(new ue(.14*t,6,6),new Bt({color:16710083}));T.position.set(0,5.65*t,g+.3*t),e.add(T);const A=new R(new ue(.12*t,6,6),new Bt({color:15680580}));A.position.set(-1.35*t,3.1*t,g+.4*t),e.add(A);const P=new R(new ue(.12*t,6,6),new Bt({color:2278750}));P.position.set(1.35*t,3.1*t,g+.4*t),e.add(P);const w=new Bt({color:14742270,transparent:!0,opacity:.28,depthWrite:!1}),S=new R(new oe(2.6*t,9.5*t),w);return S.rotation.x=-Math.PI/2,S.position.set(0,.05,-9.2*t),e.add(S),e}const Be=class Be{constructor(){N(this,"ships",[]);N(this,"group",new At);const t=[{variant:"cargo",x:-240,z:-75,yaw:.08,speed:3.4,scale:2.7},{variant:"ferry",x:-218,z:95,yaw:Math.PI-.12,speed:4.2,scale:2},{variant:"tanker",x:-305,z:15,yaw:-.15,speed:2.8,scale:3}];for(const e of t){const n=P0(e.variant,e.scale);n.position.set(e.x,-.35,e.z),n.rotation.y=e.yaw,this.group.add(n),this.ships.push({group:n,x:e.x,z:e.z,yaw:e.yaw,speed:e.speed,bobPhase:Math.random()*Math.PI*2,turnTimer:0,nextTurnIn:14+Math.random()*14,targetYaw:e.yaw})}}update(t){for(const e of this.ships){if(e.turnTimer+=t,e.turnTimer>=e.nextTurnIn){e.turnTimer=0,e.nextTurnIn=14+Math.random()*16;const l=Math.atan2(-275-e.x,Math.cos(e.yaw)>=0?120:-120);e.targetYaw=l+(Math.random()-.5)*.35}if(e.x>Be.MAX_NEAR_SHORE_X-18){const a=Math.cos(e.yaw)>=0?1:-1;e.targetYaw=Math.atan2(-1.2,a*.8)}else if(e.x<Be.MIN_OCEAN_X+18){const a=Math.cos(e.yaw)>=0?1:-1;e.targetYaw=Math.atan2(.8,a)}e.z>Be.OCEAN_Z_LIMIT-20?e.targetYaw=Math.PI+(e.x>-265?-.35:.25):e.z<-220&&(e.targetYaw=e.x>-265?-.35:.25);let n=e.targetYaw-e.yaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;e.yaw+=n*Math.min(1,t*.35),e.x+=Math.sin(e.yaw)*e.speed*t,e.z+=Math.cos(e.yaw)*e.speed*t,e.x>Be.MAX_NEAR_SHORE_X&&(e.x=Be.MAX_NEAR_SHORE_X),e.x<Be.MIN_OCEAN_X&&(e.x=Be.MIN_OCEAN_X),e.z>Be.OCEAN_Z_LIMIT&&(e.z=Be.OCEAN_Z_LIMIT),e.z<-240&&(e.z=-240),e.bobPhase+=t*.75;const i=Math.sin(e.bobPhase)*.16,s=Math.sin(e.bobPhase*.7+1.2)*.022,r=Math.cos(e.bobPhase*.5)*.015;e.group.position.set(e.x,-.38+i,e.z),e.group.rotation.y=e.yaw,e.group.rotation.z=s,e.group.rotation.x=r}}};N(Be,"MIN_OCEAN_X",-345),N(Be,"MAX_NEAR_SHORE_X",-210),N(Be,"OCEAN_Z_LIMIT",240);let Sr=Be;function L0(o,t,e){let n=t-o;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return o+n*e}class I0{constructor(t){N(this,"renderer");N(this,"composer");N(this,"bloomPass");N(this,"envRenderTarget");N(this,"scene");N(this,"camera");N(this,"sunLight");N(this,"hemiLight");N(this,"city");N(this,"trafficLights");N(this,"trafficSystem",new p0);N(this,"pedestrianSystem",new u0);N(this,"missionSystem",new r0);N(this,"wantedSystem",new g0);N(this,"effectsSystem",new o0);N(this,"skySystem");N(this,"dogSystem",new Bm);N(this,"shipSystem",new Sr);N(this,"fullMapModal");N(this,"stalls",[]);N(this,"player");N(this,"vehicles",[]);N(this,"activeVehicle",null);N(this,"cash",1500);N(this,"hp",100);N(this,"smokeTimer",0);N(this,"isPointerLocked",!1);N(this,"isMouseDown",!1);N(this,"lastFireTime",0);N(this,"cameraCtrl",new t0);N(this,"hud");N(this,"sfx",new Om);N(this,"input",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,action:!1,horn:!1});N(this,"lastTime",performance.now());N(this,"animFrameId",0);N(this,"onResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setSize(window.innerWidth,window.innerHeight),this.bloomPass.resolution.set(window.innerWidth,window.innerHeight)});N(this,"onKeyDown",t=>{switch(t.code){case"KeyM":t.repeat||this.fullMapModal.toggle();break;case"Escape":this.fullMapModal.visible&&this.fullMapModal.close();break;case"KeyW":case"ArrowUp":this.input.forward=!0;break;case"KeyS":case"ArrowDown":this.input.backward=!0;break;case"KeyA":case"ArrowLeft":this.input.left=!0;break;case"KeyD":case"ArrowRight":this.input.right=!0;break;case"ShiftLeft":case"ShiftRight":this.input.sprint=!0;break;case"Space":t.preventDefault(),this.input.action=!0;break;case"KeyH":this.input.horn=!0;break;case"KeyE":case"KeyF":t.repeat||this.toggleVehicleEntry();break;case"KeyB":t.repeat||this.tryBuyFood();break;case"KeyC":t.repeat||this.hud.toggleControls();break;case"Tab":case"KeyQ":t.preventDefault(),this.hud.showWeaponWheel(!0),this.isPointerLocked&&document.exitPointerLock();break;case"Digit1":this.switchWeapon("fists");break;case"Digit2":this.switchWeapon("pistol");break;case"Digit3":this.switchWeapon("ak47");break;case"Digit4":this.switchWeapon("rpg");break;case"Digit5":this.switchWeapon("grenade");break}});N(this,"onKeyUp",t=>{switch(t.code){case"Tab":case"KeyQ":this.hud.showWeaponWheel(!1);break;case"KeyW":case"ArrowUp":this.input.forward=!1;break;case"KeyS":case"ArrowDown":this.input.backward=!1;break;case"KeyA":case"ArrowLeft":this.input.left=!1;break;case"KeyD":case"ArrowRight":this.input.right=!1;break;case"ShiftLeft":case"ShiftRight":this.input.sprint=!1;break;case"Space":this.input.action=!1;break;case"KeyH":this.input.horn=!1,this.sfx.stopHorn();break}});N(this,"_snatchAnimTimer",0);N(this,"_snatchVehicle",null);N(this,"_snatchActive",!1);N(this,"tick",t=>{const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.trafficLights.update(e),!this.activeVehicle&&(this.updatePlayer(e),this.isMouseDown&&!this.hud.isWeaponWheelOpen())){const d=this.player.equippedWeapon;Kn[d].automatic&&this.triggerAttack()}if(this.trafficSystem.update(e,this.vehicles,this.trafficLights,this.player.position,!this.activeVehicle),this.updateVehicles(e),this.effectsSystem.update(e),this.shipSystem.update(e),this.pedestrianSystem.update(e,this.vehicles,this.city.colliders,this.city.worldBounds,this.effectsSystem,()=>{this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,d=>this.hud.showToast(d))}),this.missionSystem.update(e,t,this.activeVehicle,this.sfx,(d,u)=>{this.cash+=d,this.hud.setCash(this.cash),this.hud.showToast(u,3e3)},d=>this.hud.showToast(d,2600)),this.activeVehicle&&(this.player.position.copy(this.activeVehicle.position),this.player.yaw=this.activeVehicle.yaw,this.activeVehicle.isScooter)){const f=Math.sin(this.activeVehicle.yaw)*0,g=Math.cos(this.activeVehicle.yaw)*0;this.player.mesh.position.set(this.activeVehicle.position.x+f,this.activeVehicle.position.y+.95,this.activeVehicle.position.z+g),this.player.mesh.rotation.y=this.activeVehicle.yaw,this.player.torso.rotation.x=-.15,this.player.leftArm.rotation.x=-.9,this.player.rightArm.rotation.x=-.9,this.player.leftLeg.rotation.x=.55,this.player.rightLeg.rotation.x=.55,this.player.setVisible(!0)}const n=this.activeVehicle?this.activeVehicle.position:this.player.position,i=this.activeVehicle?this.activeVehicle.yaw:this.player.yaw,s=this.activeVehicle?this.activeVehicle.speed:0;this.wantedSystem.update(e,this.scene,this.vehicles,this.city.colliders,this.city.worldBounds,n,this.activeVehicle,this.sfx,()=>this.onBusted(),()=>{this.hud.setWantedStars(0),this.hud.showToast("EVADED! Police lost your trail.",3200)});const r=1+Math.sin(t*.005)*.08;for(const d of this.stalls)d.ringMesh.scale.set(r,r,1);const{timeString:a,isNight:l,bloomStrength:c}=this.skySystem.update(e,this.scene,this.sunLight,this.hemiLight,this.city.streetlightBulbs,this.city.streetGroundLightPools,this.city.buildingMaterials,n,this.sfx);this.bloomPass.strength=c,this.hud.setTimeString(a),this.sunLight.target.position.set(n.x,0,n.z),Jm(this.vehicles,this.activeVehicle,l);const h=this.vehicles.map(d=>({x:d.position.x,z:d.position.z,speed:d.speed}));this.dogSystem.update(e,t,n,h,this.sfx),this.cameraCtrl.update(this.camera,n,i,!!this.activeVehicle,s,e),this.city.waterMesh.position.y=-.48+Math.sin(t*.0015)*.06,this.city.waterNormalMap.offset.x=(this.city.waterNormalMap.offset.x+e*.025)%1,this.city.waterNormalMap.offset.y=(this.city.waterNormalMap.offset.y+e*.018)%1,this.updateHUD(n.x,n.z,i),this.fullMapModal.visible&&this.fullMapModal.render(n.x,n.z,i,this.city.districts,this.city.roads,this.city.colliders,this.vehicles,this.stalls,this.city.vendorStalls,this.dogSystem.dogs,this.missionSystem.getTargetForMinimap()),this.composer.render(e),this.animFrameId=requestAnimationFrame(this.tick)});this.renderer=new Tm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ol,this.renderer.toneMapping=yr,this.renderer.toneMappingExposure=1.08,this.scene=new Fl,this.scene.background=new Ct(8900331),this.scene.fog=new zs(13363446,.002);const e=new pr(this.renderer),n=new bm;this.envRenderTarget=e.fromScene(n,.04),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=.85,n.dispose(),e.dispose(),this.camera=new Ge(62,window.innerWidth/window.innerHeight,.2,540),this.hemiLight=new Fh(14742270,6583435,.78),this.scene.add(this.hemiLight),this.sunLight=new Wl(16774885,2),this.sunLight.position.set(55,85,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=250;const i=85;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.03,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.composer=new Im(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new Nm(this.scene,this.camera)),this.bloomPass=new Pi(new ut(window.innerWidth,window.innerHeight),.26,.52,.88),this.composer.addPass(this.bloomPass),this.composer.addPass(new Um),this.city=T0(),this.scene.add(this.city.group);const s=A0();this.stalls=s.stalls,this.city.colliders.push(...s.colliders),this.scene.add(s.group),this.trafficLights=new R0,this.scene.add(this.trafficLights.group),this.scene.add(this.effectsSystem.group),this.scene.add(this.missionSystem.group),this.skySystem=new vr(this.scene),this.dogSystem.addToScene(this.scene),this.scene.add(this.shipSystem.group),this.player=new Hm(-6.8,-15),this.scene.add(this.player.mesh),this.spawnInitialVehicles(),this.trafficSystem.spawnTraffic(this.scene,this.vehicles),this.pedestrianSystem.spawnPedestrians(this.scene),this.fullMapModal=new _0(document.getElementById("full-map-modal"),document.getElementById("full-map-canvas"),document.getElementById("close-map-btn"),document.getElementById("map-zoom-in-btn"),document.getElementById("map-zoom-out-btn"),document.getElementById("map-reset-btn"),r=>{r&&document.pointerLockElement&&document.exitPointerLock()}),this.hud=new x0(r=>{this.switchWeapon(r)},()=>{this.fullMapModal.toggle()}),this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.hud.setWantedStars(0),this.hud.setWeapon(this.player.equippedWeapon),this.hud.setCrosshairVisible(!this.activeVehicle),this.hud.setWeaponCardVisible(!this.activeVehicle),this.bindEvents(t)}spawnInitialVehicles(){[{kind:"auto",x:-6.8,z:-8,yaw:0},{kind:"taxi",x:6.8,z:-18,yaw:0},{kind:"bus",x:6.8,z:22,yaw:0},{kind:"hatchback",x:-20,z:6.8,yaw:-Math.PI/2},{kind:"auto",x:-88.5,z:-18,yaw:0},{kind:"taxi",x:-88.5,z:24,yaw:Math.PI},{kind:"scooter",x:5,z:-6,yaw:Math.PI*.1},{kind:"scooter",x:-15,z:10,yaw:-Math.PI*.3},{kind:"sumo",x:20,z:-20,yaw:Math.PI*.5},{kind:"ambassador",x:-30,z:15,yaw:0},{kind:"tempo",x:14,z:8,yaw:Math.PI}].forEach((e,n)=>{const i=Vr(`veh-${n}`,e.kind,e.x,e.z,e.yaw,!1);this.vehicles.push(i),this.scene.add(i.mesh)})}bindEvents(t){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),t.addEventListener("click",()=>{this.fullMapModal.visible||this.isPointerLocked||t.requestPointerLock()}),document.addEventListener("pointerlockchange",()=>{this.isPointerLocked=document.pointerLockElement===t}),window.addEventListener("mousemove",e=>{this.hud.isWeaponWheelOpen()||this.fullMapModal.visible||(this.isPointerLocked?this.cameraCtrl.onMouseMove(e.movementX,e.movementY):this.isMouseDown&&this.cameraCtrl.onMouseMove(e.movementX||0,e.movementY||0))}),window.addEventListener("mousedown",e=>{this.fullMapModal.visible||e.button===0&&(this.isMouseDown=!0,this.hud.isWeaponWheelOpen()||this.triggerAttack())}),window.addEventListener("mouseup",e=>{e.button===0&&(this.isMouseDown=!1)})}findNearestStall(t){let e=null,n=t*t;for(const i of this.stalls){const s=i.x-this.player.position.x,r=i.z-this.player.position.z,a=s*s+r*r;a<n&&(n=a,e=i)}return e}tryBuyFood(){if(this.activeVehicle)return;const t=this.findNearestStall(3);if(t){if(this.hp>=100){this.hud.showToast("HP is already full!");return}if(this.cash<t.cost){this.hud.showToast(`Need ₹ ${t.cost} for Vada Pav & Chai!`);return}this.cash-=t.cost,this.hp=Math.min(100,this.hp+t.healAmount),this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.sfx.playHealSound(),this.hud.showToast(`+${t.healAmount} HP • Garam Vada Pav & Chai! (-₹ ${t.cost})`)}}applyDamage(t){this.hp=Math.max(0,this.hp-t),this.hud.setHealth(this.hp),this.hp<=0&&(this.activeVehicle&&(this.activeVehicle.occupied=!1,this.activeVehicle=null),this._snatchActive=!1,this._snatchVehicle=null,this.missionSystem.cancelMission(),this.sfx.stopHorn(),this.cash=Math.max(0,this.cash-100),this.hp=100,this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.player.position.set(-6.8,0,-15),this.player.setVisible(!0),this.hud.showToast("HOSPITALIZED at Mumbai Medical! (-₹ 100)",3400))}onBusted(){this.activeVehicle&&(this.activeVehicle.occupied=!1,this.activeVehicle=null),this._snatchActive=!1,this._snatchVehicle=null,this.missionSystem.cancelMission(),this.sfx.stopHorn(),this.wantedSystem.clearWanted();const t=Math.min(this.cash,250);this.cash-=t,this.hp=100,this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.hud.setWantedStars(0),this.player.position.set(-22,0,-22),this.player.setVisible(!0),this.hud.setCrosshairVisible(!this.activeVehicle),this.hud.setWeaponCardVisible(!this.activeVehicle),this.hud.showBustedScreen(t,3800)}switchWeapon(t){this.player.equippedWeapon!==t&&(this.player.setWeapon(t),this.hud.setWeapon(t),this.sfx.playWeaponSwitch(),this.hud.showToast(`Equipped ${Kn[t].name}`,1500))}triggerAttack(){if(this.activeVehicle)return;const t=this.player.equippedWeapon,e=Kn[t],n=performance.now()/1e3;if(n-this.lastFireTime<e.fireRate)return;this.lastFireTime=n,this.player.triggerFireAnim(t);const i=this.cameraCtrl.getAimDirection(this.camera);this.player.yaw=Math.atan2(i.x,i.z);const s=this.player.getMuzzleWorldPosition();if(t==="fists"){this.performPunch();return}if(t==="pistol")this.sfx.playPistolShot(),this.effectsSystem.spawnMuzzleFlash(s.x,s.y,s.z),this.fireBulletRay(s,i,e.damage,e.range);else if(t==="ak47"){this.sfx.playAKShot(),this.effectsSystem.spawnMuzzleFlash(s.x,s.y,s.z);const r=(Math.random()-.5)*.055,a=(Math.random()-.5)*.055,l=new I(i.x+r,i.y+a,i.z).normalize();this.fireBulletRay(s,l,e.damage,e.range)}else t==="rpg"?(this.sfx.playRpgLaunch(),this.effectsSystem.spawnMuzzleFlash(s.x,s.y,s.z),this.fireRpgRocket(s,i,e.damage)):t==="grenade"&&(this.sfx.playGrenadeThrow(),this.throwGrenade(s,i,e.damage));this.wantedSystem.reportCrime("weapon_rampage",this.sfx,r=>this.hud.showToast(r))}fireBulletRay(t,e,n,i){let s=i,r=null,a=null;const l=t.clone().addScaledVector(e,i),c=this.camera.position;for(const h of this.pedestrianSystem.pedestrians){if(h.dead)continue;const u=new I(h.position.x,h.position.y+1.05,h.position.z).clone().sub(c),f=u.dot(e);if(f<=1||f>=s)continue;u.clone().addScaledVector(e,-f).length()<h.radius+.45&&(s=f,r=h,a=null)}for(const h of this.vehicles){if(h.wrecked)continue;const u=new I(h.position.x,h.position.y+.8,h.position.z).clone().sub(c),f=u.dot(e);if(f<=1.5||f>=s)continue;u.clone().addScaledVector(e,-f).length()<h.config.radius+.6&&(r===null||f<s)&&(s=f,a=h,r=null)}if(s<i&&l.copy(c).addScaledVector(e,s),this.effectsSystem.spawnBulletTracer(t,l),r){const h=this.pedestrianSystem.damagePedestrian(r,n,e.x,e.z,n>=45?9.5:5.5,this.effectsSystem);if(this.sfx.playPunchHit(),h){const d=35+Math.floor(Math.random()*45);this.cash+=d,this.hud.setCash(this.cash),this.hud.showToast(`TARGET DOWN +₹ ${d}`,2e3)}this.wantedSystem.reportCrime("weapon_rampage",this.sfx,d=>this.hud.showToast(d))}else a&&(this.damageVehicle(a,n),this.sfx.playCrashThud(.8),a.isPolice&&this.wantedSystem.reportCrime("ram_police",this.sfx,h=>this.hud.showToast(h)))}fireRpgRocket(t,e,n){let i=70;for(const r of this.vehicles){if(r.wrecked)continue;const a=new I(r.position.x-t.x,r.position.y+.8-t.y,r.position.z-t.z),l=a.dot(e);l>2&&l<i&&a.clone().addScaledVector(e,-l).length()<r.config.radius+.8&&(i=l)}const s=t.clone().addScaledVector(e,i);this.effectsSystem.spawnBulletTracer(t,s),this.effectsSystem.spawnExplosion(s.x,s.z),this.sfx.playExplosion();for(const r of this.vehicles){if(r.wrecked)continue;const a=Math.hypot(r.position.x-s.x,r.position.z-s.z);a<10&&this.damageVehicle(r,Math.round(n*(1-a/10)))}for(const r of this.pedestrianSystem.pedestrians){if(r.dead)continue;const a=Math.hypot(r.position.x-s.x,r.position.z-s.z);if(a<10){const l=(r.position.x-s.x)/(a||1),c=(r.position.z-s.z)/(a||1);this.pedestrianSystem.damagePedestrian(r,100,l,c,14,this.effectsSystem)}}}throwGrenade(t,e,n){const i=t.x+e.x*16,s=t.z+e.z*16;setTimeout(()=>{this.effectsSystem.spawnExplosion(i,s),this.sfx.playExplosion();for(const r of this.vehicles){if(r.wrecked)continue;const a=Math.hypot(r.position.x-i,r.position.z-s);a<8.5&&this.damageVehicle(r,Math.round(n*(1-a/8.5)))}for(const r of this.pedestrianSystem.pedestrians){if(r.dead)continue;const a=Math.hypot(r.position.x-i,r.position.z-s);if(a<8.5){const l=(r.position.x-i)/(a||1),c=(r.position.z-s)/(a||1);this.pedestrianSystem.damagePedestrian(r,95,l,c,12,this.effectsSystem)}}},900)}performPunch(){const t=Math.sin(this.player.yaw),e=Math.cos(this.player.yaw);let n=!1;for(const i of this.pedestrianSystem.pedestrians){if(i.dead)continue;const s=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=Math.hypot(s,r);if(a>2.3||a<.01)continue;if((s*t+r*e)/a>.1){n=!0,this.pedestrianSystem.damagePedestrian(i,Kn.fists.damage,s/a,r/a,8.5,this.effectsSystem);const c=25+Math.floor(Math.random()*25);this.cash+=c,this.hud.setCash(this.cash),this.hud.showToast(`+₹ ${c}`,1500),this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,h=>this.hud.showToast(h));break}}if(!n)for(const i of this.vehicles){if(i.wrecked)continue;const s=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=Math.hypot(s,r);if(a>i.config.radius+1.4||a<.01)continue;if((s*t+r*e)/a>.1){n=!0,this.damageVehicle(i,Kn.fists.damage),i.isPolice&&this.wantedSystem.reportCrime("ram_police",this.sfx,c=>this.hud.showToast(c));break}}n&&this.sfx.playPunchHit()}damageVehicle(t,e){t.wrecked||e<=0||(t.hp=Math.max(0,t.hp-e),t.hp<=0&&this.explodeVehicle(t))}explodeVehicle(t){if(t.wrecked)return;if(t.isAI&&this.trafficSystem.releaseVehicle(t.id),t.wrecked=!0,t.speed=0,t.isAI=!1,t.wreckTimer=0,jm(t),this.effectsSystem.spawnExplosion(t.position.x,t.position.z),this.sfx.playExplosion(),t.occupied){t.occupied=!1,this.activeVehicle=null,this.sfx.stopHorn(),this.missionSystem.cancelMission();const n=Math.cos(t.yaw),i=-Math.sin(t.yaw),s=vi(t.position.x+n*2.4,t.position.z+i*2.4,this.player.radius,this.city.colliders,this.city.worldBounds);this.player.position.set(s.x,0,s.z),this.player.setVisible(!0),this.hud.showToast("VEHICLE EXPLODED! (-45 HP)",3e3),this.applyDamage(45)}for(const n of this.pedestrianSystem.pedestrians){const i=n.position.x-t.position.x,s=n.position.z-t.position.z,r=Math.hypot(i,s);if(r<9&&r>.01){const a=(1-r/9)*14;n.knockVelX=i/r*a,n.knockVelZ=s/r*a,n.stunTimer=1.6}}for(const n of this.vehicles){if(n.id===t.id||n.wrecked)continue;Math.hypot(n.position.x-t.position.x,n.position.z-t.position.z)<8.5&&this.damageVehicle(n,45)}Math.hypot(this.player.position.x-t.position.x,this.player.position.z-t.position.z)<22&&this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,n=>this.hud.showToast(n))}findNearestVehicle(t){let e=null,n=t*t;for(const i of this.vehicles){if(i.wrecked)continue;const s=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=s*s+r*r;a<n&&(n=a,e=i)}return e}toggleVehicleEntry(){if(this._snatchActive)return;if(this.activeVehicle){const e=this.activeVehicle;e.occupied=!1,this.sfx.stopHorn(),this.sfx.playDoorClick();const n=Math.cos(e.yaw),i=-Math.sin(e.yaw),s=e.position.x+n*Math.abs(e.config.exitOffsetX),r=e.position.z+i*Math.abs(e.config.exitOffsetX),a=vi(s,r,this.player.radius,this.city.colliders,this.city.worldBounds);this.player.position.set(a.x,0,a.z),this.player.yaw=e.yaw,this.player.verticalVel=0,this.player.isGrounded=!0,this.player.setVisible(!0),this.player.torso.rotation.x=0,this.player.leftArm.rotation.x=0,this.player.rightArm.rotation.x=0,this.player.leftLeg.rotation.x=0,this.player.rightLeg.rotation.x=0,this.activeVehicle=null,this.hud.setCrosshairVisible(!0),this.hud.setWeaponCardVisible(!0);return}const t=this.findNearestVehicle(4.2);if(t){if(t.isAI&&(this.trafficSystem.releaseVehicle(t.id),this.wantedSystem.reportCrime("carjacking",this.sfx,e=>this.hud.showToast(e))),t.isScooter&&t.npcRiderMesh&&t.npcRiderMesh.visible){this._startScooterSnatchAnim(t);return}this.activeVehicle=t,t.occupied=!0,t.isScooter||this.player.setVisible(!1),this.hud.setCrosshairVisible(!1),this.hud.setWeaponCardVisible(!1),this.sfx.playDoorClick()}}_startScooterSnatchAnim(t){this._snatchVehicle=t,this._snatchAnimTimer=0,this._snatchActive=!0;const e=t.npcRiderMesh;e.visible=!0,this.player.setVisible(!0),this.hud.showToast("🛵  SCOOTER SNATCHED!",2200),this.sfx.playDoorClick()}_updateSnatchAnim(t){if(!this._snatchActive||!this._snatchVehicle)return;this._snatchAnimTimer+=t;const e=this._snatchAnimTimer,n=this._snatchVehicle,i=n.npcRiderMesh,s=n.position.x,r=n.position.z,a=n.yaw,l=Math.cos(a),c=-Math.sin(a),h=Math.sin(a),d=Math.cos(a);if(e<.3){const u=e/.3,f=s+l*.6,g=r+c*.6;this.player.position.x+=(f-this.player.position.x)*Math.min(1,t*14),this.player.position.z+=(g-this.player.position.z)*Math.min(1,t*14);const _=Math.atan2(s-this.player.position.x,r-this.player.position.z);this.player.yaw+=(_-this.player.yaw)*Math.min(1,t*16),this.player.rightArm.rotation.x=-1.2*u,this.player.leftArm.rotation.x=-.6*u,i.rotation.y=Math.sin(u*Math.PI*3)*.08}else if(e<.65){const u=(e-.3)/.35;this.player.rightArm.rotation.x=-1.4-Math.sin(u*Math.PI)*.3,this.player.leftArm.rotation.x=-.8,this.player.torso.rotation.y=u*.35,i.rotation.z=Math.sin(u*Math.PI*4)*.18,i.rotation.x=Math.sin(u*Math.PI*2)*.12,i.position.set(l*u*.4,0,0)}else if(e<1.2){const u=(e-.65)/.55,f=u*u,g=l*(1.2+f*3.5)+h*f*.8,_=c*(1.2+f*3.5)+d*f*.8,m=Math.max(0,Math.sin(u*Math.PI)*2-f*.5);if(i.position.set(g,m,_),i.rotation.z=l*u*Math.PI*2.5,i.rotation.x=u*Math.PI*1.8,i.rotation.y=u*Math.PI*1.2,u<.4){const p=u/.4;this.player.leftLeg.rotation.z=p*1.1,this.player.torso.rotation.y*=1-t*8,this.player.position.x+=(s-this.player.position.x)*Math.min(1,t*10),this.player.position.z+=(r-this.player.position.z)*Math.min(1,t*10)}else this.player.setVisible(!1);u>.82&&u<.95?i.position.y=Math.abs(Math.sin((u-.82)/.13*Math.PI))*.5:u>=.95&&(i.position.y=0,i.rotation.x=Math.PI/2)}else if(e<1.6){const u=(e-1.2)/.4,f=l*(4.7+u*1.2)+h*.8,g=c*(4.7+u*1.2)+d*.8;i.position.set(f,0,g),i.rotation.z=l*Math.PI*2.5,i.rotation.x=Math.PI/2,this.player.setVisible(!1)}else i.visible=!1,i.position.set(0,0,0),i.rotation.set(0,0,0),this.player.rightArm.rotation.x=-.9,this.player.leftArm.rotation.x=-.9,this.player.leftLeg.rotation.x=.55,this.player.rightLeg.rotation.x=.55,this.player.leftLeg.rotation.z=0,this.player.torso.rotation.y=0,this.player.torso.rotation.x=-.15,this.player.setVisible(!0),n.occupied=!0,this.activeVehicle=n,this.hud.setCrosshairVisible(!1),this.hud.setWeaponCardVisible(!1),this._snatchActive=!1,this._snatchVehicle=null}updatePlayer(t){if(this._snatchActive){this._updateSnatchAnim(t);return}const e=this.cameraCtrl.getPlanarBasis();let n=0,i=0;this.input.forward&&(n+=e.forwardX,i+=e.forwardZ),this.input.backward&&(n-=e.forwardX,i-=e.forwardZ),this.input.right&&(n+=e.rightX,i+=e.rightZ),this.input.left&&(n-=e.rightX,i-=e.rightZ);const s=Math.hypot(n,i);let r=0;if(s>.001){n/=s,i/=s;const c=this.input.sprint?9.5:5.4;r=c,this.player.position.x+=n*c*t,this.player.position.z+=i*c*t;const h=Math.atan2(n,i);this.player.yaw=L0(this.player.yaw,h,Math.min(1,t*14))}this.input.action&&this.player.isGrounded&&(this.player.verticalVel=7.6,this.player.isGrounded=!1),this.player.isGrounded||(this.player.verticalVel-=22*t,this.player.position.y+=this.player.verticalVel*t,this.player.position.y<=0&&(this.player.position.y=0,this.player.verticalVel=0,this.player.isGrounded=!0));const a=vi(this.player.position.x,this.player.position.z,this.player.radius,this.city.colliders,this.city.worldBounds),l=c0(a.x,a.z,this.player.radius,this.vehicles);this.player.position.x=l.x,this.player.position.z=l.z,this.player.updateAnimation(r,t)}updateVehicles(t){this.smokeTimer+=t;const e=this.smokeTimer>=.12;e&&(this.smokeTimer=0);for(let i=this.vehicles.length-1;i>=0;i--){const s=this.vehicles[i],r=s.config;if(s.wrecked){s.speed=0,s.wreckTimer+=t,e&&s.wreckTimer<8&&this.effectsSystem.spawnSmoke(s.position.x,1.1,s.position.z,!1),s.wreckTimer>14&&!s.isPolice&&s.id.startsWith("ai-")&&(this.scene.remove(s.mesh),this.vehicles.splice(i,1));continue}if(s.occupied){const l=(this.input.forward?1:0)-(this.input.backward?1:0),c=(this.input.left?1:0)-(this.input.right?1:0);if(this.input.action){const d=r.brakeDecel*1.35*t;Math.abs(s.speed)<=d?s.speed=0:s.speed-=Math.sign(s.speed)*d}else if(l>0)s.speed<0?s.speed+=r.brakeDecel*t:s.speed=Math.min(r.maxSpeed,s.speed+r.accel*t);else if(l<0)s.speed>.5?s.speed-=r.brakeDecel*t:s.speed=Math.max(-r.reverseSpeed,s.speed-r.accel*.65*t);else{const d=r.drag*t;Math.abs(s.speed)<=d?s.speed=0:s.speed-=Math.sign(s.speed)*d}const h=c*.45;if(s.steerAngle+=(h-s.steerAngle)*Math.min(1,t*10),Math.abs(s.speed)>.25&&Math.abs(c)>0){const d=Math.min(1,Math.abs(s.speed)/6),u=s.speed>=0?1:-1,f=this.input.action?1.3:1;s.yaw+=c*r.turnSpeed*d*u*f*t}this.input.horn?this.sfx.startHorn(r.hornFreqs):this.sfx.stopHorn()}else if(!s.isAI){const l=r.drag*1.6*t;Math.abs(s.speed)<=l?s.speed=0:s.speed-=Math.sign(s.speed)*l,s.steerAngle*=1-Math.min(1,t*8)}if(Math.abs(s.speed)>.001){const l=Math.sin(s.yaw),c=Math.cos(s.yaw);s.position.x+=l*s.speed*t,s.position.z+=c*s.speed*t;const h=vi(s.position.x,s.position.z,r.radius*.82,this.city.colliders,this.city.worldBounds);if(s.position.x=h.x,s.position.z=h.z,h.hit){const d=Math.abs(s.speed);d>9&&(this.damageVehicle(s,Math.round((d-8)*3)),s.occupied&&(this.sfx.playCrashThud(d/14),d>12&&this.applyDamage(Math.round((d-10)*1.1)))),s.speed*=.45}}if(e){const l=s.hp/s.maxHp;if(l<.45){const c=s.position.x+Math.sin(s.yaw)*(r.halfLength*.55),h=s.position.z+Math.cos(s.yaw)*(r.halfLength*.55);this.effectsSystem.spawnSmoke(c,1.05,h,l<.22)}}for(const l of s.frontSteerPivots)l.rotation.y=s.steerAngle;const a=s.speed*t*2.4;for(const l of s.wheels)l.rotation.x+=a;if(s._throwAnim&&!s._throwDone&&s._throwAnim(t)&&delete s._throwAnim,s.mesh.position.copy(s.position),s.mesh.rotation.y=s.yaw,s.isScooter){const l=-s.steerAngle*Math.min(1,Math.abs(s.speed)/8)*.55;s.mesh.rotation.z=s.mesh.rotation.z+(l-s.mesh.rotation.z)*.18}}const n=l0(this.vehicles);for(const i of n){if(i.impact>9.5){const a=Math.round((i.impact-8.5)*2.2);this.damageVehicle(i.a,a),this.damageVehicle(i.b,a)}const s=i.a.occupied,r=i.b.occupied;if(s||r){i.impact>8&&this.sfx.playCrashThud(i.impact/15);const a=s?i.b:i.a;a.isPolice&&i.impact>7?this.wantedSystem.reportCrime("ram_police",this.sfx,l=>this.hud.showToast(l)):!a.isPolice&&i.impact>14&&this.wantedSystem.reportCrime("hit_vehicle",this.sfx,l=>this.hud.showToast(l))}}for(const i of this.vehicles)i.mesh.position.copy(i.position)}updateHUD(t,e,n){if(this.hud.updateDistrict(t,e,this.city.districts),this.hud.setSpeedometer(this.activeVehicle),this.hud.setMission(this.missionSystem.getHudInfo(this.activeVehicle)),this.hud.setWantedStars(this.wantedSystem.wantedStars,this.wantedSystem.isEvading),this.activeVehicle)this.activeVehicle.hp/this.activeVehicle.maxHp<.22?this.hud.setPrompt("ENGINE ON FIRE! Press [E] to bail out!"):this.hud.setPrompt(`Driving ${this.activeVehicle.config.label} • Press [E] to exit • [H] Horn`);else{const i=this.findNearestStall(3),s=this.findNearestVehicle(4.2);i?this.hud.setPrompt(`Press [B] for ${i.name} (₹ ${i.cost} • +${i.healAmount} HP)`):s?this.hud.setPrompt(`Press [E] or [F] to enter ${s.config.label}`):this.hud.setPrompt(null)}this.hud.drawMinimap(t,e,n,this.city.roads,this.city.colliders,this.vehicles,this.stalls,this.missionSystem.getTargetForMinimap())}start(){this.lastTime=performance.now(),this.animFrameId=requestAnimationFrame(this.tick)}dispose(){cancelAnimationFrame(this.animFrameId),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.sfx.stopHorn(),this.wantedSystem.dispose(this.scene,this.vehicles,this.sfx),this.composer.dispose(),this.envRenderTarget.dispose(),this.renderer.dispose()}}const Ql=document.getElementById("game-canvas");if(!Ql)throw new Error("Missing #game-canvas element");const D0=new I0(Ql);D0.start();
