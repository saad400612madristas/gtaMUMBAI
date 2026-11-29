var kl=Object.defineProperty;var Vl=(s,t,e)=>t in s?kl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var N=(s,t,e)=>Vl(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fr="174",Hl=0,zr=1,Gl=2,Wa=1,Xa=2,pn=3,Pn=0,Re=1,ye=2,xn=0,_i=1,$n=2,Br=3,kr=4,Wl=5,Wn=100,Xl=101,ql=102,Yl=103,Zl=104,Kl=200,$l=201,jl=202,Jl=203,_o=204,xo=205,Ql=206,tc=207,ec=208,nc=209,ic=210,sc=211,oc=212,rc=213,ac=214,vo=0,Mo=1,So=2,Mi=3,wo=4,yo=5,Eo=6,To=7,qa=0,lc=1,cc=2,Cn=0,Ya=1,Za=2,Ka=3,pr=4,$a=5,ja=6,Ja=7,Qa=300,Si=301,wi=302,bo=303,Ao=304,Ps=306,Ne=1e3,Yn=1001,Ro=1002,Ge=1003,hc=1004,Ki=1005,on=1006,Fs=1007,Zn=1008,Sn=1009,tl=1010,el=1011,Vi=1012,mr=1013,jn=1014,gn=1015,vn=1016,gr=1017,_r=1018,yi=1020,nl=35902,il=1021,sl=1022,Ze=1023,ol=1024,rl=1025,xi=1026,Ei=1027,al=1028,xr=1029,ll=1030,vr=1031,Mr=1033,Ss=33776,ws=33777,ys=33778,Es=33779,Co=35840,Po=35841,Io=35842,Lo=35843,Do=36196,Uo=37492,No=37496,Fo=37808,Oo=37809,zo=37810,Bo=37811,ko=37812,Vo=37813,Ho=37814,Go=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Zo=37820,Ko=37821,Ts=36492,$o=36494,jo=36495,cl=36283,Jo=36284,Qo=36285,tr=36286,dc=3200,uc=3201,hl=0,fc=1,Rn="",we="srgb",Ti="srgb-linear",As="linear",ie="srgb",Qn=7680,Vr=519,pc=512,mc=513,gc=514,dl=515,_c=516,xc=517,vc=518,Mc=519,Hr=35044,Gr="300 es",_n=2e3,Rs=2001;class Ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Os=Math.PI/180,er=180/Math.PI;function Gi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Sc(s,t){return(s%t+t)%t}function zs(s,t,e){return(1-e)*s+e*t}function Ui(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,o,r,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],x=i[1],S=i[4],v=i[7],E=i[2],b=i[5],A=i[8];return o[0]=r*_+a*x+l*E,o[3]=r*m+a*S+l*b,o[6]=r*f+a*v+l*A,o[1]=c*_+h*x+u*E,o[4]=c*m+h*S+u*b,o[7]=c*f+h*v+u*A,o[2]=d*_+p*x+g*E,o[5]=d*m+p*S+g*b,o[8]=d*f+p*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,p=c*o-r*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*o-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bs.makeScale(t,e)),this}rotate(t){return this.premultiply(Bs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bs=new kt;function ul(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wc(){const s=Cs("canvas");return s.style.display="block",s}const Wr={};function kn(s){s in Wr||(Wr[s]=!0,console.warn(s))}function yc(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Ec(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xr=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qr=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bc(){const s={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ie&&(i.r=Mn(i.r),i.g=Mn(i.g),i.b=Mn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ie&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?As:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ti]:{primaries:t,whitePoint:n,transfer:As,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),s}const Jt=bc();function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ti;class Ac{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ti===void 0&&(ti=Cs("canvas")),ti.width=t.width,ti.height=t.height;const n=ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ti}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Mn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rc=0;class Sr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(ks(i[r].image)):o.push(ks(i[r]))}else o=ks(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function ks(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cc=0;class Ce extends Ri{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=Yn,i=Yn,o=on,r=Zn,a=Ze,l=Sn,c=Ce.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=Gi(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ne:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ne:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Qa;Ce.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(p+1)/2,E=(f+1)/2,b=(h+d)/4,A=(u+_)/4,P=(g+m)/4;return S>v&&S>E?S<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(S),i=b/n,o=A/n):v>E?v<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(v),n=b/i,o=P/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=A/o,i=P/o),this.set(n,i,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pc extends Ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ce(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fl extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ic extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],p=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*_,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const E=Math.sqrt(S),b=Math.atan2(E,f*x);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}const v=a*x;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),p=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(o+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-i)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vs.copy(this).projectOnVector(t),this.sub(Vs)}reflect(t){return this.sub(Vs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new U,Yr=new Wi;class Xi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,je):je.fromBufferAttribute(o,r),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$i.copy(n.boundingBox)),$i.applyMatrix4(t.matrixWorld),this.union($i)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),ji.subVectors(this.max,Ni),ei.subVectors(t.a,Ni),ni.subVectors(t.b,Ni),ii.subVectors(t.c,Ni),wn.subVectors(ni,ei),yn.subVectors(ii,ni),Un.subVectors(ei,ii);let e=[0,-wn.z,wn.y,0,-yn.z,yn.y,0,-Un.z,Un.y,wn.z,0,-wn.x,yn.z,0,-yn.x,Un.z,0,-Un.x,-wn.y,wn.x,0,-yn.y,yn.x,0,-Un.y,Un.x,0];return!Hs(e,ei,ni,ii,ji)||(e=[1,0,0,0,1,0,0,0,1],!Hs(e,ei,ni,ii,ji))?!1:(Ji.crossVectors(wn,yn),e=[Ji.x,Ji.y,Ji.z],Hs(e,ei,ni,ii,ji))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const cn=[new U,new U,new U,new U,new U,new U,new U,new U],je=new U,$i=new Xi,ei=new U,ni=new U,ii=new U,wn=new U,yn=new U,Un=new U,Ni=new U,ji=new U,Ji=new U,Nn=new U;function Hs(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Nn.fromArray(s,o);const a=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),l=t.dot(Nn),c=e.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Lc=new Xi,Fi=new U,Gs=new U;class Is{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lc.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fi.subVectors(t,this.center);const e=Fi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fi.copy(t.center).add(Gs)),this.expandByPoint(Fi.copy(t.center).sub(Gs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new U,Ws=new U,Qi=new U,En=new U,Xs=new U,ts=new U,qs=new U;class pl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ws.copy(t).add(e).multiplyScalar(.5),Qi.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Ws);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Qi),a=En.dot(this.direction),l=-En.dot(Qi),c=En.lengthSq(),h=Math.abs(1-r*r);let u,d,p,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ws).addScaledVector(Qi,d),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);const n=hn.dot(this.direction),i=hn.dot(hn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,i,o){Xs.subVectors(e,t),ts.subVectors(n,t),qs.crossVectors(Xs,ts);let r=this.direction.dot(qs),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;En.subVectors(this.origin,t);const l=a*this.direction.dot(ts.crossVectors(En,ts));if(l<0)return null;const c=a*this.direction.dot(Xs.cross(En));if(c<0||l+c>r)return null;const h=-a*En.dot(qs);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m)}set(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/si.setFromMatrixColumn(t,0).length(),o=1/si.setFromMatrixColumn(t,1).length(),r=1/si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-r*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=_-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dc,t,Uc)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Tn.crossVectors(n,ke),Tn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Tn.crossVectors(n,ke)),Tn.normalize(),es.crossVectors(ke,Tn),i[0]=Tn.x,i[4]=es.x,i[8]=ke.x,i[1]=Tn.y,i[5]=es.y,i[9]=ke.y,i[2]=Tn.z,i[6]=es.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],x=n[3],S=n[7],v=n[11],E=n[15],b=i[0],A=i[4],P=i[8],w=i[12],M=i[1],I=i[5],k=i[9],B=i[13],Z=i[2],K=i[6],X=i[10],et=i[14],Y=i[3],ht=i[7],_t=i[11],Tt=i[15];return o[0]=r*b+a*M+l*Z+c*Y,o[4]=r*A+a*I+l*K+c*ht,o[8]=r*P+a*k+l*X+c*_t,o[12]=r*w+a*B+l*et+c*Tt,o[1]=h*b+u*M+d*Z+p*Y,o[5]=h*A+u*I+d*K+p*ht,o[9]=h*P+u*k+d*X+p*_t,o[13]=h*w+u*B+d*et+p*Tt,o[2]=g*b+_*M+m*Z+f*Y,o[6]=g*A+_*I+m*K+f*ht,o[10]=g*P+_*k+m*X+f*_t,o[14]=g*w+_*B+m*et+f*Tt,o[3]=x*b+S*M+v*Z+E*Y,o[7]=x*A+S*I+v*K+E*ht,o[11]=x*P+S*k+v*X+E*_t,o[15]=x*w+S*B+v*et+E*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*p-n*l*p)+_*(+e*l*p-e*c*d+o*r*d-i*r*p+i*c*h-o*l*h)+m*(+e*c*u-e*a*p-o*r*u+n*r*p+o*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],x=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,S=g*d*c-h*m*c-g*l*p+r*m*p+h*l*f-r*d*f,v=h*_*c-g*u*c+g*a*p-r*_*p-h*a*f+r*u*f,E=g*u*l-h*_*l-g*a*d+r*_*d+h*a*m-r*u*m,b=e*x+n*S+i*v+o*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=x*A,t[1]=(_*d*o-u*m*o-_*i*p+n*m*p+u*i*f-n*d*f)*A,t[2]=(a*m*o-_*l*o+_*i*c-n*m*c-a*i*f+n*l*f)*A,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*p-n*l*p)*A,t[4]=S*A,t[5]=(h*m*o-g*d*o+g*i*p-e*m*p-h*i*f+e*d*f)*A,t[6]=(g*l*o-r*m*o-g*i*c+e*m*c+r*i*f-e*l*f)*A,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*p+e*l*p)*A,t[8]=v*A,t[9]=(g*u*o-h*_*o-g*n*p+e*_*p+h*n*f-e*u*f)*A,t[10]=(r*_*o-g*a*o+g*n*c-e*_*c-r*n*f+e*a*f)*A,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*p-e*a*p)*A,t[12]=E*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*a*i-r*_*i-g*n*l+e*_*l+r*n*m-e*a*m)*A,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,p=o*h,g=o*u,_=r*h,m=r*u,f=a*u,x=l*c,S=l*h,v=l*u,E=n.x,b=n.y,A=n.z;return i[0]=(1-(_+f))*E,i[1]=(p+v)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(p-v)*b,i[5]=(1-(d+f))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(g+S)*A,i[9]=(m-x)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=si.set(i[0],i[1],i[2]).length();const r=si.set(i[4],i[5],i[6]).length(),a=si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const c=1/o,h=1/r,u=1/a;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=h,Je.elements[5]*=h,Je.elements[6]*=h,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,e.setFromRotationMatrix(Je),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=_n){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===_n)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Rs)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=_n){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*c,p=(n+i)*h;let g,_;if(a===_n)g=(r+o)*u,_=-2*u;else if(a===Rs)g=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const si=new U,Je=new he,Dc=new U(0,0,0),Uc=new U(1,1,1),Tn=new U,es=new U,ke=new U,Zr=new he,Kr=new Wi;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kr.setFromEuler(this),this.setFromQuaternion(Kr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nc=0;const $r=new U,oi=new Wi,dn=new he,ns=new U,Oi=new U,Fc=new U,Oc=new Wi,jr=new U(1,0,0),Jr=new U(0,1,0),Qr=new U(0,0,1),ta={type:"added"},zc={type:"removed"},ri={type:"childadded",child:null},Ys={type:"childremoved",child:null};class Me extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new U,e=new rn,n=new Wi,i=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(jr,t)}rotateY(t){return this.rotateOnAxis(Jr,t)}rotateZ(t){return this.rotateOnAxis(Qr,t)}translateOnAxis(t,e){return $r.copy(t).applyQuaternion(this.quaternion),this.position.add($r.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jr,t)}translateY(t){return this.translateOnAxis(Jr,t)}translateZ(t){return this.translateOnAxis(Qr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ns.copy(t):ns.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Oi,ns,this.up):dn.lookAt(ns,Oi,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),oi.setFromRotationMatrix(dn),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ta),ri.child=t,this.dispatchEvent(ri),ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zc),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ta),ri.child=t,this.dispatchEvent(ri),ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,Fc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Oc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new U(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new U,un=new U,Zs=new U,fn=new U,ai=new U,li=new U,ea=new U,Ks=new U,$s=new U,js=new U,Js=new oe,Qs=new oe,to=new oe;class tn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Qe.subVectors(i,e),un.subVectors(n,e),Zs.subVectors(t,e);const r=Qe.dot(Qe),a=Qe.dot(un),l=Qe.dot(Zs),c=un.dot(un),h=un.dot(Zs),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,fn.x),l.addScaledVector(r,fn.y),l.addScaledVector(a,fn.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Js.setScalar(0),Qs.setScalar(0),to.setScalar(0),Js.fromBufferAttribute(t,e),Qs.fromBufferAttribute(t,n),to.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Js,o.x),r.addScaledVector(Qs,o.y),r.addScaledVector(to,o.z),r}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),un.subVectors(t,e),Qe.cross(un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Qe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;ai.subVectors(i,n),li.subVectors(o,n),Ks.subVectors(t,n);const l=ai.dot(Ks),c=li.dot(Ks);if(l<=0&&c<=0)return e.copy(n);$s.subVectors(t,i);const h=ai.dot($s),u=li.dot($s);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ai,r);js.subVectors(t,o);const p=ai.dot(js),g=li.dot(js);if(g>=0&&p<=g)return e.copy(o);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(li,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ea.subVectors(o,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(ea,a);const f=1/(m+_+d);return r=_*f,a=d*f,e.copy(n).addScaledVector(ai,r).addScaledVector(li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},is={h:0,s:0,l:0};function eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Sc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=eo(r,o,t+1/3),this.g=eo(r,o,t),this.b=eo(r,o,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=we){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Jt.fromWorkingColorSpace(be.copy(this),t),Math.round(Zt(be.r*255,0,255))*65536+Math.round(Zt(be.g*255,0,255))*256+Math.round(Zt(be.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,i=be.g,o=be.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=we){Jt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,i=be.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(is);const n=zs(bn.h,is.h,e),i=zs(bn.s,is.s,e),o=zs(bn.l,is.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new bt;bt.NAMES=gl;let Bc=0;class Ci extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=_i,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zt extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new U,ss=new It;let kc=0;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hr,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ss.fromBufferAttribute(this,e),ss.applyMatrix3(t),this.setXY(e,ss.x,ss.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),o=Oe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hr&&(t.usage=this.usage),t}}class _l extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xl extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vc=0;const Ye=new he,no=new Me,ci=new U,Ve=new Xi,zi=new Xi,ve=new U;class Ie extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ul(t)?xl:_l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Ve.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(Ve.min,zi.min),Ve.expandByPoint(ve),ve.addVectors(Ve.max,zi.max),Ve.expandByPoint(ve)):(Ve.expandByPoint(zi.min),Ve.expandByPoint(zi.max))}Ve.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)ve.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(ve));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ve.fromBufferAttribute(a,c),l&&(ci.fromBufferAttribute(t,c),ve.add(ci)),i=Math.max(i,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;const c=new U,h=new U,u=new U,d=new It,p=new It,g=new It,_=new U,m=new U;function f(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,P),p.fromBufferAttribute(o,w),g.fromBufferAttribute(o,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(_),a[w].add(_),a[M].add(_),l[P].add(m),l[w].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,w=x.length;P<w;++P){const M=x[P],I=M.start,k=M.count;for(let B=I,Z=I+k;B<Z;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new U,v=new U,E=new U,b=new U;function A(P){E.fromBufferAttribute(i,P),b.copy(E);const w=a[P];S.copy(w),S.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(b,w);const I=v.dot(l[P])<0?-1:1;r.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,w=x.length;P<w;++P){const M=x[P],I=M.start,k=M.count;for(let B=I,Z=I+k;B<Z;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new U,o=new U,r=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const na=new he,Fn=new pl,os=new Is,ia=new U,rs=new U,as=new U,ls=new U,io=new U,cs=new U,sa=new U,hs=new U;class C extends Me{constructor(t=new Ie,e=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){cs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(io.fromBufferAttribute(u,t),r?cs.addScaledVector(io,h):cs.addScaledVector(io.sub(e),h))}e.add(cs)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(o),Fn.copy(t.ray).recast(t.near),!(os.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(os,ia)===null||Fn.origin.distanceToSquared(ia)>(t.far-t.near)**2))&&(na.copy(o).invert(),Fn.copy(t.ray).applyMatrix4(na),!(n.boundingBox!==null&&Fn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,E=S;v<E;v+=3){const b=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);i=ds(this,f,t,n,c,h,u,b,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=ds(this,r,t,n,c,h,u,x,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,E=S;v<E;v+=3){const b=v,A=v+1,P=v+2;i=ds(this,f,t,n,c,h,u,b,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=m,S=m+1,v=m+2;i=ds(this,r,t,n,c,h,u,x,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Hc(s,t,e,n,i,o,r,a){let l;if(t.side===Re?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===Pn,a),l===null)return null;hs.copy(a),hs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(hs);return c<e.near||c>e.far?null:{distance:c,point:hs.clone(),object:s}}function ds(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,rs),s.getVertexPosition(l,as),s.getVertexPosition(c,ls);const h=Hc(s,t,e,n,rs,as,ls,sa);if(h){const u=new U;tn.getBarycoord(sa,rs,as,ls,u),i&&(h.uv=tn.getInterpolatedAttribute(i,a,l,c,u,new It)),o&&(h.uv1=tn.getInterpolatedAttribute(o,a,l,c,u,new It)),r&&(h.normal=tn.getInterpolatedAttribute(r,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};tn.getNormal(rs,as,ls,d.normal),h.face=d,h.barycoord=u}return h}class G extends Ie{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(_,m,f,x,S,v,E,b,A,P,w){const M=v/A,I=E/P,k=v/2,B=E/2,Z=b/2,K=A+1,X=P+1;let et=0,Y=0;const ht=new U;for(let _t=0;_t<X;_t++){const Tt=_t*I-B;for(let it=0;it<K;it++){const Ft=it*M-k;ht[_]=Ft*x,ht[m]=Tt*S,ht[f]=Z,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[f]=b>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(it/A),u.push(1-_t/P),et+=1}}for(let _t=0;_t<P;_t++)for(let Tt=0;Tt<A;Tt++){const it=d+Tt+K*_t,Ft=d+Tt+K*(_t+1),j=d+(Tt+1)+K*(_t+1),st=d+(Tt+1)+K*_t;l.push(it,Ft,st),l.push(Ft,j,st),Y+=6}a.addGroup(p,Y,w),p+=Y,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new G(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ue(s){const t={};for(let e=0;e<s.length;e++){const n=bi(s[e]);for(const i in n)t[i]=n[i]}return t}function Gc(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Hi={clone:bi,merge:Ue};var Wc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wc,this.fragmentShader=Xc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=Gc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ml extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const An=new U,oa=new It,ra=new It;class He extends Ml{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,oa,ra),e.subVectors(ra,oa)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hi=-90,di=1;class qc extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(hi,di,t,e);i.layers=this.layers,this.add(i);const o=new He(hi,di,t,e);o.layers=this.layers,this.add(o);const r=new He(hi,di,t,e);r.layers=this.layers,this.add(r);const a=new He(hi,di,t,e);a.layers=this.layers,this.add(a);const l=new He(hi,di,t,e);l.layers=this.layers,this.add(l);const c=new He(hi,di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sl extends Ce{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Si,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yc extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new G(5,5,5),o=new Ae({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:xn});o.uniforms.tEquirect.value=e;const r=new C(i,o),a=e.minFilter;return e.minFilter===Zn&&(e.minFilter=on),new qc(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Ct extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zc={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zc)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ls{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new Ls(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wl extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kc extends Ce{constructor(t=null,e=1,n=1,i,o,r,a,l,c=Ge,h=Ge,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oo=new U,$c=new U,jc=new kt;class Vn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=oo.subVectors(n,e).cross($c.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jc.getNormalMatrix(t),i=this.coplanarPoint(oo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const On=new Is,us=new U;class wr{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,o=new Vn,r=new Vn){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],x=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-o,d-c,m-p,v-f).normalize(),n[1].setComponents(l+o,d+c,m+p,v+f).normalize(),n[2].setComponents(l+r,d+h,m+g,v+x).normalize(),n[3].setComponents(l-r,d-h,m-g,v-x).normalize(),n[4].setComponents(l-a,d-u,m-_,v-S).normalize(),e===_n)n[5].setComponents(l+a,d+u,m+_,v+S).normalize();else if(e===Rs)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){return On.center.set(0,0,0),On.radius=.7071067811865476,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(us.x=i.normal.x>0?t.max.x:t.min.x,us.y=i.normal.y>0?t.max.y:t.min.y,us.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(us)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yl extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const aa=new he,nr=new pl,fs=new Is,ps=new U;class Jc extends Me{constructor(t=new Ie,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),fs.radius+=o,t.ray.intersectsSphere(fs)===!1)return;aa.copy(i).invert(),nr.copy(t.ray).applyMatrix4(aa);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);ps.fromBufferAttribute(u,m),la(ps,m,l,i,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,_=p;g<_;g++)ps.fromBufferAttribute(u,g),la(ps,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function la(s,t,e,n,i,o,r){const a=nr.distanceSqToPoint(s);if(a<e){const l=new U;nr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class an extends Ce{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class El extends Ce{constructor(t,e,n,i,o,r,a,l,c,h=xi){if(h!==xi&&h!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xi&&(n=jn),n===void 0&&h===Ei&&(n=yi),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yr extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new U,h=new It;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends Ie{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;x(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function x(){const v=new U,E=new U;let b=0;const A=(e-t)/n;for(let P=0;P<=o;P++){const w=[],M=P/o,I=M*(e-t)+t;for(let k=0;k<=i;k++){const B=k/i,Z=B*l+a,K=Math.sin(Z),X=Math.cos(Z);E.x=I*K,E.y=-M*n+m,E.z=I*X,u.push(E.x,E.y,E.z),v.set(K,A,X).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-M),w.push(g++)}_.push(w)}for(let P=0;P<i;P++)for(let w=0;w<o;w++){const M=_[w][P],I=_[w+1][P],k=_[w+1][P+1],B=_[w][P+1];(t>0||w!==0)&&(h.push(M,I,B),b+=3),(e>0||w!==o-1)&&(h.push(I,k,B),b+=3)}c.addGroup(f,b,0),f+=b}function S(v){const E=g,b=new It,A=new U;let P=0;const w=v===!0?t:e,M=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const I=g;for(let k=0;k<=i;k++){const Z=k/i*l+a,K=Math.cos(Z),X=Math.sin(Z);A.x=w*X,A.y=m*M,A.z=w*K,u.push(A.x,A.y,A.z),d.push(0,M,0),b.x=K*.5+.5,b.y=X*.5*M+.5,p.push(b.x,b.y),g++}for(let k=0;k<i;k++){const B=E+k,Z=I+k;v===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),P+=3}c.addGroup(f,P,v===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class We extends Vt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new We(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new U,v=new U,E=new U;for(let b=0;b<e.length;b+=3)p(e[b+0],S),p(e[b+1],v),p(e[b+2],E),l(S,v,E,x)}function l(x,S,v,E){const b=E+1,A=[];for(let P=0;P<=b;P++){A[P]=[];const w=x.clone().lerp(v,P/b),M=S.clone().lerp(v,P/b),I=b-P;for(let k=0;k<=I;k++)k===0&&P===b?A[P][k]=w:A[P][k]=w.clone().lerp(M,k/I)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const M=Math.floor(w/2);w%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(x){const S=new U;for(let v=0;v<o.length;v+=3)S.x=o[v+0],S.y=o[v+1],S.z=o[v+2],S.normalize().multiplyScalar(x),o[v+0]=S.x,o[v+1]=S.y,o[v+2]=S.z}function h(){const x=new U;for(let S=0;S<o.length;S+=3){x.x=o[S+0],x.y=o[S+1],x.z=o[S+2];const v=m(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;r.push(v,1-E)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const S=r[x+0],v=r[x+2],E=r[x+4],b=Math.max(S,v,E),A=Math.min(S,v,E);b>.9&&A<.1&&(S<.2&&(r[x+0]+=1),v<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function p(x,S){const v=x*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){const x=new U,S=new U,v=new U,E=new U,b=new It,A=new It,P=new It;for(let w=0,M=0;w<o.length;w+=9,M+=6){x.set(o[w+0],o[w+1],o[w+2]),S.set(o[w+3],o[w+4],o[w+5]),v.set(o[w+6],o[w+7],o[w+8]),b.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),E.copy(x).add(S).add(v).divideScalar(3);const I=m(E);_(b,M+0,x,I),_(A,M+2,S,I),_(P,M+4,v,I)}}function _(x,S,v,E){E<0&&x.x===1&&(r[S]=x.x-1),v.x===0&&v.z===0&&(r[S]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.vertices,t.indices,t.radius,t.details)}}class Pi extends Er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pi(t.radius,t.detail)}}class se extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const x=f*d-r;for(let S=0;S<c;S++){const v=S*u-o;g.push(v,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const S=x+c*f,v=x+c*(f+1),E=x+1+c*(f+1),b=x+1+c*f;p.push(S,v,b),p.push(v,E,b)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends Ie{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,p=new U,g=new It;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=o+m/n*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const x=f+m,S=x,v=x+n+1,E=x+n+2,b=x+1;a.push(S,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pe extends Ie{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new U,d=new U,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const x=[],S=f/n;let v=0;f===0&&r===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const b=E/e;u.x=-t*Math.cos(i+b*o)*Math.sin(r+S*a),u.y=t*Math.cos(r+S*a),u.z=t*Math.sin(i+b*o)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+v,1-S),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){const S=h[f][x+1],v=h[f][x],E=h[f+1][x],b=h[f+1][x+1];(f!==0||r>0)&&p.push(S,v,b),(f!==n-1||l<Math.PI)&&p.push(v,E,b)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tr extends Ie{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,x=(i+1)*p+g;r.push(_,m,x),r.push(m,f,x)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qc extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class H extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class th extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class eh extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class br extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nh extends br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ro=new he,ca=new U,ha=new U;class Tl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ca.setFromMatrixPosition(t.matrixWorld),e.position.copy(ca),ha.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ha),e.updateMatrixWorld(),ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const da=new he,Bi=new U,ao=new U;class ih extends Tl{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bi),ao.copy(n.position),ao.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ao),n.updateMatrixWorld(),i.makeTranslation(-Bi.x,-Bi.y,-Bi.z),da.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da)}}class sh extends br{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ar extends Ml{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class oh extends Tl{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bl extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rh extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class ah{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ua(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ua();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ua(){return performance.now()}function fa(s,t,e,n){const i=lh(n);switch(e){case il:return s*t;case ol:return s*t;case rl:return s*t*2;case al:return s*t/i.components*i.byteLength;case xr:return s*t/i.components*i.byteLength;case ll:return s*t*2/i.components*i.byteLength;case vr:return s*t*2/i.components*i.byteLength;case sl:return s*t*3/i.components*i.byteLength;case Ze:return s*t*4/i.components*i.byteLength;case Mr:return s*t*4/i.components*i.byteLength;case Ss:case ws:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ys:case Es:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:case Lo:return Math.max(s,16)*Math.max(t,8)/4;case Co:case Io:return Math.max(s,8)*Math.max(t,8)/2;case Do:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ts:case $o:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cl:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Qo:case tr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lh(s){switch(s){case Sn:case tl:return{byteLength:1,components:1};case Vi:case el:case vn:return{byteLength:2,components:1};case gr:case _r:return{byteLength:2,components:4};case jn:case mr:case gn:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Al(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function ch(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dh=`#ifdef USE_ALPHAHASH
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
#endif`,uh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
#endif`,vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yh=`#ifdef USE_IRIDESCENCE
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
#endif`,Eh=`#ifdef USE_BUMPMAP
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dh=`#define PI 3.141592653589793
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
} // validated`,Uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$h=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jh=`#ifdef USE_GRADIENTMAP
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
}`,Jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ed=`uniform bool receiveShadow;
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
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ad=`PhysicalMaterial material;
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
#endif`,ld=`struct PhysicalMaterial {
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
}`,cd=`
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ed=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ld=`#ifdef USE_NORMALMAP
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
#endif`,Dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iu=`#ifdef USE_TRANSMISSION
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
#endif`,su=`#ifdef USE_TRANSMISSION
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
#endif`,ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hu=`uniform sampler2D t2D;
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
}`,du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`#include <common>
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
}`,gu=`#if DEPTH_PACKING == 3200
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
}`,_u=`#define DISTANCE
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
}`,xu=`#define DISTANCE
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
}`,vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Su=`uniform float scale;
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
}`,wu=`uniform vec3 diffuse;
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
}`,yu=`#include <common>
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
}`,Eu=`uniform vec3 diffuse;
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
}`,Tu=`#define LAMBERT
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
}`,bu=`#define LAMBERT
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
}`,Au=`#define MATCAP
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
}`,Ru=`#define MATCAP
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
}`,Cu=`#define NORMAL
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
}`,Pu=`#define NORMAL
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
}`,Iu=`#define PHONG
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
}`,Lu=`#define PHONG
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
}`,Du=`#define STANDARD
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
}`,Uu=`#define STANDARD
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
}`,Nu=`#define TOON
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
}`,Fu=`#define TOON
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
}`,Ou=`uniform float size;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Bu=`#include <common>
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
}`,ku=`uniform vec3 color;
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
}`,Vu=`uniform float rotation;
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
}`,Hu=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:hh,alphahash_pars_fragment:dh,alphamap_fragment:uh,alphamap_pars_fragment:fh,alphatest_fragment:ph,alphatest_pars_fragment:mh,aomap_fragment:gh,aomap_pars_fragment:_h,batching_pars_vertex:xh,batching_vertex:vh,begin_vertex:Mh,beginnormal_vertex:Sh,bsdfs:wh,iridescence_fragment:yh,bumpmap_pars_fragment:Eh,clipping_planes_fragment:Th,clipping_planes_pars_fragment:bh,clipping_planes_pars_vertex:Ah,clipping_planes_vertex:Rh,color_fragment:Ch,color_pars_fragment:Ph,color_pars_vertex:Ih,color_vertex:Lh,common:Dh,cube_uv_reflection_fragment:Uh,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Oh,emissivemap_fragment:zh,emissivemap_pars_fragment:Bh,colorspace_fragment:kh,colorspace_pars_fragment:Vh,envmap_fragment:Hh,envmap_common_pars_fragment:Gh,envmap_pars_fragment:Wh,envmap_pars_vertex:Xh,envmap_physical_pars_fragment:nd,envmap_vertex:qh,fog_vertex:Yh,fog_pars_vertex:Zh,fog_fragment:Kh,fog_pars_fragment:$h,gradientmap_pars_fragment:jh,lightmap_pars_fragment:Jh,lights_lambert_fragment:Qh,lights_lambert_pars_fragment:td,lights_pars_begin:ed,lights_toon_fragment:id,lights_toon_pars_fragment:sd,lights_phong_fragment:od,lights_phong_pars_fragment:rd,lights_physical_fragment:ad,lights_physical_pars_fragment:ld,lights_fragment_begin:cd,lights_fragment_maps:hd,lights_fragment_end:dd,logdepthbuf_fragment:ud,logdepthbuf_pars_fragment:fd,logdepthbuf_pars_vertex:pd,logdepthbuf_vertex:md,map_fragment:gd,map_pars_fragment:_d,map_particle_fragment:xd,map_particle_pars_fragment:vd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:Sd,morphinstance_vertex:wd,morphcolor_vertex:yd,morphnormal_vertex:Ed,morphtarget_pars_vertex:Td,morphtarget_vertex:bd,normal_fragment_begin:Ad,normal_fragment_maps:Rd,normal_pars_fragment:Cd,normal_pars_vertex:Pd,normal_vertex:Id,normalmap_pars_fragment:Ld,clearcoat_normal_fragment_begin:Dd,clearcoat_normal_fragment_maps:Ud,clearcoat_pars_fragment:Nd,iridescence_pars_fragment:Fd,opaque_fragment:Od,packing:zd,premultiplied_alpha_fragment:Bd,project_vertex:kd,dithering_fragment:Vd,dithering_pars_fragment:Hd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Wd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:qd,shadowmap_vertex:Yd,shadowmask_pars_fragment:Zd,skinbase_vertex:Kd,skinning_pars_vertex:$d,skinning_vertex:jd,skinnormal_vertex:Jd,specularmap_fragment:Qd,specularmap_pars_fragment:tu,tonemapping_fragment:eu,tonemapping_pars_fragment:nu,transmission_fragment:iu,transmission_pars_fragment:su,uv_pars_fragment:ou,uv_pars_vertex:ru,uv_vertex:au,worldpos_vertex:lu,background_vert:cu,background_frag:hu,backgroundCube_vert:du,backgroundCube_frag:uu,cube_vert:fu,cube_frag:pu,depth_vert:mu,depth_frag:gu,distanceRGBA_vert:_u,distanceRGBA_frag:xu,equirect_vert:vu,equirect_frag:Mu,linedashed_vert:Su,linedashed_frag:wu,meshbasic_vert:yu,meshbasic_frag:Eu,meshlambert_vert:Tu,meshlambert_frag:bu,meshmatcap_vert:Au,meshmatcap_frag:Ru,meshnormal_vert:Cu,meshnormal_frag:Pu,meshphong_vert:Iu,meshphong_frag:Lu,meshphysical_vert:Du,meshphysical_frag:Uu,meshtoon_vert:Nu,meshtoon_frag:Fu,points_vert:Ou,points_frag:zu,shadow_vert:Bu,shadow_frag:ku,sprite_vert:Vu,sprite_frag:Hu},dt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},sn={basic:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ue([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ue([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ue([dt.points,dt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ue([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ue([dt.common,dt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ue([dt.sprite,dt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ue([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ue([dt.lights,dt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};sn.physical={uniforms:Ue([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const ms={r:0,b:0,g:0},zn=new rn,Gu=new he;function Wu(s,t,e,n,i,o,r){const a=new bt(0);let l=o===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function _(S){let v=!1;const E=g(S);E===null?f(a,l):E&&E.isColor&&(f(E,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===Ps)?(h===void 0&&(h=new C(new G(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:bi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zn.copy(v.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(zn)),h.material.toneMapped=Jt.getTransfer(E.colorSpace)!==ie,(u!==E||d!==E.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new C(new se(2,2),new Ae({name:"BackgroundMaterial",uniforms:bi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(E.colorSpace)!==ie,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,v){S.getRGB(ms,vl(s)),n.buffers.color.setClear(ms.r,ms.g,ms.b,v,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:_,addToRenderList:m,dispose:x}}function Xu(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(M,I,k,B,Z){let K=!1;const X=u(B,k,I);o!==X&&(o=X,c(o.object)),K=p(M,B,k,Z),K&&g(M,B,k,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,v(M,I,k,B),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,k){const B=k.wireframe===!0;let Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let K=Z[I.id];K===void 0&&(K={},Z[I.id]=K);let X=K[B];return X===void 0&&(X=d(l()),K[B]=X),X}function d(M){const I=[],k=[],B=[];for(let Z=0;Z<e;Z++)I[Z]=0,k[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,I,k,B){const Z=o.attributes,K=I.attributes;let X=0;const et=k.getAttributes();for(const Y in et)if(et[Y].location>=0){const _t=Z[Y];let Tt=K[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),_t===void 0||_t.attribute!==Tt||Tt&&_t.data!==Tt.data)return!0;X++}return o.attributesNum!==X||o.index!==B}function g(M,I,k,B){const Z={},K=I.attributes;let X=0;const et=k.getAttributes();for(const Y in et)if(et[Y].location>=0){let _t=K[Y];_t===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const Tt={};Tt.attribute=_t,_t&&_t.data&&(Tt.data=_t.data),Z[Y]=Tt,X++}o.attributes=Z,o.attributesNum=X,o.index=B}function _(){const M=o.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){const k=o.newAttributes,B=o.enabledAttributes,Z=o.attributeDivisors;k[M]=1,B[M]===0&&(s.enableVertexAttribArray(M),B[M]=1),Z[M]!==I&&(s.vertexAttribDivisor(M,I),Z[M]=I)}function x(){const M=o.newAttributes,I=o.enabledAttributes;for(let k=0,B=I.length;k<B;k++)I[k]!==M[k]&&(s.disableVertexAttribArray(k),I[k]=0)}function S(M,I,k,B,Z,K,X){X===!0?s.vertexAttribIPointer(M,I,k,Z,K):s.vertexAttribPointer(M,I,k,B,Z,K)}function v(M,I,k,B){_();const Z=B.attributes,K=k.getAttributes(),X=I.defaultAttributeValues;for(const et in K){const Y=K[et];if(Y.location>=0){let ht=Z[et];if(ht===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){const _t=ht.normalized,Tt=ht.itemSize,it=t.get(ht);if(it===void 0)continue;const Ft=it.buffer,j=it.type,st=it.bytesPerElement,xt=j===s.INT||j===s.UNSIGNED_INT||ht.gpuType===mr;if(ht.isInterleavedBufferAttribute){const lt=ht.data,At=lt.stride,Yt=ht.offset;if(lt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<Y.locationSize;Lt++)f(Y.location+Lt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)m(Y.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let Lt=0;Lt<Y.locationSize;Lt++)S(Y.location+Lt,Tt/Y.locationSize,j,_t,At*st,(Yt+Tt/Y.locationSize*Lt)*st,xt)}else{if(ht.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)f(Y.location+lt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let lt=0;lt<Y.locationSize;lt++)S(Y.location+lt,Tt/Y.locationSize,j,_t,Tt*st,Tt/Y.locationSize*lt*st,xt)}}else if(X!==void 0){const _t=X[et];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(Y.location,_t);break;case 3:s.vertexAttrib3fv(Y.location,_t);break;case 4:s.vertexAttrib4fv(Y.location,_t);break;default:s.vertexAttrib1fv(Y.location,_t)}}}}x()}function E(){P();for(const M in n){const I=n[M];for(const k in I){const B=I[k];for(const Z in B)h(B[Z].object),delete B[Z];delete I[k]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const k in I){const B=I[k];for(const Z in B)h(B[Z].object),delete B[Z];delete I[k]}delete n[M.id]}function A(M){for(const I in n){const k=n[I];if(k[M.id]===void 0)continue;const B=k[M.id];for(const Z in B)h(B[Z].object),delete B[Z];delete k[M.id]}}function P(){w(),r=!0,o!==i&&(o=i,c(o.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function qu(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yu(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Ze&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:E,maxSamples:b}}function Zu(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Vn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{const x=o?0:n,S=x*4;let v=f.clippingState||null;l.value=v,v=h(g,d,S,p);for(let E=0;E!==S;++E)v[E]=e[E];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==_;++S,v+=4)r.copy(u[S]).applyMatrix4(x,a),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ku(s){let t=new WeakMap;function e(r,a){return a===bo?r.mapping=Si:a===Ao&&(r.mapping=wi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===bo||a===Ao)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Yc(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const mi=4,pa=[.125,.215,.35,.446,.526,.582],Xn=20,lo=new Ar,ma=new bt;let co=null,ho=0,uo=0,fo=!1;const Hn=(1+Math.sqrt(5))/2,ui=1/Hn,ga=[new U(-Hn,ui,0),new U(Hn,ui,0),new U(-ui,0,Hn),new U(ui,0,Hn),new U(0,Hn,-ui),new U(0,Hn,ui),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],$u=new U;class ir{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=$u}=o;co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,ho,uo),this._renderer.xr.enabled=fo,t.scissorTest=!1,gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Si||t.mapping===wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:vn,format:Ze,colorSpace:Ti,depthBuffer:!1},i=_a(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_a(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ju(o)),this._blurMaterial=Ju(o,t,e)}return i}_compileMaterial(t){const e=new C(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,i,o){const l=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ma),u.toneMapping=Cn,u.autoClear=!1;const g=new zt({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),_=new C(new G,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(ma),m=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[x],o.y,o.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[x],o.z)):(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[x]));const v=this._cubeSize;gs(i,S*v,x>2?v:0,v,v),u.setRenderTarget(i),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Si||t.mapping===wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=va()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xa());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new C(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ga[(i-o-1)%ga.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new C(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Xn-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):Xn;m>Xn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xn}`);const f=[];let x=0;for(let A=0;A<Xn;++A){const P=A/_,w=Math.exp(-P*P/2);f.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const v=this._sizeLods[i],E=3*v*(i>S-mi?i-S+mi:0),b=4*(this._cubeSize-v);gs(e,E,b,3*v,2*v),l.setRenderTarget(e),l.render(u,lo)}}function ju(s){const t=[],e=[],n=[];let i=s;const o=s-mi+1+pa.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-mi?l=pa[r-s+mi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let b=0;b<p;b++){const A=b%3*2/3-1,P=b>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(w,_*g*b),S.set(d,m*g*b);const M=[b,b,b,b,b,b];v.set(M,f*g*b)}const E=new Ie;E.setAttribute("position",new nn(x,_)),E.setAttribute("uv",new nn(S,m)),E.setAttribute("faceIndex",new nn(v,f)),t.push(E),i>mi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _a(s,t,e){const n=new en(s,t,e);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ju(s,t,e){const n=new Float32Array(Xn),i=new U(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function xa(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function va(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Rr(){return`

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
	`}function Qu(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bo||l===Ao,h=l===Si||l===wi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ir(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new ir(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function tf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&kn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ef(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let S=0,v=x.length;S<v;S+=3){const E=x[S+0],b=x[S+1],A=x[S+2];d.push(E,b,b,A,A,E)}}else if(g!==void 0){const x=g.array;_=g.version;for(let S=0,v=x.length/3-1;S<v;S+=3){const E=S+0,b=S+1,A=S+2;d.push(E,b,b,A,A,E)}}else return;const m=new(ul(d)?xl:_l)(d,1);m.version=_;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function nf(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,p){s.drawElements(n,p,o,d*r),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,o,d*r,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*_[x];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function of(s,t,e){const n=new WeakMap,i=new oe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let E=a.attributes.position.count*v,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*b*4*u),P=new fl(A,E,b,u);P.type=gn,P.needsUpdate=!0;const w=v*4;for(let I=0;I<u;I++){const k=f[I],B=x[I],Z=S[I],K=E*b*4*I;for(let X=0;X<k.count;X++){const et=X*w;g===!0&&(i.fromBufferAttribute(k,X),A[K+et+0]=i.x,A[K+et+1]=i.y,A[K+et+2]=i.z,A[K+et+3]=0),_===!0&&(i.fromBufferAttribute(B,X),A[K+et+4]=i.x,A[K+et+5]=i.y,A[K+et+6]=i.z,A[K+et+7]=0),m===!0&&(i.fromBufferAttribute(Z,X),A[K+et+8]=i.x,A[K+et+9]=i.y,A[K+et+10]=i.z,A[K+et+11]=Z.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new It(E,b)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function rf(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Rl=new Ce,Ma=new El(1,1),Cl=new fl,Pl=new Ic,Il=new Sl,Sa=[],wa=[],ya=new Float32Array(16),Ea=new Float32Array(9),Ta=new Float32Array(4);function Ii(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Sa[i];if(o===void 0&&(o=new Float32Array(i),Sa[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ds(s,t){let e=wa[t];e===void 0&&(e=new Int32Array(t),wa[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function af(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),xe(e,t)}}function cf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),xe(e,t)}}function hf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),xe(e,t)}}function df(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ta.set(n),s.uniformMatrix2fv(this.addr,!1,Ta),xe(e,n)}}function uf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ea.set(n),s.uniformMatrix3fv(this.addr,!1,Ea),xe(e,n)}}function ff(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;ya.set(n),s.uniformMatrix4fv(this.addr,!1,ya),xe(e,n)}}function pf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),xe(e,t)}}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),xe(e,t)}}function _f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),xe(e,t)}}function xf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),xe(e,t)}}function Mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),xe(e,t)}}function Sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),xe(e,t)}}function wf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ma.compareFunction=dl,o=Ma):o=Rl,e.setTexture2D(t||o,i)}function yf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Pl,i)}function Ef(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Il,i)}function Tf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cl,i)}function bf(s){switch(s){case 5126:return af;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return df;case 35675:return uf;case 35676:return ff;case 5124:case 35670:return pf;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return _f;case 5125:return xf;case 36294:return vf;case 36295:return Mf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Tf}}function Af(s,t){s.uniform1fv(this.addr,t)}function Rf(s,t){const e=Ii(t,this.size,2);s.uniform2fv(this.addr,e)}function Cf(s,t){const e=Ii(t,this.size,3);s.uniform3fv(this.addr,e)}function Pf(s,t){const e=Ii(t,this.size,4);s.uniform4fv(this.addr,e)}function If(s,t){const e=Ii(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lf(s,t){const e=Ii(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Df(s,t){const e=Ii(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Uf(s,t){s.uniform1iv(this.addr,t)}function Nf(s,t){s.uniform2iv(this.addr,t)}function Ff(s,t){s.uniform3iv(this.addr,t)}function Of(s,t){s.uniform4iv(this.addr,t)}function zf(s,t){s.uniform1uiv(this.addr,t)}function Bf(s,t){s.uniform2uiv(this.addr,t)}function kf(s,t){s.uniform3uiv(this.addr,t)}function Vf(s,t){s.uniform4uiv(this.addr,t)}function Hf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);_e(n,o)||(s.uniform1iv(this.addr,o),xe(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Rl,o[r])}function Gf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);_e(n,o)||(s.uniform1iv(this.addr,o),xe(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Pl,o[r])}function Wf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);_e(n,o)||(s.uniform1iv(this.addr,o),xe(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Il,o[r])}function Xf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);_e(n,o)||(s.uniform1iv(this.addr,o),xe(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Cl,o[r])}function qf(s){switch(s){case 5126:return Af;case 35664:return Rf;case 35665:return Cf;case 35666:return Pf;case 35674:return If;case 35675:return Lf;case 35676:return Df;case 5124:case 35670:return Uf;case 35667:case 35671:return Nf;case 35668:case 35672:return Ff;case 35669:case 35673:return Of;case 5125:return zf;case 36294:return Bf;case 36295:return kf;case 36296:return Vf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Gf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return Xf}}class Yf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bf(e.type)}}class Zf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qf(e.type)}}class Kf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const po=/(\w+)(\])?(\[|\.)?/g;function ba(s,t){s.seq.push(t),s.map[t.id]=t}function $f(s,t,e){const n=s.name,i=n.length;for(po.lastIndex=0;;){const o=po.exec(n),r=po.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){ba(e,c===void 0?new Yf(a,s,t):new Zf(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Kf(a),ba(e,u)),e=u}}}class bs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);$f(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Aa(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const jf=37297;let Jf=0;function Qf(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ra=new kt;function tp(s){Jt._getMatrix(Ra,Jt.workingColorSpace,s);const t=`mat3( ${Ra.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case As:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ca(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Qf(s.getShaderSource(t),r)}else return i}function ep(s,t){const e=tp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function np(s,t){let e;switch(t){case Ya:e="Linear";break;case Za:e="Reinhard";break;case Ka:e="Cineon";break;case pr:e="ACESFilmic";break;case ja:e="AgX";break;case Ja:e="Neutral";break;case $a:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _s=new U;function ip(){Jt.getLuminanceCoefficients(_s);const s=_s.x.toFixed(4),t=_s.y.toFixed(4),e=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function op(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function ki(s){return s!==""}function Pa(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ia(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function sr(s){return s.replace(ap,cp)}const lp=new Map;function cp(s,t){let e=Wt[t];if(e===void 0){const n=lp.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sr(e)}const hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function La(s){return s.replace(hp,dp)}function dp(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Da(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function up(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function fp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Si:case wi:t="ENVMAP_TYPE_CUBE";break;case Ps:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case wi:t="ENVMAP_MODE_REFRACTION";break}return t}function mp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case lc:t="ENVMAP_BLENDING_MIX";break;case cc:t="ENVMAP_BLENDING_ADD";break}return t}function gp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _p(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=up(e),c=fp(e),h=pp(e),u=mp(e),d=gp(e),p=sp(e),g=op(o),_=i.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ki).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ki).join(`
`),f.length>0&&(f+=`
`)):(m=[Da(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),f=[Da(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Cn?np("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,ep("linearToOutputTexel",e.outputColorSpace),ip(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),r=sr(r),r=Pa(r,e),r=Ia(r,e),a=sr(a),a=Pa(a,e),a=Ia(a,e),r=La(r),a=La(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Gr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+m+r,v=x+f+a,E=Aa(i,i.VERTEX_SHADER,S),b=Aa(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(I){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(E).trim(),Z=i.getShaderInfoLog(b).trim();let K=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,b);else{const et=Ca(i,E,"vertex"),Y=Ca(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+et+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||Z==="")&&(X=!1);X&&(I.diagnostics={runnable:K,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:f}})}i.deleteShader(E),i.deleteShader(b),P=new bs(i,_),w=rp(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,jf)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let xp=0;class vp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mp(t),e.set(t,n)),n}}class Mp{constructor(t){this.id=xp++,this.code=t,this.usedTimes=0}}function Sp(s,t,e,n,i,o,r){const a=new ml,l=new vp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,k,B){const Z=k.fog,K=B.geometry,X=w.isMeshStandardMaterial?k.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),Y=et&&et.mapping===Ps?et.image.height:null,ht=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=_t!==void 0?_t.length:0;let it=0;K.morphAttributes.position!==void 0&&(it=1),K.morphAttributes.normal!==void 0&&(it=2),K.morphAttributes.color!==void 0&&(it=3);let Ft,j,st,xt;if(ht){const ne=sn[ht];Ft=ne.vertexShader,j=ne.fragmentShader}else Ft=w.vertexShader,j=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),xt=l.getFragmentShaderID(w);const lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Yt=B.isInstancedMesh===!0,Lt=B.isBatchedMesh===!0,de=!!w.map,ae=!!w.matcap,qt=!!et,D=!!w.aoMap,Le=!!w.lightMap,Xt=!!w.bumpMap,Ht=!!w.normalMap,L=!!w.displacementMap,ct=!!w.emissiveMap,at=!!w.metalnessMap,R=!!w.roughnessMap,y=w.anisotropy>0,V=w.clearcoat>0,Q=w.dispersion>0,tt=w.iridescence>0,J=w.sheen>0,Et=w.transmission>0,pt=y&&!!w.anisotropyMap,Mt=V&&!!w.clearcoatMap,$t=V&&!!w.clearcoatNormalMap,rt=V&&!!w.clearcoatRoughnessMap,St=tt&&!!w.iridescenceMap,Dt=tt&&!!w.iridescenceThicknessMap,Ut=J&&!!w.sheenColorMap,wt=J&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Gt=!!w.specularColorMap,le=!!w.specularIntensityMap,F=Et&&!!w.transmissionMap,ut=Et&&!!w.thicknessMap,$=!!w.gradientMap,nt=!!w.alphaMap,gt=w.alphaTest>0,mt=!!w.alphaHash,Bt=!!w.extensions;let ue=Cn;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ue=s.toneMapping);const Ee={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Ft,fragmentShader:j,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&B._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&B.instanceColor!==null,instancingMorph:Yt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ti,alphaToCoverage:!!w.alphaToCoverage,map:de,matcap:ae,envMap:qt,envMapMode:qt&&et.mapping,envMapCubeUVHeight:Y,aoMap:D,lightMap:Le,bumpMap:Xt,normalMap:Ht,displacementMap:d&&L,emissiveMap:ct,normalMapObjectSpace:Ht&&w.normalMapType===fc,normalMapTangentSpace:Ht&&w.normalMapType===hl,metalnessMap:at,roughnessMap:R,anisotropy:y,anisotropyMap:pt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:$t,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:tt,iridescenceMap:St,iridescenceThicknessMap:Dt,sheen:J,sheenColorMap:Ut,sheenRoughnessMap:wt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:le,transmission:Et,transmissionMap:F,thicknessMap:ut,gradientMap:$,opaque:w.transparent===!1&&w.blending===_i&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:mt,combine:w.combine,mapUv:de&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:Le&&_(w.lightMap.channel),bumpMapUv:Xt&&_(w.bumpMap.channel),normalMapUv:Ht&&_(w.normalMap.channel),displacementMapUv:L&&_(w.displacementMap.channel),emissiveMapUv:ct&&_(w.emissiveMap.channel),metalnessMapUv:at&&_(w.metalnessMap.channel),roughnessMapUv:R&&_(w.roughnessMap.channel),anisotropyMapUv:pt&&_(w.anisotropyMap.channel),clearcoatMapUv:Mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:Gt&&_(w.specularColorMap.channel),specularIntensityMapUv:le&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:ut&&_(w.thicknessMap.channel),alphaMapUv:nt&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ht||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(de||nt),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:de&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===ie,decodeVideoTextureEmissive:ct&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ye,flipSided:w.side===Re,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(x(M,w),S(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const M=g[w.type];let I;if(M){const k=sn[M];I=Hi.clone(k.uniforms)}else I=w.uniforms;return I}function E(w,M){let I;for(let k=0,B=h.length;k<B;k++){const Z=h[k];if(Z.cacheKey===M){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new _p(s,M,w,o),h.push(I)),I}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:P}}function wp(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function yp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ua(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Na(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,p,g,_,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=r(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=r(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||yp),n.length>1&&n.sort(d||Ua),i.length>1&&i.sort(d||Ua)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function Ep(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Na,s.set(n,[r])):i>=o.length?(r=new Na,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Tp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function bp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ap=0;function Rp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cp(s){const t=new Tp,e=bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,o=new he,r=new he;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,x=0,S=0,v=0,E=0,b=0,A=0;c.sort(Rp);for(let w=0,M=c.length;w<M;w++){const I=c[w],k=I.color,B=I.intensity,Z=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],B);A++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const et=I.shadow,Y=e.get(I);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=I.shadow.matrix,x++}n.directional[p]=X,p++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(B),X.distance=Z,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[_]=X;const et=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,et.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[_]=et.matrix,I.castShadow){const Y=e.get(I);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=K,v++}_++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(k).multiplyScalar(B),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const et=I.shadow,Y=e.get(I);Y.shadowIntensity=et.intensity,Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,Y.shadowCameraNear=et.camera.near,Y.shadowCameraFar=et.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=X,g++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(B),X.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=X,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=A,n.version=Ap++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const S=c[f];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(S.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Fa(s){const t=new Cp(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Pp(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Fa(s),t.set(i,[a])):o>=r.length?(a=new Fa(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ip=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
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
}`;function Dp(s,t,e){let n=new wr;const i=new It,o=new It,r=new oe,a=new th({depthPacking:uc}),l=new eh,c={},h=e.maxTextureSize,u={[Pn]:Re,[Re]:Pn,[ye]:ye},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Ip,fragmentShader:Lp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new C(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let f=this.type;this.render=function(b,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),k=s.state;k.setBlending(xn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=f!==pn&&this.type===pn,Z=f===pn&&this.type!==pn;for(let K=0,X=b.length;K<X;K++){const et=b[K],Y=et.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const ht=Y.getFrameExtents();if(i.multiply(ht),o.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ht.x),i.x=o.x*ht.x,Y.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ht.y),i.y=o.y*ht.y,Y.mapSize.y=o.y)),Y.map===null||B===!0||Z===!0){const Tt=this.type!==pn?{minFilter:Ge,magFilter:Ge}:{};Y.map!==null&&Y.map.dispose(),Y.map=new en(i.x,i.y,Tt),Y.map.texture.name=et.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const _t=Y.getViewportCount();for(let Tt=0;Tt<_t;Tt++){const it=Y.getViewport(Tt);r.set(o.x*it.x,o.y*it.y,o.x*it.z,o.y*it.w),k.viewport(r),Y.updateMatrices(et,Tt),n=Y.getFrustum(),v(A,P,Y.camera,et,this.type)}Y.isPointLightShadow!==!0&&this.type===pn&&x(Y,P),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,I)};function x(b,A){const P=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new en(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,P,p,_,null)}function S(b,A,P,w){let M=null;const I=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=M.uuid,B=A.uuid;let Z=c[k];Z===void 0&&(Z={},c[k]=Z);let K=Z[B];K===void 0&&(K=M.clone(),Z[B]=K,A.addEventListener("dispose",E)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,w===pn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=s.properties.get(M);k.light=P}return M}function v(b,A,P,w,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===pn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const B=t.update(b),Z=b.material;if(Array.isArray(Z)){const K=B.groups;for(let X=0,et=K.length;X<et;X++){const Y=K[X],ht=Z[Y.materialIndex];if(ht&&ht.visible){const _t=S(b,ht,w,M);b.onBeforeShadow(s,b,A,P,B,_t,Y),s.renderBufferDirect(P,null,B,_t,b,Y),b.onAfterShadow(s,b,A,P,B,_t,Y)}}}else if(Z.visible){const K=S(b,Z,w,M);b.onBeforeShadow(s,b,A,P,B,K,null),s.renderBufferDirect(P,null,B,K,b,null),b.onAfterShadow(s,b,A,P,B,K,null)}}const k=b.children;for(let B=0,Z=k.length;B<Z;B++)v(k[B],A,P,w,M)}function E(b){b.target.removeEventListener("dispose",E);for(const P in c){const w=c[P],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Up={[vo]:Mo,[So]:Eo,[wo]:To,[Mi]:yo,[Mo]:vo,[Eo]:So,[To]:wo,[yo]:Mi};function Np(s,t){function e(){let F=!1;const ut=new oe;let $=null;const nt=new oe(0,0,0,0);return{setMask:function(gt){$!==gt&&!F&&(s.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){F=gt},setClear:function(gt,mt,Bt,ue,Ee){Ee===!0&&(gt*=ue,mt*=ue,Bt*=ue),ut.set(gt,mt,Bt,ue),nt.equals(ut)===!1&&(s.clearColor(gt,mt,Bt,ue),nt.copy(ut))},reset:function(){F=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,$=null,nt=null,gt=null;return{setReversed:function(mt){if(ut!==mt){const Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ue=gt;gt=null,this.setClear(ue)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?lt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(mt){$!==mt&&!F&&(s.depthMask(mt),$=mt)},setFunc:function(mt){if(ut&&(mt=Up[mt]),nt!==mt){switch(mt){case vo:s.depthFunc(s.NEVER);break;case Mo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case Mi:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case Eo:s.depthFunc(s.GREATER);break;case To:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=mt}},setLocked:function(mt){F=mt},setClear:function(mt){gt!==mt&&(ut&&(mt=1-mt),s.clearDepth(mt),gt=mt)},reset:function(){F=!1,$=null,nt=null,gt=null,ut=!1}}}function i(){let F=!1,ut=null,$=null,nt=null,gt=null,mt=null,Bt=null,ue=null,Ee=null;return{setTest:function(ne){F||(ne?lt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!F&&(s.stencilMask(ne),ut=ne)},setFunc:function(ne,Ke,ln){($!==ne||nt!==Ke||gt!==ln)&&(s.stencilFunc(ne,Ke,ln),$=ne,nt=Ke,gt=ln)},setOp:function(ne,Ke,ln){(mt!==ne||Bt!==Ke||ue!==ln)&&(s.stencilOp(ne,Ke,ln),mt=ne,Bt=Ke,ue=ln)},setLocked:function(ne){F=ne},setClear:function(ne){Ee!==ne&&(s.clearStencil(ne),Ee=ne)},reset:function(){F=!1,ut=null,$=null,nt=null,gt=null,mt=null,Bt=null,ue=null,Ee=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,S=null,v=null,E=null,b=null,A=new bt(0,0,0),P=0,w=!1,M=null,I=null,k=null,B=null,Z=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,et=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=et>=2);let ht=null,_t={};const Tt=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),Ft=new oe().fromArray(Tt),j=new oe().fromArray(it);function st(F,ut,$,nt){const gt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(F,mt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<$;Bt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(ut+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return mt}const xt={};xt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),r.setFunc(Mi),Xt(!1),Ht(zr),lt(s.CULL_FACE),D(xn);function lt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Yt(F,ut){return u[F]!==ut?(s.bindFramebuffer(F,ut),u[F]=ut,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Lt(F,ut){let $=p,nt=!1;if(F){$=d.get(ut),$===void 0&&($=[],d.set(ut,$));const gt=F.textures;if($.length!==gt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Bt=gt.length;mt<Bt;mt++)$[mt]=s.COLOR_ATTACHMENT0+mt;$.length=gt.length,nt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,nt=!0);nt&&s.drawBuffers($)}function de(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const ae={[Wn]:s.FUNC_ADD,[Xl]:s.FUNC_SUBTRACT,[ql]:s.FUNC_REVERSE_SUBTRACT};ae[Yl]=s.MIN,ae[Zl]=s.MAX;const qt={[Kl]:s.ZERO,[$l]:s.ONE,[jl]:s.SRC_COLOR,[_o]:s.SRC_ALPHA,[ic]:s.SRC_ALPHA_SATURATE,[ec]:s.DST_COLOR,[Ql]:s.DST_ALPHA,[Jl]:s.ONE_MINUS_SRC_COLOR,[xo]:s.ONE_MINUS_SRC_ALPHA,[nc]:s.ONE_MINUS_DST_COLOR,[tc]:s.ONE_MINUS_DST_ALPHA,[sc]:s.CONSTANT_COLOR,[oc]:s.ONE_MINUS_CONSTANT_COLOR,[rc]:s.CONSTANT_ALPHA,[ac]:s.ONE_MINUS_CONSTANT_ALPHA};function D(F,ut,$,nt,gt,mt,Bt,ue,Ee,ne){if(F===xn){_===!0&&(At(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),F!==Wl){if(F!==m||ne!==w){if((f!==Wn||v!==Wn)&&(s.blendEquation(s.FUNC_ADD),f=Wn,v=Wn),ne)switch(F){case _i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $n:s.blendFunc(s.ONE,s.ONE);break;case Br:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kr:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $n:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Br:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kr:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,S=null,E=null,b=null,A.set(0,0,0),P=0,m=F,w=ne}return}gt=gt||ut,mt=mt||$,Bt=Bt||nt,(ut!==f||gt!==v)&&(s.blendEquationSeparate(ae[ut],ae[gt]),f=ut,v=gt),($!==x||nt!==S||mt!==E||Bt!==b)&&(s.blendFuncSeparate(qt[$],qt[nt],qt[mt],qt[Bt]),x=$,S=nt,E=mt,b=Bt),(ue.equals(A)===!1||Ee!==P)&&(s.blendColor(ue.r,ue.g,ue.b,Ee),A.copy(ue),P=Ee),m=F,w=!1}function Le(F,ut){F.side===ye?At(s.CULL_FACE):lt(s.CULL_FACE);let $=F.side===Re;ut&&($=!$),Xt($),F.blending===_i&&F.transparent===!1?D(xn):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),o.setMask(F.colorWrite);const nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Ht(F){F!==Hl?(lt(s.CULL_FACE),F!==I&&(F===zr?s.cullFace(s.BACK):F===Gl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),I=F}function L(F){F!==k&&(X&&s.lineWidth(F),k=F)}function ct(F,ut,$){F?(lt(s.POLYGON_OFFSET_FILL),(B!==ut||Z!==$)&&(s.polygonOffset(ut,$),B=ut,Z=$)):At(s.POLYGON_OFFSET_FILL)}function at(F){F?lt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function R(F){F===void 0&&(F=s.TEXTURE0+K-1),ht!==F&&(s.activeTexture(F),ht=F)}function y(F,ut,$){$===void 0&&(ht===null?$=s.TEXTURE0+K-1:$=ht);let nt=_t[$];nt===void 0&&(nt={type:void 0,texture:void 0},_t[$]=nt),(nt.type!==F||nt.texture!==ut)&&(ht!==$&&(s.activeTexture($),ht=$),s.bindTexture(F,ut||xt[F]),nt.type=F,nt.texture=ut)}function V(){const F=_t[ht];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Ft.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Ft.copy(F))}function wt(F){j.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function Kt(F,ut){let $=c.get(ut);$===void 0&&($=new WeakMap,c.set(ut,$));let nt=$.get(F);nt===void 0&&(nt=s.getUniformBlockIndex(ut,F.name),$.set(F,nt))}function Gt(F,ut){const nt=c.get(ut).get(F);l.get(ut)!==nt&&(s.uniformBlockBinding(ut,nt,F.__bindingPointIndex),l.set(ut,nt))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,_t={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,S=null,v=null,E=null,b=null,A=new bt(0,0,0),P=0,w=!1,M=null,I=null,k=null,B=null,Z=null,Ft.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:lt,disable:At,bindFramebuffer:Yt,drawBuffers:Lt,useProgram:de,setBlending:D,setMaterial:Le,setFlipSided:Xt,setCullFace:Ht,setLineWidth:L,setPolygonOffset:ct,setScissorTest:at,activeTexture:R,bindTexture:y,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:St,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:$t,texStorage3D:rt,texSubImage2D:J,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:Ut,viewport:wt,reset:le}}function Fp(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):Cs("canvas")}function _(R,y,V){let Q=1;const tt=at(R);if((tt.width>V||tt.height>V)&&(Q=V/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(Q*tt.width),Et=Math.floor(Q*tt.height);u===void 0&&(u=g(J,Et));const pt=y?g(J,Et):u;return pt.width=J,pt.height=Et,pt.getContext("2d").drawImage(R,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Et+")."),pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,y,V,Q,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=y;if(y===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),y===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),y===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),y===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),y===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),y===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),y===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),y===s.RGBA){const Et=tt?As:Jt.getTransfer(Q);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=Et===ie?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,y){let V;return R?y===null||y===jn||y===yi?V=s.DEPTH24_STENCIL8:y===gn?V=s.DEPTH32F_STENCIL8:y===Vi&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===jn||y===yi?V=s.DEPTH_COMPONENT24:y===gn?V=s.DEPTH_COMPONENT32F:y===Vi&&(V=s.DEPTH_COMPONENT16),V}function E(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ge&&R.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function b(R){const y=R.target;y.removeEventListener("dispose",b),P(y),y.isVideoTexture&&h.delete(y)}function A(R){const y=R.target;y.removeEventListener("dispose",A),M(y)}function P(R){const y=n.get(R);if(y.__webglInit===void 0)return;const V=R.source,Q=d.get(V);if(Q){const tt=Q[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(R),Object.keys(Q).length===0&&d.delete(V)}n.remove(R)}function w(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const V=R.source,Q=d.get(V);delete Q[y.__cacheKey],r.memory.textures--}function M(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let tt=0;tt<y.__webglFramebuffer[Q].length;tt++)s.deleteFramebuffer(y.__webglFramebuffer[Q][tt]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=R.textures;for(let Q=0,tt=V.length;Q<tt;Q++){const J=n.get(V[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(V[Q])}n.remove(R)}let I=0;function k(){I=0}function B(){const R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function Z(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function K(R,y){const V=n.get(R);if(R.isVideoTexture&&L(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,R,y);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+y)}function X(R,y){const V=n.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+y)}function et(R,y){const V=n.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,y);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+y)}function Y(R,y){const V=n.get(R);if(R.version>0&&V.__version!==R.version){st(V,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+y)}const ht={[Ne]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[Ro]:s.MIRRORED_REPEAT},_t={[Ge]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[Ki]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Fs]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},Tt={[pc]:s.NEVER,[Mc]:s.ALWAYS,[mc]:s.LESS,[dl]:s.LEQUAL,[gc]:s.EQUAL,[vc]:s.GEQUAL,[_c]:s.GREATER,[xc]:s.NOTEQUAL};function it(R,y){if(y.type===gn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===Fs||y.magFilter===Ki||y.magFilter===Zn||y.minFilter===on||y.minFilter===Fs||y.minFilter===Ki||y.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ht[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ht[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ht[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_t[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ge||y.minFilter!==Ki&&y.minFilter!==Zn||y.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ft(R,y){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",b));const Q=y.source;let tt=d.get(Q);tt===void 0&&(tt={},d.set(Q,tt));const J=Z(y);if(J!==R.__cacheKey){tt[J]===void 0&&(tt[J]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[J].usedTimes++;const Et=tt[R.__cacheKey];Et!==void 0&&(tt[R.__cacheKey].usedTimes--,Et.usedTimes===0&&w(y)),R.__cacheKey=J,R.__webglTexture=tt[J].texture}return V}function j(R,y,V){let Q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=s.TEXTURE_3D);const tt=Ft(R,y),J=y.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+V);const Et=n.get(J);if(J.version!==Et.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);const pt=Jt.getPrimaries(Jt.workingColorSpace),Mt=y.colorSpace===Rn?null:Jt.getPrimaries(y.colorSpace),$t=y.colorSpace===Rn||pt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let rt=_(y.image,!1,i.maxTextureSize);rt=ct(y,rt);const St=o.convert(y.format,y.colorSpace),Dt=o.convert(y.type);let Ut=S(y.internalFormat,St,Dt,y.colorSpace,y.isVideoTexture);it(Q,y);let wt;const Kt=y.mipmaps,Gt=y.isVideoTexture!==!0,le=Et.__version===void 0||tt===!0,F=J.dataReady,ut=E(y,rt);if(y.isDepthTexture)Ut=v(y.format===Ei,y.type),le&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ut,rt.width,rt.height,0,St,Dt,null));else if(y.isDataTexture)if(Kt.length>0){Gt&&le&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)wt=Kt[$],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Dt,wt.data):e.texImage2D(s.TEXTURE_2D,$,Ut,wt.width,wt.height,0,St,Dt,wt.data);y.generateMipmaps=!1}else Gt?(le&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,rt.width,rt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Dt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,rt.width,rt.height,0,St,Dt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Gt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,Kt[0].width,Kt[0].height,rt.depth);for(let $=0,nt=Kt.length;$<nt;$++)if(wt=Kt[$],y.format!==Ze)if(St!==null)if(Gt){if(F)if(y.layerUpdates.size>0){const gt=fa(wt.width,wt.height,y.format,y.type);for(const mt of y.layerUpdates){const Bt=wt.data.subarray(mt*gt/wt.data.BYTES_PER_ELEMENT,(mt+1)*gt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,mt,wt.width,wt.height,1,St,Bt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,rt.depth,St,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ut,wt.width,wt.height,rt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,rt.depth,St,Dt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ut,wt.width,wt.height,rt.depth,0,St,Dt,wt.data)}else{Gt&&le&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)wt=Kt[$],y.format!==Ze?St!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ut,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,wt.width,wt.height,St,Dt,wt.data):e.texImage2D(s.TEXTURE_2D,$,Ut,wt.width,wt.height,0,St,Dt,wt.data)}else if(y.isDataArrayTexture)if(Gt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,rt.width,rt.height,rt.depth),F)if(y.layerUpdates.size>0){const $=fa(rt.width,rt.height,y.format,y.type);for(const nt of y.layerUpdates){const gt=rt.data.subarray(nt*$/rt.data.BYTES_PER_ELEMENT,(nt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,St,Dt,gt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Dt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,St,Dt,rt.data);else if(y.isData3DTexture)Gt?(le&&e.texStorage3D(s.TEXTURE_3D,ut,Ut,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Dt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,St,Dt,rt.data);else if(y.isFramebufferTexture){if(le)if(Gt)e.texStorage2D(s.TEXTURE_2D,ut,Ut,rt.width,rt.height);else{let $=rt.width,nt=rt.height;for(let gt=0;gt<ut;gt++)e.texImage2D(s.TEXTURE_2D,gt,Ut,$,nt,0,St,Dt,null),$>>=1,nt>>=1}}else if(Kt.length>0){if(Gt&&le){const $=at(Kt[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ut,$.width,$.height)}for(let $=0,nt=Kt.length;$<nt;$++)wt=Kt[$],Gt?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St,Dt,wt):e.texImage2D(s.TEXTURE_2D,$,Ut,St,Dt,wt);y.generateMipmaps=!1}else if(Gt){if(le){const $=at(rt);e.texStorage2D(s.TEXTURE_2D,ut,Ut,$.width,$.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Dt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ut,St,Dt,rt);m(y)&&f(Q),Et.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function st(R,y,V){if(y.image.length!==6)return;const Q=Ft(R,y),tt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);const J=n.get(tt);if(tt.version!==J.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);const Et=Jt.getPrimaries(Jt.workingColorSpace),pt=y.colorSpace===Rn?null:Jt.getPrimaries(y.colorSpace),Mt=y.colorSpace===Rn||Et===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const $t=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,St=[];for(let nt=0;nt<6;nt++)!$t&&!rt?St[nt]=_(y.image[nt],!0,i.maxCubemapSize):St[nt]=rt?y.image[nt].image:y.image[nt],St[nt]=ct(y,St[nt]);const Dt=St[0],Ut=o.convert(y.format,y.colorSpace),wt=o.convert(y.type),Kt=S(y.internalFormat,Ut,wt,y.colorSpace),Gt=y.isVideoTexture!==!0,le=J.__version===void 0||Q===!0,F=tt.dataReady;let ut=E(y,Dt);it(s.TEXTURE_CUBE_MAP,y);let $;if($t){Gt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Kt,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){$=St[nt].mipmaps;for(let gt=0;gt<$.length;gt++){const mt=$[gt];y.format!==Ze?Ut!==null?Gt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,mt.width,mt.height,Ut,wt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Kt,mt.width,mt.height,0,Ut,wt,mt.data)}}}else{if($=y.mipmaps,Gt&&le){$.length>0&&ut++;const nt=at(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St[nt].width,St[nt].height,Ut,wt,St[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,St[nt].width,St[nt].height,0,Ut,wt,St[nt].data);for(let gt=0;gt<$.length;gt++){const Bt=$[gt].image[nt].image;Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Bt.width,Bt.height,Ut,wt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Kt,Bt.width,Bt.height,0,Ut,wt,Bt.data)}}else{Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,wt,St[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Ut,wt,St[nt]);for(let gt=0;gt<$.length;gt++){const mt=$[gt];Gt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Ut,wt,mt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Kt,Ut,wt,mt.image[nt])}}}m(y)&&f(s.TEXTURE_CUBE_MAP),J.__version=tt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function xt(R,y,V,Q,tt,J){const Et=o.convert(V.format,V.colorSpace),pt=o.convert(V.type),Mt=S(V.internalFormat,Et,pt,V.colorSpace),$t=n.get(y),rt=n.get(V);if(rt.__renderTarget=y,!$t.__hasExternalTextures){const St=Math.max(1,y.width>>J),Dt=Math.max(1,y.height>>J);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,Mt,St,Dt,y.depth,0,Et,pt,null):e.texImage2D(tt,J,Mt,St,Dt,0,Et,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Ht(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,tt,rt.__webglTexture,0,Xt(y)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,tt,rt.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(R,y,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const Q=y.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,J=v(y.stencilBuffer,tt),Et=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=Xt(y);Ht(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,J,y.width,y.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,J,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,J,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,R)}else{const Q=y.textures;for(let tt=0;tt<Q.length;tt++){const J=Q[tt],Et=o.convert(J.format,J.colorSpace),pt=o.convert(J.type),Mt=S(J.internalFormat,Et,pt,J.colorSpace),$t=Xt(y);V&&Ht(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,Mt,y.width,y.height):Ht(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$t,Mt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const tt=Q.__webglTexture,J=Xt(y);if(y.depthTexture.format===xi)Ht(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Ei)Ht(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Yt(R){const y=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=Q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");At(y.__webglFramebuffer,R)}else if(V){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=s.createRenderbuffer(),lt(y.__webglDepthbuffer[Q],R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),lt(y.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(R,y,V){const Q=n.get(R);y!==void 0&&xt(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Yt(R)}function de(R){const y=R.texture,V=n.get(R),Q=n.get(y);R.addEventListener("dispose",A);const tt=R.textures,J=R.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=y.version,r.memory.textures++),J){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)V.__webglFramebuffer[pt][Mt]=s.createFramebuffer()}else V.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)V.__webglFramebuffer[pt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Et)for(let pt=0,Mt=tt.length;pt<Mt;pt++){const $t=n.get(tt[pt]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&Ht(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){const Mt=tt[pt];V.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const $t=o.convert(Mt.format,Mt.colorSpace),rt=o.convert(Mt.type),St=S(Mt.internalFormat,$t,rt,Mt.colorSpace,R.isXRRenderTarget===!0),Dt=Xt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,St,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),it(s.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)xt(V.__webglFramebuffer[pt][Mt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else xt(V.__webglFramebuffer[pt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,Mt=tt.length;pt<Mt;pt++){const $t=tt[pt],rt=n.get($t);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),it(s.TEXTURE_2D,$t),xt(V.__webglFramebuffer,R,$t,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),m($t)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),it(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)xt(V.__webglFramebuffer[Mt],R,y,s.COLOR_ATTACHMENT0,pt,Mt);else xt(V.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,pt,0);m(y)&&f(pt),e.unbindTexture()}R.depthBuffer&&Yt(R)}function ae(R){const y=R.textures;for(let V=0,Q=y.length;V<Q;V++){const tt=y[V];if(m(tt)){const J=x(R),Et=n.get(tt).__webglTexture;e.bindTexture(J,Et),f(J),e.unbindTexture()}}}const qt=[],D=[];function Le(R){if(R.samples>0){if(Ht(R)===!1){const y=R.textures,V=R.width,Q=R.height;let tt=s.COLOR_BUFFER_BIT;const J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(R),pt=y.length>1;if(pt)for(let Mt=0;Mt<y.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Mt=0;Mt<y.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const $t=n.get(y[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$t,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,tt,s.NEAREST),l===!0&&(qt.length=0,D.length=0,qt.push(s.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(qt.push(J),D.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<y.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const $t=n.get(y[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Xt(R){return Math.min(i.maxSamples,R.samples)}function Ht(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function L(R){const y=r.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function ct(R,y){const V=R.colorSpace,Q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ti&&V!==Rn&&(Jt.getTransfer(V)===ie?(Q!==Ze||tt!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function at(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=Y,this.rebindTextures=Lt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ht}function Op(s,t){function e(n,i=Rn){let o;const r=Jt.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===gr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_r)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return s.BYTE;if(n===el)return s.SHORT;if(n===Vi)return s.UNSIGNED_SHORT;if(n===mr)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===Ze)return s.RGBA;if(n===ol)return s.LUMINANCE;if(n===rl)return s.LUMINANCE_ALPHA;if(n===xi)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===al)return s.RED;if(n===xr)return s.RED_INTEGER;if(n===ll)return s.RG;if(n===vr)return s.RG_INTEGER;if(n===Mr)return s.RGBA_INTEGER;if(n===Ss||n===ws||n===ys||n===Es)if(r===ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ss)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ws)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ss)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ws)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Io||n===Lo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Co)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Uo||n===No)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Do||n===Uo)return r===ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===No)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fo||n===Oo||n===zo||n===Bo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Ko)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Fo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===$o||n===jo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ts)return r===ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===Jo||n===Qo||n===tr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ts)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bp=`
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

}`;class kp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ce,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:zp,fragmentShader:Bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new C(new se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vp extends Ri{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new kp,m=e.getContextAttributes();let f=null,x=null;const S=[],v=[],E=new It;let b=null;const A=new He;A.viewport=new oe;const P=new He;P.viewport=new oe;const w=[A,P],M=new rh;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=S[j];return st===void 0&&(st=new so,S[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=S[j];return st===void 0&&(st=new so,S[j]=st),st.getGripSpace()},this.getHand=function(j){let st=S[j];return st===void 0&&(st=new so,S[j]=st),st.getHandSpace()};function B(j){const st=v.indexOf(j.inputSource);if(st===-1)return;const xt=S[st];xt!==void 0&&(xt.update(j.inputSource,j.frame,c||r),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",K);for(let j=0;j<S.length;j++){const st=v[j];st!==null&&(v[j]=null,S[j].disconnect(st))}I=null,k=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,lt=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Ei:xi,lt=m.stencil?yi:jn);const Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new en(d.textureWidth,d.textureHeight,{format:Ze,type:Sn,depthTexture:new El(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new en(p.framebufferWidth,p.framebufferHeight,{format:Ze,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(j){for(let st=0;st<j.removed.length;st++){const xt=j.removed[st],lt=v.indexOf(xt);lt>=0&&(v[lt]=null,S[lt].disconnect(xt))}for(let st=0;st<j.added.length;st++){const xt=j.added[st];let lt=v.indexOf(xt);if(lt===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=v.length){v.push(xt),lt=Yt;break}else if(v[Yt]===null){v[Yt]=xt,lt=Yt;break}if(lt===-1)break}const At=S[lt];At&&At.connect(xt)}}const X=new U,et=new U;function Y(j,st,xt){X.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(xt.matrixWorld);const lt=X.distanceTo(et),At=st.projectionMatrix.elements,Yt=xt.projectionMatrix.elements,Lt=At[14]/(At[10]-1),de=At[14]/(At[10]+1),ae=(At[9]+1)/At[5],qt=(At[9]-1)/At[5],D=(At[8]-1)/At[0],Le=(Yt[8]+1)/Yt[0],Xt=Lt*D,Ht=Lt*Le,L=lt/(-D+Le),ct=L*-D;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ct),j.translateZ(L),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),At[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const at=Lt+L,R=de+L,y=Xt-ct,V=Ht+(lt-ct),Q=ae*de/R*at,tt=qt*de/R*at;j.projectionMatrix.makePerspective(y,V,Q,tt,at,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ht(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,xt=j.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),M.near=P.near=A.near=st,M.far=P.far=A.far=xt,(I!==M.near||k!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,k=M.far),A.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const lt=j.parent,At=M.cameras;ht(M,lt);for(let Yt=0;Yt<At.length;Yt++)ht(At[Yt],lt);At.length===2?Y(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),_t(j,M,lt)};function _t(j,st,xt){xt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=er*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Tt=null;function it(j,st){if(h=st.getViewerPose(c||r),g=st,h!==null){const xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let lt=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Lt=0;Lt<xt.length;Lt++){const de=xt[Lt];let ae=null;if(p!==null)ae=p.getViewport(de);else{const D=u.getViewSubImage(d,de);ae=D.viewport,Lt===0&&(t.setRenderTargetTextures(x,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(x))}let qt=w[Lt];qt===void 0&&(qt=new He,qt.layers.enable(Lt),qt.viewport=new oe,w[Lt]=qt),qt.matrix.fromArray(de.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(de.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ae.x,ae.y,ae.width,ae.height),Lt===0&&(M.matrix.copy(qt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(qt)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Lt=u.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,i.renderState)}}for(let xt=0;xt<S.length;xt++){const lt=v[xt],At=S[xt];lt!==null&&At!==void 0&&At.update(lt,st,c||r)}Tt&&Tt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Ft=new Al;Ft.setAnimationLoop(it),this.setAnimationLoop=function(j){Tt=j},this.dispose=function(){}}}const Bn=new rn,Hp=new he;function Gp(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,vl(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,x,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),_(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Re&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Re&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),S=x.envMap,v=x.envMapRotation;S&&(m.envMap.value=S,Bn.copy(v),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),m.envMapRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Bn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Re&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wp(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const v=S.program;n.uniformBlockBinding(x,v)}function c(x,S){let v=i[x.id];v===void 0&&(g(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));const E=S.program;n.updateUBOMapping(x,E);const b=t.render.frame;o[x.id]!==b&&(d(x),o[x.id]=b)}function h(x){const S=u();x.__bindingPointIndex=S;const v=s.createBuffer(),E=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const S=i[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,A=v.length;b<A;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,M=P.length;w<M;w++){const I=P[w];if(p(I,b,w,E)===!0){const k=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let Z=0;for(let K=0;K<B.length;K++){const X=B[K],et=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,k+Z,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,Z),Z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,S,v,E){const b=x.value,A=S+"_"+v;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{const P=E[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(x){const S=x.uniforms;let v=0;const E=16;for(let A=0,P=S.length;A<P;A++){const w=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,I=w.length;M<I;M++){const k=w[M],B=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,K=B.length;Z<K;Z++){const X=B[Z],et=_(X),Y=v%E,ht=Y%et.boundary,_t=Y+ht;v+=ht,_t!==0&&E-_t<et.storage&&(v+=E-_t),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=et.storage}}}const b=v%E;return b>0&&(v+=E-b),x.__size=v,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const v=r.indexOf(S.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete o[S.id]}function f(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:l,update:c,dispose:f}}class Xp{constructor(t={}){const{canvas:e=wc(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Cn,this.toneMappingExposure=1;const v=this;let E=!1,b=0,A=0,P=null,w=-1,M=null;const I=new oe,k=new oe;let B=null;const Z=new bt(0);let K=0,X=e.width,et=e.height,Y=1,ht=null,_t=null;const Tt=new oe(0,0,X,et),it=new oe(0,0,X,et);let Ft=!1;const j=new wr;let st=!1,xt=!1;this.transmissionResolutionScale=1;const lt=new he,At=new he,Yt=new U,Lt=new oe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function qt(){return P===null?Y:1}let D=n;function Le(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fr}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const O="webgl2";if(D=Le(O,T),D===null)throw Le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xt,Ht,L,ct,at,R,y,V,Q,tt,J,Et,pt,Mt,$t,rt,St,Dt,Ut,wt,Kt,Gt,le,F;function ut(){Xt=new tf(D),Xt.init(),Gt=new Op(D,Xt),Ht=new Yu(D,Xt,t,Gt),L=new Np(D,Xt),Ht.reverseDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ct=new sf(D),at=new wp,R=new Fp(D,Xt,L,at,Ht,Gt,ct),y=new Ku(v),V=new Qu(v),Q=new ch(D),le=new Xu(D,Q),tt=new ef(D,Q,ct,le),J=new rf(D,tt,Q,ct),Ut=new of(D,Ht,R),rt=new Zu(at),Et=new Sp(v,y,V,Xt,Ht,le,rt),pt=new Gp(v,at),Mt=new Ep,$t=new Pp(Xt),Dt=new Wu(v,y,V,L,J,p,l),St=new Dp(v,J,Ht),F=new Wp(D,ct,Ht,L),wt=new qu(D,Xt,ct),Kt=new nf(D,Xt,ct),ct.programs=Et.programs,v.capabilities=Ht,v.extensions=Xt,v.properties=at,v.renderLists=Mt,v.shadowMap=St,v.state=L,v.info=ct}ut();const $=new Vp(v,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(X,et,!1))},this.getSize=function(T){return T.set(X,et)},this.setSize=function(T,O,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,et=O,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),W===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(X*Y,et*Y).floor()},this.setDrawingBufferSize=function(T,O,W){X=T,et=O,Y=W,e.width=Math.floor(T*W),e.height=Math.floor(O*W),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,O,W,q){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,O,W,q),L.viewport(I.copy(Tt).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,O,W,q){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,O,W,q),L.scissor(k.copy(it).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){L.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,W=!0){let q=0;if(T){let z=!1;if(P!==null){const ot=P.texture.format;z=ot===Mr||ot===vr||ot===xr}if(z){const ot=P.texture.type,ft=ot===Sn||ot===jn||ot===Vi||ot===yi||ot===gr||ot===_r,vt=Dt.getClearColor(),yt=Dt.getClearAlpha(),Nt=vt.r,Ot=vt.g,Rt=vt.b;ft?(g[0]=Nt,g[1]=Ot,g[2]=Rt,g[3]=yt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Nt,_[1]=Ot,_[2]=Rt,_[3]=yt,D.clearBufferiv(D.COLOR,0,_))}else q|=D.COLOR_BUFFER_BIT}O&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Dt.dispose(),Mt.dispose(),$t.dispose(),at.dispose(),y.dispose(),V.dispose(),J.dispose(),le.dispose(),F.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ir),$.removeEventListener("sessionend",Lr),Ln.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=ct.autoReset,O=St.enabled,W=St.autoUpdate,q=St.needsUpdate,z=St.type;ut(),ct.autoReset=T,St.enabled=O,St.autoUpdate=W,St.needsUpdate=q,St.type=z}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){const O=T.target;O.removeEventListener("dispose",Bt),ue(O)}function ue(T){Ee(T),at.remove(T)}function Ee(T){const O=at.get(T).programs;O!==void 0&&(O.forEach(function(W){Et.releaseProgram(W)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,q,z,ot){O===null&&(O=de);const ft=z.isMesh&&z.matrixWorld.determinant()<0,vt=Ul(T,O,W,q,z);L.setMaterial(q,ft);let yt=W.index,Nt=1;if(q.wireframe===!0){if(yt=tt.getWireframeAttribute(W),yt===void 0)return;Nt=2}const Ot=W.drawRange,Rt=W.attributes.position;let jt=Ot.start*Nt,te=(Ot.start+Ot.count)*Nt;ot!==null&&(jt=Math.max(jt,ot.start*Nt),te=Math.min(te,(ot.start+ot.count)*Nt)),yt!==null?(jt=Math.max(jt,0),te=Math.min(te,yt.count)):Rt!=null&&(jt=Math.max(jt,0),te=Math.min(te,Rt.count));const me=te-jt;if(me<0||me===1/0)return;le.setup(z,q,vt,W,yt);let fe,Qt=wt;if(yt!==null&&(fe=Q.get(yt),Qt=Kt,Qt.setIndex(fe)),z.isMesh)q.wireframe===!0?(L.setLineWidth(q.wireframeLinewidth*qt()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(z.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),L.setLineWidth(Pt*qt()),z.isLineSegments?Qt.setMode(D.LINES):z.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else z.isPoints?Qt.setMode(D.POINTS):z.isSprite&&Qt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Pt=z._multiDrawStarts,Se=z._multiDrawCounts,ee=z._multiDrawCount,$e=yt?Q.get(yt).bytesPerElement:1,Jn=at.get(q).currentProgram.getUniforms();for(let Be=0;Be<ee;Be++)Jn.setValue(D,"_gl_DrawID",Be),Qt.render(Pt[Be]/$e,Se[Be])}else if(z.isInstancedMesh)Qt.renderInstances(jt,me,z.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Se=Math.min(W.instanceCount,Pt);Qt.renderInstances(jt,me,Se)}else Qt.render(jt,me)};function ne(T,O,W){T.transparent===!0&&T.side===ye&&T.forceSinglePass===!1?(T.side=Re,T.needsUpdate=!0,Zi(T,O,W),T.side=Pn,T.needsUpdate=!0,Zi(T,O,W),T.side=ye):Zi(T,O,W)}this.compile=function(T,O,W=null){W===null&&(W=T),f=$t.get(W),f.init(O),S.push(f),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),T!==W&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const vt=ot[ft];ne(vt,W,z),q.add(vt)}else ne(ot,W,z),q.add(ot)}),f=S.pop(),q},this.compileAsync=function(T,O,W=null){const q=this.compile(T,O,W);return new Promise(z=>{function ot(){if(q.forEach(function(ft){at.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){z(T);return}setTimeout(ot,10)}Xt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ke=null;function ln(T){Ke&&Ke(T)}function Ir(){Ln.stop()}function Lr(){Ln.start()}const Ln=new Al;Ln.setAnimationLoop(ln),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(T){Ke=T,$.setAnimationLoop(T),T===null?Ln.stop():Ln.start()},$.addEventListener("sessionstart",Ir),$.addEventListener("sessionend",Lr),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,P),f=$t.get(T,S.length),f.init(O),S.push(f),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(At),xt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,xt),m=Mt.get(T,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&Us(ot,O,-1/0,v.sortObjects)}Us(T,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,_t),ae=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ae&&Dt.addToRenderList(m,T),this.info.render.frame++,st===!0&&rt.beginShadows();const W=f.state.shadowsArray;St.render(W,T,O),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ot=O.cameras;if(z.length>0)for(let ft=0,vt=ot.length;ft<vt;ft++){const yt=ot[ft];Ur(q,z,T,yt)}ae&&Dt.render(T);for(let ft=0,vt=ot.length;ft<vt;ft++){const yt=ot[ft];Dr(m,T,yt,yt.viewport)}}else z.length>0&&Ur(q,z,T,O),ae&&Dt.render(T),Dr(m,T,O);P!==null&&A===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,O),le.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],st===!0&&rt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Us(T,O,W,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){q&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(At);const ft=J.update(T),vt=T.material;vt.visible&&m.push(T,ft,vt,W,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const ft=J.update(T),vt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Lt.copy(ft.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(At)),Array.isArray(vt)){const yt=ft.groups;for(let Nt=0,Ot=yt.length;Nt<Ot;Nt++){const Rt=yt[Nt],jt=vt[Rt.materialIndex];jt&&jt.visible&&m.push(T,ft,jt,W,Lt.z,Rt)}}else vt.visible&&m.push(T,ft,vt,W,Lt.z,null)}}const ot=T.children;for(let ft=0,vt=ot.length;ft<vt;ft++)Us(ot[ft],O,W,q)}function Dr(T,O,W,q){const z=T.opaque,ot=T.transmissive,ft=T.transparent;f.setupLightsView(W),st===!0&&rt.setGlobalState(v.clippingPlanes,W),q&&L.viewport(I.copy(q)),z.length>0&&Yi(z,O,W),ot.length>0&&Yi(ot,O,W),ft.length>0&&Yi(ft,O,W),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Ur(T,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new en(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?vn:Sn,minFilter:Zn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ot=f.state.transmissionRenderTarget[q.id],ft=q.viewport||I;ot.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);const vt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(Z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),ae&&Dt.render(W);const yt=v.toneMapping;v.toneMapping=Cn;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),st===!0&&rt.setGlobalState(v.clippingPlanes,q),Yi(T,W,q),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Rt=0,jt=O.length;Rt<jt;Rt++){const te=O[Rt],me=te.object,fe=te.geometry,Qt=te.material,Pt=te.group;if(Qt.side===ye&&me.layers.test(q.layers)){const Se=Qt.side;Qt.side=Re,Qt.needsUpdate=!0,Nr(me,W,q,fe,Qt,Pt),Qt.side=Se,Qt.needsUpdate=!0,Ot=!0}}Ot===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}v.setRenderTarget(vt),v.setClearColor(Z,K),Nt!==void 0&&(q.viewport=Nt),v.toneMapping=yt}function Yi(T,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ot=T.length;z<ot;z++){const ft=T[z],vt=ft.object,yt=ft.geometry,Nt=q===null?ft.material:q,Ot=ft.group;vt.layers.test(W.layers)&&Nr(vt,O,W,yt,Nt,Ot)}}function Nr(T,O,W,q,z,ot){T.onBeforeRender(v,O,W,q,z,ot),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,O,W,q,T,ot),z.transparent===!0&&z.side===ye&&z.forceSinglePass===!1?(z.side=Re,z.needsUpdate=!0,v.renderBufferDirect(W,O,q,z,T,ot),z.side=Pn,z.needsUpdate=!0,v.renderBufferDirect(W,O,q,z,T,ot),z.side=ye):v.renderBufferDirect(W,O,q,z,T,ot),T.onAfterRender(v,O,W,q,z,ot)}function Zi(T,O,W){O.isScene!==!0&&(O=de);const q=at.get(T),z=f.state.lights,ot=f.state.shadowsArray,ft=z.state.version,vt=Et.getParameters(T,z.state,ot,O,W),yt=Et.getProgramCacheKey(vt);let Nt=q.programs;q.environment=T.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(T.isMeshStandardMaterial?V:y).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Bt),Nt=new Map,q.programs=Nt);let Ot=Nt.get(yt);if(Ot!==void 0){if(q.currentProgram===Ot&&q.lightsStateVersion===ft)return Or(T,vt),Ot}else vt.uniforms=Et.getUniforms(T),T.onBeforeCompile(vt,v),Ot=Et.acquireProgram(vt,yt),Nt.set(yt,Ot),q.uniforms=vt.uniforms;const Rt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),Or(T,vt),q.needsLights=Fl(T),q.lightsStateVersion=ft,q.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Ot,q.uniformsList=null,Ot}function Fr(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Or(T,O){const W=at.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ul(T,O,W,q,z){O.isScene!==!0&&(O=de),R.resetTextureUnits();const ot=O.fog,ft=q.isMeshStandardMaterial?O.environment:null,vt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ti,yt=(q.isMeshStandardMaterial?V:y).get(q.envMap||ft),Nt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,te=!!W.morphAttributes.color;let me=Cn;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=v.toneMapping);const fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=fe!==void 0?fe.length:0,Pt=at.get(q),Se=f.state.lights;if(st===!0&&(xt===!0||T!==M)){const De=T===M&&q.id===w;rt.setState(q,T,De)}let ee=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Se.state.version||Pt.outputColorSpace!==vt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==yt||q.fog===!0&&Pt.fog!==ot||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Nt||Pt.vertexTangents!==Ot||Pt.morphTargets!==Rt||Pt.morphNormals!==jt||Pt.morphColors!==te||Pt.toneMapping!==me||Pt.morphTargetsCount!==Qt)&&(ee=!0):(ee=!0,Pt.__version=q.version);let $e=Pt.currentProgram;ee===!0&&($e=Zi(q,O,z));let Jn=!1,Be=!1,Di=!1;const ce=$e.getUniforms(),Xe=Pt.uniforms;if(L.useProgram($e.program)&&(Jn=!0,Be=!0,Di=!0),q.id!==w&&(w=q.id,Be=!0),Jn||M!==T){L.buffers.depth.getReversed()?(lt.copy(T.projectionMatrix),Ec(lt),Tc(lt),ce.setValue(D,"projectionMatrix",lt)):ce.setValue(D,"projectionMatrix",T.projectionMatrix),ce.setValue(D,"viewMatrix",T.matrixWorldInverse);const Fe=ce.map.cameraPosition;Fe!==void 0&&Fe.setValue(D,Yt.setFromMatrixPosition(T.matrixWorld)),Ht.logarithmicDepthBuffer&&ce.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ce.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Be=!0,Di=!0)}if(z.isSkinnedMesh){ce.setOptional(D,z,"bindMatrix"),ce.setOptional(D,z,"bindMatrixInverse");const De=z.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ce.setValue(D,"boneTexture",De.boneTexture,R))}z.isBatchedMesh&&(ce.setOptional(D,z,"batchingTexture"),ce.setValue(D,"batchingTexture",z._matricesTexture,R),ce.setOptional(D,z,"batchingIdTexture"),ce.setValue(D,"batchingIdTexture",z._indirectTexture,R),ce.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(D,"batchingColorTexture",z._colorsTexture,R));const qe=W.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Ut.update(z,W,$e),(Be||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,ce.setValue(D,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Xe.envMap.value=yt,Xe.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Be&&(ce.setValue(D,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&Nl(Xe,Di),ot&&q.fog===!0&&pt.refreshFogUniforms(Xe,ot),pt.refreshMaterialUniforms(Xe,q,Y,et,f.state.transmissionRenderTarget[T.id]),bs.upload(D,Fr(Pt),Xe,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(bs.upload(D,Fr(Pt),Xe,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ce.setValue(D,"center",z.center),ce.setValue(D,"modelViewMatrix",z.modelViewMatrix),ce.setValue(D,"normalMatrix",z.normalMatrix),ce.setValue(D,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const De=q.uniformsGroups;for(let Fe=0,Ns=De.length;Fe<Ns;Fe++){const Dn=De[Fe];F.update(Dn,$e),F.bind(Dn,$e)}}return $e}function Nl(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Fl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,O,W){at.get(T.texture).__webglTexture=O,at.get(T.depthTexture).__webglTexture=W;const q=at.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const W=at.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const Ol=D.createFramebuffer();this.setRenderTarget=function(T,O=0,W=0){P=T,b=O,A=W;let q=!0,z=null,ot=!1,ft=!1;if(T){const yt=at.get(T);if(yt.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(yt.__hasExternalTextures)R.rebindTextures(T,at.get(T.texture).__webglTexture,at.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Rt=T.depthTexture;if(yt.__boundDepthTexture!==Rt){if(Rt!==null&&at.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);const Ot=at.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?z=Ot[O][W]:z=Ot[O],ot=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?z=at.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[W]:z=Ot,I.copy(T.viewport),k.copy(T.scissor),B=T.scissorTest}else I.copy(Tt).multiplyScalar(Y).floor(),k.copy(it).multiplyScalar(Y).floor(),B=Ft;if(W!==0&&(z=Ol),L.bindFramebuffer(D.FRAMEBUFFER,z)&&q&&L.drawBuffers(T,z),L.viewport(I),L.scissor(k),L.setScissorTest(B),ot){const yt=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,W)}else if(ft){const yt=at.get(T.texture),Nt=O;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,W,Nt)}else if(T!==null&&W!==0){const yt=at.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(T,O,W,q,z,ot,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){L.bindFramebuffer(D.FRAMEBUFFER,vt);try{const yt=T.texture,Nt=yt.format,Ot=yt.type;if(!Ht.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&W>=0&&W<=T.height-z&&D.readPixels(O,W,q,z,Gt.convert(Nt),Gt.convert(Ot),ot)}finally{const yt=P!==null?at.get(P).__webglFramebuffer:null;L.bindFramebuffer(D.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,q,z,ot,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){const yt=T.texture,Nt=yt.format,Ot=yt.type;if(!Ht.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-q&&W>=0&&W<=T.height-z){L.bindFramebuffer(D.FRAMEBUFFER,vt);const Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(O,W,q,z,Gt.convert(Nt),Gt.convert(Ot),0);const jt=P!==null?at.get(P).__webglFramebuffer:null;L.bindFramebuffer(D.FRAMEBUFFER,jt);const te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yc(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(Rt),D.deleteSync(te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,W=0){T.isTexture!==!0&&(kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-W),z=Math.floor(T.image.width*q),ot=Math.floor(T.image.height*q),ft=O!==null?O.x:0,vt=O!==null?O.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ft,vt,z,ot),L.unbindTexture()};const zl=D.createFramebuffer(),Bl=D.createFramebuffer();this.copyTextureToTexture=function(T,O,W=null,q=null,z=0,ot=null){T.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],O=arguments[2],ot=arguments[3]||0,W=null),ot===null&&(z!==0?(kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=z,z=0):ot=0);let ft,vt,yt,Nt,Ot,Rt,jt,te,me;const fe=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(W!==null)ft=W.max.x-W.min.x,vt=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Ot=W.min.y,Rt=W.isBox3?W.min.z:0;else{const qe=Math.pow(2,-z);ft=Math.floor(fe.width*qe),vt=Math.floor(fe.height*qe),T.isDataArrayTexture?yt=fe.depth:T.isData3DTexture?yt=Math.floor(fe.depth*qe):yt=1,Nt=0,Ot=0,Rt=0}q!==null?(jt=q.x,te=q.y,me=q.z):(jt=0,te=0,me=0);const Qt=Gt.convert(O.format),Pt=Gt.convert(O.type);let Se;O.isData3DTexture?(R.setTexture3D(O,0),Se=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Se=D.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Se=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const ee=D.getParameter(D.UNPACK_ROW_LENGTH),$e=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Jn=D.getParameter(D.UNPACK_SKIP_PIXELS),Be=D.getParameter(D.UNPACK_SKIP_ROWS),Di=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,fe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rt);const ce=T.isDataArrayTexture||T.isData3DTexture,Xe=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const qe=at.get(T),De=at.get(O),Fe=at.get(qe.__renderTarget),Ns=at.get(De.__renderTarget);L.bindFramebuffer(D.READ_FRAMEBUFFER,Fe.__webglFramebuffer),L.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Dn=0;Dn<yt;Dn++)ce&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(T).__webglTexture,z,Rt+Dn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(O).__webglTexture,ot,me+Dn)),D.blitFramebuffer(Nt,Ot,ft,vt,jt,te,ft,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);L.bindFramebuffer(D.READ_FRAMEBUFFER,null),L.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||at.has(T)){const qe=at.get(T),De=at.get(O);L.bindFramebuffer(D.READ_FRAMEBUFFER,zl),L.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bl);for(let Fe=0;Fe<yt;Fe++)ce?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,z,Rt+Fe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,z),Xe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,ot,me+Fe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,ot),z!==0?D.blitFramebuffer(Nt,Ot,ft,vt,jt,te,ft,vt,D.COLOR_BUFFER_BIT,D.NEAREST):Xe?D.copyTexSubImage3D(Se,ot,jt,te,me+Fe,Nt,Ot,ft,vt):D.copyTexSubImage2D(Se,ot,jt,te,Nt,Ot,ft,vt);L.bindFramebuffer(D.READ_FRAMEBUFFER,null),L.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xe?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Se,ot,jt,te,me,ft,vt,yt,Qt,Pt,fe.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,ot,jt,te,me,ft,vt,yt,Qt,fe.data):D.texSubImage3D(Se,ot,jt,te,me,ft,vt,yt,Qt,Pt,fe):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,jt,te,ft,vt,Qt,Pt,fe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,jt,te,fe.width,fe.height,Qt,fe.data):D.texSubImage2D(D.TEXTURE_2D,ot,jt,te,ft,vt,Qt,Pt,fe);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$e),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Di),ot===0&&O.generateMipmaps&&D.generateMipmap(Se),L.unbindTexture()},this.copyTextureToTexture3D=function(T,O,W=null,q=null,z=0){return T.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,W,q,z)},this.initRenderTarget=function(T){at.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),L.unbindTexture()},this.resetState=function(){b=0,A=0,P=null,L.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class qp extends wl{constructor(){super();const t=new G;t.deleteAttribute("uv");const e=new H({side:Re}),n=new H,i=new sh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const o=new C(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new C(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new C(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new C(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new C(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new C(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new C(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new C(t,fi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new C(t,fi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new C(t,fi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new C(t,fi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new C(t,fi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new C(t,fi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function fi(s){const t=new zt;return t.color.setScalar(s),t}const Ll={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Li{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yp=new Ar(-1,1,1,-1,0,1);class Zp extends Ie{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const Kp=new Zp;class Cr{constructor(t){this._mesh=new C(Kp,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Yp)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $p extends Li{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Oa extends Li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class jp extends Li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jp{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $p(Ll),this.copyPass.material.blending=xn,this.clock=new ah}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(r instanceof Oa?n=!0:r instanceof jp&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Qp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class tm extends Li{constructor(){super();const t=Qp;this.uniforms=Hi.clone(t.uniforms),this.material=new Qc({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class em extends Li{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const nm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ai extends Li{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new en(o,r,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new en(o,r,{type:vn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new en(o,r,{type:vn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}const a=nm;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new It(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ll;this.copyUniforms=Hi.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new bt,this.oldClearAlpha=1,this.basic=new zt,this.fsQuad=new Cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new It(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ai.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ai.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ai.BlurDirectionX=new It(1,0);Ai.BlurDirectionY=new It(0,1);class im{constructor(){N(this,"ctx",null);N(this,"hornOscA",null);N(this,"hornOscB",null);N(this,"hornGain",null);N(this,"isHornPlaying",!1);N(this,"sirenOsc",null);N(this,"sirenLfo",null);N(this,"sirenGain",null);N(this,"isSirenPlaying",!1)}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}startHorn(t){if(this.isHornPlaying)return;const e=this.ensureContext();if(!e)return;const n=e.createGain();n.gain.setValueAtTime(.001,e.currentTime),n.gain.exponentialRampToValueAtTime(.09,e.currentTime+.03),n.connect(e.destination);const i=e.createOscillator(),o=e.createOscillator();i.type="sawtooth",o.type="triangle",i.frequency.setValueAtTime(t[0],e.currentTime),o.frequency.setValueAtTime(t[1],e.currentTime),i.connect(n),o.connect(n),i.start(),o.start(),this.hornOscA=i,this.hornOscB=o,this.hornGain=n,this.isHornPlaying=!0}stopHorn(){if(!this.isHornPlaying||!this.ctx||!this.hornGain)return;const t=this.ctx.currentTime;this.hornGain.gain.cancelScheduledValues(t),this.hornGain.gain.setValueAtTime(Math.max(this.hornGain.gain.value,.001),t),this.hornGain.gain.exponentialRampToValueAtTime(1e-4,t+.05);const e=this.hornOscA,n=this.hornOscB;setTimeout(()=>{e==null||e.stop(),n==null||n.stop(),e==null||e.disconnect(),n==null||n.disconnect()},70),this.hornOscA=null,this.hornOscB=null,this.hornGain=null,this.isHornPlaying=!1}playDoorClick(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="square",n.frequency.setValueAtTime(170,e),n.frequency.exponentialRampToValueAtTime(75,e+.06),i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(.001,e+.07),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.075)}playTone(t,e,n,i="sine"){const o=this.ensureContext();if(!o)return;const r=o.currentTime+e,a=o.createOscillator(),l=o.createGain();a.type=i,a.frequency.setValueAtTime(t,r),l.gain.setValueAtTime(.001,r),l.gain.exponentialRampToValueAtTime(.08,r+.015),l.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(l),l.connect(o.destination),a.start(r),a.stop(r+n+.01)}playPickupChime(){this.playTone(523.25,0,.11,"triangle"),this.playTone(659.25,.09,.16,"triangle")}playCashRegister(){this.playTone(587.33,0,.1,"triangle"),this.playTone(783.99,.08,.1,"triangle"),this.playTone(1046.5,.16,.22,"triangle")}playHealSound(){this.playTone(440,0,.12,"sine"),this.playTone(554.37,.09,.18,"sine")}startPoliceSiren(){if(this.isSirenPlaying)return;const t=this.ensureContext();if(!t)return;const e=t.createGain();e.gain.setValueAtTime(.001,t.currentTime),e.connect(t.destination);const n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(620,t.currentTime);const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(1.15,t.currentTime);const o=t.createGain();o.gain.setValueAtTime(115,t.currentTime),i.connect(o),o.connect(n.frequency),n.connect(e),i.start(),n.start(),this.sirenOsc=n,this.sirenLfo=i,this.sirenGain=e,this.isSirenPlaying=!0}updatePoliceSirenProximity(t){if(!this.isSirenPlaying||!this.ctx||!this.sirenGain)return;const e=Math.max(0,Math.min(1,1-t/55)),n=.001+e*e*.015;this.sirenGain.gain.setTargetAtTime(n,this.ctx.currentTime,.08)}stopPoliceSiren(){if(!this.isSirenPlaying||!this.ctx||!this.sirenGain)return;const t=this.ctx.currentTime;this.sirenGain.gain.cancelScheduledValues(t),this.sirenGain.gain.setValueAtTime(Math.max(this.sirenGain.gain.value,.001),t),this.sirenGain.gain.exponentialRampToValueAtTime(1e-4,t+.08);const e=this.sirenOsc,n=this.sirenLfo;setTimeout(()=>{e==null||e.stop(),n==null||n.stop(),e==null||e.disconnect(),n==null||n.disconnect()},90),this.sirenOsc=null,this.sirenLfo=null,this.sirenGain=null,this.isSirenPlaying=!1}playCrimeAlert(){this.playTone(340,0,.08,"sine")}playBustedSound(){this.playTone(220,0,.15,"sawtooth"),this.playTone(164.81,.15,.15,"sawtooth"),this.playTone(110,.3,.35,"sawtooth")}playWeaponSwitch(){this.playTone(520,0,.045,"triangle")}playPistolShot(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(75,e+.09),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.11)}playAKShot(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="square",n.frequency.setValueAtTime(280,e),n.frequency.exponentialRampToValueAtTime(58,e+.07),i.gain.setValueAtTime(.08,e),i.gain.exponentialRampToValueAtTime(.001,e+.08),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.085)}playRpgLaunch(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=Math.floor(t.sampleRate*.32),i=t.createBuffer(1,n,t.sampleRate),o=i.getChannelData(0);for(let c=0;c<n;c++)o[c]=(Math.random()*2-1)*(1-c/n);const r=t.createBufferSource();r.buffer=i;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(480,e);const l=t.createGain();l.gain.setValueAtTime(.16,e),l.gain.exponentialRampToValueAtTime(.001,e+.32),r.connect(a),a.connect(l),l.connect(t.destination),r.start(e)}playGrenadeThrow(){this.playTone(260,0,.07,"sine")}playPunchHit(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(145,e),n.frequency.exponentialRampToValueAtTime(42,e+.09),i.gain.setValueAtTime(.14,e),i.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.11)}playCrashThud(t=1){const e=this.ensureContext();if(!e)return;const n=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(110,n),i.frequency.exponentialRampToValueAtTime(34,n+.16),o.gain.setValueAtTime(Math.min(.14,.05*t),n),o.gain.exponentialRampToValueAtTime(.001,n+.17),i.connect(o),o.connect(e.destination),i.start(n),i.stop(n+.18)}playExplosion(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(24,e+.55),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.6),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.62);const o=Math.floor(t.sampleRate*.55),r=t.createBuffer(1,o,t.sampleRate),a=r.getChannelData(0);for(let u=0;u<o;u++)a[u]=(Math.random()*2-1)*(1-u/o);const l=t.createBufferSource();l.buffer=r;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(900,e),c.frequency.exponentialRampToValueAtTime(120,e+.55);const h=t.createGain();h.gain.setValueAtTime(.18,e),h.gain.exponentialRampToValueAtTime(.001,e+.55),l.connect(c),c.connect(h),h.connect(t.destination),l.start(e)}playDogBark(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(360,e),n.frequency.exponentialRampToValueAtTime(190,e+.12),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.08,e+.02),i.gain.exponentialRampToValueAtTime(.001,e+.15);const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(750,e),o.Q.setValueAtTime(3.2,e),n.connect(o),o.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.16)}playJetFlyover(t=.14){const e=this.ensureContext();if(!e)return;const n=e.currentTime,i=4.2,o=Math.floor(e.sampleRate*i),r=e.createBuffer(1,o,e.sampleRate),a=r.getChannelData(0);let l=0,c=0,h=0;for(let g=0;g<o;g++){const _=Math.random()*2-1;l=.99886*l+_*.0555179,c=.99332*c+_*.0750759,h=.969*h+_*.153852,a[g]=(l+c+h)*.18}const u=e.createBufferSource();u.buffer=r;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(340,n),d.frequency.linearRampToValueAtTime(580,n+i*.45),d.frequency.exponentialRampToValueAtTime(180,n+i);const p=e.createGain();p.gain.setValueAtTime(.001,n),p.gain.linearRampToValueAtTime(t,n+i*.4),p.gain.exponentialRampToValueAtTime(.001,n+i),u.connect(d),d.connect(p),p.connect(e.destination),u.start(n)}}const or=[{name:"Indie Fawn / Tan",main:11817737,snout:1841431,belly:16707722},{name:"Mustard Desi",main:14251782,snout:2696484,belly:16710083},{name:"Piebald Black & White",main:1579035,snout:1579035,belly:16317180},{name:"Dusty Mumbai Cream",main:14078929,snout:4472892,belly:16448249}];function sm(s,t,e){const n=or[s%or.length],i=new Ct;i.position.set(t,0,e);const o=new H({color:n.main,roughness:.85}),r=new H({color:n.belly,roughness:.9}),a=new H({color:n.snout,roughness:.7}),l=new C(new G(.36,.42,.82),o);l.position.y=.48,l.castShadow=!0,i.add(l);const c=new C(new G(.34,.12,.72),r);c.position.set(0,.35,0),i.add(c);const h=new Ct;h.position.set(0,.72,.48);const u=new C(new G(.26,.24,.28),o);u.castShadow=!0,h.add(u);const d=new C(new G(.16,.14,.24),a);d.position.set(0,-.05,.22),h.add(d);const p=new C(new G(.08,.06,.06),a);p.position.set(0,-.01,.35),h.add(p);const g=new H({color:n.main,roughness:.9}),_=new C(new We(.06,.18,4),g);_.position.set(-.11,.18,-.02),_.rotation.z=-.15,h.add(_);const m=new C(new We(.06,.18,4),g);m.position.set(.11,.18,-.02),m.rotation.z=.15,h.add(m),i.add(h);const f=new H({color:n.main,roughness:.9}),x=[[-.14,.25,.28],[.14,.25,.28],[-.14,.25,-.28],[.14,.25,-.28]],S=[];for(const[A,P,w]of x){const M=new C(new G(.1,.5,.11),f);M.position.set(A,P,w),M.castShadow=!0,i.add(M),S.push(M)}const v=new Ct;v.position.set(0,.62,-.42);const E=new C(new G(.08,.22,.08),o);E.position.set(0,.1,-.05),E.rotation.x=-.45,v.add(E);const b=new C(new G(.07,.18,.07),r);return b.position.set(0,.22,-.12),b.rotation.x=-.85,v.add(b),i.add(v),{mesh:i,homeX:t,homeZ:e,currentX:t,currentZ:e,yaw:Math.random()*Math.PI*2,targetYaw:Math.random()*Math.PI*2,state:"idle",stateTimer:3+Math.random()*4,walkSpeed:1.8+Math.random()*.6,legPhase:0,tailPhase:Math.random()*Math.PI,legs:S,tail:v,head:h,lastBarkTime:0}}class om{constructor(){N(this,"dogs",[]);[{coat:0,x:38,z:-36,name:"Dongri Alley Stray"},{coat:1,x:-94,z:26,name:"Chowpatty Beach Stray"},{coat:2,x:-46,z:-58,name:"Colaba Heritage Stray"},{coat:3,x:34,z:42,name:"Bandra Market Stray"},{coat:0,x:10,z:10,name:"Marine Drive Stray"},{coat:1,x:-20,z:-30,name:"Dadar Sidewalk Stray"},{coat:2,x:50,z:-10,name:"Andheri Park Stray"},{coat:3,x:-60,z:40,name:"Vashi Riverside Stray"}].forEach((e,n)=>{this.dogs.push(sm(n%or.length,e.x,e.z))})}addToScene(t){for(const e of this.dogs)t.add(e.mesh)}update(t,e,n,i,o){for(const r of this.dogs){r.stateTimer-=t,r.tailPhase+=t*6.5,r.tail.rotation.y=Math.sin(r.tailPhase)*.35,r.tail.rotation.z=Math.cos(r.tailPhase*.5)*.12;const a=n.x-r.currentX,l=n.z-r.currentZ,c=Math.hypot(a,l);let h=!1;for(const d of i)if(Math.abs(d.speed)>2.5&&Math.hypot(d.x-r.currentX,d.z-r.currentZ)<6.5){h=!0,r.state="fleeing",r.stateTimer=2.5,r.targetYaw=Math.atan2(r.currentX-d.x,r.currentZ-d.z);break}if(c<6&&e-r.lastBarkTime>28e3&&Math.random()<.08&&(r.lastBarkTime=e,o.playDogBark(),r.head.rotation.x=-.25),r.stateTimer<=0&&!h){const d=Math.random();if(d<.35){r.state="walking",r.stateTimer=4+Math.random()*5;const p=r.currentX-r.homeX,g=r.currentZ-r.homeZ;Math.hypot(p,g)>12?r.targetYaw=Math.atan2(-p,-g)+(Math.random()-.5)*.5:r.targetYaw=Math.random()*Math.PI*2}else d<.7?(r.state="sniffing",r.stateTimer=3+Math.random()*4):d<.88?(r.state="idle",r.stateTimer=3+Math.random()*4):(r.state="resting",r.stateTimer=6+Math.random()*7)}let u=r.targetYaw-r.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;if(r.yaw+=u*Math.min(1,t*5),r.state==="walking"||r.state==="fleeing"){const d=r.state==="fleeing"?r.walkSpeed*2.2:r.walkSpeed,p=d*t;r.currentX+=Math.sin(r.yaw)*p,r.currentZ+=Math.cos(r.yaw)*p,r.legPhase+=t*(d*4.8);const g=Math.sin(r.legPhase)*.45;r.legs[0].rotation.x=g,r.legs[1].rotation.x=-g,r.legs[2].rotation.x=-g,r.legs[3].rotation.x=g,r.head.position.y=.72+Math.abs(Math.sin(r.legPhase))*.05,r.head.rotation.x=-.05}else if(r.state==="sniffing"){r.head.rotation.x=.38,r.head.position.y=.58;for(const d of r.legs)d.rotation.x=0}else if(r.state==="resting"){r.mesh.position.y=-.16,r.head.rotation.x=.1;for(const d of r.legs)d.rotation.x=.45}else{r.mesh.position.y=0,r.head.rotation.x=c<5?-.15:0;for(const d of r.legs)d.rotation.x=0}r.state!=="resting"&&(r.mesh.position.y=0),r.mesh.position.x=r.currentX,r.mesh.position.z=r.currentZ,r.mesh.rotation.y=r.yaw}}}const rm=["fists","pistol","ak47","rpg","grenade"],qn={fists:{id:"fists",name:"Fists (Melee)",shortName:"Fists",keyNum:"1",fireRate:.36,automatic:!1,damage:34,range:2.4},pistol:{id:"pistol",name:"9mm Pistol",shortName:"Pistol",keyNum:"2",fireRate:.28,automatic:!1,damage:45,range:55},ak47:{id:"ak47",name:"AK-47 Rifle",shortName:"AK-47",keyNum:"3",fireRate:.1,automatic:!0,damage:34,range:70},rpg:{id:"rpg",name:"RPG-7 Launcher",shortName:"RPG",keyNum:"4",fireRate:1.1,automatic:!1,damage:160,range:95},grenade:{id:"grenade",name:"Frag Grenade",shortName:"Grenade",keyNum:"5",fireRate:.75,automatic:!1,damage:140,range:25}};function am(s){const t=new Ct,e=new H({color:1976635,metalness:.7,roughness:.35}),n=new H({color:9584654,roughness:.75}),i=new H({color:4153874,roughness:.65});if(s==="pistol"){const o=new C(new G(.07,.09,.32),e);o.position.set(0,.04,.12),t.add(o);const r=new C(new G(.06,.16,.09),e);r.position.set(0,-.05,0),r.rotation.x=.2,t.add(r)}else if(s==="ak47"){const o=new C(new G(.08,.11,.42),e);o.position.set(0,.02,.12),t.add(o);const r=new C(new Vt(.022,.022,.48,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.035,.52),t.add(r);const a=new C(new G(.075,.08,.24),n);a.position.set(0,.015,.4),t.add(a);const l=new C(new G(.07,.12,.28),n);l.position.set(0,-.01,-.2),l.rotation.x=.12,t.add(l);const c=new C(new G(.055,.22,.09),e);c.position.set(0,-.12,.2),c.rotation.x=-.3,t.add(c)}else if(s==="rpg"){const o=new C(new Vt(.065,.065,1.15,10),i);o.rotation.x=Math.PI/2,o.position.set(0,.06,.1),t.add(o);const r=new C(new Vt(.075,.075,.35,10),n);r.rotation.x=Math.PI/2,r.position.set(0,.06,.18),t.add(r);const a=new C(new We(.09,.32,10),i);a.rotation.x=Math.PI/2,a.position.set(0,.06,.8),t.add(a)}else if(s==="grenade"){const o=new C(new pe(.085,10,10),i);o.position.set(0,.02,.04),t.add(o);const r=new C(new G(.04,.05,.04),e);r.position.set(0,.11,.04),t.add(r)}return t}class lm{constructor(t,e){N(this,"mesh");N(this,"position");N(this,"yaw",0);N(this,"verticalVel",0);N(this,"isGrounded",!0);N(this,"radius",.48);N(this,"visible",!0);N(this,"equippedWeapon","fists");N(this,"leftArm");N(this,"rightArm");N(this,"leftLeg");N(this,"rightLeg");N(this,"torso");N(this,"handMount");N(this,"weaponMesh",null);N(this,"walkPhase",0);N(this,"fireAnimTimer",0);N(this,"fireAnimDuration",.28);this.position=new U(t,0,e),this.mesh=new Ct,this.mesh.position.copy(this.position);const n=new H({color:13010524,roughness:.7}),i=new H({color:165063,roughness:.65}),o=new H({color:1976635,roughness:.8}),r=new H({color:1120295,roughness:.85}),a=new H({color:16317180,roughness:.6}),l=new C(new G(.52,.68,.28),i);l.position.y=1.12,l.castShadow=!0,this.torso=l,this.mesh.add(l);const c=new C(new G(.32,.34,.32),n);c.position.y=1.66,c.castShadow=!0,this.mesh.add(c);const h=new C(new G(.34,.12,.34),r);h.position.y=1.82,this.mesh.add(h);const u=new G(.16,.58,.18);u.translate(0,-.24,0),this.leftArm=new C(u,i),this.leftArm.position.set(-.36,1.4,0),this.leftArm.castShadow=!0,this.mesh.add(this.leftArm),this.rightArm=new C(u,i),this.rightArm.position.set(.36,1.4,0),this.rightArm.castShadow=!0,this.mesh.add(this.rightArm),this.handMount=new Ct,this.handMount.position.set(0,-.5,.08),this.handMount.rotation.x=Math.PI/2,this.rightArm.add(this.handMount);const d=new G(.2,.72,.22);d.translate(0,-.36,0),this.leftLeg=new C(d,o),this.leftLeg.position.set(-.14,.78,0),this.leftLeg.castShadow=!0;const p=new C(new G(.21,.1,.28),a);p.position.set(0,-.71,.03),this.leftLeg.add(p),this.mesh.add(this.leftLeg),this.rightLeg=new C(d,o),this.rightLeg.position.set(.14,.78,0),this.rightLeg.castShadow=!0;const g=new C(new G(.21,.1,.28),a);g.position.set(0,-.71,.03),this.rightLeg.add(g),this.mesh.add(this.rightLeg)}setVisible(t){this.visible=t,this.mesh.visible=t}setWeapon(t){this.equippedWeapon=t,this.weaponMesh&&(this.handMount.remove(this.weaponMesh),this.weaponMesh=null),t!=="fists"&&(this.weaponMesh=am(t),this.handMount.add(this.weaponMesh)),this.fireAnimTimer=0}triggerFireAnim(t){this.fireAnimDuration=t==="ak47"?.11:t==="pistol"?.18:t==="rpg"?.42:t==="grenade"?.45:.28,this.fireAnimTimer=this.fireAnimDuration}getMuzzleWorldPosition(){const t=new U;if(this.weaponMesh){this.mesh.updateMatrixWorld(!0),this.handMount.getWorldPosition(t);const e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.equippedWeapon==="rpg"?.9:this.equippedWeapon==="ak47"?.72:.38;return t.x+=e*i,t.z+=n*i,t}return t.set(this.position.x+Math.sin(this.yaw)*.55,this.position.y+1.35,this.position.z+Math.cos(this.yaw)*.55),t}updateAnimation(t,e){this.fireAnimTimer>0&&(this.fireAnimTimer=Math.max(0,this.fireAnimTimer-e));const n=Math.min(1,e*12);if(t>.2&&this.isGrounded){this.walkPhase+=e*(t*1.9);const r=Math.sin(this.walkPhase)*.65;this.leftLeg.rotation.x=r,this.rightLeg.rotation.x=-r,this.leftArm.rotation.x=-r*.85,this.rightArm.rotation.x=r*.85}else this.leftLeg.rotation.x*=1-n,this.rightLeg.rotation.x*=1-n,this.leftArm.rotation.x*=1-n,this.rightArm.rotation.x*=1-n;this.leftArm.rotation.z*=1-n,this.rightArm.rotation.z*=1-n,this.torso.rotation.x*=1-n,this.torso.rotation.y*=1-n;const i=this.fireAnimTimer>0?1-this.fireAnimTimer/this.fireAnimDuration:0,o=this.fireAnimTimer>0?Math.sin(i*Math.PI):0;this.equippedWeapon==="fists"?this.fireAnimTimer>0&&(this.rightArm.rotation.x=-o*1.65,this.leftArm.rotation.x=o*.45,this.torso.rotation.y=o*.28):this.equippedWeapon==="pistol"?(this.rightArm.rotation.x=-1.48-o*.36,this.rightArm.rotation.z=.08):this.equippedWeapon==="ak47"?(this.rightArm.rotation.x=-1.35-o*.16,this.rightArm.rotation.z=.12,this.leftArm.rotation.x=-1.32-o*.14,this.leftArm.rotation.z=-.38,this.torso.rotation.x=-o*.06):this.equippedWeapon==="rpg"?(this.rightArm.rotation.x=-1.56-o*.42,this.leftArm.rotation.x=-1.48-o*.3,this.leftArm.rotation.z=-.4,this.torso.rotation.x=-o*.22):this.equippedWeapon==="grenade"&&this.fireAnimTimer>0&&(this.rightArm.rotation.x=.9-i*3,this.leftArm.rotation.x=-.6*(1-i),this.torso.rotation.x=(i-.5)*.35),this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw}}const cm={auto:{kind:"auto",label:"Kaali-Peeli Auto",maxSpeed:21,reverseSpeed:8,accel:18,brakeDecel:26,drag:4.5,turnSpeed:2.8,radius:1.55,halfLength:1.45,halfWidth:.85,hornFreqs:[490,615],exitOffsetX:-1.65,maxHp:75},taxi:{kind:"taxi",label:"Kaali-Peeli Taxi",maxSpeed:28,reverseSpeed:10,accel:19,brakeDecel:28,drag:3.8,turnSpeed:2.3,radius:2.1,halfLength:2.1,halfWidth:1,hornFreqs:[370,466],exitOffsetX:-1.85,maxHp:110},bus:{kind:"bus",label:"BEST City Bus",maxSpeed:19,reverseSpeed:7,accel:11,brakeDecel:20,drag:3,turnSpeed:1.5,radius:3.5,halfLength:4.2,halfWidth:1.35,hornFreqs:[185,233],exitOffsetX:-2.4,maxHp:200},hatchback:{kind:"hatchback",label:"Desi Hatchback",maxSpeed:30,reverseSpeed:11,accel:21,brakeDecel:30,drag:3.6,turnSpeed:2.45,radius:2,halfLength:1.95,halfWidth:.96,hornFreqs:[410,515],exitOffsetX:-1.8,maxHp:100},police:{kind:"police",label:"Mumbai Police Jeep",maxSpeed:33,reverseSpeed:12,accel:25,brakeDecel:32,drag:3.4,turnSpeed:2.7,radius:2.2,halfLength:2.15,halfWidth:1.05,hornFreqs:[480,580],exitOffsetX:-1.9,maxHp:140},scooter:{kind:"scooter",label:"Hero Splendor Scooter",maxSpeed:22,reverseSpeed:5,accel:20,brakeDecel:24,drag:5,turnSpeed:3.4,radius:.9,halfLength:.95,halfWidth:.42,hornFreqs:[600,740],exitOffsetX:-1,maxHp:40},sumo:{kind:"sumo",label:"Tata Sumo",maxSpeed:26,reverseSpeed:9,accel:16,brakeDecel:24,drag:3.5,turnSpeed:2,radius:2.4,halfLength:2.4,halfWidth:1.15,hornFreqs:[300,380],exitOffsetX:-2,maxHp:160},ambassador:{kind:"ambassador",label:"Hindustan Ambassador",maxSpeed:24,reverseSpeed:9,accel:15,brakeDecel:22,drag:4,turnSpeed:2.1,radius:2,halfLength:2,halfWidth:1,hornFreqs:[340,430],exitOffsetX:-1.85,maxHp:120},tempo:{kind:"tempo",label:"Vikram Tempo",maxSpeed:18,reverseSpeed:7,accel:13,brakeDecel:20,drag:4.2,turnSpeed:2.2,radius:1.8,halfLength:1.9,halfWidth:1,hornFreqs:[420,530],exitOffsetX:-1.7,maxHp:90}};function Pe(s,t){const e=new Vt(s,s,t,16);e.rotateZ(Math.PI/2);const n=new H({color:1579035,roughness:.85}),i=new C(e,n);i.castShadow=!0;const o=new C(new Vt(s*.52,s*.52,t+.02,10),new H({color:13948120,metalness:.6,roughness:.35}));return o.rotation.z=Math.PI/2,i.add(o),i}function In(s,t,e){const n=new Ct,i=new zt({color:16776679,transparent:!0,opacity:.16,depthWrite:!1,blending:$n}),o=t>0?[-t,t]:[0];for(const l of o){const c=new C(new We(2.2,16,10,1,!0),i);c.rotation.x=-Math.PI/2,c.position.set(l,e,s+8),n.add(c)}const r=new zt({color:16707722,transparent:!0,opacity:.28,depthWrite:!1,blending:$n}),a=new C(new se(Math.max(3.2,t*2.8),14),r);return a.rotation.x=-Math.PI/2,a.position.set(0,.05,s+7.5),n.add(a),n.visible=!1,n}function hm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:1579035,roughness:.45}),r=new H({color:16436245,roughness:.5}),a=new H({color:8246268,transparent:!0,opacity:.55}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new C(new G(1.42,.55,2.55),o);h.position.set(0,.52,0),h.castShadow=!0,s.add(h);const u=new C(new G(1.42,.95,1.15),o);u.position.set(0,1.22,-.7),u.castShadow=!0,s.add(u);const d=new C(new G(1.46,.28,2.3),r);d.position.set(0,1.82,-.05),d.castShadow=!0,s.add(d);const p=new C(new G(1.45,.14,2.56),r);p.position.set(0,.72,0),s.add(p);const g=new C(new G(.92,.65,.55),o);g.position.set(0,.85,1.05),g.castShadow=!0,s.add(g);const _=new C(new G(1.12,.62,.08),a);_.position.set(0,1.42,.95),_.rotation.x=-.22,s.add(_);for(const v of[-.62,.62]){const E=new C(new G(.07,1.05,.08),o);E.position.set(v,1.32,.92),s.add(E)}const m=new C(new Vt(.12,.12,.08,12),l);m.rotation.x=Math.PI/2,m.position.set(0,.85,1.34),s.add(m),n.push(m);for(const v of[-.52,.52]){const E=new C(new G(.18,.12,.06),c);E.position.set(v,.66,-1.29),s.add(E),i.push(E)}const f=In(1.34,0,.85);s.add(f);const x=new Ct;x.position.set(0,.28,1.08);const S=Pe(.28,.18);x.add(S),s.add(x),e.push(x),t.push(S);for(const v of[-.72,.72]){const E=Pe(.28,.18);E.position.set(v,.28,-.78),s.add(E),t.push(E)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:f}}function za(s,t,e){const n=new Ct,i=[],o=[],r=[],a=[],l=new H({color:s,roughness:.35,metalness:.2}),c=new H({color:t,roughness:.35,metalness:.15}),h=new H({color:988970,roughness:.15,metalness:.6}),u=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),d=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),p=new H({color:13948120,metalness:.75,roughness:.25}),g=new C(new G(1.82,.68,3.85),l);g.position.set(0,.62,0),g.castShadow=!0,g.receiveShadow=!0,n.add(g);const _=new C(new G(1.62,.56,2.05),c);_.position.set(0,1.24,-.15),_.castShadow=!0,n.add(_);const m=new C(new G(1.66,.42,1.92),h);m.position.set(0,1.2,-.15),n.add(m);const f=new C(new G(1.88,.16,.14),p);f.position.set(0,.42,1.95),n.add(f);const x=new C(new G(1.88,.16,.14),p);x.position.set(0,.42,-1.95),n.add(x);for(const A of[-.64,.64]){const P=new C(new G(.26,.16,.08),u);P.position.set(A,.68,1.93),n.add(P),r.push(P);const w=new C(new G(.28,.14,.08),d);w.position.set(A,.68,-1.93),n.add(w),a.push(w)}const S=In(1.93,.64,.68);if(n.add(S),e){const A=new C(new G(.65,.18,.28),new H({color:16707722,emissive:16436245,emissiveIntensity:.45}));A.position.set(0,1.61,.15),n.add(A)}const v=1.18,E=-1.18,b=.9;for(const A of[-b,b]){const P=new Ct;P.position.set(A,.34,v);const w=Pe(.34,.22);P.add(w),n.add(P),o.push(P),i.push(w);const M=Pe(.34,.22);M.position.set(A,.34,E),n.add(M),i.push(M)}return{mesh:n,wheels:i,frontSteerPivots:o,headlightMeshes:r,taillightMeshes:a,headlightBeams:S}}function dm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:16317180,roughness:.35}),r=new H({color:1981066,roughness:.4}),a=new H({color:988970,roughness:.15,metalness:.6}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.85}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.6}),h=new H({color:3359061,roughness:.5}),u=new C(new G(1.95,.76,4.1),o);u.position.set(0,.68,0),u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=new C(new G(1.97,.22,4.12),r);d.position.set(0,.72,0),s.add(d);const p=new C(new G(1.78,.72,2.3),o);p.position.set(0,1.38,-.2),p.castShadow=!0,s.add(p);const g=new C(new G(1.82,.46,2.2),a);g.position.set(0,1.34,-.2),s.add(g);const _=new C(new G(2.02,.38,.2),h);_.position.set(0,.56,2.1),_.castShadow=!0,s.add(_);const m=new C(new G(2,.2,.14),h);m.position.set(0,.46,-2.1),s.add(m);for(const P of[-.68,.68]){const w=new C(new G(.28,.18,.08),l);w.position.set(P,.72,2.06),s.add(w),n.push(w);const M=new C(new G(.28,.16,.08),c);M.position.set(P,.72,-2.06),s.add(M),i.push(M)}const f=In(2.06,.68,.72);s.add(f);const x=new C(new G(1.15,.08,.24),new H({color:1579035,metalness:.8,roughness:.2}));x.position.set(0,1.78,-.05),s.add(x);const S=new C(new G(.48,.16,.22),new H({color:15680580,emissive:14427686,emissiveIntensity:1.2,roughness:.2}));S.position.set(-.28,1.88,-.05),s.add(S);const v=new C(new G(.48,.16,.22),new H({color:3900150,emissive:2450411,emissiveIntensity:1.2,roughness:.2}));v.position.set(.28,1.88,-.05),s.add(v);const E=1.24,b=-1.24,A=.98;for(const P of[-A,A]){const w=new Ct;w.position.set(P,.38,E);const M=Pe(.38,.25);w.add(M),s.add(w),e.push(w),t.push(M);const I=Pe(.38,.25);I.position.set(P,.38,b),s.add(I),t.push(I)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:f,policeLights:{red:S,blue:v}}}function um(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:14427686,roughness:.4}),r=new H({color:16317180,roughness:.5}),a=new H({color:988970,roughness:.15,metalness:.5}),l=new H({color:16710083,emissive:0,roughness:.2}),c=new H({color:15680580,emissive:0,roughness:.2}),h=new C(new G(2.55,2.55,8.2),o);h.position.set(0,1.75,0),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new C(new G(2.58,.28,8.24),r);u.position.set(0,1.4,0),s.add(u);const d=new C(new G(2.59,.82,7.2),a);d.position.set(0,2.25,-.1),s.add(d);const p=new C(new G(2.25,1,.08),a);p.position.set(0,2.1,4.1),s.add(p);const g=new C(new G(1.5,.26,.08),new zt({color:16436245}));g.position.set(0,2.82,4.11),s.add(g);for(const m of[-.88,.88]){const f=new C(new G(.32,.2,.08),l);f.position.set(m,.85,4.11),s.add(f),n.push(f);const x=new C(new G(.3,.22,.08),c);x.position.set(m,.9,-4.11),s.add(x),i.push(x)}const _=In(4.11,.88,.85);s.add(_);for(const m of[-1.25,1.25]){const f=new Ct;f.position.set(m,.52,2.55);const x=Pe(.52,.3);f.add(x),s.add(f),e.push(f),t.push(x);const S=Pe(.52,.3);S.position.set(m,.52,-2.55),s.add(S),t.push(S)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:_}}function fm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:14427686,roughness:.4,metalness:.3}),r=new H({color:1579035,roughness:.5}),a=new H({color:13948120,metalness:.9,roughness:.1}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new C(new G(.22,.28,1.5),o);h.position.set(0,.55,0),h.castShadow=!0,s.add(h);const u=new C(new G(.3,.22,.6),o);u.position.set(0,.78,.15),u.castShadow=!0,s.add(u);const d=new C(new G(.28,.1,.65),r);d.position.set(0,.9,-.12),s.add(d);const p=new C(new G(.24,.12,.38),o);p.position.set(0,.72,-.65),s.add(p);const g=new C(new Vt(.04,.05,.6,6),a);g.rotation.z=Math.PI/2,g.position.set(.18,.4,-.3),s.add(g);const _=new C(new G(.6,.06,.06),a);_.position.set(0,1.05,.62),s.add(_);const m=new C(new G(.07,.42,.07),a);m.position.set(0,.62,.72),s.add(m);const f=new C(new Vt(.1,.1,.07,10),l);f.rotation.x=Math.PI/2,f.position.set(0,.88,.8),s.add(f),n.push(f);const x=new C(new G(.14,.08,.06),c);x.position.set(0,.78,-.82),s.add(x),i.push(x);const S=In(.8,0,.88);s.add(S);const v=new Ct;v.position.set(0,.26,.72);const E=Pe(.26,.14);v.add(E),s.add(v),e.push(v),t.push(E);const b=Pe(.26,.14);b.position.set(0,.26,-.72),s.add(b),t.push(b);const A=new Ct,P=new H({color:1982639,roughness:.8}),w=new H({color:16498468,roughness:.7}),M=new C(new G(.3,.45,.28),P);M.position.set(0,1.22,-.1),A.add(M);const I=new C(new G(.22,.22,.22),w);I.position.set(0,1.56,-.08),A.add(I);for(const k of[-.22,.22]){const B=new C(new G(.08,.08,.38),P);B.position.set(k,1.12,.22),A.add(B)}for(const k of[-.14,.14]){const B=new C(new G(.1,.38,.1),P);B.position.set(k,.98,-.08),A.add(B)}return s.add(A),{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:S,...(s.userData.npcRiderGroup=A,{})}}function pm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:7893356,roughness:.4,metalness:.15}),r=new H({color:988970,roughness:.15,metalness:.6}),a=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),l=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),c=new H({color:4472892,roughness:.6}),h=new C(new G(2,.85,4.4),o);h.position.set(0,.72,0),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new C(new G(1.88,1.05,3.8),o);u.position.set(0,1.6,-.05),u.castShadow=!0,s.add(u);const d=new C(new G(1.92,.68,3.65),r);d.position.set(0,1.6,-.05),s.add(d);const p=new C(new G(1.95,.4,.12),c);p.position.set(0,.72,2.22),s.add(p);const g=new C(new G(2.06,.22,.18),c);g.position.set(0,.42,2.22),s.add(g);const _=new C(new G(2.06,.18,.14),c);_.position.set(0,.42,-2.22),s.add(_);const m=new C(new Vt(.38,.38,.22,12),c);m.rotation.x=Math.PI/2,m.position.set(0,1.1,-2.3),s.add(m);for(const x of[-.68,.68]){const S=new C(new G(.3,.2,.08),a);S.position.set(x,.8,2.22),s.add(S),n.push(S);const v=new C(new G(.3,.18,.08),l);v.position.set(x,.8,-2.22),s.add(v),i.push(v)}const f=In(2.22,.68,.8);s.add(f);for(const x of[-.98,.98]){const S=new Ct;S.position.set(x,.4,1.3);const v=Pe(.4,.26);S.add(v),s.add(S),e.push(S),t.push(v);const E=Pe(.4,.26);E.position.set(x,.4,-1.3),s.add(E),t.push(E)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:f}}function mm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:16710083,roughness:.35,metalness:.2}),r=new H({color:988970,roughness:.15,metalness:.6}),a=new H({color:16710083,emissive:16707722,emissiveIntensity:.75}),l=new H({color:15680580,emissive:14427686,emissiveIntensity:.55}),c=new H({color:13948120,metalness:.9,roughness:.1}),h=new C(new G(1.78,.72,3.65),o);h.position.set(0,.6,0),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new C(new G(1.52,.68,1.9),o);u.position.set(0,1.26,-.1),u.castShadow=!0,s.add(u);const d=new C(new G(1.56,.5,1.78),r);d.position.set(0,1.22,-.1),s.add(d);const p=new C(new G(1.6,.32,.1),c);p.position.set(0,.65,1.84),s.add(p);for(const _ of[-.5,.5]){const m=new C(new Vt(.14,.14,.09,12),a);m.rotation.x=Math.PI/2,m.position.set(_,.68,1.85),s.add(m),n.push(m)}for(const _ of[-.52,.52]){const m=new C(new G(.22,.14,.08),l);m.position.set(_,.68,-1.85),s.add(m),i.push(m)}const g=In(1.85,.5,.68);s.add(g);for(const _ of[-.88,.88]){const m=new Ct;m.position.set(_,.35,1.1);const f=Pe(.35,.22);m.add(f),s.add(m),e.push(m),t.push(f);const x=Pe(.35,.22);x.position.set(_,.35,-1.1),s.add(x),t.push(x)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:g}}function gm(){const s=new Ct,t=[],e=[],n=[],i=[],o=new H({color:1467700,roughness:.5}),r=new H({color:16436245,roughness:.5}),a=new H({color:988970,roughness:.15,metalness:.5}),l=new H({color:16710083,emissive:16707722,emissiveIntensity:.7}),c=new H({color:15680580,emissive:14427686,emissiveIntensity:.5}),h=new C(new G(1.6,1,1.4),o);h.position.set(0,.85,.85),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new C(new G(1.62,.18,1.42),r);u.position.set(0,.72,.85),s.add(u);const d=new C(new G(1.4,.55,.08),a);d.position.set(0,1.1,1.56),s.add(d);const p=new C(new G(1.72,.22,2.2),o);p.position.set(0,.62,-.9),p.castShadow=!0,p.receiveShadow=!0,s.add(p);for(const[x,S,v,E]of[[0,-2,1.72,.1],[-.86,-.9,.1,2.2],[.86,-.9,.1,2.2]]){const b=new C(new G(v,.5,E),o);b.position.set(x,.9,S),s.add(b)}for(const x of[-.42,.42]){const S=new C(new G(.22,.14,.08),l);S.position.set(x,.86,1.56),s.add(S),n.push(S)}const g=new C(new G(.3,.14,.08),c);g.position.set(0,.72,-2),s.add(g),i.push(g);const _=In(1.56,.42,.86);s.add(_);const m=new Ct;m.position.set(0,.3,1.3);const f=Pe(.3,.2);m.add(f),s.add(m),e.push(m),t.push(f);for(const x of[-.78,.78]){const S=Pe(.3,.2);S.position.set(x,.3,-.85),s.add(S),t.push(S)}return{mesh:s,wheels:t,frontSteerPivots:e,headlightMeshes:n,taillightMeshes:i,headlightBeams:_}}function _m(s,t,e){for(const n of s){const i=n===t,o=e&&!n.wrecked;if(n.headlightBeams&&(n.headlightBeams.visible=o,i&&o?n.headlightBeams.scale.set(1.15,1,1.25):n.headlightBeams.scale.set(1,1,1)),n.headlightMeshes)for(const r of n.headlightMeshes){const a=r.material;a&&(a.emissive.setHex(o?16710083:0),a.emissiveIntensity=o?1.8:0)}if(n.taillightMeshes)for(const r of n.taillightMeshes){const a=r.material;a&&(a.emissive.setHex(o?15680580:0),a.emissiveIntensity=o?1.2:0)}}}function Pr(s,t,e,n,i,o=!1){const r=cm[t];let a,l,c;if(t==="auto")c=hm();else if(t==="taxi")c=za(1120295,16436245,!0);else if(t==="bus")c=um();else if(t==="police"){const h=dm();c=h,a=h.policeLights}else if(t==="scooter")c=fm(),l=c.mesh.userData.npcRiderGroup,l&&(l.visible=o);else if(t==="sumo")c=pm();else if(t==="ambassador")c=mm();else if(t==="tempo")c=gm();else{const h=[14870768,16707722,12573694,12318672,16698058,16119284],u=h[Math.floor(Math.random()*h.length)];c=za(u,u,!1)}return c.mesh.position.set(e,0,n),c.mesh.rotation.y=i,{id:s,config:r,mesh:c.mesh,wheels:c.wheels,frontSteerPivots:c.frontSteerPivots,headlightMeshes:c.headlightMeshes,taillightMeshes:c.taillightMeshes,headlightBeams:c.headlightBeams,position:new U(e,0,n),yaw:i,speed:0,steerAngle:0,occupied:!1,isAI:o,isPolice:t==="police",policeLights:a,hp:r.maxHp,maxHp:r.maxHp,wrecked:!1,wreckTimer:0,isScooter:t==="scooter",npcRiderMesh:l}}function xm(s){const t=new H({color:1841431,roughness:.95,metalness:.1});s.mesh.traverse(e=>{e instanceof C&&(e.material=t)})}function vm(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class Mm{constructor(){N(this,"yaw",Math.PI);N(this,"pitch",.28);N(this,"currentPos",new U(0,6,-10));N(this,"currentLook",new U(0,1.5,0));N(this,"lastLookInputTime",0)}onMouseMove(t,e){this.yaw-=t*.0028,this.pitch=Math.max(-.15,Math.min(1.05,this.pitch+e*.0024)),this.lastLookInputTime=performance.now()}getPlanarBasis(){return{forwardX:-Math.sin(this.yaw),forwardZ:-Math.cos(this.yaw),rightX:Math.cos(this.yaw),rightZ:-Math.sin(this.yaw)}}getAimDirection(t){const e=new U;return t.getWorldDirection(e),e.normalize()}update(t,e,n,i,o,r){const a=performance.now()-this.lastLookInputTime;if(i&&a>1800&&Math.abs(o)>1.5){const S=n+Math.PI,v=vm(S-this.yaw);this.yaw+=v*Math.min(1,r*2.4)}const l=i?9.5+Math.min(3.5,Math.abs(o)*.1):5.4,c=i?2.1:1.65,h=Math.cos(this.pitch)*l,u=Math.sin(this.pitch)*l,d=i?0:.72,p=Math.cos(this.yaw)*d,g=-Math.sin(this.yaw)*d,_=new U(e.x+p+Math.sin(this.yaw)*h,Math.max(1.1,e.y+c+u),e.z+g+Math.cos(this.yaw)*h),m=new U(e.x+p*.65,e.y+(i?1.35:1.55)-Math.sin(this.pitch)*.8,e.z+g*.65),f=Math.min(1,r*12),x=Math.min(1,r*15);this.currentPos.lerp(_,f),this.currentLook.lerp(m,x),t.position.copy(this.currentPos),t.lookAt(this.currentLook)}}const mo=new Pi(.45,0),Sm=new pe(.09,6,6),wm=new yr(.55,14),ym=new qi(.8,1.4,24),Em=new G(.06,.06,1);class Tm{constructor(){N(this,"group",new Ct);N(this,"particles",[])}spawnSmoke(t,e,n,i=!1){if(this.particles.length>180)return;const o=i?Math.random()<.55?16347926:15680580:4674921,r=new zt({color:o,transparent:!0,opacity:i?.85:.6}),a=new C(mo,r);a.position.set(t+(Math.random()-.5)*.6,e,n+(Math.random()-.5)*.6),this.group.add(a),this.particles.push({mesh:a,vx:(Math.random()-.5)*1.1,vy:2.2+Math.random()*1.8,vz:(Math.random()-.5)*1.1,gravity:0,age:0,maxAge:i?.55:1,startScale:i?.55:.45,endScale:i?1.3:1.7,baseOpacity:i?.85:.6})}spawnMuzzleFlash(t,e,n){const i=new zt({color:16707722,transparent:!0,opacity:.95}),o=new C(mo,i);o.position.set(t,e,n),this.group.add(o),this.particles.push({mesh:o,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.07,startScale:.45,endScale:.15,baseOpacity:.95})}spawnBulletTracer(t,e){const n=t.distanceTo(e);if(n<.2)return;const i=new zt({color:16638023,transparent:!0,opacity:.85}),o=new C(Em,i);o.position.copy(t).lerp(e,.5),o.scale.set(1,1,n),o.lookAt(e),this.group.add(o),this.particles.push({mesh:o,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.075,startScale:-1,endScale:-1,baseOpacity:.85})}spawnBloodSplatter(t,e,n,i,o,r=!1){const a=r?14:9;for(let h=0;h<a&&!(this.particles.length>220);h++){const u=new zt({color:h%3===0?8330525:14427686,transparent:!0,opacity:.95}),d=new C(Sm,u);d.position.set(t,e,n),this.group.add(d);const p=2.6;this.particles.push({mesh:d,vx:i*(2.5+Math.random()*3.5)+(Math.random()-.5)*p,vy:1.5+Math.random()*2.8,vz:o*(2.5+Math.random()*3.5)+(Math.random()-.5)*p,gravity:16,age:0,maxAge:.45+Math.random()*.25,startScale:.7+Math.random()*.6,endScale:.35,baseOpacity:.95})}const l=new zt({color:8330525,transparent:!0,opacity:.78,depthWrite:!1}),c=new C(wm,l);c.rotation.x=-Math.PI/2,c.position.set(t+(Math.random()-.5)*.4,.23,n+(Math.random()-.5)*.4),this.group.add(c),this.particles.push({mesh:c,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:7.5,startScale:r?1.1:.7,endScale:r?1.45:.95,baseOpacity:.78})}spawnExplosion(t,e){const n=new zt({color:16436245,side:ye,transparent:!0,opacity:.9}),i=new C(ym,n);i.rotation.x=-Math.PI/2,i.position.set(t,.25,e),this.group.add(i),this.particles.push({mesh:i,vx:0,vy:0,vz:0,gravity:0,age:0,maxAge:.55,startScale:.8,endScale:6.5,baseOpacity:.9});for(let o=0;o<20;o++){const r=o<12,a=new zt({color:r?o%2===0?16347926:16436245:1976635,transparent:!0,opacity:r?.95:.78}),l=new C(mo,a);l.position.set(t,.9,e),this.group.add(l);const c=Math.random()*Math.PI*2,h=r?3+Math.random()*6:2+Math.random()*4;this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:(r?4:5.5)+Math.random()*5,vz:Math.sin(c)*h,gravity:0,age:0,maxAge:r?.65+Math.random()*.25:1.2+Math.random()*.5,startScale:r?1.1:.9,endScale:r?2.6:3.2,baseOpacity:r?.95:.78})}}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.age+=t,n.age>=n.maxAge){this.group.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}const i=n.age/n.maxAge;if(n.gravity>0&&(n.vy-=n.gravity*t),n.mesh.position.x+=n.vx*t,n.mesh.position.y=Math.max(.08,n.mesh.position.y+n.vy*t),n.mesh.position.z+=n.vz*t,n.startScale>=0){const r=n.startScale+(n.endScale-n.startScale)*i;n.mesh.scale.set(r,r,r)}const o=n.mesh.material;o.opacity=(1-i)*n.baseOpacity}}}const xs=[{name:"Leopold Cafe, Colaba",x:-57,z:-7.5},{name:"Marine Drive Sunset Point",x:-88.5,z:0},{name:"Nariman Point Towers",x:-57,z:22},{name:"Dongri Slum Market",x:55,z:-25},{name:"Dongri Fish Wharf",x:72,z:-55},{name:"Bandra Bakery",x:25,z:7.5},{name:"Bandra West Promenade",x:74.5,z:42},{name:"Girgaon Chowpatty Beach",x:-102,z:45}];class bm{constructor(){N(this,"group",new Ct);N(this,"phase","idle");N(this,"pickupStop",null);N(this,"dropoffStop",null);N(this,"timeLeft",0);N(this,"baseFare",0);N(this,"cooldownTimer",0);N(this,"exitGraceTimer",0);N(this,"beaconRing");N(this,"beaconBeam");N(this,"passengerMesh");N(this,"wavingArm");this.beaconRing=new C(new qi(2.4,3.1,32),new zt({color:3718648,side:ye,transparent:!0,opacity:.85})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.08,this.group.add(this.beaconRing),this.beaconBeam=new C(new Vt(.45,1.1,14,16,1,!0),new zt({color:3718648,transparent:!0,opacity:.22,side:ye,depthWrite:!1})),this.beaconBeam.position.y=7,this.group.add(this.beaconBeam),this.passengerMesh=new Ct;const t=new C(new G(.48,.68,.26),new H({color:14753096,roughness:.7}));t.position.y=1.1,this.passengerMesh.add(t);const e=new C(new G(.44,.72,.24),new H({color:1976635,roughness:.8}));e.position.y=.38,this.passengerMesh.add(e);const n=new C(new G(.3,.32,.3),new H({color:13010524,roughness:.7}));n.position.y=1.62,this.passengerMesh.add(n);const i=new G(.14,.56,.14);i.translate(0,.24,0),this.wavingArm=new C(i,new H({color:14753096,roughness:.7})),this.wavingArm.position.set(.32,1.38,0),this.passengerMesh.add(this.wavingArm),this.group.add(this.passengerMesh),this.group.visible=!1}isTaxiOrAuto(t){return!!(t&&(t.config.kind==="auto"||t.config.kind==="taxi"))}pickRandomStop(t,e=35){const n=xs.filter(o=>t?Math.hypot(o.x-t.x,o.z-t.z)>=e:!0),i=n.length>0?n:xs;return i[Math.floor(Math.random()*i.length)]}setBeaconColor(t){this.beaconRing.material.color.setHex(t),this.beaconBeam.material.color.setHex(t)}startPickup(t){const e=xs.filter(i=>Math.hypot(i.x-t.x,i.z-t.z)>=22),n=e.length>0?e:xs;this.pickupStop=n[Math.floor(Math.random()*n.length)],this.dropoffStop=null,this.phase="pickup",this.exitGraceTimer=0,this.group.position.set(this.pickupStop.x,0,this.pickupStop.z),this.setBeaconColor(3718648),this.passengerMesh.visible=!0,this.group.visible=!0}cancelMission(){this.phase="idle",this.pickupStop=null,this.dropoffStop=null,this.group.visible=!1}update(t,e,n,i,o,r){const a=this.isTaxiOrAuto(n);if(this.phase==="cooldown"&&(this.cooldownTimer-=t,this.cooldownTimer<=0&&(this.phase="idle")),this.phase==="idle"){a&&n&&this.startPickup(n.position);return}if(a)this.exitGraceTimer=0;else{if(this.phase==="pickup"){this.cancelMission();return}if(this.phase==="dropoff"){this.exitGraceTimer+=t,this.exitGraceTimer>=12&&(this.cancelMission(),r("Passenger left — fare cancelled!"));return}}const l=1+Math.sin(e*.006)*.1;if(this.beaconRing.scale.set(l,l,1),this.wavingArm.rotation.z=-.35+Math.sin(e*.01)*.45,!!n){if(this.phase==="pickup"&&this.pickupStop){if(Math.hypot(n.position.x-this.pickupStop.x,n.position.z-this.pickupStop.z)<5&&Math.abs(n.speed)<6.5){const h=this.pickRandomStop(this.pickupStop,55),u=Math.hypot(h.x-this.pickupStop.x,h.z-this.pickupStop.z);this.dropoffStop=h,this.baseFare=Math.round(90+u*1.45),this.timeLeft=Math.round(24+u*.28),this.phase="dropoff",this.group.position.set(h.x,0,h.z),this.setBeaconColor(4906624),this.passengerMesh.visible=!1,i.playPickupChime(),r(`Passenger boarded! Drop at ${h.name}`)}}else if(this.phase==="dropoff"&&this.dropoffStop){if(this.timeLeft-=t,this.timeLeft<=0){this.cancelMission(),this.phase="cooldown",this.cooldownTimer=2,r("Time up! Passenger got out.");return}if(Math.hypot(n.position.x-this.dropoffStop.x,n.position.z-this.dropoffStop.z)<5.5&&Math.abs(n.speed)<7.5){const h=Math.max(0,Math.round(this.timeLeft*2.5)),u=this.baseFare+h;i.playCashRegister(),o(u,`FARE COMPLETE! +₹ ${u}`),this.group.visible=!1,this.pickupStop=null,this.dropoffStop=null,this.phase="cooldown",this.cooldownTimer=2.2}}}}getTargetForMinimap(){return this.phase==="pickup"&&this.pickupStop?{x:this.pickupStop.x,z:this.pickupStop.z,color:"#38bdf8"}:this.phase==="dropoff"&&this.dropoffStop?{x:this.dropoffStop.x,z:this.dropoffStop.z,color:"#4ade80"}:null}getHudInfo(t){return this.phase==="pickup"&&this.pickupStop?{title:"PASSENGER WAITING",subtitle:`Stop near ${this.pickupStop.name}`,accent:"cyan"}:this.phase==="dropoff"&&this.dropoffStop?this.isTaxiOrAuto(t)?{title:`DROP AT ${this.dropoffStop.name.toUpperCase()}`,subtitle:`${Math.ceil(this.timeLeft)}s left • Base Fare ₹ ${this.baseFare}`,accent:"green"}:{title:"RETURN TO AUTO / TAXI",subtitle:`Passenger waiting (${Math.max(0,Math.ceil(12-this.exitGraceTimer))}s)`,accent:"amber"}:t?null:{title:"MUMBAI STREETS",subtitle:"Hop into an Auto/Taxi [E] for fares • Eat at Vada Pav stalls [B]",accent:"amber"}}}const Ba=[16347926,1357990,10424889,16317180,15381256,2450411,1483594],ka=[13933162,13010524,10840391,9262372],Am=new G(.48,.66,.26),Rm=new G(.3,.32,.3),Cm=new G(.32,.11,.32),rr=new G(.15,.56,.16);rr.translate(0,-.24,0);const ar=new G(.18,.7,.2);ar.translate(0,-.35,0);class Pm{constructor(t,e,n,i,o=.2){N(this,"mesh");N(this,"position");N(this,"yaw",0);N(this,"radius",.42);N(this,"route");N(this,"waypointIndex",1);N(this,"walkSpeed");N(this,"knockVelX",0);N(this,"knockVelZ",0);N(this,"stunTimer",0);N(this,"hp",100);N(this,"dead",!1);N(this,"respawnTimer",0);N(this,"baseGroundY");N(this,"leftArm");N(this,"rightArm");N(this,"leftLeg");N(this,"rightLeg");N(this,"walkPhase");this.route=e,this.baseGroundY=o;const r=e[n],a=(n+1)%e.length,l=e[a];this.waypointIndex=a;const c=r.x+(l.x-r.x)*i,h=r.z+(l.z-r.z)*i;this.position=new U(c,o,h),this.yaw=Math.atan2(l.x-r.x,l.z-r.z),this.walkSpeed=1.8+t%4*.28,this.walkPhase=t*1.3,this.mesh=new Ct,this.mesh.position.copy(this.position);const u=new H({color:ka[t%ka.length],roughness:.75}),d=new H({color:Ba[t%Ba.length],roughness:.7}),p=new H({color:t%2===0?1976635:3359061,roughness:.85}),g=new H({color:1120295,roughness:.9}),_=new C(Am,d);_.position.y=1.08,_.castShadow=!0,this.mesh.add(_);const m=new C(Rm,u);m.position.y=1.6,m.castShadow=!0,this.mesh.add(m);const f=new C(Cm,g);f.position.y=1.75,this.mesh.add(f),this.leftArm=new C(rr,d),this.leftArm.position.set(-.33,1.36,0),this.leftArm.castShadow=!0,this.mesh.add(this.leftArm),this.rightArm=new C(rr,d),this.rightArm.position.set(.33,1.36,0),this.rightArm.castShadow=!0,this.mesh.add(this.rightArm),this.leftLeg=new C(ar,p),this.leftLeg.position.set(-.13,.75,0),this.leftLeg.castShadow=!0,this.mesh.add(this.leftLeg),this.rightLeg=new C(ar,p),this.rightLeg.position.set(.13,.75,0),this.rightLeg.castShadow=!0,this.mesh.add(this.rightLeg)}respawn(){this.hp=100,this.dead=!1,this.respawnTimer=0,this.stunTimer=0,this.knockVelX=0,this.knockVelZ=0;const t=this.route[0];this.waypointIndex=1%this.route.length,this.position.set(t.x,this.baseGroundY,t.z),this.mesh.rotation.x=0,this.mesh.position.copy(this.position)}updateAnim(t,e){if(this.dead){this.mesh.position.set(this.position.x,this.baseGroundY+.22,this.position.z),this.mesh.rotation.y=this.yaw,this.mesh.rotation.x=Math.PI/2;return}if(this.mesh.rotation.x=0,t>.15){this.walkPhase+=e*t*2.4;const n=Math.sin(this.walkPhase)*.55;this.leftLeg.rotation.x=n,this.rightLeg.rotation.x=-n,this.leftArm.rotation.x=-n*.75,this.rightArm.rotation.x=n*.75}else{const n=Math.min(1,e*10);this.leftLeg.rotation.x*=1-n,this.rightLeg.rotation.x*=1-n,this.leftArm.rotation.x*=1-n,this.rightArm.rotation.x*=1-n}this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw}}function gi(s,t,e,n,i){let o=s,r=t,a=!1;o-e<i.minX?(o=i.minX+e,a=!0):o+e>i.maxX&&(o=i.maxX-e,a=!0),r-e<i.minZ?(r=i.minZ+e,a=!0):r+e>i.maxZ&&(r=i.maxZ-e,a=!0);for(let l=0;l<2;l++)for(let c=0;c<n.length;c++){const h=n[c],u=Math.max(h.minX,Math.min(o,h.maxX)),d=Math.max(h.minZ,Math.min(r,h.maxZ)),p=o-u,g=r-d,_=p*p+g*g;if(_<e*e){a=!0;const m=Math.sqrt(_);if(m>1e-4){const f=e-m;o+=p/m*f,r+=g/m*f}else{const f=Math.abs(o-h.minX),x=Math.abs(h.maxX-o),S=Math.abs(r-h.minZ),v=Math.abs(h.maxZ-r),E=Math.min(f,x,S,v);E===f?o=h.minX-e:E===x?o=h.maxX+e:E===S?r=h.minZ-e:r=h.maxZ+e}}}return{x:o,z:r,hit:a}}function Im(s){const t=[];for(let e=0;e<s.length;e++)for(let n=e+1;n<s.length;n++){const i=s[e],o=s[n],r=o.position.x-i.position.x,a=o.position.z-i.position.z,l=i.config.radius+o.config.radius,c=r*r+a*a;if(c<l*l&&c>1e-4){const h=Math.sqrt(c),u=l-h,d=r/h,p=a/h,g=Math.abs(i.speed)+Math.abs(o.speed);t.push({a:i,b:o,impact:g});const _=i.config.kind==="bus"?3:i.config.kind==="police"?1.5:1,m=o.config.kind==="bus"?3:o.config.kind==="police"?1.5:1,f=_+m;i.position.x-=d*u*(m/f),i.position.z-=p*u*(m/f),o.position.x+=d*u*(_/f),o.position.z+=p*u*(_/f),i.speed*=.85,o.speed*=.85}}return t}function Lm(s,t,e,n){let i=s,o=t;for(let r=0;r<n.length;r++){const a=n[r];if(a.occupied)continue;const l=i-a.position.x,c=o-a.position.z,h=e+a.config.radius*.78,u=l*l+c*c;if(u<h*h&&u>1e-4){const d=Math.sqrt(u),p=h-d;i+=l/d*p,o+=c/d*p}}return{x:i,z:o}}function Dm(s,t,e){let n=t-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*e}const Va=[{groundY:.21,waypoints:[{x:-101,z:-115},{x:-101,z:115},{x:-97.5,z:115},{x:-97.5,z:-115}]},{groundY:.22,waypoints:[{x:-41,z:-69},{x:-41,z:-12},{x:-70,z:-12},{x:-70,z:-69}]},{groundY:.22,waypoints:[{x:41,z:-69},{x:41,z:-12},{x:12,z:-12},{x:12,z:-69}]},{groundY:.22,waypoints:[{x:-41,z:12},{x:-41,z:69},{x:-12,z:69},{x:-12,z:12}]},{groundY:.22,waypoints:[{x:41,z:12},{x:41,z:69},{x:70,z:69},{x:70,z:12}]}];class Um{constructor(){N(this,"pedestrians",[])}spawnPedestrians(t){let e=0;for(const n of Va){const i=n===Va[0]?6:4;for(let o=0;o<i;o++){const r=o%n.waypoints.length,a=o*.27%1,l=new Pm(e++,n.waypoints,r,a,n.groundY);this.pedestrians.push(l),t.add(l.mesh)}}}damagePedestrian(t,e,n,i,o,r){return t.dead?!1:(r.spawnBloodSplatter(t.position.x,1.15,t.position.z,n,i,e>=40),t.hp-=e,t.knockVelX=n*o,t.knockVelZ=i*o,t.stunTimer=.9,t.hp<=0?(t.hp=0,t.dead=!0,t.respawnTimer=8,!0):!1)}update(t,e,n,i,o,r){for(const a of this.pedestrians){if(a.dead){a.respawnTimer-=t,a.position.x+=a.knockVelX*t,a.position.z+=a.knockVelZ*t,a.knockVelX*=Math.max(0,1-t*6),a.knockVelZ*=Math.max(0,1-t*6),a.updateAnim(0,t),a.respawnTimer<=0&&a.respawn();continue}for(const h of e){const u=a.position.x-h.position.x,d=a.position.z-h.position.z,p=a.radius+h.config.radius*.8,g=u*u+d*d;if(g<p*p&&g>1e-4){const _=Math.sqrt(g),m=u/_,f=d/_,x=p-_;if(a.position.x+=m*x,a.position.z+=f*x,Math.abs(h.speed)>4){const S=Math.min(12,Math.abs(h.speed)*.8);this.damagePedestrian(a,Math.round(Math.abs(h.speed)*3.5),m,f,S,o),h.occupied&&r&&r()}}}let l=0;if(a.stunTimer>0)a.stunTimer-=t,a.position.x+=a.knockVelX*t,a.position.z+=a.knockVelZ*t,a.knockVelX*=Math.max(0,1-t*5),a.knockVelZ*=Math.max(0,1-t*5);else{const h=a.route[a.waypointIndex],u=h.x-a.position.x,d=h.z-a.position.z;Math.hypot(u,d)<1.2&&(a.waypointIndex=(a.waypointIndex+1)%a.route.length);const g=a.route[a.waypointIndex],_=g.x-a.position.x,m=g.z-a.position.z,f=Math.hypot(_,m);if(f>.01){const x=_/f,S=m/f;l=a.walkSpeed,a.position.x+=x*l*t,a.position.z+=S*l*t;const v=Math.atan2(x,S);a.yaw=Dm(a.yaw,v,Math.min(1,t*8))}}const c=gi(a.position.x,a.position.z,a.radius,n,i);a.position.x=c.x,a.position.z=c.z,a.updateAnim(l,t)}}}function Nm(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}const Fm=[[{x:-86.2,z:-86.2},{x:4.2,z:-86.2},{x:4.2,z:4.2},{x:-86.2,z:4.2}],[{x:-77.8,z:-77.8},{x:-77.8,z:77.8},{x:77.8,z:77.8},{x:77.8,z:-77.8}],[{x:-4.2,z:-86.2},{x:86.2,z:-86.2},{x:86.2,z:86.2},{x:-4.2,z:86.2}],[{x:-4.2,z:77.8},{x:-4.2,z:-86.2},{x:86.2,z:-86.2},{x:86.2,z:4.2},{x:-77.8,z:4.2},{x:-77.8,z:77.8}]];class Om{constructor(){N(this,"drivers",new Map)}spawnTraffic(t,e){[{kind:"auto",loopIdx:0,wpIdx:0,t:.25,cruise:11.5},{kind:"taxi",loopIdx:0,wpIdx:1,t:.5,cruise:13.5},{kind:"bus",loopIdx:0,wpIdx:2,t:.3,cruise:9.5},{kind:"auto",loopIdx:1,wpIdx:0,t:.2,cruise:12},{kind:"hatchback",loopIdx:1,wpIdx:1,t:.45,cruise:14.5},{kind:"taxi",loopIdx:1,wpIdx:2,t:.35,cruise:13.5},{kind:"bus",loopIdx:1,wpIdx:3,t:.6,cruise:9.5},{kind:"auto",loopIdx:2,wpIdx:0,t:.4,cruise:11.5},{kind:"taxi",loopIdx:2,wpIdx:1,t:.55,cruise:13},{kind:"hatchback",loopIdx:2,wpIdx:3,t:.25,cruise:14},{kind:"auto",loopIdx:3,wpIdx:1,t:.35,cruise:12},{kind:"taxi",loopIdx:3,wpIdx:3,t:.45,cruise:13.5},{kind:"scooter",loopIdx:0,wpIdx:0,t:.6,cruise:13},{kind:"scooter",loopIdx:1,wpIdx:2,t:.7,cruise:14},{kind:"scooter",loopIdx:2,wpIdx:1,t:.3,cruise:12.5},{kind:"scooter",loopIdx:3,wpIdx:0,t:.5,cruise:13.5},{kind:"sumo",loopIdx:1,wpIdx:0,t:.65,cruise:12},{kind:"ambassador",loopIdx:2,wpIdx:2,t:.4,cruise:11},{kind:"tempo",loopIdx:3,wpIdx:2,t:.55,cruise:10}].forEach((i,o)=>{const r=Fm[i.loopIdx],a=r[i.wpIdx],l=(i.wpIdx+1)%r.length,c=r[l],h=a.x+(c.x-a.x)*i.t,u=a.z+(c.z-a.z)*i.t,d=Math.atan2(c.x-a.x,c.z-a.z),p=Pr(`ai-veh-${o}`,i.kind,h,u,d,!0);p.speed=i.cruise*.6,e.push(p),t.add(p.mesh),this.drivers.set(p.id,{vehicle:p,route:r,waypointIndex:l,cruiseSpeed:i.cruise,blockedTimer:0})})}releaseVehicle(t){const e=this.drivers.get(t);e&&(e.vehicle.isAI=!1,this.drivers.delete(t))}update(t,e,n,i,o){for(const r of this.drivers.values()){const a=r.vehicle;if(a.occupied||a.wrecked)continue;const l=r.route[r.waypointIndex],c=l.x-a.position.x,h=l.z-a.position.z;Math.hypot(c,h)<4.2&&(r.waypointIndex=(r.waypointIndex+1)%r.route.length);const d=r.route[r.waypointIndex],p=Math.atan2(d.x-a.position.x,d.z-a.position.z),g=Nm(p-a.yaw),m=Math.max(-1,Math.min(1,g*2.1))*.4;if(a.steerAngle+=(m-a.steerAngle)*Math.min(1,t*8),Math.abs(a.speed)>.25){const A=a.config.turnSpeed*.95*t;a.yaw+=Math.max(-A,Math.min(A,g))}const f=Math.sin(a.yaw),x=Math.cos(a.yaw);let S=r.cruiseSpeed;Math.abs(g)>.45&&(S=Math.min(S,8.5)),n.shouldStop(a.position.x,a.position.z,f,x)&&(S=0);const v=a.config.halfLength+4.8,E=a.config.halfLength+9.5;for(const b of e){if(b.id===a.id)continue;const A=b.position.x-a.position.x,P=b.position.z-a.position.z,w=A*f+P*x;if(w<=0||w>E+b.config.halfLength)continue;const M=Math.abs(A*x-P*f),I=a.config.halfWidth+b.config.halfWidth+.65;if(M<I)if(w<v+b.config.halfLength){S=0;break}else S=Math.min(S,Math.max(2,b.speed))}if(o&&S>0){const b=i.x-a.position.x,A=i.z-a.position.z,P=b*f+A*x;P>0&&P<v+1.5&&Math.abs(b*x-A*f)<a.config.halfWidth+1.1&&(S=0)}a.speed<S?a.speed=Math.min(S,a.speed+a.config.accel*.75*t):a.speed>S&&(a.speed=Math.max(S,a.speed-a.config.brakeDecel*.9*t)),a.speed<.2?r.blockedTimer+=t:r.blockedTimer=0}}}function zm(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class Bm{constructor(){N(this,"wantedStars",0);N(this,"isEvading",!1);N(this,"evasionTimeLeft",0);N(this,"heat",0);N(this,"lastCrimeTime",0);N(this,"arrestProgress",0);N(this,"policeVehicles",[]);N(this,"spawnCooldown",0);N(this,"lightFlashTimer",0);N(this,"lightState",!1)}getPoliceVehicles(){return this.policeVehicles}reportCrime(t,e,n){const i=performance.now();if(i-this.lastCrimeTime<750&&t!=="ram_police")return;this.lastCrimeTime=i;const o=this.wantedStars;t==="hit_pedestrian"?this.heat=Math.min(5.5,this.heat+.65):t==="weapon_rampage"?this.heat=Math.min(5.5,this.heat+.85):t==="ram_police"?this.heat=Math.min(5.5,Math.max(1.2,this.heat+1)):t==="carjacking"?(this.heat=Math.min(5.5,this.heat+.55),this.heat<1&&n("Watch it! Police are noticing vehicle thefts.",2200)):t==="hit_vehicle"&&(this.heat=Math.min(5.5,this.heat+.35)),this.wantedStars=Math.min(5,Math.floor(this.heat)),this.wantedStars>o&&(e.playCrimeAlert(),n(`WANTED LEVEL ${this.wantedStars}★`,2400)),this.wantedStars>0&&(this.isEvading=!1,this.evasionTimeLeft=10,this.arrestProgress=0)}clearWanted(){this.wantedStars=0,this.heat=0,this.isEvading=!1,this.evasionTimeLeft=0,this.arrestProgress=0}getDesiredPoliceCount(){return this.wantedStars===0?0:this.wantedStars===1?1:this.wantedStars===2?2:this.wantedStars===3?3:this.wantedStars===4?4:5}spawnPoliceUnit(t,e,n){const i=Math.random()*Math.PI*2,o=55+Math.random()*25,r=Math.max(-95,Math.min(130,n.x+Math.cos(i)*o)),a=Math.max(-130,Math.min(130,n.z+Math.sin(i)*o)),l=Math.atan2(n.x-r,n.z-a),c=Pr(`police-${Date.now()}-${Math.random()}`,"police",r,a,l,!0);c.speed=10,c.isAI=!0,c.isPolice=!0,this.policeVehicles.push(c),e.push(c),t.add(c.mesh)}removePoliceUnit(t,e,n){e.remove(t.mesh);const i=n.indexOf(t);i!==-1&&n.splice(i,1);const o=this.policeVehicles.indexOf(t);o!==-1&&this.policeVehicles.splice(o,1)}update(t,e,n,i,o,r,a,l,c,h){const u=this.getDesiredPoliceCount();if(this.spawnCooldown-=t,this.policeVehicles.length<u&&this.spawnCooldown<=0&&(this.spawnPoliceUnit(e,n,r),this.spawnCooldown=3.5),this.policeVehicles.length>u)for(let g=this.policeVehicles.length-1;g>=u;g--){const _=this.policeVehicles[g];(Math.hypot(_.position.x-r.x,_.position.z-r.z)>40||u===0)&&this.removePoliceUnit(_,e,n)}this.lightFlashTimer+=t,this.lightFlashTimer>.12&&(this.lightFlashTimer=0,this.lightState=!this.lightState);let d=1/0;for(let g=this.policeVehicles.length-1;g>=0;g--){const _=this.policeVehicles[g];if(_.wrecked&&_.wreckTimer>8){this.removePoliceUnit(_,e,n);continue}if(_.occupied||_.wrecked)continue;if(_.policeLights){const I=_.policeLights.red.material,k=_.policeLights.blue.material;this.lightState?(I.emissiveIntensity=2.2,k.emissiveIntensity=.1):(I.emissiveIntensity=.1,k.emissiveIntensity=2.2)}const m=r.x-_.position.x,f=r.z-_.position.z,x=Math.hypot(m,f);x<d&&(d=x);const S=Math.atan2(m,f),v=zm(S-_.yaw),E=Math.max(-1,Math.min(1,v*2.8));if(_.steerAngle+=(E*.45-_.steerAngle)*Math.min(1,t*9),Math.abs(_.speed)>.3){const k=_.config.turnSpeed*(this.wantedStars>=3?1.25:1)*t;_.yaw+=Math.max(-k,Math.min(k,v))}const b=_.config.maxSpeed+(this.wantedStars-1)*2.5,A=Math.min(b,Math.max(12,x*.9));_.speed<A?_.speed=Math.min(A,_.speed+_.config.accel*t):_.speed=Math.max(A,_.speed-_.config.brakeDecel*t);const P=Math.sin(_.yaw),w=Math.cos(_.yaw);_.position.x+=P*_.speed*t,_.position.z+=w*_.speed*t;const M=gi(_.position.x,_.position.z,_.config.radius*.85,i,o);_.position.x=M.x,_.position.z=M.z,M.hit&&(_.speed*=.6);for(const I of _.frontSteerPivots)I.rotation.y=_.steerAngle;for(const I of _.wheels)I.rotation.x+=_.speed*t*2.5;_.mesh.position.copy(_.position),_.mesh.rotation.y=_.yaw}this.wantedStars===0&&this.heat>0&&(this.heat=Math.max(0,this.heat-t*.08)),this.wantedStars>0&&d<55?(l.startPoliceSiren(),l.updatePoliceSirenProximity(d)):l.stopPoliceSiren();const p=a?Math.abs(a.speed):0;if(this.wantedStars>0&&d<5.2&&p<2){if(this.arrestProgress+=t*.34,this.arrestProgress>=1){this.clearWanted(),l.stopPoliceSiren(),l.playBustedSound(),c();return}}else this.arrestProgress=Math.max(0,this.arrestProgress-t*.9);this.wantedStars>0&&(d>42?(this.isEvading=!0,this.evasionTimeLeft-=t,this.evasionTimeLeft<=0&&(this.clearWanted(),l.stopPoliceSiren(),h())):(this.isEvading=!1,this.evasionTimeLeft=10))}dispose(t,e,n){n.stopPoliceSiren();for(const i of this.policeVehicles){t.remove(i.mesh);const o=e.indexOf(i);o!==-1&&e.splice(o,1)}this.policeVehicles=[]}}class km{constructor(t,e,n,i,o,r,a){N(this,"modalEl");N(this,"canvas");N(this,"ctx");N(this,"closeBtn");N(this,"zoomInBtn");N(this,"zoomOutBtn");N(this,"resetBtn");N(this,"isOpen",!1);N(this,"zoom",1);N(this,"panX",0);N(this,"panZ",0);N(this,"isDragging",!1);N(this,"dragStartX",0);N(this,"dragStartY",0);this.onToggleCallback=a,this.modalEl=t,this.canvas=e,this.ctx=e.getContext("2d"),this.closeBtn=n,this.zoomInBtn=i,this.zoomOutBtn=o,this.resetBtn=r,this.closeBtn.addEventListener("click",()=>this.close()),this.zoomInBtn.addEventListener("click",()=>{this.zoom=Math.min(2.5,this.zoom+.25)}),this.zoomOutBtn.addEventListener("click",()=>{this.zoom=Math.max(.6,this.zoom-.25)}),this.resetBtn.addEventListener("click",()=>{this.zoom=1,this.panX=0,this.panZ=0}),this.canvas.addEventListener("mousedown",l=>{this.isDragging=!0,this.dragStartX=l.clientX-this.panX,this.dragStartY=l.clientY-this.panZ}),window.addEventListener("mousemove",l=>{this.isDragging&&(this.panX=l.clientX-this.dragStartX,this.panZ=l.clientY-this.dragStartY)}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),this.canvas.addEventListener("wheel",l=>{l.preventDefault();const c=l.deltaY<0?.15:-.15;this.zoom=Math.max(.6,Math.min(2.5,this.zoom+c))},{passive:!1})}get visible(){return this.isOpen}open(){this.isOpen=!0,this.modalEl.classList.remove("hidden"),this.onToggleCallback&&this.onToggleCallback(!0)}close(){this.isOpen=!1,this.modalEl.classList.add("hidden"),this.onToggleCallback&&this.onToggleCallback(!1)}toggle(){this.isOpen?this.close():this.open()}render(t,e,n,i,o,r,a,l,c,h,u){if(!this.isOpen)return;const d=this.ctx,p=this.canvas.width,g=this.canvas.height;d.clearRect(0,0,p,g),d.fillStyle="#0284c7",d.fillRect(0,0,p,g),d.save(),d.translate(p/2+this.panX,g/2+this.panZ),d.scale(this.zoom,this.zoom);const _=1.6,m=E=>E*_,f=E=>E*_;d.fillStyle="#d4b483",d.fillRect(m(-124),f(-158),264*_,298*_),d.fillStyle="#1e293b",d.fillRect(m(-104),f(-138),242*_,276*_);const x={"NARIMAN POINT DOWNTOWN":"rgba(2, 132, 199, 0.15)","DONGRI SLUMS & BAZAAR":"rgba(180, 83, 9, 0.15)","COLABA CAUSEWAY":"rgba(168, 85, 247, 0.12)","BANDRA WEST":"rgba(34, 197, 94, 0.12)","CHOWPATTY BEACH":"rgba(250, 204, 21, 0.18)","MARINE DRIVE & PROMENADE":"rgba(14, 165, 233, 0.12)"};for(const E of i){const b=m(E.minX),A=f(E.minZ),P=(E.maxX-E.minX)*_,w=(E.maxZ-E.minZ)*_;d.fillStyle=x[E.name]||"rgba(255, 255, 255, 0.05)",d.fillRect(b,A,P,w),d.strokeStyle="rgba(255, 255, 255, 0.15)",d.lineWidth=1,d.strokeRect(b,A,P,w),d.fillStyle="rgba(15, 23, 42, 0.85)",d.fillRect(b+6,A+6,P-12,18),d.fillStyle="#fde047",d.font='bold 9px "Segoe UI", Arial, sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText(E.name,b+P/2,A+15)}d.fillStyle="#334155";for(const E of o)d.fillRect(m(E.x),f(E.z),E.width*_,E.depth*_);d.strokeStyle="#fde047",d.lineWidth=1.2,d.setLineDash([4,4]);for(const E of o)E.width>E.depth?(d.beginPath(),d.moveTo(m(E.x),f(E.z+E.depth/2)),d.lineTo(m(E.x+E.width),f(E.z+E.depth/2)),d.stroke()):(d.beginPath(),d.moveTo(m(E.x+E.width/2),f(E.z)),d.lineTo(m(E.x+E.width/2),f(E.z+E.depth)),d.stroke());d.setLineDash([]);for(const E of r){if(E.kind!=="building")continue;const b=m(E.minX),A=f(E.minZ),P=(E.maxX-E.minX)*_,w=(E.maxZ-E.minZ)*_;E.height>60?(d.fillStyle="#0284c7",d.fillRect(b,A,P,w),d.strokeStyle="#38bdf8",d.lineWidth=1.5,d.strokeRect(b,A,P,w)):E.id.startsWith("dongri")?(d.fillStyle="#78350f",d.fillRect(b,A,P,w),d.strokeStyle="#1d4ed8",d.lineWidth=1,d.strokeRect(b,A,P,w)):(d.fillStyle="#475569",d.fillRect(b,A,P,w),d.strokeStyle="#64748b",d.lineWidth=.8,d.strokeRect(b,A,P,w))}for(const E of c){const b=m(E.position.x),A=f(E.position.z);d.fillStyle="#f97316",d.beginPath(),d.arc(b,A,4.5,0,Math.PI*2),d.fill(),d.strokeStyle="#ffffff",d.lineWidth=1.5,d.stroke()}for(const E of l){const b=m(E.x),A=f(E.z);d.fillStyle="#22c55e",d.beginPath(),d.arc(b,A,5.5,0,Math.PI*2),d.fill(),d.strokeStyle="#ffffff",d.lineWidth=1.5,d.stroke(),d.fillStyle="#ffffff",d.font="bold 8px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("+",b,A)}for(const E of a){if(E.wrecked)continue;const b=m(E.position.x),A=f(E.position.z);E.isPolice?(d.fillStyle="#ef4444",d.beginPath(),d.arc(b,A,5,0,Math.PI*2),d.fill(),d.strokeStyle="#38bdf8",d.lineWidth=2,d.stroke()):(d.fillStyle="#facc15",d.fillRect(b-2.5,A-2.5,5,5))}for(const E of h){const b=m(E.currentX),A=f(E.currentZ);d.fillStyle="#d97706",d.beginPath(),d.arc(b,A,3.2,0,Math.PI*2),d.fill(),d.strokeStyle="#fef08a",d.lineWidth=1,d.stroke()}if(u){const E=m(u.x),b=f(u.z),A=7+Math.sin(Date.now()*.007)*3;d.strokeStyle=u.color,d.lineWidth=3,d.beginPath(),d.arc(E,b,A,0,Math.PI*2),d.stroke(),d.fillStyle=u.color,d.beginPath(),d.arc(E,b,4.5,0,Math.PI*2),d.fill()}const S=m(t),v=f(e);d.save(),d.translate(S,v),d.rotate(-n),d.fillStyle="rgba(239, 68, 68, 0.35)",d.beginPath(),d.arc(0,0,14,0,Math.PI*2),d.fill(),d.fillStyle="#ef4444",d.strokeStyle="#ffffff",d.lineWidth=2,d.beginPath(),d.moveTo(0,10),d.lineTo(-7,-8),d.lineTo(0,-4),d.lineTo(7,-8),d.closePath(),d.fill(),d.stroke(),d.restore(),d.restore()}}class Vm{constructor(t,e){N(this,"districtEl");N(this,"cashEl");N(this,"timeEl");N(this,"hpBarEl");N(this,"promptEl");N(this,"missionEl");N(this,"missionTitleEl");N(this,"missionSubEl");N(this,"toastEl");N(this,"toastTimeoutId",null);N(this,"speedoWrapEl");N(this,"speedoVehicleEl");N(this,"speedoValueEl");N(this,"speedoHpFillEl");N(this,"starsEls");N(this,"controlsListEl");N(this,"toggleControlsBtn");N(this,"minimapCtx");N(this,"crosshairEl");N(this,"weaponCardEl");N(this,"weaponKeyEl");N(this,"weaponNameEl");N(this,"weaponWheelEl");N(this,"wheelSlotsEl");N(this,"bustedPopupEl");N(this,"bustedSubEl");N(this,"bustedTimeoutId",null);N(this,"onOpenMapCb");this.districtEl=document.getElementById("hud-district"),this.cashEl=document.getElementById("hud-cash"),this.timeEl=document.getElementById("hud-time"),this.hpBarEl=document.getElementById("hud-hp-bar"),this.promptEl=document.getElementById("hud-prompt"),this.missionEl=document.getElementById("hud-mission"),this.missionTitleEl=document.getElementById("mission-title"),this.missionSubEl=document.getElementById("mission-sub"),this.toastEl=document.getElementById("hud-toast"),this.speedoWrapEl=document.getElementById("hud-speedo"),this.speedoVehicleEl=document.getElementById("speedo-vehicle"),this.speedoValueEl=document.getElementById("speedo-value"),this.speedoHpFillEl=document.getElementById("speedo-hp-fill"),this.starsEls=document.querySelectorAll("#hud-stars .star"),this.controlsListEl=document.getElementById("controls-list"),this.toggleControlsBtn=document.getElementById("toggle-controls-btn"),this.crosshairEl=document.getElementById("hud-crosshair"),this.weaponCardEl=document.getElementById("hud-weapon"),this.weaponKeyEl=document.getElementById("hud-weapon-key"),this.weaponNameEl=document.getElementById("hud-weapon-name"),this.weaponWheelEl=document.getElementById("weapon-wheel"),this.wheelSlotsEl=document.getElementById("wheel-slots"),this.bustedPopupEl=document.getElementById("busted-popup"),this.bustedSubEl=document.getElementById("busted-sub"),this.onOpenMapCb=e;const n=document.getElementById("minimap-canvas");this.minimapCtx=n.getContext("2d");const i=document.getElementById("minimap-wrap");i&&i.addEventListener("click",o=>{o.stopPropagation(),this.onOpenMapCb&&this.onOpenMapCb()}),this.toggleControlsBtn.addEventListener("click",()=>this.toggleControls()),this.buildWeaponWheelSlots(t)}setTimeString(t){this.timeEl&&(this.timeEl.textContent=t)}buildWeaponWheelSlots(t){this.wheelSlotsEl.innerHTML="";for(const e of rm){const n=qn[e],i=document.createElement("div");i.className="wheel-slot",i.dataset.wid=e,i.innerHTML=`<span class="slot-num">[${n.keyNum}]</span><span class="slot-name">${n.shortName}</span>`,i.addEventListener("click",()=>{t&&t(e)}),this.wheelSlotsEl.appendChild(i)}}setWeapon(t){const e=qn[t];this.weaponKeyEl.textContent=`[${e.keyNum}]`,this.weaponNameEl.textContent=e.name,this.wheelSlotsEl.querySelectorAll(".wheel-slot").forEach(i=>{i.classList.toggle("active",i.dataset.wid===t)})}setCrosshairVisible(t){this.crosshairEl.classList.toggle("hidden",!t)}setWeaponCardVisible(t){this.weaponCardEl.classList.toggle("hidden",!t)}showWeaponWheel(t){this.weaponWheelEl.classList.toggle("hidden",!t)}isWeaponWheelOpen(){return!this.weaponWheelEl.classList.contains("hidden")}showBustedScreen(t,e=3800){this.bustedSubEl.textContent=`ARRESTED BY MUMBAI POLICE • FINED ₹ ${t}`,this.bustedPopupEl.classList.remove("hidden"),this.bustedTimeoutId!==null&&window.clearTimeout(this.bustedTimeoutId),this.bustedTimeoutId=window.setTimeout(()=>{this.bustedPopupEl.classList.add("hidden"),this.bustedTimeoutId=null},e)}toggleControls(){const t=this.controlsListEl.classList.toggle("collapsed");this.toggleControlsBtn.textContent=t?"Show [C]":"Hide [C]"}setCash(t){this.cashEl.textContent=`₹ ${t.toLocaleString("en-IN")}`}setHealth(t){const e=Math.max(0,Math.min(100,t));this.hpBarEl.style.width=`${e}%`}setWantedStars(t,e=!1){const n=e&&Math.floor(Date.now()/250)%2===0;this.starsEls.forEach((i,o)=>{const r=o<t;i.classList.toggle("active",r&&!n)})}setPrompt(t){t?(this.promptEl.classList.remove("hidden"),this.promptEl.textContent=t):(this.promptEl.classList.add("hidden"),this.promptEl.textContent="")}setMission(t){if(!t){this.missionEl.classList.add("hidden");return}this.missionEl.classList.remove("hidden","accent-cyan","accent-green","accent-amber"),this.missionEl.classList.add(`accent-${t.accent}`),this.missionTitleEl.textContent=t.title,this.missionSubEl.textContent=t.subtitle}showToast(t,e=2600){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimeoutId!==null&&window.clearTimeout(this.toastTimeoutId),this.toastTimeoutId=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimeoutId=null},e)}setSpeedometer(t){if(!t){this.speedoWrapEl.classList.add("hidden");return}this.speedoWrapEl.classList.remove("hidden"),this.speedoVehicleEl.textContent=t.config.label;const e=Math.round(Math.abs(t.speed)*3.6);this.speedoValueEl.textContent=`${e}`;const n=Math.max(0,Math.min(100,t.hp/t.maxHp*100));this.speedoHpFillEl.style.width=`${n}%`,this.speedoHpFillEl.style.background=n>50?"#4ade80":n>22?"#facc15":"#ef4444"}updateDistrict(t,e,n){for(const i of n)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ){this.districtEl.textContent!==i.name&&(this.districtEl.textContent=i.name);return}this.districtEl.textContent="MUMBAI"}drawMinimap(t,e,n,i,o,r,a,l){const c=this.minimapCtx,h=180,u=.85;c.clearRect(0,0,h,h),c.fillStyle="#1e293b",c.fillRect(0,0,h,h),c.save(),c.translate(h/2,h/2);const d=x=>(x-t)*u,p=x=>(x-e)*u;c.fillStyle="#d4b483",c.fillRect(d(-122),-h,20*u,h*2),c.fillRect(d(136),-h,20*u,h*2),c.fillRect(-h,p(-156),h*2,20*u),c.fillRect(-h,p(136),h*2,20*u),c.fillStyle="#0284c7";const g=d(-122);g>-h&&c.fillRect(-h,-h,g+h,h*2);const _=d(154);_<h&&c.fillRect(_,-h,h-_,h*2);const m=p(-156);m>-h&&c.fillRect(-h,-h,h*2,m+h);const f=p(154);f<h&&c.fillRect(-h,f,h*2,h-f),c.fillStyle="#334155";for(const x of i)c.fillRect(d(x.x),p(x.z),x.width*u,x.depth*u);for(const x of o){if(x.kind!=="building")continue;c.fillStyle="#475569";const S=(x.maxX-x.minX)*u,v=(x.maxZ-x.minZ)*u;c.fillRect(d(x.minX),p(x.minZ),S,v)}for(const x of r){if(x.occupied||x.wrecked)continue;const S=d(x.position.x),v=p(x.position.z);if(x.isPolice){const E=Math.floor(Date.now()/160)%2===0;c.fillStyle=E?"#3b82f6":"#ef4444",c.beginPath(),c.arc(S,v,4.2,0,Math.PI*2),c.fill(),c.strokeStyle="#ffffff",c.lineWidth=1.2,c.stroke()}else c.fillStyle=x.config.kind==="auto"?"#facc15":x.config.kind==="bus"?"#ef4444":x.config.kind==="taxi"?"#fde047":"#e2e8f0",c.beginPath(),c.arc(S,v,3.2,0,Math.PI*2),c.fill()}for(const x of a){const S=d(x.x),v=p(x.z);c.fillStyle="#f97316",c.fillRect(S-3,v-3,6,6),c.strokeStyle="#fff7ed",c.lineWidth=1,c.strokeRect(S-3,v-3,6,6)}if(l){const x=d(l.x),S=p(l.z);c.save(),c.setLineDash([4,4]),c.strokeStyle=l.color,c.lineWidth=1.6,c.beginPath(),c.moveTo(0,0),c.lineTo(x,S),c.stroke(),c.restore();const v=h/2-8,E=Math.max(-v,Math.min(v,x)),b=Math.max(-v,Math.min(v,S));c.fillStyle=l.color,c.strokeStyle="#0f172a",c.lineWidth=1.5,c.beginPath(),c.arc(E,b,5.2,0,Math.PI*2),c.fill(),c.stroke()}c.save(),c.rotate(-n),c.fillStyle="#4ade80",c.strokeStyle="#052e16",c.lineWidth=1.5,c.beginPath(),c.moveTo(0,7),c.lineTo(-5,-5),c.lineTo(0,-2.5),c.lineTo(5,-5),c.closePath(),c.fill(),c.stroke(),c.restore(),c.restore()}}function Kn(s,t,e,n,i="#fbbf24"){const o=document.createElement("canvas");o.width=512,o.height=128;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,0,o.height);a.addColorStop(0,e),a.addColorStop(1,"#09090b"),r.fillStyle=e,r.fillRect(0,0,o.width,o.height),r.globalAlpha=.22,r.fillStyle=a,r.fillRect(0,0,o.width,o.height),r.globalAlpha=1,r.strokeStyle=i,r.lineWidth=6,r.strokeRect(5,5,o.width-10,o.height-10),r.fillStyle=n,r.font='bold 34px "Segoe UI", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(s,o.width/2,46),r.fillStyle="#fde68a",r.font='bold 20px "Segoe UI", Arial, sans-serif',r.fillText(t,o.width/2,92);const l=new an(o);return l.colorSpace=we,l.anisotropy=4,l}let vs=null;function Hm(){if(vs)return vs;const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(254, 240, 138, 0.90)"),e.addColorStop(.35,"rgba(251, 191, 36, 0.58)"),e.addColorStop(.7,"rgba(217, 119, 6, 0.20)"),e.addColorStop(1,"rgba(217, 119, 6, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),vs=new an(s),vs}function Gm(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");e.fillStyle="#212730",e.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256),e.fillStyle="rgba(15, 20, 26, 0.28)",e.fillRect(46,0,44,256),e.fillRect(166,0,44,256);for(let a=0;a<4200;a++){const l=a*73%256,c=(a*197+Math.floor(a/3)*19)%256,h=a%5*14+24;e.fillStyle=a%3===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",e.fillRect(l,c,2,2),i.fillStyle=`rgb(${110+h}, ${110+h}, ${110+h})`,i.fillRect(l,c,2,2)}e.strokeStyle="rgba(10, 12, 16, 0.45)",e.lineWidth=2,e.beginPath(),e.moveTo(20,40),e.lineTo(80,95),e.lineTo(130,110),e.stroke();const o=new an(t);o.wrapS=Ne,o.wrapT=Ne,o.repeat.set(3,42),o.colorSpace=we,o.anisotropy=4;const r=new an(n);return r.wrapS=Ne,r.wrapT=Ne,r.repeat.set(3,42),{map:o,bumpMap:r}}function pi(s,t,e,n){const o=document.createElement("canvas");o.width=256,o.height=256;const r=o.getContext("2d");r.fillStyle=s,r.fillRect(0,0,256,256);for(let c=0;c<1800;c++){const h=c*97%256,u=c*151%256;r.fillStyle=c%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(h,u,2,2)}r.strokeStyle="rgba(0, 0, 0, 0.16)",r.lineWidth=2;const a=256/t;for(let c=0;c<=256;c+=a)r.beginPath(),r.moveTo(c,0),r.lineTo(c,256),r.stroke(),r.beginPath(),r.moveTo(0,c),r.lineTo(256,c),r.stroke();const l=new an(o);return l.wrapS=Ne,l.wrapT=Ne,l.repeat.set(e,n),l.colorSpace=we,l.anisotropy=4,l}function Wm(){const t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){const o=i/256*Math.PI*2,r=n/256*Math.PI*2,a=Math.cos(o*3+r*2)*.35+Math.cos(o*6-r*4)*.22+Math.sin(o*10+r*7)*.12,l=Math.sin(r*4+o*2)*.35+Math.cos(r*7+o*5)*.22+Math.cos(r*11-o*6)*.12,c=-a*.5,h=-l*.5,u=1,d=Math.hypot(c,h,u),p=(n*256+i)*4;t[p]=Math.round((c/d*.5+.5)*255),t[p+1]=Math.round((h/d*.5+.5)*255),t[p+2]=Math.round((u/d*.5+.5)*255),t[p+3]=255}const e=new Kc(t,256,256,Ze);return e.wrapS=Ne,e.wrapT=Ne,e.repeat.set(28,28),e.needsUpdate=!0,e}function lr(s,t,e,n){const i=document.createElement("canvas");i.width=256,i.height=256;const o=i.getContext("2d"),r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,256);for(let h=0;h<42;h++){const u=h*37%256,d=24+h*53%70;o.fillStyle=h%2===0?"rgba(0,0,0,0.055)":"rgba(255,255,255,0.05)",o.fillRect(u,0,5+h%6,d),o.fillRect((u+19)%256,128,4,d)}if(a.fillStyle="#000000",a.fillRect(0,0,256,256),n==="glass"){o.fillStyle=t,o.fillRect(4,4,248,248),o.strokeStyle="#94a3b8",o.lineWidth=3;for(let h=0;h<=256;h+=32)o.beginPath(),o.moveTo(h,0),o.lineTo(h,256),o.stroke();for(let h=0;h<=256;h+=48)o.beginPath(),o.moveTo(0,h),o.lineTo(256,h),o.stroke();o.fillStyle=e,o.fillRect(36,12,54,232),o.fillRect(160,48,48,160),a.fillStyle=e,a.fillRect(36,12,54,232),a.fillRect(160,48,48,160),a.fillStyle="#38bdf8",a.fillRect(96,24,52,90),a.fillRect(16,110,60,100)}else if(n==="indian_society")for(let g=0;g<5;g++){o.fillStyle="rgba(0,0,0,0.16)",o.fillRect(0,g*51.2,256,4);for(let _=0;_<4;_++){const m=_*64+7,f=g*51.2+8,x=50,S=51.2-14;o.fillStyle="rgba(0,0,0,0.22)",o.fillRect(m-2,f-3,x+4,4),o.fillStyle="#1e293b",o.fillRect(m,f,x,S*.72);const v=(g*7+_*5)%3!==0,b=(g+_)%2===0?e:"#e0f2fe";o.fillStyle=v?b:t,o.fillRect(m+3,f+3,x-6,S*.72-6),o.fillStyle="#0f172a",o.fillRect(m+x/2-1,f,2,S*.72),o.fillStyle="rgba(15, 23, 42, 0.55)";for(let A=f+5;A<f+S*.7;A+=5)o.fillRect(m+2,A,x-4,1);o.fillStyle="rgba(30, 41, 59, 0.25)",o.fillRect(m-1,f+S*.72,x+2,S*.28),o.fillStyle="#334155",o.fillRect(m-1,f+S*.72,x+2,2),(g*3+_)%4===1&&(o.fillStyle="#e2e8f0",o.fillRect(m+x-13,f+S*.75,11,8),o.fillStyle="#475569",o.fillRect(m+x-11,f+S*.77,6,5)),(g*5+_*2)%7===0&&(o.fillStyle=_%2===0?"#ea580c":"#0284c7",o.fillRect(m+5,f+S*.75,10,9)),v&&(a.fillStyle=b,a.fillRect(m+3,f+3,x-6,S*.72-6))}}else if(n==="slum"){o.fillStyle="#451a03";for(let h=0;h<256;h+=16)o.fillRect(0,h,256,3);o.fillStyle="#1d4ed8",o.fillRect(12,18,64,48),o.fillRect(140,110,80,52),o.fillStyle="#78350f",o.fillRect(80,40,70,75),o.fillRect(20,150,90,80),o.fillStyle="#1c1917",o.fillRect(170,40,40,40),o.fillStyle="#fef08a",o.fillRect(175,45,12,12),a.fillStyle="#f59e0b",a.fillRect(170,40,40,40),a.fillStyle="#fef08a",a.fillRect(175,45,12,12)}else for(let m=0;m<4;m++){o.fillStyle="rgba(0,0,0,0.14)",o.fillRect(0,m*64,256,4);for(let f=0;f<4;f++){const x=f*64+7,S=m*64+16*.5,v=50,E=48;o.fillStyle="#3f2e21",o.fillRect(x-3,S-3,v+6,E+6);const b=(m*5+f*3)%2===0;o.fillStyle=b?e:t,o.fillRect(x,S,v,E),o.fillStyle="#78350f",o.fillRect(x-2,S-4,v+4,4),o.fillRect(x+v/2-1,S,2,E),b&&(a.fillStyle=e,a.fillRect(x,S,v,E))}}const l=new an(i);l.wrapS=Ne,l.wrapT=Ne,l.colorSpace=we,l.anisotropy=4;const c=new an(r);return c.wrapS=Ne,c.wrapT=Ne,{map:l,emissiveMap:c}}function cr(s,t,e,n,i,o,r,a,l,c,h,u,d){const p=Kn(a,l,c,h),g=new C(new se(u,d),new zt({map:p})),_=.34;r==="S"?g.position.set(t,o,e+i/2+_):r==="N"?(g.position.set(t,o,e-i/2-_),g.rotation.y=Math.PI):r==="E"?(g.position.set(t+n/2+_,o,e),g.rotation.y=Math.PI/2):(g.position.set(t-n/2-_,o,e),g.rotation.y=-Math.PI/2),s.add(g)}function Ms(s,t,e,n){const{x:i,z:o,w:r,d:a,h:l,floors:c}=s,h=lr(s.wallColor,s.winColor??"#1e293b",s.litColor??"#fde68a",s.style??"indian_society"),u=Math.max(1,Math.round(r/9));h.map.repeat.set(u,1),h.emissiveMap.repeat.set(u,1);const d=new H({map:h.map,emissiveMap:h.emissiveMap,emissive:new bt(16777215),emissiveIntensity:.9,roughness:.85});n.push(d);const p=new C(new G(r,l,a),d);p.position.set(i,l/2+.2,o),p.castShadow=!0,p.receiveShadow=!0,t.add(p);const g=new H({color:s.trimColor??14078929,roughness:.88}),_=new C(new G(r+.35,1,a+.35),g);_.position.set(i,.7,o),_.receiveShadow=!0,t.add(_);const m=l/c,f=new H({color:3359061,roughness:.7,metalness:.3});for(let B=1;B<c;B++){const Z=.2+B*m,K=new C(new G(r+.56,.22,a+.56),g);K.position.set(i,Z,o),K.castShadow=!0,K.receiveShadow=!0,t.add(K);const X=new C(new G(r+.58,.14,a+.58),f);X.position.set(i,Z+.42,o),t.add(X)}const x=l+.2,S=.95,v=.4,E=new C(new G(r+.4,S,v),g);E.position.set(i,x+S/2,o-a/2),E.castShadow=!0,t.add(E);const b=new C(new G(r+.4,S,v),g);b.position.set(i,x+S/2,o+a/2),b.castShadow=!0,t.add(b);const A=new C(new G(v,S,a),g);A.position.set(i-r/2,x+S/2,o),A.castShadow=!0,t.add(A);const P=new C(new G(v,S,a),g);P.position.set(i+r/2,x+S/2,o),P.castShadow=!0,t.add(P);const w=new C(new G(Math.min(4.2,r*.25),2.5,Math.min(4.2,a*.25)),new H({color:s.wallColor,roughness:.88}));w.position.set(i-r*.18,x+1.25,o-a*.18),w.castShadow=!0,t.add(w);const M=new H({color:1579035,roughness:.55,metalness:.1}),I=new H({color:165063,roughness:.55});for(let B=0;B<2;B++){const Z=i+r*.22-B*2.1,K=o+a*.16,X=new C(new G(1.3,.5,1.3),g);X.position.set(Z,x+.25,K),t.add(X);const et=new C(new Vt(.62,.62,1.45,12),B===0?M:I);et.position.set(Z,x+1.22,K),et.castShadow=!0,t.add(et)}const k=new H({color:15857145,roughness:.45,side:ye});for(const B of[-r*.28,r*.3]){const Z=new C(new Vt(.55,.1,.22,10),k);Z.position.set(i+B,x+1.2,o+a*.36),Z.rotation.x=Math.PI*.32,t.add(Z)}if(cr(t,i,o,r,a,Math.min(l-1.2,6.2),s.societySign.side,s.societySign.title,s.societySign.subtitle,s.societySign.bg,s.societySign.fg,Math.min(r-2.5,12.5),2.2),s.shopSign){cr(t,i,o,r,a,3.55,s.shopSign.side,s.shopSign.title,s.shopSign.subtitle,s.shopSign.bg,s.shopSign.fg,Math.min(r-3,11.2),1.9);const B=new H({color:s.shopSign.awningColor,roughness:.72});let Z=Math.min(r-2.5,12),K=2,X=i,et=o;s.shopSign.side==="S"?et=o+a/2+1:s.shopSign.side==="N"?et=o-a/2-1:s.shopSign.side==="E"?(Z=2,K=Math.min(a-2.5,12),X=i+r/2+1):(Z=2,K=Math.min(a-2.5,12),X=i-r/2-1);const Y=new C(new G(Z,.22,K),B);Y.position.set(X,2.35,et),Y.castShadow=!0,t.add(Y)}e.push({id:s.id,minX:i-r/2,maxX:i+r/2,minZ:o-a/2,maxZ:o+a/2,height:l,kind:"building"})}function Ha(s,t){const e=new Ct;e.position.set(s,0,t);const n=new H({color:8147768,roughness:.9}),i=new H({color:3046706,roughness:.75,side:ye}),o=new C(new Vt(.22,.36,7.2,7),n);o.position.y=3.6,o.rotation.z=(Math.random()-.5)*.15,o.castShadow=!0,e.add(o);for(let r=0;r<7;r++){const a=r/7*Math.PI*2,l=new C(new We(.95,3.4,4),i);l.position.set(Math.cos(a)*1.2,7.1,Math.sin(a)*1.2),l.rotation.z=-Math.cos(a)*1.15,l.rotation.x=Math.sin(a)*1.15,l.castShadow=!0,e.add(l)}return e}function go(s,t,e=1,n=1409085){const i=new Ct;i.position.set(s,0,t),i.scale.setScalar(e);const o=new H({color:4528643,roughness:.95}),r=new C(new Vt(.32,.48,4.8,7),o);r.position.y=2.4,r.rotation.z=(Math.random()-.5)*.12,r.castShadow=!0,i.add(r);const a=new H({color:n,roughness:.85}),l=[{x:0,y:5.2,z:0,r:2.4},{x:-1.2,y:4.8,z:.8,r:1.8},{x:1.1,y:4.9,z:-.7,r:1.9},{x:.6,y:6.1,z:.6,r:1.7}];for(const c of l){const h=new C(new Pi(c.r,1),a);h.position.set(c.x,c.y,c.z),h.castShadow=!0,i.add(h)}return i}function Xm(s,t,e,n){const i=new Ct;i.position.set(t,0,e),i.rotation.y=n;const o=new H({color:7877903,roughness:.9}),r=new C(new G(2.4,.22,1.4),o);r.position.y=1,r.castShadow=!0,i.add(r);const a=new H({color:2696484,roughness:.7});for(const[v,E]of[[-1,-.55],[1,-.55],[-1,.55],[1,.55]]){const b=new C(new Vt(.04,.04,.95,6),a);b.position.set(v,.48,E),i.add(b)}const l=new H({color:1841431,roughness:.8});for(const v of[-.9,.9]){const E=new C(new Vt(.42,.42,.12,12),l);E.rotation.z=Math.PI/2,E.position.set(v,.42,0),i.add(E)}const c=new Ct;c.position.set(0,0,-1.05);const h=new H({color:14251782,roughness:.8}),u=new C(new G(.45,.95,.3),h);u.position.y=.48,c.add(u);const d=new H({color:16317180,roughness:.8}),p=new C(new G(.5,.75,.35),d);p.position.y=1.32,c.add(p);const g=new H({color:10576391,roughness:.8}),_=new C(new pe(.18,8,8),g);_.position.y=1.85,c.add(_);const m=new H({color:16777215,roughness:.8}),f=new C(new G(.24,.12,.3),m);f.position.y=2,c.add(f),i.add(c);let x="STREET VENDOR";if(s==="coconut"){x="NARIYAL PANI (TENDER COCONUT)";const v=new H({color:6660877,roughness:.6});for(let P=0;P<3;P++)for(let w=-.9;w<=.9-P*.45;w+=.5){const M=new C(new pe(.18,7,7),v);M.position.set(w,1.22+P*.28,(Math.random()-.5)*.25),M.castShadow=!0,i.add(M)}const E=new C(new Vt(.22,.26,.38,8),o);E.position.set(.7,1.22,.1),i.add(E);const b=Kn("FRESH NARIYAL PANI","SWEET COCONUT WATER ₹40","#15803d","#fef08a"),A=new C(new se(1.8,.45),new zt({map:b}));A.position.set(0,.65,.72),i.add(A)}else if(s==="bhutta"){x="GARAM BHUTTA (ROASTED CORN)";const v=new C(new Vt(.38,.32,.42,10),new H({color:2565930,roughness:.8}));v.position.set(-.4,1.3,0),i.add(v);const E=new C(new Vt(.35,.35,.05,10),new zt({color:16347926}));E.position.set(-.4,1.48,0),i.add(E);const b=new H({color:15381256,roughness:.7});for(let w=0;w<4;w++){const M=new C(new Vt(.06,.06,.38,6),b);M.rotation.z=Math.PI/2+(w-1.5)*.15,M.position.set(-.4+(w-1.5)*.12,1.54,0),i.add(M)}const A=Kn("GARAM BHUTTA","SPICY LEMON CORN ₹30","#c2410c","#fef08a"),P=new C(new se(1.8,.45),new zt({map:A}));P.position.set(0,.65,.72),i.add(P)}else if(s==="chai"){x="CUTTING CHAI TAPRI";const v=new C(new Vt(.2,.25,.45,8),new H({color:14251782,metalness:.8,roughness:.3}));v.position.set(-.5,1.32,0),i.add(v);const E=new H({color:14742270,roughness:.2,transparent:!0,opacity:.85});for(let w=.1;w<=.6;w+=.25)for(let M=-.2;M<=.2;M+=.25){const I=new C(new Vt(.05,.04,.14,6),E);I.position.set(w,1.18,M),i.add(I)}const b=new C(new G(.5,.48,.5),new H({color:2450411,roughness:.6}));b.position.set(1.4,.24,.4),i.add(b);const A=Kn("SPECIAL CUTTING CHAI","MASALA TEA & BISCUITS ₹10","#78350f","#fde047"),P=new C(new se(1.8,.45),new zt({map:A}));P.position.set(0,.65,.72),i.add(P)}else{x="CHANA CHOR GARAM & CHAAT";const v=new C(new Vt(.04,.04,2.2,6),a);v.position.set(0,2,0),i.add(v);const E=new C(new We(1.5,.5,10),new H({color:15680580,roughness:.7}));E.position.set(0,2.9,0),i.add(E);const b=new H({color:16436245,roughness:.4});for(let w=-.6;w<=.6;w+=.4){const M=new C(new Vt(.1,.1,.22,7),b);M.position.set(w,1.22,.2),i.add(M)}const A=Kn("CHANA CHOR GARAM","CRUNCHY BOMBAY CHAAT ₹25","#b91c1c","#fef08a"),P=new C(new se(1.8,.45),new zt({map:A}));P.position.set(0,.65,.72),i.add(P)}const S={id:`vendor-${s}-${Math.round(t)}-${Math.round(e)}`,minX:t-1.4,maxX:t+1.4,minZ:e-1.4,maxZ:e+1.4,height:2.2,kind:"prop"};return{group:i,label:x,collider:S}}function qm(s,t,e,n){const i=new Ct;i.position.set(s,0,t),i.rotation.y=e;const o=new H({color:14427686,roughness:.5,metalness:.35}),r=new H({color:6583435,roughness:.4,metalness:.7}),a=new C(new G(3.8,.16,1.4),o);a.position.set(0,2.55,0),a.castShadow=!0,i.add(a);for(const p of[-1.6,1.6]){const g=new C(new Vt(.06,.06,2.55,8),r);g.position.set(p,1.28,-.45),g.castShadow=!0,i.add(g)}const l=new C(new G(3.2,1.4,.08),r);l.position.set(0,1.45,-.48),i.add(l);const c=new C(new G(2.6,.1,.45),r);c.position.set(0,.55,-.15),i.add(c);const h=Kn("BEST BUS STOP",n,"#b91c1c","#ffffff","#facc15"),u=new C(new se(3.2,.55),new zt({map:h}));u.position.set(0,2.85,.55),i.add(u);const d={id:`bus-stop-${Math.round(s)}-${Math.round(t)}`,minX:s-1.2,maxX:s+1.2,minZ:t-1.2,maxZ:t+1.2,height:2.8,kind:"prop"};return{group:i,collider:d}}function Ym(s,t){const e=new Ct;e.position.set(s,0,t);const n=new H({color:16317180,roughness:.4}),i=new H({color:16347926,roughness:.6}),o=new H({color:16436245,metalness:.75,roughness:.3}),r=new C(new G(2.4,.5,2.4),n);r.position.y=.25,r.receiveShadow=!0,e.add(r);const a=new C(new G(1.5,1.4,1.5),n);a.position.y=1.2,a.castShadow=!0,e.add(a);const l=new C(new We(1.15,1.5,4),i);l.rotation.y=Math.PI/4,l.position.y=2.65,l.castShadow=!0,e.add(l);const c=new C(new pe(.18,8,8),o);c.position.y=3.48,e.add(c);const h=new C(new pe(.14,8,8),new zt({color:16498468}));return h.position.set(0,1.15,.78),e.add(h),{group:e,collider:{id:`mandir-${Math.round(s)}-${Math.round(t)}`,minX:s-1.3,maxX:s+1.3,minZ:t-1.3,maxZ:t+1.3,height:3.5,kind:"prop"}}}function Zm(){const s=new Ct,t=[],e=[],n=[],i=[],o={minX:-104,maxX:138,minZ:-138,maxZ:138},r=[{name:"MARINE DRIVE & PROMENADE",minX:-115,maxX:-60,minZ:-145,maxZ:20},{name:"CHOWPATTY BEACH",minX:-115,maxX:-60,minZ:20,maxZ:145},{name:"COLABA CAUSEWAY",minX:-60,maxX:0,minZ:-145,maxZ:0},{name:"DONGRI SLUMS & BAZAAR",minX:0,maxX:145,minZ:-145,maxZ:0},{name:"NARIMAN POINT DOWNTOWN",minX:-60,maxX:0,minZ:0,maxZ:145},{name:"BANDRA WEST",minX:0,maxX:145,minZ:0,maxZ:145}],a=Wm(),l=new H({color:223649,roughness:.14,metalness:.78,normalMap:a,normalScale:new It(.55,.55),envMapIntensity:1.35}),c=new C(new se(800,800),l);c.rotation.x=-Math.PI/2,c.position.set(16,-.65,0),c.receiveShadow=!0,s.add(c);const h=pi("#d4b483",2,12,48),u=new H({map:h,roughness:.92}),d=new C(new se(36,320),u);d.rotation.x=-Math.PI/2,d.position.set(-118,-.15,0),d.receiveShadow=!0,s.add(d);const p=new C(new se(38,320),u);p.rotation.x=-Math.PI/2,p.position.set(154,-.15,0),p.receiveShadow=!0,s.add(p);const g=new C(new se(320,38),u);g.rotation.x=-Math.PI/2,g.position.set(18,-.15,-154),g.receiveShadow=!0,s.add(g);const _=new C(new se(320,38),u);_.rotation.x=-Math.PI/2,_.position.set(18,-.15,154),_.receiveShadow=!0,s.add(_);const m=[15680580,3900150,16436245,1096065];for(let L=-110;L<=110;L+=24){const ct=new Ct;ct.position.set(-114,0,L);const at=m[Math.abs(L)%m.length],R=new C(new We(1.4,.45,8),new H({color:at,roughness:.6}));R.position.y=1.9;const y=new C(new Vt(.04,.04,2,6),new H({color:16317180}));y.position.y=1,ct.add(y),ct.add(R),s.add(ct)}const f=pi("#64748b",6,36,40),x=new C(new se(242,276),new H({map:f,roughness:.92}));x.rotation.x=-Math.PI/2,x.position.set(18,-.04,0),x.receiveShadow=!0,s.add(x);const S=pi("#c2b29b",4,4,56),v=new C(new G(16,.35,280),new H({map:S,roughness:.88}));v.position.set(-99,.12,0),v.receiveShadow=!0,s.add(v);const E=new C(new G(1.6,1.25,280),new H({color:10265519,roughness:.85}));E.position.set(-106.2,.6,0),E.castShadow=!0,E.receiveShadow=!0,s.add(E),t.push({id:"seawall",minX:-108,maxX:-104,minZ:-145,maxZ:145,height:1.5,kind:"seawall"});const b=new H({color:6583435,roughness:.9});for(let L=-128;L<=128;L+=12){const ct=new C(new Pi(1.3,0),b);ct.position.set(-108.8,0,L),ct.rotation.set(L*.25,L*.35,0),s.add(ct)}for(let L=-120;L<=120;L+=18)s.add(Ha(-94,L));const A=Gm(),P=new H({map:A.map,bumpMap:A.bumpMap,bumpScale:.04,roughness:.86,metalness:.06}),w=new zt({color:16436245}),M=new zt({color:16317180}),I=[-82,0,82],k=[-82,0,82],B=18,Z=276;for(const L of I){const ct=new C(new se(B,Z),P);ct.rotation.x=-Math.PI/2,ct.position.set(L,.01,0),ct.receiveShadow=!0,s.add(ct),e.push({x:L-B/2,z:-Z/2,width:B,depth:Z});for(let at=-130;at<=130;at+=10){if(k.some(y=>Math.abs(at-y)<10))continue;const R=new C(new se(.32,4.5),w);R.rotation.x=-Math.PI/2,R.position.set(L,.025,at),s.add(R)}}const K=P.clone(),X=A.map.clone();X.needsUpdate=!0,X.repeat.set(36,3),K.map=X;for(const L of k){const ct=new C(new se(240,B),K);ct.rotation.x=-Math.PI/2,ct.position.set(22,.015,L),ct.receiveShadow=!0,s.add(ct),e.push({x:-98,z:L-B/2,width:240,depth:B});for(let at=-72;at<=132;at+=10){if(I.some(y=>Math.abs(at-y)<10))continue;const R=new C(new se(4.5,.32),M);R.rotation.x=-Math.PI/2,R.position.set(at,.025,L),s.add(R)}}for(let L=-3;L<=3;L++){const ct=new C(new se(1.4,3.8),M);ct.rotation.x=-Math.PI/2,ct.position.set(L*2.3,.03,-11.5),s.add(ct);const at=new C(new se(1.4,3.8),M);at.rotation.x=-Math.PI/2,at.position.set(L*2.3,.03,11.5),s.add(at)}const et=new H({color:16436245,roughness:.7}),Y=new H({color:1579035,roughness:.8});for(let L=-66;L<=66;L+=4){if(Math.abs(L)<12)continue;const ct=Math.floor((L+100)/4)%2===0?et:Y;for(const at of[-9.4,9.4]){const R=new C(new G(.45,.14,3.8),ct);R.position.set(at,.07,L),s.add(R)}}const ht=new C(new G(62,.28,62),new H({map:pi("#475569",5,10,10),roughness:.85}));ht.position.set(-41,.14,41),ht.receiveShadow=!0,s.add(ht);const _t=[{id:"tower-air-india",x:-56,z:26,w:19,d:19,h:78,wallColor:"#0284c7",winColor:"#0369a1",litColor:"#e0f2fe",spireHeight:12,nameSign:"AIR INDIA TOWER"},{id:"tower-express",x:-56,z:56,w:20,d:18,h:66,wallColor:"#334155",winColor:"#38bdf8",litColor:"#ffffff",spireHeight:9,nameSign:"EXPRESS TOWERS"},{id:"tower-oberoi",x:-26,z:56,w:18,d:20,h:72,wallColor:"#0f172a",winColor:"#0ea5e9",litColor:"#fef08a",antenna:!0,hasHelipad:!0,nameSign:"THE TRIDENT NARIMAN"}];for(const L of _t){const ct=lr(L.wallColor,L.winColor,L.litColor,"glass"),at=Math.round(L.w/4),R=Math.round(L.h/7);ct.map.repeat.set(at,R),ct.emissiveMap.repeat.set(at,R);const y=new H({map:ct.map,emissiveMap:ct.emissiveMap,emissive:new bt(16777215),emissiveIntensity:.9,metalness:.82,roughness:.16,envMapIntensity:1.4});n.push(y);const V=new C(new G(L.w,L.h,L.d),y);V.position.set(L.x,L.h/2+.2,L.z),V.castShadow=!0,V.receiveShadow=!0,s.add(V);const Q=new C(new G(L.w-1,3.5,L.d-1),new H({color:165063,metalness:.85,roughness:.18}));if(Q.position.set(L.x,L.h+1.8,L.z),Q.castShadow=!0,s.add(Q),L.spireHeight){const tt=new C(new We(1.2,L.spireHeight,8),new H({color:14870768,metalness:.9,roughness:.2}));tt.position.set(L.x,L.h+3.5+L.spireHeight/2,L.z),s.add(tt);const J=new C(new pe(.35,8,8),new zt({color:15680580}));J.position.set(L.x,L.h+3.5+L.spireHeight+.35,L.z),s.add(J)}if(L.antenna){const tt=new C(new Vt(.18,.28,12,6),new H({color:9741240,metalness:.9}));tt.position.set(L.x,L.h+9,L.z),s.add(tt);const J=new C(new pe(.35,8,8),new zt({color:15680580}));J.position.set(L.x,L.h+15,L.z),s.add(J)}if(L.hasHelipad){const tt=new C(new se(11,11),new zt({color:16436245}));tt.rotation.x=-Math.PI/2,tt.position.set(L.x,L.h+3.6,L.z),s.add(tt)}L.nameSign&&cr(s,L.x,L.z,L.w,L.d,4.2,"N",L.nameSign,"NARIMAN POINT • DOWNTOWN","#0f172a","#38bdf8",Math.min(L.w-2,14),2.4),t.push({id:L.id,minX:L.x-L.w/2,maxX:L.x+L.w/2,minZ:L.z-L.d/2,maxZ:L.z+L.d/2,height:L.h,kind:"building"})}Ms({id:"nariman-samudra-chs",x:-26,z:26,w:20,d:20,h:17.5,floors:5,wallColor:"#f3e8d2",trimColor:12759707,societySign:{title:"SAMUDRA DARSHAN C.H.S.",subtitle:"5 FLOORS • NARIMAN POINT • EST 1986",bg:"#1e3a5f",fg:"#ffffff",side:"N"}},s,t,n);const Tt=new C(new G(62,.18,62),new H({color:7893356,roughness:.96}));Tt.position.set(41,.09,-41),Tt.receiveShadow=!0,s.add(Tt);const it=Kn("DONGRI BAZAAR","FISH WHARF • CHAWLS • NAKA","#451a03","#facc15"),Ft=new C(new se(16,2.8),new zt({map:it}));Ft.position.set(16,5.2,-12),s.add(Ft);const j=[{id:"dongri-1",x:22,z:-58,w:9,d:8,h:6.5,tint:"#b45309",roofTarp:1920728,angle:.05},{id:"dongri-2",x:33,z:-58,w:10,d:9,h:7.2,tint:"#78350f",roofTarp:2450411,angle:-.08},{id:"dongri-3",x:45,z:-58,w:8,d:8,h:5.8,tint:"#92400e",roofTarp:165063,angle:.12},{id:"dongri-4",x:57,z:-58,w:10,d:8,h:7.5,tint:"#a16207",roofTarp:366185,angle:-.06},{id:"dongri-5",x:22,z:-43,w:8,d:9,h:7,tint:"#713f12",roofTarp:1981066,angle:-.1},{id:"dongri-6",x:33,z:-43,w:9,d:8,h:6.2,tint:"#854d0e",roofTarp:14251782,angle:.08},{id:"dongri-7",x:45,z:-43,w:9,d:9,h:8,tint:"#451a03",roofTarp:2450411,angle:-.04},{id:"dongri-8",x:57,z:-43,w:8,d:8,h:6.4,tint:"#78350f",roofTarp:1409085,angle:.15},{id:"dongri-9",x:22,z:-27,w:9,d:8,h:6.8,tint:"#a16207",roofTarp:1920728,angle:.08},{id:"dongri-10",x:33,z:-27,w:8,d:9,h:7.4,tint:"#713f12",roofTarp:11817737,angle:-.12},{id:"dongri-11",x:45,z:-27,w:10,d:8,h:5.9,tint:"#854d0e",roofTarp:2450411,angle:.04},{id:"dongri-12",x:57,z:-27,w:8,d:8,h:7.1,tint:"#451a03",roofTarp:165063,angle:-.07}];for(const L of j){const ct=new Ct;ct.position.set(L.x,.2,L.z),ct.rotation.y=L.angle;const at=lr(L.tint,"#0f172a","#fef08a","slum"),R=new H({map:at.map,emissiveMap:at.emissiveMap,emissive:new bt(16777215),emissiveIntensity:.9,roughness:.95});n.push(R);const y=new C(new G(L.w,L.h,L.d),R);y.position.y=L.h/2,y.castShadow=!0,y.receiveShadow=!0,ct.add(y);const V=new H({color:L.roofTarp,roughness:.7,side:ye}),Q=new C(new G(L.w+.8,.22,L.d+.8),V);Q.position.set(0,L.h+.2,0),Q.rotation.x=.08,Q.rotation.z=(Math.random()-.5)*.08,Q.castShadow=!0,ct.add(Q);const tt=new C(new Tr(.65,.2,8,12),new H({color:1579035,roughness:.9}));tt.rotation.x=Math.PI/2,tt.position.set((Math.random()-.5)*(L.w*.4),L.h+.45,(Math.random()-.5)*(L.d*.4)),ct.add(tt),s.add(ct),t.push({id:L.id,minX:L.x-L.w/2,maxX:L.x+L.w/2,minZ:L.z-L.d/2,maxZ:L.z+L.d/2,height:L.h,kind:"building"})}const st=new C(new G(62,.22,62),new H({map:pi("#94a3b8",5,10,10),roughness:.9}));st.position.set(-41,.11,-41),st.receiveShadow=!0,s.add(st);const xt=[{id:"colaba-leopold",x:-57,z:-57,w:22,d:22,h:16.5,floors:5,wallColor:"#e9d8a6",trimColor:11836531,style:"colonial",societySign:{title:"NAVRANG MANSION C.H.S.",subtitle:"5 FLOORS • COLABA CAUSEWAY",bg:"#451a03",fg:"#fef08a",side:"S"},shopSign:{title:"LEOPOLD CAFE",subtitle:"COLABA • EST 1871",bg:"#7f1d1d",fg:"#ffffff",side:"S",awningColor:12131356}},{id:"colaba-hotel",x:-25,z:-57,w:22,d:22,h:17.5,floors:5,wallColor:"#df8c6c",trimColor:15194313,style:"colonial",societySign:{title:"LAXMI NIWAS C.H.S. LTD.",subtitle:"HERITAGE WING • 5 FLOORS",bg:"#7c2d12",fg:"#fde68a",side:"E"}},{id:"colaba-vadapav",x:-57,z:-25,w:22,d:22,h:14.5,floors:4,wallColor:"#f3e8d2",trimColor:14075826,style:"indian_society",societySign:{title:"SEAGULL APARTMENTS C.H.S.",subtitle:"4 FLOORS • COLABA WEST",bg:"#1e3a5f",fg:"#ffffff",side:"S"},shopSign:{title:"SHARMA VADA PAV",subtitle:"GARAM CHAI & SNACKS",bg:"#065f46",fg:"#ffffff",side:"S",awningColor:14251782}},{id:"colaba-arcade",x:-25,z:-25,w:22,d:22,h:16,floors:5,wallColor:"#d9e2ec",trimColor:9741240,style:"indian_society",societySign:{title:"SAHYADRI CO-OP SOCIETY",subtitle:"5 FLOORS • A & B WING • COLABA",bg:"#0f172a",fg:"#fde047",side:"E"}}];for(const L of xt)Ms(L,s,t,n);const lt=new C(new G(62,.22,62),new H({map:pi("#94a3b8",5,10,10),roughness:.9}));lt.position.set(41,.11,41),lt.receiveShadow=!0,s.add(lt);const At=[{id:"bandra-bakery",x:22,z:25,w:16,d:18,h:15.5,floors:4,wallColor:"#f4ccb4",trimColor:15194313,style:"indian_society",societySign:{title:"SHREE GANESH C.H.S.",subtitle:"4 FLOORS • PALI HILL BANDRA",bg:"#7c2d12",fg:"#fef08a",side:"N"},shopSign:{title:"BANDRA BAKERY",subtitle:"PAV • BUN MASKA • BISCUITS",bg:"#831843",fg:"#ffffff",side:"S",awningColor:12456508}},{id:"bandra-apts",x:57,z:25,w:22,d:22,h:18,floors:5,wallColor:"#f5e1a4",trimColor:14075826,style:"indian_society",societySign:{title:"GOKULDHAM CO-OP SOCIETY",subtitle:"5 FLOORS • B-WING • BANDRA WEST",bg:"#15803d",fg:"#fef08a",side:"N"}},{id:"bandra-medical",x:25,z:57,w:21,d:21,h:14.5,floors:4,wallColor:"#cde2d8",trimColor:9741240,style:"indian_society",societySign:{title:"AASHIRWAD PALACE C.H.S.",subtitle:"4 FLOORS • MUMBAI-400050",bg:"#1e3a8a",fg:"#ffffff",side:"W"},shopSign:{title:"MUMBAI MEDICAL",subtitle:"24 HRS CHEMIST & DRUGS",bg:"#047857",fg:"#ffffff",side:"S",awningColor:366185}},{id:"bandra-mall",x:57,z:57,w:22,d:22,h:17.5,floors:5,wallColor:"#e4d4d8",trimColor:13358561,style:"indian_society",societySign:{title:"OM SAI KRIPA APARTMENTS",subtitle:"5 FLOORS • BANDRA WEST C.H.S.",bg:"#581c87",fg:"#fef08a",side:"N"}}];for(const L of At)Ms(L,s,t,n);const Yt=[{id:"north-w",x:-41,z:-118,w:22,d:24,h:16.5,floors:5,wallColor:"#eadbc8",trimColor:12363918,societySign:{title:"MATOSHREE SADAN C.H.S.",subtitle:"5 FLOORS • NORTH COLABA",bg:"#9a3412",fg:"#fef08a",side:"S"}},{id:"north-e",x:41,z:-118,w:24,d:24,h:14.5,floors:4,wallColor:"#e5a88b",trimColor:14078929,societySign:{title:"SHIV SHAKTI RESIDENCY",subtitle:"4 FLOORS • DONGRI HEIGHTS",bg:"#7f1d1d",fg:"#ffffff",side:"S"}},{id:"south-w",x:-41,z:118,w:24,d:24,h:17.5,floors:5,wallColor:"#dbe7f3",trimColor:9741240,societySign:{title:"MARINE VIEW CO-OP SOCIETY",subtitle:"5 FLOORS • NARIMAN SOUTH",bg:"#0f172a",fg:"#38bdf8",side:"N"}},{id:"south-e",x:41,z:118,w:24,d:24,h:15,floors:4,wallColor:"#f6e7c1",trimColor:12759707,societySign:{title:"MANGAL MURTI C.H.S. LTD.",subtitle:"4 FLOORS • SOUTH BANDRA",bg:"#166534",fg:"#fef08a",side:"N"}},{id:"east-n",x:118,z:-41,w:24,d:24,h:14,floors:4,wallColor:"#d9a074",trimColor:7893356,societySign:{title:"SANGAM NAGAR CHAWL C.H.S.",subtitle:"4 FLOORS • EAST BAZAAR",bg:"#451a03",fg:"#facc15",side:"W"}},{id:"east-s",x:118,z:41,w:24,d:24,h:17,floors:5,wallColor:"#e9d5e8",trimColor:9741240,societySign:{title:"VASANT VIHAR APARTMENTS",subtitle:"5 FLOORS • BANDRA EAST",bg:"#1e3a5f",fg:"#fef9c3",side:"W"}}];for(const L of Yt)Ms(L,s,t,n);for(let L=-120;L<=120;L+=24){if(Math.abs(L)<14)continue;s.add(Ha(-102,L));const ct=Math.abs(L)%48===0?10033947:1409085;s.add(go(-78,L,1.05,ct))}const Lt=[[-68,-45],[-68,-15],[-68,15],[-14,-68],[-14,-40],[-14,-18]];for(const[L,ct]of Lt)s.add(go(L,ct,.95,1467700));const de=[[14,-68],[14,-45],[14,-18],[68,-68],[68,-35],[68,-12],[14,18],[14,45],[14,68],[68,18],[68,48],[68,70],[-68,45],[-68,70],[-14,45],[-14,70]];for(const[L,ct]of de)s.add(go(L,ct,1,1409085));const ae=[],qt=[{type:"coconut",x:-92,z:42,yaw:-Math.PI/2},{type:"bhutta",x:-92,z:12,yaw:-Math.PI/2},{type:"coconut",x:-92,z:-45,yaw:-Math.PI/2},{type:"chai",x:15,z:-25,yaw:Math.PI/2},{type:"chai",x:-38,z:-46,yaw:0},{type:"chaat",x:28,z:15,yaw:Math.PI},{type:"chaat",x:-35,z:15,yaw:0}];for(const L of qt){const ct=Xm(L.type,L.x,L.z,L.yaw);s.add(ct.group),t.push(ct.collider),ae.push({name:ct.label,position:new U(L.x,0,L.z),type:L.type})}const D=[{x:-93,z:-30,yaw:Math.PI/2,name:"MARINE DRIVE • ROUTE 101"},{x:11.5,z:36,yaw:-Math.PI/2,name:"BANDRA WEST • ROUTE 211"},{x:-11.5,z:-30,yaw:Math.PI/2,name:"COLABA DEPOT • ROUTE 1"}];for(const L of D){const ct=qm(L.x,L.z,L.yaw,L.name);s.add(ct.group),t.push(ct.collider)}const Le=Ym(-11.8,-56);s.add(Le.group),t.push(Le.collider);const Xt=[];function Ht(L,ct,at){const R=new Ct;R.position.set(L,0,ct);const y=new C(new Vt(.12,.16,6.2,6),new H({color:3359061}));y.position.y=3.1,R.add(y);const V=new C(new G(1.6,.12,.12),new H({color:3359061}));V.position.set(at*.6,6.1,0),R.add(V);const Q=new H({color:16777215,emissive:0,roughness:.2}),tt=new C(new pe(.24,8,8),Q);tt.position.set(at*1.2,5.9,0),R.add(tt),Xt.push(tt),s.add(R);const J=new zt({map:Hm(),transparent:!0,opacity:0,depthWrite:!1,blending:$n}),Et=new C(new se(16,16),J);Et.rotation.x=-Math.PI/2,Et.position.set(L+at*1.2,.04,ct),s.add(Et),i.push(Et)}for(let L=-120;L<=120;L+=24)Math.abs(L)<12||(Ht(-10,L,1),Ht(10,L,-1));for(let L=-120;L<=120;L+=18)Ht(-92,L,1);for(let L=-80;L<=120;L+=32)Math.abs(L)<16||(Ht(L,-10,1),Ht(L,10,-1));return{group:s,colliders:t,roads:e,districts:r,worldBounds:o,waterMesh:c,waterNormalMap:a,streetlightBulbs:Xt,streetGroundLightPools:i,buildingMaterials:n,vendorStalls:ae}}const mn=class mn{constructor(t){N(this,"elapsedGameSeconds",60);N(this,"cloudsGroup",new Ct);N(this,"starfield");N(this,"moonLight");N(this,"moonGroup");N(this,"activePlane",null);N(this,"nextPlaneTimer",25);N(this,"skyDome");N(this,"skyMat");N(this,"cloudMat");this.skyMat=new Ae({side:Re,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:new bt(1920728)},uHorizonColor:{value:new bt(12248829)},uSunDir:{value:new U(.4,.7,.4).normalize()},uSunColor:{value:new bt(16776171)},uSunStrength:{value:1}},vertexShader:`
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
      `}),this.skyDome=new C(new pe(430,32,20),this.skyMat),t.add(this.skyDome);const e=1400,n=new Ie,i=new Float32Array(e*3);for(let a=0;a<e;a++){const l=Math.random(),c=Math.random(),h=l*2*Math.PI,u=Math.acos(2*c-1)*.5,d=380+Math.random()*40;i[a*3]=d*Math.sin(u)*Math.cos(h),i[a*3+1]=Math.max(25,d*Math.cos(u)),i[a*3+2]=d*Math.sin(u)*Math.sin(h)}n.setAttribute("position",new nn(i,3));const o=new yl({color:16777215,size:1.8,transparent:!0,opacity:0,depthWrite:!1});this.starfield=new Jc(n,o),t.add(this.starfield),this.moonLight=new bl(10859772,0),this.moonLight.position.set(-50,70,-40),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=10,this.moonLight.shadow.camera.far=350;const r=65;this.moonLight.shadow.camera.left=-r,this.moonLight.shadow.camera.right=r,this.moonLight.shadow.camera.top=r,this.moonLight.shadow.camera.bottom=-r,this.moonLight.shadow.bias=-5e-4,t.add(this.moonLight),t.add(this.moonLight.target),this.moonGroup=this.buildMoonMesh(),t.add(this.moonGroup),this.cloudMat=new H({color:16777215,roughness:.95,transparent:!0,opacity:.88}),this.generateClouds(),t.add(this.cloudsGroup)}buildMoonMesh(){const t=new Ct,e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#fefce8",n.fillRect(0,0,256,256),n.fillStyle="#94a3b8";const i=[{x:90,y:80,r:42},{x:155,y:70,r:35},{x:110,y:150,r:52},{x:175,y:145,r:44},{x:60,y:130,r:28}];for(const g of i)n.beginPath(),n.arc(g.x,g.y,g.r,0,Math.PI*2),n.fill();n.fillStyle="#64748b";for(let g=0;g<24;g++){const _=g*47%256,m=g*73%256;n.beginPath(),n.arc(_,m,5+g%5,0,Math.PI*2),n.fill()}const o=new an(e),r=new zt({map:o}),a=new C(new pe(9.5,24,24),r);t.add(a);const l=document.createElement("canvas");l.width=128,l.height=128;const c=l.getContext("2d"),h=c.createRadialGradient(64,64,28,64,64,64);h.addColorStop(0,"rgba(254, 252, 232, 0.7)"),h.addColorStop(.4,"rgba(147, 197, 253, 0.35)"),h.addColorStop(1,"rgba(147, 197, 253, 0)"),c.fillStyle=h,c.fillRect(0,0,128,128);const u=new an(l),d=new zt({map:u,transparent:!0,blending:$n,depthWrite:!1}),p=new C(new se(36,36),d);return t.add(p),t.visible=!1,t}generateClouds(){for(let t=0;t<20;t++){const e=new Ct,n=(Math.random()-.5)*500,i=80+Math.random()*35,o=(Math.random()-.5)*500;e.position.set(n,i,o);const r=5+Math.floor(Math.random()*3);for(let a=0;a<r;a++){const l=9+Math.random()*7,c=new C(new Pi(l,1),this.cloudMat);c.position.set((Math.random()-.5)*24,(Math.random()-.5)*8,(Math.random()-.5)*18),c.scale.set(1.4,.7,1),e.add(c)}this.cloudsGroup.add(e)}}createAeroplaneMesh(){const t=new Ct,e=new H({color:16317180,roughness:.4}),n=new C(new Vt(1.6,1.8,28,12),e);n.rotation.x=Math.PI/2,n.castShadow=!1,t.add(n);const i=new C(new We(1.6,4.5,12),e);i.rotation.x=-Math.PI/2,i.position.z=16.2,t.add(i);const o=new H({color:14870768,roughness:.45}),r=new C(new G(32,.45,6.5),o);r.position.set(0,-.2,2.5),r.rotation.y=.05,t.add(r);const a=new H({color:3359061,roughness:.6});for(const g of[-6.8,6.8]){const _=new C(new Vt(.85,.85,4.2,10),a);_.rotation.x=Math.PI/2,_.position.set(g,-1.2,2),t.add(_)}const l=new C(new G(11,.35,3.2),o);l.position.set(0,.4,-12.5),t.add(l);const c=new H({color:14251782,roughness:.5}),h=new C(new G(.4,5.8,4.2),c);h.position.set(0,3.8,-12.2),h.rotation.x=.35,t.add(h);const u=new C(new pe(.35,6,6),new zt({color:15680580}));u.position.set(-15.8,-.2,2.5),t.add(u);const d=new C(new pe(.35,6,6),new zt({color:2278750}));d.position.set(15.8,-.2,2.5),t.add(d);const p=new C(new pe(.45,6,6),new zt({color:16777215}));return p.position.set(0,6.8,-13.5),t.add(p),{group:t,strobe:p}}update(t,e,n,i,o,r,a,l,c){this.elapsedGameSeconds=(this.elapsedGameSeconds+t)%mn.TOTAL_CYCLE;const h=this.elapsedGameSeconds/mn.TOTAL_CYCLE,u=h<.5,d=h<.5?h/.5:(h-.5)/.5;let p,g;if(u){const it=360+d*720;p=Math.floor(it/60)%24,g=Math.floor(it%60)}else{const it=1080+d*720;p=Math.floor(it/60)%24,g=Math.floor(it%60)}const _=p.toString().padStart(2,"0"),m=g.toString().padStart(2,"0"),S=`${_}:${m} ${u?"☀️":"🌙"} ${u?"DAY":"NIGHT"}`,v=h*Math.PI*2,E=Math.sin(v),b=Math.cos(v),A=new bt(1925031),P=new bt(12379130),w=new bt(3616931),M=new bt(16486972),I=new bt(198418),k=new bt(1121336),B=new bt(5195493),Z=new bt(16622767),K=new bt,X=new bt;if(h<.08){const it=h/.08;K.copy(I).lerp(B,it*.7).lerp(A,it),X.copy(k).lerp(Z,it*.75).lerp(P,it)}else if(h<.42)K.copy(A),X.copy(P);else if(h<.5){const it=(h-.42)/.08;K.copy(A).lerp(w,it),X.copy(P).lerp(M,it)}else if(h<.58){const it=(h-.5)/.08;K.copy(w).lerp(I,it),X.copy(M).lerp(k,it)}else K.copy(I),X.copy(k);if(this.skyDome.position.set(l.x,0,l.z),this.skyMat.uniforms.uTopColor.value.copy(K),this.skyMat.uniforms.uHorizonColor.value.copy(X),this.skyMat.uniforms.uSunDir.value.set(b,Math.max(-.2,E),.45).normalize(),this.skyMat.uniforms.uSunStrength.value=Math.max(0,Math.min(1,E*3+.15)),this.skyMat.uniforms.uSunColor.value.setHex(h>.4&&h<.52?16628340:16776171),e.background=X.clone(),e.fog instanceof Ls?(e.fog.color.copy(X),e.fog.density=u?.002:.0026):e.fog&&e.fog.color.copy(X),E>0){const it=Math.min(2.1,E*2.3);n.intensity=it,n.color.setHex(E<.35?16765597:16774885),n.position.set(l.x+b*85,Math.max(16,E*95),l.z+42),this.moonLight.intensity=0,this.moonGroup.visible=!1}else{n.intensity=0;const it=-E;this.moonGroup.visible=!0;const Ft=l.x-b*220,j=Math.max(45,it*190),st=l.z-110;this.moonGroup.position.set(Ft,j,st),this.moonGroup.children[1]&&this.moonGroup.children[1].lookAt(l.x,l.y,l.z),this.moonLight.intensity=Math.min(.9,it*1.2),this.moonLight.position.set(Ft,j,st),this.moonLight.target.position.set(l.x,0,l.z)}u?(i.color.setHex(14742270),i.groundColor.setHex(6583435),i.intensity=.78,e.environmentIntensity=.85):(i.color.setHex(6333946),i.groundColor.setHex(11817737),i.intensity=.68,e.environmentIntensity=.32);const et=Math.max(0,Math.min(1,(-E-.05)*2.2));this.starfield.material.opacity=et,this.starfield.position.set(l.x,0,l.z);const Y=!u||h>.46||h<.04;for(const it of o){const Ft=it.material;Ft&&(Ft.emissive.setHex(Y?16707722:0),Ft.emissiveIntensity=Y?1.6:0)}for(const it of r){const Ft=it.material;Ft&&(Ft.opacity=Y?.72:0)}const ht=Y?1.35:.05;for(const it of a)it.emissiveIntensity=ht;const _t=3.5;for(const it of this.cloudsGroup.children)it.position.x+=_t*t,it.position.x>260&&(it.position.x=-260,it.position.z=(Math.random()-.5)*450);if(u?this.cloudMat.color.setHex(h>.42?16639626:16777215):this.cloudMat.color.setHex(3359061),this.nextPlaneTimer-=t,this.nextPlaneTimer<=0&&!this.activePlane){const{group:it,strobe:Ft}=this.createAeroplaneMesh(),j=88+Math.random()*26,st=-220,xt=-140+(Math.random()-.5)*80,lt=220,At=140+(Math.random()-.5)*80;it.position.set(st,j,xt);const Yt=Math.atan2(lt-st,At-xt);it.rotation.y=Yt,e.add(it),this.activePlane={mesh:it,startX:st,startZ:xt,endX:lt,endZ:At,altitude:j,progress:0,speed:26+Math.random()*6,strobeTimer:0,strobeMesh:Ft,hasTriggeredSound:!1},this.nextPlaneTimer=50+Math.random()*35}if(this.activePlane){const it=this.activePlane,Ft=Math.hypot(it.endX-it.startX,it.endZ-it.startZ);it.progress+=it.speed*t/Ft;const j=it.startX+(it.endX-it.startX)*it.progress,st=it.startZ+(it.endZ-it.startZ)*it.progress;it.mesh.position.set(j,it.altitude,st),it.strobeTimer+=t*3,it.strobeMesh.visible=Math.floor(it.strobeTimer)%2===0,Math.hypot(j-l.x,st-l.z)<160&&!it.hasTriggeredSound&&(it.hasTriggeredSound=!0,c.playJetFlyover(.12)),it.progress>=1&&(e.remove(it.mesh),this.activePlane=null)}const Tt=u?h>.42?.34:.24:.48;return{timeString:S,isNight:!u,bloomStrength:Tt}}};N(mn,"DAY_DURATION",300),N(mn,"NIGHT_DURATION",300),N(mn,"TOTAL_CYCLE",mn.DAY_DURATION+mn.NIGHT_DURATION);let hr=mn;function Km(s){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="#9a3412",e.fillRect(0,0,256,64),e.strokeStyle="#fbbf24",e.lineWidth=4,e.strokeRect(3,3,250,58),e.fillStyle="#fef3c7",e.font='bold 24px "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,32);const n=new an(t);return n.colorSpace=we,n}function $m(){const s=new Ct,t=[],e=[],n=[{id:"stall-colaba",name:"Raju Vada Pav & Chai",x:-11.8,z:-11.8,rotY:Math.PI*.25},{id:"stall-marine",name:"Marine Drive Cutting Chai",x:-95.5,z:10,rotY:Math.PI*.5},{id:"stall-dadar",name:"Dadar Garam Samosa Cart",x:11.8,z:-11.8,rotY:-Math.PI*.25},{id:"stall-bandra",name:"Bandra Bhel Puri Corner",x:30.5,z:22.1,rotY:Math.PI*.75},{id:"stall-chowpatty",name:"Chowpatty Pav Bhaji",x:5.2,z:-65.3,rotY:Math.PI*.1},{id:"stall-colaba2",name:"Colaba Chaat & Masala",x:-45,z:-5,rotY:Math.PI*.3}],i=new H({color:11817737,roughness:.75}),o=new H({color:13948120,metalness:.6,roughness:.3}),r=new H({color:16347926,roughness:.65,side:ye}),a=new H({color:16707722,emissive:16096779,emissiveIntensity:.9});for(const l of n){const c=new Ct;c.position.set(l.x,.2,l.z),c.rotation.y=l.rotY;const h=new C(new G(1.7,.95,1),i);h.position.y=.55,h.castShadow=!0,h.receiveShadow=!0,c.add(h);const u=new C(new G(1.8,.08,1.08),o);u.position.y=1.06,c.add(u);const d=new C(new Vt(.16,.2,.34,10),o);d.position.set(-.45,1.27,0),c.add(d);const p=new C(new G(.55,.08,.45),new H({color:16436245,roughness:.6}));p.position.set(.32,1.14,.05),c.add(p);const g=new C(new se(1.5,.38),new zt({map:Km(l.name.toUpperCase())}));g.position.set(0,.62,.52),c.add(g);const _=new C(new Vt(.04,.04,2.3,6),o);_.position.set(0,1.85,-.2),c.add(_);const m=new C(new We(1.45,.55,8),r);m.position.set(0,3.05,-.2),m.castShadow=!0,c.add(m);const f=new C(new pe(.09,8,8),a);f.position.set(0,2.55,.2),c.add(f),s.add(c);const x=new C(new qi(2.1,2.45,28),new zt({color:4906624,side:ye,transparent:!0,opacity:.75}));x.rotation.x=-Math.PI/2,x.position.set(l.x,.25,l.z),s.add(x),e.push({id:l.id,minX:l.x-.95,maxX:l.x+.95,minZ:l.z-.65,maxZ:l.z+.65,height:1.5,kind:"prop"}),t.push({id:l.id,name:l.name,x:l.x,z:l.z,cost:30,healAmount:40,ringMesh:x})}return{group:s,stalls:t,colliders:e}}const dr=7.5,jm=2,Gn=dr+jm,Ga=Gn*2;class Jm{constructor(){N(this,"group",new Ct);N(this,"junctions",[]);const t=[[0,0,0],[0,-82,Gn*.5],[0,82,Gn*.5],[-82,0,Gn],[82,0,Gn]];for(const[e,n,i]of t)this.createJunction(e,n,i)}buildSignalHead(t,e,n){const i=new H({color:1976635,roughness:.5}),o=new H({color:988970,roughness:.6}),r=new C(new Vt(.11,.14,4.6,6),i);r.position.set(t,2.3,e),r.castShadow=!0,this.group.add(r);const a=new Ct;a.position.set(t,4.4,e),a.rotation.y=n;const l=new C(new G(.5,1.35,.36),o);a.add(l);const c=p=>{const g=new C(new pe(.14,10,10),new zt({color:3359061}));return g.position.set(0,p,.18),a.add(g),g},h=c(.42),u=c(0),d=c(-.42);return this.group.add(a),{red:h,yellow:u,green:d}}createJunction(t,e,n){const i=this.buildSignalHead(t-10.2,e-10.2,0),o=this.buildSignalHead(t+10.2,e+10.2,-Math.PI/2);this.junctions.push({x:t,z:e,timer:n%Ga,nsColor:"green",ewColor:"red",nsMeshes:i,ewMeshes:o})}applyBulbColors(t,e){t.red.material.color.setHex(e==="red"?15680580:2757141),t.yellow.material.color.setHex(e==="yellow"?16436245:2827280),t.green.material.color.setHex(e==="green"?2278750:993562)}update(t){for(const e of this.junctions){e.timer=(e.timer+t)%Ga;const n=e.timer;n<dr?(e.nsColor="green",e.ewColor="red"):n<Gn?(e.nsColor="yellow",e.ewColor="red"):n<Gn+dr?(e.nsColor="red",e.ewColor="green"):(e.nsColor="red",e.ewColor="yellow"),this.applyBulbColors(e.nsMeshes,e.nsColor),this.applyBulbColors(e.ewMeshes,e.ewColor)}}shouldStop(t,e,n,i){const o=Math.abs(i)>Math.abs(n);for(const r of this.junctions)if((o?r.nsColor:r.ewColor)!=="green")if(o){if(Math.abs(t-r.x)>10)continue;const l=(r.z-e)*Math.sign(i);if(l>9.8&&l<16.5)return!0}else{if(Math.abs(e-r.z)>10)continue;const l=(r.x-t)*Math.sign(n);if(l>9.8&&l<16.5)return!0}return!1}}function Qm(s,t=1){const e=new Ct,n=s==="cargo"?1981023:s==="tanker"?8330525:988970,i=new H({color:n,roughness:.72,metalness:.15}),o=new H({color:12131356,roughness:.78}),r=new H({color:s==="tanker"?4674921:6583435,roughness:.82}),a=new H({color:16317180,roughness:.55}),l=new H({color:988970,emissive:16707722,emissiveIntensity:.45,roughness:.2,metalness:.7}),c=new C(new G(3.4*t,.45*t,9.2*t),o);c.position.y=-.25*t,e.add(c);const h=new C(new G(3.5*t,1*t,9.4*t),i);h.position.y=.45*t,h.castShadow=!0,h.receiveShadow=!0,e.add(h);const u=new C(new G(2.3*t,1.15*t,1.8*t),i);u.position.set(0,.45*t,5.2*t),u.castShadow=!0,e.add(u);const d=new C(new G(1.1*t,1.25*t,1.4*t),i);d.position.set(0,.5*t,6.4*t),d.castShadow=!0,e.add(d);const p=new C(new G(3.25*t,.18*t,8.8*t),r);p.position.y=1*t,p.receiveShadow=!0,e.add(p);const g=s==="ferry"?.4*t:-2.6*t,_=s==="ferry"?5.2*t:2.3*t,m=new C(new G(2.7*t,1.5*t,_),a);m.position.set(0,1.8*t,g),m.castShadow=!0,e.add(m);const f=new C(new G(2.2*t,.9*t,1.6*t),a);f.position.set(0,2.9*t,g+(s==="ferry"?1*t:0)),f.castShadow=!0,e.add(f);const x=new C(new G(2.26*t,.36*t,1.1*t),l);x.position.set(0,3*t,g+(s==="ferry"?1.1*t:.15*t)),e.add(x);const S=new C(new Vt(.3*t,.38*t,1.5*t,10),new H({color:15357964,roughness:.65}));S.position.set(0,3.95*t,g-.55*t),S.castShadow=!0,e.add(S);const v=new C(new Vt(.32*t,.31*t,.3*t,10),new H({color:988970,roughness:.8}));if(v.position.set(0,4.75*t,g-.55*t),e.add(v),s==="cargo"){const I=[14427686,165063,14251782,1483594,1920728];let k=0;for(let B=-.3;B<=3.6;B+=1.9)for(const Z of[-.75,.75]){const K=k%2+1;for(let X=0;X<K;X++){const et=new H({color:I[k%I.length],roughness:.72}),Y=new C(new G(1.15*t,.85*t,1.65*t),et);Y.position.set(Z*t,(1.5+X*.86)*t,B*t),Y.castShadow=!0,e.add(Y),k++}}}else if(s==="tanker"){const I=new H({color:14870768,metalness:.5,roughness:.4}),k=new C(new Vt(.25*t,.25*t,5.4*t,8),I);k.rotation.x=Math.PI/2,k.position.set(0,1.35*t,1.8*t),e.add(k)}const E=new C(new Vt(.05*t,.08*t,2.4*t,6),new H({color:9741240,metalness:.7}));E.position.set(0,4.4*t,g+.3*t),e.add(E);const b=new C(new pe(.14*t,6,6),new zt({color:16710083}));b.position.set(0,5.65*t,g+.3*t),e.add(b);const A=new C(new pe(.12*t,6,6),new zt({color:15680580}));A.position.set(-1.35*t,3.1*t,g+.4*t),e.add(A);const P=new C(new pe(.12*t,6,6),new zt({color:2278750}));P.position.set(1.35*t,3.1*t,g+.4*t),e.add(P);const w=new zt({color:14742270,transparent:!0,opacity:.28,depthWrite:!1}),M=new C(new se(2.6*t,9.5*t),w);return M.rotation.x=-Math.PI/2,M.position.set(0,.05,-9.2*t),e.add(M),e}const ze=class ze{constructor(){N(this,"ships",[]);N(this,"group",new Ct);const t=[{variant:"cargo",x:-240,z:-75,yaw:.08,speed:3.4,scale:2.7},{variant:"ferry",x:-218,z:95,yaw:Math.PI-.12,speed:4.2,scale:2},{variant:"tanker",x:-305,z:15,yaw:-.15,speed:2.8,scale:3}];for(const e of t){const n=Qm(e.variant,e.scale);n.position.set(e.x,-.35,e.z),n.rotation.y=e.yaw,this.group.add(n),this.ships.push({group:n,x:e.x,z:e.z,yaw:e.yaw,speed:e.speed,bobPhase:Math.random()*Math.PI*2,turnTimer:0,nextTurnIn:14+Math.random()*14,targetYaw:e.yaw})}}update(t){for(const e of this.ships){if(e.turnTimer+=t,e.turnTimer>=e.nextTurnIn){e.turnTimer=0,e.nextTurnIn=14+Math.random()*16;const l=Math.atan2(-275-e.x,Math.cos(e.yaw)>=0?120:-120);e.targetYaw=l+(Math.random()-.5)*.35}if(e.x>ze.MAX_NEAR_SHORE_X-18){const a=Math.cos(e.yaw)>=0?1:-1;e.targetYaw=Math.atan2(-1.2,a*.8)}else if(e.x<ze.MIN_OCEAN_X+18){const a=Math.cos(e.yaw)>=0?1:-1;e.targetYaw=Math.atan2(.8,a)}e.z>ze.OCEAN_Z_LIMIT-20?e.targetYaw=Math.PI+(e.x>-265?-.35:.25):e.z<-220&&(e.targetYaw=e.x>-265?-.35:.25);let n=e.targetYaw-e.yaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;e.yaw+=n*Math.min(1,t*.35),e.x+=Math.sin(e.yaw)*e.speed*t,e.z+=Math.cos(e.yaw)*e.speed*t,e.x>ze.MAX_NEAR_SHORE_X&&(e.x=ze.MAX_NEAR_SHORE_X),e.x<ze.MIN_OCEAN_X&&(e.x=ze.MIN_OCEAN_X),e.z>ze.OCEAN_Z_LIMIT&&(e.z=ze.OCEAN_Z_LIMIT),e.z<-240&&(e.z=-240),e.bobPhase+=t*.75;const i=Math.sin(e.bobPhase)*.16,o=Math.sin(e.bobPhase*.7+1.2)*.022,r=Math.cos(e.bobPhase*.5)*.015;e.group.position.set(e.x,-.38+i,e.z),e.group.rotation.y=e.yaw,e.group.rotation.z=o,e.group.rotation.x=r}}};N(ze,"MIN_OCEAN_X",-345),N(ze,"MAX_NEAR_SHORE_X",-210),N(ze,"OCEAN_Z_LIMIT",240);let ur=ze;function t0(s,t,e){let n=t-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*e}class e0{constructor(t){N(this,"renderer");N(this,"composer");N(this,"bloomPass");N(this,"envRenderTarget");N(this,"scene");N(this,"camera");N(this,"sunLight");N(this,"hemiLight");N(this,"city");N(this,"trafficLights");N(this,"trafficSystem",new Om);N(this,"pedestrianSystem",new Um);N(this,"missionSystem",new bm);N(this,"wantedSystem",new Bm);N(this,"effectsSystem",new Tm);N(this,"skySystem");N(this,"dogSystem",new om);N(this,"shipSystem",new ur);N(this,"fullMapModal");N(this,"stalls",[]);N(this,"player");N(this,"vehicles",[]);N(this,"activeVehicle",null);N(this,"cash",1500);N(this,"hp",100);N(this,"smokeTimer",0);N(this,"isPointerLocked",!1);N(this,"isMouseDown",!1);N(this,"lastFireTime",0);N(this,"cameraCtrl",new Mm);N(this,"hud");N(this,"sfx",new im);N(this,"input",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,action:!1,horn:!1});N(this,"lastTime",performance.now());N(this,"animFrameId",0);N(this,"onResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setSize(window.innerWidth,window.innerHeight),this.bloomPass.resolution.set(window.innerWidth,window.innerHeight)});N(this,"onKeyDown",t=>{switch(t.code){case"KeyM":t.repeat||this.fullMapModal.toggle();break;case"Escape":this.fullMapModal.visible&&this.fullMapModal.close();break;case"KeyW":case"ArrowUp":this.input.forward=!0;break;case"KeyS":case"ArrowDown":this.input.backward=!0;break;case"KeyA":case"ArrowLeft":this.input.left=!0;break;case"KeyD":case"ArrowRight":this.input.right=!0;break;case"ShiftLeft":case"ShiftRight":this.input.sprint=!0;break;case"Space":t.preventDefault(),this.input.action=!0;break;case"KeyH":this.input.horn=!0;break;case"KeyE":case"KeyF":t.repeat||this.toggleVehicleEntry();break;case"KeyB":t.repeat||this.tryBuyFood();break;case"KeyC":t.repeat||this.hud.toggleControls();break;case"Tab":case"KeyQ":t.preventDefault(),this.hud.showWeaponWheel(!0),this.isPointerLocked&&document.exitPointerLock();break;case"Digit1":this.switchWeapon("fists");break;case"Digit2":this.switchWeapon("pistol");break;case"Digit3":this.switchWeapon("ak47");break;case"Digit4":this.switchWeapon("rpg");break;case"Digit5":this.switchWeapon("grenade");break}});N(this,"onKeyUp",t=>{switch(t.code){case"Tab":case"KeyQ":this.hud.showWeaponWheel(!1);break;case"KeyW":case"ArrowUp":this.input.forward=!1;break;case"KeyS":case"ArrowDown":this.input.backward=!1;break;case"KeyA":case"ArrowLeft":this.input.left=!1;break;case"KeyD":case"ArrowRight":this.input.right=!1;break;case"ShiftLeft":case"ShiftRight":this.input.sprint=!1;break;case"Space":this.input.action=!1;break;case"KeyH":this.input.horn=!1,this.sfx.stopHorn();break}});N(this,"_snatchAnimTimer",0);N(this,"_snatchVehicle",null);N(this,"_snatchActive",!1);N(this,"tick",t=>{const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.trafficLights.update(e),!this.activeVehicle&&(this.updatePlayer(e),this.isMouseDown&&!this.hud.isWeaponWheelOpen())){const u=this.player.equippedWeapon;qn[u].automatic&&this.triggerAttack()}if(this.trafficSystem.update(e,this.vehicles,this.trafficLights,this.player.position,!this.activeVehicle),this.updateVehicles(e),this.effectsSystem.update(e),this.shipSystem.update(e),this.pedestrianSystem.update(e,this.vehicles,this.city.colliders,this.city.worldBounds,this.effectsSystem,()=>{this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,u=>this.hud.showToast(u))}),this.missionSystem.update(e,t,this.activeVehicle,this.sfx,(u,d)=>{this.cash+=u,this.hud.setCash(this.cash),this.hud.showToast(d,3e3)},u=>this.hud.showToast(u,2600)),this.activeVehicle&&(this.player.position.copy(this.activeVehicle.position),this.player.yaw=this.activeVehicle.yaw,this.activeVehicle.isScooter)){const p=Math.sin(this.activeVehicle.yaw)*0,g=Math.cos(this.activeVehicle.yaw)*0;this.player.mesh.position.set(this.activeVehicle.position.x+p,this.activeVehicle.position.y+.95,this.activeVehicle.position.z+g),this.player.mesh.rotation.y=this.activeVehicle.yaw,this.player.torso.rotation.x=-.15,this.player.leftArm.rotation.x=-.9,this.player.rightArm.rotation.x=-.9,this.player.leftLeg.rotation.x=.55,this.player.rightLeg.rotation.x=.55,this.player.setVisible(!0)}const n=this.activeVehicle?this.activeVehicle.position:this.player.position,i=this.activeVehicle?this.activeVehicle.yaw:this.player.yaw,o=this.activeVehicle?this.activeVehicle.speed:0;this.wantedSystem.update(e,this.scene,this.vehicles,this.city.colliders,this.city.worldBounds,n,this.activeVehicle,this.sfx,()=>this.onBusted(),()=>{this.hud.setWantedStars(0),this.hud.showToast("EVADED! Police lost your trail.",3200)});const r=1+Math.sin(t*.005)*.08;for(const u of this.stalls)u.ringMesh.scale.set(r,r,1);const{timeString:a,isNight:l,bloomStrength:c}=this.skySystem.update(e,this.scene,this.sunLight,this.hemiLight,this.city.streetlightBulbs,this.city.streetGroundLightPools,this.city.buildingMaterials,n,this.sfx);this.bloomPass.strength=c,this.hud.setTimeString(a),this.sunLight.target.position.set(n.x,0,n.z),_m(this.vehicles,this.activeVehicle,l);const h=this.vehicles.map(u=>({x:u.position.x,z:u.position.z,speed:u.speed}));this.dogSystem.update(e,t,n,h,this.sfx),this.cameraCtrl.update(this.camera,n,i,!!this.activeVehicle,o,e),this.city.waterMesh.position.y=-.48+Math.sin(t*.0015)*.06,this.city.waterNormalMap.offset.x=(this.city.waterNormalMap.offset.x+e*.025)%1,this.city.waterNormalMap.offset.y=(this.city.waterNormalMap.offset.y+e*.018)%1,this.updateHUD(n.x,n.z,i),this.fullMapModal.visible&&this.fullMapModal.render(n.x,n.z,i,this.city.districts,this.city.roads,this.city.colliders,this.vehicles,this.stalls,this.city.vendorStalls,this.dogSystem.dogs,this.missionSystem.getTargetForMinimap()),this.composer.render(e),this.animFrameId=requestAnimationFrame(this.tick)});this.renderer=new Xp({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xa,this.renderer.toneMapping=pr,this.renderer.toneMappingExposure=1.08,this.scene=new wl,this.scene.background=new bt(8900331),this.scene.fog=new Ls(13363446,.002);const e=new ir(this.renderer),n=new qp;this.envRenderTarget=e.fromScene(n,.04),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=.85,n.dispose(),e.dispose(),this.camera=new He(62,window.innerWidth/window.innerHeight,.2,540),this.hemiLight=new nh(14742270,6583435,.78),this.scene.add(this.hemiLight),this.sunLight=new bl(16774885,2),this.sunLight.position.set(55,85,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=250;const i=85;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.03,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.composer=new Jp(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new em(this.scene,this.camera)),this.bloomPass=new Ai(new It(window.innerWidth,window.innerHeight),.26,.52,.88),this.composer.addPass(this.bloomPass),this.composer.addPass(new tm),this.city=Zm(),this.scene.add(this.city.group);const o=$m();this.stalls=o.stalls,this.city.colliders.push(...o.colliders),this.scene.add(o.group),this.trafficLights=new Jm,this.scene.add(this.trafficLights.group),this.scene.add(this.effectsSystem.group),this.scene.add(this.missionSystem.group),this.skySystem=new hr(this.scene),this.dogSystem.addToScene(this.scene),this.scene.add(this.shipSystem.group),this.player=new lm(-6.8,-15),this.scene.add(this.player.mesh),this.spawnInitialVehicles(),this.trafficSystem.spawnTraffic(this.scene,this.vehicles),this.pedestrianSystem.spawnPedestrians(this.scene),this.fullMapModal=new km(document.getElementById("full-map-modal"),document.getElementById("full-map-canvas"),document.getElementById("close-map-btn"),document.getElementById("map-zoom-in-btn"),document.getElementById("map-zoom-out-btn"),document.getElementById("map-reset-btn"),r=>{r&&document.pointerLockElement&&document.exitPointerLock()}),this.hud=new Vm(r=>{this.switchWeapon(r)},()=>{this.fullMapModal.toggle()}),this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.hud.setWantedStars(0),this.hud.setWeapon(this.player.equippedWeapon),this.hud.setCrosshairVisible(!this.activeVehicle),this.hud.setWeaponCardVisible(!this.activeVehicle),this.bindEvents(t)}spawnInitialVehicles(){[{kind:"auto",x:-6.8,z:-8,yaw:0},{kind:"taxi",x:6.8,z:-18,yaw:0},{kind:"bus",x:6.8,z:22,yaw:0},{kind:"hatchback",x:-20,z:6.8,yaw:-Math.PI/2},{kind:"auto",x:-88.5,z:-18,yaw:0},{kind:"taxi",x:-88.5,z:24,yaw:Math.PI},{kind:"scooter",x:5,z:-6,yaw:Math.PI*.1},{kind:"scooter",x:-15,z:10,yaw:-Math.PI*.3},{kind:"sumo",x:20,z:-20,yaw:Math.PI*.5},{kind:"ambassador",x:-30,z:15,yaw:0},{kind:"tempo",x:14,z:8,yaw:Math.PI}].forEach((e,n)=>{const i=Pr(`veh-${n}`,e.kind,e.x,e.z,e.yaw,!1);this.vehicles.push(i),this.scene.add(i.mesh)})}bindEvents(t){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),t.addEventListener("click",()=>{this.fullMapModal.visible||this.isPointerLocked||t.requestPointerLock()}),document.addEventListener("pointerlockchange",()=>{this.isPointerLocked=document.pointerLockElement===t}),window.addEventListener("mousemove",e=>{this.hud.isWeaponWheelOpen()||this.fullMapModal.visible||(this.isPointerLocked?this.cameraCtrl.onMouseMove(e.movementX,e.movementY):this.isMouseDown&&this.cameraCtrl.onMouseMove(e.movementX||0,e.movementY||0))}),window.addEventListener("mousedown",e=>{this.fullMapModal.visible||e.button===0&&(this.isMouseDown=!0,this.hud.isWeaponWheelOpen()||this.triggerAttack())}),window.addEventListener("mouseup",e=>{e.button===0&&(this.isMouseDown=!1)})}findNearestStall(t){let e=null,n=t*t;for(const i of this.stalls){const o=i.x-this.player.position.x,r=i.z-this.player.position.z,a=o*o+r*r;a<n&&(n=a,e=i)}return e}tryBuyFood(){if(this.activeVehicle)return;const t=this.findNearestStall(3);if(t){if(this.hp>=100){this.hud.showToast("HP is already full!");return}if(this.cash<t.cost){this.hud.showToast(`Need ₹ ${t.cost} for Vada Pav & Chai!`);return}this.cash-=t.cost,this.hp=Math.min(100,this.hp+t.healAmount),this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.sfx.playHealSound(),this.hud.showToast(`+${t.healAmount} HP • Garam Vada Pav & Chai! (-₹ ${t.cost})`)}}applyDamage(t){this.hp=Math.max(0,this.hp-t),this.hud.setHealth(this.hp),this.hp<=0&&(this.activeVehicle&&(this.activeVehicle.occupied=!1,this.activeVehicle=null),this._snatchActive=!1,this._snatchVehicle=null,this.missionSystem.cancelMission(),this.sfx.stopHorn(),this.cash=Math.max(0,this.cash-100),this.hp=100,this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.player.position.set(-6.8,0,-15),this.player.setVisible(!0),this.hud.showToast("HOSPITALIZED at Mumbai Medical! (-₹ 100)",3400))}onBusted(){this.activeVehicle&&(this.activeVehicle.occupied=!1,this.activeVehicle=null),this._snatchActive=!1,this._snatchVehicle=null,this.missionSystem.cancelMission(),this.sfx.stopHorn(),this.wantedSystem.clearWanted();const t=Math.min(this.cash,250);this.cash-=t,this.hp=100,this.hud.setCash(this.cash),this.hud.setHealth(this.hp),this.hud.setWantedStars(0),this.player.position.set(-22,0,-22),this.player.setVisible(!0),this.hud.setCrosshairVisible(!this.activeVehicle),this.hud.setWeaponCardVisible(!this.activeVehicle),this.hud.showBustedScreen(t,3800)}switchWeapon(t){this.player.equippedWeapon!==t&&(this.player.setWeapon(t),this.hud.setWeapon(t),this.sfx.playWeaponSwitch(),this.hud.showToast(`Equipped ${qn[t].name}`,1500))}triggerAttack(){if(this.activeVehicle)return;const t=this.player.equippedWeapon,e=qn[t],n=performance.now()/1e3;if(n-this.lastFireTime<e.fireRate)return;this.lastFireTime=n,this.player.triggerFireAnim(t);const i=this.cameraCtrl.getAimDirection(this.camera);this.player.yaw=Math.atan2(i.x,i.z);const o=this.player.getMuzzleWorldPosition();if(t==="fists"){this.performPunch();return}if(t==="pistol")this.sfx.playPistolShot(),this.effectsSystem.spawnMuzzleFlash(o.x,o.y,o.z),this.fireBulletRay(o,i,e.damage,e.range);else if(t==="ak47"){this.sfx.playAKShot(),this.effectsSystem.spawnMuzzleFlash(o.x,o.y,o.z);const r=(Math.random()-.5)*.055,a=(Math.random()-.5)*.055,l=new U(i.x+r,i.y+a,i.z).normalize();this.fireBulletRay(o,l,e.damage,e.range)}else t==="rpg"?(this.sfx.playRpgLaunch(),this.effectsSystem.spawnMuzzleFlash(o.x,o.y,o.z),this.fireRpgRocket(o,i,e.damage)):t==="grenade"&&(this.sfx.playGrenadeThrow(),this.throwGrenade(o,i,e.damage));this.wantedSystem.reportCrime("weapon_rampage",this.sfx,r=>this.hud.showToast(r))}fireBulletRay(t,e,n,i){let o=i,r=null,a=null;const l=t.clone().addScaledVector(e,i),c=this.camera.position;for(const h of this.pedestrianSystem.pedestrians){if(h.dead)continue;const d=new U(h.position.x,h.position.y+1.05,h.position.z).clone().sub(c),p=d.dot(e);if(p<=1||p>=o)continue;d.clone().addScaledVector(e,-p).length()<h.radius+.45&&(o=p,r=h,a=null)}for(const h of this.vehicles){if(h.wrecked)continue;const d=new U(h.position.x,h.position.y+.8,h.position.z).clone().sub(c),p=d.dot(e);if(p<=1.5||p>=o)continue;d.clone().addScaledVector(e,-p).length()<h.config.radius+.6&&(r===null||p<o)&&(o=p,a=h,r=null)}if(o<i&&l.copy(c).addScaledVector(e,o),this.effectsSystem.spawnBulletTracer(t,l),r){const h=this.pedestrianSystem.damagePedestrian(r,n,e.x,e.z,n>=45?9.5:5.5,this.effectsSystem);if(this.sfx.playPunchHit(),h){const u=35+Math.floor(Math.random()*45);this.cash+=u,this.hud.setCash(this.cash),this.hud.showToast(`TARGET DOWN +₹ ${u}`,2e3)}this.wantedSystem.reportCrime("weapon_rampage",this.sfx,u=>this.hud.showToast(u))}else a&&(this.damageVehicle(a,n),this.sfx.playCrashThud(.8),a.isPolice&&this.wantedSystem.reportCrime("ram_police",this.sfx,h=>this.hud.showToast(h)))}fireRpgRocket(t,e,n){let i=70;for(const r of this.vehicles){if(r.wrecked)continue;const a=new U(r.position.x-t.x,r.position.y+.8-t.y,r.position.z-t.z),l=a.dot(e);l>2&&l<i&&a.clone().addScaledVector(e,-l).length()<r.config.radius+.8&&(i=l)}const o=t.clone().addScaledVector(e,i);this.effectsSystem.spawnBulletTracer(t,o),this.effectsSystem.spawnExplosion(o.x,o.z),this.sfx.playExplosion();for(const r of this.vehicles){if(r.wrecked)continue;const a=Math.hypot(r.position.x-o.x,r.position.z-o.z);a<10&&this.damageVehicle(r,Math.round(n*(1-a/10)))}for(const r of this.pedestrianSystem.pedestrians){if(r.dead)continue;const a=Math.hypot(r.position.x-o.x,r.position.z-o.z);if(a<10){const l=(r.position.x-o.x)/(a||1),c=(r.position.z-o.z)/(a||1);this.pedestrianSystem.damagePedestrian(r,100,l,c,14,this.effectsSystem)}}}throwGrenade(t,e,n){const i=t.x+e.x*16,o=t.z+e.z*16;setTimeout(()=>{this.effectsSystem.spawnExplosion(i,o),this.sfx.playExplosion();for(const r of this.vehicles){if(r.wrecked)continue;const a=Math.hypot(r.position.x-i,r.position.z-o);a<8.5&&this.damageVehicle(r,Math.round(n*(1-a/8.5)))}for(const r of this.pedestrianSystem.pedestrians){if(r.dead)continue;const a=Math.hypot(r.position.x-i,r.position.z-o);if(a<8.5){const l=(r.position.x-i)/(a||1),c=(r.position.z-o)/(a||1);this.pedestrianSystem.damagePedestrian(r,95,l,c,12,this.effectsSystem)}}},900)}performPunch(){const t=Math.sin(this.player.yaw),e=Math.cos(this.player.yaw);let n=!1;for(const i of this.pedestrianSystem.pedestrians){if(i.dead)continue;const o=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=Math.hypot(o,r);if(a>2.3||a<.01)continue;if((o*t+r*e)/a>.1){n=!0,this.pedestrianSystem.damagePedestrian(i,qn.fists.damage,o/a,r/a,8.5,this.effectsSystem);const c=25+Math.floor(Math.random()*25);this.cash+=c,this.hud.setCash(this.cash),this.hud.showToast(`+₹ ${c}`,1500),this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,h=>this.hud.showToast(h));break}}if(!n)for(const i of this.vehicles){if(i.wrecked)continue;const o=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=Math.hypot(o,r);if(a>i.config.radius+1.4||a<.01)continue;if((o*t+r*e)/a>.1){n=!0,this.damageVehicle(i,qn.fists.damage),i.isPolice&&this.wantedSystem.reportCrime("ram_police",this.sfx,c=>this.hud.showToast(c));break}}n&&this.sfx.playPunchHit()}damageVehicle(t,e){t.wrecked||e<=0||(t.hp=Math.max(0,t.hp-e),t.hp<=0&&this.explodeVehicle(t))}explodeVehicle(t){if(t.wrecked)return;if(t.isAI&&this.trafficSystem.releaseVehicle(t.id),t.wrecked=!0,t.speed=0,t.isAI=!1,t.wreckTimer=0,xm(t),this.effectsSystem.spawnExplosion(t.position.x,t.position.z),this.sfx.playExplosion(),t.occupied){t.occupied=!1,this.activeVehicle=null,this.sfx.stopHorn(),this.missionSystem.cancelMission();const n=Math.cos(t.yaw),i=-Math.sin(t.yaw),o=gi(t.position.x+n*2.4,t.position.z+i*2.4,this.player.radius,this.city.colliders,this.city.worldBounds);this.player.position.set(o.x,0,o.z),this.player.setVisible(!0),this.hud.showToast("VEHICLE EXPLODED! (-45 HP)",3e3),this.applyDamage(45)}for(const n of this.pedestrianSystem.pedestrians){const i=n.position.x-t.position.x,o=n.position.z-t.position.z,r=Math.hypot(i,o);if(r<9&&r>.01){const a=(1-r/9)*14;n.knockVelX=i/r*a,n.knockVelZ=o/r*a,n.stunTimer=1.6}}for(const n of this.vehicles){if(n.id===t.id||n.wrecked)continue;Math.hypot(n.position.x-t.position.x,n.position.z-t.position.z)<8.5&&this.damageVehicle(n,45)}Math.hypot(this.player.position.x-t.position.x,this.player.position.z-t.position.z)<22&&this.wantedSystem.reportCrime("hit_pedestrian",this.sfx,n=>this.hud.showToast(n))}findNearestVehicle(t){let e=null,n=t*t;for(const i of this.vehicles){if(i.wrecked)continue;const o=i.position.x-this.player.position.x,r=i.position.z-this.player.position.z,a=o*o+r*r;a<n&&(n=a,e=i)}return e}toggleVehicleEntry(){if(this._snatchActive)return;if(this.activeVehicle){const e=this.activeVehicle;e.occupied=!1,this.sfx.stopHorn(),this.sfx.playDoorClick();const n=Math.cos(e.yaw),i=-Math.sin(e.yaw),o=e.position.x+n*Math.abs(e.config.exitOffsetX),r=e.position.z+i*Math.abs(e.config.exitOffsetX),a=gi(o,r,this.player.radius,this.city.colliders,this.city.worldBounds);this.player.position.set(a.x,0,a.z),this.player.yaw=e.yaw,this.player.verticalVel=0,this.player.isGrounded=!0,this.player.setVisible(!0),this.player.torso.rotation.x=0,this.player.leftArm.rotation.x=0,this.player.rightArm.rotation.x=0,this.player.leftLeg.rotation.x=0,this.player.rightLeg.rotation.x=0,this.activeVehicle=null,this.hud.setCrosshairVisible(!0),this.hud.setWeaponCardVisible(!0);return}const t=this.findNearestVehicle(4.2);if(t){if(t.isAI&&(this.trafficSystem.releaseVehicle(t.id),this.wantedSystem.reportCrime("carjacking",this.sfx,e=>this.hud.showToast(e))),t.isScooter&&t.npcRiderMesh&&t.npcRiderMesh.visible){this._startScooterSnatchAnim(t);return}this.activeVehicle=t,t.occupied=!0,t.isScooter||this.player.setVisible(!1),this.hud.setCrosshairVisible(!1),this.hud.setWeaponCardVisible(!1),this.sfx.playDoorClick()}}_startScooterSnatchAnim(t){this._snatchVehicle=t,this._snatchAnimTimer=0,this._snatchActive=!0;const e=t.npcRiderMesh;e.visible=!0,this.player.setVisible(!0),this.hud.showToast("🛵  SCOOTER SNATCHED!",2200),this.sfx.playDoorClick()}_updateSnatchAnim(t){if(!this._snatchActive||!this._snatchVehicle)return;this._snatchAnimTimer+=t;const e=this._snatchAnimTimer,n=this._snatchVehicle,i=n.npcRiderMesh,o=n.position.x,r=n.position.z,a=n.yaw,l=Math.cos(a),c=-Math.sin(a),h=Math.sin(a),u=Math.cos(a);if(e<.3){const d=e/.3,p=o+l*.6,g=r+c*.6;this.player.position.x+=(p-this.player.position.x)*Math.min(1,t*14),this.player.position.z+=(g-this.player.position.z)*Math.min(1,t*14);const _=Math.atan2(o-this.player.position.x,r-this.player.position.z);this.player.yaw+=(_-this.player.yaw)*Math.min(1,t*16),this.player.rightArm.rotation.x=-1.2*d,this.player.leftArm.rotation.x=-.6*d,i.rotation.y=Math.sin(d*Math.PI*3)*.08}else if(e<.65){const d=(e-.3)/.35;this.player.rightArm.rotation.x=-1.4-Math.sin(d*Math.PI)*.3,this.player.leftArm.rotation.x=-.8,this.player.torso.rotation.y=d*.35,i.rotation.z=Math.sin(d*Math.PI*4)*.18,i.rotation.x=Math.sin(d*Math.PI*2)*.12,i.position.set(l*d*.4,0,0)}else if(e<1.2){const d=(e-.65)/.55,p=d*d,g=l*(1.2+p*3.5)+h*p*.8,_=c*(1.2+p*3.5)+u*p*.8,m=Math.max(0,Math.sin(d*Math.PI)*2-p*.5);if(i.position.set(g,m,_),i.rotation.z=l*d*Math.PI*2.5,i.rotation.x=d*Math.PI*1.8,i.rotation.y=d*Math.PI*1.2,d<.4){const f=d/.4;this.player.leftLeg.rotation.z=f*1.1,this.player.torso.rotation.y*=1-t*8,this.player.position.x+=(o-this.player.position.x)*Math.min(1,t*10),this.player.position.z+=(r-this.player.position.z)*Math.min(1,t*10)}else this.player.setVisible(!1);d>.82&&d<.95?i.position.y=Math.abs(Math.sin((d-.82)/.13*Math.PI))*.5:d>=.95&&(i.position.y=0,i.rotation.x=Math.PI/2)}else if(e<1.6){const d=(e-1.2)/.4,p=l*(4.7+d*1.2)+h*.8,g=c*(4.7+d*1.2)+u*.8;i.position.set(p,0,g),i.rotation.z=l*Math.PI*2.5,i.rotation.x=Math.PI/2,this.player.setVisible(!1)}else i.visible=!1,i.position.set(0,0,0),i.rotation.set(0,0,0),this.player.rightArm.rotation.x=-.9,this.player.leftArm.rotation.x=-.9,this.player.leftLeg.rotation.x=.55,this.player.rightLeg.rotation.x=.55,this.player.leftLeg.rotation.z=0,this.player.torso.rotation.y=0,this.player.torso.rotation.x=-.15,this.player.setVisible(!0),n.occupied=!0,this.activeVehicle=n,this.hud.setCrosshairVisible(!1),this.hud.setWeaponCardVisible(!1),this._snatchActive=!1,this._snatchVehicle=null}updatePlayer(t){if(this._snatchActive){this._updateSnatchAnim(t);return}const e=this.cameraCtrl.getPlanarBasis();let n=0,i=0;this.input.forward&&(n+=e.forwardX,i+=e.forwardZ),this.input.backward&&(n-=e.forwardX,i-=e.forwardZ),this.input.right&&(n+=e.rightX,i+=e.rightZ),this.input.left&&(n-=e.rightX,i-=e.rightZ);const o=Math.hypot(n,i);let r=0;if(o>.001){n/=o,i/=o;const c=this.input.sprint?9.5:5.4;r=c,this.player.position.x+=n*c*t,this.player.position.z+=i*c*t;const h=Math.atan2(n,i);this.player.yaw=t0(this.player.yaw,h,Math.min(1,t*14))}this.input.action&&this.player.isGrounded&&(this.player.verticalVel=7.6,this.player.isGrounded=!1),this.player.isGrounded||(this.player.verticalVel-=22*t,this.player.position.y+=this.player.verticalVel*t,this.player.position.y<=0&&(this.player.position.y=0,this.player.verticalVel=0,this.player.isGrounded=!0));const a=gi(this.player.position.x,this.player.position.z,this.player.radius,this.city.colliders,this.city.worldBounds),l=Lm(a.x,a.z,this.player.radius,this.vehicles);this.player.position.x=l.x,this.player.position.z=l.z,this.player.updateAnimation(r,t)}updateVehicles(t){this.smokeTimer+=t;const e=this.smokeTimer>=.12;e&&(this.smokeTimer=0);for(let i=this.vehicles.length-1;i>=0;i--){const o=this.vehicles[i],r=o.config;if(o.wrecked){o.speed=0,o.wreckTimer+=t,e&&o.wreckTimer<8&&this.effectsSystem.spawnSmoke(o.position.x,1.1,o.position.z,!1),o.wreckTimer>14&&!o.isPolice&&o.id.startsWith("ai-")&&(this.scene.remove(o.mesh),this.vehicles.splice(i,1));continue}if(o.occupied){const l=(this.input.forward?1:0)-(this.input.backward?1:0),c=(this.input.left?1:0)-(this.input.right?1:0);if(this.input.action){const u=r.brakeDecel*1.35*t;Math.abs(o.speed)<=u?o.speed=0:o.speed-=Math.sign(o.speed)*u}else if(l>0)o.speed<0?o.speed+=r.brakeDecel*t:o.speed=Math.min(r.maxSpeed,o.speed+r.accel*t);else if(l<0)o.speed>.5?o.speed-=r.brakeDecel*t:o.speed=Math.max(-r.reverseSpeed,o.speed-r.accel*.65*t);else{const u=r.drag*t;Math.abs(o.speed)<=u?o.speed=0:o.speed-=Math.sign(o.speed)*u}const h=c*.45;if(o.steerAngle+=(h-o.steerAngle)*Math.min(1,t*10),Math.abs(o.speed)>.25&&Math.abs(c)>0){const u=Math.min(1,Math.abs(o.speed)/6),d=o.speed>=0?1:-1,p=this.input.action?1.3:1;o.yaw+=c*r.turnSpeed*u*d*p*t}this.input.horn?this.sfx.startHorn(r.hornFreqs):this.sfx.stopHorn()}else if(!o.isAI){const l=r.drag*1.6*t;Math.abs(o.speed)<=l?o.speed=0:o.speed-=Math.sign(o.speed)*l,o.steerAngle*=1-Math.min(1,t*8)}if(Math.abs(o.speed)>.001){const l=Math.sin(o.yaw),c=Math.cos(o.yaw);o.position.x+=l*o.speed*t,o.position.z+=c*o.speed*t;const h=gi(o.position.x,o.position.z,r.radius*.82,this.city.colliders,this.city.worldBounds);if(o.position.x=h.x,o.position.z=h.z,h.hit){const u=Math.abs(o.speed);u>9&&(this.damageVehicle(o,Math.round((u-8)*3)),o.occupied&&(this.sfx.playCrashThud(u/14),u>12&&this.applyDamage(Math.round((u-10)*1.1)))),o.speed*=.45}}if(e){const l=o.hp/o.maxHp;if(l<.45){const c=o.position.x+Math.sin(o.yaw)*(r.halfLength*.55),h=o.position.z+Math.cos(o.yaw)*(r.halfLength*.55);this.effectsSystem.spawnSmoke(c,1.05,h,l<.22)}}for(const l of o.frontSteerPivots)l.rotation.y=o.steerAngle;const a=o.speed*t*2.4;for(const l of o.wheels)l.rotation.x+=a;if(o._throwAnim&&!o._throwDone&&o._throwAnim(t)&&delete o._throwAnim,o.mesh.position.copy(o.position),o.mesh.rotation.y=o.yaw,o.isScooter){const l=-o.steerAngle*Math.min(1,Math.abs(o.speed)/8)*.55;o.mesh.rotation.z=o.mesh.rotation.z+(l-o.mesh.rotation.z)*.18}}const n=Im(this.vehicles);for(const i of n){if(i.impact>9.5){const a=Math.round((i.impact-8.5)*2.2);this.damageVehicle(i.a,a),this.damageVehicle(i.b,a)}const o=i.a.occupied,r=i.b.occupied;if(o||r){i.impact>8&&this.sfx.playCrashThud(i.impact/15);const a=o?i.b:i.a;a.isPolice&&i.impact>7?this.wantedSystem.reportCrime("ram_police",this.sfx,l=>this.hud.showToast(l)):!a.isPolice&&i.impact>14&&this.wantedSystem.reportCrime("hit_vehicle",this.sfx,l=>this.hud.showToast(l))}}for(const i of this.vehicles)i.mesh.position.copy(i.position)}updateHUD(t,e,n){if(this.hud.updateDistrict(t,e,this.city.districts),this.hud.setSpeedometer(this.activeVehicle),this.hud.setMission(this.missionSystem.getHudInfo(this.activeVehicle)),this.hud.setWantedStars(this.wantedSystem.wantedStars,this.wantedSystem.isEvading),this.activeVehicle)this.activeVehicle.hp/this.activeVehicle.maxHp<.22?this.hud.setPrompt("ENGINE ON FIRE! Press [E] to bail out!"):this.hud.setPrompt(`Driving ${this.activeVehicle.config.label} • Press [E] to exit • [H] Horn`);else{const i=this.findNearestStall(3),o=this.findNearestVehicle(4.2);i?this.hud.setPrompt(`Press [B] for ${i.name} (₹ ${i.cost} • +${i.healAmount} HP)`):o?this.hud.setPrompt(`Press [E] or [F] to enter ${o.config.label}`):this.hud.setPrompt(null)}this.hud.drawMinimap(t,e,n,this.city.roads,this.city.colliders,this.vehicles,this.stalls,this.missionSystem.getTargetForMinimap())}start(){this.lastTime=performance.now(),this.animFrameId=requestAnimationFrame(this.tick)}dispose(){cancelAnimationFrame(this.animFrameId),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.sfx.stopHorn(),this.wantedSystem.dispose(this.scene,this.vehicles,this.sfx),this.composer.dispose(),this.envRenderTarget.dispose(),this.renderer.dispose()}}const Dl=document.getElementById("game-canvas");if(!Dl)throw new Error("Missing #game-canvas element");const n0=new e0(Dl);n0.start();
