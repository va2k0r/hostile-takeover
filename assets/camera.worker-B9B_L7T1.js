(function(){"use strict";const Ll="attached",em="detached",Gt="srgb",dn="srgb-linear",Is="linear",ht="srgb",Il="300 es";function tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){const n=qr("canvas");return n.style.display="block",n}const Nl={};function Ns(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ul(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=Ul(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=Ul(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function sr(...n){const e=n.join(" ");e in Nl||(Nl[e]=!0,Pe(...n))}function rm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const sm={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ol=1234567;const $r=Math.PI/180,ar=180/Math.PI;function Tn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function ho(n,e){return(n%e+e)%e}function am(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function om(n,e,t){return n!==e?(t-n)/(e-n):0}function Xr(n,e,t){return(1-t)*n+t*e}function cm(n,e,t,i){return Xr(n,e,1-Math.exp(-t*i))}function lm(n,e=1){return e-Math.abs(ho(n,e*2)-e)}function um(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fm(n,e){return n+Math.random()*(e-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(Ol=n);let e=Ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(n){return n*$r}function bm(n){return n*ar}function vm(n){return(n&n-1)===0&&n!==0}function _m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ym(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const rt={DEG2RAD:$r,RAD2DEG:ar,generateUUID:Tn,clamp:et,euclideanModulo:ho,mapLinear:am,inverseLerp:om,lerp:Xr,damp:cm,pingpong:lm,smoothstep:um,smootherstep:dm,randInt:hm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:bm,isPowerOfTwo:vm,ceilPowerOfTwo:_m,floorPowerOfTwo:xm,setQuaternionFromProperEuler:ym,normalize:ft,denormalize:En},El=class El{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};El.prototype.isVector2=!0;let we=El;class pt{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],g=s[a+2],b=s[a+3];if(d!==b||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*b;p<0&&(h=-h,f=-f,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+b*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+b*o;const _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Al=class Al{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Al.prototype.isVector3=!0;let P=Al;const fo=new P,kl=new pt,Rl=class Rl{constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],b=r[0],p=r[3],m=r[6],_=r[1],T=r[4],x=r[7],S=r[2],M=r[5],E=r[8];return s[0]=a*b+o*_+c*S,s[3]=a*p+o*T+c*M,s[6]=a*m+o*x+c*E,s[1]=l*b+u*_+d*S,s[4]=l*p+u*T+d*M,s[7]=l*m+u*x+d*E,s[2]=h*b+f*_+g*S,s[5]=h*p+f*T+g*M,s[8]=h*m+f*x+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=d*b,e[1]=(r*l-u*i)*b,e[2]=(o*i-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rl.prototype.isMatrix3=!0;let We=Rl;const po=new We,zl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){const n={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dn]:{primaries:e,whitePoint:i,transfer:Is,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const tt=Sm();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let cr;class Mm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=qr("canvas")),cr.width=e.width,cr.height=e.height;const r=cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wm=0;class mo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(go(r[a].image)):s.push(go(r[a]))}else s=go(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let Tm=0;const bo=new P;class Vt extends zi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=Vt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Tn(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1;const Cl=class Cl{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],b=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,x=(f+1)/2,S=(m+1)/2,M=(u+h)/4,E=(d+b)/4,v=(g+p)/4;return T>x&&T>S?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=M/i,s=E/i):x>S?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=M/r,s=v/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=E/s,r=v/s),this.set(i,r,s,t),this}let _=Math.sqrt((p-g)*(p-g)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-b)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cl.prototype.isVector4=!0;let nt=Cl;class Em extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Vt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends Em{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gl extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vl extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const co=class co{constructor(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,p)}set(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,b=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,b=l*d;t[0]=h+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,b=l*d;t[0]=h-b*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,b=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+b,t[1]=c*d,t[5]=b*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-b*d}else if(e.order==="XZY"){const h=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Rm)}lookAt(e,t,i){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pi.crossVectors(i,hn),pi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pi.crossVectors(i,hn)),pi.normalize(),Us.crossVectors(hn,pi),r[0]=pi.x,r[4]=Us.x,r[8]=hn.x,r[1]=pi.y,r[5]=Us.y,r[9]=hn.y,r[2]=pi.z,r[6]=Us.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],b=i[6],p=i[10],m=i[14],_=i[3],T=i[7],x=i[11],S=i[15],M=r[0],E=r[4],v=r[8],w=r[12],R=r[1],F=r[5],C=r[9],I=r[13],U=r[2],L=r[6],O=r[10],B=r[14],V=r[3],$=r[7],X=r[11],ne=r[15];return s[0]=a*M+o*R+c*U+l*V,s[4]=a*E+o*F+c*L+l*$,s[8]=a*v+o*C+c*O+l*X,s[12]=a*w+o*I+c*B+l*ne,s[1]=u*M+d*R+h*U+f*V,s[5]=u*E+d*F+h*L+f*$,s[9]=u*v+d*C+h*O+f*X,s[13]=u*w+d*I+h*B+f*ne,s[2]=g*M+b*R+p*U+m*V,s[6]=g*E+b*F+p*L+m*$,s[10]=g*v+b*C+p*O+m*X,s[14]=g*w+b*I+p*B+m*ne,s[3]=_*M+T*R+x*U+S*V,s[7]=_*E+T*F+x*L+S*$,s[11]=_*v+T*C+x*O+S*X,s[15]=_*w+T*I+x*B+S*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],b=e[7],p=e[11],m=e[15],_=c*f-l*h,T=o*f-l*d,x=o*h-c*d,S=a*f-l*u,M=a*h-c*u,E=a*d-o*u;return t*(b*_-p*T+m*x)-i*(g*_-p*S+m*M)+r*(g*T-b*S+m*E)-s*(g*x-b*M+p*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],b=e[13],p=e[14],m=e[15],_=t*o-i*a,T=t*c-r*a,x=t*l-s*a,S=i*c-r*o,M=i*l-s*o,E=r*l-s*c,v=u*b-d*g,w=u*p-h*g,R=u*m-f*g,F=d*p-h*b,C=d*m-f*b,I=h*m-f*p,U=_*I-T*C+x*F+S*R-M*w+E*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/U;return e[0]=(o*I-c*C+l*F)*L,e[1]=(r*C-i*I-s*F)*L,e[2]=(b*E-p*M+m*S)*L,e[3]=(h*M-d*E-f*S)*L,e[4]=(c*R-a*I-l*w)*L,e[5]=(t*I-r*R+s*w)*L,e[6]=(p*x-g*E-m*T)*L,e[7]=(u*E-h*x+f*T)*L,e[8]=(a*C-o*R+l*v)*L,e[9]=(i*R-t*C-s*v)*L,e[10]=(g*M-b*x+m*_)*L,e[11]=(d*x-u*M-f*_)*L,e[12]=(o*w-a*F-c*v)*L,e[13]=(t*F-i*w+r*v)*L,e[14]=(b*T-g*S-p*_)*L,e[15]=(u*S-d*T+h*_)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,g=s*d,b=a*u,p=a*d,m=o*d,_=c*l,T=c*u,x=c*d,S=i.x,M=i.y,E=i.z;return r[0]=(1-(b+m))*S,r[1]=(f+x)*S,r[2]=(g-T)*S,r[3]=0,r[4]=(f-x)*M,r[5]=(1-(h+m))*M,r[6]=(p+_)*M,r[7]=0,r[8]=(g+T)*E,r[9]=(p-_)*E,r[10]=(1-(h+b))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length();const o=lr.set(r[4],r[5],r[6]).length(),c=lr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),An.copy(this);const l=1/a,u=1/o,d=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=2e3,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===2e3)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};co.prototype.isMatrix4=!0;let Ge=co;const lr=new P,An=new Ge,Am=new P(0,0,0),Rm=new P(1,1,1),pi=new P,Us=new P,hn=new P,Hl=new Ge,Wl=new pt;class On{constructor(e=0,t=0,i=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cm=0;const $l=new P,ur=new pt,ni=new Ge,Os=new P,jr=new P,Pm=new P,Dm=new pt,Xl=new P(1,0,0),jl=new P(0,1,0),Kl=new P(0,0,1),Zl={type:"added"},Fm={type:"removed"},dr={type:"childadded",child:null},vo={type:"childremoved",child:null};class wt extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new P,t=new On,i=new pt,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new We}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Xl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Os.copy(e):Os.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(jr,Os,this.up):ni.lookAt(Os,jr,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(ni),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),dr.child=e,this.dispatchEvent(dr),dr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}wt.DEFAULT_UP=new P(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lm={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const p=t.getJointPose(b,i),m=this._getHandJoint(l,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function xo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=ho(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xo(a,s,e+1/3),this.g=xo(a,s,e),this.b=xo(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Jl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return tt.workingToColorSpace(Qt.copy(this),e),Math.round(et(Qt.r*255,0,255))*65536+Math.round(et(Qt.g*255,0,255))*256+Math.round(et(Qt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Qt.copy(this),t);const i=Qt.r,r=Qt.g,s=Qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Gt){tt.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,r=Qt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ks);const i=Xr(mi.h,ks.h,t),r=Xr(mi.s,ks.s,t),s=Xr(mi.l,ks.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new be;be.NAMES=Jl;class gi extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new P,ii=new P,yo=new P,ri=new P,hr=new P,fr=new P,Yl=new P,So=new P,Mo=new P,wo=new P,To=new nt,Eo=new nt,Ao=new nt;class fn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Rn.subVectors(r,t),ii.subVectors(i,t),yo.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(ii),c=Rn.dot(yo),l=ii.dot(ii),u=ii.dot(yo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,i),Ao.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(To,s.x),a.addScaledVector(Eo,s.y),a.addScaledVector(Ao,s.z),a}static isFrontFacing(e,t,i,r){return Rn.subVectors(i,t),ii.subVectors(e,t),Rn.cross(ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Rn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return fn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;hr.subVectors(r,i),fr.subVectors(s,i),So.subVectors(e,i);const c=hr.dot(So),l=fr.dot(So);if(c<=0&&l<=0)return t.copy(i);Mo.subVectors(e,r);const u=hr.dot(Mo),d=fr.dot(Mo);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(hr,a);wo.subVectors(e,s);const f=hr.dot(wo),g=fr.dot(wo);if(g>=0&&f<=g)return t.copy(s);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(fr,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Yl.subVectors(s,r),o=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Yl,o);const m=1/(p+b+h);return a=b*m,o=h*m,t.copy(i).addScaledVector(hr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Bs.subVectors(this.max,Kr),pr.subVectors(e.a,Kr),mr.subVectors(e.b,Kr),gr.subVectors(e.c,Kr),bi.subVectors(mr,pr),vi.subVectors(gr,mr),Bi.subVectors(pr,gr);let t=[0,-bi.z,bi.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];return!Ro(t,pr,mr,gr,Bs)||(t=[1,0,0,0,1,0,0,0,1],!Ro(t,pr,mr,gr,Bs))?!1:(Gs.crossVectors(bi,vi),t=[Gs.x,Gs.y,Gs.z],Ro(t,pr,mr,gr,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const si=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,zs=new kn,pr=new P,mr=new P,gr=new P,bi=new P,vi=new P,Bi=new P,Kr=new P,Bs=new P,Gs=new P,Gi=new P;function Ro(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Gi.fromArray(n,s);const o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const kt=new P,Vs=new we;let Im=0;class zt extends zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ql extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class eu extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Nm=new kn,Zr=new P,Co=new P;class zn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Nm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);const t=Zr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Co)),this.expandByPoint(Zr.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Um=0;const vn=new Ge,Po=new wt,br=new P,pn=new kn,Jr=new kn,Xt=new P;class Rt extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?eu:Ql)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(pn.min,Jr.min),pn.expandByPoint(Xt),Xt.addVectors(pn.max,Jr.max),pn.expandByPoint(Xt)):(pn.expandByPoint(Jr.min),pn.expandByPoint(Jr.max))}pn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Xt.fromBufferAttribute(o,l),c&&(br.fromBufferAttribute(e,l),Xt.add(br)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let v=0;v<i.count;v++)o[v]=new P,c[v]=new P;const l=new P,u=new P,d=new P,h=new we,f=new we,g=new we,b=new P,p=new P;function m(v,w,R){l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),h.fromBufferAttribute(s,v),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,R),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(F),o[v].add(b),o[w].add(b),o[R].add(b),c[v].add(p),c[w].add(p),c[R].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,w=_.length;v<w;++v){const R=_[v],F=R.start,C=R.count;for(let I=F,U=F+C;I<U;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const T=new P,x=new P,S=new P,M=new P;function E(v){S.fromBufferAttribute(r,v),M.copy(S);const w=o[v];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(M,w);const F=x.dot(c[v])<0?-1:1;a.setXYZW(v,T.x,T.y,T.z,F)}for(let v=0,w=_.length;v<w;++v){const R=_[v],F=R.start,C=R.count;for(let I=F,U=F+C;I<U;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new P,s=new P,a=new P,o=new P,c=new P,l=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),b=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new zt(h,u,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Do{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new P;class vr{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ns("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ns("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Om=0;class Pn extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fo extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _r;const Yr=new P,xr=new P,yr=new P,Sr=new we,Qr=new we,tu=new Ge,Hs=new P,es=new P,Ws=new P,nu=new we,Lo=new we,iu=new we;class Io extends wt{constructor(e=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Do(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new vr(i,3,0,!1)),_r.setAttribute("uv",new vr(i,2,3,!1))}this.geometry=_r,this.material=e,this.center=new we(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-yr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;qs(Hs.set(-.5,-.5,0),yr,a,xr,r,s),qs(es.set(.5,-.5,0),yr,a,xr,r,s),qs(Ws.set(.5,.5,0),yr,a,xr,r,s),nu.set(0,0),Lo.set(1,0),iu.set(1,1);let o=e.ray.intersectTriangle(Hs,es,Ws,!1,Yr);if(o===null&&(qs(es.set(-.5,.5,0),yr,a,xr,r,s),Lo.set(0,1),o=e.ray.intersectTriangle(Hs,Ws,es,!1,Yr),o===null))return;const c=e.ray.origin.distanceTo(Yr);c<e.near||c>e.far||t.push({distance:c,point:Yr.clone(),uv:fn.getInterpolation(Yr,Hs,es,Ws,nu,Lo,iu,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qs(n,e,t,i,r,s){Sr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Qr.x=s*Sr.x-r*Sr.y,Qr.y=r*Sr.x+s*Sr.y):Qr.copy(Sr),n.copy(e),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(tu)}const ai=new P,No=new P,$s=new P,_i=new P,Uo=new P,Xs=new P,Oo=new P;class js{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){No.copy(e).add(t).multiplyScalar(.5),$s.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(No);const s=e.distanceTo(t)*.5,a=-this.direction.dot($s),o=_i.dot(this.direction),c=-_i.dot($s),l=_i.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=s*u,d>=0)if(h>=-g)if(h<=g){const b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(No).addScaledVector($s,h),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const i=ai.dot(this.direction),r=ai.dot(ai)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,r,s){Uo.subVectors(t,e),Xs.subVectors(i,e),Oo.crossVectors(Uo,Xs);let a=this.direction.dot(Oo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);const c=o*this.direction.dot(Xs.crossVectors(_i,Xs));if(c<0)return null;const l=o*this.direction.dot(Uo.cross(_i));if(l<0||c+l>a)return null;const u=-o*_i.dot(Oo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xi extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ru=new Ge,Vi=new js,Ks=new zn,su=new P,Zs=new P,Js=new P,Ys=new P,ko=new P,Qs=new P,au=new P,ea=new P;class Ye extends wt{constructor(e=new Rt,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(ko.fromBufferAttribute(d,e),a?Qs.addScaledVector(ko,u):Qs.addScaledVector(ko.sub(t),u))}t.add(Qs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(Ks.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ks,su)===null||Vi.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(ru.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(ru),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,S=T;x<S;x+=3){const M=o.getX(x),E=o.getX(x+1),v=o.getX(x+2);r=ta(this,m,e,i,l,u,d,M,E,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){const _=o.getX(p),T=o.getX(p+1),x=o.getX(p+2);r=ta(this,a,e,i,l,u,d,_,T,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,S=T;x<S;x+=3){const M=x,E=x+1,v=x+2;r=ta(this,m,e,i,l,u,d,M,E,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){const _=p,T=p+1,x=p+2;r=ta(this,a,e,i,l,u,d,_,T,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function km(n,e,t,i,r,s,a,o){let c;if(e.side===1?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===0,o),c===null)return null;ea.copy(o),ea.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:n}}function ta(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Zs),n.getVertexPosition(c,Js),n.getVertexPosition(l,Ys);const u=km(n,e,t,i,Zs,Js,Ys,au);if(u){const d=new P;fn.getBarycoord(au,Zs,Js,Ys,d),r&&(u.uv=fn.getInterpolatedAttribute(r,o,c,l,d,new we)),s&&(u.uv1=fn.getInterpolatedAttribute(s,o,c,l,d,new we)),a&&(u.normal=fn.getInterpolatedAttribute(a,o,c,l,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new P,materialIndex:0};fn.getNormal(Zs,Js,Ys,h.normal),u.face=h,u.barycoord=d}return u}const ts=new nt,ou=new nt,cu=new nt,zm=new nt,lu=new Ge,na=new P,zo=new zn,uu=new Ge,Bo=new js;class Bm extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(r),e.ray.intersectsSphere(zo)!==!1&&(uu.copy(r).invert(),Bo.copy(e.ray).applyMatrix4(uu),!(this.boundingBox!==null&&Bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===em?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;ou.fromBufferAttribute(r.attributes.skinIndex,e),cu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ts.copy(t),t.set(0,0,0,0)):(ts.set(...t,1),t.set(0,0,0)),ts.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=cu.getComponent(s);if(a!==0){const o=ou.getComponent(s);lu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(zm.copy(ts).applyMatrix4(lu),a)}}return t.isVector4&&(t.w=ts.w),t.applyMatrix4(this.bindMatrixInverse)}}class du extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hi extends Vt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=1003,u=1003,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hu=new Ge,Gm=new Ge;class Go{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:Gm;hu.multiplyMatrices(o,t[s]),hu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Go(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Hi(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(Pe("Skeleton: No bone found with UUID:",s),a=new du),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class ia extends zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mr=new Ge,fu=new Ge,ra=[],pu=new kn,Vm=new Ge,ns=new Ye,is=new zn;class Vo extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Vm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),pu.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(pu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),is.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(i),e.ray.intersectsSphere(is)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),fu.multiplyMatrices(i,Mr),ns.matrixWorld=fu,ns.raycast(e,ra);for(let a=0,o=ra.length;a<o;a++){const c=ra[a];c.instanceId=s,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ho=new P,Hm=new P,Wm=new We;class Wi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ho.subVectors(i,t).cross(Hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Ho),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new zn,qm=new we(.5,.5),sa=new P;class Wo{constructor(e=new Wi,t=new Wi,i=new Wi,r=new Wi,s=new Wi,a=new Wi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],b=s[9],p=s[10],m=s[11],_=s[12],T=s[13],x=s[14],S=s[15];if(r[0].setComponents(l-a,f-u,m-g,S-_).normalize(),r[1].setComponents(l+a,f+u,m+g,S+_).normalize(),r[2].setComponents(l+o,f+d,m+b,S+T).normalize(),r[3].setComponents(l-o,f-d,m-b,S-T).normalize(),i)r[4].setComponents(c,h,p,x).normalize(),r[5].setComponents(l-c,f-h,m-p,S-x).normalize();else if(r[4].setComponents(l-c,f-h,m-p,S-x).normalize(),t===2e3)r[5].setComponents(l+c,f+h,m+p,S+x).normalize();else if(t===2001)r[5].setComponents(c,h,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=qm.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qo extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new P,oa=new P,mu=new Ge,rs=new js,ca=new zn,$o=new P,gu=new P;class Xo extends wt{constructor(e=new Rt,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)aa.fromBufferAttribute(t,r-1),oa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new ct(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),ca.radius+=s,e.ray.intersectsSphere(ca)===!1)return;mu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(mu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=l){const m=u.getX(b),_=u.getX(b+1),T=la(this,e,rs,c,m,_,b);T&&t.push(T)}if(this.isLineLoop){const b=u.getX(g-1),p=u.getX(f),m=la(this,e,rs,c,b,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=l){const m=la(this,e,rs,c,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){const b=la(this,e,rs,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function la(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,r),oa.fromBufferAttribute(o,s),t.distanceSqToSegment(aa,oa,$o,gu)>i)return;$o.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo($o);if(!(l<e.near||l>e.far))return{distance:l,point:gu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const bu=new P,vu=new P;class $m extends Xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)bu.fromBufferAttribute(t,r),vu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+bu.distanceTo(vu);e.setAttribute("lineDistance",new ct(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _u extends Xo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xu extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yu=new Ge,jo=new js,ua=new zn,da=new P;class ss extends wt{constructor(e=new Rt,t=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),ua.radius+=s,e.ray.intersectsSphere(ua)===!1)return;yu.copy(r).invert(),jo.copy(e.ray).applyMatrix4(yu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,b=f;g<b;g++){const p=l.getX(g);da.fromBufferAttribute(d,p),Su(da,p,c,r,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,b=f;g<b;g++)da.fromBufferAttribute(d,g),Su(da,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Su(n,e,t,i,r,s,a){const o=jo.distanceSqToPoint(n);if(o<t){const c=new P;jo.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mu extends Vt{constructor(e=[],t=301,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yi extends Vt{constructor(e,t,i=1014,r,s,a,o=1003,c=1003,l,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xm extends yi{constructor(e,t=1014,i=301,r,s,a=1003,o=1003,c,l=1026){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class wu extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class as extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function g(b,p,m,_,T,x,S,M,E,v,w){const R=x/E,F=S/v,C=x/2,I=S/2,U=M/2,L=E+1,O=v+1;let B=0,V=0;const $=new P;for(let X=0;X<O;X++){const ne=X*F-I;for(let se=0;se<L;se++){const Ce=se*R-C;$[b]=Ce*_,$[p]=ne*T,$[m]=U,l.push($.x,$.y,$.z),$[b]=0,$[p]=0,$[m]=M>0?1:-1,u.push($.x,$.y,$.z),d.push(se/E),d.push(1-X/v),B+=1}}for(let X=0;X<v;X++)for(let ne=0;ne<E;ne++){const se=h+ne+L*X,Ce=h+ne+L*(X+1),He=h+(ne+1)+L*(X+1),Oe=h+(ne+1)+L*X;c.push(se,Ce,Oe),c.push(Ce,He,Oe),V+=6}o.addGroup(f,V,w),f+=V,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bn extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],b=[],p=[];for(let m=0;m<u;m++){const _=m*h-a;for(let T=0;T<l;T++){const x=T*d-s;g.push(x,-_,0),b.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){const T=_+l*m,x=_+l*(m+1),S=_+1+l*(m+1),M=_+1+l*m;f.push(T,x,M),f.push(x,S,M)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ko extends Rt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/r,f=new P,g=new we;for(let b=0;b<=r;b++){for(let p=0;p<=i;p++){const m=s+p/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let b=0;b<r;b++){const p=b*(i+1);for(let m=0;m<i;m++){const _=m+p,T=_,x=_+i+1,S=_+i+2,M=_+1;o.push(T,x,M),o.push(x,S,M)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class os extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new P,h=new P,f=[],g=[],b=[],p=[];for(let m=0;m<=i;m++){const _=[],T=m/i,x=a+T*o,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S);let E=0;m===0&&a===0?E=.5/t:m===i&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){const w=v/t,R=r+w*s;d.x=-M*Math.cos(R),d.y=S,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),p.push(w+E,1-T),_.push(l++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){const T=u[m][_+1],x=u[m][_],S=u[m+1][_],M=u[m+1][_+1];(m!==0||a>0)&&f.push(T,x,M),(m!==i-1||c<Math.PI)&&f.push(x,S,M)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function wr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Tu(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Tu(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=wr(n[t]);for(const r in i)e[r]=i[r]}return e}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Km={clone:wr,merge:rn};var Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class st extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(r.value);break;case"v2":this.uniforms[i].value=new we().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ym extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cs extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qm extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eg extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ha(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tg(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Au(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=n[o+c]}return r}function ng(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class Tr{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ig extends Tr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-i;break;case 2402:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,c=2*i-t;break;case 2402:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),b=g*g,p=b*g,m=-h*p+2*h*b-h*g,_=(1+h)*p+(-1.5-2*h)*b+(-.5+h)*g+1,T=(-1-f)*p+(1.5+f)*b+.5*g,x=f*p-f*b;for(let S=0;S!==o;++S)s[S]=m*a[u+S]+_*a[l+S]+T*a[c+S]+x*a[d+S];return s}}class rg extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}}class sg extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class ag extends Tr{interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){const g=(i-t)/(r-t),b=1-g;for(let p=0;p!==o;++p)s[p]=a[l+p]*b+a[c+p]*g;return s}const h=o*2,f=e-1;for(let g=0;g!==o;++g){const b=a[l+g],p=a[c+g],m=f*h+g*2,_=d[m],T=d[m+1],x=e*h+g*2,S=u[x],M=u[x+1];let E=(i-t)/(r-t),v,w,R,F,C;for(let I=0;I<8;I++){v=E*E,w=v*E,R=1-E,F=R*R,C=F*R;const L=C*t+3*F*E*_+3*R*v*S+w*r-i;if(Math.abs(L)<1e-10)break;const O=3*F*(_-t)+6*R*E*(S-_)+3*v*(r-S);if(Math.abs(O)<1e-10)break;E=E-L/O,E=Math.max(0,Math.min(1,E))}s[g]=C*b+3*F*E*T+3*R*v*M+w*p}return s}}class Dn{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ig(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new ag(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&nm(r))for(let o=0,c=r.length;o!==c;++o){const l=r[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,s=e.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{const d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){const b=t[d+g];if(b!==t[h+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Dn.prototype.ValueTypeName="",Dn.prototype.TimeBufferType=Float32Array,Dn.prototype.ValueBufferType=Float32Array,Dn.prototype.DefaultInterpolation=2301;class Er extends Dn{constructor(e,t,i){super(e,t,i)}}Er.prototype.ValueTypeName="bool",Er.prototype.ValueBufferType=Array,Er.prototype.DefaultInterpolation=2300,Er.prototype.InterpolantFactoryMethodLinear=void 0,Er.prototype.InterpolantFactoryMethodSmooth=void 0;class Ru extends Dn{constructor(e,t,i,r){super(e,t,i,r)}}Ru.prototype.ValueTypeName="color";class ls extends Dn{constructor(e,t,i,r){super(e,t,i,r)}}ls.prototype.ValueTypeName="number";class og extends Tr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t);let l=e*o;for(let u=l+o;l!==u;l+=4)pt.slerpFlat(s,0,a,l-o,a,l,c);return s}}class us extends Dn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new og(this.times,this.values,this.getValueSize(),e)}}us.prototype.ValueTypeName="quaternion",us.prototype.InterpolantFactoryMethodSmooth=void 0;class Ar extends Dn{constructor(e,t,i){super(e,t,i)}}Ar.prototype.ValueTypeName="string",Ar.prototype.ValueBufferType=Array,Ar.prototype.DefaultInterpolation=2300,Ar.prototype.InterpolantFactoryMethodLinear=void 0,Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class fa extends Dn{constructor(e,t,i,r){super(e,t,i,r)}}fa.prototype.ValueTypeName="vector";class cg{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(ug(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Dn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const u=tg(c);c=Au(c,1,u),l=Au(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new ls(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(l)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function lg(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return fa;case"color":return Ru;case"quaternion":return us;case"bool":case"boolean":return Er;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function ug(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=lg(n.type);if(n.times===void 0){const t=[],i=[];ng(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const oi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Cu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Cu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Cu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class dg{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const hg=new dg;class Rr{constructor(e){this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class fg extends Error{constructor(e,t){super(e),this.response=t}}class Pu extends Rr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=oi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:i,onError:r});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ci[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let b=0;const p=new ReadableStream({start(m){_();function _(){d.read().then(({done:T,value:x})=>{if(T)m.close();else{b+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let M=0,E=u.length;M<E;M++){const v=u[M];v.onProgress&&v.onProgress(S)}m.enqueue(x),_()}},T=>{m.error(T)})}}});return new Response(p)}else throw new fg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{oi.add(`file:${e}`,l);const u=ci[e];delete ci[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=ci[e];if(u===void 0)throw this.manager.itemError(e),l;delete ci[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cr=new WeakMap;class pg extends Rr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Cr.get(a);d===void 0&&(d=[],Cr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=qr("img");function c(){u(),t&&t(this);const d=Cr.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),oi.remove(`image:${e}`);const h=Cr.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class mg extends Rr{constructor(e){super(e)}load(e,t,i,r){const s=new Vt,a=new pg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Zo extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Jo=new Ge,Du=new P,Fu=new P;class Yo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),Jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pa=new P,ma=new pt,Vn=new P;class $i extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pa,ma,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Si=new P,Lu=new we,Iu=new we;class sn extends $i{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Iu),t.subVectors(Iu,Lu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gg extends Yo{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ar*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class bg extends Zo{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new gg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class vg extends Yo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class _g extends Zo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ga extends $i{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xg extends Yo{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nu extends Zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new xg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ds{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class yg extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Qo=new WeakMap;class Sg extends Rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{Qo.has(a)===!0?(r&&r(Qo.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){oi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),Qo.set(c,l),oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Pr=-90,Dr=1;class Uu extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(Pr,Dr,e,t);r.layers=this.layers,this.add(r);const s=new sn(Pr,Dr,e,t);s.layers=this.layers,this.add(s);const a=new sn(Pr,Dr,e,t);a.layers=this.layers,this.add(a);const o=new sn(Pr,Dr,e,t);o.layers=this.layers,this.add(o);const c=new sn(Pr,Dr,e,t);c.layers=this.layers,this.add(c);const l=new sn(Pr,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Mg extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ec="\\[\\]\\.:\\/",wg=new RegExp("["+ec+"]","g"),tc="[^"+ec+"]",Tg="[^"+ec.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",tc),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),Pg=new RegExp("^"+Eg+Ag+Rg+Cg+"$"),Dg=["material","materials","bones","map"];class Fg{constructor(e,t,i){const r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class mt{constructor(e,t,i){this.path=t,this.parsedPath=i||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,i):new mt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(e){const t=Pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Dg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[r];if(a===void 0){const l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Fg,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Lg extends Do{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Pl=class Pl{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Pl.prototype.isMatrix2=!0;let Ou=Pl;function ku(n,e,t,i){const r=Ig(i);switch(t){case 1021:return n*e;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function zu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ng(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],b=d[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,d[h]=b)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const b=d[f];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,I0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,N0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sb=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,yb=`float getShadowMask() {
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
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ze={alphahash_fragment:Ug,alphahash_pars_fragment:Og,alphamap_fragment:kg,alphamap_pars_fragment:zg,alphatest_fragment:Bg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Hg,batching_pars_vertex:Wg,batching_vertex:qg,begin_vertex:$g,beginnormal_vertex:Xg,bsdfs:jg,iridescence_fragment:Kg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:r0,common:s0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:h0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:S0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:E0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:D0,lights_phong_pars_fragment:F0,lights_physical_fragment:L0,lights_physical_pars_fragment:I0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:O0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:q0,map_particle_pars_fragment:$0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:j0,morphinstance_vertex:K0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:Y0,morphtarget_vertex:Q0,normal_fragment_begin:eb,normal_fragment_maps:tb,normal_pars_fragment:nb,normal_pars_vertex:ib,normal_vertex:rb,normalmap_pars_fragment:sb,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:ob,clearcoat_pars_fragment:cb,iridescence_pars_fragment:lb,opaque_fragment:ub,packing:db,premultiplied_alpha_fragment:hb,project_vertex:fb,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:bb,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:_b,shadowmap_vertex:xb,shadowmask_pars_fragment:yb,skinbase_vertex:Sb,skinning_pars_vertex:Mb,skinning_vertex:wb,skinnormal_vertex:Tb,specularmap_fragment:Eb,specularmap_pars_fragment:Ab,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:Pb,transmission_pars_fragment:Db,uv_pars_fragment:Fb,uv_pars_vertex:Lb,uv_vertex:Ib,worldpos_vertex:Nb,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Hn={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Hn.physical={uniforms:rn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ba={r:0,b:0,g:0},Ub=new Ge,Bu=new We;Bu.set(-1,0,0,0,1,0,0,0,1);function Ob(n,e,t,i,r,s){const a=new be(0);let o=r===!0?0:1,c,l,u=null,d=0,h=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){const x=_.backgroundBlurriness>0;T=e.get(T,x)}return T}function g(_){let T=!1;const x=f(_);x===null?p(a,o):x&&x.isColor&&(p(x,1),T=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,T){const x=f(T);x&&(x.isCubeTexture||x.mapping===306)?(l===void 0&&(l=new Ye(new as(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:wr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bu),l.material.toneMapped=tt.getTransfer(x.colorSpace)!==ht,(u!==x||d!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new Bn(2,2),new st({name:"BackgroundMaterial",uniforms:wr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=tt.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,T){_.getRGB(ba,Eu(n)),t.buffers.color.setClear(ba.r,ba.g,ba.b,T,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:b,dispose:m}}function kb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(F,C,I,U,L){let O=!1;const B=d(F,U,I,C);s!==B&&(s=B,l(s.object)),O=f(F,U,I,L),O&&g(F,U,I,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(F,C,I,U),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,C,I,U){const L=U.wireframe===!0;let O=i[C.id];O===void 0&&(O={},i[C.id]=O);const B=F.isInstancedMesh===!0?F.id:0;let V=O[B];V===void 0&&(V={},O[B]=V);let $=V[I.id];$===void 0&&($={},V[I.id]=$);let X=$[L];return X===void 0&&(X=h(c()),$[L]=X),X}function h(F){const C=[],I=[],U=[];for(let L=0;L<t;L++)C[L]=0,I[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:F,attributes:{},index:null}}function f(F,C,I,U){const L=s.attributes,O=C.attributes;let B=0;const V=I.getAttributes();for(const $ in V)if(V[$].location>=0){const ne=L[$];let se=O[$];if(se===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(se=F.instanceColor)),ne===void 0||ne.attribute!==se||se&&ne.data!==se.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function g(F,C,I,U){const L={},O=C.attributes;let B=0;const V=I.getAttributes();for(const $ in V)if(V[$].location>=0){let ne=O[$];ne===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));const se={};se.attribute=ne,ne&&ne.data&&(se.data=ne.data),L[$]=se,B++}s.attributes=L,s.attributesNum=B,s.index=U}function b(){const F=s.newAttributes;for(let C=0,I=F.length;C<I;C++)F[C]=0}function p(F){m(F,0)}function m(F,C){const I=s.newAttributes,U=s.enabledAttributes,L=s.attributeDivisors;I[F]=1,U[F]===0&&(n.enableVertexAttribArray(F),U[F]=1),L[F]!==C&&(n.vertexAttribDivisor(F,C),L[F]=C)}function _(){const F=s.newAttributes,C=s.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==F[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function T(F,C,I,U,L,O,B){B===!0?n.vertexAttribIPointer(F,C,I,L,O):n.vertexAttribPointer(F,C,I,U,L,O)}function x(F,C,I,U){b();const L=U.attributes,O=I.getAttributes(),B=C.defaultAttributeValues;for(const V in O){const $=O[V];if($.location>=0){let X=L[V];if(X===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),X!==void 0){const ne=X.normalized,se=X.itemSize,Ce=e.get(X);if(Ce===void 0)continue;const He=Ce.buffer,Oe=Ce.type,K=Ce.bytesPerElement,ie=Oe===n.INT||Oe===n.UNSIGNED_INT||X.gpuType===1013;if(X.isInterleavedBufferAttribute){const ee=X.data,xe=ee.stride,Me=X.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<$.locationSize;ye++)m($.location+ye,ee.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<$.locationSize;ye++)p($.location+ye);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ye=0;ye<$.locationSize;ye++)T($.location+ye,se/$.locationSize,Oe,ne,xe*K,(Me+se/$.locationSize*ye)*K,ie)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<$.locationSize;ee++)m($.location+ee,X.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<$.locationSize;ee++)p($.location+ee);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ee=0;ee<$.locationSize;ee++)T($.location+ee,se/$.locationSize,Oe,ne,se*K,se/$.locationSize*ee*K,ie)}}else if(B!==void 0){const ne=B[V];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv($.location,ne);break;case 3:n.vertexAttrib3fv($.location,ne);break;case 4:n.vertexAttrib4fv($.location,ne);break;default:n.vertexAttrib1fv($.location,ne)}}}}_()}function S(){w();for(const F in i){const C=i[F];for(const I in C){const U=C[I];for(const L in U){const O=U[L];for(const B in O)u(O[B].object),delete O[B];delete U[L]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;const C=i[F.id];for(const I in C){const U=C[I];for(const L in U){const O=U[L];for(const B in O)u(O[B].object),delete O[B];delete U[L]}}delete i[F.id]}function E(F){for(const C in i){const I=i[C];for(const U in I){const L=I[U];if(L[F.id]===void 0)continue;const O=L[F.id];for(const B in O)u(O[B].object),delete O[B];delete L[F.id]}}}function v(F){for(const C in i){const I=i[C],U=F.isInstancedMesh===!0?F.id:0,L=I[U];if(L!==void 0){for(const O in L){const B=L[O];for(const V in B)u(B[V].object),delete B[V];delete L[O]}delete I[U],Object.keys(I).length===0&&delete i[C]}}}function w(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:p,disableUnusedAttributes:_}}function zb(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Bb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==1023&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const v=E===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==1009&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!v)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Pe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:x,maxSamples:S,samples:M}}function Gb(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Wi,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,b=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{const _=s?0:i,T=_*4;let x=m.clippingState||null;c.value=x,x=u(g,h,T,f);for(let S=0;S!==T;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const b=d!==null?d.length:0;let p=null;if(b!==0){if(p=c.value,g!==!0||p===null){const m=f+b*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,x=f;T!==b;++T,x+=4)a.copy(d[T]).applyMatrix4(_,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}const Mi=4,Gu=[.125,.215,.35,.446,.526,.582],Xi=20,Vb=256,hs=new ga,Vu=new be;let nc=null,ic=0,rc=0,sc=!1;const Hb=new P;class Hu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Hb}=s;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,rc),this._renderer.xr.enabled=sc,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:dn,depthBuffer:!1},r=Wu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Wb(s)),this._blurMaterial=$b(s,e,t),this._ggxMaterial=qb(s,e,t)}return r}_compileMaterial(e){const t=new Ye(new Rt,e);this._renderer.compile(t,hs)}_sceneToCubeUV(e,t,i,r,s){const c=new sn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Vu),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ye(new as,new xi({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,p=b.material;let m=!1;const _=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,m=!0):(p.color.copy(Vu),m=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[T],s.y,s.z)):x===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[T]));const S=this._cubeSize;Fr(r,x*S,T>2?S:0,S,S),d.setRenderTarget(r),m&&d.render(b,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Fr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,hs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:g}=this,b=this._sizeLods[i],p=3*b*(i>g-Mi?i-g+Mi:0),m=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Fr(s,p,m,3*b,2*b),r.setRenderTarget(s),r.render(o,hs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,Fr(e,p,m,3*b,2*b),r.setRenderTarget(e),r.render(o,hs)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),b=s/g,p=isFinite(s)?1+Math.floor(u*b):Xi;p>Xi&&Pe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const m=[];let _=0;for(let E=0;E<Xi;++E){const v=E/b,w=Math.exp(-v*v/2);m.push(w),E===0?_+=w:E<p&&(_+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-i;const x=this._sizeLods[r],S=3*x*(r>T-Mi?r-T+Mi:0),M=4*(this._cubeSize-x);Fr(t,S,M,3*x,2*x),c.setRenderTarget(t),c.render(d,hs)}}function Wb(n){const e=[],t=[],i=[];let r=n;const s=n-Mi+1+Gu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Mi?c=Gu[a-n+Mi-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,b=3,p=2,m=1,_=new Float32Array(b*g*f),T=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let M=0;M<f;M++){const E=M%3*2/3-1,v=M>2?0:-1,w=[E,v,0,E+2/3,v,0,E+2/3,v+1,0,E,v,0,E+2/3,v+1,0,E,v+1,0];_.set(w,b*g*M),T.set(h,p*g*M);const R=[M,M,M,M,M,M];x.set(R,m*g*M)}const S=new Rt;S.setAttribute("position",new zt(_,b)),S.setAttribute("uv",new zt(T,p)),S.setAttribute("faceIndex",new zt(x,m)),i.push(new Ye(S,null)),r>Mi&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Wu(n,e,t){const i=new Kt(n,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function qb(n,e,t){return new st({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:va(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $b(n,e,t){const i=new Float32Array(Xi),r=new P(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:va(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function qu(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $u(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function va(){return`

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
	`}class ac extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Mu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new as(5,5,5),s=new st({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Ye(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function Xb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===303||f===304)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const b=new ac(g.height);return b.fromEquirectangularTexture(n,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,g=f===303||f===304,b=f===301||f===302;if(g||b){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Hu(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const _=h.image;return g&&_&&_.height>0||b&&_&&c(_)?(i===null&&(i=new Hu(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===303?h.mapping=301:f===304&&(h.mapping=302),h}function c(h){let f=0;const g=6;for(let b=0;b<g;b++)h[b]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function jb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&sr("WebGLRenderer: "+i+" extension not supported."),r}}}function Kb(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,g=d.attributes.position;let b=0;if(g===void 0)return;if(f!==null){const _=f.array;b=f.version;for(let T=0,x=_.length;T<x;T+=3){const S=_[T+0],M=_[T+1],E=_[T+2];h.push(S,M,M,E,E,S)}}else{const _=g.array;b=g.version;for(let T=0,x=_.length/3-1;T<x;T+=3){const S=T+0,M=T+1,E=T+2;h.push(S,M,M,E,E,S)}}const p=new(g.count>=65535?eu:Ql)(h,1);p.version=b;const m=s.get(d);m&&e.remove(m),s.set(d,p)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Zb(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let b=0;for(let p=0;p<f;p++)b+=h[p];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Jb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yb(n,e,t){const i=new WeakMap,r=new nt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let w=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),b===!0&&(T=3);let x=o.attributes.position.count*T,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const M=new Float32Array(x*S*4*d),E=new Gl(M,x,S,d);E.type=1015,E.needsUpdate=!0;const v=T*4;for(let R=0;R<d;R++){const F=p[R],C=m[R],I=_[R],U=x*S*4*R;for(let L=0;L<F.count;L++){const O=L*v;f===!0&&(r.fromBufferAttribute(F,L),M[U+O+0]=r.x,M[U+O+1]=r.y,M[U+O+2]=r.z,M[U+O+3]=0),g===!0&&(r.fromBufferAttribute(C,L),M[U+O+4]=r.x,M[U+O+5]=r.y,M[U+O+6]=r.z,M[U+O+7]=0),b===!0&&(r.fromBufferAttribute(I,L),M[U+O+8]=r.x,M[U+O+9]=r.y,M[U+O+10]=r.z,M[U+O+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new we(x,S)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Qb(n,e,t,i,r){let s=new WeakMap;function a(l){const u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ev={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function tv(n,e,t,i,r,s){const a=new Kt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,depthTexture:r?new yi(e,t):void 0}),o=new Kt(e,t,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new Rt;c.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ct([0,2,0,0,2,0],2));const l=new Ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(c,l),d=new ga(-1,1,1,-1,0,1);let h=null,f=null,g=!1,b,p=null,m=[],_=!1;this.setSize=function(T,x){a.setSize(T,x),o.setSize(T,x);for(let S=0;S<m.length;S++){const M=m[S];M.setSize&&M.setSize(T,x)}},this.setEffects=function(T){m=T,_=m.length>0&&m[0].isRenderPass===!0;const x=a.width,S=a.height;for(let M=0;M<m.length;M++){const E=m[M];E.setSize&&E.setSize(x,S)}},this.begin=function(T,x){if(g||T.toneMapping===0&&m.length===0)return!1;if(p=x,x!==null){const S=x.width,M=x.height;(a.width!==S||a.height!==M)&&this.setSize(S,M)}return _===!1&&T.setRenderTarget(a),b=T.toneMapping,T.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(T,x){T.toneMapping=b,g=!0;let S=a,M=o;for(let E=0;E<m.length;E++){const v=m[E];if(v.enabled!==!1&&(v.render(T,M,S,x),v.needsSwap!==!1)){const w=S;S=M,M=w}}if(h!==T.outputColorSpace||f!==T.toneMapping){h=T.outputColorSpace,f=T.toneMapping,l.defines={},tt.getTransfer(h)===ht&&(l.defines.SRGB_TRANSFER="");const E=ev[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,T.setRenderTarget(p),T.render(u,d),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}const Xu=new Vt,oc=new yi(1,1),ju=new Gl,Ku=new Vl,Zu=new Mu,Ju=[],Yu=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Lr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ju[r];if(s===void 0&&(s=new Float32Array(r),Ju[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _a(n,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function av(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Wt(t,i)}}function ov(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Wt(t,i)}}function cv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),Wt(t,i)}}function lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function bv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(oc.compareFunction=t.isReversedDepthBuffer()?518:515,s=oc):s=Xu,t.setTexture2D(e||s,r)}function vv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ku,r)}function _v(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Zu,r)}function xv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ju,r)}function yv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return rv;case 35666:return sv;case 35674:return av;case 35675:return ov;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return hv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return xv}}function Sv(n,e){n.uniform1fv(this.addr,e)}function Mv(n,e){const t=Lr(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){const t=Lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Tv(n,e){const t=Lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){const t=Lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Av(n,e){const t=Lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rv(n,e){const t=Lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cv(n,e){n.uniform1iv(this.addr,e)}function Pv(n,e){n.uniform2iv(this.addr,e)}function Dv(n,e){n.uniform3iv(this.addr,e)}function Fv(n,e){n.uniform4iv(this.addr,e)}function Lv(n,e){n.uniform1uiv(this.addr,e)}function Iv(n,e){n.uniform2uiv(this.addr,e)}function Nv(n,e){n.uniform3uiv(this.addr,e)}function Uv(n,e){n.uniform4uiv(this.addr,e)}function Ov(n,e,t){const i=this.cache,r=e.length,s=_a(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=oc:a=Xu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function kv(n,e,t){const i=this.cache,r=e.length,s=_a(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ku,s[a])}function zv(n,e,t){const i=this.cache,r=e.length,s=_a(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Zu,s[a])}function Bv(n,e,t){const i=this.cache,r=e.length,s=_a(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ju,s[a])}function Gv(n){switch(n){case 5126:return Sv;case 35664:return Mv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Dv;case 35669:case 35673:return Fv;case 5125:return Lv;case 36294:return Iv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Bv}}class Vv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yv(t.type)}}class Hv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}}class Wv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function nd(n,e){n.seq.push(e),n.map[e.id]=e}function qv(n,e,t){const i=n.name,r=i.length;for(cc.lastIndex=0;;){const s=cc.exec(i),a=cc.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){nd(t,l===void 0?new Vv(o,n,e):new Hv(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wv(o),nd(t,d)),t=d}}}class xa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);qv(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function id(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $v=37297;let Xv=0;function jv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const rd=new We;function Kv(n){tt._getMatrix(rd,tt.workingColorSpace,n);const e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Is:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+jv(n.getShaderSource(e),o)}else return s}function Zv(n,e){const t=Kv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Jv={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Yv(n,e){const t=Jv[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ya=new P;function Qv(){tt.getLuminanceCoefficients(ya);const n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function t_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fs(n){return n!==""}function ad(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(i_,s_)}const r_=new Map;function s_(n,e){let t=Ze[e];if(t===void 0){const i=r_.get(e);if(i!==void 0)t=Ze[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lc(t)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(n){return n.replace(a_,o_)}function o_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const c_={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function l_(n){return c_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u_={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function d_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":u_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const h_={302:"ENVMAP_MODE_REFRACTION"};function f_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const p_={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function m_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":p_[n.combine]||"ENVMAP_BLENDING_NONE"}function g_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function b_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=l_(t),l=d_(t),u=f_(t),d=m_(t),h=g_(t),f=e_(t),g=t_(s),b=r.createProgram();let p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ze.tonemapping_pars_fragment:"",t.toneMapping!==0?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=lc(a),a=ad(a,t),a=od(a,t),o=lc(o),o=ad(o,t),o=od(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=_+p+a,x=_+m+o,S=id(r,r.VERTEX_SHADER,T),M=id(r,r.FRAGMENT_SHADER,x);r.attachShader(b,S),r.attachShader(b,M),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function E(F){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(b)||"",I=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(M)||"",L=C.trim(),O=I.trim(),B=U.trim();let V=!0,$=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,S,M);else{const X=sd(r,S,"vertex"),ne=sd(r,M,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+L+`
`+X+`
`+ne)}else L!==""?Pe("WebGLProgram: Program Info Log:",L):(O===""||B==="")&&($=!1);$&&(F.diagnostics={runnable:V,programLog:L,vertexShader:{log:O,prefix:p},fragmentShader:{log:B,prefix:m}})}r.deleteShader(S),r.deleteShader(M),v=new xa(r,b),w=n_(r,b)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(b,$v)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=M,this}let v_=0;class __{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new x_(e),t.set(e,i)),i}}class x_{constructor(e){this.id=v_++,this.code=e,this.usedTimes=0}}function y_(n){return n===1030||n===37490||n===36285}function S_(n,e,t,i,r,s){const a=new ql,o=new __,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer;let h=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function b(v,w,R,F,C,I){const U=F.fog,L=C.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||O,B),$=V&&V.mapping===306?V.image.height:null,X=f[v.type];v.precision!==null&&(h=i.getMaxPrecision(v.precision),h!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const ne=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=ne!==void 0?ne.length:0;let Ce=0;L.morphAttributes.position!==void 0&&(Ce=1),L.morphAttributes.normal!==void 0&&(Ce=2),L.morphAttributes.color!==void 0&&(Ce=3);let He,Oe,K,ie;if(X){const Te=Hn[X];He=Te.vertexShader,Oe=Te.fragmentShader}else{He=v.vertexShader,Oe=v.fragmentShader;const Te=o.getVertexShaderStage(v),Lt=o.getFragmentShaderStage(v);o.update(v,Te,Lt),K=Te.id,ie=Lt.id}const ee=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Me=C.isInstancedMesh===!0,ye=C.isBatchedMesh===!0,at=!!v.map,Ne=!!v.matcap,Ve=!!V,$e=!!v.aoMap,Ke=!!v.lightMap,it=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Et=!!v.displacementMap,Bt=!!v.emissiveMap,vt=!!v.metalnessMap,At=!!v.roughnessMap,k=v.anisotropy>0,Jt=v.clearcoat>0,ut=v.dispersion>0,D=v.iridescence>0,y=v.sheen>0,G=v.transmission>0,H=k&&!!v.anisotropyMap,Z=Jt&&!!v.clearcoatMap,ae=Jt&&!!v.clearcoatNormalMap,ce=Jt&&!!v.clearcoatRoughnessMap,J=D&&!!v.iridescenceMap,Q=D&&!!v.iridescenceThicknessMap,le=y&&!!v.sheenColorMap,Ee=y&&!!v.sheenRoughnessMap,de=!!v.specularMap,oe=!!v.specularColorMap,Ae=!!v.specularIntensityMap,ke=G&&!!v.transmissionMap,ze=G&&!!v.thicknessMap,N=!!v.gradientMap,ue=!!v.alphaMap,te=v.alphaTest>0,he=!!v.alphaHash,ge=!!v.extensions;let re=0;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(re=n.toneMapping);const Fe={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:He,fragmentShader:Oe,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:ye,batchingColor:ye&&C._colorsTexture!==null,instancing:Me,instancingColor:Me&&C.instanceColor!==null,instancingMorph:Me&&C.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:Ne,envMap:Ve,envMapMode:Ve&&V.mapping,envMapCubeUVHeight:$,aoMap:$e,lightMap:Ke,bumpMap:it,normalMap:yt,displacementMap:Et,emissiveMap:Bt,normalMapObjectSpace:yt&&v.normalMapType===1,normalMapTangentSpace:yt&&v.normalMapType===0,packedNormalMap:yt&&v.normalMapType===0&&y_(v.normalMap.format),metalnessMap:vt,roughnessMap:At,anisotropy:k,anisotropyMap:H,clearcoat:Jt,clearcoatMap:Z,clearcoatNormalMap:ae,clearcoatRoughnessMap:ce,dispersion:ut,iridescence:D,iridescenceMap:J,iridescenceThicknessMap:Q,sheen:y,sheenColorMap:le,sheenRoughnessMap:Ee,specularMap:de,specularColorMap:oe,specularIntensityMap:Ae,transmission:G,transmissionMap:ke,thicknessMap:ze,gradientMap:N,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:te,alphaHash:he,combine:v.combine,mapUv:at&&g(v.map.channel),aoMapUv:$e&&g(v.aoMap.channel),lightMapUv:Ke&&g(v.lightMap.channel),bumpMapUv:it&&g(v.bumpMap.channel),normalMapUv:yt&&g(v.normalMap.channel),displacementMapUv:Et&&g(v.displacementMap.channel),emissiveMapUv:Bt&&g(v.emissiveMap.channel),metalnessMapUv:vt&&g(v.metalnessMap.channel),roughnessMapUv:At&&g(v.roughnessMap.channel),anisotropyMapUv:H&&g(v.anisotropyMap.channel),clearcoatMapUv:Z&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(v.sheenRoughnessMap.channel),specularMapUv:de&&g(v.specularMap.channel),specularColorMapUv:oe&&g(v.specularColorMap.channel),specularIntensityMapUv:Ae&&g(v.specularIntensityMap.channel),transmissionMapUv:ke&&g(v.transmissionMap.channel),thicknessMapUv:ze&&g(v.thicknessMap.channel),alphaMapUv:ue&&g(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(yt||k),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(at||ue),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:Bt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(w,v),_(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function T(v){const w=f[v.type];let R;if(w){const F=Hn[w];R=Km.clone(F.uniforms)}else R=v.uniforms;return R}function x(v,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new b_(n,w,v,r),l.push(R),u.set(w,R)),R}function S(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function E(){o.dispose()}return{getParameters:b,getProgramCacheKey:p,getUniforms:T,acquireProgram:x,releaseProgram:S,releaseShaderCache:M,programs:l,dispose:E}}function M_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function w_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ud(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,b,p,m){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:p,group:m},n[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=a(h),_.groupOrder=b,_.renderOrder=h.renderOrder,_.z=p,_.group=m),e++,_}function c(h,f,g,b,p,m){const _=o(h,f,g,b,p,m);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function l(h,f,g,b,p,m){const _=o(h,f,g,b,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,f,g){t.length>1&&t.sort(h||w_),i.length>1&&i.sort(f||ud),r.length>1&&r.sort(f||ud),g&&(t.reverse(),i.reverse(),r.reverse())}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function T_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new dd,n.set(i,[a])):r>=s.length?(a=new dd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function E_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function A_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let R_=0;function C_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P_(n){const e=new E_,t=A_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const r=new P,s=new Ge,a=new Ge;function o(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,b=0,p=0,m=0,_=0,T=0,x=0,S=0,M=0,E=0;l.sort(C_);for(let w=0,R=l.length;w<R;w++){const F=l[w],C=F.color,I=F.intensity,U=F.distance;let L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===1030?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=C.r*I,d+=C.g*I,h+=C.b*I;else if(F.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(F.sh.coefficients[O],I);E++}else if(F.isDirectionalLight){const O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const B=F.shadow,V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=F.shadow.matrix,_++}i.directional[f]=O,f++}else if(F.isSpotLight){const O=e.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(C).multiplyScalar(I),O.distance=U,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,i.spot[b]=O;const B=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,B.updateMatrices(F),F.castShadow&&M++),i.spotLightMatrix[b]=B.matrix,F.castShadow){const V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.spotShadow[b]=V,i.spotShadowMap[b]=L,x++}b++}else if(F.isRectAreaLight){const O=e.get(F);O.color.copy(C).multiplyScalar(I),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),i.rectArea[p]=O,p++}else if(F.isPointLight){const O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){const B=F.shadow,V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=F.shadow.matrix,T++}i.point[g]=O,g++}else if(F.isHemisphereLight){const O=e.get(F);O.skyColor.copy(F.color).multiplyScalar(I),O.groundColor.copy(F.groundColor).multiplyScalar(I),i.hemi[m]=O,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const v=i.hash;(v.directionalLength!==f||v.pointLength!==g||v.spotLength!==b||v.rectAreaLength!==p||v.hemiLength!==m||v.numDirectionalShadows!==_||v.numPointShadows!==T||v.numSpotShadows!==x||v.numSpotMaps!==S||v.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=x+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,v.directionalLength=f,v.pointLength=g,v.spotLength=b,v.rectAreaLength=p,v.hemiLength=m,v.numDirectionalShadows=_,v.numPointShadows=T,v.numSpotShadows=x,v.numSpotMaps=S,v.numLightProbes=E,i.version=R_++)}function c(l,u){let d=0,h=0,f=0,g=0,b=0;const p=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const T=l[m];if(T.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),d++}else if(T.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),f++}else if(T.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(T.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),h++}else if(T.isHemisphereLight){const x=i.hemi[b];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(p),b++}}}return{setup:o,setupView:c,state:i}}function hd(n){const e=new P_(n),t=[],i=[],r=[];function s(h){d.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){r.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function D_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new hd(n),e.set(r,[o])):s>=a.length?(o=new hd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,I_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],N_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],fd=new Ge,ps=new P,uc=new P;function U_(n,e,t){let i=new Wo;const r=new we,s=new we,a=new nt,o=new Qm,c=new eg,l={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:F_,fragmentShader:L_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ye(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(M,E,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===2&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const w=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),C=n.state;C.setBlending(0),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=m!==this.type;I&&E.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(L=>L.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,L=M.length;U<L;U++){const O=M[U],B=O.shadow;if(B===void 0){Pe("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const V=B.getFrameExtents();r.multiply(V),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,B.mapSize.y=s.y));const $=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===3){if(O.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Kt(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new yi(r.x,r.y,1015),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=1026,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003}else O.isPointLight?(B.map=new ac(r.x),B.map.depthTexture=new Xm(r.x,1014)):(B.map=new Kt(r.x,r.y),B.map.depthTexture=new yi(r.x,r.y,1014)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=1026,this.type===1?(B.map.depthTexture.compareFunction=$?518:515,B.map.depthTexture.minFilter=1006,B.map.depthTexture.magFilter=1006):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003);B.camera.updateProjectionMatrix()}const X=B.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<X;ne++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(B.map),n.clear());const se=B.getViewport(ne);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),C.viewport(a)}if(O.isPointLight){const se=B.camera,Ce=B.matrix,He=O.distance||se.far;He!==se.far&&(se.far=He,se.updateProjectionMatrix()),ps.setFromMatrixPosition(O.matrixWorld),se.position.copy(ps),uc.copy(se.position),uc.add(I_[ne]),se.up.copy(N_[ne]),se.lookAt(uc),se.updateMatrixWorld(),Ce.makeTranslation(-ps.x,-ps.y,-ps.z),fd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fd,se.coordinateSystem,se.reversedDepth)}else B.updateMatrices(O);i=B.getFrustum(),x(E,v,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===3&&_(B,v),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(w,R,F)};function _(M,E){const v=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Kt(r.x,r.y,{format:1030,type:1016})),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,v,h,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,v,f,b,null)}function T(M,E,v,w){let R=null;const F=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=v.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=R.uuid,I=E.uuid;let U=l[C];U===void 0&&(U={},l[C]=U);let L=U[I];L===void 0&&(L=R.clone(),U[I]=L,E.addEventListener("dispose",S)),R=L}if(R.visible=E.visible,R.wireframe=E.wireframe,w===3?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:d[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const C=n.properties.get(R);C.light=v}return R}function x(M,E,v,w,R){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const I=e.update(M),U=M.material;if(Array.isArray(U)){const L=I.groups;for(let O=0,B=L.length;O<B;O++){const V=L[O],$=U[V.materialIndex];if($&&$.visible){const X=T(M,$,w,R);M.onBeforeShadow(n,M,E,v,I,X,V),n.renderBufferDirect(v,null,I,X,M,V),M.onAfterShadow(n,M,E,v,I,X,V)}}}else if(U.visible){const L=T(M,U,w,R);M.onBeforeShadow(n,M,E,v,I,L,null),n.renderBufferDirect(v,null,I,L,M,null),M.onAfterShadow(n,M,E,v,I,L,null)}}const C=M.children;for(let I=0,U=C.length;I<U;I++)x(C[I],E,v,w,R)}function S(M){M.target.removeEventListener("dispose",S);for(const v in l){const w=l[v],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function O_(n,e){function t(){let N=!1;const ue=new nt;let te=null;const he=new nt(0,0,0,0);return{setMask:function(ge){te!==ge&&!N&&(n.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){N=ge},setClear:function(ge,re,Fe,Te,Lt){Lt===!0&&(ge*=Te,re*=Te,Fe*=Te),ue.set(ge,re,Fe,Te),he.equals(ue)===!1&&(n.clearColor(ge,re,Fe,Te),he.copy(ue))},reset:function(){N=!1,te=null,he.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,te=null,he=null,ge=null;return{setReversed:function(re){if(ue!==re){const Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ue=re;const Te=ge;ge=null,this.setClear(Te)}},getReversed:function(){return ue},setTest:function(re){re?ee(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(re){te!==re&&!N&&(n.depthMask(re),te=re)},setFunc:function(re){if(ue&&(re=sm[re]),he!==re){switch(re){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=re}},setLocked:function(re){N=re},setClear:function(re){ge!==re&&(ge=re,ue&&(re=1-re),n.clearDepth(re))},reset:function(){N=!1,te=null,he=null,ge=null,ue=!1}}}function r(){let N=!1,ue=null,te=null,he=null,ge=null,re=null,Fe=null,Te=null,Lt=null;return{setTest:function(St){N||(St?ee(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(St){ue!==St&&!N&&(n.stencilMask(St),ue=St)},setFunc:function(St,Yn,Qn){(te!==St||he!==Yn||ge!==Qn)&&(n.stencilFunc(St,Yn,Qn),te=St,he=Yn,ge=Qn)},setOp:function(St,Yn,Qn){(re!==St||Fe!==Yn||Te!==Qn)&&(n.stencilOp(St,Yn,Qn),re=St,Fe=Yn,Te=Qn)},setLocked:function(St){N=St},setClear:function(St){Lt!==St&&(n.clearStencil(St),Lt=St)},reset:function(){N=!1,ue=null,te=null,he=null,ge=null,re=null,Fe=null,Te=null,Lt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],b=null,p=!1,m=null,_=null,T=null,x=null,S=null,M=null,E=null,v=new be(0,0,0),w=0,R=!1,F=null,C=null,I=null,U=null,L=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),B=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=V>=2);let X=null,ne={};const se=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),He=new nt().fromArray(se),Oe=new nt().fromArray(Ce);function K(N,ue,te,he){const ge=new Uint8Array(4),re=n.createTexture();n.bindTexture(N,re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<te;Fe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ue+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return re}const ie={};ie[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(3),it(!1),yt(1),ee(n.CULL_FACE),$e(0);function ee(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function xe(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Me(N,ue){return h[N]!==ue?(n.bindFramebuffer(N,ue),h[N]=ue,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function ye(N,ue){let te=g,he=!1;if(N){te=f.get(ue),te===void 0&&(te=[],f.set(ue,te));const ge=N.textures;if(te.length!==ge.length||te[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Fe=ge.length;re<Fe;re++)te[re]=n.COLOR_ATTACHMENT0+re;te.length=ge.length,he=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,he=!0);he&&n.drawBuffers(te)}function at(N){return b!==N?(n.useProgram(N),b=N,!0):!1}const Ne={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};Ne[103]=n.MIN,Ne[104]=n.MAX;const Ve={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function $e(N,ue,te,he,ge,re,Fe,Te,Lt,St){if(N===0){p===!0&&(xe(n.BLEND),p=!1);return}if(p===!1&&(ee(n.BLEND),p=!0),N!==5){if(N!==m||St!==R){if((_!==100||S!==100)&&(n.blendEquation(n.FUNC_ADD),_=100,S=100),St)switch(N){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}T=null,x=null,M=null,E=null,v.set(0,0,0),w=0,m=N,R=St}return}ge=ge||ue,re=re||te,Fe=Fe||he,(ue!==_||ge!==S)&&(n.blendEquationSeparate(Ne[ue],Ne[ge]),_=ue,S=ge),(te!==T||he!==x||re!==M||Fe!==E)&&(n.blendFuncSeparate(Ve[te],Ve[he],Ve[re],Ve[Fe]),T=te,x=he,M=re,E=Fe),(Te.equals(v)===!1||Lt!==w)&&(n.blendColor(Te.r,Te.g,Te.b,Lt),v.copy(Te),w=Lt),m=N,R=!1}function Ke(N,ue){N.side===2?xe(n.CULL_FACE):ee(n.CULL_FACE);let te=N.side===1;ue&&(te=!te),it(te),N.blending===1&&N.transparent===!1?$e(0):$e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function yt(N){N!==0?(ee(n.CULL_FACE),N!==C&&(N===1?n.cullFace(n.BACK):N===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=N}function Et(N){N!==I&&(B&&n.lineWidth(N),I=N)}function Bt(N,ue,te){N?(ee(n.POLYGON_OFFSET_FILL),(U!==ue||L!==te)&&(U=ue,L=te,a.getReversed()&&(ue=-ue),n.polygonOffset(ue,te))):xe(n.POLYGON_OFFSET_FILL)}function vt(N){N?ee(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function At(N){N===void 0&&(N=n.TEXTURE0+O-1),X!==N&&(n.activeTexture(N),X=N)}function k(N,ue,te){te===void 0&&(X===null?te=n.TEXTURE0+O-1:te=X);let he=ne[te];he===void 0&&(he={type:void 0,texture:void 0},ne[te]=he),(he.type!==N||he.texture!==ue)&&(X!==te&&(n.activeTexture(te),X=te),n.bindTexture(N,ue||ie[N]),he.type=N,he.texture=ue)}function Jt(){const N=ne[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function y(){try{n.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function G(){try{n.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ae(){try{n.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ce(){try{n.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Q(){try{n.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function le(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Ee(N,ue){d[N]!==ue&&(n.pixelStorei(N,ue),d[N]=ue)}function de(N){He.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),He.copy(N))}function oe(N){Oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Oe.copy(N))}function Ae(N,ue){let te=l.get(ue);te===void 0&&(te=new WeakMap,l.set(ue,te));let he=te.get(N);he===void 0&&(he=n.getUniformBlockIndex(ue,N.name),te.set(N,he))}function ke(N,ue){const he=l.get(ue).get(N);c.get(ue)!==he&&(n.uniformBlockBinding(ue,he,N.__bindingPointIndex),c.set(ue,he))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,ne={},h={},f=new WeakMap,g=[],b=null,p=!1,m=null,_=null,T=null,x=null,S=null,M=null,E=null,v=new be(0,0,0),w=0,R=!1,F=null,C=null,I=null,U=null,L=null,He.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:xe,bindFramebuffer:Me,drawBuffers:ye,useProgram:at,setBlending:$e,setMaterial:Ke,setFlipSided:it,setCullFace:yt,setLineWidth:Et,setPolygonOffset:Bt,setScissorTest:vt,activeTexture:At,bindTexture:k,unbindTexture:Jt,compressedTexImage2D:ut,compressedTexImage3D:D,texImage2D:J,texImage3D:Q,pixelStorei:Ee,getParameter:le,updateUBOMapping:Ae,uniformBlockBinding:ke,texStorage2D:ae,texStorage3D:ce,texSubImage2D:y,texSubImage3D:G,compressedTexSubImage2D:H,compressedTexSubImage3D:Z,scissor:de,viewport:oe,reset:ze}}function k_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,y){return g?new OffscreenCanvas(D,y):qr("canvas")}function p(D,y,G){let H=1;const Z=ut(D);if((Z.width>G||Z.height>G)&&(H=G/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ae=Math.floor(H*Z.width),ce=Math.floor(H*Z.height);h===void 0&&(h=b(ae,ce));const J=y?b(ae,ce):h;return J.width=ae,J.height=ce,J.getContext("2d").drawImage(D,0,0,ae,ce),Pe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+ce+")."),J}else return"data"in D&&Pe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function m(D){return D.generateMipmaps}function _(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,y,G,H,Z,ae=!1){if(D!==null){if(n[D]!==void 0)return n[D];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce;H&&(ce=e.get("EXT_texture_norm16"),ce||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ce&&(J=ce.R16_EXT),G===n.SHORT&&ce&&(J=ce.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),y===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ce&&(J=ce.RG16_EXT),G===n.SHORT&&ce&&(J=ce.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&ce&&(J=ce.RGB16_EXT),G===n.SHORT&&ce&&(J=ce.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){const Q=ae?Is:tt.getTransfer(Z);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Q===ht?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ce&&(J=ce.RGBA16_EXT),G===n.SHORT&&ce&&(J=ce.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(D,y){let G;return D?y===null||y===1014||y===1020?G=n.DEPTH24_STENCIL8:y===1015?G=n.DEPTH32F_STENCIL8:y===1012&&(G=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===1014||y===1020?G=n.DEPTH_COMPONENT24:y===1015?G=n.DEPTH_COMPONENT32F:y===1012&&(G=n.DEPTH_COMPONENT16),G}function M(D,y){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function E(D){const y=D.target;y.removeEventListener("dispose",E),w(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function v(D){const y=D.target;y.removeEventListener("dispose",v),F(y)}function w(D){const y=i.get(D);if(y.__webglInit===void 0)return;const G=D.source,H=f.get(G);if(H){const Z=H[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(D),Object.keys(H).length===0&&f.delete(G)}i.remove(D)}function R(D){const y=i.get(D);n.deleteTexture(y.__webglTexture);const G=D.source,H=f.get(G);delete H[y.__cacheKey],a.memory.textures--}function F(D){const y=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let Z=0;Z<y.__webglFramebuffer[H].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[H][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)n.deleteFramebuffer(y.__webglFramebuffer[H]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=D.textures;for(let H=0,Z=G.length;H<Z;H++){const ae=i.get(G[H]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(G[H])}i.remove(D)}let C=0;function I(){C=0}function U(){return C}function L(D){C=D}function O(){const D=C;return D>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),C+=1,D}function B(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function V(D,y){const G=i.get(D);if(D.isVideoTexture&&k(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const H=D.image;if(H===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,D,y);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function $(D,y){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){xe(G,D,y);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function X(D,y){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){xe(G,D,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function ne(D,y){const G=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){Me(G,D,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}const se={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Ce={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},He={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Oe(D,y){if(y.type===1015&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,se[y.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,se[y.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,se[y.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ce[y.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ce[y.minFilter]),y.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,He[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003||y.minFilter!==1005&&y.minFilter!==1008||y.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function K(D,y){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",E));const H=y.source;let Z=f.get(H);Z===void 0&&(Z={},f.set(H,Z));const ae=B(y);if(ae!==D.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[ae].usedTimes++;const ce=Z[D.__cacheKey];ce!==void 0&&(Z[D.__cacheKey].usedTimes--,ce.usedTimes===0&&R(y)),D.__cacheKey=ae,D.__webglTexture=Z[ae].texture}return G}function ie(D,y,G){return Math.floor(Math.floor(D/G)/y)}function ee(D,y,G,H){const ae=D.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,H,y.data);else{ae.sort((Ee,de)=>Ee.start-de.start);let ce=0;for(let Ee=1;Ee<ae.length;Ee++){const de=ae[ce],oe=ae[Ee],Ae=de.start+de.count,ke=ie(oe.start,y.width,4),ze=ie(de.start,y.width,4);oe.start<=Ae+1&&ke===ze&&ie(oe.start+oe.count-1,y.width,4)===ke?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++ce,ae[ce]=oe)}ae.length=ce+1;const J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ee=0,de=ae.length;Ee<de;Ee++){const oe=ae[Ee],Ae=Math.floor(oe.start/4),ke=Math.ceil(oe.count/4),ze=Ae%y.width,N=Math.floor(Ae/y.width),ue=ke,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ze,N,ue,te,G,H,y.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function xe(D,y,G){let H=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(H=n.TEXTURE_3D);const Z=K(D,y),ae=y.source;t.bindTexture(H,D.__webglTexture,n.TEXTURE0+G);const ce=i.get(ae);if(ae.version!==ce.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const te=tt.getPrimaries(tt.workingColorSpace),he=y.colorSpace===""?null:tt.getPrimaries(y.colorSpace),ge=y.colorSpace===""||te===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=p(y.image,!1,r.maxTextureSize);Q=Jt(y,Q);const le=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type);let de=x(y.internalFormat,le,Ee,y.normalized,y.colorSpace,y.isVideoTexture);Oe(H,y);let oe;const Ae=y.mipmaps,ke=y.isVideoTexture!==!0,ze=ce.__version===void 0||Z===!0,N=ae.dataReady,ue=M(y,Q);if(y.isDepthTexture)de=S(y.format===1027,y.type),ze&&(ke?t.texStorage2D(n.TEXTURE_2D,1,de,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,de,Q.width,Q.height,0,le,Ee,null));else if(y.isDataTexture)if(Ae.length>0){ke&&ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Ae[0].width,Ae[0].height);for(let te=0,he=Ae.length;te<he;te++)oe=Ae[te],ke?N&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,le,Ee,oe.data):t.texImage2D(n.TEXTURE_2D,te,de,oe.width,oe.height,0,le,Ee,oe.data);y.generateMipmaps=!1}else ke?(ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Q.width,Q.height),N&&ee(y,Q,le,Ee)):t.texImage2D(n.TEXTURE_2D,0,de,Q.width,Q.height,0,le,Ee,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,de,Ae[0].width,Ae[0].height,Q.depth);for(let te=0,he=Ae.length;te<he;te++)if(oe=Ae[te],y.format!==1023)if(le!==null)if(ke){if(N)if(y.layerUpdates.size>0){const ge=ku(oe.width,oe.height,y.format,y.type);for(const re of y.layerUpdates){const Fe=oe.data.subarray(re*ge/oe.data.BYTES_PER_ELEMENT,(re+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,re,oe.width,oe.height,1,le,Fe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,Q.depth,le,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,de,oe.width,oe.height,Q.depth,0,oe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,Q.depth,le,Ee,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,de,oe.width,oe.height,Q.depth,0,le,Ee,oe.data)}else{ke&&ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Ae[0].width,Ae[0].height);for(let te=0,he=Ae.length;te<he;te++)oe=Ae[te],y.format!==1023?le!==null?ke?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,de,oe.width,oe.height,0,oe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?N&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,le,Ee,oe.data):t.texImage2D(n.TEXTURE_2D,te,de,oe.width,oe.height,0,le,Ee,oe.data)}else if(y.isDataArrayTexture)if(ke){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,de,Q.width,Q.height,Q.depth),N)if(y.layerUpdates.size>0){const te=ku(Q.width,Q.height,y.format,y.type);for(const he of y.layerUpdates){const ge=Q.data.subarray(he*te/Q.data.BYTES_PER_ELEMENT,(he+1)*te/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,Q.width,Q.height,1,le,Ee,ge)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,Ee,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,Q.width,Q.height,Q.depth,0,le,Ee,Q.data);else if(y.isData3DTexture)ke?(ze&&t.texStorage3D(n.TEXTURE_3D,ue,de,Q.width,Q.height,Q.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,Ee,Q.data)):t.texImage3D(n.TEXTURE_3D,0,de,Q.width,Q.height,Q.depth,0,le,Ee,Q.data);else if(y.isFramebufferTexture){if(ze)if(ke)t.texStorage2D(n.TEXTURE_2D,ue,de,Q.width,Q.height);else{let te=Q.width,he=Q.height;for(let ge=0;ge<ue;ge++)t.texImage2D(n.TEXTURE_2D,ge,de,te,he,0,le,Ee,null),te>>=1,he>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),Q.parentNode!==te){te.appendChild(Q),d.add(y),te.onpaint=he=>{const ge=he.changedElements;for(const re of d)ge.includes(re.image)&&(re.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const ge=n.RGBA,re=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ge,re,Fe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(ke&&ze){const te=ut(Ae[0]);t.texStorage2D(n.TEXTURE_2D,ue,de,te.width,te.height)}for(let te=0,he=Ae.length;te<he;te++)oe=Ae[te],ke?N&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,le,Ee,oe):t.texImage2D(n.TEXTURE_2D,te,de,le,Ee,oe);y.generateMipmaps=!1}else if(ke){if(ze){const te=ut(Q);t.texStorage2D(n.TEXTURE_2D,ue,de,te.width,te.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ee,Q)}else t.texImage2D(n.TEXTURE_2D,0,de,le,Ee,Q);m(y)&&_(H),ce.__version=ae.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Me(D,y,G){if(y.image.length!==6)return;const H=K(D,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);const ae=i.get(Z);if(Z.version!==ae.__version||H===!0){t.activeTexture(n.TEXTURE0+G);const ce=tt.getPrimaries(tt.workingColorSpace),J=y.colorSpace===""?null:tt.getPrimaries(y.colorSpace),Q=y.colorSpace===""||ce===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const le=y.isCompressedTexture||y.image[0].isCompressedTexture,Ee=y.image[0]&&y.image[0].isDataTexture,de=[];for(let re=0;re<6;re++)!le&&!Ee?de[re]=p(y.image[re],!0,r.maxCubemapSize):de[re]=Ee?y.image[re].image:y.image[re],de[re]=Jt(y,de[re]);const oe=de[0],Ae=s.convert(y.format,y.colorSpace),ke=s.convert(y.type),ze=x(y.internalFormat,Ae,ke,y.normalized,y.colorSpace),N=y.isVideoTexture!==!0,ue=ae.__version===void 0||H===!0,te=Z.dataReady;let he=M(y,oe);Oe(n.TEXTURE_CUBE_MAP,y);let ge;if(le){N&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,oe.width,oe.height);for(let re=0;re<6;re++){ge=de[re].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){const Te=ge[Fe];y.format!==1023?Ae!==null?N?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,ze,Te.width,Te.height,0,Te.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Te.width,Te.height,Ae,ke,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,ze,Te.width,Te.height,0,Ae,ke,Te.data)}}}else{if(ge=y.mipmaps,N&&ue){ge.length>0&&he++;const re=ut(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,re.width,re.height)}for(let re=0;re<6;re++)if(Ee){N?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,de[re].width,de[re].height,Ae,ke,de[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ze,de[re].width,de[re].height,0,Ae,ke,de[re].data);for(let Fe=0;Fe<ge.length;Fe++){const Lt=ge[Fe].image[re].image;N?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Lt.width,Lt.height,Ae,ke,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,ze,Lt.width,Lt.height,0,Ae,ke,Lt.data)}}else{N?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ae,ke,de[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ze,Ae,ke,de[re]);for(let Fe=0;Fe<ge.length;Fe++){const Te=ge[Fe];N?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Ae,ke,Te.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,ze,Ae,ke,Te.image[re])}}}m(y)&&_(n.TEXTURE_CUBE_MAP),ae.__version=Z.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function ye(D,y,G,H,Z,ae){const ce=s.convert(G.format,G.colorSpace),J=s.convert(G.type),Q=x(G.internalFormat,ce,J,G.normalized,G.colorSpace),le=i.get(y),Ee=i.get(G);if(Ee.__renderTarget=y,!le.__hasExternalTextures){const de=Math.max(1,y.width>>ae),oe=Math.max(1,y.height>>ae);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,Q,de,oe,y.depth,0,ce,J,null):t.texImage2D(Z,ae,Q,de,oe,0,ce,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),At(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,Z,Ee.__webglTexture,0,vt(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,Z,Ee.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(D,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),y.depthBuffer){const H=y.depthTexture,Z=H&&H.isDepthTexture?H.type:null,ae=S(y.stencilBuffer,Z),ce=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(y),ae,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(y),ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,D)}else{const H=y.textures;for(let Z=0;Z<H.length;Z++){const ae=H[Z],ce=s.convert(ae.format,ae.colorSpace),J=s.convert(ae.type),Q=x(ae.internalFormat,ce,J,ae.normalized,ae.colorSpace);At(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(y),Q,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(D,y,G){const H=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(y.depthTexture);if(Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,y.depthTexture.addEventListener("dispose",E)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,y.depthTexture);const le=s.convert(y.depthTexture.format),Ee=s.convert(y.depthTexture.type);let de;y.depthTexture.format===1026?de=n.DEPTH_COMPONENT24:y.depthTexture.format===1027&&(de=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,de,y.width,y.height,0,le,Ee,null)}}else V(y.depthTexture,0);const ae=Z.__webglTexture,ce=vt(y),J=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Q=y.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===1026)At(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,J,ae,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Q,J,ae,0);else if(y.depthTexture.format===1027)At(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,J,ae,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Q,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(D){const y=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const H=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),H){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=H}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let H=0;H<6;H++)Ne(y.__webglFramebuffer[H],D,H);else{const H=D.texture.mipmaps;H&&H.length>0?Ne(y.__webglFramebuffer[0],D,0):Ne(y.__webglFramebuffer,D,0)}else if(G){y.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[H]),y.__webglDepthbuffer[H]===void 0)y.__webglDepthbuffer[H]=n.createRenderbuffer(),at(y.__webglDepthbuffer[H],D,!1);else{const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}}else{const H=D.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),at(y.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(D,y,G){const H=i.get(D);y!==void 0&&ye(H.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ve(D)}function Ke(D){const y=D.texture,G=i.get(D),H=i.get(y);D.addEventListener("dispose",v);const Z=D.textures,ae=D.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=y.version,a.memory.textures++),ae){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ce)for(let J=0,Q=Z.length;J<Q;J++){const le=i.get(Z[J]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&At(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){const Q=Z[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const le=s.convert(Q.format,Q.colorSpace),Ee=s.convert(Q.type),de=x(Q.internalFormat,le,Ee,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),oe=vt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,de,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),at(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ye(G.__webglFramebuffer[J][Q],D,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ye(G.__webglFramebuffer[J],D,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(y)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let J=0,Q=Z.length;J<Q;J++){const le=Z[J],Ee=i.get(le);let de=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Ee.__webglTexture),Oe(de,le),ye(G.__webglFramebuffer,D,le,n.COLOR_ATTACHMENT0+J,de,0),m(le)&&_(de)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,H.__webglTexture),Oe(J,y),y.mipmaps&&y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ye(G.__webglFramebuffer[Q],D,y,n.COLOR_ATTACHMENT0,J,Q);else ye(G.__webglFramebuffer,D,y,n.COLOR_ATTACHMENT0,J,0);m(y)&&_(J),t.unbindTexture()}D.depthBuffer&&Ve(D)}function it(D){const y=D.textures;for(let G=0,H=y.length;G<H;G++){const Z=y[G];if(m(Z)){const ae=T(D),ce=i.get(Z).__webglTexture;t.bindTexture(ae,ce),_(ae),t.unbindTexture()}}}const yt=[],Et=[];function Bt(D){if(D.samples>0){if(At(D)===!1){const y=D.textures,G=D.width,H=D.height;let Z=n.COLOR_BUFFER_BIT;const ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(D),J=y.length>1;if(J)for(let le=0;le<y.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const Q=D.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<y.length;le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Ee=i.get(y[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,G,H,0,0,G,H,Z,n.NEAREST),c===!0&&(yt.length=0,Et.length=0,yt.push(n.COLOR_ATTACHMENT0+le),D.depthBuffer&&D.resolveDepthBuffer===!1&&(yt.push(ae),Et.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let le=0;le<y.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Ee=i.get(y[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const y=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function vt(D){return Math.min(r.maxSamples,D.samples)}function At(D){const y=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function k(D){const y=a.render.frame;u.get(D)!==y&&(u.set(D,y),D.update())}function Jt(D,y){const G=D.colorSpace,H=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==dn&&G!==""&&(tt.getTransfer(G)===ht?(H!==1023||Z!==1009)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),y}function ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.getTextureUnits=U,this.setTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=X,this.setTextureCube=ne,this.rebindTextures=$e,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=At,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function z_(n,e){function t(i,r=""){let s;const a=tt.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return s.COMPRESSED_R11_EAC;if(i===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return s.COMPRESSED_RG11_EAC;if(i===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class V_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new wu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new st({vertexShader:B_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends zi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",p=new V_,m={},_=t.getContextAttributes();let T=null,x=null;const S=[],M=[],E=new we;let v=null;const w=new sn;w.viewport=new nt;const R=new sn;R.viewport=new nt;const F=[w,R],C=new Mg;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=S[K];return ie===void 0&&(ie=new _o,S[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=S[K];return ie===void 0&&(ie=new _o,S[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=S[K];return ie===void 0&&(ie=new _o,S[K]=ie),ie.getHandSpace()};function L(K){const ie=M.indexOf(K.inputSource);if(ie===-1)return;const ee=S[ie];ee!==void 0&&(ee.update(K.inputSource,K.frame,l||a),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",B);for(let K=0;K<S.length;K++){const ie=M[K];ie!==null&&(M[K]=null,S[K].disconnect(ie))}I=null,U=null,p.reset();for(const K in m)delete m[K];e.setRenderTarget(T),f=null,h=null,d=null,r=null,x=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,xe=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?1027:1026,xe=_.stencil?1020:1014);const ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Kt(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new yi(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Kt(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(K){for(let ie=0;ie<K.removed.length;ie++){const ee=K.removed[ie],xe=M.indexOf(ee);xe>=0&&(M[xe]=null,S[xe].disconnect(ee))}for(let ie=0;ie<K.added.length;ie++){const ee=K.added[ie];let xe=M.indexOf(ee);if(xe===-1){for(let ye=0;ye<S.length;ye++)if(ye>=M.length){M.push(ee),xe=ye;break}else if(M[ye]===null){M[ye]=ee,xe=ye;break}if(xe===-1)break}const Me=S[xe];Me&&Me.connect(ee)}}const V=new P,$=new P;function X(K,ie,ee){V.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const xe=V.distanceTo($),Me=ie.projectionMatrix.elements,ye=ee.projectionMatrix.elements,at=Me[14]/(Me[10]-1),Ne=Me[14]/(Me[10]+1),Ve=(Me[9]+1)/Me[5],$e=(Me[9]-1)/Me[5],Ke=(Me[8]-1)/Me[0],it=(ye[8]+1)/ye[0],yt=at*Ke,Et=at*it,Bt=xe/(-Ke+it),vt=Bt*-Ke;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(vt),K.translateZ(Bt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const At=at+Bt,k=Ne+Bt,Jt=yt-vt,ut=Et+(xe-vt),D=Ve*Ne/k*At,y=$e*Ne/k*At;K.projectionMatrix.makePerspective(Jt,ut,D,y,At,k),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,ee=K.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),C.near=R.near=w.near=ie,C.far=R.far=w.far=ee,(I!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,U=C.far),C.layers.mask=K.layers.mask|6,w.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;const xe=K.parent,Me=C.cameras;ne(C,xe);for(let ye=0;ye<Me.length;ye++)ne(Me[ye],xe);Me.length===2?X(C,w,R):C.projectionMatrix.copy(w.projectionMatrix),se(K,C,xe)};function se(K,ie,ee){ee===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(K){return m[K]};let Ce=null;function He(K,ie){if(u=ie.getViewerPose(l||a),g=ie,u!==null){const ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let xe=!1;ee.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Ne=0;Ne<ee.length;Ne++){const Ve=ee[Ne];let $e=null;if(f!==null)$e=f.getViewport(Ve);else{const it=d.getViewSubImage(h,Ve);$e=it.viewport,Ne===0&&(e.setRenderTargetTextures(x,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(x))}let Ke=F[Ne];Ke===void 0&&(Ke=new sn,Ke.layers.enable(Ne),Ke.viewport=new nt,F[Ne]=Ke),Ke.matrix.fromArray(Ve.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ve.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set($e.x,$e.y,$e.width,$e.height),Ne===0&&(C.matrix.copy(Ke.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(Ke)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=i.getBinding();const Ne=d.getDepthInformation(ee[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,r.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<ee.length;Ne++){const Ve=ee[Ne].camera;if(Ve){let $e=m[Ve];$e||($e=new wu,m[Ve]=$e);const Ke=d.getCameraImage(Ve);$e.sourceTexture=Ke}}}}for(let ee=0;ee<S.length;ee++){const xe=M[ee],Me=S[ee];xe!==null&&Me!==void 0&&Me.update(xe,ie,l||a)}Ce&&Ce(K,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Oe=new zu;Oe.setAnimationLoop(He),this.setAnimationLoop=function(K){Ce=K},this.dispose=function(){}}}const W_=new Ge,pd=new We;pd.set(-1,0,0,0,1,0,0,0,1);function q_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Eu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,_,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),b(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,_,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=e.get(m),T=_.envMap,x=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){const _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const M=S.program;i.uniformBlockBinding(x,M)}function l(x,S){let M=r[x.id];M===void 0&&(p(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",_));const E=S.program;i.updateUBOMapping(x,E);const v=e.render.frame;s[x.id]!==v&&(h(x),s[x.id]=v)}function u(x){const S=d();x.__bindingPointIndex=S;const M=n.createBuffer(),E=x.__size,v=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const S=r[x.id],M=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,w=M.length;v<w;v++){const R=M[v];if(Array.isArray(R))for(let F=0,C=R.length;F<C;F++)f(R[F],v,F,E);else f(R,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,S,M,E){if(b(x,S,M,E)===!0){const v=x.__offset,w=x.value;if(Array.isArray(w)){let R=0;for(let F=0;F<w.length;F++){const C=w[F],I=m(C);g(C,x.__data,R),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(R+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,x.__data)}}function g(x,S,M){typeof x=="number"||typeof x=="boolean"?S[0]=x:x.isMatrix3?(S[0]=x.elements[0],S[1]=x.elements[1],S[2]=x.elements[2],S[3]=0,S[4]=x.elements[3],S[5]=x.elements[4],S[6]=x.elements[5],S[7]=0,S[8]=x.elements[6],S[9]=x.elements[7],S[10]=x.elements[8],S[11]=0):ArrayBuffer.isView(x)?S.set(new x.constructor(x.buffer,x.byteOffset,S.length)):x.toArray(S,M)}function b(x,S,M,E){const v=x.value,w=S+"_"+M;if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{const R=E[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(x){const S=x.uniforms;let M=0;const E=16;for(let w=0,R=S.length;w<R;w++){const F=Array.isArray(S[w])?S[w]:[S[w]];for(let C=0,I=F.length;C<I;C++){const U=F[C],L=Array.isArray(U.value)?U.value:[U.value];for(let O=0,B=L.length;O<B;O++){const V=L[O],$=m(V),X=M%E,ne=X%$.boundary,se=X+ne;M+=ne,se!==0&&E-se<$.storage&&(M+=E-se),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=$.storage}}}const v=M%E;return v>0&&(M+=E-v),x.__size=M,x.__cache={},this}function m(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),S}function _(x){const S=x.target;S.removeEventListener("dispose",_);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function T(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:T}}const X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function j_(){return Wn===null&&(Wn=new Hi(X_,16,16,1030,1016),Wn.name="DFG_LUT",Wn.minFilter=1006,Wn.magFilter=1006,Wn.wrapS=1001,Wn.wrapT=1001,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class K_{constructor(e={}){const{canvas:t=im(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const b=f,p=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),_=new Uint32Array(4),T=new Int32Array(4),x=new P;let S=null,M=null;const E=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1,C=null,I=null,U=null,L=null;this._outputColorSpace=Gt;let O=0,B=0,V=null,$=-1,X=null;const ne=new nt,se=new nt;let Ce=null;const He=new be(0);let Oe=0,K=t.width,ie=t.height,ee=1,xe=null,Me=null;const ye=new nt(0,0,K,ie),at=new nt(0,0,K,ie);let Ne=!1;const Ve=new Wo;let $e=!1,Ke=!1;const it=new Ge,yt=new P,Et=new nt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function At(){return V===null?ee:1}let k=i;function Jt(A,z){return t.getContext(A,z)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r185"),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Yn,!1),k===null){const z="webgl2";if(k=Jt(z,A),k===null)throw Jt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Be("WebGLRenderer: "+A.message),A}let ut,D,y,G,H,Z,ae,ce,J,Q,le,Ee,de,oe,Ae,ke,ze,N,ue,te,he,ge,re;function Fe(){ut=new jb(k),ut.init(),he=new z_(k,ut),D=new Bb(k,ut,e,he),y=new O_(k,ut),D.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),I=k.createFramebuffer(),U=k.createFramebuffer(),L=k.createFramebuffer(),G=new Jb(k),H=new M_,Z=new k_(k,ut,y,H,D,he,G),ae=new Xb(R),ce=new Ng(k),ge=new kb(k,ce),J=new Kb(k,ce,G,ge),Q=new Qb(k,J,ce,ge,G),N=new Yb(k,D,Z),Ae=new Gb(H),le=new S_(R,ae,ut,D,ge,Ae),Ee=new q_(R,H),de=new T_,oe=new D_(ut),ze=new Ob(R,ae,y,Q,g,c),ke=new U_(R,Q,D),re=new $_(k,G,D,y),ue=new zb(k,ut,G),te=new Zb(k,ut,G),G.programs=le.programs,R.capabilities=D,R.extensions=ut,R.properties=H,R.renderLists=de,R.shadowMap=ke,R.state=y,R.info=G}Fe(),b!==1009&&(w=new tv(b,t.width,t.height,o,r,s));const Te=new H_(R,k);this.xr=Te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(K,ie,!1))},this.getSize=function(A){return A.set(K,ie)},this.setSize=function(A,z,j=!0){if(Te.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,ie=z,t.width=Math.floor(A*ee),t.height=Math.floor(z*ee),j===!0&&(t.style.width=A+"px",t.style.height=z+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(K*ee,ie*ee).floor()},this.setDrawingBufferSize=function(A,z,j){K=A,ie=z,ee=j,t.width=Math.floor(A*j),t.height=Math.floor(z*j),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(b===1009){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,z,j,W){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,z,j,W),y.viewport(ne.copy(ye).multiplyScalar(ee).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,z,j,W){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,z,j,W),y.scissor(se.copy(at).multiplyScalar(ee).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){y.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){xe=A},this.setTransparentSort=function(A){Me=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,j=!0){let W=0;if(A){let q=!1;if(V!==null){const me=V.texture.format;q=p.has(me)}if(q){const me=V.texture.type,Se=m.has(me),pe=ze.getClearColor(),Re=ze.getClearAlpha(),Le=pe.r,Xe=pe.g,Je=pe.b;Se?(_[0]=Le,_[1]=Xe,_[2]=Je,_[3]=Re,k.clearBufferuiv(k.COLOR,0,_)):(T[0]=Le,T[1]=Xe,T[2]=Je,T[3]=Re,k.clearBufferiv(k.COLOR,0,T))}else W|=k.COLOR_BUFFER_BIT}z&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Yn,!1),ze.dispose(),de.dispose(),oe.dispose(),H.dispose(),ae.dispose(),Q.dispose(),ge.dispose(),re.dispose(),le.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",$p),Te.removeEventListener("sessionend",Xp),rr.stop()};function Lt(A){A.preventDefault(),Ns("WebGLRenderer: Context Lost."),F=!0}function St(){Ns("WebGLRenderer: Context Restored."),F=!1;const A=G.autoReset,z=ke.enabled,j=ke.autoUpdate,W=ke.needsUpdate,q=ke.type;Fe(),G.autoReset=A,ke.enabled=z,ke.autoUpdate=j,ke.needsUpdate=W,ke.type=q}function Yn(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qn(A){const z=A.target;z.removeEventListener("dispose",Qn),z2(z)}function z2(A){B2(A),H.remove(A)}function B2(A){const z=H.get(A).programs;z!==void 0&&(z.forEach(function(j){le.releaseProgram(j)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,j,W,q,me){z===null&&(z=Bt);const Se=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=H2(A,z,j,W,q);y.setMaterial(W,Se);let Re=j.index,Le=1;if(W.wireframe===!0){if(Re=J.getWireframeAttribute(j),Re===void 0)return;Le=2}const Xe=j.drawRange,Je=j.attributes.position;let Ue=Xe.start*Le,gt=(Xe.start+Xe.count)*Le;me!==null&&(Ue=Math.max(Ue,me.start*Le),gt=Math.min(gt,(me.start+me.count)*Le)),Re!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Re.count)):Je!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,Je.count));const Ut=gt-Ue;if(Ut<0||Ut===1/0)return;ge.setup(q,W,pe,j,Re);let It,_t=ue;if(Re!==null&&(It=ce.get(Re),_t=te,_t.setIndex(It)),q.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*At()),_t.setMode(k.LINES)):_t.setMode(k.TRIANGLES);else if(q.isLine){let en=W.linewidth;en===void 0&&(en=1),y.setLineWidth(en*At()),q.isLineSegments?_t.setMode(k.LINES):q.isLineLoop?_t.setMode(k.LINE_LOOP):_t.setMode(k.LINE_STRIP)}else q.isPoints?_t.setMode(k.POINTS):q.isSprite&&_t.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))_t.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const en=q._multiDrawStarts,_e=q._multiDrawCounts,bn=q._multiDrawCount,ot=Re?ce.get(Re).bytesPerElement:1,wn=H.get(W).currentProgram.getUniforms();for(let ei=0;ei<bn;ei++)wn.setValue(k,"_gl_DrawID",ei),_t.render(en[ei]/ot,_e[ei])}else if(q.isInstancedMesh)_t.renderInstances(Ue,Ut,q.count);else if(j.isInstancedBufferGeometry){const en=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,_e=Math.min(j.instanceCount,en);_t.renderInstances(Ue,Ut,_e)}else _t.render(Ue,Ut)};function qp(A,z,j){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,uo(A,z,j),A.side=0,A.needsUpdate=!0,uo(A,z,j),A.side=2):uo(A,z,j)}this.compile=function(A,z,j=null){j===null&&(j=A),M=oe.get(j),M.init(z),v.push(M),j.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights();const W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const pe=me[Se];qp(pe,j,q),W.add(pe)}else qp(me,j,q),W.add(me)}),M=v.pop(),W},this.compileAsync=function(A,z,j=null){const W=this.compile(A,z,j);return new Promise(q=>{function me(){if(W.forEach(function(Se){H.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){q(A);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Dl=null;function G2(A){Dl&&Dl(A)}function $p(){rr.stop()}function Xp(){rr.start()}const rr=new zu;rr.setAnimationLoop(G2),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(A){Dl=A,Te.setAnimationLoop(A),A===null?rr.stop():rr.start()},Te.addEventListener("sessionstart",$p),Te.addEventListener("sessionend",Xp),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;C!==null&&C.renderStart(A,z);const j=Te.enabled===!0&&Te.isPresenting===!0,W=w!==null&&(V===null||j)&&w.begin(R,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(z),z=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,V),M=oe.get(A,v.length),M.init(z),M.state.textureUnits=Z.getTextureUnits(),v.push(M),it.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ve.setFromProjectionMatrix(it,2e3,z.reversedDepth),Ke=this.localClippingEnabled,$e=Ae.init(this.clippingPlanes,Ke),S=de.get(A,E.length),S.init(),E.push(S),Te.enabled===!0&&Te.isPresenting===!0){const Se=R.xr.getDepthSensingMesh();Se!==null&&Fl(Se,z,-1/0,R.sortObjects)}Fl(A,z,0,R.sortObjects),S.finish(),R.sortObjects===!0&&S.sort(xe,Me,z.reversedDepth),vt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,vt&&ze.addToRenderList(S,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$e===!0&&Ae.beginShadows();const q=M.state.shadowsArray;if(ke.render(q,A,z),$e===!0&&Ae.endShadows(),(W&&w.hasRenderPass())===!1){const Se=S.opaque,pe=S.transmissive;if(M.setupLights(),z.isArrayCamera){const Re=z.cameras;if(pe.length>0)for(let Le=0,Xe=Re.length;Le<Xe;Le++){const Je=Re[Le];Kp(Se,pe,A,Je)}vt&&ze.render(A);for(let Le=0,Xe=Re.length;Le<Xe;Le++){const Je=Re[Le];jp(S,A,Je,Je.viewport)}}else pe.length>0&&Kp(Se,pe,A,z),vt&&ze.render(A),jp(S,A,z)}V!==null&&B===0&&(Z.updateMultisampleRenderTarget(V),Z.updateRenderTargetMipmap(V)),W&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),ge.resetDefaultState(),$=-1,X=null,v.pop(),v.length>0?(M=v[v.length-1],Z.setTextureUnits(M.state.textureUnits),$e===!0&&Ae.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,C!==null&&C.renderEnd()};function Fl(A,z,j,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ve.intersectsSprite(A)){W&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(it);const Se=Q.update(A),pe=A.material;pe.visible&&S.push(A,Se,pe,j,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ve.intersectsObject(A))){const Se=Q.update(A),pe=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Et.copy(Se.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(it)),Array.isArray(pe)){const Re=Se.groups;for(let Le=0,Xe=Re.length;Le<Xe;Le++){const Je=Re[Le],Ue=pe[Je.materialIndex];Ue&&Ue.visible&&S.push(A,Se,Ue,j,Et.z,Je)}}else pe.visible&&S.push(A,Se,pe,j,Et.z,null)}}const me=A.children;for(let Se=0,pe=me.length;Se<pe;Se++)Fl(me[Se],z,j,W)}function jp(A,z,j,W){const{opaque:q,transmissive:me,transparent:Se}=A;M.setupLightsView(j),$e===!0&&Ae.setGlobalState(R.clippingPlanes,j),W&&y.viewport(ne.copy(W)),q.length>0&&lo(q,z,j),me.length>0&&lo(me,z,j),Se.length>0&&lo(Se,z,j),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Kp(A,z,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){const Ue=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Kt(1,1,{generateMipmaps:!0,type:Ue?1016:1009,minFilter:1008,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const me=M.state.transmissionRenderTarget[W.id],Se=W.viewport||ne;me.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),Re=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(He),Oe=R.getClearAlpha(),Oe<1&&R.setClearColor(16777215,.5),R.clear(),vt&&ze.render(j);const Xe=R.toneMapping;R.toneMapping=0;const Je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),$e===!0&&Ae.setGlobalState(R.clippingPlanes,W),lo(A,j,W),Z.updateMultisampleRenderTarget(me),Z.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,Ut=z.length;gt<Ut;gt++){const It=z[gt],{object:_t,geometry:en,material:_e,group:bn}=It;if(_e.side===2&&_t.layers.test(W.layers)){const ot=_e.side;_e.side=1,_e.needsUpdate=!0,Zp(_t,j,W,en,_e,bn),_e.side=ot,_e.needsUpdate=!0,Ue=!0}}Ue===!0&&(Z.updateMultisampleRenderTarget(me),Z.updateRenderTargetMipmap(me))}R.setRenderTarget(pe,Re,Le),R.setClearColor(He,Oe),Je!==void 0&&(W.viewport=Je),R.toneMapping=Xe}function lo(A,z,j){const W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){const Se=A[q],{object:pe,geometry:Re,group:Le}=Se;let Xe=Se.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),pe.layers.test(j.layers)&&Zp(pe,z,j,Re,Xe,Le)}}function Zp(A,z,j,W,q,me){A.onBeforeRender(R,z,j,W,q,me),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,z,j,W,A,me),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,R.renderBufferDirect(j,z,W,q,A,me),q.side=0,q.needsUpdate=!0,R.renderBufferDirect(j,z,W,q,A,me),q.side=2):R.renderBufferDirect(j,z,W,q,A,me),A.onAfterRender(R,z,j,W,q,me)}function uo(A,z,j){z.isScene!==!0&&(z=Bt);const W=H.get(A),q=M.state.lights,me=M.state.shadowsArray,Se=q.state.version,pe=le.getParameters(A,q.state,me,z,j,M.state.lightProbeGridArray),Re=le.getProgramCacheKey(pe);let Le=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;const Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=ae.get(A.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Qn),Le=new Map,W.programs=Le);let Je=Le.get(Re);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===Se)return Yp(A,pe),Je}else pe.uniforms=le.getUniforms(A),C!==null&&A.isNodeMaterial&&C.build(A,j,pe),A.onBeforeCompile(pe,R),Je=le.acquireProgram(pe,Re),Le.set(Re,Je),W.uniforms=pe.uniforms;const Ue=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=Ae.uniform),Yp(A,pe),W.needsLights=q2(A),W.lightsStateVersion=Se,W.needsLights&&(Ue.ambientLightColor.value=q.state.ambient,Ue.lightProbe.value=q.state.probe,Ue.directionalLights.value=q.state.directional,Ue.directionalLightShadows.value=q.state.directionalShadow,Ue.spotLights.value=q.state.spot,Ue.spotLightShadows.value=q.state.spotShadow,Ue.rectAreaLights.value=q.state.rectArea,Ue.ltc_1.value=q.state.rectAreaLTC1,Ue.ltc_2.value=q.state.rectAreaLTC2,Ue.pointLights.value=q.state.point,Ue.pointLightShadows.value=q.state.pointShadow,Ue.hemisphereLights.value=q.state.hemi,Ue.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ue.spotLightMatrix.value=q.state.spotLightMatrix,Ue.spotLightMap.value=q.state.spotLightMap,Ue.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=M.state.lightProbeGridArray.length>0,W.currentProgram=Je,W.uniformsList=null,Je}function Jp(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=xa.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Yp(A,z){const j=H.get(A);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function V2(A,z){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;x.setFromMatrixPosition(z.matrixWorld);for(let j=0,W=A.length;j<W;j++){const q=A[j];if(q.texture!==null&&q.boundingBox.containsPoint(x))return q}return null}function H2(A,z,j,W,q){z.isScene!==!0&&(z=Bt),Z.resetTextureUnits();const me=z.fog,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,pe=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:tt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=ae.get(W.envMap||Se,Re),Xe=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Je=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,Ut=!!j.morphAttributes.color;let It=0;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(It=R.toneMapping);const _t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,en=_t!==void 0?_t.length:0,_e=H.get(W),bn=M.state.lights;if($e===!0&&(Ke===!0||A!==X)){const Mt=A===X&&W.id===$;Ae.setState(W,A,Mt)}let ot=!1;W.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==bn.state.version||_e.outputColorSpace!==pe||q.isBatchedMesh&&_e.batching===!1||!q.isBatchedMesh&&_e.batching===!0||q.isBatchedMesh&&_e.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&_e.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&_e.instancing===!1||!q.isInstancedMesh&&_e.instancing===!0||q.isSkinnedMesh&&_e.skinning===!1||!q.isSkinnedMesh&&_e.skinning===!0||q.isInstancedMesh&&_e.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&_e.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&_e.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&_e.instancingMorph===!1&&q.morphTexture!==null||_e.envMap!==Le||W.fog===!0&&_e.fog!==me||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==Ae.numPlanes||_e.numIntersection!==Ae.numIntersection)||_e.vertexAlphas!==Xe||_e.vertexTangents!==Je||_e.morphTargets!==Ue||_e.morphNormals!==gt||_e.morphColors!==Ut||_e.toneMapping!==It||_e.morphTargetsCount!==en||!!_e.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ot=!0):(ot=!0,_e.__version=W.version);let wn=_e.currentProgram;ot===!0&&(wn=uo(W,z,q),C&&W.isNodeMaterial&&C.onUpdateProgram(W,wn,_e));let ei=!1,Ui=!1,Hr=!1;const xt=wn.getUniforms(),Ot=_e.uniforms;if(y.useProgram(wn.program)&&(ei=!0,Ui=!0,Hr=!0),W.id!==$&&($=W.id,Ui=!0),_e.needsLights){const Mt=V2(M.state.lightProbeGridArray,q);_e.lightProbeGrid!==Mt&&(_e.lightProbeGrid=Mt,Ui=!0)}if(ei||X!==A){y.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(k,"projectionMatrix",A.projectionMatrix),xt.setValue(k,"viewMatrix",A.matrixWorldInverse);const ki=xt.map.cameraPosition;ki!==void 0&&ki.setValue(k,yt.setFromMatrixPosition(A.matrixWorld)),D.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Ui=!0,Hr=!0)}if(_e.needsLights&&(bn.state.directionalShadowMap.length>0&&xt.setValue(k,"directionalShadowMap",bn.state.directionalShadowMap,Z),bn.state.spotShadowMap.length>0&&xt.setValue(k,"spotShadowMap",bn.state.spotShadowMap,Z),bn.state.pointShadowMap.length>0&&xt.setValue(k,"pointShadowMap",bn.state.pointShadowMap,Z)),q.isSkinnedMesh){xt.setOptional(k,q,"bindMatrix"),xt.setOptional(k,q,"bindMatrixInverse");const Mt=q.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),xt.setValue(k,"boneTexture",Mt.boneTexture,Z))}q.isBatchedMesh&&(xt.setOptional(k,q,"batchingTexture"),xt.setValue(k,"batchingTexture",q._matricesTexture,Z),xt.setOptional(k,q,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",q._indirectTexture,Z),xt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",q._colorsTexture,Z));const Oi=j.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&N.update(q,j,wn),(Ui||_e.receiveShadow!==q.receiveShadow)&&(_e.receiveShadow=q.receiveShadow,xt.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Ot.envMapIntensity.value=z.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=j_()),Ui){if(xt.setValue(k,"toneMappingExposure",R.toneMappingExposure),_e.needsLights&&W2(Ot,Hr),me&&W.fog===!0&&Ee.refreshFogUniforms(Ot,me),Ee.refreshMaterialUniforms(Ot,W,ee,ie,M.state.transmissionRenderTarget[A.id]),_e.needsLights&&_e.lightProbeGrid){const Mt=_e.lightProbeGrid;Ot.probesSH.value=Mt.texture,Ot.probesMin.value.copy(Mt.boundingBox.min),Ot.probesMax.value.copy(Mt.boundingBox.max),Ot.probesResolution.value.copy(Mt.resolution)}xa.upload(k,Jp(_e),Ot,Z)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xa.upload(k,Jp(_e),Ot,Z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xt.setValue(k,"center",q.center),xt.setValue(k,"modelViewMatrix",q.modelViewMatrix),xt.setValue(k,"normalMatrix",q.normalMatrix),xt.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){const Mt=W.uniformsGroups;for(let ki=0,Wr=Mt.length;ki<Wr;ki++){const Qp=Mt[ki];re.update(Qp,wn),re.bind(Qp,wn)}}return wn}function W2(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function q2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,z,j){const W=H.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),H.get(A.texture).__webglTexture=z,H.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const j=H.get(A);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,j=0){V=A,O=z,B=j;let W=null,q=!1,me=!1;if(A){const pe=H.get(A);if(pe.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(k.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(A.viewport),se.copy(A.scissor),Ce=A.scissorTest,y.viewport(ne),y.scissor(se),y.setScissorTest(Ce),$=-1;return}else if(pe.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(pe.__hasExternalTextures)Z.rebindTextures(A,H.get(A.texture).__webglTexture,H.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xe=A.depthTexture;if(pe.__boundDepthTexture!==Xe){if(Xe!==null&&H.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(me=!0);const Le=H.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?W=Le[z][j]:W=Le[z],q=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?W=H.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[j]:W=Le,ne.copy(A.viewport),se.copy(A.scissor),Ce=A.scissorTest}else ne.copy(ye).multiplyScalar(ee).floor(),se.copy(at).multiplyScalar(ee).floor(),Ce=Ne;if(j!==0&&(W=I),y.bindFramebuffer(k.FRAMEBUFFER,W)&&y.drawBuffers(A,W),y.viewport(ne),y.scissor(se),y.setScissorTest(Ce),q){const pe=H.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,j)}else if(me){const pe=z;for(let Re=0;Re<A.textures.length;Re++){const Le=H.get(A.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Le.__webglTexture,j,pe)}}else if(A!==null&&j!==0){const pe=H.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,j)}$=-1},this.readRenderTargetPixels=function(A,z,j,W,q,me,Se,pe=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){y.bindFramebuffer(k.FRAMEBUFFER,Re);try{const Le=A.textures[pe],Xe=Le.format,Je=Le.type;if(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe),!D.textureFormatReadable(Xe)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(Je)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&j>=0&&j<=A.height-q&&k.readPixels(z,j,W,q,he.convert(Xe),he.convert(Je),me)}finally{const Le=V!==null?H.get(V).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,z,j,W,q,me,Se,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=H.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re)if(z>=0&&z<=A.width-W&&j>=0&&j<=A.height-q){y.bindFramebuffer(k.FRAMEBUFFER,Re);const Le=A.textures[pe],Xe=Le.format,Je=Le.type;if(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pe),!D.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ue),k.bufferData(k.PIXEL_PACK_BUFFER,me.byteLength,k.STREAM_READ),k.readPixels(z,j,W,q,he.convert(Xe),he.convert(Je),0);const gt=V!==null?H.get(V).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,gt);const Ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rm(k,Ut,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,me),k.deleteBuffer(Ue),k.deleteSync(Ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,j=0){const W=Math.pow(2,-j),q=Math.floor(A.image.width*W),me=Math.floor(A.image.height*W),Se=z!==null?z.x:0,pe=z!==null?z.y:0;Z.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Se,pe,q,me),y.unbindTexture()},this.copyTextureToTexture=function(A,z,j=null,W=null,q=0,me=0){let Se,pe,Re,Le,Xe,Je,Ue,gt,Ut;const It=A.isCompressedTexture?A.mipmaps[me]:A.image;if(j!==null)Se=j.max.x-j.min.x,pe=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,Xe=j.min.y,Je=j.isBox3?j.min.z:0;else{const Ot=Math.pow(2,-q);Se=Math.floor(It.width*Ot),pe=Math.floor(It.height*Ot),A.isDataArrayTexture?Re=It.depth:A.isData3DTexture?Re=Math.floor(It.depth*Ot):Re=1,Le=0,Xe=0,Je=0}W!==null?(Ue=W.x,gt=W.y,Ut=W.z):(Ue=0,gt=0,Ut=0);const _t=he.convert(z.format),en=he.convert(z.type);let _e;z.isData3DTexture?(Z.setTexture3D(z,0),_e=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Z.setTexture2DArray(z,0),_e=k.TEXTURE_2D_ARRAY):(Z.setTexture2D(z,0),_e=k.TEXTURE_2D),y.activeTexture(k.TEXTURE0),y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),y.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);const bn=y.getParameter(k.UNPACK_ROW_LENGTH),ot=y.getParameter(k.UNPACK_IMAGE_HEIGHT),wn=y.getParameter(k.UNPACK_SKIP_PIXELS),ei=y.getParameter(k.UNPACK_SKIP_ROWS),Ui=y.getParameter(k.UNPACK_SKIP_IMAGES);y.pixelStorei(k.UNPACK_ROW_LENGTH,It.width),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It.height),y.pixelStorei(k.UNPACK_SKIP_PIXELS,Le),y.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);const Hr=A.isDataArrayTexture||A.isData3DTexture,xt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const Ot=H.get(A),Oi=H.get(z),Mt=H.get(Ot.__renderTarget),ki=H.get(Oi.__renderTarget);y.bindFramebuffer(k.READ_FRAMEBUFFER,Mt.__webglFramebuffer),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Wr=0;Wr<Re;Wr++)Hr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(A).__webglTexture,q,Je+Wr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(z).__webglTexture,me,Ut+Wr)),k.blitFramebuffer(Le,Xe,Se,pe,Ue,gt,Se,pe,k.DEPTH_BUFFER_BIT,k.NEAREST);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||H.has(A)){const Ot=H.get(A),Oi=H.get(z);y.bindFramebuffer(k.READ_FRAMEBUFFER,U),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let Mt=0;Mt<Re;Mt++)Hr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.__webglTexture,q,Je+Mt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ot.__webglTexture,q),xt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oi.__webglTexture,me,Ut+Mt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oi.__webglTexture,me),q!==0?k.blitFramebuffer(Le,Xe,Se,pe,Ue,gt,Se,pe,k.COLOR_BUFFER_BIT,k.NEAREST):xt?k.copyTexSubImage3D(_e,me,Ue,gt,Ut+Mt,Le,Xe,Se,pe):k.copyTexSubImage2D(_e,me,Ue,gt,Le,Xe,Se,pe);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(_e,me,Ue,gt,Ut,Se,pe,Re,_t,en,It.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(_e,me,Ue,gt,Ut,Se,pe,Re,_t,It.data):k.texSubImage3D(_e,me,Ue,gt,Ut,Se,pe,Re,_t,en,It):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,me,Ue,gt,Se,pe,_t,en,It.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,me,Ue,gt,It.width,It.height,_t,It.data):k.texSubImage2D(k.TEXTURE_2D,me,Ue,gt,Se,pe,_t,en,It);y.pixelStorei(k.UNPACK_ROW_LENGTH,bn),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),y.pixelStorei(k.UNPACK_SKIP_PIXELS,wn),y.pixelStorei(k.UNPACK_SKIP_ROWS,ei),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Ui),me===0&&z.generateMipmaps&&k.generateMipmap(_e),y.unbindTexture()},this.initRenderTarget=function(A){H.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),y.unbindTexture()},this.resetState=function(){O=0,B=0,V=null,y.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function md(n){let e=0,t=0,i=0;for(let s=380;s<=780;s+=5){const a=(c,l,u)=>Math.exp(-.5*((s-c)*(s<c?l:u))**2),o=(550/s)**5/Math.expm1(14387770/(s*n));e+=o*(.362*a(442,.0624,.0374)+1.056*a(599.8,.0264,.0323)-.065*a(501.1,.049,.0382)),t+=o*(.821*a(568.8,.0213,.0247)+.286*a(530.9,.0613,.0322)),i+=o*(1.217*a(437,.0845,.0278)+.681*a(459,.0385,.0725))}const r=new be(Math.max(0,3.2406*e-1.5372*t-.4986*i),Math.max(0,-.9689*e+1.8758*t+.0415*i),Math.max(0,.0557*e-.204*t+1.057*i));return r.multiplyScalar(1/Math.max(r.r,r.g,r.b))}function gd(n,e,t){if(n<=0||e<=0||t>=n+e)return 1;if(t<=Math.abs(n-e))return Math.max(0,1-(e/n)**2);const i=n*n,r=e*e,s=t*t,a=l=>Math.acos(Math.max(-1,Math.min(1,l))),o=i*a((s+i-r)/(2*n*t))+r*a((s+r-i)/(2*e*t)),c=.5*Math.sqrt(Math.max(0,4*s*i-(s+i-r)**2));return Math.max(0,1-(o-c)/(Math.PI*i))}function bd(n,e,t,i){const r=n.dot(t);if(r<=0)return 1;const s=n.lengthSq(),a=Math.asin(Math.min(1,e/Math.sqrt(s))),o=Math.sqrt(Math.max(0,s-r*r));return gd(i,a,Math.atan2(o,r))}function Z_(n,e,t,i,r){n.updateWorldMatrix(!0,!0);const s=new P,a=new Set;n.traverseVisible(o=>{if(!(o instanceof Ye))return;const c=o.geometry.getAttribute("position"),l=new Uint8Array(c.count);for(let u=0;u<l.length;u++)s.fromBufferAttribute(c,u).applyMatrix4(o.matrixWorld),s.subVectors(e,s),l[u]=Math.round(255*bd(s,t,i,r));o.geometry.setAttribute("solarExposure",new zt(l,1,!0));for(const u of Array.isArray(o.material)?o.material:[o.material])u instanceof cs&&a.add(u)});for(const o of a)o.onBeforeCompile=c=>{c.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),c.fragmentShader=`varying float vSolarExposure;
`+c.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},o.needsUpdate=!0}function J_(n,e,t,i,r,s,a){const o=new ac(64,{type:1016}),c=new Uu(s,a,o),l=e.background,u=e.backgroundIntensity,d=new Map;try{e.background=r,e.backgroundIntensity=.8,c.position.copy(i),c.update(n,e),t.traverse(h=>{if(h instanceof Ye)for(const f of Array.isArray(h.material)?h.material:[h.material])f instanceof cs&&d.set(f,f.envMap)});for(const h of d.keys())h.envMap=o.texture,h.needsUpdate=!0}catch(h){throw o.dispose(),h}finally{e.background=l,e.backgroundIntensity=u}return()=>{for(const[h,f]of d)h.envMap=f,h.needsUpdate=!0;o.dispose()}}const Y_={GateScramblers:"#e7cb83",WeaponsSystems:"#f6a78e",Deflectors:"#72d0b4",EnergyShields:"#89c9ff",EnergyFieldModules:"#afa1ff",PlasmaModules:"#f3a1e1",Metals:"#ffcc72",Volatiles:"#82eaff",Fissiles:"#c4f15a",Crystals:"#e0b1ff"},Q_={Armory:"#cb7759",Foundry:"#8fb3a8",Assembler:"#c8a7c7",Shipyard:"#faf3ec",Mine:"#44989f",Refinery:"#de912f",Extractor:"#ad75d0",Harvester:"#839828",Artillery:"#ec8aa6",Gate:"#d8bd82",ShieldGenerator:"#59bbf3"},vd="#869199",ex="#bbbbb4",tx=["#438dff","#ff514a","#0dce84","#fa47b3","#1aea00","#00ffb6","#d04eff","#00b600","#ff82ff","#9c9cff","#b6eab6","#ffb6b6","#00d0d0","#00b69c","#82d01a","#68ff68","#9cd082","#689cd0","#b6d0ff","#ff8268","#82b668","#ff4eea","#d082ff","#d09c82","#4eead0","#ffd0ea","#b69cd0","#9c9c68","#ead000","#ea6800","#b69c00","#4e9c68","#b6829c","#00ea82","#ea6882","#eab682","#8282ea","#ff9cd0","#d068b6","#eab634","#00b668","#00d000","#00ffff","#ea82d0","#ff9c4e","#82b600","#d0d09c","#82d0b6","#82d0ea","#68b6b6","#9cb6ff","#ffd0b6","#82ea9c","#9cea00","#ff9c9c","#b68234","#ffb6ea","#b6d000","#b668ff","#d09cff","#b6b668","#d082b6","#009cea","#ff68d0","#ff8200","#d0d068","#00d0ff","#00b6d0","#d068ea","#9c82b6","#689cff","#ff9cff"];function Fn(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}function qt(n){let e=n>>>0;return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function dc(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,r])=>e.indexOf(+i)===-1).map(([i,r])=>r)}function _d(n,e="|"){return n.map(t=>Td(t)).join(e)}function hc(n,e){return typeof e=="bigint"?e.toString():e}class nx{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function fc(n){return new nx(n)}function ix(n){return n==null}function pc(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function rx(n,e){const t=n/e,i=Math.round(t),r=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<r?0:t-i}function wi(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function xd(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function li(n){return xd(n._zod.def)??n._zod.def.shape}function yd(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return wi(this,e,i),i},enumerable:!0,configurable:!0})}function Sd(n,e,t){e in n?wi(n,e,t):n[e]=t}function ji(n,e,t,i){const r=li(e);for(const s of t){const a=Object.getOwnPropertyDescriptor(r,s);a.enumerable&&(a.get?yd(n,s,()=>{const o=e._zod.def.shape[s];return i?i(o,s):o}):Sd(n,s,i?i(a.value,s):a.value))}}function sx(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?yd(n,t,()=>e[t]):Sd(n,t,i.value))}}function mn(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function ax(n){return JSON.stringify(n)}function ox(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Md="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function Sa(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const cx=fc(()=>{if(_n.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function Ir(n){if(Sa(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(Sa(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function wd(n){return Ir(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const lx=new Set(["string","number","symbol"]);function Nr(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ti(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function De(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function Td(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function ux(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const Ed={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},dx={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function hx(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return ji(s,n,Ma(n,e)),Ti(n,mn(t,{shape:s,checks:[]}))}function Ma(n,e){const t=li(n),i=[];for(const r of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,r)?.enumerable)throw new Error(`Unrecognized key: "${String(r)}"`);e[r]&&i.push(r)}return i}function fx(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Ma(n,e)),a={};return ji(a,n,Reflect.ownKeys(li(n)).filter(o=>!s.has(o))),Ti(n,mn(t,{shape:a,checks:[]}))}function px(n,e){if(!Ir(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const r=li(n);for(const s of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(r,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Ti(n,mn(n._zod.def,{shape:Ad(n,e)}))}function Ad(n,e){const t={};return ji(t,n,Reflect.ownKeys(li(n))),sx(t,e),t}function mx(n,e){if(!Ir(e))throw new Error("Invalid input to safeExtend: expected a plain object");return Ti(n,mn(n._zod.def,{shape:Ad(n,e)}))}function gx(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};ji(t,n,Reflect.ownKeys(li(n))),ji(t,e,Reflect.ownKeys(li(e)));const i=mn(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return Ti(n,i)}function Rd(n,e,t,i="partial"){const s=e._zod.def.checks;if(s&&s.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const o=t?new Set(Ma(e,t)):void 0,c={};return ji(c,e,Reflect.ownKeys(li(e)),n&&((l,u)=>o&&!o.has(u)?l:new n({type:"optional",innerType:l}))),Ti(e,mn(e._zod.def,{shape:c,checks:[]}))}function bx(n,e,t){const i=t?new Set(Ma(e,t)):void 0,r={};return ji(r,e,Reflect.ownKeys(li(e)),(s,a)=>i&&!i.has(a)?s:new n({type:"nonoptional",innerType:s})),Ti(e,mn(e._zod.def,{shape:r}))}function Ln(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function vx(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function Ei(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function ms(n){return typeof n=="string"?n:n?.message}function Cd(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const r=i.maximum??i.length??i.size;r>=0&&e.push([r,t])}return e}function mc(n,e,t){var i;for(let r=e;r<n.length;r++)(i=n[r]).schema??(i.schema=t)}function Ai(n,e,t){var i;const r=n.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const s=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,a=n.message?n.message:ms(n.inst?._zod.def?.error?.(n))??ms(s?.(n))??ms(e?.error?.(n))??ms(t.customError?.(n))??ms(t.localeError?.(n))??"Invalid input",o={};for(const c of Object.keys(n))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(o[c]=n[c]);return o.path??(o.path=[]),o.message=a,e?.reportInput&&(o.input=n.input),o}const _x=/[\uD800-\uDBFF]/;function gc(n){const e=n.length;if(!_x.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function bc(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function xx(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function gs(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function yx(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):Sx(n,t,i.value)}}function Ri(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function Pd(n,e,t){return Ri(n,e,t,!1)}function Dd(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return Ri(this,t,i(this))},set(r){Ri(this,t,r)}})}return e}function Sx(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:Ri(this,e,t.bind(this))},set(i){Ri(this,e,i)}})}function Mx(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let vc,Ci=!1;const wx={configurable:!0,get(){Ci=!0}};function dt(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&vc!==n._zod){vc=void 0;return}vc=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,wx);const r=Ci;Ci=!1;try{const s=t(this);return Ci?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s}),Ci=Ci||r,s}catch(s){throw delete this[e],Ci=Ci||r,s}},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r})}})}function Tx(n,e,t,i){const r=Mx(n,e);r&&Object.defineProperty(r,e,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,s),s.value=t(this),Object.defineProperty(this,e,s),s.value},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:s})}})}const Ex="~constantCatch";function Ax(n){const e=()=>n;return e[Ex]=!0,e}var Fd;const _c={value:void 0,enumerable:!1};let Ld="captureStackTrace"in Error?Error:null;function Rx(n){const e=Ld;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return Ld=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function Y(n,e,t,i){const r={};function s(h){this.def=h,this.constr=d,this.traits=new Set}s.prototype=r;const a=t,o=a&&new WeakSet;function c(h,f){if(h._zod){if(h._zod.traits.has(n))return}else{_c.value=new s(f);try{Object.defineProperty(h,"_zod",_c)}finally{_c.value=void 0}}if(h._zod.traits.add(n),e(h,f),o){const b=Object.getPrototypeOf(h),p=h._zod.constr.prototype;let m=b;for(;m&&m!==p;)m=Object.getPrototypeOf(m);const _=m??b;o.has(_)||(o.add(_),yx(_,a))}const g=d.prototype;for(const b in g)Object.prototype.hasOwnProperty.call(g,b)&&(b in h||(h[b]=g[b].bind(h)))}const l=i?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:n});function d(h){const f=i?.Parent?Rx(u):this;c(f,h);const g=f._zod.deferred;if(g){for(const p of g)p();f._zod.deferred=void 0}const b=globalThis.__zod_globalConfig?.postProcessor;return b&&b(f),f}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:h=>i?.Parent&&h instanceof i.Parent?!0:h?._zod?.traits?.has(n)}),Object.defineProperty(d,"name",{value:n}),d}class Ki extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Id extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(Fd=globalThis).__zod_globalConfig??(Fd.__zod_globalConfig={});const _n=globalThis.__zod_globalConfig;function qn(n){return n&&Object.assign(_n,n),_n}function Cx(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,hc,2)),n.message}function Px(n){this._zod.message=n}const Dx={get:Cx,set:Px,enumerable:!0,configurable:!0},xc={value:void 0,enumerable:!1},Nd=new WeakSet([Object.prototype,Error.prototype]),Fx=Y("$ZodError",(n,e)=>{n.name="$ZodError",xc.value=e,Object.defineProperty(n,"issues",xc),xc.value=void 0,Object.defineProperty(n,"message",Dx);const t=Object.getPrototypeOf(n);Nd.has(t)||(Nd.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))});function Lx(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function Ix(n,e=t=>t.message){const t={},i=[];for(const r of n.issues)r.path.length>0?Lx(t,r.path[0],()=>[]).push(e(r)):i.push(e(r));return{formErrors:i,fieldErrors:t}}function Nx(n,e=t=>t.message){const t={_errors:[]},i=(r,s=[])=>{for(const a of r.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(o=>i({issues:o},[...s,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...s,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...s,...a.path]);else{const o=[...s,...a.path];if(o.length===0)t._errors.push(e(a));else{let c=t,l=0;for(;l<o.length;){const u=o[l],d=l===o.length-1;if(u==="_errors"){d&&c._errors.push(e(a)),l++;continue}Object.prototype.hasOwnProperty.call(c,u)||Object.defineProperty(c,u,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const h=c[u];d&&h._errors.push(e(a)),c=h,l++}}}};return i(n),t}function wa(n,e){return{callee:e?.callee??n,Err:e?.Err}}const yc=n=>{const e=(t,i,r,s)=>{const a=r?{...r,async:!1}:{async:!1},o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise)throw new Ki;if(o.issues.length){const c=new(s?.Err??n)(o.issues.map(l=>Ai(l,a,qn())));throw Md(c,s?.callee??e),c}return o.value};return e},Sc=n=>{const e=async(t,i,r,s)=>{const a=r?{...r,async:!0}:{async:!0};let o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise&&(o=await o),o.issues.length){const c=new(s?.Err??n)(o.issues.map(l=>Ai(l,a,qn())));throw Md(c,s?.callee??e),c}return o.value};return e},Mc=n=>(e,t,i)=>{const r=i?{...i,async:!1}:{async:!1},s=e._zod.run({value:t,issues:[]},r);if(s instanceof Promise)throw new Ki;return s.issues.length?Ud(n,s.issues,r):{success:!0,data:s.value}};function Ud(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(r=>Ai(r,t,qn()))),e=void 0,t=void 0),i},set error(r){i=r,e=void 0,t=void 0}}}const wc=n=>async(e,t,i)=>{const r=i?{...i,async:!0}:{async:!0};let s=e._zod.run({value:t,issues:[]},r);return s instanceof Promise&&(s=await s),s.issues.length?Ud(n,s.issues,r):{success:!0,data:s.value}},Ux=Symbol.for("zod.compile.invalid"),Ox=Symbol.for("zod.compile.fallback"),kx=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==Ux)return!0;if(i.definite===!0&&t===void 0)return!1}return zx(n,e,t)});function zx(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=n._zod.bag.fallbackRun;let s;if(r?(i[Ox]=!0,s=r({value:e,issues:[]},i)):s=n._zod.run({value:e,issues:[]},i),s instanceof Promise)throw new Ki;return s.issues.length===0}const Bx=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let r=n._zod.run({value:e,issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},Gx=n=>{const e=yc(n),t=(i,r,s,a)=>{const o=s?{...s,direction:"backward"}:{direction:"backward"};return e(i,r,o,wa(t,a))};return t},Vx=n=>{const e=yc(n),t=(i,r,s,a)=>e(i,r,s,wa(t,a));return t},Hx=n=>{const e=Sc(n),t=async(i,r,s,a)=>{const o=s?{...s,direction:"backward"}:{direction:"backward"};return await e(i,r,o,wa(t,a))};return t},Wx=n=>{const e=Sc(n),t=async(i,r,s,a)=>await e(i,r,s,wa(t,a));return t},qx=n=>(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return Mc(n)(e,t,r)},$x=n=>(e,t,i)=>Mc(n)(e,t,i),Xx=n=>async(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return wc(n)(e,t,r)},jx=n=>async(e,t,i)=>wc(n)(e,t,i),Kx=/^[cC][0-9a-z]{6,}$/,Zx=/^[0-9a-z]+$/,Jx=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Yx=/^[0-9a-vA-V]{20}$/,Qx=/^[A-Za-z0-9]{27}$/,ey=/^[a-zA-Z0-9_-]{21}$/;function ty(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const ny=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,iy=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Od=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,ry=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,sy="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function ay(){return new RegExp(sy,"u")}const oy=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,cy=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,ly=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,uy=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,dy=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,hy=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,fy=/^https?$/,py=/^\+[1-9]\d{6,14}$/,kd="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function my(n){return new RegExp(`^${n}$`)}const gy=my(kd);function Tc(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function by(n){return new RegExp(`^${Tc(n)}$`)}function vy(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${Tc({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${Tc({precision:n.precision})}`:t;return new RegExp(`^${kd}T(?:${i})$`)}const _y=/^[\s\S]{0,}$/,xy=/^-?\d+$/,Ec=/^-?\d+(?:\.\d+)?$/,yy=/^(?:true|false)$/i,Sy=/^[^A-Z]*$/,My=/^[^a-z]*$/,ln=Y("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),Ac=n=>{const e=n.value;return!ix(e)&&e.length!==void 0},Ta={number:"number",bigint:"bigint",object:"date"},zd=Y("$ZodCheckLessThan",(n,e)=>{ln.init(n,e);const t=Ta[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:Ta[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Bd=Y("$ZodCheckGreaterThan",(n,e)=>{ln.init(n,e);const t=Ta[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:Ta[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),wy=Y("$ZodCheckMultipleOf",(n,e)=>{ln.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):rx(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),Ty=Y("$ZodCheckNumberFormat",(n,e)=>{ln.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[r,s]=Ed[e.format];n._zod.check=a=>{const o=a.value;if(t){if(!Number.isInteger(o)){a.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:o,inst:n});return}if(!Number.isSafeInteger(o)){o>0?a.issues.push({input:o,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):a.issues.push({input:o,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}o<r&&a.issues.push({origin:"number",input:o,code:"too_small",minimum:r,inclusive:!0,inst:n,continue:!e.abort}),o>s&&a.issues.push({origin:"number",input:o,code:"too_big",maximum:s,inclusive:!0,inst:n,continue:!e.abort})}}),Ey=Y("$ZodCheckMaxLength",(n,e)=>{var t;ln.init(n,e),(t=n._zod.def).when??(t.when=Ac),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>e.maximum?gc(r):s)<=e.maximum)return;const o=bc(r);i.issues.push({origin:o,code:"too_big",maximum:e.maximum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),Ay=Y("$ZodCheckMinLength",(n,e)=>{var t;ln.init(n,e),(t=n._zod.def).when??(t.when=Ac),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>=e.minimum&&s<e.minimum*2?gc(r):s)>=e.minimum)return;const o=bc(r);i.issues.push({origin:o,code:"too_small",minimum:e.minimum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),Ry=Y("$ZodCheckLengthEquals",(n,e)=>{var t;ln.init(n,e),(t=n._zod.def).when??(t.when=Ac),n._zod.check=i=>{const r=i.value,s=r.length,a=typeof r=="string"&&s>=e.length&&s<=e.length*2?gc(r):s;if(a===e.length)return;const o=bc(r),c=a>e.length;i.issues.push({origin:o,...c?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),Ea=Y("$ZodCheckStringFormat",(n,e)=>{var t,i;ln.init(n,e),e.pattern?(t=n._zod).check??(t.check=r=>{e.pattern.lastIndex=0,!e.pattern.test(r.value)&&r.issues.push({origin:"string",code:"invalid_format",format:e.format,input:r.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),Cy=Y("$ZodCheckRegex",(n,e)=>{Ea.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),Py=Y("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=Sy),Ea.init(n,e)}),Dy=Y("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=My),Ea.init(n,e)}),Fy=Y("$ZodCheckIncludes",(n,e)=>{ln.init(n,e);const t=Nr(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=r=>{r.value.includes(e.includes,e.position)||r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:r.value,inst:n,continue:!e.abort})}}),Ly=Y("$ZodCheckStartsWith",(n,e)=>{ln.init(n,e);const t=new RegExp(`^${Nr(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),Iy=Y("$ZodCheckEndsWith",(n,e)=>{ln.init(n,e);const t=new RegExp(`.*${Nr(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),Ny=Y("$ZodCheckOverwrite",(n,e)=>{ln.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class Uy{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),s=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*2)+a);for(const a of s)this.content.push(a)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Oy={major:4,minor:6,patch:7},Tt=Y("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=Oy;const i=n._zod.def.checks,r=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const s of r)for(const a of s._zod.onattach)a(n);if(r.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const s=(o,c,l)=>{if(o.memo)return o;let u=Ln(o),d;for(const h of c){if(h._zod.def.when){if(vx(o)||!h._zod.def.when(o))continue}else if(u)continue;const f=o.issues.length,g=h._zod.check(o);if(g instanceof Promise&&l?.async===!1)throw new Ki;if(d||g instanceof Promise)d=(d??Promise.resolve()).then(async()=>{await g,o.issues.length!==f&&(mc(o.issues,f,n),u||(u=Ln(o,f)))});else{if(o.issues.length===f)continue;mc(o.issues,f,n),u||(u=Ln(o,f))}}return d?d.then(()=>o):o},a=(o,c,l)=>{if(Ln(o))return o.aborted=!0,o;const u=s(c,r,l);if(u instanceof Promise){if(l.async===!1)throw new Ki;return u.then(d=>n._zod.parse(d,l))}return n._zod.parse(u,l)};n._zod.run=(o,c)=>{if(c.skipChecks)return n._zod.parse(o,c);if(c.direction==="backward"){const u=n._zod.parse({value:o.value,issues:[]},{...c,skipChecks:!0});return u instanceof Promise?u.then(d=>a(d,o,c)):a(u,o,c)}const l=n._zod.parse(o,c);if(l instanceof Promise){if(c.async===!1)throw new Ki;return l.then(u=>s(u,r,c))}return s(l,r,c)}}},{get"~standard"(){return Pd(this,"~standard",Vd(this))},set"~standard"(n){Ri(this,"~standard",n)}}),Gd=(n,e)=>n.issues.length?{issues:n.issues.map(t=>Ai(t,e,qn()))}:{value:n.value};async function ky(n,e){const t={async:!0};return Gd(await n._zod.run({value:e,issues:[]},t),t)}function Vd(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return Gd(i,t)}catch{}return ky(n,e)},vendor:"zod",version:1}}const Rc=Y("$ZodString",(n,e)=>{Tt.init(n,e),n._zod.pattern=e.pattern??_y,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),Ct=Y("$ZodStringFormat",(n,e)=>{Ea.init(n,e),Rc.init(n,e)}),zy=Y("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=iy),Ct.init(n,e)}),By=Y("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=Od(i))}else e.pattern??(e.pattern=Od());Ct.init(n,e)}),Gy=Y("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=ry),Ct.init(n,e)}),Hd=1,Aa=2;function Wd(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function Vy(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?Wd(n)||Aa:Hy(n,e)}function Hy(n,e){if(!e.normalize&&e.protocol?.source===fy.source&&!/^https?:\/\//i.test(n))return Hd;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??Aa}return new URL(n)}catch{return Aa}}const Wy=/[\t\n\r]/g;function qd(n){return n.replace(Wy,"")}function qy(n,e){return e.lastIndex=0,e.test(n.hostname)}function $y(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const Xy=Y("$ZodURL",(n,e)=>{Ct.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),r=Vy(i,e);if(r===Hd){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(r===Aa){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(r===!0){t.value=qd(i);return}e.hostname&&!qy(r,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!$y(r,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?r.href:qd(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),jy=Y("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=ay()),Ct.init(n,e)}),Ky=Y("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?ey:ty(e.length)),Ct.init(n,e)}),Zy=Y("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=Kx),Ct.init(n,e)}),Jy=Y("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=Zx),Ct.init(n,e)}),Yy=Y("$ZodULID",(n,e)=>{e.pattern??(e.pattern=Jx),Ct.init(n,e)}),Qy=Y("$ZodXID",(n,e)=>{e.pattern??(e.pattern=Yx),Ct.init(n,e)}),eS=Y("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=Qx),Ct.init(n,e)}),tS=Y("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=vy(e)),Ct.init(n,e)}),nS=Y("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=gy),Ct.init(n,e)}),iS=Y("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=by(e)),Ct.init(n,e)}),rS=Y("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=ny),Ct.init(n,e)}),sS=Y("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=oy),Ct.init(n,e)}),aS=/^[0-9a-fA-F:.]+$/;function $d(n){return aS.test(n)?Wd(`http://[${n}]`):!1}const oS=Y("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=cy),Ct.init(n,e),n._zod.check=t=>{$d(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),cS=Y("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=ly),Ct.init(n,e)});function lS(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const r=Number(i);return`${r}`!==i||r<0||r>128?!1:$d(t)}const uS=Y("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=uy),Ct.init(n,e),n._zod.check=t=>{lS(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function Xd(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const jd=/^[0-9a-zA-Z+/]*={0,2}$/,dS=Y("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=jd),Ct.init(n,e),n._zod.check=t=>{Xd(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),Cc=/^[A-Za-z0-9_-]*$/;function hS(n){if(!Cc.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return Xd(t)}const fS=Y("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=Cc),Ct.init(n,e),n._zod.check=t=>{hS(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),pS=Y("$ZodE164",(n,e)=>{e.pattern??(e.pattern=py),Ct.init(n,e)});function mS(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||e&&(!("alg"in r)||r.alg!==e))}catch{return!1}}const gS=Y("$ZodJWT",(n,e)=>{Ct.init(n,e),n._zod.check=t=>{mS(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),Kd=Y("$ZodNumber",(n,e)=>{Tt.init(n,e),n._zod.pattern=Ec,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const r=t.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return t;const s=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:r,inst:n,...s?{received:s}:{}}),t}}),bS=Y("$ZodNumberFormat",(n,e)=>{Ty.init(n,e),Kd.init(n,e)}),vS=Y("$ZodBoolean",(n,e)=>{Tt.init(n,e),n._zod.pattern=yy,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=!!t.value}catch{}const r=t.value;return typeof r=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:n}),t}}),_S=Y("$ZodUnknown",(n,e)=>{Tt.init(n,e),n._zod.parse=t=>t}),xS=Y("$ZodNever",(n,e)=>{Tt.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function yS(n,e){const t=Cd(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(s=>s[0])),r=n._zod.parse;n._zod.parse=(s,a)=>{const o=e(s.value);if(o>i&&!a?.skipChecks&&a?.direction!=="backward"){for(const[c,l]of Cd(n._zod.def.checks))if(o>c&&l._zod.def.when(s)){const u=s.issues.length;return l._zod.check(s),s.issues[u].continue=!1,mc(s.issues,u,n),s}}return r(s,a)}}const SS=n=>Array.isArray(n)?n.length:-1;function Zd(n,e,t){n.issues.length&&e.issues.push(...Ei(t,n.issues)),e.value[t]=n.value}const MS=Y("$ZodArray",(n,e)=>{Tt.init(n,e);const t=_n.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Array.isArray(s))return i.issues.push({expected:"array",code:"invalid_type",input:s,inst:n}),i;i.value=t?t.alloc(n,i,Array(s.length),r):Array(s.length);const a=[],o=r?.abortEarly;for(let c=0;c<s.length;c++){const l=s[c],u=e.element._zod.run({value:l,issues:[]},r);if(u instanceof Promise)a.push(u.then(d=>Zd(d,i,c)));else if(Zd(u,i,c),o&&u.issues.length!==0&&Ln(u))break}return a.length?Promise.all(a).then(()=>i):i},yS(n,SS)});function Ra(n,e,t,i,r,s){const a=t in i,o=s==="optional";if(!(!a&&o&&r==="optional")){if(n.issues.length){if(r!==void 0&&o&&!a)return;e.issues.push(...Ei(t,n.issues))}if(!a&&r===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(a||r==="defaulted"&&!o)&&(e.value[t]=void 0):e.value[t]=n.value}}const wS=[];function Jd(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:wS,r=i.length?[...e,...i]:e;for(const a of r)if(!n.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);const s=ux(n.shape);return{...n,allKeys:r,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(s)}}function Yd(n,e,t,i,r,s,a){const o=[],c=r.keySet,l=r.catchall._zod,u=l.def.type,d=l.optin,h=l.optout;let f=0;for(const g in e){if(a&&t.issues.length!==f){if(Ln(t,f))break;f=t.issues.length}if(c.has(g))continue;if(g==="__proto__"){u==="never"&&o.push(g);continue}if(u==="never"){o.push(g);continue}const b=l.run({value:e[g],issues:[]},i);b instanceof Promise?n.push(b.then(p=>Ra(p,t,g,e,d,h))):Ra(b,t,g,e,d,h)}return o.length&&t.issues.push({code:"unrecognized_keys",keys:o,input:e,inst:s,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const TS=Y("$ZodObject",(n,e)=>{Tt.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const l=()=>{const u={...i};return Object.defineProperty(e,"shape",{value:u}),l.raw=u,u};l.raw=i,Object.defineProperty(e,"shape",{get:l})}const r=fc(()=>Jd(e));dt(n,"propValues",l=>{const u=l.def.shape,d={};for(const h in u){const f=u[h]._zod;if(f.values){Object.prototype.hasOwnProperty.call(d,h)||wi(d,h,new Set);for(const g of f.values)d[h].add(g);f.optin!==void 0&&d[h].add(void 0)}}return d});const s=Sa,a=e.catchall;let o;const c=_n.memoizer;c?.attach(n),n._zod.parse=(l,u)=>{o??(o=r.value);const d=l.value;if(!s(d))return l.issues.push({expected:"object",code:"invalid_type",input:d,inst:n}),l;l.value=c?c.alloc(n,l,{},u):{};const h=[],f=o.shape,g=u?.abortEarly;let b=l.issues.length;for(const p of o.allKeys){if(g&&l.issues.length!==b){if(Ln(l,b))break;b=l.issues.length}if(p==="__proto__")continue;const m=f[p],_=m._zod.optin,T=m._zod.optout,x=m._zod.run({value:d[p],issues:[]},u);x instanceof Promise?h.push(x.then(S=>Ra(S,l,p,d,_,T))):Ra(x,l,p,d,_,T)}return a?Yd(h,d,l,u,r.value,n,g===!0):h.length?Promise.all(h).then(()=>l):l}}),ES=Y("$ZodObjectJIT",(n,e)=>{TS.init(n,e);const t=n._zod.parse,i=fc(()=>Jd(e)),r=_n.memoizer,s=f=>{const g=i.value,b=g.symbolKeys,p=new Uy(["payload","ctx"],{shape:f,inst:n,memo:r,syms:b}),m=S=>`shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`,_=(S,M)=>`
          let ${S}_ab = false;
          for (let i = 0; i < ${S}.issues.length; i++) {
            const iss = ${S}.issues[i];
            iss.path = iss.path ? [${M}, ...iss.path] : [${M}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${S}_ab = true;
          }
          if (${S}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;p.write("const input = payload.value;");const T=Object.create(null);let x=0;for(const S of g.allKeys)T[S]=`key_${x++}`;p.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const S of g.allKeys){if(S==="__proto__")continue;const M=T[S],E=typeof S=="symbol"?`syms[${b.indexOf(S)}]`:ax(S),v=`${E} in input`,w=f[S],R=w?._zod?.optin,F=R!==void 0,C=w?._zod?.optout==="optional";if(p.write(`const ${M} = ${m(E)};`),F&&C){const I=R==="optional"?`${M}_present`:`${M}.value !== undefined || ${M}_present`;p.write(`
        const ${M}_present = ${v};
        if (!${M}.issues.length || ${M}_present) {
          if (${M}.issues.length) {${_(M,E)}
          }

          if (${I}) {
            newResult[${E}] = ${M}.value;
          }
        }

      `)}else F?(p.write(`
        if (${M}.issues.length) {${_(M,E)}
        }
      `),R==="defaulted"?p.write(`newResult[${E}] = ${M}.value;`):p.write(`
        if (${M}.value !== undefined || ${v}) {
          newResult[${E}] = ${M}.value;
        }
      `)):p.write(`
        const ${M}_present = ${v};
        if (${M}.issues.length) {${_(M,E)}
        }
        if (!${M}_present && !${M}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${E}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${M}_present) {
          newResult[${E}] = ${M}.value;
        }

      `)}return p.write("payload.value = newResult;"),p.write("return payload;"),p.compile()};let a;const o=Sa,c=!_n.jitless,u=c&&cx.value,d=e.catchall;let h;n._zod.parse=(f,g)=>{h??(h=i.value);const b=f.value;return o(b)?c&&u&&g?.async===!1&&g.jitless!==!0?(a||(a=s(e.shape)),f=a(f,g),d?Yd([],b,f,g,h,n,g?.abortEarly===!0):f):t(f,g):(f.issues.push({expected:"object",code:"invalid_type",input:b,inst:n}),f)}});function Qd(n,e,t,i){for(const s of n)if(s.issues.length===0)return e.value=s.value,e;const r=n.filter(s=>!Ln(s));return r.length===1?(e.value=r[0].value,r[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(s=>s.issues.map(a=>Ai(a,i,qn())))}),e)}const AS=Y("$ZodUnion",(n,e)=>{Tt.init(n,e),dt(n,"optin",i=>i.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),dt(n,"optout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),dt(n,"values",i=>{if(i.def.options.every(r=>r._zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),dt(n,"pattern",i=>{if(i.def.options.every(r=>r._zod.pattern)){const r=i.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${r.map(s=>pc(s.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,r)=>{if(t)return t(i,r);let s=!1;const a=[];for(const o of e.options){const c=o._zod.run({value:i.value,issues:[]},r);if(c instanceof Promise)a.push(c),s=!0;else{if(c.issues.length===0)return c;a.push(c)}}return s?Promise.all(a).then(o=>Qd(o,i,n,r)):Qd(a,i,n,r)}}),RS=Y("$ZodIntersection",(n,e)=>{Tt.init(n,e),n._zod.parse=(t,i)=>{const r=t.value,s=e.left._zod.run({value:r,issues:[]},i),a=e.right._zod.run({value:r,issues:[]},i);return s instanceof Promise||a instanceof Promise?Promise.all([s,a]).then(([c,l])=>eh(t,c,l)):eh(t,s,a)}});function Pc(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(Ir(n)&&Ir(e)){const t=Object.keys(e),i=Object.keys(n).filter(s=>t.indexOf(s)!==-1),r={...n,...e};Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(const s of i){if(s==="__proto__")continue;const a=Pc(n[s],e[s]);if(!a.valid)return{valid:!1,mergeErrorPath:[s,...a.mergeErrorPath]};r[s]=a.data}return{valid:!0,data:r}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const r=n[i],s=e[i],a=Pc(r,s);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function eh(n,e,t){const i=new Map;let r;const s=new Map,a=(l,u)=>{let d;if(l.code==="unrecognized_keys"&&!l.path?.length)r??(r=l),d=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){const h=String(l.path[0]);s.has(h)||s.set(h,l),d=[h]}else return!1;for(const h of d)i.has(h)||i.set(h,{}),i.get(h)[u]=!0;return!0};for(const l of e.issues)a(l,"l")||n.issues.push(l);for(const l of t.issues)a(l,"r")||n.issues.push(l);const o=[...i].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(o.length){const l=r?o.filter(u=>r.keys.includes(u)):[];l.length&&n.issues.push({...r,keys:l});for(const u of o)!l.includes(u)&&s.has(u)&&n.issues.push(s.get(u))}const c=Pc(e.value,t.value);if(!c.valid){if(Ln(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return n.value=c.data,n}const CS=Y("$ZodTuple",(n,e)=>{Tt.init(n,e);const t=e.items,i=_n.memoizer;i?.attach(n),n._zod.parse=(r,s)=>{const a=r.value;if(!Array.isArray(a))return r.issues.push({input:a,inst:n,expected:"tuple",code:"invalid_type"}),r;r.value=i?i.alloc(n,r,[],s):[];const o=[],c=th(t,"optin"),l=th(t,"optout");if(!e.rest){if(a.length<c)return r.issues.push({code:"too_small",minimum:c,inclusive:!0,input:a,inst:n,origin:"array"}),r;a.length>t.length&&r.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:a,inst:n,origin:"array"})}const u=new Array(t.length),d=e.rest?s?.abortEarly:void 0;let h=!1;for(let f=0;f<t.length;f++){const g=t[f]._zod.run({value:a[f],issues:[]},s);g instanceof Promise?o.push(g.then(b=>{u[f]=b})):(u[f]=g,d&&!h&&g.issues.length&&(h=Ln(g)))}if(e.rest&&!h){let f=t.length-1;const g=a.slice(t.length);let b=r.issues.length;for(const p of g){if(d&&r.issues.length!==b){if(Ln(r,b))break;b=r.issues.length}f++;const m=e.rest._zod.run({value:p,issues:[]},s);m instanceof Promise?o.push(m.then(_=>nh(_,r,f))):nh(m,r,f)}}return o.length?Promise.all(o).then(()=>ih(u,r,t,a,l)):ih(u,r,t,a,l)}});function th(n,e){for(let t=n.length-1;t>=0;t--)if(!(e==="optin"?n[t]._zod.optin!==void 0:n[t]._zod.optout==="optional"))return t+1;return 0}function nh(n,e,t){n.issues.length&&e.issues.push(...Ei(t,n.issues)),e.value[t]=n.value}function ih(n,e,t,i,r){for(let s=0;s<t.length;s++){const a=n[s],o=s<i.length;if(!o&&s>=r&&t[s]._zod.optin==="optional"){e.value.length=s;break}if(a.issues.length){if(!o&&s>=r){e.value.length=s;break}e.issues.push(...Ei(s,a.issues))}e.value[s]=a.value}for(let s=e.value.length-1;s>=i.length&&(t[s]._zod.optout==="optional"&&e.value[s]===void 0);s--)e.value.length=s;return e}const PS=Y("$ZodRecord",(n,e)=>{Tt.init(n,e);const t=_n.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Ir(s))return i.issues.push({expected:"record",code:"invalid_type",input:s,inst:n}),i;const a=[],o=e.keyType._zod.values;if(o&&!e.partial){i.value=t?t.alloc(n,i,{},r):{};const c=new Set;for(const u of o)if(typeof u=="string"||typeof u=="number"||typeof u=="symbol"){if(c.add(typeof u=="number"?u.toString():u),u==="__proto__")continue;const d=e.keyType._zod.run({value:u,issues:[]},r);if(d instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(d.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:d.issues.map(g=>Ai(g,r,qn())),input:u,path:[u],inst:n});continue}const h=d.value;if(h==="__proto__")continue;const f=e.valueType._zod.run({value:s[u],issues:[]},r);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ei(u,g.issues)),i.value[h]=g.value})):(f.issues.length&&i.issues.push(...Ei(u,f.issues)),i.value[h]=f.value)}let l;for(const u in s)if(!c.has(u))if(e.mode==="loose"){if(u==="__proto__")continue;i.value[u]=s[u]}else l=l??[],l.push(u);l&&l.length>0&&i.issues.push({code:"unrecognized_keys",input:s,inst:n,keys:l,continue:!0})}else{i.value=t?t.alloc(n,i,{},r):{};let c;for(const l of Reflect.ownKeys(s)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(s,l))continue;let u=e.keyType._zod.run({value:l,issues:[]},r);if(u instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&Ec.test(l)&&u.issues.length){const g=e.keyType._zod.run({value:Number(l),issues:[]},r);if(g instanceof Promise)throw new Error("Async schemas not supported in object keys currently");g.issues.length===0&&(u=g)}if(u.issues.length){e.mode==="loose"?i.value[l]=s[l]:o?(c=c??[],c.push(l)):i.issues.push({code:"invalid_key",origin:"record",issues:u.issues.map(g=>Ai(g,r,qn())),input:l,path:[l],inst:n});continue}const h=u.value;if(h==="__proto__")continue;const f=e.valueType._zod.run({value:s[l],issues:[]},r);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ei(l,g.issues)),i.value[h]=g.value})):(f.issues.length&&i.issues.push(...Ei(l,f.issues)),i.value[h]=f.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:s,inst:n,keys:c,continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),DS=Y("$ZodEnum",(n,e)=>{Tt.init(n,e);const t=dc(e.entries),i=new Set(t);n._zod.values=i,dt(n,"pattern",r=>{const s=dc(r.def.entries).filter(a=>lx.has(typeof a));return new RegExp(s.length?`^(${s.map(a=>Nr(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(r,s)=>{const a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:t,input:a,inst:n}),r}}),FS=Y("$ZodLiteral",(n,e)=>{Tt.init(n,e);const t=new Set(e.values);n._zod.values=t,dt(n,"pattern",i=>{const r=i.def.values;return new RegExp(r.length?`^(${r.map(s=>typeof s=="string"?Nr(s):s?Nr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(i,r)=>{const s=i.value;return t.has(s)||i.issues.push({code:"invalid_value",values:e.values,input:s,inst:n}),i}}),LS=Y("$ZodTransform",(n,e)=>{Tt.init(n,e),n._zod.optin="optional",_n.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Id(n.constructor.name);const r=e.transform(t.value,t);if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(t.value=a,t));if(r instanceof Promise)throw new Ki;return t.value=r,t}});function rh(n,e){return n.value=e.issues.length?void 0:e.value,n}const sh=Y("$ZodOptional",(n,e)=>{Tt.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",dt(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),dt(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${pc(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>rh(t,s)):rh(t,r)}return e.innerType._zod.run(t,i)}}),IS=Y("$ZodExactOptional",(n,e)=>{sh.init(n,e),dt(n,"values",t=>t.def.innerType._zod.values),dt(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),NS=Y("$ZodNullable",(n,e)=>{Tt.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin),dt(n,"optout",t=>t.def.innerType._zod.optout),dt(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${pc(i.source)}|null)$`):void 0}),dt(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),US=Y("$ZodDefault",(n,e)=>{Tt.init(n,e),n._zod.optin="defaulted",dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>ah(s,e)):ah(r,e)}});function ah(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const OS=Y("$ZodPrefault",(n,e)=>{Tt.init(n,e),n._zod.optin="defaulted",dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),kS=Y("$ZodNonOptional",(n,e)=>{Tt.init(n,e),dt(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),n._zod.parse=(t,i)=>{const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>oh(s,n)):oh(r,n)}});function oh(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function ch(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(r=>Ai(r,i,qn()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const zS=Y("$ZodCatch",(n,e)=>{Tt.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),dt(n,"optout",t=>t.def.innerType._zod.optout),dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>ch(t,s,e,i)):ch(t,r,e,i)}}),BS=Y("$ZodPipe",(n,e)=>{Tt.init(n,e),dt(n,"values",t=>t.def.in._zod.values),dt(n,"optin",t=>t.def.in._zod.optin),dt(n,"optout",t=>t.def.out._zod.optout),dt(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const s=e.out._zod.run(t,i);return s instanceof Promise?s.then(a=>Ca(a,e.in,i)):Ca(s,e.in,i)}const r=e.in._zod.run(t,i);return r instanceof Promise?r.then(s=>Ca(s,e.out,i)):Ca(r,e.out,i)}});function Ca(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const GS=Y("$ZodReadonly",(n,e)=>{Tt.init(n,e),dt(n,"propValues",t=>t.def.innerType._zod.propValues),dt(n,"values",t=>t.def.innerType._zod.values),dt(n,"optin",t=>t.def.innerType?._zod?.optin),dt(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(lh):lh(r)}});function lh(n){return n.memo||(n.value=Object.freeze(n.value)),n}const VS=Y("$ZodCustom",(n,e)=>{ln.init(n,e),Tt.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,r=e.fn(i);if(r instanceof Promise)return r.then(s=>uh(s,t,i,n));uh(r,t,i,n)}});function uh(n,e,t,i){if(!n){const r={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),e.issues.push(gs(r))}}class HS extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Dc="~memo",dh=[];function hh(n){return n!==null&&typeof n=="object"}function Fc(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const fh=new WeakMap,bs=0,Pa=1,vs=2;function Da(n,e,t){const i=fh.get(n);if(i!==void 0)return i?vs:bs;if(e.has(n))return vs;e.add(n);let r=bs;const s=u=>{if(r!==vs&&u?._zod){const d=Da(u,e);d>r&&(r=d)}},a=(u,d)=>{let h=bs;for(const f of Reflect.ownKeys(u)){const g=Object.getOwnPropertyDescriptor(u,f);if(!g.enumerable)continue;const b=g.get?Pa:g.value?._zod?Da(g.value,e):bs;b>h&&(h=b)}return h},o=u=>{u>r&&(r=u)},c=n._zod.def;switch(c.type){case"object":{const u=xd(c);o(u?a(u):Pa),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const u of c.items)s(u);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const u of c.options)s(u);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const u=c._cachedInner??void 0;o(u?Da(u,e):Pa);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const u in c){const d=Object.getOwnPropertyDescriptor(c,u);if(!d||d.get)continue;const h=d.value;if(!(!h||typeof h!="object")){if(h._zod)s(h);else if(Array.isArray(h))for(const f of h)s(f)}}}return e.delete(n),WS(n,r)}function WS(n,e){return e!==Pa&&fh.set(n,e===vs),e}function qS(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let Fa;const La=[],$S={alloc(n,e,t){const i=Fa;if(!i)return t;Fa=void 0;const r={value:t,issues:null};return i.set(e.value,r),La.push(r),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(r,s)=>{if(s.direction!=="backward"&&jS(s,r.value))throw new HS;return t(r,s)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,r,s;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const a=n._zod.parse,o=(c,l)=>{if(t===void 0){const m=Da(n,new Set);if(m===bs)return n._zod.parse=a,n._zod.run===o&&(n._zod.run=a),a(c,l);m===vs||i?t=!0:i=!0}const u=c.value;if(!hh(u))return a(c,l);let d=l[Dc];d||(d={buckets:new WeakMap,backEdges:void 0},l[Dc]=d);let h;r===l?h=s:(h=qS(d,n),r=l,s=h);const f=h.get(u);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...Fc(f.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(f.value)),c;Fa=h;const g=La.length,b=a(c,l);Fa=void 0;const p=La.length>g?La.pop():void 0;return b instanceof Promise?b.then(m=>(p&&(p.issues=m.issues.length?Fc(m.issues):dh),m)):(p&&(p.issues=b.issues.length?Fc(b.issues):dh),b)};n._zod.parse=o,n._zod.run===a&&(n._zod.run=o)})}};function XS(){return $S}function jS(n,e){const t=n[Dc]?.backEdges;return t!==void 0&&hh(e)&&t.has(e)}const KS=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(s){return n[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function r(s,a){return s==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[s]??s}return s=>{switch(s.code){case"invalid_type":{const a=r(s.expected),o=xx(s.input),c=r(o,s.input);return`Invalid input: expected ${a}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Td(s.values[0])}`:`Invalid option: expected one of ${_d(s.values,"|")}`;case"too_big":{const a=s.exact?"exactly ":s.inclusive?"<=":"<",o=e(s.origin);return o?`Too big: expected ${s.origin??"value"} to have ${a}${s.maximum.toString()} ${o.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${a}${s.maximum.toString()}`}case"too_small":{const a=s.exact?"exactly ":s.inclusive?">=":">",o=e(s.origin);return o?`Too small: expected ${s.origin} to have ${a}${s.minimum.toString()} ${o.unit}`:`Too small: expected ${s.origin} to be ${a}${s.minimum.toString()}`}case"invalid_format":{const a=s;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${_d(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(o=>`'${o}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function ZS(){return{localeError:KS()}}var ph;class JS{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const r={...i,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function YS(){return new JS}(ph=globalThis).__zod_globalRegistry??(ph.__zod_globalRegistry=YS());const _s=globalThis.__zod_globalRegistry;function mh(n){return n.checks&&(n.checks=[...n.checks]),n}function QS(n,e){return new n(mh({type:"string",...De(e)}))}function e1(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...De(e)})}function t1(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...De(e)})}function n1(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...De(e)})}function i1(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...De(e)})}function r1(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...De(e)})}function s1(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...De(e)})}function a1(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...De(e)})}function o1(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...De(e)})}function c1(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...De(e)})}function l1(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...De(e)})}function u1(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...De(e)})}function d1(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...De(e)})}function h1(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...De(e)})}function f1(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...De(e)})}function p1(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...De(e)})}function m1(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...De(e)})}function g1(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...De(e)})}function b1(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...De(e)})}function v1(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...De(e)})}function _1(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...De(e)})}function x1(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...De(e)})}function y1(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...De(e)})}function S1(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...De(e)})}function M1(n,e){return new n({type:"string",format:"date",check:"string_format",...De(e)})}function w1(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...De(e)})}function T1(n,e){return new n({type:"string",format:"duration",check:"string_format",...De(e)})}function E1(n,e){return new n(mh({type:"number",checks:[],...De(e)}))}function A1(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...De(e)})}function R1(n,e){return new n({type:"boolean",...De(e)})}function C1(n){return new n({type:"unknown"})}function P1(n,e){return new n({type:"never",...De(e)})}function gh(n,e){return new zd({check:"less_than",...De(e),value:n,inclusive:!1})}function Lc(n,e){return new zd({check:"less_than",...De(e),value:n,inclusive:!0})}function bh(n,e){return new Bd({check:"greater_than",...De(e),value:n,inclusive:!1})}function Ic(n,e){return new Bd({check:"greater_than",...De(e),value:n,inclusive:!0})}function vh(n,e){return new wy({check:"multiple_of",...De(e),value:n})}function _h(n,e){return new Ey({check:"max_length",...De(e),maximum:n})}function Ia(n,e){return new Ay({check:"min_length",...De(e),minimum:n})}function xh(n,e){return new Ry({check:"length_equals",...De(e),length:n})}function D1(n,e){return new Cy({check:"string_format",format:"regex",...De(e),pattern:n})}function F1(n){return new Py({check:"string_format",format:"lowercase",...De(n)})}function L1(n){return new Dy({check:"string_format",format:"uppercase",...De(n)})}function I1(n,e){return new Fy({check:"string_format",format:"includes",...De(e),includes:n})}function N1(n,e){return new Ly({check:"string_format",format:"starts_with",...De(e),prefix:n})}function U1(n,e){return new Iy({check:"string_format",format:"ends_with",...De(e),suffix:n})}function Ur(n){return new Ny({check:"overwrite",tx:n})}function O1(n){return Ur(e=>e.normalize(n))}function k1(){return Ur(n=>n.trim())}function z1(){return Ur(n=>n.toLowerCase())}function B1(){return Ur(n=>n.toUpperCase())}function G1(){return Ur(n=>ox(n))}function V1(n,e,t){return new n({type:"array",element:e,...De(t)})}function H1(n,e,t){return new n({type:"custom",check:"custom",fn:e,...De(t)})}function W1(n,e){const t=q1(i=>(i.addIssue=r=>{if(typeof r=="string")i.issues.push(gs(r,i.value,t._zod.def));else{const s=r;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=i.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),i.issues.push(gs(s))}},n(i.value,i)),e);return t}function q1(n,e){const t=new ln({check:"custom",...De(e)});return t._zod.check=n,t}function xs(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&wi(n,i,t[i]);return n}function yh(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??_s,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function Pi(n,e,t,i,r){const s=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:r}):e.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(r);return Object.assign(t,s),!0}function Ft(n,e,t={path:[],schemaPath:[]}){var i;const r=n._zod.def,s=e.seen.get(n);if(s)return s.count++,t.schemaPath.includes(n)&&(s.cycle=t.path),s.schema;const a={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,a),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const o=n._zod.toJSONSchema?.();if(o)a.schema=o;else{const u={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,a.schema,u);else{const h=a.schema,f=e.processors[r.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);f(n,e,h,u)}const d=n._zod.parent;d&&(a.ref||(a.ref=d),Ft(d,e,u),e.seen.get(d).isParent=!0)}const c=e.metadataRegistry.get(n);return c&&xs(a.schema,c),e.io==="input"&&an(n)&&(delete a.schema.examples,delete a.schema.default),e.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,e.seen.get(n).schema}function Sh(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function Mh(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const a of n.seen.entries()){const o=n.metadataRegistry.get(a[0])?.id;if(o){const c=i.get(o);if(c&&c!==a[0])throw new Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(o,a[0])}}const r=a=>{const o=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const d=n.external.registry.get(a[0])?.id,h=n.external.uri??(g=>g);if(d)return{ref:h(d)};const f=a[1].defId??a[1].schema.id??`schema${n.counter++}`;return a[1].defId=f,{defId:f,ref:`${h("__shared")}#/${o}/${Sh(f)}`}}const c="#",l=`${c}/${o}/`;if(a[1]===t&&!a[1].schema.id)return{ref:c};const u=a[1].schema.id??`__schema${n.counter++}`;return{defId:u,ref:l+Sh(u)}},s=a=>{if(a[1].schema.$ref)return;const o=a[1],{ref:c,defId:l}=r(a);o.def={...o.schema},l&&(o.defId=l);const u=o.schema;for(const d in u)delete u[d];u.$ref=c};if(n.cycles==="throw")for(const a of n.seen.entries()){const o=a[1];if(o.cycle)throw new Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const a of n.seen.entries()){const o=a[1];if(e===a[0]){s(a);continue}if(n.external){const l=n.external.registry.get(a[0])?.id;if(e!==a[0]&&l){s(a);continue}}if(n.metadataRegistry.get(a[0])?.id){s(a);continue}if(o.cycle){s(a);continue}o.count>1&&n.reused==="ref"&&s(a)}n.external&&(n.sharedDefsExtractedFor=n.external)}function wh(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;wh(i);const r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;const s=i.type;for(const a of Array.isArray(s)?s:[s]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const Th=new Set(["type","properties","required","additionalProperties"]),Eh=["oneOf","anyOf"];function Ah(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function Nc(n){const e=[];for(const s of n){if(typeof s!="object"||s.type!=="object")return null;for(const a in s)if(!Th.has(a))return null;e.push(s)}const t={},i=new Set;for(const s of e){for(const a in s.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;const o=[];for(const l of e){const u=l.properties?.[a]??Ah(l);u!=null&&(o.some(d=>JSON.stringify(d)===JSON.stringify(u))||o.push(u))}const c=o.length===1?o[0]:Nc(o)??{allOf:o};wi(t,a,c)}for(const a of s.required??[])i.add(a)}const r={type:"object",properties:t};if(i.size&&(r.required=[...i]),e.every(s=>s.additionalProperties===!1))r.additionalProperties=!1;else{const s=[];for(const a of e){const o=Ah(a);o&&!s.some(c=>JSON.stringify(c)===JSON.stringify(o))&&s.push(o)}s.length===1?r.additionalProperties=s[0]:s.length>1&&(r.additionalProperties={allOf:s})}return r}function $1(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const r of Th)if(r in n)return;const t=e.filter(r=>Eh.some(s=>Array.isArray(r[s])));let i=null;if(!t.length)i=Nc(e);else{const r=t[0],s=Eh.find(c=>Array.isArray(r[c]));if(Object.keys(r).length!==1)return;const a=e.filter(c=>c!==r),o=r[s].map(c=>Nc([...a,c]));if(o.some(c=>!c))return;i={[s]:o}}i&&(delete n.allOf,xs(n,i))}function Rh(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=o=>{const c=n.seen.get(o);if(c.ref===null)return;const l=c.def??c.schema,u={...l},d=c.ref;if(c.ref=null,d){i(d);const f=n.seen.get(d),g=f.schema;if(g.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):xs(l,g),xs(l,u),o._zod.parent===d)for(const p in l)p==="$ref"||p==="allOf"||p in u||delete l[p];if(g.$ref&&f.def)for(const p in l)p==="$ref"||p==="allOf"||p in f.def&&JSON.stringify(l[p])===JSON.stringify(f.def[p])&&delete l[p]}const h=o._zod.parent;if(h&&h!==d){i(h);const f=n.seen.get(h);if(f?.schema.$ref&&(l.$ref=f.schema.$ref,f.def))for(const g in l)g==="$ref"||g==="allOf"||g in f.def&&JSON.stringify(l[g])===JSON.stringify(f.def[g])&&delete l[g]}n.override({zodSchema:o,jsonSchema:l,path:c.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const o of[...n.seen.entries()].reverse())i(o[0]);if(n.target!=="openapi-3.0")for(const o of n.seen.entries())wh(o[1].def??o[1].schema);for(const o of n.deferred)o();if(n.intersections.length){const o=new Map;for(const c of n.seen.values())for(const l of[c.schema,c.def]){const u=l?.allOf;if(!Array.isArray(u))continue;const d=o.get(u);d?d.push(l):o.set(u,[l])}for(const c of n.intersections)for(const l of o.get(c)??[])$1(l)}}const r={};if(n.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const o=n.external.registry.get(e)?.id;if(!o)throw new Error("Schema is missing an `id` property");r.$id=n.external.uri(o)}xs(r,t.defId?t.schema:t.def??t.schema);const s=n.metadataRegistry.get(e)?.id;s!==void 0&&r.id===s&&delete r.id;const a=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const o of n.seen.entries()){const c=o[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,wi(a,c.defId,c.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(a).length>0&&(n.target==="draft-2020-12"?r.$defs=a:r.definitions=a);try{const o=JSON.parse(JSON.stringify(r));return Object.defineProperty(o,"~standard",{value:{...e["~standard"],jsonSchema:{input:Na(e,"input",n.processors),output:Na(e,"output",n.processors)}},enumerable:!1,writable:!1}),o}catch{throw new Error("Error converting schema to JSON.")}}function an(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return an(i.element,t);if(i.type==="set")return an(i.valueType,t);if(i.type==="lazy")return an(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return an(i.innerType,t);if(i.type==="intersection")return an(i.left,t)||an(i.right,t);if(i.type==="record"||i.type==="map")return an(i.keyType,t)||an(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:an(i.in,t)||an(i.out,t);if(i.type==="object"){for(const r in i.shape)if(an(i.shape[r],t))return!0;return!1}if(i.type==="union"){for(const r of i.options)if(an(r,t))return!0;return!1}if(i.type==="tuple"){for(const r of i.items)if(an(r,t))return!0;return!!(i.rest&&an(i.rest,t))}return!1}const X1=(n,e={})=>t=>{const i=yh({...t,processors:e});return Ft(n,i),Mh(i,n),Rh(i,n)},Na=(n,e,t={})=>i=>{const{libraryOptions:r,target:s}=i??{},a=yh({...r??{},target:s,io:e,processors:t});return Ft(n,a),Mh(a,n),Rh(a,n)},Or=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},kr=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},Ch=(n,e)=>{Or(n,"minimum",e),kr(n,"maximum",e)},Ph=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},Dh=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},Fh=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},Lh=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},Ih=(n,e)=>Or(n,"minimum",e.minimum),Nh=(n,e)=>kr(n,"maximum",e.maximum),Uh=n=>(e,t)=>{Lh(e,t.format);const[i,r]=n[t.format];Or(e,"minimum",i),kr(e,"maximum",r)},j1={greater_than:(n,e)=>Or(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>kr(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>Ph(n,e.value),number_format:Uh(Ed),bigint_format:Uh(dx),min_length:Ih,max_length:Nh,length_equals:(n,e)=>Ch(n,e.length),min_size:Ih,max_size:Nh,size_equals:(n,e)=>Ch(n,e.size),string_format:(n,e)=>{Lh(n,e.format),e.pattern&&Dh(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>Fh(n,e.mime)};function xn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const s of i)j1[s._zod.def.check]?.(e,s._zod.def);const r=n._zod.bag;r.minimum!==void 0&&Or(e,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&Or(e,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&kr(e,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&kr(e,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Ph(e,r.multipleOf),r.format!==void 0&&(e.format??(e.format=r.format),r.format.includes("int")&&(e.isInt=!0)),r.mime&&Fh(e,r.mime);for(const s of r.patterns??[])Dh(e,s);return e}const K1={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Z1=new Map([[jd,dy],[Cc,hy]]),Oh=n=>Z1.get(n)??n,J1=(n,e,t,i)=>{const r=t;r.type="string";const{minimum:s,maximum:a,format:o,patterns:c,contentEncoding:l,laxFormat:u}=xn(n);if(typeof s=="number"&&(r.minLength=s),typeof a=="number"&&(r.maxLength=a),o&&(r.format=K1[o]??o,r.format===""&&delete r.format,(o==="time"||u)&&delete r.format),l&&(r.contentEncoding=l),c&&c.size>0){const d=[...c].map(Oh);d.length===1?r.pattern=d[0].source:d.length>1&&(r.allOf=[...d.map(h=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:h.source}))])}},Y1=(n,e,t,i)=>{const r=t,{minimum:s,maximum:a,multipleOf:o,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=xn(n);r.type=u?"integer":"number";const d=typeof l=="number"&&l>=(s??Number.NEGATIVE_INFINITY),h=typeof c=="number"&&c<=(a??Number.POSITIVE_INFINITY),f=e.target==="draft-04"||e.target==="openapi-3.0";if(d?f?(r.minimum=l,r.exclusiveMinimum=!0):r.exclusiveMinimum=l:typeof s=="number"&&(r.minimum=s),h?f?(r.maximum=c,r.exclusiveMaximum=!0):r.exclusiveMaximum=c:typeof a=="number"&&(r.maximum=a),o){const g=new Set;for(const m of o)Number.isFinite(m)&&m!==0?g.add(Math.abs(m)):Pi(n,e,r,i,`A multipleOf divisor of ${m} cannot be represented in JSON Schema`);const[b,...p]=g;b!==void 0&&(r.multipleOf=b),p.length&&(r.allOf=[...r.allOf??[],...p.map(m=>({multipleOf:m}))])}},Q1=(n,e,t,i)=>{t.type="boolean"},eM=(n,e,t,i)=>{t.not={}},tM=(n,e,t,i)=>{},nM=(n,e,t,i)=>{const r=n._zod.def,s=dc(r.entries);if(s.length===0){t.not={};return}s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),t.enum=s},iM=(n,e,t,i)=>{const r=n._zod.def;if(r.values.length===0){t.not={};return}const s=[];for(const a of r.values)if(a===void 0){if(Pi(n,e,t,i,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(Pi(n,e,t,i,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(a))}else s.push(a);if(s.length!==0)if(s.length===1){const a=s[0];t.type=a===null?"null":typeof a,e.target==="draft-04"||e.target==="openapi-3.0"?t.enum=[a]:t.const=a}else s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),s.every(a=>typeof a=="boolean")&&(t.type="boolean"),s.every(a=>a===null)&&(t.type="null"),t.enum=s},rM=(n,e,t,i)=>{Pi(n,e,t,i,"Custom types cannot be represented in JSON Schema")},sM=(n,e,t,i)=>{Pi(n,e,t,i,"Transforms cannot be represented in JSON Schema")},aM=(n,e,t,i)=>{const r=t,s=n._zod.def,{minimum:a,maximum:o}=xn(n);typeof a=="number"&&(r.minItems=a),typeof o=="number"&&(r.maxItems=o),r.type="array",r.items=Ft(s.element,e,{...i,path:[...i.path,"items"]})};function ys(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?ys(e.out):e.type==="catch"?ys(e.innerType):n._zod.optin}const oM=(n,e,t,i)=>{const r=t,s=n._zod.def,a=s.shape;if(Object.getOwnPropertySymbols(a).length&&Pi(n,e,r,i,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(const l in a)wi(r.properties,l,Ft(a[l],e,{...i,path:[...i.path,"properties",l]}));const c=[];for(const l of Object.keys(a)){const u=s.shape[l];(e.io==="input"?ys(u)===void 0:u._zod.optout===void 0)&&c.push(l)}c.length>0&&(r.required=c),s.catchall?._zod.def.type==="never"?r.additionalProperties=!1:s.catchall?s.catchall&&(r.additionalProperties=Ft(s.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(r.additionalProperties=!1)},cM=(n,e,t,i)=>{const r=n._zod.def,s=r.inclusive===!1,a=r.options.map((o,c)=>Ft(o,e,{...i,path:[...i.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=a:t.anyOf=a},lM=(n,e,t,i)=>{const r=n._zod.def,s=Ft(r.left,e,{...i,path:[...i.path,"allOf",0]}),a=Ft(r.right,e,{...i,path:[...i.path,"allOf",1]}),o=l=>"allOf"in l&&Object.keys(l).length===1,c=[...o(s)?s.allOf:[s],...o(a)?a.allOf:[a]];t.allOf=c,e.intersections.push(c)},uM=(n,e,t,i)=>{const r=t,s=n._zod.def;r.type="array";const a=e.target==="draft-2020-12"?"prefixItems":"items",o=e.target==="draft-2020-12"||e.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((b,p)=>Ft(b,e,{...i,path:[...i.path,a,p]})),l=s.rest?Ft(s.rest,e,{...i,path:[...i.path,o,...e.target==="openapi-3.0"?[s.items.length]:[]]}):null;let u=s.items.length;for(;u>0;){const b=s.items[u-1];if(!(e.io==="input"?ys(b)!==void 0:b._zod.optout==="optional"))break;u--}const d=s.items.length,h=!s.rest;e.target==="draft-2020-12"?(r.prefixItems=c,h?r.items=!1:l&&(r.items=l),u>0&&(r.minItems=u),h&&(r.maxItems=d)):e.target==="openapi-3.0"?(r.items={anyOf:c},l&&r.items.anyOf.push(l),u>0&&(r.minItems=u),h&&(r.maxItems=d)):(r.items=c,h?r.additionalItems=!1:l&&(r.additionalItems=l),u>0&&(r.minItems=u),h&&(r.maxItems=d));const{minimum:f,maximum:g}=xn(n);typeof f=="number"&&(r.minItems=f),typeof g=="number"&&(r.maxItems=g)};function Uc(n,e,t){if(e.$ref){if(t.has(e))return e;t.add(e);const g=n.get(e)?.def;if(!g)return e;const b=Uc(n,g,t);return b===g?e:b}for(const g of["anyOf","oneOf"]){const b=e[g];if(!Array.isArray(b))continue;const p=b.map(m=>Uc(n,m,t));p.some((m,_)=>m!==b[_])&&(e={...e,[g]:p})}const i=Array.isArray(e.type)?e.type:[e.type],r=!i.includes("string")&&i.some(g=>g==="number"||g==="integer"),s=e.enum??(e.const!==void 0?[e.const]:void 0);if(!r&&!s?.some(g=>typeof g=="number"))return e;const{minimum:a,maximum:o,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:h,...f}=e;return f.enum?f.enum=f.enum.map(g=>typeof g=="number"?String(g):g):typeof f.const=="number"&&(f.const=String(f.const)),r&&(f.type="string",s||(f.pattern=(i.includes("number")?Ec:xy).source)),f}const Oc=new WeakMap;function dM(n){const e=new Map;for(const i of n.seen.values())i.def&&!e.has(i.schema)&&e.set(i.schema,i);const t=new Map;for(const i of Oc.get(n)??[]){const r=n.seen.get(i),s=(r?.def??r?.schema)?.propertyNames;if(!s||s===!0||t.has(s))continue;const a=Uc(e,s,new Set);a!==s&&t.set(s,a)}if(t.size)for(const i of n.seen.values())for(const r of[i.schema,i.def]){const s=r&&t.get(r.propertyNames);s&&(r.propertyNames=s)}}const hM=(n,e,t,i)=>{const r=t,s=n._zod.def;r.type="object";const a=s.keyType,o=xn(a).patterns;if(s.mode==="loose"&&o&&o.size>0){const u=Ft(s.valueType,e,{...i,path:[...i.path,"patternProperties","*"]});r.patternProperties={};for(const d of o)wi(r.patternProperties,Oh(d).source,u)}else{if(e.target==="draft-07"||e.target==="draft-2020-12"){r.propertyNames=Ft(s.keyType,e,{...i,path:[...i.path,"propertyNames"]});let u=Oc.get(e);u||(u=[],Oc.set(e,u),e.deferred.push(()=>dM(e))),u.push(n)}r.additionalProperties=Ft(s.valueType,e,{...i,path:[...i.path,"additionalProperties"]})}const c=a._zod.values,l=e.io==="input"&&ys(s.valueType)!==void 0;if(c&&!s.partial&&!l){const u=[...c].filter(d=>typeof d=="string"||typeof d=="number");u.length>0&&(r.required=u.map(String))}},fM=(n,e,t,i)=>{const r=n._zod.def,s=Ft(r.innerType,e,i),a=e.seen.get(n);e.target==="openapi-3.0"?(a.ref=r.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},pM=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},kc=Symbol();function kh(n,e,t,i,r){let s=!1;const a=JSON.stringify(n,(o,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Pi(e,t,i,r,"BigInt defaults cannot be represented in JSON Schema"),kc):JSON.parse(a)}const mM=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;const a=kh(r.defaultValue,n,e,t,i);a!==kc&&(t.default=a)},gM=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);if(s.ref=r.innerType,e.io!=="input")return;const a=kh(r.defaultValue,n,e,t,i);a!==kc&&(t._prefault=a)},bM=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{Pi(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},vM=(n,e,t,i)=>{const r=n._zod.def,s=r.in._zod.traits.has("$ZodTransform"),a=e.io==="input"?s?r.out:r.in:r.out;Ft(a,e,i);const o=e.seen.get(n);o.ref=a},_M=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType,t.readOnly=!0},zh=(n,e,t,i)=>{const r=n._zod.def;Ft(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Bh=new WeakSet([Object.prototype,Error.prototype]);function Ua(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const yn=Y("ZodError",(n,e)=>{Fx.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);Bh.has(t)||(Bh.add(t),Ua(t,"format",i=>r=>Nx(i,r)),Ua(t,"flatten",i=>r=>Ix(i,r)),Ua(t,"addIssue",i=>r=>{i.issues.push(r),i.message=JSON.stringify(i.issues,hc,2)}),Ua(t,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,hc,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),xM=yc(yn),yM=Sc(yn),SM=Mc(yn),MM=wc(yn),wM=Gx(yn),TM=Vx(yn),EM=Hx(yn),AM=Wx(yn),RM=qx(yn),CM=$x(yn),PM=Xx(yn),DM=jx(yn);function FM(){_n.localeError||qn(ZS())}function Ss(){_n.memoizer||qn({memoizer:XS()})}const Pt=Y("ZodType",(n,e)=>(FM(),Tt.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(mn(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return Ti(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(Pw(n,e))},superRefine(n,e){return this.check(Dw(n,e))},overwrite(n){return this.check(Ur(n))},optional(){return Xh(this)},exactOptional(){return bw(this)},nullable(){return Kh(this)},nullish(){return Xh(Kh(this))},nonoptional(n){return Mw(this,n)},array(){return Zi(this)},or(n){return ui([this,n])},and(n){return dw(this,n)},transform(n){return Jh(this,gw(n))},default(n){return xw(this,n)},prefault(n){return Sw(this,n)},catch(n){return Tw(this,n)},pipe(n){return Jh(this,n)},readonly(){return Rw(this)},describe(n){const e=this.clone();return _s.add(e,{description:n}),e},meta(...n){if(n.length===0)return _s.get(this);const e=this.clone();return _s.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return Pd(this,"~standard",{...Vd(this),jsonSchema:{input:Na(this,"input"),output:Na(this,"output")}})},set"~standard"(n){Ri(this,"~standard",n)},parse:function n(e,t){return xM(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await yM(this,e,t,{callee:n})},safeParse(n,e){return SM(this,n,e)},async safeParseAsync(n,e){return MM(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){Ri(this,"spa",n)},validate(n,e){return kx(this,n,e)},validateAsync(n,e){return Bx(this,n,e)},encode:function n(e,t){return wM(this,e,t,{callee:n})},decode:function n(e,t){return TM(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await EM(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await AM(this,e,t,{callee:n})},safeEncode(n,e){return RM(this,n,e)},safeDecode(n,e){return CM(this,n,e)},async safeEncodeAsync(n,e){return PM(this,n,e)},async safeDecodeAsync(n,e){return DM(this,n,e)},toJSONSchema(n){return X1(this,{})(n)},get description(){return _s.get(this)?.description},get _def(){return this._zod.def}}),Gh=Y("_ZodString",(n,e)=>{Rc.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>J1(n,t,i)},Dd({format:n=>xn(n).format??null,minLength:n=>xn(n).minimum??null,maxLength:n=>xn(n).maximum??null},{regex(...n){return this.check(D1(...n))},includes(...n){return this.check(I1(...n))},startsWith(...n){return this.check(N1(...n))},endsWith(...n){return this.check(U1(...n))},min(...n){return this.check(Ia(...n))},max(...n){return this.check(_h(...n))},length(...n){return this.check(xh(...n))},nonempty(...n){return this.check(Ia(1,...n))},lowercase(n){return this.check(F1(n))},uppercase(n){return this.check(L1(n))},trim(){return this.check(k1())},normalize(...n){return this.check(O1(...n))},toLowerCase(){return this.check(z1())},toUpperCase(){return this.check(B1())},slugify(){return this.check(G1())}})),LM=Y("ZodString",(n,e)=>{Rc.init(n,e),Gh.init(n,e)},{email(n){return this.check(e1(kM,n))},url(n){return this.check(a1(BM,n))},jwt(n){return this.check(y1(tw,n))},emoji(n){return this.check(o1(GM,n))},guid(n){return this.check(t1(zM,n))},uuid(n){return this.check(n1(Oa,n))},uuidv4(n){return this.check(i1(Oa,n))},uuidv6(n){return this.check(r1(Oa,n))},uuidv7(n){return this.check(s1(Oa,n))},nanoid(n){return this.check(c1(VM,n))},cuid(n){return this.check(l1(HM,n))},cuid2(n){return this.check(u1(WM,n))},ulid(n){return this.check(d1(qM,n))},base64(n){return this.check(v1(YM,n))},base64url(n){return this.check(_1(QM,n))},xid(n){return this.check(h1($M,n))},ksuid(n){return this.check(f1(XM,n))},ipv4(n){return this.check(p1(jM,n))},ipv6(n){return this.check(m1(KM,n))},cidrv4(n){return this.check(g1(ZM,n))},cidrv6(n){return this.check(b1(JM,n))},e164(n){return this.check(x1(ew,n))},datetime(n){return this.check(S1(IM,n))},date(n){return this.check(M1(NM,n))},time(n){return this.check(w1(UM,n))},duration(n){return this.check(T1(OM,n))}});function $n(n){return QS(LM,n)}const Dt=Y("ZodStringFormat",(n,e)=>{Ct.init(n,e),Gh.init(n,e)}),IM=Y("ZodISODateTime",(n,e)=>{tS.init(n,e),Dt.init(n,e)}),NM=Y("ZodISODate",(n,e)=>{nS.init(n,e),Dt.init(n,e)}),UM=Y("ZodISOTime",(n,e)=>{iS.init(n,e),Dt.init(n,e)}),OM=Y("ZodISODuration",(n,e)=>{rS.init(n,e),Dt.init(n,e)}),kM=Y("ZodEmail",(n,e)=>{Gy.init(n,e),Dt.init(n,e)}),zM=Y("ZodGUID",(n,e)=>{zy.init(n,e),Dt.init(n,e)}),Oa=Y("ZodUUID",(n,e)=>{By.init(n,e),Dt.init(n,e)}),BM=Y("ZodURL",(n,e)=>{Xy.init(n,e),Dt.init(n,e)}),GM=Y("ZodEmoji",(n,e)=>{jy.init(n,e),Dt.init(n,e)}),VM=Y("ZodNanoID",(n,e)=>{Ky.init(n,e),Dt.init(n,e)}),HM=Y("ZodCUID",(n,e)=>{Zy.init(n,e),Dt.init(n,e)}),WM=Y("ZodCUID2",(n,e)=>{Jy.init(n,e),Dt.init(n,e)}),qM=Y("ZodULID",(n,e)=>{Yy.init(n,e),Dt.init(n,e)}),$M=Y("ZodXID",(n,e)=>{Qy.init(n,e),Dt.init(n,e)}),XM=Y("ZodKSUID",(n,e)=>{eS.init(n,e),Dt.init(n,e)}),jM=Y("ZodIPv4",(n,e)=>{sS.init(n,e),Dt.init(n,e)}),KM=Y("ZodIPv6",(n,e)=>{oS.init(n,e),Dt.init(n,e)}),ZM=Y("ZodCIDRv4",(n,e)=>{cS.init(n,e),Dt.init(n,e)}),JM=Y("ZodCIDRv6",(n,e)=>{uS.init(n,e),Dt.init(n,e)}),YM=Y("ZodBase64",(n,e)=>{dS.init(n,e),Dt.init(n,e)}),QM=Y("ZodBase64URL",(n,e)=>{fS.init(n,e),Dt.init(n,e)}),ew=Y("ZodE164",(n,e)=>{pS.init(n,e),Dt.init(n,e)}),tw=Y("ZodJWT",(n,e)=>{gS.init(n,e),Dt.init(n,e)}),Vh=Y("ZodNumber",(n,e)=>{Kd.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Y1(n,t,i,r),n.isFinite=!0},Dd({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=xn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=xn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=xn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>xn(n).format??null},{gt(n,e){return this.check(bh(n,e))},gte(n,e){return this.check(Ic(n,e))},min(n,e){return this.check(Ic(n,e))},lt(n,e){return this.check(gh(n,e))},lte(n,e){return this.check(Lc(n,e))},max(n,e){return this.check(Lc(n,e))},int(n){return this.check(Hh(n))},safe(n){return this.check(Hh(n))},positive(n){return this.check(bh(0,n))},nonnegative(n){return this.check(Ic(0,n))},negative(n){return this.check(gh(0,n))},nonpositive(n){return this.check(Lc(0,n))},multipleOf(n,e){return this.check(vh(n,e))},step(n,e){return this.check(vh(n,e))},finite(){return this}}));function je(n){return E1(Vh,n)}const nw=Y("ZodNumberFormat",(n,e)=>{bS.init(n,e),Vh.init(n,e)});function Hh(n){return A1(nw,n)}const iw=Y("ZodBoolean",(n,e)=>{vS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Q1(n,t,i)});function In(n){return R1(iw,n)}const rw=Y("ZodUnknown",(n,e)=>{_S.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>tM()});function Wh(){return C1(rw)}const sw=Y("ZodNever",(n,e)=>{xS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>eM(n,t,i)});function aw(n){return P1(sw,n)}const ow=Y("ZodArray",(n,e)=>{Ss(),MS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>aM(n,t,i,r),n.element=e.element},{min(n,e){return this.check(Ia(n,e))},nonempty(n){return this.check(Ia(1,n))},max(n,e){return this.check(_h(n,e))},length(n,e){return this.check(xh(n,e))},unwrap(){return this.element}});function Zi(n,e){return V1(ow,n,e)}const cw=Y("ZodObject",(n,e)=>{Ss(),ES.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>oM(n,t,i,r),Tx(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return on(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(mn(this._zod.def,{catchall:n}))},passthrough(){return this.clone(mn(this._zod.def,{catchall:Wh()}))},loose(){return this.clone(mn(this._zod.def,{catchall:Wh()}))},strict(){return this.clone(mn(this._zod.def,{catchall:aw()}))},strip(){return this.clone(mn(this._zod.def,{catchall:void 0}))},extend(n){return px(this,n)},safeExtend(n){return mx(this,n)},merge(n){return gx(this,n)},pick(n){return hx(this,n)},omit(n){return fx(this,n)},partial(...n){return Rd(Bc,this,n[0])},exactPartial(...n){return Rd(jh,this,n[0],"exactPartial")},required(...n){return bx(Zh,this,n[0])}});function Ie(n,e){const t={type:"object",shape:n??{},...De(e)};return new cw(t)}const lw=Y("ZodUnion",(n,e)=>{AS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>cM(n,t,i,r),n.options=e.options});function ui(n,e){return new lw({type:"union",options:n,...De(e)})}const uw=Y("ZodIntersection",(n,e)=>{RS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>lM(n,t,i,r)});function dw(n,e){return new uw({type:"intersection",left:n,right:e})}const hw=Y("ZodTuple",(n,e)=>{Ss(),CS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>uM(n,t,i,r)},{rest(n){return this.clone({...this._zod.def,rest:n})},partial(){const n=this._zod.def;if(n.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...n,items:n.items.map(e=>new Bc({type:"optional",innerType:e}))})}});function fw(n,e,t){const i=e instanceof Tt,r=i?t:e,s=i?e:null;return new hw({type:"tuple",items:n,rest:s,...De(r)})}const qh=Y("ZodRecord",(n,e)=>{Ss(),PS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>hM(n,t,i,r),n.keyType=e.keyType,n.valueType=e.valueType});function $h(n,e,t){return!e||!e._zod?new qh({type:"record",keyType:$n(),valueType:n,...De(e)}):new qh({type:"record",keyType:n,valueType:e,...De(t)})}const zc=Y("ZodEnum",(n,e)=>{DS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(i,r,s)=>nM(n,i,r),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,r)=>{const s={};for(const a of i)if(t.has(a))s[a]=e.entries[a];else throw new Error(`Key ${a} not found in enum`);return new zc({...e,checks:[],...De(r),entries:s})},n.exclude=(i,r)=>{const s={...e.entries};for(const a of i)if(t.has(a))delete s[a];else throw new Error(`Key ${a} not found in enum`);return new zc({...e,checks:[],...De(r),entries:s})}});function on(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new zc({type:"enum",entries:t,...De(e)})}const pw=Y("ZodLiteral",(n,e)=>{FS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>iM(n,t,i,r),n.values=new Set(e.values),Object.defineProperty(n,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function qe(n,e){return new pw({type:"literal",values:Array.isArray(n)?n:[n],...De(e)})}const mw=Y("ZodTransform",(n,e)=>{Ss(),LS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>sM(n,t,i,r),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Id(n.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(gs(s,t.value,e));else{const a=s;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=n),t.issues.push(gs(a))}};const r=e.transform(t.value,t);return r instanceof Promise?r.then(s=>(t.value=s,t)):(t.value=r,t)}});function gw(n){return new mw({type:"transform",transform:n})}const Bc=Y("ZodOptional",(n,e)=>{sh.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>zh(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Xh(n){return new Bc({type:"optional",innerType:n})}const jh=Y("ZodExactOptional",(n,e)=>{IS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>zh(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function bw(n){return new jh({type:"optional",innerType:n})}const vw=Y("ZodNullable",(n,e)=>{NS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>fM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Kh(n){return new vw({type:"nullable",innerType:n})}const _w=Y("ZodDefault",(n,e)=>{US.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>mM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function xw(n,e){return new _w({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():wd(e)}})}const yw=Y("ZodPrefault",(n,e)=>{OS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>gM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Sw(n,e){return new yw({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():wd(e)}})}const Zh=Y("ZodNonOptional",(n,e)=>{kS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>pM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Mw(n,e){return new Zh({type:"nonoptional",innerType:n,...De(e)})}const ww=Y("ZodCatch",(n,e)=>{zS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>bM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function Tw(n,e){return new ww({type:"catch",innerType:n,catchValue:typeof e=="function"?e:Ax(e)})}const Ew=Y("ZodPipe",(n,e)=>{BS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>vM(n,t,i,r),n.in=e.in,n.out=e.out});function Jh(n,e){return new Ew({type:"pipe",in:n,out:e})}const Aw=Y("ZodReadonly",(n,e)=>{GS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>_M(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Rw(n){return new Aw({type:"readonly",innerType:n})}const Cw=Y("ZodCustom",(n,e)=>{VS.init(n,e),Pt.init(n,e),n._zod.processJSONSchema=(t,i,r)=>rM(n,t,i,r)});function Pw(n,e={}){return H1(Cw,n,e)}function Dw(n,e){return W1(n,e)}const Yh=3,Zt=24,Gc=Zt-2,Fw=6,Lw=24,Vc=12,Ji=8,ka=8,Iw=6,Nw=5,Uw=3600,Hc=3,un=8,Ow=3,Qh={planetsMin:3,planetsMax:5},ef={3:22,5:13},kw=n=>n*100<ef[3]?3:n*100<100-ef[5]?4:5,Ms=["Mine","Refinery","Shipyard","Extractor","Artillery","Harvester","ShieldGenerator","Gate","Armory","Foundry","Assembler"],tf=Ie({gatePairs:je().int().min(0).max(Zt/2).optional(),autonomousArtillery:je().int().min(0).max(Ji).optional(),wildShields:je().int().min(0).max(Ji).optional(),defenseTurrets:je().int().min(0).max(Ji).optional(),fighterPeoples:je().int().min(0).max(ka).optional(),specializedSites:je().int().min(0).max(Zt*un).optional(),independentProducer:on(["random","off","Mine","Refinery","Extractor"]).optional(),nomadFleets:je().int().min(0).max(Vc).optional(),nomadShips:je().int().min(0).max(Iw).optional(),nomadStaySeconds:je().int().min(Nw).max(Uw).optional(),subFtlFactions:ui([qe("random"),je().int().min(0).max(Gc)]).optional(),subFtlFighterCap:je().int().min(Fw).max(Lw).optional(),systemCount:je().int().min(Yh).max(Zt),planetCountMode:qe("auto").optional(),planetsMin:je().int().min(Hc).max(un),planetsMax:je().int().min(Hc).max(un)}).strict().refine(n=>!n.planetCountMode||n.planetsMin===Qh.planetsMin&&n.planetsMax===Qh.planetsMax,"Auto uses three to five planets.").refine(n=>(n.gatePairs??0)<=Math.floor(n.systemCount/2),"Each ancient Gate mouth needs its own system.").refine(n=>n.planetsMin<=n.planetsMax,"The minimum planet count exceeds the maximum."),di=je().finite().positive(),ws=$n().trim().min(1).max(80),Wc=$n().regex(/^[a-zA-Z0-9_-]{1,100}$/),Ts=$n().regex(/^#[0-9a-fA-F]{6}$/),za=je().finite().min(-Math.PI*2).max(Math.PI*2),zr=["rocky","desert","volcanic","ice","ocean","gas","metallic","crystalline"],zw=Ie({id:Wc,name:ws,kind:on(zr),specialization:on(Ms).optional(),surveyed:qe(!0).optional(),sites:Zi(Zi(on(Ms)).nonempty()).max(2).refine(n=>new Set(n.flat()).size===n.flat().length,"A building must have a unique orbital site.").optional(),encounterSites:Zi(on(Ms)).nonempty().max(Ms.length).refine(n=>new Set(n).size===n.length).optional(),radiusEarth:di.min(.2).max(20),orbit:Ie({radiusAU:di.min(.1).max(100),periodDays:di.min(1).max(1e6),phase:za}).strict(),rotationHours:di.min(1).max(1e3),axialTilt:za,moonCount:je().int().min(0).max(4).optional(),appearance:Ie({seed:je().int().min(0).max(4294967295),color:Ts,accent:Ts,atmosphere:je().min(0).max(1),atmosphereColor:Ts,rings:Ie({innerRadius:di.min(1.2).max(2),outerRadius:di.min(2.05).max(3.5),color:Ts,opacity:je().min(.1).max(1)}).strict().nullable()}).strict(),resources:Ie({Metals:je().int().min(0).max(100),Volatiles:je().int().min(0).max(100),Crystals:je().int().min(0).max(100).optional(),Fissiles:je().int().min(0).max(100).optional()}).strict()}).strict().refine(n=>n.surveyed?!!n.sites?.length:n.resources.Metals+n.resources.Volatiles>0,"A surveyed planet needs a build site and a historical planet needs a resource."),Bw=Ie({id:Wc,name:ws,frontierApproach:qe(!0).optional(),position:fw([je().finite().min(-48).max(48),je().finite().min(-48).max(48),je().finite().min(-48).max(48)]),plane:Ie({tilt:za,node:za}).strict(),star:Ie({id:Wc,name:ws,spectralClass:on(["A","F","G","K","M"]),massSolar:di.min(.1).max(5),radiusSolar:di.min(.1).max(5),temperatureK:di.min(2e3).max(12e3),color:Ts}).strict(),planets:Zi(zw).min(Hc).max(un)}).strict(),Gw=Ie({schemaVersion:qe(1),generator:Ie({name:qe("hostile-universe"),version:ws,subFtlRandomMin:qe(0).optional(),startingPlanetCount:qe(Ow).optional(),startingSystems:je().int().min(1).max(4).optional()}).strict(),seed:$n().min(1).max(100),name:ws,config:tf,systems:Zi(Bw).min(Yh).max(Zt)}).strict().superRefine((n,e)=>{const t=r=>e.addIssue({code:"custom",message:r});n.systems.length!==n.config.systemCount&&t("System count does not match configuration.");const i=new Set;n.generator.startingPlanetCount&&!n.generator.startingSystems&&t("A fixed starting size needs starting systems.");for(const[r,s]of n.systems.entries()){const a=r<(n.generator.startingSystems??0)?n.generator.startingPlanetCount:void 0;(a?s.planets.length!==a:s.planets.length<n.config.planetsMin||s.planets.length>n.config.planetsMax)&&t(`Invalid planet count in ${s.name}.`);for(const c of[s,s.star,...s.planets])i.has(c.id)&&t(`Duplicate ID: ${c.id}.`),i.add(c.id);let o=s.star.radiusSolar*.00465047;for(const c of s.planets){const l=c.radiusEarth*42635e-9*(c.appearance.rings?.outerRadius??1);c.orbit.radiusAU-l<=o&&t(`Overlapping or unordered orbits in ${s.name}.`),o=c.orbit.radiusAU+l}}for(let r=0;r<n.systems.length;r++)for(let s=0;s<r;s++){const a=n.systems[r].position,o=n.systems[s].position;Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2])<3&&t("Systems are too close together.")}});function qc(n,e){return n.moonCount??(n.kind==="gas"?2:e===0||n.appearance.seed%3===0?1:0)}function nf(n){return typeof n=="object"&&n!==null&&(Object.values(n).forEach(nf),Object.freeze(n)),n}const rf=new WeakSet;function Vw(n){if(typeof n=="object"&&n!==null&&rf.has(n))return n;const e=nf(Gw.parse(n));return rf.add(e),e}const sf={player:0,enemy:1,rival:2,frontier:3,neutral:4},af=32,of=Vc,cf=af+of,lf=cf+ka;function uf(n){if(Object.hasOwn(sf,n))return sf[n];const e=/^subftl-([1-9]\d*)$/.exec(n);if(e&&Number(e[1])<=Gc)return 4+Number(e[1]);const t=/^nomad-([1-9]\d*)$/.exec(n);if(t&&Number(t[1])<=of)return af-1+Number(t[1]);const i=/^(flock|sentry)-([1-9]\d*)$/.exec(n);if(i&&Number(i[2])<=(i[1]==="flock"?ka:Ji))return(i[1]==="flock"?cf:lf)+Number(i[2])-1;const r=/^(battery|ward)-([1-9]\d*)$/.exec(n);if(r&&Number(r[2])<=Ji)return lf+(r[1]==="battery"?1:2)*Ji+Number(r[2])-1;throw new RangeError(`Unknown faction ${n}`)}const df=[{roots:"Ismer Talven Odran Selvar Nerem Anvel Elsin Caldrin Veylor Imbril Orvel Darsen",glosses:["winter harbour","tide clock","sunken quay","pilots’ oath","inland sea","windward passage","last mooring","deep channel","distant lantern","sheltered water","estuary","low tide"],endings:["i","ai","en","eth","or"],institutions:["Soundings Office","Compact of Pilots","Harbour Commonwealth","Tide Assembly"]},{roots:"Keth Tarash Ithrek Marukh Vardek Soreth Ulmar Kherav Oshren Tebrak Adreth Iskor",glosses:["first furnace","firebreak","braced arch","deep seam","sealed crucible","casting floor","low vault","hollow mountain","banked coals","hammer stroke","buried gate","furnace draft"],endings:["ari","esh","an","ir","ai"],institutions:["Foundry Compact","Council of Measures","Union of the Vaults","Metallurgical Directorate"]},{roots:"Avel Lurev Tirel Neral Siovan Carien Iolar Mares Edril Valien Oriel Farel",glosses:["morning orbit","season of shadow","unbroken interval","returning comet","lost meridian","proper motion","long eclipse","sickle moon","shared horizon","solar crossing","first transit","dusk line"],endings:["ei","an","ori","une","is"],institutions:["Calendar Synod","Meridian Assembly","Union of Ephemerides","Transit Commonwealth"]},{roots:"Shavar Eshnar Thesil Ashkel Noshir Veshan Ishral Shaulen Koshel Mezhar Thavol Shern",glosses:["ancestral echo","second voice","resonant chamber","sung accord","long silence","low register","summons","answering stone","shared breath","dawn chorus","underground bell","returning sound"],endings:["ai","eth","im","ar","uun"],institutions:["Chamber of Voices","Listening Houses","Convocation","Accord of Witnesses"]},{roots:"Ordan Velkar Borun Durven Ardem Torval Mardel Ursev Jorren Halvek Keldan Brasen",glosses:["common span","load-bearing pier","measured share","river crossing","foundation stone","keystone","joint claim","eastern stair","old viaduct","winter granary","treaty wall","survey marker"],endings:["ic","ai","en","ori","ar"],institutions:["League of Free Polities","Survey Authority","Federated Cantons","Common Treasury"]},{roots:"Ushen Amoun Oshen Iruv Sohel Hesur Ushal Moiren Soval Auren Yevar Holun",glosses:["floating seed","dormant garden","salt orchard","first rain","long harvest","last pollinator","shared canopy","rootstock","brackish spring","seasonal flood","shelter grove","seed vault"],endings:["ei","a","un","ath","im"],institutions:["Custodial Union","Conservatory","Council of Seasons","Graft Commonwealth"]},{roots:"Temir Sefran Vezel Ilven Damir Eltar Volsen Teymar Belisar Kerem Nasrev Sevran",glosses:["sealed ledger","first witness","common weight","land allotment","old mint","freight warrant","cleared debt","public seal","private archive","missing page","river toll","double entry"],endings:["an","id","i","esh","ai"],institutions:["Clearing Houses","Mercantile Republic","Exchange Compact","Office of Weights"]},{roots:"Raud Talur Omren Amdel Haurin Emdar Verul Saumet Aundel Molkar Roveth Duven",glosses:["dust road","open shelter","first caravan","distant well","lee of a ridge","winter relay","common trail","hollow beacon","long migration","south pass","waystone","sunward road"],endings:["en","ai","or","athi","in"],institutions:["Waystation League","Relay Confederacy","Assembly of Routes","Passage Trust"]}].map(n=>n.roots.split(" ")),hf=df.length*df[0].length;function Hw(n,e){for(;e;)[n,e]=[e,n%e];return n===1}Array.from({length:hf},(n,e)=>e).filter(n=>Hw(n,hf));const Ww=["player","neutral","enemy","rival","frontier"],qw=n=>`subftl-${n}`,$w=n=>`nomad-${n}`,Xw=n=>`flock-${n}`,jw=n=>`sentry-${n}`,Kw=n=>`battery-${n}`,Zw=n=>`ward-${n}`,ff=[...Ww,...Array.from({length:Gc},(n,e)=>qw(e+1)),...Array.from({length:Vc},(n,e)=>$w(e+1)),...Array.from({length:ka},(n,e)=>Xw(e+1)),...Array.from({length:Ji},(n,e)=>[jw(e+1),Kw(e+1),Zw(e+1)]).flat()],pf={player:"Faction 1",enemy:"Faction 2",rival:"Faction 3",frontier:"Faction 4",neutral:"Neutrals"},Jw={subftl:"Sub-FTL",nomad:"Nomad fleet",sentry:"Sentry",ward:"Wild shield",battery:"Autonomous artillery",flock:"Fighter people"};function Yw(n){if(Object.hasOwn(pf,n))return pf[n];const[e,t]=n.split("-");return Jw[e]+" "+t}const $c=[...ff].sort((n,e)=>uf(n)-uf(e)),Qw=Object.fromEntries($c.map(n=>[n,{label:Yw(n),ink:"",color:0,tint:0}]));let mf=[];function eT(n){const e=new Set(n);mf=$c.filter(i=>e.has(i));let t=0;for(const i of[...mf,...$c.filter(r=>!e.has(r))]){const r=i==="neutral"?ex:tx[t++],s=Number.parseInt(r.slice(1),16),a=c=>Math.round(108+(s>>c&255)*(147/255)),o=i==="neutral"?16777215:a(16)<<16|a(8)<<8|a(0);Object.assign(Qw[i],{ink:r,color:s,tint:o})}}eT(ff);function cn(n,e,t){const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}const Ba=180;function tT(n){return 15+Math.log2(1+n.orbit.radiusAU*3)*16}function Xn(n){return Math.pow(n.radiusEarth,.65)*1.25}function Es(n){return 2.6+Math.sqrt(n.star.radiusSolar)*1.1}function Xc(n){const e=new Map;let t=Es(n)+8;for(const i of n.planets){const r=Xn(i)*(i.appearance.rings?.outerRadius??1),s=Math.max(tT(i),t+r+5);e.set(i.id,s),t=s+r}return e}function nT(n,e){const t=n/1.7+e/(2*Math.PI),i=t-Math.floor(t);return 1-.84*(cn(.12,.21,i)*(1-cn(.34,.47,i)))}const gf=new WeakMap,bf=new P,Di=new fn,Sn=new P,Yi=new P,As=new P,vf=new P,_f=new P,xf=new P,Ga=new P,yf=new P,jc=Math.hypot(1.7,.67);function iT(n){const e=[];for(const{geometry:t,matrix:i}of n){const r=t.getAttribute("position");if(!r)continue;const s=new Float32Array(3*r.count);for(let l=0;l<r.count;l++)bf.fromBufferAttribute(r,l).applyMatrix4(i).toArray(s,l*3);const a=t.index?.array,o=t.drawRange.start,c=Math.min(a?.length??r.count,o+t.drawRange.count);for(let l=o;l+2<c;l+=96){const u=Math.min(l+96,c),d=new kn;for(let h=l;h<u;h++)d.expandByPoint(bf.fromArray(s,(a?a[h]:h)*3));e.push({xyz:s,indices:a,start:l,end:u,box:d})}}return e}function Sf(n,e,t,i){const r=(Math.abs(e.x)<.85?new P(1,0,0):new P(0,0,1)).projectOnPlane(e).normalize();return{at:n.toArray(),face:i,across:r.clone().cross(e).multiplyScalar(t),along:r.multiplyScalar(t),normal:e.clone().multiplyScalar(t)}}function Mf(n,e){const{xyz:t,indices:i}=n;Di.a.fromArray(t,(i?i[e]:e)*3),Di.b.fromArray(t,(i?i[e+1]:e+1)*3),Di.c.fromArray(t,(i?i[e+2]:e+2)*3)}function rT(n,e,t,i){const r=Sf(Sn.fromArray(e),new P(...i).normalize(),t,-1),s=1e-6;for(const a of[-1.7,0,1.7])for(const o of[-.67,0,.67]){Sn.fromArray(e).addScaledVector(r.along,a).addScaledVector(r.across,o);let c=!1;for(const l of n)if(!(l.box.clampPoint(Sn,yf).distanceToSquared(Sn)>s*s)){for(let u=l.start;u+2<l.end;u+=3)if(Mf(l,u),!(Di.getNormal(As).dot(r.normal)<.99*t)&&!(Di.closestPointToPoint(Sn,Yi).distanceToSquared(Sn)>s*s)){c=!0;break}if(c)break}if(!c)return}return r}function sT(n,e,t){Sn.fromArray(e);let i=1/0,r;for(const s of n)if(!(s.box.clampPoint(Sn,yf).distanceToSquared(Sn)>i))for(let a=s.start;a+2<s.end;a+=3){Mf(s,a);const{a:o,b:c,c:l}=Di;if(Di.closestPointToPoint(Sn,Yi),Yi.distanceToSquared(Sn)>=i)continue;As.crossVectors(vf.subVectors(c,o),_f.subVectors(l,o));const u=As.length();if(!(u>1e-14))continue;const d=c.distanceTo(l),h=_f.length(),f=vf.length(),g=d+h+f,b=u/g,p=Math.min(t,b/(jc*1.03));Di.getBarycoord(Yi,Ga);const m=u*Math.min(Ga.x/d,Ga.y/h,Ga.z/f),_=p*jc;m<_&&(xf.copy(o).multiplyScalar(d).addScaledVector(c,h).addScaledVector(l,f).multiplyScalar(1/g),Yi.lerp(xf,(_-m)/(b-m)));const T=Yi.distanceToSquared(Sn)+(jc*(t-p))**2;T>=i||(i=T,As.divideScalar(u),r=Sf(Yi,As,p,a/3))}return r}function aT(n,e,t,i,r){let s=gf.get(n);s||(s={seats:new WeakMap},gf.set(n,s));let a=s.seats.get(e);if(a?.radius!==t||a.facing!==i){const o=s.blocks??=iT(n),c=i?rT(o,e,t,i):sT(o,e,t);a={radius:t,facing:i,seat:c},s.seats.set(e,a)}return a.seat}function oT(){const n=[],e=[],t=[],i=(s,a,o,c)=>{const l=a*.38;for(const[u,d]of[[-s+l,a],[s-l,a],[s,a-l],[s,-a+l],[s-l,-a],[-s+l,-a],[-s,-a+l],[-s,a-l]])n.push(u,o,d),e.push(c)};i(1.7,.67,-.28,.15),i(1.7,.67,.1,.26),i(1.53,.56,.27,.68),i(1.3,.37,.27,.48),i(1.26,.34,.19,.16),i(1.26,.34,.19,1);for(let s=0;s<4;s++)for(let a=0;a<8;a++){const o=s*8+a,c=s*8+(a+1)%8;t.push(o,c,c+8,o,c+8,o+8)}for(let s=1;s<7;s++)t.push(40,40+s,41+s);const r=new yg;return r.setAttribute("position",new ct(n,3)),r.setAttribute("finish",new ct(e,1)),r.setIndex(t),r.instanceCount=0,r}const Va=19;class cT{constructor(e){this.owner=e,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new st({transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
      attribute vec3 site, along, surfaceNormal, across;
      attribute vec4 lensColor;
      attribute float strength, blink, finish, power;
      varying vec4 tint;
      varying float part, cell, emission, opacity, sheen;
      void main() {
        vec3 mounted = site + position.x * along + position.y * surfaceNormal + position.z * across;
        vec4 eye = modelViewMatrix * vec4(mounted, 1.);
        gl_Position = projectionMatrix * eye;
        vec3 face = normalize(normalMatrix * cross(across, along));
        sheen = pow(1. - clamp(dot(face, normalize(-eye.xyz)), 0., 1.), 3.);
        tint = lensColor; part = finish; cell = position.x; emission = power * blink; opacity = strength;
      }`,fragmentShader:`
      varying vec4 tint;
      varying float part, cell, emission, opacity, sheen;
      void main() {
        vec3 metal = mix(vec3(.023,.031,.038),vec3(.21,.23,.24),part);
        float window = smoothstep(.075,.13,abs(cell));
        vec3 lamp = mix(tint.rgb, vec3(1.), tint.a * .27);
        vec3 glass = mix(vec3(.035,.044,.049), lamp, clamp(emission,0.,1.)) * (.68+.32*window);
        glass = mix(glass, vec3(.73,.82,.86), .11*sheen);
        vec3 color = part > .99 ? mix(metal*.24,glass,window) : metal*(.94+.28*sheen);
        gl_FragColor = vec4(color, opacity);
        #include <colorspace_fragment>
      }`});geometry=oT();mesh=new Ye(this.geometry,this.material);buffer;position=new P;linear=new We;along=new P;normal=new P;across=new P;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(e){if(this.buffer&&e<=this.buffer.count)return;const t=Math.max(32,e,(this.buffer?.count??0)*2),i=new Float32Array(t*Va);this.buffer&&(i.set(this.buffer.array),this.geometry.dispose()),this.buffer=new Lg(i,Va).setUsage(35048);const r=[["site",3,0],["lensColor",4,3],["strength",1,7],["blink",1,8],["along",3,9],["surfaceNormal",3,12],["across",3,15],["power",1,18]];for(const[s,a,o]of r)this.geometry.setAttribute(s,new vr(this.buffer,a,o))}begin(e,t=performance.now()/1e3){this.count=0,e?this.mesh.position.copy(e):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:t}add(e,t,i,r,s,a=0,o,c=1){if(s<=0)return;this.reserve(this.count+e.points.length);const l=this.buffer.array;this.linear.setFromMatrix4(i);let u;for(const[d,h]of e.points.entries()){const f=aT(t,h,e.radius,e.facing);if(!f)continue;if(this.position.fromArray(f.at).applyMatrix4(i),this.along.copy(f.along).applyMatrix3(this.linear),this.normal.copy(f.normal).applyMatrix3(this.linear),this.across.copy(f.across).applyMatrix3(this.linear),o){const b=o.normal,p=1.7*Math.abs(b.dot(this.along))+.67*Math.abs(b.dot(this.across))+.28*Math.abs(b.dot(this.normal));if(o.distanceToPoint(this.position)<p)continue}u??=f.at;const g=this.count++*Va;this.position.sub(this.mesh.position).toArray(l,g),r.toArray(l,g+3),l[g+6]=e.whiteHighlight??1,l[g+7]=s,l[g+8]=e.steady||this.seconds===void 0?1:nT(this.seconds,a+d*.48),this.along.toArray(l,g+9),this.normal.toArray(l,g+12),this.across.toArray(l,g+15),l[g+18]=c}return u}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*Va),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function lT(n){const e=n.userData.practicalLamps;if(e?.points?.length)return{...e,steady:!0,color:new be(e.color)}}function uT(n,e){const t=new cT(e);n.updateWorldMatrix(!0,!0);const i=e.matrixWorld.clone().invert(),r=new Ge;return t.begin(),n.traverseVisible(s=>{const a=lT(s);if(a&&s.parent){r.multiplyMatrices(i,s.parent.matrixWorld);const o=s.parent.matrixWorld.clone().invert(),c=[];s.traverseVisible(l=>{l instanceof Ye&&c.push({geometry:l.geometry,matrix:new Ge().multiplyMatrices(o,l.matrixWorld)})}),t.add(a,c,r,a.color,1,0,void 0,a.intensity)}}),t.end(),t}function wf(n,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===2||e===1){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===2)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function dT(n){const e=new Map,t=new Map,i=n.clone();return Tf(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Tf(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Tf(n.children[i],e.children[i],t)}class hT extends Rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bT(t)}),this.register(function(t){return new vT(t)}),this.register(function(t){return new AT(t)}),this.register(function(t){return new RT(t)}),this.register(function(t){return new CT(t)}),this.register(function(t){return new xT(t)}),this.register(function(t){return new yT(t)}),this.register(function(t){return new ST(t)}),this.register(function(t){return new MT(t)}),this.register(function(t){return new gT(t)}),this.register(function(t){return new wT(t)}),this.register(function(t){return new _T(t)}),this.register(function(t){return new ET(t)}),this.register(function(t){return new TT(t)}),this.register(function(t){return new pT(t)}),this.register(function(t){return new Ef(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ef(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new PT(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ds.extractUrlBase(e);a=ds.resolveURL(l,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Pu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Af){try{a[Qe.KHR_BINARY_GLTF]=new DT(e)}catch(d){r&&r(d);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new WT(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:a[d]=new mT;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[d]=new FT(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[d]=new LT;break;case Qe.KHR_MESH_QUANTIZATION:a[d]=new IT;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function fT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Nt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pT{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const u=new be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],dn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Nu(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _g(u),l.distance=d;break;case"spot":l=new bg(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class mT{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,i){const r=[];e.color=new be(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Gt))}return Promise.all(r)}}class gT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class bT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(s,s)}return Promise.all(r)}}class vT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class _T{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class xT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],dn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Gt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class yT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class ST{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(s[0],s[1],s[2],dn),Promise.all(r)}}class MT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class wT{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(s[0],s[1],s[2],dn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Gt)),Promise.all(r)}}class TT{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class ET{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class AT{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class RT{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}}class CT{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}}class Ef{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}}class PT{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const l of r.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(const g of d){const b=new Ge,p=new P,m=new pt,_=new P(1,1,1),T=new Vo(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),T.setMatrixAt(x,b.compose(p,m,_));for(const x in c)if(x==="_COLOR_0"){const S=c[x];T.instanceColor=new ia(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);wt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Af="glTF",Rs=12,Rf={JSON:1313821514,BIN:5130562};class DT{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Af)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Rs,s=new DataView(e,Rs);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===Rf.JSON){const l=new Uint8Array(e,Rs+a,o);this.content=i.decode(l)}else if(c===Rf.BIN){const l=Rs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class FT{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const d=Zc[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=Zc[u]||u.toLowerCase();if(a[u]!==void 0){const h=i.accessors[e.attributes[u]],f=Br[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(const g in f.attributes){const b=f.attributes[g],p=c[g];p!==void 0&&(b.normalized=p)}d(f)},o,l,dn,h)})})}}class LT{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class IT{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class Cf extends Tr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,b=g-l,p=-2*f+3*h,m=f-h,_=1-p,T=m-h+d;for(let x=0;x!==o;x++){const S=a[b+x+o],M=a[b+x+c]*u,E=a[g+x+o],v=a[g+x]*u;s[x]=_*S+T*M+p*E+m*v}return s}}const NT=new pt;class UT extends Cf{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return NT.fromArray(s).normalize().toArray(s),s}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pf={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Df={33071:1001,33648:1002,10497:1e3},Kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OT={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new cs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),n.DefaultMaterial}function Qi(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zT(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(h)}if(r){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(h)}if(s){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function BT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GT(n){let e;const t=n.extensions&&n.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yc(t.attributes):e=n.indices+":"+Yc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Yc(n.targets[i]);return e}function Yc(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qc(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function VT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const HT=new Ge;class WT{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new mg(this.options.manager):this.textureLoader=new Sg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Qi(s,o,r),jn(o,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())s(u,o.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(ds.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Kc[r.type],o=Br[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new zt(l,a,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=Kc[r.type],l=Br[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let b,p;if(f&&f!==d){const m=Math.floor(h/f),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let T=t.cache.get(_);T||(b=new l(o,m*f,r.count*f/u),T=new Do(b,f/u),t.cache.add(_,T)),p=new vr(T,c,h%f/u,g)}else o===null?b=new l(r.count*c):b=new l(o,h,r.count*c),p=new zt(b,c,g);if(r.sparse!==void 0){const m=Kc.SCALAR,_=Br[r.sparse.indices.componentType],T=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,S=new _(a[1],T,r.sparse.count*m),M=new l(a[2],x,r.sparse.count*c);o!==null&&(p=new zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,v=S.length;E<v;E++){const w=S[E];if(p.setX(w,M[E*c]),c>=2&&p.setY(w,M[E*c+1]),c>=3&&p.setZ(w,M[E*c+2]),c>=4&&p.setW(w,M[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(s.samplers||{})[a.sampler]||{};return u.magFilter=Pf[h.magFilter]||1006,u.minFilter=Pf[h.minFilter]||1008,u.wrapS=Df[h.wrapS]||1e3,u.wrapT=Df[h.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=r.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const h=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(b){const p=new Vt(b);p.needsUpdate=!0,h(p)}),t.load(ds.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),jn(d,a),d.userData.mimeType=a.mimeType||VT(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new xu,Pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new qo,Pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return cs}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},c=s.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){const d=r[Qe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],dn),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Gt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=2);const u=s.alphaMode||Jc.OPAQUE;if(u===Jc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Jc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==xi&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new we(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==xi&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==xi){const d=s.emissiveFactor;o.emissive=new be().setRGB(d[0],d[1],d[2],dn)}return s.emissiveTexture!==void 0&&a!==xi&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Gt)),Promise.all(l).then(function(){const d=new a(o);return s.name&&(d.name=s.name),jn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Qi(r,d,s),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ff(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=GT(l),d=r[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Ff(new Rt,l,t),r[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?kT(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const b=u[f],p=a[f];let m;const _=l[f];if(p.mode===Mn.TRIANGLES||p.mode===Mn.TRIANGLE_STRIP||p.mode===Mn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Bm(b,_):new Ye(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Mn.TRIANGLE_STRIP?m.geometry=wf(m.geometry,1):p.mode===Mn.TRIANGLE_FAN&&(m.geometry=wf(m.geometry,2));else if(p.mode===Mn.LINES)m=new $m(b,_);else if(p.mode===Mn.LINE_STRIP)m=new Xo(b,_);else if(p.mode===Mn.LINE_LOOP)m=new _u(b,_);else if(p.mode===Mn.POINTS)m=new ss(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&BT(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),jn(m,s),p.extensions&&Qi(r,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Qi(r,d[0],s),d[0];const h=new tn;s.extensions&&Qi(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new sn(rt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ga(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const d=a[l];if(d){o.push(d);const h=new Ge;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Go(o,c)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){const f=r.channels[d],g=r.samplers[f.sampler],b=f.target,p=b.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,_=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],b=d[3],p=d[4],m=[];for(let T=0,x=h.length;T<x;T++){const S=h[T],M=f[T],E=g[T],v=b[T],w=p[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const R=i._createAnimationTracks(S,M,E,v,w);if(R)for(let F=0;F<R.length;F++)m.push(R[F])}const _=new cg(s,void 0,m);return jn(_,r),_})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));const c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,HT)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){const f=u.userData.pivot,g=d[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new du:l.length>1?u=new tn:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(s.name&&(u.userData.name=s.name,u.name=a),jn(u,s),s.extensions&&Qi(i,u,s),s.matrix!==void 0){const d=new Ge;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new tn;i.name&&(s.name=r.createUniqueName(i.name)),jn(s,i),i.extensions&&Qi(t,s,i);const a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){const h=c[u];h.parent!==null?s.add(dT(h)):s.add(h)}const l=u=>{const d=new Map;for(const[h,f]of r.associations)(h instanceof Pn||h instanceof Vt)&&d.set(h,f);return u.traverse(h=>{const f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Fi[s.path]===Fi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Fi[s.path]){case Fi.weights:u=ls;break;case Fi.rotation:u=us;break;case Fi.translation:case Fi.scale:u=fa;break;default:i.itemSize===1?u=ls:u=fa;break}const d=r.interpolation!==void 0?OT[r.interpolation]:2301,h=this._getArrayFromAccessor(i);for(let f=0,g=c.length;f<g;f++){const b=new u(c[f]+"."+Fi[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Qc(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof us?UT:Cf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qT(n,e,t){const i=e.attributes,r=new kn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){const u=Qc(Br[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new P,c=new P;for(let l=0,u=s.length;l<u;l++){const d=s[l];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const b=Qc(Br[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new zn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function Ff(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(const a in i){const o=Zc[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return tt.workingColorSpace!==dn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),jn(n,e),qT(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?zT(n,e.targets,t):n})}var $T=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),s,a=WebAssembly.instantiate(r,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),T=0;T<m.length;++T){var x=m.charCodeAt(T);_[T]=x>96?x-97:x>64?x-39:x+4}for(var S=0,T=0;T<m.length;++T)_[S++]=_[T]<60?i[_[T]]:(_[T]-60)*64+_[++T];return _.buffer.slice(0,S)}function c(m,_,T,x,S,M,E){var v=m.exports.sbrk,w=x+3&-4,R=v(w*S),F=v(M.length),C=new Uint8Array(m.exports.memory.buffer);C.set(M,F);var I=_(R,x,S,F,M.length);if(I==0&&E&&E(R,w,S),T.set(C.subarray(R,R+x*S)),v(R-v(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(T){var x=T.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function g(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),T=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(T),S=d.length;S<m;++S)d[S]=f(x);for(var S=m;S<d.length;++S)d[S].object.postMessage({});d.length=m,URL.revokeObjectURL(x)}function b(m,_,T,x,S){for(var M=d[0],E=1;E<d.length;++E)d[E].pending<M.pending&&(M=d[E]);return new Promise(function(v,w){var R=new Uint8Array(T),F=++h;M.pending+=m,M.requests[F]={resolve:v,reject:w},M.object.postMessage({id:F,count:m,size:_,source:R,mode:x,filter:S},[R.buffer])})}function p(m){var _=m.data;self.ready.then(function(T){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);c(T,T.exports[_.mode],x,_.count,_.size,_.source,T.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,_,T,x,S){c(s,s.exports.meshopt_decodeVertexBuffer,m,_,T,x,s.exports[l[S]])},decodeIndexBuffer:function(m,_,T,x){c(s,s.exports.meshopt_decodeIndexBuffer,m,_,T,x)},decodeIndexSequence:function(m,_,T,x){c(s,s.exports.meshopt_decodeIndexSequence,m,_,T,x)},decodeGltfBuffer:function(m,_,T,x,S,M){c(s,s.exports[u[S]],m,_,T,x,s.exports[l[M]])},decodeGltfBufferAsync:function(m,_,T,x,S){return d.length>0?b(m,_,T,u[x],l[S]):a.then(function(){var M=new Uint8Array(m*_);return c(s,s.exports[u[x]],M,m,_,T,s.exports[l[S]]),M})}}})();const Li=48,Gr=24,Ii=8,el=Li*Gr,Cs=256,Ps=el*Ii/4,Lf=2048,If=Math.ceil((Ps+2*Lf)/Cs),XT=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${Cs},i/${Cs}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Li}.,${Gr}.)),ivec2(0),ivec2(${Li-1},${Gr-1}));
  return (cell.y*${Li}+cell.x)*${Ii/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Ii};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${Ps}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,jT=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Ii};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${Ps}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${un},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,KT=`
float diffuseConeLoss(int host,vec3 ray,float reach,vec4 star,vec4 layer) {
  if(!uCastVolumeShadows || !uHasLocalCones || shadowTexel(firstShadowTexel()).x==0.) return 0.;
  vec3 eye=-star.xyz/star.w, axes=vec3(layer.y,max(4.*layer.z,.015*layer.y),layer.y);
  vec3 q=eye/axes,v=ray/axes;
  float vv=dot(v,v),mid=-dot(q,v)/vv;
  vec3 side=q+mid*v;
  float depth=1.-dot(side,side);if(depth<=0.)return 0.;
  float h=sqrt(depth/vv),lo=max(0.,mid-h),hi=min(reach,mid+h);if(hi<=lo)return 0.;
  float total=h*(columnPrimitive((hi-mid)/h)-columnPrimitive((lo-mid)/h));
  float lost=localConeLoss(host,layer,eye+lo*ray,ray,hi-lo,mid-lo,h,.25*(hi+lo)*uDustTexelAngle,true);
  return layer.w*clamp(lost/max(.0001,total),0.,1.);
}`;class ZT{data=new Float32Array(Cs*If*4);next=new Float32Array(this.data.length);scores=new Float32Array(el*Ii);texture=new Hi(this.data,Cs,If,1023,1015);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new we(1,1)}};a=new P;b=new P;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,t,i,r,s,a,o){const c=this.uniforms.uHasLocalCones.value;if(!s)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=o?3:Ii;let u=a||this.lastLimit!==l;this.lastLimit=l;for(let S=0;S<i.length;S++){const M=i[S].frame.light.secondary.value;(this.stamps[S]!==M.revision||this.counts[S]!==M.count)&&(u=!0),this.stamps[S]=M.revision,this.counts[S]=M.count}if(!u)return!1;this.count=0,this.next.fill(0,0,el*Ii),this.scores.fill(0);const d=e.projectionMatrix.elements,h=e.matrixWorldInverse,f=.5*d[5]*t,g=.5*Li*d[0],b=.5*Gr*d[5],p=.5*Li*(1-d[8]),m=.5*Gr*(1-d[9]);for(let S=0;S<i.length;S++){if(r[S*4+3]<=0)continue;const{frame:M,position:E}=i[S],v=M.light.secondary.value,w=v.sunRadius,R=r[S*4+1];for(let F=0;F<v.count&&this.count<Lf;F++){const C=v.bodies[F],I=Math.sqrt(C.range2);this.a.set(C.x+E.x,C.y+E.y,C.z+E.z).applyMatrix4(h);const U=f*C.r/Math.max(e.near,this.a.length()-C.r),L=rt.smoothstep(U,o?.65:.33,o?1.6:1.15);if(!L)continue;const O=Math.min(I+R,C.r*I/Math.max(.001,.28*w-C.r)),B=(w+C.r)/I,V=(C.r+B*O)/Math.sqrt(Math.max(.002,1-B*B)),$=1+O/I;this.b.set(E.x+C.x*$,E.y+C.y*$,E.z+C.z*$).applyMatrix4(h);const X=-this.a.z,ne=-this.b.z;if(Math.max(X+C.r,ne+V)<e.near)continue;const se=this.a.x/Math.max(e.near,X),Ce=this.a.y/Math.max(e.near,X),He=this.b.x/Math.max(e.near,ne),Oe=this.b.y/Math.max(e.near,ne),K=C.r/Math.max(.001,X-C.r),ie=V/Math.max(.001,ne-V),ee=p+se*g,xe=m+Ce*b,Me=p+He*g,ye=m+Oe*b,at=g*K*(1+Math.abs(se)),Ne=b*K*(1+Math.abs(Ce)),Ve=g*ie*(1+Math.abs(He)),$e=b*ie*(1+Math.abs(Oe)),Ke=Math.max(0,Math.floor(Math.min(ee-at,Me-Ve)-.15)),it=Math.min(Li-1,Math.floor(Math.max(ee+at,Me+Ve)+.15)),yt=Math.max(0,Math.floor(Math.min(xe-Ne,ye-$e)-.15)),Et=Math.min(Gr-1,Math.floor(Math.max(xe+Ne,ye+$e)+.15));if(Ke>it||yt>Et)continue;const Bt=this.count+1,vt=Me-ee,At=ye-xe,k=Math.max(.001,vt*vt+At*At),Jt=Math.max(at,Ne),ut=Math.max(Ve,$e)-Jt,D=L*Math.min(64,U);let y=!1;for(let H=yt;H<=Et;H++)for(let Z=Ke;Z<=it;Z++){const ae=Z+.5-ee,ce=H+.5-xe,J=rt.clamp((ae*vt+ce*At)/k,0,1),Q=ae-J*vt,le=ce-J*At,Ee=Q*Q+le*le,de=Jt+J*ut+.95;if(Ee>de*de)continue;const oe=D/(1+2*J+Math.max(0,Math.sqrt(Ee)-.7)),Ae=(H*Li+Z)*Ii,ke=Ae+l-1;if(!this.next[Ae]){this.scores[Ae]=oe,this.next[Ae]=Bt,y=!0;continue}if(oe<=this.scores[ke])continue;let ze=ke;for(;ze>Ae&&oe>this.scores[ze-1];)this.scores[ze]=this.scores[ze-1],this.next[ze]=this.next[ze-1],ze--;this.scores[ze]=oe,this.next[ze]=Bt,y=!0}if(!y)continue;const G=4*(Ps+2*this.count++);this.next[G]=C.x,this.next[G+1]=C.y,this.next[G+2]=C.z,this.next[G+3]=C.r,this.next[G+4]=S,this.next[G+5]=L,this.next[G+6]=O}}const _=this.count>0;if(this.uniforms.uHasLocalCones.value=_,!_)return c;const T=4*(Ps+2*this.count);let x=T!==this.used||!c;for(let S=0;!x&&S<T;S++)x=this.next[S]!==this.data[S];return x&&(this.data.set(this.next.subarray(0,T)),this.texture.needsUpdate=!0,this.used=T),x}dispose(){this.texture.dispose()}}const Ha=8,hi=64,tl=2*Math.PI;class JT{constructor(e){this.star=e}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:hi},()=>[]);scores=new Float64Array(Ha);begin(e,t){if(this.changed=!1,this.enabled=e,this.sunRadius=t,!!this.count){this.count=0;for(const i of this.buckets)i.length=0}}add(e,t,i,r,s,a){if(!this.enabled||!(r>.001))return;e-=this.star.x,t-=this.star.y,i-=this.star.z;const o=e*e+t*t+i*i;if(o<=(this.sunRadius+r)**2)return;const c=this.count++;let l=this.bodies[c];!this.changed&&(!l||l.x!==e||l.y!==t||l.z!==i||l.r!==r||l.owner!==s)&&(this.revision++,this.changed=!0),l?(l.x=e,l.y=t,l.z=i,l.r=r,l.range2=o,l.owner=s,l.kind=a):this.bodies[c]=l={x:e,y:t,z:i,r,range2:o,owner:s,kind:a};const u=(Math.atan2(i,e)/tl+.5)*hi,d=Math.sqrt(e*e+i*i),h=this.sunRadius+r,f=d<=h?hi/2:Math.asin(h/d)*hi/tl,g=Math.floor(u-f),b=Math.min(g+hi-1,Math.floor(u+f));for(let p=g;p<=b;p++)this.buckets[p+hi&hi-1].push(c)}visibility(e,t,i,r){if(!this.count)return 1;e-=this.star.x,t-=this.star.y,i-=this.star.z;const s=e*e+t*t+i*i;if(s<=this.sunRadius*this.sunRadius)return 1;const a=Math.floor((Math.atan2(i,e)/tl+.5)*hi)&hi-1;let o=1;for(const c of this.buckets[a]){const l=this.bodies[c];if(l.owner===r)continue;const u=(e*l.x+t*l.y+i*l.z)/s;if(u<=0||u>=1)continue;const d=Math.max(0,l.range2-u*u*s),h=l.r+this.sunRadius*(1-u);if(d>h*h)continue;const f=(1-u)*(1-u)*s+d;if(f<=l.r*l.r)continue;const g=Math.asin(this.sunRadius/Math.sqrt(s)),b=Math.asin(Math.min(.9999,l.r/Math.sqrt(f))),p=Math.asin(Math.min(1,Math.sqrt(d/f)));if(o=Math.min(o,gd(g,b,p)),o<=0)break}return o}select(e,t,i,r,s,a){e-=this.star.x,t-=this.star.y,i-=this.star.z;const o=e*e+t*t+i*i,c=Math.sqrt(o);let l=0;if(!this.count||c<=0)return l;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===s)continue;const h=(e*d.x+t*d.y+i*d.z)/o;if(h<=0||(h-1)*c>r)continue;const f=Math.min(1,h),g=d.r+this.sunRadius*(1-f)+f*r;if(d.range2-h*h*o>g*g)continue;const b=d.r/Math.max(.001,d.r*.08,(1-h)*c-r);if(l===a.length&&b<=this.scores[l-1])continue;let p=Math.min(l,a.length-1);for(;p>0&&b>this.scores[p-1];)a[p].copy(a[p-1]),this.scores[p]=this.scores[p-1],p--;this.scores[p]=b,a[p].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),l=Math.min(a.length,l+1)}return l}}function Nf(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:Ha},()=>new nt)}}}const Uf=`
float sourceVisibility(vec3 point, vec3 sun, float rs, vec4 body) {
  vec3 toSun=sun-point, toBody=body.xyz-point;
  float ls=dot(toSun,toSun), lb=dot(toBody,toBody);
  float front=dot(toBody,toSun);
  if(body.w<=0. || front<=0. || front>=ls || lb<1.e-10) return 1.;
  float distanceSun=sqrt(ls), distanceBody=sqrt(lb);
  float a=min(.9999,rs/distanceSun), b=min(.9999,body.w/distanceBody);
  float separation=length(cross(toSun/distanceSun,toBody/distanceBody));
  if(separation>=a+b) return 1.;
  // Angular radii keep close receivers (in particular rings) consistent with the dust.
  a=asin(a); b=asin(b); separation=asin(min(1.,separation));
  if(separation>=a+b) return 1.;
  if(separation<=abs(a-b)) return max(0.,1.-(b*b)/(a*a));
  float d=separation*separation, aa=a*a, bb=b*b;
  float k=d+aa-bb;
  float sectors=aa*acos(clamp(k/(2.*separation*a),-1.,1.))
    + bb*acos(clamp((d+bb-aa)/(2.*separation*b),-1.,1.));
  float tri=.5*sqrt(max(0.,4.*d*aa-k*k));
  return clamp(1.-(sectors-tri)/(3.14159265*aa),0.,1.);
}`,Wa=`
uniform vec4 uPlanets[${un}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${Ha}];
#endif
${Uf}
float sunlight(vec3 point, vec3 sun) {
  if(uShadowCount==0) return 1.;
  #ifdef RECEIVER_CULLING
    if(uCasterMask==0 && uNearbyCount==0) return 1.;
  #endif
  float visible=1.;
  for(int i=0;i<${un};i++) {
    if(i>=uShadowCount) break;
    #ifdef RECEIVER_CULLING
      if((uCasterMask >> i)==0) break;
      if((uCasterMask & (1 << i))==0) continue;
    #endif
    if(i!=uReceiver) visible=min(visible,sourceVisibility(point,sun,uStarRadius,uPlanets[i]));
  }
  #ifdef RECEIVER_CULLING
    for(int i=0;i<${Ha};i++){
      if(i>=uNearbyCount || visible<=0.) break;
      visible=min(visible,sourceVisibility(point,sun,uStarRadius,uNearby[i]));
    }
  #endif
  return visible;
}`,YT=`
uniform vec4 uBeamStart;
uniform vec3 uBeamEnd, uBeamTint;
vec3 beamIrradiance(vec3 point,vec3 normal,vec3 eye,float gloss) {
  if(uBeamStart.w<=0.) return vec3(0.);
  vec3 axis=uBeamEnd-uBeamStart.xyz;
  float t=clamp(dot(point-uBeamStart.xyz,axis)/max(dot(axis,axis),1e-8),0.,1.);
  vec3 incident=uBeamStart.xyz+t*axis-point;
  float d2=dot(incident,incident);
  float reach2=uBeamStart.w*uBeamStart.w;
  if(d2>9.*reach2) return vec3(0.);
  vec3 l=incident*inversesqrt(max(d2,1e-8));
  float facing=max(0.,dot(normal,l));
  vec3 halfVector=normalize(l+normalize(eye-point)+vec3(1e-6));
  float spec=pow(max(0.,dot(normal,halfVector)),24.)*gloss;
  return uBeamTint*(facing*.75+spec)*(.9/(1.+7.*d2/reach2))*(1.-smoothstep(4.*reach2,9.*reach2,d2));
}`,QT=new be(1,.4,.13);function eE(n,e){return{uStar:{value:n},uBeamStart:{value:new nt},uBeamEnd:{value:new P},uBeamTint:{value:new be},uBlast:{value:new nt},uBlastTint:{value:QT.clone()},uBounceBody:{value:new nt},uBounceColor:{value:new be},occupiedBodies:{value:new Set},secondary:{value:new JT(n)},uStarlight:{value:e},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:un},()=>new nt)}}}const tE=`
// The host's orbit plane contains an optically thin dust layer. Integrate the
// missing direct light along the view ray, using the same finite sun as the rings.
uniform bool uCastVolumeShadows;
// Columns are planet slots, rows are systems. The atlas keeps large galaxies
// within the WebGL 2 uniform limits in both vertex and fragment shaders.
uniform highp sampler2D uGasPlanets;
vec4 gasPlanet(int host, int planet) {
  return texelFetch(uGasPlanets, ivec2(planet,host), 0);
}

#ifdef FILTER_ORBITAL_SHADOWS
uniform float uDustTexelAngle;
#endif

float eclipseLoss(vec3 point, float sunRadius, int host, int caster, vec4 body, int tile, int earlier) {
  float lit=sourceVisibility(point,vec3(0.),sunRadius,body);
  if(lit>=1.) return 0.;
  float before=1.;
  for(int p=0;p<${un};p++) {
    if(p>=caster) break;
    before=min(before,sourceVisibility(point,vec3(0.),sunRadius,gasPlanet(host,p)));
  }
  #ifdef FILTER_ORBITAL_SHADOWS
    // Overlapping station sections and neighbouring rocks remove the same incident light only once.
    if(earlier>0 && before>lit)before=min(before,priorLocalLight(point,sunRadius,host,tile,earlier));
  #endif
  return max(0.,before-lit);
}

float blockedColumn(vec3 eye, vec3 ray, float span, float mid, float halfChord,
                    int host, int caster, float sunRadius, float halfTexel, vec4 body, float reach, int tile, int earlier) {
  if(body.w<=0.) return 0.;
  float orbitalRadius=length(body.xyz);
  if(orbitalRadius<=sunRadius+body.w) return 0.;
  vec3 axis=body.xyz/orbitalRadius, fromBody=eye-body.xyz;
  float z=dot(fromBody,axis), dz=dot(ray,axis);
  float lo=0., hi=span;
  if(dz>1.e-5) lo=max(lo,(-body.w-z)/dz);
  else if(dz< -1.e-5) hi=min(hi,(-body.w-z)/dz);
  else if(z< -body.w) return 0.;
  if(hi<=lo) return 0.;

  if(reach>0.){
    if(dz>1.e-5) hi=min(hi,(reach-z)/dz);
    else if(dz< -1.e-5) lo=max(lo,(reach-z)/dz);
    else if(z>reach) return 0.;
    if(hi<=lo) return 0.;
  }
  // Enclose just the section of penumbra traversed inside the dusty layer.
  float sine=(sunRadius+body.w)/orbitalRadius;
  float lastZ=max(z+lo*dz,z+hi*dz);
  float invCos=inversesqrt(1.-sine*sine);
  float envelope=(body.w+sine*max(lastZ,0.))*invCos;
  #ifdef FILTER_ORBITAL_SHADOWS
    // Project a sky texel into the orbital plane across the shadow axis.
    float beam=halfTexel*sqrt(max(0.,1.-dz*dz))/max(abs(ray.y),.25);
    beam*=smoothstep(.24,.64,beam/body.w);
    vec3 across=vec3(-axis.z,0.,axis.x);
    envelope+=beam;
  #endif
  vec3 side=fromBody-z*axis, slope=ray-dz*axis;
  float a=dot(slope,slope);
  if(a>1.e-7) {
    float closest=-dot(side,slope)/a;
    vec3 impact=side+closest*slope;
    float h2=(envelope*envelope-dot(impact,impact))/a;
    if(h2<=0.) return 0.;
    float h=sqrt(h2);
    lo=max(lo,closest-h); hi=min(hi,closest+h);
  } else if(dot(side,side)>envelope*envelope) return 0.;
  if(hi<=lo) return 0.;

  // Gauss-Legendre quadrature is confined to the potential eclipse. Even a
  // narrow planet can intercept the ray when viewed along the orbital plane.
  const vec4 nodes=vec4(.06943184,.33000948,.66999052,.93056816);
  const vec4 weights=vec4(.17392742,.32607258,.32607258,.17392742);
  float loss=0.;
  for(int i=0;i<4;i++) {
    float t=mix(lo,hi,nodes[i]), d=(t-mid)/halfChord;
    float density=max(0.,1.-d*d);
    vec3 point=eye+ray*t;
    float blocked;
    #ifdef FILTER_ORBITAL_SHADOWS
      if(beam>.0001) {
        // Intersect the pixel with the actual penumbra before sampling. A thin
        // cone shares its shadow over adjacent texels as the camera moves.
        vec3 relative=point-body.xyz;
        float axial=dot(relative,axis);
        vec3 radial=relative-axial*axis;
        float lateral=dot(radial,across);
        float outer=max(0.,body.w+sine*axial)*invCos;
        float width2=outer*outer-max(0.,dot(radial,radial)-lateral*lateral);
        if(width2<=0.) continue;
        float width=sqrt(width2);
        float left=max(-beam,-lateral-width), right=min(beam,-lateral+width);
        if(right<=left) continue;
        float halfSpan=.5*(right-left);
        vec3 middle=point+.5*(left+right)*across, offset=.57735027*halfSpan*across;
        blocked=.5*halfSpan/beam*(eclipseLoss(middle-offset,sunRadius,host,caster,body,tile,earlier)
                                 +eclipseLoss(middle+offset,sunRadius,host,caster,body,tile,earlier));
      } else
    #endif
    {
      blocked=eclipseLoss(point,sunRadius,host,caster,body,tile,earlier);
    }
    loss+=weights[i]*density*density*blocked;
  }
  return (hi-lo)*loss;
}
`,qa=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,Of=`
precision highp sampler3D;
${Uf}
#ifdef FILTER_ORBITAL_SHADOWS
${XT}
#endif
${tE}
#ifdef FILTER_ORBITAL_SHADOWS
${jT}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${Zt}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${Zt}]; // RGB scattered light and a system-stable density seed
${qa}

// Exact optical column of a broad world-space density wave with exponential distance weighting.
float ambientColumn(vec3 ray, float reach) {
  vec3 k = vec3(.00023,-.00017,.00012);
  float u = min(reach/7800.,16.);
  float decay = exp(-u);
  float phase = dot(cameraPosition,k)+.8;
  float b = dot(ray,k)*7800.;
  float end = phase+b*u;
  float wave = (cos(phase)-b*sin(phase)-decay*(cos(end)-b*sin(end)))/(1.+b*b);
  return clamp(.36*(1.-decay+.17*wave),0.,.42);
}

// Integrate the softened inverse-square light field through a smooth, finite cloud.
// t is measured from closest approach in units of its radius. Clipping both ends
// lets a camera or opaque receiver sit inside the illuminated gas.
float starlitColumn(vec3 ray, float reach, vec4 star, float seed, float along, vec3 side, float b2) {
  float h = sqrt(1.-b2);
  float lo = max(-h,-along), hi = min(h,reach*star.w-along);
  if (hi<=lo) return 0.;
  float a = .25+b2, root = sqrt(a), span = hi-lo;
  float angle = atan(span*root,a+lo*hi);
  // Integral of (1-r²)² / ((.25+r²)*1.25²). Both value and slope vanish at the edge.
  float cubicMean = (lo*lo+lo*hi+hi*hi)/3.;
  float column = max(0.,angle/root-span*(.8+.64*(1.-b2-cubicMean)))/1.9753;
  vec3 chord = ray*clamp(0.,lo,hi)-side;
  float density = textureLod(uMediumNoise,vec3(9.7,17.5,23.1)*seed+chord*.37,2.).r;
  float foreground = max(0.,along+.5*(hi+lo))/star.w;
  return column*(.72+.56*density)*(1.-gasExtinction(foreground));
}

uniform vec4 uOrbitLayer[${Zt}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${Zt}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${KT}
#endif

vec2 orbitalColumn(int host,vec3 ray,float reach,vec4 star) {
  vec4 layer=uOrbitLayer[host];
  vec3 eye=-star.xyz/star.w, axes=vec3(layer.y,layer.z,layer.y);
  vec3 q=eye/axes, v=ray/axes;
  float speed2=dot(v,v), mid=-dot(q,v)/speed2;
  vec3 impact=q+v*mid;
  float depth=1.-dot(impact,impact);
  if(depth<=0.) return vec2(0.,1.);
  float halfChord=sqrt(depth/speed2);
  float lo=max(0.,mid-halfChord), hi=min(reach,mid+halfChord);
  if(hi<=lo) return vec2(0.,1.);
  float total=halfChord*(columnPrimitive((hi-mid)/halfChord)-columnPrimitive((lo-mid)/halfChord));
  // Integrate the dust density up to the foreground surface, or to the edge of the disc.
  float density=total*depth*depth/layer.z;
  float column=layer.w*(1.-exp(-1.45*density));
  float visibility=1.;
  if(uCastVolumeShadows) {
    vec3 start=eye+ray*lo;
    float lost=0., halfTexel=0.;
    #ifdef FILTER_ORBITAL_SHADOWS
      halfTexel=.25*(hi+lo)*uDustTexelAngle;
    #endif
    for(int p=0;p<${un};p++) {
      lost+=blockedColumn(start,ray,hi-lo,mid-lo,halfChord,host,p,layer.x,halfTexel,gasPlanet(host,p),0.,0,0);
    }
    #ifdef FILTER_ORBITAL_SHADOWS
    if(uHasLocalCones) lost+=localConeLoss(host,layer,start,ray,hi-lo,mid-lo,halfChord,halfTexel,false);
    #endif
    visibility=1.-clamp(lost/max(total,.0001),0.,1.);
  }
  return vec2(column,visibility);
}

vec4 gasPath(vec3 ray, float reach, out float cloudDepth) {
  cloudDepth = 0.;
  float opacity = ambientColumn(ray,reach);
  vec3 scatter = opacity*vec3(.00355,.0027,.0059);
  for (int i=0; i<${Zt}; i++) {
    if (i>=uGasStarCount) break;
    vec4 light = uGasRadiance[i];
    vec4 star=uGasStars[i], layer=uOrbitLayer[i];
    float along=dot(star.xyz,ray);
    vec3 side=star.xyz-along*ray;
    float b2=dot(side,side);
    float beyond=along-clamp(along,0.,reach*star.w);
    float segment2=b2+beyond*beyond;
    // The surface-to-eye segment cannot receive either component from a system
    // entirely outside these spheres. Test once before integrating any casters.
    float orbitRadius=layer.y*star.w;
    bool inDisc=layer.w>0. && segment2<orbitRadius*orbitRadius;
    if(segment2>=1. && !inDisc) continue;
    float column=segment2<1. ? starlitColumn(ray,reach,star,light.w,along,side,b2) : 0.;
    vec3 hostLight=light.rgb*column;
    if(inDisc) {
      vec2 plane=orbitalColumn(i,ray,reach,star);
      float peak=max(max(light.r,light.g),light.b);
      vec3 dust=.0095*plane.x*mix(light.rgb,vec3(peak),.14)/max(.0048,peak);
      float fill=uOrbitFill[i];
      // Apportion a fraction of this star's diffuse light to the same dusty column.
      // Across a fully lit system that fraction has already been counted once.
      vec3 sharedLight=(1.-fill)*min(hostLight,dust);
      hostLight+=fill*dust*plane.y-sharedLight*(1.-plane.y);
      #ifdef FILTER_ORBITAL_SHADOWS
        hostLight*=1.-.88*diffuseConeLoss(i,ray,reach,star,layer);
      #endif
    }
    scatter+=hostLight;
    cloudDepth += column*min(1.,480.*max(light.r,max(light.g,light.b)));
  }
  return vec4(scatter,1.-opacity);
}
vec4 gasPath(vec3 ray, float reach) {
  float unusedDepth;
  return gasPath(ray,reach,unusedDepth);
}`,Ds=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class nE{group=new tn;dust;material;haze={value:!0};nearPan=new pt;farPan=new pt;orbitalTransmission=new we(1,1);constructor(){const e=qt(619),t=[],i=[],r=[],s=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:qt(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:qt(3109)}],a=new pt().setFromAxisAngle(new P(0,0,1),.42),o=new P,c=new be;for(const{count:g,isotropic:b,radius:p,depth:m,sample:_}of s)for(let T=0;T<g;T++){const x=_()*Math.PI*2,S=T<b?_()*2-1:(_()+_()+_()-1.5)*.33,M=Math.sqrt(1-S*S);o.set(Math.cos(x)*M,S,Math.sin(x)*M).multiplyScalar(p+_()*m).applyQuaternion(a),t.push(o.x,o.y,o.z);const E=_();c.setHSL(E<.12?.055+E*.35:.55+E*.15,.09+_()*.23,.62+_()*.3),i.push(c.r,c.g,c.b),r.push(1+_()**3*2.4)}const l=new Rt;l.setAttribute("position",new ct(t,3)),l.setAttribute("color",new ct(i,3)),l.setAttribute("aSize",new ct(r,1)),this.material=new st({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${qa}
        attribute float aSize; uniform float uPixelRatio; uniform bool uHaze; uniform vec2 uOrbitalSky; varying vec4 vColor;
        uniform vec4 uNearPan, uFarPan;
        void main(){
          float shellRadius=length(position);
          vec4 pan=shellRadius<12000. ? uNearPan : uFarPan;
          vec3 star=position+2.*cross(pan.xyz,cross(pan.xyz,position)+pan.w*position);
          vec3 skyRay=star+(modelMatrix[3].xyz-cameraPosition);
          float distanceToEye=length(skyRay);
          float elevation=skyRay.y/distanceToEye;
          float sky=mix(uOrbitalSky.x,uOrbitalSky.y,smoothstep(-.18,.18,elevation));
          // Some of the inner shell lies in front of the local orbital haze.
          float foreground=1.-smoothstep(9500.,12000.,shellRadius);
          sky=mix(sky,1.,.82*foreground);
          vColor=vec4(color*(uHaze ? 1.-gasExtinction(distanceToEye) : 1.),sky);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(star,1.);
          // Optical shell depth changes the apparent angle. Game bodies always occlude the sky.
          gl_Position.z=gl_Position.w;
          gl_PointSize=aSize*uPixelRatio;
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new ss(l,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const d=[],h=[];for(let g=0;g<5600;g++){const b=e()*Math.PI*2,p=300+Math.pow(e(),.65)*10800,m=(e()+e()+e()-1.5)*3300;d.push(p*Math.cos(b),m+p*.19*Math.sin(b*2),p*Math.sin(b)),h.push(.45+e()**4*3.8)}const f=new Rt;f.setAttribute("position",new ct(d,3)),f.setAttribute("aSize",new ct(h,1)),this.dust=new ss(f,new st({transparent:!0,depthWrite:!1,blending:2,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${qa}
        attribute float aSize; uniform float uFocal, uPixelRatio; uniform bool uHaze;
        varying float vLight;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          float px=aSize*uFocal/max(1.,-mv.z);
          gl_PointSize=clamp(px,.85*uPixelRatio,3.4*uPixelRatio);
          vLight=clamp(px/uPixelRatio,.07,.8)*smoothstep(8.,85.,-mv.z);
          if(uHaze) vLight*=1.-gasExtinction(length(mv.xyz));
          gl_Position=projectionMatrix*mv;
          // Dust keeps its parallax while resolved celestial surfaces occlude it.
          gl_Position.z=gl_Position.w*.9999999;
        }`,fragmentShader:`varying float vLight;
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,t){const i=e.getWorldDirection(new P).cross(t),r=i.length();if(r<1e-10)return;i.divideScalar(r);const s=new pt;this.nearPan.premultiply(s.setFromAxisAngle(i,r*.06)).normalize(),this.farPan.premultiply(s.setFromAxisAngle(i,r*.022)).normalize()}update(e,t,i,r,s){const a=4800*Math.tanh(Math.log(Math.max(1,t)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-a).add(e.position),this.haze.value=s,this.material.uniforms.uDensity.value=.72+Math.min(1,t/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=r*i}dispose(){this.group.traverse(e=>{e instanceof ss&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const iE=`
uniform float uMeshSegments;
varying vec3 vLocalStarlight;
float terrainDaylight(vec3 radial,float receiver,float solar,float disc,float amplitude) {
  float coreRatio=min(1.,(1.-amplitude)/receiver);
  float horizon=-sqrt(max(0.,1.-coreRatio*coreRatio));
  float cosElevation=sqrt(max(0.,1.-solar*solar));
  float center=solar*sqrt(1.-disc*disc), halfWidth=disc*cosElevation;
  float upperLimb=solar>0. && cosElevation<disc ? 1. : center+halfWidth;
  float lowerLimb=solar<0. && cosElevation<disc ? -1. : center-halfWidth;
  if(upperLimb<=horizon) return 0.;
  if(solar>.99999) return 1.;
  vec3 light=normalize(vLocalStarlight);
  vec3 tangent=normalize(light-dot(light,radial)*radial);
  float level=max(0.,log2(float(textureSize(uTerrain,0).x)/uMeshSegments)-.6);
  float q=max(.016,3.141593/uMeshSegments);
  for(int i=0;i<16;i++) {
    // q is tan(arc distance). Project each candidate onto the tangent plane
    // at the receiver, accounting for curvature on both sides of the terminator.
    float radialFactor=sqrt(1.+q*q);
    float upper=(1.-receiver*radialFactor/(1.+amplitude))/q;
    if(upper*inversesqrt(1.+upper*upper)<lowerLimb) break;
    vec3 dir=(radial+q*tangent)/radialFactor;
    vec2 uv=vec2(atan(dir.z,-dir.x)*.159154943,.5+asin(clamp(dir.y,-1.,1.))*.318309886);
    float height=textureLod(uTerrain,terrainUV(uv),level).r;
    float radius=1.+amplitude*(2.*height-1.);
    float slope=(1.-receiver*radialFactor/radius)/q;
    horizon=max(horizon,slope*inversesqrt(1.+slope*slope));
    if(horizon>=upperLimb) return 0.;
    q*=1.35;
  }
  if(horizon<=lowerLimb) return 1.;
  // Fraction of a circular photosphere above a locally straight skyline.
  float d=clamp((solar*sqrt(max(0.,1.-horizon*horizon))-horizon*cosElevation)/disc,-1.,1.);
  return .5+(asin(d)+d*sqrt(max(0.,1.-d*d)))*.318309886;
}`,kf=`
${Of}
uniform bool uMediumEnabled;
varying vec4 vGasPath;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying float vRadius;
void projectBody(vec3 vertex) {
  vLocal=position;
  vCenter=modelMatrix[3].xyz;
  vRadius=length(modelMatrix[0].xyz);
  vNormal=normalize(mat3(modelMatrix)*normal);
  vWorld=(modelMatrix*vec4(vertex,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  vec3 sight=vWorld-cameraPosition;
  float dist=length(sight);
  vGasPath=uMediumEnabled ? gasPath(sight/max(dist,.001),dist) : vec4(0.,0.,0.,1.);
}`,nl=`${kf}
void main(){projectBody(position);}`,il=`
uniform sampler2D uTerrain;
uniform float uWeatherTime;
#ifdef HEIGHT_PASS
uniform float uMeshSegments;
vec4 deckSample(vec2 uv) {
  float level=max(0.,log2(float(textureSize(uTerrain,0).x)/uMeshSegments)-.6);
  return textureLod(uTerrain,uv,level);
}
#else
vec4 deckSample(vec2 uv) { return texture(uTerrain,uv); }
#endif
vec4 gasDeck(vec2 uv, float altitude) {
  float latitude=(uv.y-.5)*3.14159265;
  float jet=sin(12.*latitude+.90*sin(4.*latitude)+altitude*.67);
  vec2 wind=vec2((.061+.049*altitude)*jet*cos(latitude),
                 .0055*sin(5.*latitude+altitude)*cos(latitude));
  float phase=fract(uWeatherTime*.031+.23*altitude);
  uv.x+=uWeatherTime*(.00115-.00225*altitude);
  vec4 a=deckSample(uv+wind*(phase-.5));
  vec4 b=deckSample(uv+wind*(fract(phase+.5)-.5));
  return mix(a,b,abs(2.*phase-1.));
}`,zf=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,Bf=`
#define HEIGHT_PASS
${kf}
${il}
${zf}
uniform float uRelief,uReliefScale,uSurfaceDetail;
uniform int uKind;
uniform vec4 uDetailSwitches;
varying vec2 vTerrainUv;
vec3 reliefVertex(float altitude) {
  vTerrainUv=terrainUV(uv);
  vec3 local=position;
  if(uKind==5) local.y*=.955;
  if(uDetailSwitches.z<.5) return local;
  float height;
  if(uKind==5 && uSurfaceDetail*uDetailSwitches.x>0.) {
    vec2 windUV=altitude>0. ? vec2(vTerrainUv.x+.217,.5+(vTerrainUv.y-.5)*.93) : vTerrainUv;
    height=gasDeck(windUV,altitude).r;
  } else height=deckSample(vTerrainUv).r;
  return local*(1.+uRelief*uReliefScale*(2.*height-1.));
}`,rE=`${Bf}
void main() { projectBody(reliefVertex(1.)); }`,Gf=`${Bf}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,Vf=`
uniform sampler2D uRingMap;
uniform vec2 uRingBounds;
uniform vec3 uRingNormal;
uniform float uRingOpacity;
uniform bool uFineSurfaceLight;
float ringTransmission(vec3 p,vec3 l,float starDistance,float sunAngle) {
  if(uShadowCount==0 || uRingBounds.y<=0.) return 1.;
  float cosine=dot(uRingNormal,l);
  if(abs(cosine)<.002) return 1.;
  float t=-dot(p,uRingNormal)/cosine;
  if(t<=0. || t>=starDistance) return 1.;
  float r=length(p+t*l), span=uRingBounds.y-uRingBounds.x;
  float u=(r-uRingBounds.x)/span;
  float penumbra=sunAngle*t/(span*max(abs(cosine),.07));
  if(u< -penumbra || u>1.+penumbra) return 1.;
  float w=max(fwidth(u),.52*penumbra);
  float level=max(0.,log2(max(.001,w)*1024.));
  vec2 uv=vec2(u,.5);
  float a=textureLod(uRingMap,uv,level).a;
  // One mip-filtered optical depth resolves the broad penumbra on a tight budget.
  float tau=-1.55/max(abs(cosine),.13);
  if(!uFineSurfaceLight || penumbra<.001) return mix(1.,exp(tau*a),uRingOpacity);
  float b=textureLod(uRingMap,uv+vec2(.68*penumbra,0.),level).a;
  float c=textureLod(uRingMap,uv-vec2(.68*penumbra,0.),level).a;
  vec3 clear=exp(tau*vec3(a,b,c));
  return mix(1.,dot(clear,vec3(.5,.25,.25)),uRingOpacity);
}`,sE=`
${Ds}
#define RECEIVER_CULLING
${Wa}
${Vf}
${il}
uniform vec3 uBase,uAccent,uStar,uStarlight;
uniform float uOpacity,uCloudShell;
varying vec3 vWorld,vNormal,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;
void main() {
  vec2 uv=vec2(vTerrainUv.x+.217,.5+(vTerrainUv.y-.5)*.93);
  vec4 cloud=gasDeck(uv,1.);
  float wisps=smoothstep(.49,.76,.66*cloud.a+.34*cloud.g);
  float opticalDepth=.58*wisps*(.43+.57*cloud.g)+.13*cloud.b;
  vec3 n=normalize(vNormal), l=normalize(uStar-vWorld), v=normalize(cameraPosition-vWorld);
  float mu=max(dot(n,v),0.), solar=dot(n,l);
  float alpha=1.-exp(-opticalDepth/max(mu,.16));
  if(alpha<.006) discard;
  // The dilute upper clouds reveal the deeper deck between streaks.
  vec3 tint=mix(mix(uBase,uAccent,.63),vec3(.91,.91,.86),.42+.33*wisps);
  float day=smoothstep(-.06,.12,solar)*sqrt(max(solar,0.));
  float radius=vRadius/uCloudShell, distanceToStar=distance(uStar,vWorld);
  float light=day*sunlight(vWorld,uStar)*ringTransmission(
    (vWorld-vCenter)/radius,l,distanceToStar/radius,uStarRadius/distanceToStar);
  gl_FragColor=vec4(throughGas(tint*(.008+light*uStarlight*1.17),vGasPath),uOpacity*alpha);
  #include <colorspace_fragment>
}`,Hf=`
precision highp sampler3D;
${Ds}
#define RECEIVER_CULLING
${Wa}
${Vf}
${il}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${YT}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${zf}
${iE}
uniform sampler2D uTerrainSlope;
void main() {
  vec3 p=normalize(vLocal),n=normalize(vNormal);
  vec4 terrain;
  if(uKind==5 && uSurfaceDetail*uDetailSwitches.x>0.) {
    terrain=gasDeck(vTerrainUv,0.);
    if(uSurfaceDetail<1.) terrain=mix(texture(uTerrain,vTerrainUv),terrain,uSurfaceDetail);
  } else terrain=texture(uTerrain,vTerrainUv);
  // Pigment, relief and weather are always present. Add sub-texel grain only
  // when measured cadence permits its trilinear 3D fetch.
  vec2 grain=uFineSurfaceLight ? texture(uGrain,p*6.9+vec3(.13,.29,.57)).rg
                              : vec2(.38+.24*terrain.a,.42+.16*terrain.g);
  float pigment=terrain.g,feature=terrain.b,aux=terrain.a;
  vec3 col;
  float liquid=0.,ice=0.,molten=0.,cloud=0.;
  if(uKind==0) {
    col=mix(uBase*.42,uAccent*.92,pigment);
    col*=1.-.32*aux; col=mix(col,uAccent*1.12,feature*.69);
  } else if(uKind==1) {
    col=mix(uAccent*.91,uBase*.77,pigment);
    col*=.82+.22*aux; col=mix(col,uBase*.38,feature*.72);
  } else if(uKind==2) {
    col=mix(uBase*.63,vec3(.15,.113,.112),pigment)*(.62+.5*grain.g);
    molten=feature; col=mix(col,uAccent*.50,aux*.66);
  } else if(uKind==3) {
    col=mix(uBase*.58,uAccent*1.04,pigment)*(.87+.17*aux);
    col=mix(col,uBase*vec3(.22,.43,.57),feature*.84);
    col=mix(col,vec3(.75,.85,.89),smoothstep(.58,.98,aux)*.69);
    ice=.34+.53*aux;
  } else if(uKind==4) {
    liquid=1.-pigment;
    vec3 sea=mix(uBase*.42,mix(uBase*1.5,vec3(.028,.28,.26),.47),pow(clamp(aux/.44,0.,1.),3.));
    vec3 verdant=mix(vec3(.08,.16,.065),uAccent*.75,.57+.26*grain.r);
    vec3 land=mix(verdant,vec3(.45,.35,.245),smoothstep(.36,.76,feature));
    land=mix(land,vec3(.84,.86,.81),smoothstep(.69,.93,feature));
    col=mix(sea,land,pigment);
    float polar=smoothstep(.45,.97,aux);
    ice=polar; liquid*=(1.-polar); col=mix(col,vec3(.73,.83,.82),polar);
    vec2 currents=texture(uGrain,p*1.17+vec3(uCloudPhase,.281,.71)).rg;
    float weather=texture(uGrain,p*2.63+vec3(.38*currents.y,.27*currents.x,uCloudPhase)).r;
    cloud=uDetailSwitches.x*smoothstep(.51,.69,.58*weather+.42*currents.x);
    col=mix(col,vec3(.84,.89,.94),cloud*.92); liquid*=1.-cloud;
  } else if(uKind==5) {
    col=mix(uBase*.52,uAccent*1.06,pigment)*(.79+.42*aux);
    vec3 vortex=mix(uBase*vec3(1.36,.85,.71),uAccent*1.21,smoothstep(.30,.74,aux));
    col=mix(col,vortex,feature*.88);
  } else if(uKind==6) {
    col=mix(uBase*.51,uAccent*.68,pigment*.74)*(.68+.47*aux);
    col=mix(col,uAccent*1.17,feature*.81);
  } else {
    col=mix(uBase*.48,uAccent*.92,pigment)*(.67+.31*aux);
    col=mix(col,mix(uAccent,vec3(.64,.89,.96),.47),feature*.79);
  }
  col*=.93+.13*grain.r;
  vec3 east=vEast*inversesqrt(max(dot(vEast,vEast),1.e-12)), north=cross(n,east);
  vec2 slopeMap=vec2(0.);
  if(uRelief>0.) {
    slopeMap=(texture(uTerrainSlope,vTerrainUv).rg-.5)*2.5;
    slopeMap.y=slopeMap.y*uMapFrame.y+2.*uMapFrame.z*length(p.xz)*slopeMap.x;
    slopeMap*=uRelief*uReliefScale/.05;
  }
  slopeMap+=(grain-vec2(.5,.65))*(.055+.07*liquid);
  if(uKind==7) slopeMap+=.195*vec2(cos(6.283*aux),sin(6.283*aux));
  vec3 terrainNormal=normalize(n-uDetailSwitches.z*(east*slopeMap.x+north*slopeMap.y));
  vec3 toStar=uStar-vWorld,l=normalize(toStar),v=normalize(cameraPosition-vWorld);
  float mu=clamp(dot(n,v),0.,1.),solar=dot(n,l);
  float slope=dot(terrainNormal,l);
  float lit=0.;
  float stellarDisc=clamp(uStarRadius/max(length(toStar),.001),.00001,1.);
  float limb=clamp(stellarDisc,.001,.08);
  float terrainWeight=0.;
  if(uShadowCount>0 && uKind!=5 && uDetailSwitches.z>.5 && uRelief>0.)
    terrainWeight=smoothstep(48.,96.,uMeshSegments);
  float terrainDay=1.;
  if(terrainWeight>0.) terrainDay=terrainDaylight(p,length(vLocal),solar,stellarDisc,uRelief*uReliefScale);
  if(solar>-.16 || (terrainWeight>0. && terrainDay>0.))
    lit=sunlight(vWorld,uStar)*ringTransmission((vWorld-vCenter)/vRadius,l,length(toStar)/vRadius,uStarRadius/length(toStar));
  float direct=pow(max(0.,slope),.73)*mix(smoothstep(-.105,.07,solar),terrainDay,terrainWeight)*lit;
  // Airless terrain gets a small exposure floor and a finite stellar terminator.
  float air=clamp(uAtmosphere,0.,1.);
  float vacuumDirect=max(0.,slope)*mix(smoothstep(-limb,limb,solar),terrainDay,terrainWeight)*lit;
  float surfaceLight=lit*mix(1.,terrainDay,terrainWeight);
  // Broad sky light still distinguishes a sunken floor from an exposed rim at night.
  float skyView=1.;
  if(uSurfaceDetail>.01 && uKind!=5 && uDetailSwitches.z>.5) {
    float neighbourhood=log2(float(textureSize(uTerrain,0).x)/90.);
    float surrounding=textureLod(uTerrain,vTerrainUv,neighbourhood).r;
    skyView=1.-clamp((surrounding-terrain.r)*3.4,0.,.68)*uSurfaceDetail*uReliefScale;
  }
  vec3 light=col*(.004*skyView+uStarlight*1.14*mix(vacuumDirect,direct,air));
  #ifdef ORBITAL_EXPOSURE
    // Lift the photographic toe using the material's albedo and sky visibility.
    // This preserves colour, strata and terrain occlusion in the night exposure.
    light+=vec3(.028,.032,.039)*sqrt(max(col,vec3(0.)))*skyView*(1.-smoothstep(-.12,.18,solar));
  #endif
  if((liquid>0. || ice>0.) && solar>0. && surfaceLight>0.) {
    vec3 h=normalize(v+l);
    float shine=pow(max(dot(terrainNormal,h),0.),mix(120.,280.,liquid));
    float fresnel=.07+.93*pow(1.-max(dot(v,h),0.),5.);
    light+=uStarlight*(liquid*2.5+ice*.64)*shine*(.24+fresnel)*solar*surfaceLight;
    if(uKind==3 && uSurfaceDetail>0.) {
      // Snow scatters broadly; the smoother exposed ice shelves reflect the
      // stellar disc in a tight lobe clipped by the fractured edges and shadow.
      float clearIce=(1.-feature)*(.34+.66*(1.-aux));
      vec3 sheet=normalize(mix(n,terrainNormal,.32));
      float reflection=max(0.,dot(sheet,h));
      float broad=.22*pow(reflection,27.);
      float glint=2.65*clearIce*pow(reflection,mix(140.,420.,clearIce));
      light+=uStarlight*mix(vec3(.82,.94,1.),vec3(1.),clearIce)
             *(broad+glint)*(.45+.55*fresnel)*sqrt(solar)*surfaceLight*uSurfaceDetail;
    }
  }
  if(uKind>=6 && solar>0. && surfaceLight>0.) {
    vec3 h=normalize(v+l);
    float facet=max(0.,dot(terrainNormal,h));
    if(uKind==6) {
      vec3 metal=mix(uBase,uAccent,.37+.50*feature);
      light+=uStarlight*metal*(1.8*pow(facet,19.)+3.8*aux*pow(facet,110.))*surfaceLight*solar;
    } else {
      vec3 mineral=mix(vec3(.76,.91,1.),uAccent,.29);
      light+=uStarlight*mineral*(.24*pow(facet,21.)+2.35*pow(facet,185.))*surfaceLight*solar;
    }
  }
  if(uKind==2 && uDetailSwitches.y>.5) {
    // The channel core is incandescent even on the night side. The wider,
    // cooler flow bed stores heat and illuminates the adjacent crust.
    float pulse=.5+.5*sin(uWeatherTime*.63+6.1*pigment+8.*aux+1.4*sin(uWeatherTime*.21+8.*p.y));
    float heat=molten*(.76+.24*mix(.5,pulse,uSurfaceDetail));
    vec3 ember=mix(vec3(.69,.038,.004),uAccent,.25);
    light+=ember*(.22*aux*aux+.27*heat)
          +mix(vec3(1.,.17,.016),vec3(1.,.80,.32),heat*heat)*(1.9*heat);
  }
  if(uAtmosphere>0. && lit>0.) {
    float horizon=pow(1.-mu,3.)*uAtmosphere;
    float twilight=1.-smoothstep(.03,.52,abs(solar));
    vec3 air=mix(uAtmosphereColor,vec3(.86,.38,.18),twilight*.49);
    light+=air*uStarlight*horizon*(.22+.24*twilight)*smoothstep(-.16,.39,solar)*lit;
  }
  if(uSettled>.5 && solar<.12 && uSurfaceDetail>.02) {
    // Clusters follow terrain coordinates as the planet turns. Large pixels suppress aliasing.
    vec2 grid=vTerrainUv*vec2(290.,145.);
    vec2 cell=floor(grid);
    float seed=fract(sin(dot(cell,vec2(37.3,19.7)))*4375.19);
    float clusters=smoothstep(.46,.66,texture(uTerrain,vTerrainUv*3.).g);
    float lamp=exp(-13.*dot(fract(grid)-.5,fract(grid)-.5))*step(.79,seed)*clusters;
    float night=(1.-smoothstep(-.32,.12,solar))*(1.-cloud*.83);
    light+=vec3(1.2,.64,.20)*lamp*night*uSurfaceDetail/(1.+dot(fwidth(grid),fwidth(grid)));
  }
  light+=beamIrradiance(vWorld,n,cameraPosition,.12);
  if(uBlast.w>0.) {
    vec3 delta=uBlast.xyz-vWorld;
    float spread=dot(delta,delta)/(uBlast.w*uBlast.w);
    light+=uBlastTint*max(.04,dot(n,normalize(delta+vec3(.0001))))/(1.+7.*spread);
  }
  gl_FragColor=vec4(throughGas(light,vGasPath),uOpacity);
  #include <colorspace_fragment>
}`,aE=`
#define RECEIVER_CULLING
${Wa}
uniform vec3 uColor,uStar,uStarlight;
uniform float uOpacity,uShell;
varying vec3 vWorld,vCenter;
varying float vRadius;
varying vec4 vGasPath;
void main() {
  vec3 v=normalize(cameraPosition-vWorld);
  vec3 fromCenter=(vWorld-vCenter)/vRadius;
  vec3 tangent=fromCenter-v*dot(fromCenter,v);
  float b=length(tangent);
  if(b*uShell<.925) discard;
  float altitude=clamp((b*uShell-1.)/(uShell-1.),0.,1.);
  float column=exp(-3.6*altitude)*(1.-smoothstep(.63,1.,altitude));
  vec3 n=tangent/max(b,.001), l=normalize(uStar-vWorld);
  float solar=dot(n,l), twilight=exp(-9.*abs(solar+.015));
  float day=smoothstep(-.16,.33,solar);
  float forward=pow(max(dot(-l,v),0.),5.);
  vec3 spectrum=mix(uColor,vec3(1.,.42,.16),twilight*.63)*(.49+.51*uStarlight);
  float strata=1.+.16*cos(altitude*24.)*smoothstep(0.,.25,altitude);
  float density=column*strata*(.55+.62*forward)*(day+.23*twilight)*uOpacity;
  gl_FragColor=vec4(spectrum*vGasPath.a,density*sunlight(vWorld,uStar));
  #include <colorspace_fragment>
}`,oE=`
${Ds}
#define RECEIVER_CULLING
${Wa}
uniform sampler2D uRingMap;
uniform vec2 uOptics;
uniform vec3 uColor,uStar,uStarlight;
uniform float uInner,uOuter,uOpacity;
varying vec3 vLocal,vWorld,vNormal,vCenter;
varying vec4 vGasPath;
void main() {
  float u=(length(vLocal.xy)-uInner)/(uOuter-uInner);
  vec4 band=texture(uRingMap,vec2(u,.5));
  if(band.a<.002) discard;
  vec3 n=normalize(vNormal),l=normalize(uStar-vWorld),v=normalize(cameraPosition-vWorld);
  vec3 radial=normalize(vWorld-vCenter);
  float mu=abs(dot(n,v)),incidence=abs(dot(n,l)), phase=dot(l,v);
  float tau=1.55*band.a;
  float opacity=1.-exp(-tau/max(mu,.13));
  float reflected=smoothstep(-.065,.065,dot(n,v)*dot(n,l));
  float shadow=sunlight(vWorld,uStar);
  vec3 h=l+v; h*=inversesqrt(max(dot(h,h),.0001));
  // Weakly aligned grains give different azimuths of the same band different glints.
  vec3 tangent=cross(n,radial);
  float grainLobe=pow(max(0.,1.-dot(tangent,h)*dot(tangent,h)),12.);
  float anisotropy=.18+.82*grainLobe;
  float glint=pow(abs(dot(n,h)),12.+25.*uOptics.x)*(.45+.55*anisotropy)
    +(.14+.29*max(phase,0.))*grainLobe*(.45+.55*reflected)
    +.21*pow(max(phase,0.),10.)*anisotropy;
  float forward=pow(max(-phase,0.),5.);
  float diffuse=(.32+.73*sqrt(incidence))*(.69+.31*reflected);
  vec3 tint=band.rgb*mix(vec3(1.),uColor,.37);
  vec3 scatter=tint*(diffuse+(.22+.85*uOptics.y)*forward*exp(-.9*tau));
  scatter+=mix(tint,vec3(1.),.76)*uOptics.x*glint*(.57+.72*incidence);
  vec3 radiance=tint*.006+uStarlight*shadow*scatter;
  gl_FragColor=vec4(throughGas(radiance,vGasPath),uOpacity*opacity);
  #include <colorspace_fragment>
}`,cE=`
${Ds}
varying vec4 vGasPath;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uCool;
uniform float uTime, uSeed, uSurfaceWeight, uFocusWeight, uRadiance;
varying vec3 vLocal,vNormal,vWorld;
void main(){
  vec3 p=normalize(vLocal), drift=vec3(.081,-.049,.062)*uTime;
  vec3 uv=p*.66 + uSeed;
  vec2 field=texture(uNoise,uv + drift*.09).rg;
  vec2 cells=texture(uNoise,p*3.8+field.r*.35+drift*.68).rg;
  float fine=texture(uNoise,p.zxy*11.7+cells.r*.27+drift*1.09).g;
  float facula=smoothstep(.47,.79,cells.g*.68+fine*.32);
  float lanes=smoothstep(.27,.72,cells.r+.27*(fine-.5));
  float spots=smoothstep(.69,.81,field.r)*smoothstep(.40,.60,cells.r);
  float mu=clamp(dot(normalize(vNormal),normalize(cameraPosition-vWorld)),0.,1.);
  float limb=.43+.57*mu;
  vec3 light=mix(uCool,uColor,.48+.48*lanes);
  light *= (.84+.22*lanes+.30*facula)*(1.-.53*spots)*limb;
  light += vec3(.085)*facula*(.32+.68*mu);
  gl_FragColor=vec4(throughGas(light*uRadiance,vGasPath),uSurfaceWeight*uFocusWeight);
  #include <colorspace_fragment>
}`,lE=`
${qa}
uniform bool uMediumEnabled;
varying float vTransmission;
uniform float uExtent,uPoint,uSeed,uLightPhase;
varying vec3 vShimmer;
varying vec2 vPoint;
varying vec3 vRight,vUp;
void main(){
  vPoint=position.xy*uExtent;
  vRight=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vUp=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vShimmer=vec3(0.);
  if(uPoint>0.) {
    // Integer harmonics join continuously at the phase wrap. Each source has its own timing.
    float slow=sin(uLightPhase*(67.+floor(29.*fract(uSeed*.63)))+uSeed*4.73);
    float ripple=sin(uLightPhase*(149.+floor(31.*fract(uSeed*1.71)))+uSeed*8.11+.62*slow);
    float fine=sin(uLightPhase*(257.+floor(47.*fract(uSeed*.41)))+uSeed*3.83+.48*ripple);
    vec3 drift=vec3(slow,ripple,fine);
    vShimmer=vec3(dot(drift,vec3(.53,.32,.15)),dot(vRight,drift),dot(vUp,drift));
  }
  vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
  vTransmission=uMediumEnabled ? 1.-gasExtinction(length(center.xyz)) : 1.;
  center.xy+=vPoint*length(modelMatrix[0].xyz);
  gl_Position=projectionMatrix*center;
}`,uE=`
varying float vTransmission;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uGas, uHalo;
uniform float uTime,uSeed,uBloom,uPlasma,uVisible,uPoint,uFlux,uExtent,uWeight,uBlurVariance;
varying vec3 vShimmer;
varying vec2 vPoint;
varying vec3 vRight,vUp;
void main() {
  float r=length(vPoint);
  if(r>uExtent) discard;
  float limb=max(0.,r-1.);
  vec3 light=vec3(0.);
  if(uPoint<.999 && r> .94 && limb<.64) {
    vec3 n=(vRight*vPoint.x+vUp*vPoint.y)/max(.001,r);
    vec2 filaments=texture(uNoise, n*1.9 + vec3(limb*.7,-limb*.62,uSeed+uTime*.034)).rg;
    float knots=smoothstep(.50,.79,texture(uNoise,n*.65+uSeed+vec3(uTime*.012,0.,0.)).r);
    float fibers=smoothstep(.38,.83,filaments.g);
    float height=.014+uPlasma*(.030*fibers+.17*knots*fibers);
    float jets=exp(-limb/height)*(1.-smoothstep(.21,.44,limb));
    light+=mix(uHalo,uGas,.72)*jets*(.44+.34*fibers)*(1.-uPoint);
  }
  // A resolved star can cover millions of pixels. Only its corona needs this pass.
  if(uPoint<1. && uBloom>0.) {
    float broad=.175*exp(-4.5*limb)+.009*exp(-1.9*limb);
    light+=uVisible*uHalo*broad*(1.-uPoint)*uFlux;
  }
  if(uPoint>0.) {
    // Pixel-integrated hot core. The source stays centred at every subpixel position.
    float px=fwidth(vPoint.x), variance=.16+px*px/12.+uBlurVariance;
    float core=(.61/variance)*exp(-.5*r*r/variance);
    vec3 point=mix(uColor,vec3(1.),.69)*core*(1.+.045*vShimmer.x);
    if(uBloom>0.) {
      // Smooth scattering tails; only the dim outer light shifts around the core.
      vec2 offset=vPoint-.38*vShimmer.yz;
      float wing=1./(1.+.22*dot(offset,offset)*(1.-.17*vShimmer.x));
      float skirt=1./(1.+1.46*r*r);
      point+=uFlux*(mix(uHalo,uColor,.30)*.57*skirt*skirt
                   +uHalo*(.135+.045*vShimmer.x)*wing*wing);
    }
    light+=uVisible*uPoint*point;
  }
  light*=1.-smoothstep(uExtent*.70,uExtent,r);
  gl_FragColor=vec4(light*vTransmission,uWeight);
  #include <colorspace_fragment>
}`;function dE(n){const e=qt(n),t=[],i=[],r=[],s=[];for(let o=0;o<15;o++){const c=e()*2*Math.PI,l=e()*2-1,u=Math.sqrt(1-l*l),d=new P(u*Math.cos(c),l,u*Math.sin(c)),h=new P().crossVectors(d,Math.abs(l)>.9?new P(1,0,0):new P(0,1,0)).normalize();h.applyAxisAngle(d,e()*2*Math.PI);const f=new P().crossVectors(d,h),g=.045+.24*e()**2,b=.075+.18*e(),p=e()*6.28;for(let m=0;m<3;m++){const _=t.length/3,T=(m-1)*.012,x=S=>{const M=Math.sin(Math.PI*S);return d.clone().addScaledVector(h,(2*S-1)*b).addScaledVector(f,T+M*(.11*Math.sin(p+3.7*S)+.024*Math.sin(p*2+8*S)+T)).normalize().multiplyScalar(.981+(g+T)*M*(.83+.23*Math.sin(p+3.2*S)))};for(let S=0;S<=18;S++){const M=S/18,E=x(M),v=x(M+.001).sub(x(M-.001)).normalize();for(const w of[-1,1])t.push(E.x,E.y,E.z),i.push(v.x,v.y,v.z),r.push(w,M,p+m*.42,m===1?.029:.013);if(S<18){const w=_+2*S;s.push(w,w+1,w+2,w+2,w+1,w+3)}}}}const a=new Rt;return a.setAttribute("position",new ct(t,3)),a.setAttribute("aTangent",new ct(i,3)),a.setAttribute("aRibbon",new ct(r,4)),a.setIndex(s),a}const hE=`
attribute vec3 aTangent; attribute vec4 aRibbon;
uniform float uTime;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float arch=sin(3.14159*aRibbon.y);
  float surge=sin(uTime*1.13+aRibbon.z+1.7*aRibbon.y);
  vec3 p=position*(1.+arch*(.036*surge+.013*sin(uTime*2.14+4.*aRibbon.y+aRibbon.z)));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vec3 t=mat3(modelViewMatrix)*aTangent;
  vec3 side=cross(normalize(t),normalize(-mv.xyz));
  mv.xyz+=side*length(modelMatrix[0].xyz)*aRibbon.x*aRibbon.w;
  gl_Position=projectionMatrix*mv;
  float mu=dot(normalize(mat3(modelViewMatrix)*p),normalize(-mv.xyz));
  vLimb=1.-smoothstep(.0,.70,mu);
  vRibbon=aRibbon.xyz;
}`,fE=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class pE{group=new tn;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(e,t,i,r,s,a,o={value:0},c={value:0}){this.color=s,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.uniforms={uNoise:{value:r},...a,uColor:{value:this.color},uCool:{value:md(e.temperatureK*.7)},uHalo:{value:new be(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new be(16539961).lerp(new be(8433640),cn(5400,9e3,e.temperatureK))},uTime:c,uSeed:{value:Fn(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:o,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new Ye(t,new st({...l,vertexShader:nl,fragmentShader:cE,transparent:!0})),this.arcs=new Ye(dE(Fn(e.id)),new st({...l,vertexShader:hE,fragmentShader:fE,transparent:!0,side:2,depthWrite:!1,blending:2,forceSinglePass:!0})),this.halo=new Ye(i,new st({...l,vertexShader:lE,fragmentShader:uE,transparent:!0,depthWrite:!1,blending:2})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,t,i,r=+(e.mode==="model"),s=2*e.radius/Math.max(e.pixels,1e-6),a=+(e.mode==="model")){if(this.uniforms.uWeight.value=r,this.group.visible=r>0,!this.group.visible)return;const o=e.naturalPixels??e.pixels,c=a*cn(9,26,o),l=Math.min(e.pixels/2,1.04+.53*this.uniforms.uFlux.value)*s;this.opticalRadius=rt.lerp(l,e.radius,c),this.group.scale.setScalar(this.opticalRadius);const u=r*a*cn(10,23,o);this.uniforms.uSurfaceWeight.value=u,this.surface.material.depthWrite=u>.99,this.surface.visible=u>.001,this.surface.rotation.y=t%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&o>25;const d=this.uniforms;d.uPoint.value=1-c,d.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,d.uPlasma.value=Number(i.plasma),d.uBloom.value=Number(i.bloom),d.uStrength.value=r*a*cn(25,65,o)}photograph(e,t){this.group.scale.setScalar(e),this.opticalRadius=e,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=t}get weight(){return this.uniforms.uWeight.value}transmission(e,t,i){const r=this.uniforms;r.uBlurVariance.value=i*i,r.uExtent.value=Math.max(r.uExtent.value,3*i),r.uFocusWeight.value=t,this.surface.material.depthWrite=r.uSurfaceWeight.value*t>.99,r.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}function mE(n,e,t,i){const s=new st({uniforms:{radius:{value:6},field:{value:e},light:{value:t},phase:{value:i%4093/71}},vertexShader:`
      uniform float radius;
      varying vec3 shell, eye;
      void main() {
        shell = position * radius;
        eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(shell, 1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D field;
      uniform float radius, phase;
      uniform vec3 light;
      varying vec3 shell, eye;
      void main(){
        vec3 ray = normalize(shell-eye);
        float nearest = -dot(eye,ray);
        vec3 impact = eye + nearest*ray;
        float b2 = dot(impact,impact);
        float halfChord = sqrt(max(0.,radius*radius-b2));
        float entry = max(-nearest,-halfChord);
        // End the integral at the near surface if this ray meets the photosphere.
        float exitAt = b2<1. ? -sqrt(1.-b2) : halfChord;
        float ds = max(0.,exitAt-entry)/32.;
        vec3 axis = normalize(vec3(cos(phase),.67,sin(phase)));
        float scattered = 0.;
        for(int i=0;i<32;i++){
          vec3 p=impact+ray*(entry+(float(i)+.5)*ds);
          float r2=max(1.,dot(p,p)), invR=inversesqrt(r2);
          vec3 n=p*invR;
          float latitude=dot(n,axis);
          float equator=1.-latitude*latitude;
          vec2 structure=textureLod(field,n*.62+vec3(phase,.03/invR,0.),0.).rg;
          float streamers=smoothstep(.32,.68,structure.r*.72+structure.g*.28);
          float density=invR*invR*invR*(.30+.88*equator*streamers);
          float dilution=(1./r2)/(1.+sqrt(max(0.,1.-1./r2)));
          float mu=dot(n,ray);
          scattered+=density*dilution*(1.+mu*mu)*ds;
        }
        gl_FragColor=vec4(light*scattered*.86,1.);
      }`,side:0,transparent:!0,depthTest:!0,depthWrite:!1,blending:2}),a=new Ye(n,s);return a.frustumCulled=!1,a.renderOrder=-2,a}function gE(n,e,t){const i=new st({uniforms:{surface:{value:1/e},density:{value:t}},vertexShader:`
      varying vec3 shellPoint,eye;
      void main(){
        shellPoint=position;
        eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float surface,density;
      varying vec3 shellPoint,eye;
      void main(){
        vec3 ray=normalize(shellPoint-eye);
        vec3 closest=eye-dot(eye,ray)*ray;
        float b2=dot(closest,closest);
        float halfChord=sqrt(max(0.,1.-b2));
        float entry=-halfChord;
        float exitAt=b2<surface*surface ? -sqrt(surface*surface-b2) : halfChord;
        float ds=(exitAt-entry)/12.;
        float height=(1.-surface)*.24;
        float column=0.;
        for(int i=0;i<12;i++){
          float t=entry+(float(i)+.5)*ds;
          float altitude=max(0.,sqrt(b2+t*t)-surface);
          column+=exp(-altitude/height)*ds;
        }
        // Molecular extinction by wavelength plus nearly neutral aerosol extinction.
        vec3 extinction=vec3(.16,.36,.78)+vec3(.20);
        gl_FragColor=vec4(exp(-extinction*(density*.17*column/height)),1.);
      }`,transparent:!0,depthWrite:!1,side:0,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201}),r=new Ye(n,i);return r.renderOrder=0,r}const Ni=2*Math.PI,rl=5.25;function bE(n,e,t){const i=qt(Fn(`open-cloud:1:${n}`)),r=[...t],s=i()*Ni,a=Math.cos(s),o=Math.sin(s),c=.48+i()*.5;for(;r.length<e;)for(let l=0;;l++){let u,d;if(l<32){const h=i()<.7,f=h?r[Math.floor(i()*r.length)]:[0,0,0],g=i()*Ni,b=h?5.5+7*i():(10+e)*Math.sqrt(i()),p=Math.cos(g)*b,m=Math.sin(g)*b*c;u=f[0]+p*a-m*o,d=f[2]+p*o+m*a}else if(e>12){const h=(l-32)%25;u=11*(h%5-2),d=11*(Math.floor(h/5)-2)}else{const h=s+(l-32)*Ni/e;u=26*Math.cos(h),d=26*Math.sin(h)}if(!(Math.hypot(u,d)>28&&(e<=12||l<32)||r.some(([h,,f])=>Math.hypot(u-h,d-f)<rl))){r.push([u,.14*(u*a+d*o)+(i()-.5)*4,d]);break}}return r}function vE(n,e){if(e>12)return _E(n,e);const t=qt(Fn(`constellation:1:${n}`)),i=6.5+3*t(),r=Ni*t(),s=(t()<.5?-1:1)*(.19+.12*t()),a=[Ni*t(),Ni*t()],o=.8+2.8*t(),c=[[-i,0,0],[i,0,0]],l=e%2?[0,3*(t()-.5),(t()<.5?-1:1)*(3+9*t())]:void 0,u=l?[...c,l]:[...c];function d(p,m,_){for(let T=0;T<9;T++){const x=_?(T/8-.5)*Math.PI:t()<.65?a[p<0?0:1]+(t()-.5)*o:t()*Ni,S=_?0:m*(t()-.5)*.28,M=Math.sqrt(m*m-S*S),E=p*(i+M*Math.cos(x)),v=M*Math.sin(x);if(!(p*E<rl/2)&&u.every(([w,,R])=>Math.hypot(E-w,v-R)>=rl))return[E,S,v]}}for(;c.length+(l?1:0)<e;)for(let p=0;p<=24;p++){const m=p===24,_=m?18:c.length===2?5.8+t()*3.8:6+t()*(7+e*.48),T=d(-1,_,m),x=d(1,_,m);if(T&&x){c.push(T,x),u.push(T,x);break}if(m)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const h=Math.cos(s),f=Math.sin(s),g=Math.cos(r),b=Math.sin(r);return c.map(([p,m,_])=>{const T=p*h-m*f;return[T*g-_*b,p*f+m*h,T*b+_*g]})}function _E(n,e){const t=qt(Fn(`duel-outer-reach:${n}`)),i=t()*Ni,r=6.5+3*t(),s=[[r,0,0],[r+6+2*t(),2*t()-1,2*t()-1]],a=[];for(const d of[7,14,21])for(const h of[-18,-9,9,18])a.push([d+t()-.5,6*t()-3,h+t()-.5]);for(;s.length<Math.floor(e/2);)s.push(a.splice(Math.floor(t()*a.length),1)[0]);const o=[],c=Math.cos(i),l=Math.sin(i),u=(d,h,f)=>[d*c-f*l,h,d*l+f*c];for(const[d,h,f]of s)o.push(u(-d,h,f),u(d,h,f));return e%2&&o.push(u(0,4*t()-2,10*t()-5)),o}const xE="1.4.0",yE={systemCount:8,planetsMin:5,planetsMax:8},er=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],$a=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],Wf=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],qf=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],SE={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},ME={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},wE=(n,e)=>e===0?SE[n]:ME[n][e-1],$f=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function TE(n,e=yE,t="open",i,r,s){if(!n.trim()||n.length>100)throw new Error("The seed must contain 1 to 100 characters.");const a=tf.parse(e),o=Fn(`1.0.0:${n}`),c=qt(o),l=[],u=Math.floor(c()*er.length),d=c()*Math.PI*2,h=["desert","ocean","gas","ice","volcanic","rocky"],f=Array.from({length:a.systemCount},(b,p)=>{const m=`s-${o.toString(36)}-${p}`,_=qt(Fn(`${m}:world`)),T=p<er.length?er[(u+p)%er.length]:p<er.length+$a.length?$a[(u+p-er.length)%$a.length]:Wf[(u+p-er.length-$a.length)%Wf.length],x=5.4+_()*2.2,S=a.planetCountMode==="auto"?kw(_()):a.planetsMin+Math.floor(_()*(a.planetsMax-a.planetsMin+1)),M={...$f[(p+Math.floor(o%3))%$f.length],id:`${m}-star`,name:T},E=qt(Fn(`${m}:architecture`)),v=Math.floor(E()*3),w=[.24,.63,.37][v]*(1+.57*E()),R=1+Math.floor(E()*(S-1)),F=E();let C=.34+_()*.12;t!=="classic"&&(C=w);const I=Array.from({length:S},(L,O)=>{const B=h[(O+p*2)%h.length],V=qt(Fn(`${m}:composition:${O}`)),$=V();let X=B;t!=="classic"&&((X==="rocky"||X==="desert")&&$<.42?X="metallic":(X==="ice"||X==="ocean")&&$<.39&&(X="crystalline"));const ne=Fn(`${m}:surface:${O}`),se=qt(ne),Ce=Math.floor(se()*3),[He,Oe,K]=wE(X,Ce);if(O>0){const ye=_(),at=v===0?1.34+ye*.25:v===1?1.63+ye*.24:O===R?2.35:1.43+ye*.27;C*=t==="classic"?1.85+ye*.25:at}const ie=X==="gas"?5+_()*4:X==="rocky"?.45+_()*.45:.8+_()*1.2,ee=X==="gas"&&(p%2===0||_()>.3)||X==="ice"&&_()>.8,xe=!ee&&(X==="rocky"&&se()<.31||X==="volcanic"&&se()<.19||X==="desert"&&O>0&&se()<.14),Me=V()*.75+F*.25;return{id:`${m}-p${O}`,name:qf[(p*5+O+o%5)%qf.length],kind:X,...t==="classic"?{}:{moonCount:X==="gas"?Math.min(4,Math.floor(Me*5.2)):Me<.5?0:Me<.81?1:2},radiusEarth:ie,orbit:{radiusAU:C,periodDays:365.25*Math.sqrt(C**3/M.massSolar),phase:(O*2.39996+_()*.6+d)%(Math.PI*2)},rotationHours:120+_()*500,axialTilt:(_()-.5)*1.2,appearance:{seed:ne,color:He,accent:Oe,atmosphereColor:K,atmosphere:X==="ocean"?.7:X==="gas"?.45:X==="desert"?.22:X==="ice"?.16:0,rings:ee?{innerRadius:1.4,outerRadius:2.3+_()*.5,color:p%2?"#91b5c5":"#d8c5a1",opacity:.7+_()*.2}:xe?{innerRadius:1.34+se()*.32,outerRadius:2.06+se()*.34,color:X==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+se()*.21}:null},resources:{Metals:X==="metallic"?77+Math.round(_()*22):X==="crystalline"?40+Math.round(_()*32):X==="gas"?0:Math.round((X==="ice"||X==="ocean"?18:55)+_()*30),Volatiles:X==="metallic"?0:X==="crystalline"?38+Math.round(_()*37):X==="volcanic"||X==="rocky"?_()>.6?12:0:Math.round((X==="desert"?8:62)+_()*28)}}}),U=(p%2?1:-1)*(1.2+_()*2.5);if(p<2){const L=d+p*Math.PI/2;l.push([Math.cos(L)*x,U,Math.sin(L)*x])}return{id:m,name:T,plane:{tilt:(_()-.5)*.55,node:_()*Math.PI*2},star:M,planets:I}}),g=t==="balanced"?vE(n,a.systemCount):bE(n,a.systemCount,l);return Vw({schemaVersion:1,generator:{name:"hostile-universe",version:a.systemCount>12?xE:t==="classic"?"1.2.0":"1.3.0",...s,...a.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:n,name:"Perseus Reach",config:a,systems:f.map((b,p)=>({...b,position:g[p]}))})}function Xf(n,e){return n.orbit.phase+e%n.orbit.periodDays/n.orbit.periodDays*Math.PI*2}function EE(n,e,t){const i=-e*Math.sin(t.tilt),r=e*Math.cos(t.tilt);return[n*Math.cos(t.node)+r*Math.sin(t.node),i,-n*Math.sin(t.node)+r*Math.cos(t.node)]}function AE(n,e){return e*24%n.rotationHours/n.rotationHours*Math.PI*2}const jf={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},Kf={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},Zf={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},Jf={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function RE(n){const e=n.appearance.seed,t=e%7,i=n.kind==="gas"?t===3?Zf:t===2?Jf:t===4?Kf:jf:n.kind==="ice"?t%3===0?jf:Kf:n.kind==="rocky"||t%2===0?Jf:Zf,r=1024,s=new Uint8Array(r*4),a=e%997/997*Math.PI*2,o=qt(e),c=Array.from({length:17},()=>({center:o(),width:.0014+.007*o(),depth:.29+.57*o()})),l=Array.from({length:5},()=>({center:o(),frequency:600+800*o(),strength:.12+.13*o()}));for(let d=0;d<r;d++){const h=(d+.5)/r,f=h+.012*Math.sin(a+h*12)*Math.sin(Math.PI*h);let g=.8+.13*Math.sin(f*97+a+1.5*Math.sin(f*28))+.07*Math.sin(f*411+2.7*Math.sin(f*59+a));for(const{center:S,frequency:M,strength:E}of l){const v=S-f;v>0&&v<.16&&(g+=E*Math.exp(-22*v)*Math.sin(M*v*(1+4*v)))}let b=1;for(const{center:S,width:M,depth:E}of c)b*=1-E*(1-rt.smoothstep(Math.abs(f-S),0,M));let p=0,m=0,_=0,T=0;for(const[S,M,E,v]of i.bands){const w=Math.min(.013,(M-S)*.27),R=E*rt.smoothstep(f,S,S+w)*(1-rt.smoothstep(f,M-w,M));p+=R,m+=R*(v>>16),_+=R*(v>>8&255),T+=R*(v&255)}const x=d*4;if(p>0){const S=.65+.36*g+.08*Math.sin(a+f*39);s[x]=Math.min(255,m/p*S),s[x+1]=Math.min(255,_/p*S),s[x+2]=Math.min(255,T/p*(S+.038*Math.sin(f*49+a))),s[x+3]=Math.round(255*Math.min(1,p*g*b))}}const u=new Hi(s,r,1);return u.colorSpace=Gt,u.generateMipmaps=!0,u.minFilter=1008,u.magFilter=1006,u.needsUpdate=!0,{texture:u,optics:new we(i.ice,i.dust)}}const Yf=(n,e)=>.16+(n>>>4+e)%10/100,CE=n=>Math.min(.12,.16*n),PE=n=>CE(Xn(n)),Qf={Fighter:.037,Cargo:.056,Constructor:.071,Freighter:.089,Capital:.108};function DE(n,e){return e==="light"&&(n==="Planet"||n==="Moon")?"icon":e}const Nn=(n=1,e=n)=>({near:n,far:e}),$t=(n,e,t,i=1)=>({near:1,far:i,minimum:n,threshold:e,fallback:t});function FE(){return{overrides:{},objects:{Star:$t(7,7,"light"),Planet:$t(2,2.5,"icon"),Moon:$t(2,1.8,"icon"),Shipyard:$t(15,20,"icon"),Mine:$t(12,16,"icon"),Refinery:$t(12,16,"icon"),Harvester:$t(12,16,"icon"),Armory:$t(12,16,"icon"),Foundry:$t(12,16,"icon"),Assembler:$t(12,16,"icon"),Gate:$t(12,16,"icon"),ShieldGenerator:$t(12,16,"icon"),Extractor:$t(12,16,"icon"),Artillery:$t(12,16,"icon"),Fighter:$t(2,4,"light",.55),Capital:$t(9,12,"icon",.8),Cargo:$t(2,4,"light",.6),Freighter:$t(9,11,"icon",.7),Constructor:$t(8,9,"icon",.75)},curves:{systems:Nn(),orbits:Nn(1,.85),moonOrbits:Nn(),naturalRings:Nn(),starSpin:Nn(),planetSpin:Nn(),planetOrbit:Nn(),moonSpin:Nn(),moonOrbit:Nn(),drive:Nn(1,.55),effects:Nn(1,.6)}}}const Xa=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],LE={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},ja=n=>cn(270,1800,n),Kn=(n,e)=>n.near+(n.far-n.near)*e;function IE(n,e){const t=Math.min(1,n.near);return t+(Math.min(1,n.far)-t)*e}function NE(n,e){return e===1||n.mode==="hidden"?n:e===0?{mode:"hidden",radius:n.radius,pixels:0,signal:void 0}:{...n,visibility:e,pixels:n.pixels*e,signal:n.signal&&{...n.signal,radius:n.signal.radius*e}}}function ep(n,e,t,i,r,s=!1){const a=e*(s?IE(n,t):Kn(n,t)),o=2*a/i;let c=o<n.threshold?n.fallback:"model";if(c==="hidden"||r?.visibility===0)return{mode:"hidden",radius:a,pixels:0,signal:void 0};let l=Math.max(n.minimum,o),u;if(n.threshold>0&&(n.fallback==="icon"||n.fallback==="light")){const h=n.threshold+Math.max(4,n.threshold*.65),f=cn(n.threshold,h,o),g=Math.max(r?.detail??1,r?.resolveHull?f:0),b=1-f*g;if(b>0){const p=Math.max(n.minimum,Math.min(o,n.threshold))/2,m=Math.min(1,p),_=m+(p-m)*g;u={kind:r&&g<1&&_<=1.25?"light":n.fallback,opacity:b,radius:_},r&&b===1&&(c=u.kind,l=2*_)}}const d=Math.max(a,n.minimum*i/2);return NE({mode:c,signal:u,naturalPixels:o,radius:c==="model"&&!s?d+(a-d)*(u?.opacity??0):a,pixels:l},r?.visibility??1)}class UE{days=0;pace=1;clocks=Object.fromEntries(Xa.map(e=>[e,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=1,this.individual.clear();for(const e of Object.values(this.clocks))e.days=0,e.rate=1}update(e,t,i,r={},s){e<this.days&&this.reset();const a=e-this.days;a>0&&(this.pace=s===void 0?1:Math.min(1,Math.max(0,Math.min(s,.25))/a));for(const[o,c]of Object.entries(r))if(c.curves)for(const l of Xa){if(!c.curves[l])continue;let u=this.individual.get(o);u||this.individual.set(o,u={}),u[l]??={...this.clocks[l]}}for(const[o,c]of this.individual)for(const l of Xa){const u=c[l];if(!u)continue;const d=r[o]?.curves?.[l];u.rate=this.pace*Kn(d?{...i[l],...d}:i[l],t),u.days+=a*u.rate}for(const o of Xa){const c=this.clocks[o];c.rate=this.pace*Kn(i[o],t),c.days+=a*c.rate}this.days=e}get hasIndividualClocks(){return this.individual.size>0}sample(e,t,i){const r=i&&this.individual.get(i)?.[e]||this.clocks[e];return r.days+(t-this.days)*r.rate}}const tp={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"},sl=Math.PI*2,OE=new P(0,1,0);function kE(n,e){const t=n.appearance.seed,i=Xn(n),r=qc(n,e),s=qt(t),a=[];let o=Math.max(1,n.appearance.rings?.outerRadius??0);for(let c=0;c<r;c++){const l=Yf(t,c),u=1.65+s()*.8,d=.008+.032*s(),h=(o+l+u)/(1-d),f=new pt().setFromEuler(new On((s()-.5)*.12,s()*sl,n.axialTilt,"ZYX")).multiply(new pt().setFromAxisAngle(OE,s()*sl));a.push({id:n.id+".moon."+(c+1),name:n.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:h,gap:u,inner:a[c-1],plane:f,eccentricity:d,phase:s()*sl,period:(n.kind==="gas"?.095:.065)*h**1.5}),o=h*(1+d)+l}return a}function zE(n,e,t,i,r){const s=e.light,a=e.orbitRadius(n.id),o=new tn,c=new tn;o.add(c),t.add(o),c.rotation.z=n.axialTilt;const l=n.appearance.rings,u=l?RE(n):null,d=new we(l?.innerRadius??0,l?.outerRadius??0),h=1+n.appearance.atmosphere*(n.kind==="desert"?.105:.071),f=new Ye(r.sphere,new st({vertexShader:Gf,fragmentShader:Hf,transparent:!0,uniforms:{...r.medium,uBase:{value:new be(n.appearance.color)},uAccent:{value:new be(n.appearance.accent)},...s,uReceiver:{value:i},...Nf(),...r.surfaces.uniforms(n.kind,n.appearance.seed),uGrain:{value:r.noise},uFineSurfaceLight:r.fineSurfaceLight,uCloudPhase:r.clouds,uWeatherTime:r.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:r.sphere.parameters.widthSegments},uDetailSwitches:r.detailSwitches,uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new P(-Math.sin(n.axialTilt),Math.cos(n.axialTilt),0)},uRingBounds:{value:d},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:n.appearance.atmosphere},uAtmosphereColor:{value:new be(n.appearance.atmosphereColor)}}}));c.add(f);let g=null;n.kind==="gas"&&(g=new Ye(r.sphere,new st({vertexShader:rE,fragmentShader:sE,transparent:!0,depthWrite:!1,uniforms:{...f.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),g.scale.setScalar(1.017),g.visible=!1,c.add(g));let b=null;n.appearance.atmosphere>0&&(b=new Ye(r.sphere,new st({vertexShader:nl,fragmentShader:aE,transparent:!0,depthWrite:!1,side:1,blending:2,uniforms:{...r.medium,uColor:{value:new be(n.appearance.atmosphereColor)},uShell:{value:h},uCasterMask:f.material.uniforms.uCasterMask,uNearbyCount:f.material.uniforms.uNearbyCount,uNearby:f.material.uniforms.uNearby,...s,uReceiver:{value:i},uOpacity:{value:n.appearance.atmosphere}}})),b.scale.setScalar(h),n.kind==="gas"&&(b.scale.y*=.955),b.renderOrder=1,c.add(b));let p=null;u&&l&&(p=new Ye(new Ko(l.innerRadius,l.outerRadius,192),new st({vertexShader:nl,fragmentShader:oE,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:2,uniforms:{...r.medium,uColor:{value:new be(l.color)},...s,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:f.material.uniforms.uNearbyCount,uNearby:f.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:l.opacity}}})),p.rotation.x=Math.PI/2,p.renderOrder=2,c.add(p));const m=Array.from({length:192},(x,S)=>{const M=S/192*Math.PI*2,E=a;return e.orbitalOffset(Math.cos(M)*E,Math.sin(M)*E)}),_=new _u(new Rt().setFromPoints(m),new qo({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));t.add(_);const T=kE(n,i).map(x=>{const S=(n.appearance.seed^Math.imul(1+Math.floor(x.phase*937),2654435761))>>>0,M=new st({vertexShader:Gf,fragmentShader:Hf,transparent:!0,uniforms:{...f.material.uniforms,...r.surfaces.uniforms("rocky",S,!0),uMeshSegments:{value:r.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new be("#778492")},uAccent:{value:new be("#c4c6bd")},...Nf(),uRingBounds:{value:new we},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),E=new Ye(r.moonSphere,M);return t.add(E),{data:x,mesh:E}});return{data:n,index:i,moons:T,orbitRadius:a,root:o,tilt:c,surface:f,clouds:g,atmosphere:b,rings:p,orbit:_}}function BE(n,e,t,i){const r=e/Math.max(1,t);n.uReliefScale.value=.78+.1*rt.smoothstep(r,.35,1.65),n.uMeshSegments.value=rt.clamp(e*.32,12,i)}function GE(n,e,t,i){n.surface.geometry=e,BE(n.surface.material.uniforms,t,i,e.parameters.widthSegments),n.clouds&&(n.clouds.geometry=e)}function VE(n){n.surface.material.dispose(),n.clouds?.material.dispose();for(const e of n.moons)e.mesh.material.dispose();n.atmosphere?.material.dispose(),n.orbit.geometry.dispose(),n.orbit.material.dispose(),n.rings?.geometry.dispose(),n.rings?.material.uniforms.uRingMap.value.dispose(),n.rings?.material.dispose()}var HE={schemaVersion:5,fleetScale:1,description:"Each Shipyard supports 10 Fighters and one active Capital. Each settled system shares one 180-unit FTL freighter per industrial faction. It can use the full hold in either direction. One unit of any material or finished product takes one unit of space.",unitFreight:!0,systemFreight:!0,cycleSeconds:5,fabricationSeconds:25,ftlBuilderCostMultiplier:2,constructionTiers:"material-cost",capitalShieldHP:1680,siegeEconomy:{fissilesPerMissile:6,breachCharges:5},fighter:{Metals:15,Volatiles:20},capital:{Metals:80,Volatiles:150},equipment:{GateScramblers:{Deflectors:1,WeaponsSystems:1,Fissiles:60},WeaponsSystems:{Fissiles:180,Volatiles:120},Deflectors:{Metals:80,Crystals:120},EnergyFieldModules:{Deflectors:1,Crystals:90},PlasmaModules:{WeaponsSystems:2,Crystals:90}},builders:{Armory:{Metals:240,Volatiles:360,Fissiles:360},Foundry:{Metals:240,Volatiles:360,Crystals:360},Assembler:{Metals:480,Volatiles:720},Mine:{Metals:48,Volatiles:72},Refinery:{Metals:48,Volatiles:72},Extractor:{Metals:96,Volatiles:144},Gate:{Metals:96,Volatiles:36,Crystals:72},Harvester:{Metals:96,Volatiles:144},ShieldGenerator:{Metals:96,Volatiles:0,Crystals:72},Artillery:{Metals:96,Volatiles:0,Fissiles:72},Shipyard:{Metals:320,Volatiles:480}}};const jt=.5,np=.6,Un=jt*np,al=2*jt,ol={Fighter:{role:"military",weapon:"laser",travel:["local"]},Capital:{role:"military",weapon:"plasma",travel:["local","ftl"]},Cargo:{role:"civilian",weapon:null,travel:["local","ftl"],integrity:70},Constructor:{role:"civilian",weapon:null,travel:["local","ftl"],integrity:160}},ip={Armory:{resource:null,weapon:null},Foundry:{resource:null,weapon:null},Assembler:{resource:null,weapon:null},Mine:{resource:"Metals",weapon:null},Refinery:{resource:"Volatiles",weapon:null},Harvester:{resource:"Crystals",weapon:null},Gate:{resource:null,weapon:null},ShieldGenerator:{resource:null,weapon:null},Extractor:{resource:"Fissiles",weapon:null},Artillery:{resource:null,weapon:"laser"},Shipyard:{resource:null,weapon:"laser"}},Ka={Mine:{cost:{Metals:36,Volatiles:18},seconds:7/jt},Refinery:{cost:{Metals:30,Volatiles:24},seconds:8/jt},Shipyard:{cost:{Metals:48,Volatiles:30},seconds:10/jt}},WE={fighterCap:12,capitalCap:1,fighter:{cost:{Metals:12,Volatiles:6},seconds:4/jt},capital:{cost:{Metals:96,Volatiles:60},seconds:24/jt},construction:Ka,ftlConstruction:{Mine:{...Ka.Mine,seconds:18/jt},Refinery:{...Ka.Refinery,seconds:20/jt},Shipyard:{...Ka.Shipyard,seconds:24/jt}},ftl:{minimumSeconds:40,secondsPerLightYear:5,launchSeconds:2/Un,departureSeconds:6/Un,arrivalSeconds:6/Un,approachSeconds:4/Un},ftlCargoCapacity:32,cargoCapacity:4,extractionPerSecond:{Metals:10*jt,Volatiles:8*jt},unloadingSeconds:.7/jt,installationSeconds:5/jt},qE={fighter:{integrity:100,speed:11*Un,range:14,damage:14,interval:1.15/jt},capital:{integrity:980,speed:4*Un,range:16,damage:56,interval:1.1/jt},producer:{integrity:560,range:16,damage:59,interval:1.1/jt},shipyard:{integrity:1680,range:32,damage:26,interval:1.65/jt}},$E={cruiseSpeed:24*Un,liftSeconds:1.5/Un,dockingSeconds:.8/Un,idleRate:.28*Un,fighterRate:.43*Un},XE=n=>n==="Mine"||n==="Refinery"||n==="Extractor"||n==="Harvester";function rp(n,e=!1){return e||n==="AutonomousTurret"?1:n==="Shipyard"||XE(n)?3:1}const sp={metallic:["Mine"],gas:["Refinery"],rocky:["Armory","Assembler","Shipyard","Gate","Mine","Artillery","ShieldGenerator"],ice:["Foundry","Mine","Refinery","Harvester"],ocean:["Assembler","Shipyard","Refinery","Gate"],volcanic:["Foundry","Armory","Mine","Refinery","Extractor"],desert:["Armory","Assembler","Shipyard","Gate","Mine","Extractor","Artillery","ShieldGenerator"],crystalline:["Foundry","Assembler","Shipyard","Gate","Mine","Refinery","Extractor","Harvester","ShieldGenerator"]},jE={...sp,metallic:["Mine","Foundry","Armory"],gas:["Refinery","Gate"],ice:["Foundry","Refinery","Harvester"],crystalline:["Foundry","Gate","Harvester","ShieldGenerator"]};function KE(n){return(n.surveyed||n.sites?.length===0?jE:sp)[n.kind]}function ZE(n){const e=n.sites;if(!e)return;const t=KE(n);if(!e.length)return[[...t]];if(n.surveyed)return e;const i=[["Armory",["Artillery","Extractor","Shipyard","Mine"]],["Foundry",["Harvester","Extractor","Mine","Refinery"]],["Assembler",["Shipyard","Refinery","Mine"]],["Gate",["Shipyard"]],["Harvester",["Extractor","Refinery","Mine"]],["ShieldGenerator",["Artillery","Shipyard","Mine"]]];let r=e;for(const[s,a]of i){if(!t.includes(s)||r.some(c=>c.includes(s)))continue;const o=a.find(c=>r.some(l=>l.includes(c)));o&&(r=r.map(c=>c.includes(o)?[...c,s]:c))}return r}function JE(n,e){const t=ZE(n);return e?.singleSiteOrbits&&t&&t.length>1?[t.flat()]:t}const lt=je().int().positive().max(1e6),Za=je().positive().max(3600),gn=Ie({Metals:lt,Volatiles:lt}).strict(),ap=Ie({GateScramblers:Ie({Deflectors:lt,WeaponsSystems:lt,Fissiles:lt}).strict(),WeaponsSystems:Ie({Fissiles:lt,Volatiles:lt}).strict(),Deflectors:Ie({Metals:lt,Crystals:lt}).strict(),EnergyShields:Ie({Deflectors:lt,Fissiles:lt}).strict().optional(),EnergyFieldModules:Ie({Deflectors:lt,Crystals:lt}).strict(),PlasmaModules:Ie({WeaponsSystems:lt,Crystals:lt}).strict()}).strict(),YE=gn.extend({Volatiles:qe(0),Fissiles:lt}),QE={Armory:gn.extend({Fissiles:lt}).optional(),Foundry:gn.extend({Crystals:lt}).optional(),Assembler:gn.optional()},cl=Ie({...QE,Mine:gn,Refinery:gn,Shipyard:gn,Extractor:gn.extend({Volatiles:lt.or(qe(0))}),Artillery:YE,Gate:gn.extend({Crystals:lt}).optional(),Harvester:gn.optional(),ShieldGenerator:gn.extend({Volatiles:qe(0),Crystals:lt}).optional()}).strict(),ll=Ie({description:$n(),cycleSeconds:Za,fighter:gn,capital:gn}).strict(),op=cl.refine(n=>!!n.Harvester==!!n.ShieldGenerator,"Harvester and Shield Generator need construction prices together"),eA=ll.extend({schemaVersion:qe(4),builders:op}),cp=Ie({fissilesPerMissile:lt,breachCharges:lt}).strict(),tA=cp.extend({launchVolatiles:lt,launchWindowSeconds:Za}),nA=Ie({tier2:lt,tier3:lt,advancedExtraction:qe(!0).optional()}).strict().refine(n=>n.tier3>n.tier2),lp=ll.extend({schemaVersion:qe(5),builders:op,equipment:ap.optional(),fabricationSeconds:Za.optional(),ftlBuilderCostMultiplier:je().int().min(1).max(100).optional(),constructionTiers:ui([qe("material-cost"),nA]).optional(),fleetScale:ui([qe(1),qe(2),qe(4)]).optional(),capitalShieldHP:lt.optional(),siegeEconomy:ui([cp,tA]).optional(),unitFreight:qe(!0).optional(),systemFreight:qe(!0).optional(),ftlLoads:Ie({Metals:lt,Volatiles:lt,Fissiles:lt,Crystals:lt}).strict().optional()}).refine(n=>n.unitFreight||n.ftlLoads,"Volume-based freight needs per-material hold sizes"),iA=ll.extend({schemaVersion:qe(3),builders:Ie({local:cl,ftl:cl}).strict()}).refine(n=>{const e=[n.builders.local,n.builders.ftl];return e.every(t=>!t.Harvester&&!t.ShieldGenerator)||e.every(t=>t.Harvester&&t.ShieldGenerator)},"Harvester and Shield Generator need both local and FTL prices"),up=je().int().positive().max(1e3),Ja=Ie({producers:up,shipyards:up}).strict(),Vr=Ie({Metal:Ja,Fuel:Ja}).strict(),rA=Ie({Metal:Ja,Fissile:Ja}).strict(),dp=Ie({Mine:Vr,Refinery:Vr,Shipyard:Vr,Extractor:Vr.optional(),Artillery:rA.optional()}).strict(),sA=Ie({schemaVersion:ui([qe(1),qe(2)]),description:$n(),referenceSupplySeconds:Za,fighter:Vr,capital:Vr,builders:Ie({local:dp,ftl:dp}).strict()}).strict(),aA=ui([lp,eA,iA,sA]);lp.parse(HE);const oA=1.55,cA=(n,e)=>JE(n)?.[1]?.includes(e)?Math.PI/3:0,hp=n=>typeof n!="string"&&n.kind==="Capital"&&!!n.equipment?.gateScrambler,fp=n=>typeof n=="string"?n:n.owner,Ya=n=>n.installationId??n.systemId+"/"+n.berth.planetId;function lA(n,e){const t=new Map;for(const s of e){const a={installationId:s.id,systemId:s.systemId,berth:s.gateBerth};t.set(s.id,{mouth:a,key:s.id,site:s,owner:s.owner})}for(const s of n.gates??[])for(const a of s.mouths){const o=Ya(a),c=t.get(o);if(!c&&a.installationId)continue;const l=c??{key:o,mouth:a};(s.artifactIndex!==void 0||!c)&&(l.relic=s),t.set(o,l)}const i=new Map,r=new Map;for(const s of t.values()){const a=s.mouth.systemId,o=i.get(a)??[];if(o.push(s),i.set(a,o),s.owner&&s.owner!=="neutral"){const c=r.get(s.owner)??[];c.push(s),r.set(s.owner,c)}}return{terminals:t,bySystem:i,byOwner:r,sites:e,owners:e.map(s=>s.owner),routes:new Map}}const pp=new WeakMap;function uA(n){const e=pp.get(n),t=e&&e.pairs===n.gates&&e.chart.sites.every((s,a)=>s.owner===e.chart.owners[a]);if(t&&e.installations===n.installations&&e.count===n.installations.length)return e.chart;const i=n.installations.filter(s=>s.kind==="Gate"&&s.gateBerth),r=t&&i.length===e.chart.sites.length&&i.every((s,a)=>s===e.chart.sites[a])?e.chart:lA(n,i);return pp.set(n,{pairs:n.gates,installations:n.installations,count:n.installations.length,chart:r}),r}function mp(n,e,t){if(hp(t))return[...n.terminals.values()].filter(s=>s!==e);if(e.owner&&e.owner!=="neutral")return e.owner===fp(t)?n.byOwner.get(e.owner).filter(s=>s!==e):[];if(!e.relic)return[];const i=e.relic.mouths.find(s=>Ya(s)!==e.key),r=i&&n.terminals.get(Ya(i));return r&&(!r.owner||r.owner==="neutral")?[r]:[]}function gp(n,e){if(n.relic&&n.relic===e.relic)return{pair:n.relic,side:Ya(n.relic.mouths[0])===n.key?0:1};const t=n.key>e.key,[i,r]=t?[e,n]:[n,e];return{pair:{id:"link-"+i.key+"-"+r.key,mouths:[i.mouth,r.mouth]},side:t?1:0}}const Qa=(n,e)=>n.planetId===e.planetId&&n.radius===e.radius&&n.height===e.height&&n.angle===e.angle;function dA(n,e,t,i="player",r){if(!n||e===t&&!r)return;const s=uA(n),a=s.bySystem.get(e);if(!a||!s.bySystem.has(t)||e===t&&a.length<2)return;if(r){const l=r.from.planetId===r.to.planetId;let u,d=-1;for(const h of a)for(const f of mp(s,h,i)){if(f.mouth.systemId!==t)continue;const g=h.mouth.berth.planetId===r.from.planetId,b=f.mouth.berth.planetId===r.to.planetId;if(e===t&&(!g||!b))continue;const p=Qa(h.mouth.berth,r.from),m=Qa(f.mouth.berth,r.to);if(e===t&&l&&!(p&&m))continue;const _=Number(g)*2+Number(b)*4+Number(p)+Number(m);_>d&&(u=gp(h,f),d=_)}if(u)return[u]}if(e===t)return;const o=(hp(i)?"*":fp(i))+"/"+e;let c=s.routes.get(o);if(!c){c=new Map([[e,[]]]);const l=[e];for(const u of l)for(const d of s.bySystem.get(u))for(const h of mp(s,d,i)){const f=h.mouth.systemId;c.has(f)||(c.set(f,[...c.get(u),gp(d,h)]),l.push(f))}s.routes.set(o,c)}return c.get(t)}const tr=n=>Math.min(1,Math.max(0,n)),Zn=n=>{const e=tr(n);return e*e*(3-2*e)},hA=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],ul=(n,e)=>Math.atan2(Math.sin(n-e),Math.cos(n-e));function dl(n,e,t,i,r){const s=Math.min(1.5,i*.15);if(!e||t<=0||t>=s)return;const a=r*t*(1-t/s)**3;for(let o=0;o<3;o++)n[o]+=e[o]*a}function bp(n,e,t){if(Array.isArray(e))return{center:e,radius:0,angle:0};const i=n.center(e.planetId,t),r=n.scaleAt(e.planetId);return{center:[i[0],e.height*r,i[2]],radius:e.radius*r,angle:e.angle,id:e.planetId}}function hl(n,e,t,i,r){const s=bp(n,e,i),a=bp(n,t,r),o=a.center[0]-s.center[0],c=a.center[2]-s.center[2],l=Math.hypot(o,c),u=Math.atan2(c,o),d=Math.cos(u),h=Math.sin(u),f=ul(s.angle,u),g=ul(a.angle,u+Math.PI),p=(Math.sign(-h*s.center[0]+d*s.center[2])||1)*(.15+.055*Math.sin(s.angle+.7*a.angle)),m=l-s.radius-a.radius,_=I=>Math.min(.46,Math.max(.055,2.5*I/Math.max(1,l))),T=_(s.radius),x=_(a.radius),S=s.id===a.id,M=I=>[I.center[0]+I.radius*Math.cos(I.angle),I.center[1],I.center[2]+I.radius*Math.sin(I.angle)],E=M(s),v=M(a),w=[0,0,0],R=n.bodies.map(({id:I,radius:U})=>{const L=U*n.scaleAt(I),O=I?n.center(I,i):w,B=I?n.center(I,r):w,V=(Oe,K)=>Math.hypot(Oe[0]-K[0],Oe[2]-K[2])-L,$=Math.max(.02,Math.min(L,.9*V(E,O),.9*V(v,B))),X=L+$,ne=(Math.sqrt(X*X+8*L*L)-X)/2,se=Math.sqrt(Math.max(0,L*L-ne*ne)),Ce=l?tr(((O[0]+B[0])*.5-s.center[0])*d/l+((O[2]+B[2])*.5-s.center[2])*h/l):.5,He=Math.sign(I===s.id?E[1]:I===a.id?v[1]:E[1]+(v[1]-E[1])*Ce)||1;return{id:I,r:L,edge:X,margin:$,tangent:ne,height:se,sign:He}});function F(I,U){for(const{id:L,r:O,edge:B,margin:V,tangent:$,height:X,sign:ne}of R){const se=L?n.center(L,U):w,Ce=I[0]-se[0],He=I[2]-se[2],Oe=Ce*Ce+He*He;if(Oe>=B*B)continue;const K=Math.sqrt(Oe),ie=K<=$?Math.sqrt(O*O-K*K):X*((B-K)/(B-$))**2,ee=ne*I[1],xe=Math.min(.18,ie*.25);if(ee>=ie+xe)continue;const Me=Math.max(0,ee),ye=Me<=ie-xe?ie-Me:(ie+xe-Me)**2/(4*xe);I[1]+=ne*(ye-Math.min(0,ee)*Zn((B-K)/V))}return I}function C(I,U){const L=tr(U);if(S){const X=n.center(s.id,I),ne=s.angle+ul(a.angle,s.angle)*L,se=s.radius+(a.radius-s.radius)*L;return[X[0]+se*Math.cos(ne),s.center[1]+(a.center[1]-s.center[1])*L,X[2]+se*Math.sin(ne)]}const O=s.radius+m*L,B=4*p*m*L*(1-L),V=[s.center[0]+d*O-h*B,s.center[1]+(a.center[1]-s.center[1])*L,s.center[2]+h*O+d*B],$=L<T?s:L>1-x?a:void 0;if($?.id){const X=1-Zn($===s?L/T:(1-L)/x),ne=($===s?f:g)*X,se=V[0]-$.center[0],Ce=V[2]-$.center[2],He=n.center($.id,I);V[0]=$.center[0]+se*Math.cos(ne)-Ce*Math.sin(ne)+(He[0]-$.center[0])*X,V[2]=$.center[2]+se*Math.sin(ne)+Ce*Math.cos(ne)+(He[2]-$.center[2])*X}return V}return{sample:C,clear:F,span:Math.hypot(o,a.center[1]-s.center[1],c)}}const fA=3;function vp(n,e,t,i){let r=e[1];for(const{planetId:s,mount:a,radius:o}of i){const c=n.center(s,t),l=n.scaleAt(s),u=(a?.radius??0)*l,d=a?.angle??0,h=c[0]+u*Math.cos(d),f=c[2]+u*Math.sin(d),g=Math.hypot(e[0]-h,e[2]-f),b=(o+fA)*l;if(g>=2*b)continue;const p=c[1]+(a?.height??0)*l,m=b*(1-(g/(2*b))**2)**2,_=Math.min(0,r-p)*Zn(g/b-1);r=Math.max(r,p+m+_)}return r}function fl(n,e,t,i,r){if(!i?.length)return e;const s=vp(n,e,t,i);if(r&&t<r.start+3&&s>e[1]){const{from:a,start:o}=r,c=n.center(a.planetId,o),l=n.scaleAt(a.planetId),u=[c[0]+a.radius*l*Math.cos(a.angle),a.height*l,c[2]+a.radius*l*Math.sin(a.angle)];if(vp(n,u,o,i)>u[1]+1e-6)return e[1]+=(s-e[1])*Zn((t-o)/3),e}return e[1]=s,e}const _p=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],pA=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],xp=(n,e)=>[n[0]*e,n[1]*e,n[2]*e];function eo(n,e,t){const i=n.scaleAt(e.planetId);return _p(n.center(e.planetId,t),[i*e.radius*Math.cos(e.angle),i*e.height,i*e.radius*Math.sin(e.angle)])}function yp(n,e,t,i){const s=xp(pA(n.center(e.planetId,t+.02),n.center(e.planetId,t-.02)),25);return _p(s,xp(i,n.scaleAt(e.planetId)))}function Sp(n,e,t,i,r,s,a){const o=Array.isArray(e),c=o?e:eo(n,e,i),l=eo(n,t,r),u=o?s:yp(n,e,i,s),d=yp(n,t,r,a),h=r-i,f=hl(n,t,e,r,i);return g=>{if(g>r)return eo(n,t,g);if(g<i&&!o)return eo(n,e,g);const b=tr((g-i)/h),p=Zn(b),m=h*b*(1-b)**2,_=-h*b*b*(1-b),T=[0,0,0];for(let x=0;x<3;x++)T[x]=c[x]+(l[x]-c[x])*p+u[x]*m+d[x]*_;return f.clear(T,g)}}const pl=(n,e,t)=>n+(e-n)*t,mA=(n,e)=>{if(n.kind==="orbit")return{...n.berth,angle:n.berth.angle+(e-n.since)*n.rate};if(n.kind==="transfer")return n.to;const t=Zn((e-n.start)/(n.end-n.start)),i=Math.atan2(Math.sin(n.to.angle-n.from.angle),Math.cos(n.to.angle-n.from.angle));return{planetId:n.to.planetId,angle:n.from.angle+i*t,radius:pl(n.from.radius,n.to.radius,t),height:pl(n.from.height,n.to.height,t)}};function gA(n,e){return{cruiseSpeed:n.cruiseSpeed*(e?.72:1),dockingSeconds:n.dockingSeconds*(e?.55:1)}}function Mp(n,e,t,i,r=gA(n.rulebook.traffic,n.rulebook.economy.parallelFreight).cruiseSpeed,s){let a=2*n.rulebook.traffic.liftSeconds;const o=n.point(e,i);for(let c=0;c<5;c++){const l=n.point(t,i+a);a=2*n.rulebook.traffic.liftSeconds+Math.hypot(o[0]-l[0],o[1]-l[1],o[2]-l[2])/r}return{kind:"transfer",from:e,to:t,start:i,end:i+a,...s}}function wp(n,e){const t=(s,a)=>{if(!e.avoidLasers?.length)return s;const o=s[1];if(fl(n,s,a,e.avoidLasers,e.gateAperture==="from"||e.gateAperture==="both"?void 0:e),e.gateAperture){const c=Math.min(3,(e.end-e.start)/3),l=e.gateAperture==="to"?1:Zn((a-e.start)/c),u=e.gateAperture==="from"?1:Zn((e.end-a)/c);s[1]=pl(o,s[1],l*u)}return s};if(e.attackVelocity){const s=Sp(n,e.from,e.to,e.start,e.end,e.departureVelocity??[0,0,0],e.attackVelocity);return a=>t(s(a),a)}const i=hl(n,e.from,e.to,e.start,e.end),r=e.end-e.start;return s=>{const a=i.sample(s,Zn((s-e.start)/r));return dl(a,e.departureVelocity,s-e.start,r,n.scaleAt(e.from.planetId)),dl(a,e.arrivalVelocity,e.end-s,r,-n.scaleAt(e.to.planetId)),t(i.clear(a,s),s)}}const Tp=new WeakMap;function Ep(n,e,t){if(e.kind!=="transfer")return fl(n,n.point(mA(e,t),t),t,e.avoidLasers);let i=Tp.get(n);i||Tp.set(n,i=new WeakMap);let r=i.get(e);return r||i.set(e,r=wp(n,e)),r(t)}const bA=3,vA=n=>n*2*Math.PI/bA;function _A(n,e){return e?new P(Math.cos(e.angle)*e.radius,e.height,Math.sin(e.angle)*e.radius):new P(n,0,0)}new pt().setFromEuler(new On(-.24,.42,0,"YXZ"));const xA={Armory:.76,Foundry:.74,Assembler:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function yA(n,e){return e?.62:xA[n]}function SA(n,e){return{visibility:cn(Math.max(30,.045*e),Math.max(90,.12*e),n),detail:cn(.5,1.1,n/e)}}const MA=new P(0,1,0);class wA{profile=FE();time=new UE;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const t=(i,r,s)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],s),this.bodyReferences.set(this.subject(i,r),{family:i,radius:s})};for(const i of e)i.planets.forEach((r,s)=>{const a=Xn(r);t("Planet",r.id,a);for(let o=0;o<qc(r,s);o++)t("Moon",r.id+".moon."+(o+1),a*Yf(r.appearance.seed,o))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:t}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(t.near,t.far));for(const r in this.profile.overrides){const s=this.bodyReferences.get(r),a=this.profile.overrides[r].object;if(!s||!a)continue;const o=this.profile.objects[s.family];i=Math.min(i,s.radius*Math.min(a.near??o.near,a.far??o.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/Qf.Capital)}subject(e,t){return"view/"+this.namespace+"/"+e+"/"+t}object(e,t){const i=this.profile.objects[e],r=t&&this.profile.overrides[this.subject(e,t)]?.object,s=r?{...i,...r}:i,a=DE(e,s.fallback);return a===s.fallback?s:{...s,fallback:a}}days(e,t,i){const r=this.time.hasIndividualClocks?this.subject(tp[e],i):void 0;return this.time.sample(e,t,r)/LE[e]}prepare(e,t,i){this.zoom=ja(t),this.updateShipScale(),this.orbitalSpread=1-cn(Math.log(26),Math.log(320),Math.log(Math.max(1,t))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(e,t=this.zoom,i){const r=this.profile.curves[e],s=tp[e],a=s&&i&&this.profile.overrides[this.subject(s,i)]?.curves?.[e];return Kn(a?{...r,...a}:r,t)}}function ml(n,e,t){const i=e.matrixWorldInverse.elements,r=-(i[2]*n.x+i[6]*n.y+i[10]*n.z+i[14]);return 2*Math.max(e.near,r)/(Math.max(1,t)*e.projectionMatrix.elements[5])}class TA{constructor(e,t=new wA){this.space=e,this.settings=t,this.orbitalRotation=new pt().setFromAxisAngle(MA,e.system.plane.node);const i=Math.cos(e.system.plane.node),r=Math.sin(e.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(i,r),v:this.orbitalOffset(-r,i)},this.light=eE(this.origin,md(e.system.star.temperatureK)),this.baseOrbits=Xc(e.system);for(const s of e.system.planets)this.orbitSamples.set(s.id,{planet:s,day:NaN,x:0,z:0});e.system.planets.forEach((s,a)=>this.moons.set(s.id,Array.from({length:qc(s,a)},(o,c)=>s.id+".moon."+(c+1)))),this.flightFrame={bodies:e.bodies,center:(s,a)=>{const o=this.orbitBearing(s,a*e.daysPerSecond),c=this.orbitRadius(s);return[o.x*c,0,o.z*c]},scaleAt:s=>s?this.attachmentScale(s):Kn(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new P;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Ba*this.settings.interstellarScale)}surveyCenter(){return new P(...this.space.system.position).multiplyScalar(Ba*this.settings.factor("systems",1))}updateCamera(e,t){this.camera=e,this.height=t,this.updateOrigin(),this.mix=ja(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,t=this.surveyRadius/Math.cos(Math.PI/e),i=Math.max(Es(this.space.system),...this.space.system.planets.map(r=>{const s=this.settings.object("Planet",r.id),a=Math.max(this.settings.factor("naturalRings",0,r.id),this.settings.factor("naturalRings",1,r.id));return Xn(r)*Math.max(s.near,s.far)*Math.max(1,(r.appearance.rings?.outerRadius??0)*a)}));this.surveyBounds.length=0;for(let r=0;r<e;r++){const s=2*Math.PI*r/e;this.surveyBounds.push({offset:this.orbitalOffset(t*Math.cos(s),t*Math.sin(s)).toArray(),radius:i})}}placeOrbits(e,t){const i=(l,u)=>t===void 0?Math.max(this.settings.factor(l,0,u),this.settings.factor(l,1,u)):this.settings.factor(l,t,u),r=(l,u)=>{const d=this.settings.object(l,u);return t===void 0?Math.max(d.near,d.far):Kn(d,t)};let a=Es(this.space.system)*r("Star",this.space.system.star.id),o=0,c=0;for(const l of this.space.system.planets){const u=i("orbits",l.id),d=i("naturalRings",l.id);o===0&&(a+=8*u);const h=r("Planet",l.id),f=Xn(l)*h*Math.max(1,(l.appearance.rings?.outerRadius??0)*d),g=l.orbit.radiusAU,b=48*Math.log2(1+1.8*g)+210*g*e,p=Math.max(c+(b-o)*u,a+f+5*u);c=p,o=b,t!==void 0&&(this.orbits.set(l.id,p),this.planetScales.set(l.id,h),this.attachments.set(l.id,h),this.boundaryScale=p/this.baseOrbits.get(l.id)),a=p+f}return a}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?ml(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return SA(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:t,visibility:i}=this.localTraffic,r=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-t)*i*(1-cn(1,2,r))}orbitBearing(e,t){const i=this.orbitSamples.get(e),r=this.settings.days("planetOrbit",t,e);if(r!==i.day){const s=i.planet,a=Xf(s,r*Math.min(1,s.orbit.periodDays/40));i.day=r,i.x=Math.cos(a),i.z=Math.sin(a)}return i}centerDays(e,t){const i=this.orbitBearing(e,t),r=this.orbitRadius(e);return new P(i.x*r,0,i.z*r)}center(e,t){return this.centerDays(e,t*this.space.daysPerSecond)}spinDays(e,t){return this.settings.days("planetSpin",t,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,t){return new P(e,0,t).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,t,i,r,s){const a=this.camera?ml(i,this.camera,this.height):.01,o=this.camera?ja(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(Qf,e),l=c?t*this.settings.shipScale:t,u=this.settings.object(e,r);return s&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")&&(s={detail:s.detail,visibility:1,resolveHull:!0}),ep(u,l,o,a,s,c)}sizePlanet(e,t){const i=this.look("Planet",Xn(e),t,e.id),r=i.radius/Xn(e);return this.planetScales.set(e.id,r),this.attachments.set(e.id,r),i}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,t,i,r=!1,s=0,a=rp(t,r),o=!1,c){const l=this.space.planet(e),u=this.planetScale(e),d=this.space.ringRadius(e),h=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),f=(Xn(l)*h+.15)*u,g=Math.max(f,d*u),b=g*(o?oA:1);this.attachments.set(e,g/d);const p=AE(l,this.spinDays(l,s*this.space.daysPerSecond))+cA(l,t),m=Math.cos(l.axialTilt),_=Math.sin(l.axialTilt),T=new P,x=new P,S=new P;let M=0,E=1/0;for(let $=0;$<a;$++){const X=p-vA($),ne=b*Math.cos(X);if(t==="Gate"?x.copy(_A(d,c)).multiplyScalar(g/d).applyQuaternion(this.orbitalRotation).add(i):x.set(ne*m,ne*_,-b*Math.sin(X)).add(i),!this.camera){T.copy(x);break}S.copy(x).project(this.camera);const se=Math.abs(S.z)>1?1/0:Math.max(Math.abs(S.x),Math.abs(S.y));if(($===0||se<E)&&(E=se,M=$,T.copy(x)),se<=1)break}const v=this.camera?ja(this.camera.position.distanceTo(T)):this.mix,w=this.settings.object(t,e);let R=Math.min(1,Kn(w,v),Kn(this.settings.object("Planet",e),v),Kn(this.settings.object("Moon"),v));for(const $ of this.moons.get(e)??[])R=Math.min(R,Kn(this.settings.object("Moon",$),v));const C=Math.min(PE(l)*R,this.settings.smallestDisplayedBodyRadius)*yA(t,r),I=this.camera?ml(T,this.camera,this.height):.01,U=Math.max(28,2*w.minimum),L=cn(U,U*2,b/I),O=Math.min(w.threshold,Math.max(3,w.threshold*.25)),B=w.fallback==="icon"||w.fallback==="light"?w.threshold+(O-w.threshold)*L:w.threshold;return{look:ep({...w,near:1,far:1,threshold:B},C,v,I,void 0,!0),world:T,sector:M,scale:b/d,moduleScale:C/b,physicalRadius:C}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,t,i){const r=this.space.center(t,i),s=this.space.ringRadius(t),a=this.space.rulebook.combat.capital.range,o=Math.hypot(e[0]-r[0],e[1]-r[1],e[2]-r[2]),c=cn(s+a,s+3*a,o);if(c>=1)return this.combatPoint(e,i);const l=this.near(e,t,i);return c>0?l.lerp(this.combatPoint(e,i),c):l}combatPoint(e,t){const i=this.space.system.planets;if(!i.length)return new P(...e);const r=i.map(c=>{const l=this.space.center(c.id,t);return Math.hypot(e[0]-l[0],e[1]-l[1],e[2]-l[2])}),s=Math.max(1e-6,Math.min(...r)),a=new P;let o=0;for(let c=0;c<i.length;c++){const l=1-cn(1,1.8,r[c]/s);l&&(a.addScaledVector(this.near(e,i[c].id,t),l),o+=l)}return a.multiplyScalar(1/o)}near(e,t,i){const r=this.space.center(t,i);return new P(e[0]-r[0],e[1]-r[1],e[2]-r[2]).multiplyScalar(this.attachmentScale(t)).add(this.center(t,i))}eventPoint(e,t){let i=this.eventPoints.get(e);if(!i||i.time!==t){const r=this.closestPlanet(e,t);i={time:t,planet:r,bearing:this.center(r,t).normalize(),offset:new P(...e).sub(new P(...this.space.center(r,t)))},this.eventPoints.set(e,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(e){if(e.kind!=="transfer")return i=>this.near(Ep(this.space,e,i),e.kind==="orbit"?e.berth.planetId:e.to.planetId,i);const t=wp(this.flightFrame,e);return i=>new P(...t(i))}motion(e,t){return this.motionSampler(e)(t)}closestPlanet(e,t){let i=this.space.system.planets[0],r=1/0;for(const s of this.space.system.planets){const a=this.space.center(s.id,t),o=Math.hypot(e[0]-a[0],e[2]-a[2]);o<r&&(i=s,r=o)}return i.id}}const EA=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,AA=`
#define FILTER_ORBITAL_SHADOWS
${Of}
${Ds}
uniform vec3 uBlack;
uniform bool uDustLanes;
uniform vec4 uDetonation; uniform vec3 uFlashTint;
uniform float uReach;
varying vec3 vRay;
// Two broad samples of the distant emitting gas in world coordinates. Translation
// moves the nearer gas against the farther gas, while rotation follows the sky.
vec3 galacticLight(vec3 ray) {
  vec3 eye = cameraPosition / 1500000.;
  vec2 nearGas = textureLod(uMediumNoise,eye + ray*.37 + vec3(.12,.43,.76),1.).rg;
  vec2 farGas = textureLod(uMediumNoise,eye + ray*.80 + vec3(.29,.71,.18),1.).rg;
  // The same inclined band as the stars on the celestial sphere.
  float height = dot(eye + ray,vec3(-.408,.913,0.)) + .38*(nearGas.r-.5);
  float band = 1.-smoothstep(.07,.85,abs(height));
  float dust = smoothstep(.285,.79,.55*nearGas.g+.45*farGas.r);
  // Planet blue, shipyard violet, refinery green and mine amber, in linear light.
  vec3 tint = mix(vec3(.22,.46,1.),vec3(.68,.37,1.),smoothstep(.36,.67,farGas.r));
  tint = mix(tint,vec3(.19,.80,.62),smoothstep(.40,.66,nearGas.r));
  tint = mix(tint,vec3(1.,.58,.24),smoothstep(.53,.75,farGas.g)*smoothstep(.43,.65,farGas.r));
  float lanes=1.;
  if(uDustLanes){
    vec3 filament=eye*.8+ray*vec3(1.4,3.7,.92)+nearGas.r*.17;
    float folds=textureLod(uMediumNoise,filament,1.).g;
    float depth=smoothstep(.41,.71,folds+.13*farGas.g)*band;
    lanes=1.-.68*depth+.19*smoothstep(.12,.32,depth)*(1.-smoothstep(.32,.49,depth));
  }
  float luminance = dot(tint,vec3(.2126,.7152,.0722));
  tint = mix(vec3(luminance),tint,1.+.12*band);
  return (.0030+.0175*band*(.24+.76*dust))*tint*lanes;
}
void main() {
  vec3 ray = normalize(vRay);
  float cloudDepth;
  vec4 path = gasPath(ray,uReach,cloudDepth);
  // Foreground gas absorbs distant light and scatters its own star's spectrum.
  vec3 beyond = uBlack + galacticLight(ray)*exp2(-5.2*cloudDepth);
  vec3 scattered=throughGas(beyond,path);
  if(uDetonation.w>0.){
    vec3 d=uDetonation.xyz-cameraPosition;
    float nearRay=dot(d,ray), width=max(.001,uDetonation.w);
    vec3 offset=d-ray*nearRay;
    float energy=exp(-2.*dot(offset,offset)/(width*width));
    scattered+=uFlashTint*energy*clamp(.022+cloudDepth*.21,.0,.22)*step(0.,nearRay);
  }
  gl_FragColor = vec4(scattered,1.);
  #include <colorspace_fragment>
}`;class RA{scene=new gi;medium;triangle=new Rt;gas;target=new Kt(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Gt,minFilter:1006,magFilter:1006});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new Ge;lastProjection=new Ge;shadowTiles=new ZT;warming=!1;lastTarget;layers=new Float32Array(4*Zt);casters=new Float32Array(4*un*Zt);casterTexture=new Hi(this.casters,un,Zt,1023,1015);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*Zt);dirty=!0;black=new be(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(Zt)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*Zt)},uGasRadiance:{value:new Float32Array(4*Zt)}},this.gas=new st({vertexShader:EA,fragmentShader:AA,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new Ge},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new nt(0,0,0,0)},uFlashTint:{value:new be(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Ye(this.triangle,this.gas);t.frustumCulled=!1,this.scene.add(t)}setDetonation(e,t){const i=this.gas.uniforms.uFlashTint.value;t&&!i.equals(t)&&(i.copy(t),this.dirty=!0);const r=this.gas.uniforms.uDetonation.value;e&&!r.equals(e)?(r.copy(e),this.dirty=!0):!e&&r.w>0&&(r.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:t,frame:i})=>({position:t,frame:i,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:t,star:i},r)=>{const s=i.luminosity,a=540*rt.clamp(s**.32,.5,2.3),o=4*r;this.medium.uGasStars.value[o+3]=1/a;const{r:c,g:l,b:u}=i.color,d=.0057*rt.clamp(s**.18,.62,1.65),h=Fn(t.id)/2**32;this.medium.uGasRadiance.value.set([d*c**1.65,d*l**1.65,d*u**1.65,h],o)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,t,i){const r=e.matrixWorld.elements,s=.5*t*e.projectionMatrix.elements[5];let a=!1;for(let o=0;o<this.stars.length;o++){const{frame:c,position:l}=this.stars[o],u=c.light,d=c.space.system.planets.length,h=r[12]-l.x,f=r[13]-l.y,g=r[14]-l.z,b=Math.max(e.near,Math.hypot(h,f,g)),p=h*r[8]+f*r[9]+g*r[10],m=u.uStarRadius.value,_=c.outerOrbitRadius*1.8+4*m;let T=0;if(p+_>e.near&&c.hazeTransmission>.001)for(let R=0;R<d;R++){const F=u.uPlanets.value[R];if(F.w<=0)continue;const C=Math.max(e.near,Math.hypot(F.x-r[12],F.y-r[13],F.z-r[14]));T=Math.max(T,2*s*F.w/C)}const x=2*s*c.outerOrbitRadius/b,M=(.22+.78*rt.smoothstep(Math.abs(f)/b,.025,.4))*rt.smoothstep(T,.65,3.5)*rt.smoothstep(x,10,37),E=c.settings.orbitalSpread**2*rt.smoothstep(T,4,14),v=Math.max(E,M),w=4*o;if(this.store(this.layers,w+3,v),!!v&&(a=!0,this.store(this.medium.uOrbitFill.value,o,.34+.66*E/v),this.store(this.layers,w,m),this.store(this.layers,w+1,_),this.store(this.layers,w+2,Math.max(.3,m*.22)),!!i))for(let R=0;R<un;R++){const F=u.uPlanets.value[R],C=4*(un*o+R);this.store(this.casters,C+3,R<d?F.w:0),!(R>=d||!F.w)&&(this.store(this.casters,C,F.x-l.x),this.store(this.casters,C+1,F.y-l.y),this.store(this.casters,C+2,F.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),a}store(e,t,i){const r=Math.fround(i);e[t]!==r&&(e[t]=r,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,t,i,r,s,a=!1,{width:o,height:c}=e.domElement){if(!r)return this.black;const l=this.updateOrbitalLight(t,c,s),u=s&&l,d=u||s&&this.warming,h=d?this.shadowTargets[i?1:0]:this.target,f=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),b=Math.min(1,(d?i?480:320:f)/Math.max(o,c)),p=Math.max(1,Math.round(o*b)),m=Math.max(1,Math.round(c*b));(h!==this.lastTarget||h.width!==p||h.height!==m)&&(h.setSize(p,m),this.lastTarget=h,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(p,m);const _=!this.lastView.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix);this.shadowTiles.update(t,c,this.stars,this.layers,u,this.dirty||_,a)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const T=this.medium.uGasStars.value,x=t.matrixWorld.elements;for(let M=0;M<this.stars.length;M++){const E=this.stars[M],v=E.position,w=4*M,R=T[w+3];if(E.transmission!==E.frame.hazeTransmission){E.transmission=E.frame.hazeTransmission;for(let U=w;U<w+3;U++)this.medium.uGasRadiance.value[U]=this.fullRadiance[U]*E.transmission;this.dirty=!0}const F=Math.fround((v.x-x[12])*R),C=Math.fround((v.y-x[13])*R),I=Math.fround((v.z-x[14])*R);T[w]===F&&T[w+1]===C&&T[w+2]===I||(T[w]=F,T[w+1]=C,T[w+2]=I,this.dirty=!0)}const S=e.getRenderTarget();return(this.dirty||_)&&(this.gas.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.gas.uniforms.uReach.value=t.far,this.gas.uniforms.uDustTexelAngle.value=2/(m*t.projectionMatrix.elements[5]),this.lastView.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),h.scissorTest&&h.scissor.set(0,0,1,1),e.setRenderTarget(h),e.render(this.scene,t),this.dirty=!1),e.setRenderTarget(S),h.texture}prepare(e,t){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const r of i)r.scissorTest=!0;try{this.background(e,t,!1,!0,!1),this.background(e,t,!1,!0,!0),this.background(e,t,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const r of i)r.scissorTest=!1,r.scissor.set(0,0,r.width,r.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const CA=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform int uKind;
uniform float uVariant;
varying vec2 vUv;
const float PI=3.14159265;
vec2 field(vec3 p) { return textureLod(uNoise,p,0.).rg; }
float heightNoise(vec3 p) { return field(p).r; }
float ridge(float x) { return 1.-abs(2.*x-1.); }

vec3 craterField(vec3 p, float frequency, float seed) {
  vec3 cell=floor(p*frequency), f=fract(p*frequency);
  float pit=0., rim=0., ejecta=0.;
  // Each centre stays far enough inside its cell for its rim to end before the boundary.
  vec3 h=fract(sin(vec3(dot(cell,vec3(13.1,27.7,51.9)),dot(cell,vec3(71.2,17.9,33.3)),dot(cell,vec3(19.3,43.5,31.7)))+seed)*4375.19);
  vec3 c=.37+.26*h;
  float radius=.16+.17*fract((h.x+h.z)*7.316);
  float d=length(f-c)/radius;
  pit=1.-smoothstep(.55,1.,d);
  rim=exp(-110.*(d-.98)*(d-.98));
  ejecta=exp(-24.*(d-1.18)*(d-1.18))*(.45+.55*ridge(h.y));
  return vec3(pit,rim,ejecta);
}

vec3 cellRandom(vec3 cell) {
  vec3 h=fract(cell*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yxz+33.33);
  return fract((h.xxy+h.yxx)*h.zyx);
}

// Only the offscreen bake searches neighbouring nuclei. The two nearest
// determine the cleavage boundary and the first one's own prism orientation.
vec4 crystalField(vec3 point) {
  vec3 cell=floor(point), local=fract(point), toNucleus=vec3(0.);
  float first=8.,second=8.,facet=0.;
  for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec3 neighbour=vec3(x,y,z), id=cellRandom(cell+neighbour);
    vec3 delta=neighbour+.12+.76*id-local;
    float d=dot(delta,delta);
    if(d<first) {
      second=first; first=d; toNucleus=delta; facet=id.g;
    } else second=min(second,d);
  }
  float angle=6.283185*facet;
  vec2 sideways=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*toNucleus.xz;
  float sideA=abs(sideways.x)+.32*toNucleus.y;
  float sideB=abs(.5*sideways.x+.866*sideways.y)-.43*toNucleus.y;
  float sideC=abs(.5*sideways.x-.866*sideways.y)+.18*toNucleus.y;
  float face=sideA>max(sideB,sideC) ? .12 : (sideB>sideC ? .46 : .80);
  return vec4(max(sideA,max(sideB,sideC)),sqrt(second)-sqrt(first),facet,face);
}

void main() {
  float phi=(vUv.x-.5)*2.*PI, lat=(vUv.y-.5)*PI;
  vec3 p=vec3(cos(phi)*cos(lat),sin(lat),sin(phi)*cos(lat));
  vec3 offset=vec3(.179,.437,.731)*(1.+uVariant*1.746+float(uKind)*.831);
  vec3 q=p*.68+offset;
  vec2 broad=field(q*.61);
  vec2 warp=field(q*.88+vec3(.13,.46,.72));
  vec3 land=p*(.78+.12*uVariant)+offset+.22*vec3(warp.x,warp.y,broad.x);
  float plate=heightNoise(land*.66), folds=heightNoise(land*1.95);
  float fine=heightNoise(land*7.3);
  float spine=pow(ridge(folds),4.);
  // Orogenic belts follow folded plate boundaries; branching ridges erode their flanks.
  float belt=exp(-28.*abs(plate-.48+.09*(warp.x-.5)));
  float spur=pow(ridge(heightNoise(land*3.6+.19*folds)),3.);
  float range=belt*(.25+.45*spine+.30*spur);
  float grit=heightNoise(p*39.+offset)-.5;
  float polar=smoothstep(.845,.89,abs(p.y)+.055*(folds-.5)+.018*(fine-.5));
  float h=.46, pigment=plate, feature=0., secondary=fine;

  if(uKind==0) {
    vec3 c=craterField(p+offset,3.8,2.3)+.56*craterField(p+offset.zxy,8.9,9.8)
          +.25*craterField(p+offset.yxz,18.4,5.1);
    float maria=smoothstep(.48,.72,plate+.12*(warp.y-.5));
    // A basin can span a continent; its sunken floor, terraces and ejecta cross the terminator.
    vec3 basinAxis=normalize(vec3(.71,.36,-.61)+.82*(uVariant-.5));
    float d=min(length(p-basinAxis)/.34,length(p+basinAxis.zxy)/.23)+.065*(fine-.5);
    float floorBasin=1.-smoothstep(.66,1.,d);
    float rim=exp(-67.*(d-.99)*(d-.99));
    vec3 gravel=craterField(p+offset,43.,3.7);
    h=.41+.19*plate+.34*range-.31*c.x+.40*c.y-.29*floorBasin+.22*rim
       +.075*(gravel.y-gravel.x)+(.075*grit+.09*(fine-.5))*(1.-floorBasin);
    maria=max(maria,.82*floorBasin);
    c.y+=.7*rim+.19*gravel.y;
    float breccia=.52*fine+.48*heightNoise(land*18.9+.08*folds);
    float dust=c.z*(.34+.66*breccia)+.20*gravel.z;
    pigment=clamp(.20+.38*range+.39*breccia+.20*dust-.31*maria,0.,1.);
    feature=clamp(.77*c.y+.60*dust,0.,1.); secondary=maria;
  } else if(uKind==1) {
    float shelf=smoothstep(.39,.57,plate+.10*(folds-.5));
    float channels=1.-smoothstep(.008,.055,abs(folds-.48));
    float escarpment=smoothstep(.42,.57,plate);
    float dunes=.5+.5*sin(118.*p.y+28.*warp.x+15.*plate+2.8*sin(17.*p.x));
    float mesa=smoothstep(.51,.545,plate+.08*(fine-.5));
    float strata=.5+.5*sin(450.*plate+16.*folds);
    h=.23+.21*escarpment+.23*mesa+.14*range*shelf-.27*channels*shelf
      +.09*dunes*(1.-.70*shelf)+.035*strata*shelf+.027*grit;
    pigment=.16+.57*shelf+.22*fine; feature=channels*shelf; secondary=dunes;
  } else if(uKind==2) {
    float seam=abs(folds-.51+.09*(fine-.5));
    float molten=(1.-smoothstep(.009,.044,seam))*smoothstep(.38,.61,plate);
    float flow=(1.-smoothstep(.035,.12,seam))*smoothstep(.32,.69,plate);
    float shield=pow(smoothstep(.36,.76,plate),2.);
    float vent=length(p-normalize(vec3(-.6,.47,.68)+uVariant*.51))+.10*(folds-.5)+.045*(fine-.5);
    float cone=1.-smoothstep(.025,.56,vent);
    float caldera=smoothstep(.81,.94,cone);
    h=.37+.24*shield+.23*range+.32*cone-.35*caldera
      -.31*flow-.13*molten+.12*(fine-.5)+.075*grit*(1.-flow);
    float crust=ridge(fine+.18*grit);
    molten=max(molten,caldera*(.10+.77*smoothstep(.76,.96,crust)));
    flow=max(flow,caldera*(.35+.43*crust));
    pigment=.15+.69*shield+.14*fine; feature=molten; secondary=flow;
  } else if(uKind==3) {
    vec3 fault=abs(vec3(folds,heightNoise(land.yzx*2.85+.32),plate)-vec3(.53,.49,.5));
    float seam=1.-smoothstep(.006,.036,min(fault.x,1.4*fault.y));
    float shelf=smoothstep(.43,.62,plate+.10*(fine-.5));
    float cap=polar*(.20+.12*smoothstep(.87,.99,abs(p.y)));
    h=.29+.14*shelf+.11*range+cap-(.20*seam-.025*grit)*(1.-.78*polar);
    pigment=.15+.51*shelf+.26*warp.y; feature=seam; secondary=max(polar,.57*spine);
  } else if(uKind==4) {
    float continent=plate+.10*(folds-.5);
    float ground=smoothstep(.484,.512,continent);
    float mountain=smoothstep(.50,.65,continent)*pow(ridge(folds),4.);
    h=.32+ground*(.07+.20*smoothstep(.5,.68,continent)+.40*mountain+.17*range+.033*grit)
      +polar*(.15+.055*spine);
    pigment=ground; feature=clamp(.25+.41*mountain+.31*fine,0.,1.);
    secondary=mix(.44*smoothstep(.30,.51,continent),1.,polar);
  } else if(uKind==5) {
    // Latitudinal winds advect the belt boundaries around local oval storms.
    vec2 cloud=vec2(phi,lat);
    float vortex=0., wall=0.;
    for(int k=0;k<4;k++) {
      float i=float(k), lon=-2.3+i*1.79+.42*uVariant, y=.40*sin(4.6*i+1.8*uVariant+.87);
      vec2 d=vec2(atan(sin(phi-lon),cos(phi-lon))*cos(y),lat-y);
      vec2 oval=d/vec2(.37-.041*i,.17-.021*i);
      float r2=dot(oval,oval), influence=exp(-1.03*r2);
      float twist=influence*(2.4+.28*sin(8.*sqrt(r2)));
      vec2 spun=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*oval;
      cloud+=vec2((spun.x-oval.x)*(.37-.041*i)/max(.4,cos(y)),(spun.y-oval.y)*(.17-.021*i));
      vortex=max(vortex,influence);
      wall=max(wall,influence*(.55+.45*sin(13.*sqrt(r2)+3.2*atan(oval.y,oval.x)+2.*fine)));
    }
    float polar=cos(cloud.y);
    vec3 parcel=vec3(cos(cloud.x)*polar,sin(cloud.y),sin(cloud.x)*polar);
    float eddy=heightNoise(parcel*2.4+offset), grain=heightNoise(parcel*8.+offset);
    float y=cloud.y+(.17*(eddy-.5)+.050*(grain-.5))*cos(lat);
    float bands=.5+.5*sin(24.*y+2.1*sin(7.4*y+uVariant)+.76*sin(15.*y+2.*uVariant));
    h=.32+.24*bands+.24*wall-.17*vortex+.12*grain;
    pigment=clamp(.13+.56*bands+.25*eddy+.08*sin(104.*y),0.,1.);
    feature=clamp(vortex*.65+wall*.4,0.,1.);
    secondary=.48+.21*sin(y*156.+grain*4.2)+.31*(eddy-.5)+.20*wall;
  } else if(uKind==6) {
    // Long interleaved ore beds, broken by reduced impact basins and their rims.
    float strike=dot(p,normalize(vec3(.72,.38,-.59)))+.34*plate+.13*folds;
    float lamina=.5+.5*sin(83.*strike+5.*plate);
    vec3 crater=craterField(p+offset,3.9,7.6)+.57*craterField(p+offset.zxy,9.1,3.8);
    float vein=1.-smoothstep(.006,.046,abs(folds-.52+.10*(fine-.5)));
    float scarp=smoothstep(.56,.83,lamina)*smoothstep(.36,.63,plate);
    h=.32+.27*plate+.16*range+.14*scarp+.12*vein-.27*crater.x+.23*crater.y+.031*grit;
    pigment=.16+.47*plate+.28*lamina; feature=vein;
    secondary=clamp(.20+.55*folds+.28*lamina-.45*crater.x,0.,1.);
  } else {
    vec3 parcel=p*6.2+offset+vec3(warp.x,broad.x,warp.y)*.33;
    vec4 prism=crystalField(parcel);
    float exposure=smoothstep(.35,.61,plate+.12*(folds-.5));
    float tip=clamp(1.-1.45*prism.x,0.,1.);
    float boundary=1.-smoothstep(.007,.068,prism.y);
    h=.23+.19*plate+exposure*(.60*tip+.17*prism.z)-.14*boundary+.023*grit*(1.-exposure);
    pigment=clamp(.06+.23*plate+exposure*(.35*prism.z+.31*tip),0.,1.);
    feature=boundary*(.23+.61*exposure);
    secondary=fract(prism.z+prism.w)*(.35+.65*exposure);
  }
  if(uKind!=4) pigment+=.095*grit;
  gl_FragColor=clamp(vec4(h,pigment,feature,secondary),0.,1.);
}`,PA=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,DA=[.049,.055,.072,.057,.043,.026,.056,.08],Ap=4096;function FA(){return new os(1,384,192)}function Rp(n){const e=new Kt(n,n/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:1e3,minFilter:1008,magFilter:1006}),t=e.clone();return t.texture.format=1030,{terrain:e,slopes:t}}const Cp="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class LA{constructor(e,t,i=1024){this.inspectionRenderer=t,this.layers=Array.from({length:zr.length*2},()=>{const r=Rp(i);return{base:r,uTerrain:{value:r.terrain.texture},uTerrainSlope:{value:r.slopes.texture}}}),this.geology=new st({vertexShader:Cp,fragmentShader:CA,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:e},uKind:{value:0},uVariant:{value:0}}}),this.quad=new Ye(new Bn(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new st({vertexShader:Cp,fragmentShader:PA,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new gi;camera=new $i;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(e,t,i,r,s=0,a=i.terrain.height){const o=r?i.slopes:i.terrain,c=e.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(t/2),this.geology.uniforms.uVariant.value=t%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=r?this.slopes:this.geology,o.scissorTest=a<o.height,o.scissor.set(0,s,o.width,a),e.setRenderTarget(o),o.texture.generateMipmaps=s+a>=o.height,e.render(this.scene,this.camera)}finally{o.texture.generateMipmaps=!0,e.setRenderTarget(c)}}compile(e){const t=e.getRenderTarget(),i=this.quad.material;try{const{base:r}=this.layers[0];for(const[s,a]of[[this.geology,r.terrain],[this.slopes,r.slopes]])this.quad.material=s,e.setRenderTarget(a),e.compile(this.scene,this.camera)}finally{this.quad.material=i,e.setRenderTarget(t)}}bake(e,t){for(const i of this.bakeLayers(e,t));}*bakeLayers(e,t){t||this.resetClose();const i=t&&this.layer(t);for(const[r,{base:s}]of this.layers.entries())i!==void 0&&i!==r||(this.paint(e,r,s,!1),this.paint(e,r,s,!0),this.resident.add(r),yield)}resetClose(){if(this.closeLayer>=0){const e=this.layers[this.closeLayer];e.uTerrain.value=e.base.terrain.texture,e.uTerrainSlope.value=e.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(e){return this.close??=Rp(Math.min(Ap,e.capabilities.maxTextureSize))}*prepareRefinement(e){const t=this.closeMaps(e);for(const i of[t.terrain,t.slopes])e.initRenderTarget(i),yield}refine(e,t,i){const r=this.layer({kind:t,seed:i});this.closeLayer!==r&&(this.resetClose(),this.closeLayer=r);const s=this.closeMaps(e),a=this.layers[r];if(a.uTerrain.value===s.terrain.texture)return;const o=Math.min(64,s.terrain.height-this.row);this.paint(e,r,s,this.paintingSlopes,this.row,o),this.row+=o,!(this.row<s.terrain.height)&&(this.row=0,this.paintingSlopes&&(a.uTerrain.value=s.terrain.texture,a.uTerrainSlope.value=s.slopes.texture),this.paintingSlopes=!0)}layer(e){return zr.indexOf(e.kind)*2+(e.seed>>>4&1)}uniforms(e,t,i=!1){const r=zr.indexOf(e),s=this.layer({kind:e,seed:t});this.inspectionRenderer&&!this.resident.has(s)&&this.bake(this.inspectionRenderer,{kind:e,seed:t});const{uTerrain:a,uTerrainSlope:o}=this.layers[s];return{uKind:{value:r},uTerrain:a,uTerrainSlope:o,uMapFrame:{value:new P((t>>>8)/16777216,t&1?1:-1,((t>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:DA[r]*(i?1.38:.87+.26*((t>>>3)%127)/126)}}}dispose(){for(const{base:e}of this.layers)e.terrain.dispose(),e.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function IA(){const e=new Uint8Array(524288),t=qt(36682),i=[4,8,16,32],r=[.52,.27,.14,.07],s=l=>l*l*(3-2*l),a=i.map(l=>Float32Array.from({length:l**3},t));function o(l,u,d,h){const f=i[h],g=a[h],b=Math.floor(l),p=Math.floor(u),m=Math.floor(d),_=s(l-b),T=s(u-p),x=s(d-m);let S=0;for(let M=0;M<2;M++)for(let E=0;E<2;E++)for(let v=0;v<2;v++)S+=g[(b+v&f-1)+f*((p+E&f-1)+f*(m+M&f-1))]*(v?_:1-_)*(E?T:1-T)*(M?x:1-x);return S}for(let l=0;l<64;l++)for(let u=0;u<64;u++)for(let d=0;d<64;d++){let h=0,f=0;for(let b=0;b<4;b++){const p=i[b]/64,m=r[b],_=o(d*p,u*p,l*p,b);h+=m*_,f+=m*(1-Math.abs(2*_-1))}const g=2*(d+64*(u+64*l));e[g]=Math.round(255*h),e[g+1]=Math.round(255*f)}const c=new Vl(e,64,64,64);return c.format=1030,c.wrapS=c.wrapT=c.wrapR=1e3,c.magFilter=1006,c.minFilter=1008,c.generateMipmaps=!0,c.needsUpdate=!0,c}const NA=(1-3*.24)/2;function UA(n,e,t){const r=1.5*(2*Math.PI/3*(e+.4))/t;return Math.max(n,Math.min(1,n/4)*r/NA)}function gl(n){return Array.isArray(n)?`[${n.map(gl).join(",")}]`:n&&typeof n=="object"?`{${Object.entries(n).filter(([,e])=>e!==void 0).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${JSON.stringify(e)}:${gl(t)}`).join(",")}}`:JSON.stringify(n)}function OA(n){let e=2166136261;for(const t of gl(n))e=Math.imul(e^t.charCodeAt(0),16777619);return`fnv1a-${(e>>>0).toString(16).padStart(8,"0")}`}const ve=je().finite().gt(0).max(1e8),nr=je().finite().min(0).max(1e8),Pp=Ie({Metals:nr,Volatiles:nr,Fissiles:nr.optional(),Crystals:nr.optional()}).strict(),bt=Ie({cost:Pp,seconds:ve}).strict(),to=Ie({integrity:ve,range:ve,damage:nr,interval:ve}).strict(),bl=to.extend({speed:ve,baseDamageVsFighters:nr.optional()}),no=$n().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),kA=Ie({behavior:on(Ms),resource:on(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:qe("laser").nullable(),local:bt,ftl:bt,capitalType:no}).strict(),zA=Ie({behavior:on(["Fighter","Capital","Cargo","Constructor"]),capabilities:Zi($n()).min(1),weapon:on(["laser","plasma"]).nullable(),combat:bl.optional(),recipe:bt.optional(),integrity:ve.optional()}).strict(),BA=Ie({version:$n().min(1),fixedStep:qe(.05),astronomyDaysPerSecond:ve,resources:on(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:Ie({fighterCap:je().int().min(0).max(256),capitalCap:je().int().min(1).max(32),capitalAtFighterCap:In().optional(),capitalCommissioning:Ie({volatiles:ve,windowSeconds:ve}).strict().optional(),automaticGateDefense:In().optional(),singleSiteOrbits:qe(!0).optional(),orbitalBuilderTravel:qe(!0).optional(),shareInterstellarOutput:In().optional(),industry:Ie({recipeUpgrades:ui([qe(!0),qe("substitutions")]).optional(),foundryKineticShields:qe(!0).optional(),energyShieldRefit:qe(!0).optional(),gateScramblers:qe(!0).optional(),equipment:ap.optional(),cycleSeconds:ve,stockLimit:ve.int(),moduleReserve:ve.int().max(32).optional(),shieldCapacity:ve,fissileBreachCharges:ve.int().optional(),shieldRechargeSeconds:ve.optional(),shieldRepairSeconds:ve.optional(),energyBeamAbsorption:ve.max(1).optional(),kineticShieldRadius:ve.optional(),breachSeconds:ve}).strict().refine(n=>n.shieldRechargeSeconds===void 0!=(n.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:Ie({rangeFraction:ve.lt(1),passageSeconds:ve.optional(),multiFrontRadiusLy:Ie({three:ve,four:ve}).strict().optional(),crystalsPerSecond:ve,capacity:ve}).strict().optional(),artillery:Ie({rangeLy:ve,multiFrontRangeLy:ve,interval:ve,supportCycleSeconds:ve.optional(),capitalMissileInterval:ve.optional(),capitalSalvo:Ie({rounds:je().int().min(2),spacing:ve,damageScale:ve,flightScale:ve}).strict().optional(),damage:ve,shipDamage:ve.optional(),fireControl:In().optional(),travelFactor:ve,localFlightSeconds:ve.optional(),fighterScreenRange:ve.optional(),defenseHits:ui([qe(1),qe(2)]).optional(),capitalSiegeFlight:Ie({baseSeconds:ve,speed:ve}).strict().optional(),structureDefense:Ie({lockSeconds:ve,burstSeconds:ve}).strict().optional(),reloadProducers:Ie({Fissiles:ve,Volatiles:je().nonnegative()}).strict().optional()}).strict().refine(n=>!n.capitalSalvo||n.capitalSalvo.spacing<=(n.capitalMissileInterval??n.supportCycleSeconds??n.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:ve.optional(),yardDamageControl:Ie({quietSeconds:ve,halfLifeSeconds:ve}).strict().optional(),defendAgainstCapitalShips:In().optional(),reserveLocalOutput:In().optional(),continuousCapitalSupply:In().optional(),parallelFreight:In().optional(),streamLocalFleetSupply:In().optional(),materialDrivenFighters:In().optional(),requireFactoryMinerals:In().optional(),productionCosts:aA.optional(),fighter:bt,capital:bt,construction:Ie({Mine:bt,Refinery:bt,Shipyard:bt,Extractor:bt.optional(),Artillery:bt.optional(),Harvester:bt.optional(),ShieldGenerator:bt.optional(),Gate:bt.optional(),Armory:bt.optional(),Foundry:bt.optional(),Assembler:bt.optional()}).strict(),ftlConstruction:Ie({Mine:bt,Refinery:bt,Shipyard:bt,Extractor:bt.optional(),Artillery:bt.optional(),Harvester:bt.optional(),ShieldGenerator:bt.optional(),Gate:bt.optional(),Armory:bt.optional(),Foundry:bt.optional(),Assembler:bt.optional()}).strict(),ftl:Ie({minimumSeconds:ve,secondsPerLightYear:ve,launchSeconds:ve,departureSeconds:ve,arrivalSeconds:ve,approachSeconds:ve}).strict(),ftlCargoCapacity:ve,cargoCapacity:ve,extractionPerSecond:Pp,unloadingSeconds:nr,installationSeconds:ve,flow:Ie({freightersPerProducer:je().int().min(1).max(32),localDispatchSeconds:ve,freightDispatchSeconds:ve,freightCorridorSeconds:ve,assaultDispatchSeconds:ve,supplyBufferShips:je().int().min(1).max(32)}).strict().optional()}).strict(),combat:Ie({fighter:bl,capital:bl,shipyard:to,producer:to.optional(),turret:to.optional()}).strict(),traffic:Ie({cruiseSpeed:ve,liftSeconds:ve,dockingSeconds:ve,idleRate:ve,fighterRate:ve,maneuverPace:ve.optional()}).strict(),civilianIntegrity:Ie({Cargo:ve,Constructor:ve,shuttle:ve.optional()}).strict(),additionalUnits:$h(no,zA),additionalStructures:$h(no,kA),capitalType:no,behavior:Ie({production:qe("committed-civil-defense-capital-fighter"),supply:on(["local-first-single-remote-source","local-first-shared-streams"]),offensive:on(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:qe("continuous").optional(),builderGateRouting:qe("shortcuts").optional(),trackCapitalArrivals:qe(!0).optional(),capitalTargeting:qe("fighters-first").optional(),finishDamagedFighters:qe(!0).optional(),breakFighterScreens:qe(!0).optional(),siegeFighterThreshold:je().int().nonnegative().optional(),targeting:on(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:qe("one-sequential-queue-per-faction"),terminal:qe("none")}).strict()}).strict(),GA={version:"ht-m9.4",fixedStep:.05,astronomyDaysPerSecond:al,resources:"Metals+Volatiles",economy:WE,combat:qE,traffic:{...$E,maneuverPace:np},civilianIntegrity:{Cargo:ol.Cargo.integrity,Constructor:ol.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function io(n){if(n&&typeof n=="object"){for(const e of Object.values(n))io(e);Object.freeze(n)}return n}function VA(n=GA){const e=n&&typeof n=="object"?{...n}:n;e&&typeof e=="object"&&delete e.fingerprint;const t=BA.safeParse(e);if(!t.success)throw new Error(`Invalid ruleset: ${t.error.issues.map(a=>`${a.path.join(".")}: ${a.message}`).join("; ")}`);const i=t.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(a=>!a.Artillery||!a.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(a=>!a.Harvester||!a.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const r=HA(i),s=WA(i);for(const a of Object.keys(i.additionalUnits))if(a in ol)throw new Error(`additionalUnits.${a}: duplicate ID`);for(const a of Object.keys(i.additionalStructures))if(a in ip)throw new Error(`additionalStructures.${a}: duplicate ID`);for(const[a,o]of Object.entries(r)){if((o.behavior==="Capital"?["local","ftl",o.weapon??"laser","siege"]:o.behavior==="Fighter"?["local",o.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!o.capabilities.includes(l)))throw new Error(`units.${a}: missing required capabilities`);if((o.behavior==="Capital"||o.behavior==="Fighter")&&(!o.combat||!o.recipe||!o.weapon))throw new Error(`units.${a}: combat settings and recipe required`);if(o.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${a}: no supported behavior for these capabilities`)}if(r[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[a,o]of Object.entries(s)){if(o.behavior==="Shipyard"&&o.weapon!=="laser"||o.behavior!=="Shipyard"&&o.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${a}.weapon: weapon incompatible with behavior`);if(r[o.capitalType]?.behavior!=="Capital")throw new Error(`structures.${a}.capitalType: reference does not exist`);if(o.resource!==(o.behavior==="Mine"?"Metals":o.behavior==="Refinery"?"Volatiles":o.behavior==="Extractor"?"Fissiles":o.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${a}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const a of Object.values(r))a.behavior==="Capital"&&a.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,a.combat.range));return io({...i,fingerprint:OA(i)})}const Dp=new WeakMap,Fp=new WeakMap;function HA(n){const e=Dp.get(n);if(e)return e;const t={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:n.combat.fighter,recipe:n.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",n.economy.industry?"laser":"plasma","siege"],weapon:n.economy.industry?"laser":"plasma",combat:n.combat.capital,recipe:n.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:n.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:n.civilianIntegrity.Constructor},...n.additionalUnits};return Object.isFrozen(n)&&(io(t),Dp.set(n,t)),t}function WA(n){const e=Fp.get(n);if(e)return e;const t={...Object.fromEntries(Object.entries(ip).filter(([i])=>n.economy.construction[i]&&n.economy.ftlConstruction[i]).map(([i,r])=>[i,{...r,weapon:i==="Shipyard"||n.combat.producer?"laser":null,behavior:i,local:n.economy.construction[i],ftl:n.economy.ftlConstruction[i],capitalType:n.capitalType}])),...n.additionalStructures};return Object.isFrozen(n)&&(io(t),Fp.set(n,t)),t}const Lp=VA();class Ip{constructor(e,t=al,i=Lp){this.system=e,this.daysPerSecond=t,this.rulebook=i,this.radii=Xc(e),this.planetsById=new Map(e.planets.map(r=>[r.id,r]));for(const r of e.planets)this.centers.set(r.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:Es(e)+.8},...e.planets.map(r=>({id:r.id,radius:this.envelope(r.id)+.5}))],this.cruiseHeight=Math.max(Es(e)+6,...e.planets.map(r=>this.envelope(r.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(e){return 1}planet(e){return this.planetsById.get(e)}envelope(e){const t=this.planet(e);return Xn(t)*Math.max(1.15,t.appearance.rings?.outerRadius??1)}ringRadius(e){return this.envelope(e)+1.35}installationSeconds(e,t){const{economy:i,traffic:r}=this.rulebook;return i.orbitalBuilderTravel&&rp(t)===3?UA(i.installationSeconds,this.ringRadius(e),r.cruiseSpeed):i.installationSeconds}center(e,t){const i=this.centers.get(e);let r=i.time.indexOf(t);if(r<0){const s=Xf(this.planet(e),t*this.daysPerSecond),a=this.radii.get(e);r=i.next,i.next=(r+1)%i.time.length,i.time[r]=t,i.x[r]=Math.cos(s)*a,i.z[r]=Math.sin(s)*a}return[i.x[r],0,i.z[r]]}berth(e,t=0){return{planetId:e,angle:t*Math.PI/4,radius:this.ringRadius(e)+1.55,height:.9}}point(e,t){const i=this.center(e.planetId,t);return[i[0]+Math.cos(e.angle)*e.radius,e.height,i[2]+Math.sin(e.angle)*e.radius]}orient(e){const t=EE(e[0],e[2],this.system.plane),{tilt:i,node:r}=this.system.plane;return[t[0]+e[1]*Math.sin(i)*Math.sin(r),t[1]+e[1]*Math.cos(i),t[2]+e[1]*Math.sin(i)*Math.cos(r)]}}const vl=40,_l=2.73,qA=new P(0,0,-1),xl=new P(0,1,0),$A=new P(0,0,1);function XA(n,e){const{semilatus:t,eccentricity:i,node:r,inclination:s,anomaly:a}=n.orbit,o=new P(Math.cos(r),0,-Math.sin(r)),c=new P(-Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s)),l=new P().crossVectors(o,c),u=o.clone().multiplyScalar(Math.cos(a)).addScaledVector(c,Math.sin(a)),d=new P().crossVectors(l,u),h=vl*t/(1+i*Math.cos(a)),f=u.clone().multiplyScalar(h),g=Math.asin(vl/h),b=g+n.solarClearance,p=u.clone().multiplyScalar(-Math.cos(b)).addScaledVector(l,Math.sin(b)*Math.cos(n.solarBearing)).addScaledVector(d,Math.sin(b)*Math.sin(n.solarBearing)),m=rt.clamp((1.3-e)/.7,0,1),_=Math.tan(g)/(n.radius*(1-.22*m))*Math.max(1,.52/e),T=n.planetX*(1-.63*m),x=n.planetY-.05*m,S=new P(T*e*_,x*_,-1).normalize(),M=new pt().setFromRotationMatrix(new Ge().makeBasis(d,l,u)).multiply(new pt().setFromAxisAngle($A,n.northAngle)).multiply(new pt().setFromUnitVectors(S,qA)),E=M.clone().invert();if(n.angle===2){const L=rt.smoothstep(e,.95,1.55),O=new P((.536+.07*Math.sin(r))*e*_,(.204+.06*Math.sin(a+r))*_,-1).normalize(),B=p.clone().applyQuaternion(E),V=new pt().setFromUnitVectors(B,O);E.premultiply(new pt().identity().slerp(V,L)),M.copy(E).invert()}const v=f.clone().negate().applyQuaternion(E),w=p.clone().applyQuaternion(E),R=new we(-w.x/(w.z*_*e),-w.y/(w.z*_)),F=E.clone().multiply(new pt().setFromAxisAngle(xl,n.rotationPhase)),C=_l/(n.size*(1-.52*m)*_),I=new P(n.heroX*(1-.26*m)*e*_,(n.heroY+.4*m)*_,-1).multiplyScalar(C),U=1.36*_l+C*Math.tan(n.solarRadius)+.36;if(I.clone().cross(w).lengthSq()<U*U){const L=I.x*w.x+I.z*w.z,O=1-w.y*w.y,B=I.x*I.x+I.z*I.z-L*L-U*U;I.y=(L*w.y+Math.sqrt(Math.max(0,(L*w.y)**2-O*B)))/O}return{observer:f,sunDirection:p,limbAngle:g,sensorToWorld:M,planet:v,light:w,sunNdc:R,bodyAttitude:F,gate:I,gateDepth:C,gateRadius:_l,planetaryRadius:vl,lens:_}}function jA(n,e){const t=n.clone().normalize().negate(),i=new P(1,0,0).addScaledVector(t,-t.x).normalize(),r=t.clone().cross(i),s=i.multiplyScalar(Math.cos(e.ringRoll)).addScaledVector(r,Math.sin(e.ringRoll)),a=e.angle===0?1:-1,o=t.clone().cross(s).multiplyScalar(a*Math.sqrt(1-e.ringOpening**2)).addScaledVector(t,e.ringOpening);return new pt().setFromUnitVectors(xl,o).multiply(new pt().setFromAxisAngle(xl,e.rotationPhase))}function KA(n,e){const t=TE("title-"+e.seed,{systemCount:4,planetsMin:5,planetsMax:7}),i=zr[((e.seed>>>4)+e.angle)%zr.length],r=t.systems.flatMap(C=>C.planets.map((I,U)=>({system:C,data:I,index:U}))),s=r.filter(C=>!!C.data.appearance.rings===e.preferRings),a=s.filter(C=>C.data.kind===i),o=a.length?a:s.length?s:r,{system:c,data:l,index:u}=o[e.seed%o.length],d=new TA(new Ip(c)),h=IA(),f=new LA(h,void 0,Math.min(Ap,n.capabilities.maxTextureSize)),g=new RA(h);f.bake(n,{kind:l.kind,seed:l.appearance.seed});const b=new Bn(2,2),p=new os(1,48,32),m={value:0},_=new pE(c.star,p,b,h,d.light.uStarlight.value,g.medium,void 0,m),T=mE(p,h,_.color,e.seed);_.group.add(T),g.setStars([{data:c,frame:d,position:d.origin,star:{color:d.light.uStarlight.value,luminosity:_.luminosity}}]);const x=new tn,S=new os(1,128,72),M=FA(),E={value:0};x.add(_.group);const v=zE(l,d,x,u,{sphere:S,moonSphere:S,medium:g.medium,surfaces:f,noise:h,clouds:E,activity:m,detailSwitches:{value:new nt(1,1,1,1)},fineSurfaceLight:{value:!0}}),w={uStar:{value:new P},uStarRadius:{value:0}};for(const C of[v.surface,v.clouds,v.atmosphere,v.rings])C&&Object.assign(C.material.uniforms,w);v.surface.material.defines={...v.surface.material.defines,ORBITAL_EXPOSURE:1},v.orbit.visible=!1;for(const C of v.moons)C.mesh.visible=!1;v.surface.material.uniforms.uSurfaceDetail.value=1,v.surface.material.transparent=!1,v.clouds&&(v.clouds.visible=!0,v.clouds.material.uniforms.uOpacity.value=1);const R=v.atmosphere&&gE(S,v.atmosphere.scale.x,l.appearance.atmosphere);R&&v.atmosphere.add(R);const F=new P(0,1,0);return{group:x,world:t,noise:h,home:c,planet:v,star:_.group,starlight:d.light.uStarlight.value,layout(C,I,U,L,O){const B=O*U.projectionMatrix.elements[5]*C.planetaryRadius/C.planet.length();GE(v,M,B,O),d.origin.copy(I),_.group.position.copy(I);const V=I.length()*Math.tan(e.solarRadius);_.photograph(V,10),d.light.uStarRadius.value=V;const $=1e5*C.planetaryRadius;w.uStar.value.copy(C.light).multiplyScalar($),w.uStarRadius.value=$*Math.sin(e.solarRadius),d.light.uShadowCount.value=c.planets.length,d.light.uPlanets.value[u].set(C.planet.x,C.planet.y,C.planet.z,C.planetaryRadius);const X=v.rings?jA(C.planet,e):C.bodyAttitude;return v.rings&&(v.rings.material.uniforms.uCasterMask.value=1<<u),v.surface.material.uniforms.uRingNormal.value.copy(F).applyQuaternion(X),v.root.position.copy(C.planet),v.root.scale.setScalar(C.planetaryRadius),v.tilt.quaternion.copy(X),U.updateMatrixWorld(),g.background(n,U,!0,!0,!0,!1,{width:L,height:O})},dispose(){VE(v),R?.material.dispose(),T.material.dispose(),_.dispose(),b.dispose(),p.dispose(),S.dispose(),M.dispose(),g.dispose(),f.dispose(),h.dispose()}}}const yl=14,Fs=120,Np="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",Sl=`
uniform sampler2D dustColumn;
float beltBin(vec2 uv,float i){
  if(i<0.)return 1.;
  vec2 p=vec2(clamp(uv.x,0.,1.),(floor(i/4.)+clamp(uv.y,.5/${Fs}.,1.-.5/${Fs}.))/4.);
  return texture2D(dustColumn,p)[int(mod(i,4.))];
}
float beltTransmission(vec2 uv,float depth){
  float bin=clamp(depth/${yl}.-1.,-1.,15.);
  float i=floor(bin);return mix(beltBin(uv,i),beltBin(uv,min(15.,i+1.)),fract(bin));
}`,Up=`
vec3 dustLight(vec3 ray,vec3 sun){
  float scattering=.23+.77*pow(max(0.,dot(ray,sun)),23.);
  return vec3(.104,.083,.066)*scattering;
}`;function ZA(n,e,t,i,r,s){const a=new Kt(Math.max(96,Math.min(320,Math.round(Fs*i))),4*Fs,{depthBuffer:!1}),o=new Bn(2,2),c=new st({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:r},center:{value:e.center},pole:{value:e.pole},radius:{value:e.radius},tube:{value:new we(e.width,e.thickness)},lens:{value:new we(t*i,t)},minimumDepth:{value:s},panelSize:{value:new we(a.width,Fs)}},vertexShader:Np,fragmentShader:`precision highp sampler3D;
    uniform sampler3D grain;uniform vec3 center,pole;uniform vec2 tube,lens,panelSize;uniform float radius,minimumDepth;
    varying vec2 uv0;
    void main(){
      float panel=floor(gl_FragCoord.y/panelSize.y);
      vec2 uv=vec2(gl_FragCoord.x,mod(gl_FragCoord.y,panelSize.y))/panelSize;
      vec3 ray=vec3((uv*2.-1.)*lens,-1.);
      vec4 channels=vec4(1.);float column=0.;
      for(int i=0;i<96;i++){
        float z=(float(i)+.5)*(${yl}./6.);
        vec3 point=z*ray-center;
        float h=dot(point,pole),dr=length(point-h*pole)-radius;
        if(abs(dr)<3.9*tube.x&&abs(h)<5.*tube.y&&z>minimumDepth){
          vec2 cloud=textureLod(grain,point*.022,0.).rg;
          vec2 filaments=textureLod(grain,point*.076,0.).rg;
          vec2 coord=vec2(dr/(1.15*tube.x),(h+(cloud.r-.5)*tube.y*2.5)/(1.22*tube.y));
          float filon=.44+1.25*smoothstep(.31,.76,.6*cloud.r+.4*filaments.r);
          float density=exp(-.5*dot(coord,coord))*filon*smoothstep(.24,.76,.67*cloud.r+.33*filaments.g);
          column+=density*length(ray)*(${yl}./6.)*.060*smoothstep(minimumDepth,minimumDepth+5.,z);
        }
        if(i%6==5){int j=i/6; if(j/4==int(panel))channels[j%4]=exp(-column);
          if(j==int(panel)*4+3)break;}
      }
      gl_FragColor=channels;
    }`}),l=new gi;l.add(new Ye(o,c));const u=n.getRenderTarget();try{return n.setRenderTarget(a),n.render(l,new $i),a}catch(d){throw a.dispose(),d}finally{n.setRenderTarget(u),o.dispose(),c.dispose()}}function JA(n,e,t,i,r,s,a,o){return new st({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:n.texture},rockZ:{value:n.depthTexture},worldZ:{value:e.depthTexture},dustColumn:{value:t},clip:{value:new we(i,r)},sun:{value:s},lens:{value:new we(o*a,a)}},vertexShader:Np,fragmentShader:Sl+Up+`
    varying vec2 uv0;uniform sampler2D rockImage,rockZ,worldZ;uniform vec2 clip,lens;uniform vec3 sun;
    void main(){
      float world=texture2D(worldZ,uv0).r,rock=texture2D(rockZ,uv0).r;
      vec4 stone=texture2D(rockImage,uv0);float cover=rock<world?stone.a:0.;
      if(cover<=0.)discard;
      float z=rock;
      float depth=clip.x*clip.y/(clip.y-z*(clip.y-clip.x)),t=beltTransmission(uv0,depth);
      vec3 ray=normalize(vec3((uv0*2.-1.)*lens,-1.));
      vec3 rgb=stone.rgb/max(cover,.001)*t+dustLight(ray,sun)*(1.-t);
      gl_FragColor=vec4(rgb,cover);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}function YA(n,e,t,i){return new st({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new we},sun:{value:new P},plate:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:new we},solarDisk:{value:new nt},solarFront:{value:0},nearClip:{value:e},farClip:{value:t},focus:{value:i}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${Sl}
${Up}
uniform vec2 shotLens;uniform vec3 sun;
uniform sampler2D plate,depth;
uniform vec2 pixel;
uniform vec4 solarDisk;
uniform float solarFront, nearClip, farClip, focus;
varying vec2 vUv;

// Integrate light from the extended, possibly eclipsed source through a circular
// optical point-spread function. Each tap keeps the measured RGB of that ray.
vec3 scatteredSun(vec2 sensor) {
  vec2 p=(sensor-solarDisk.xy)/solarDisk.zw;
  float r2=dot(p,p);
  if(r2>=196.) return vec3(0.);
  vec3 sum=vec3(0.);
  for(int i=0;i<64;i++){
    float n=float(i)+.5, a=n*2.39996323;
    vec2 source=sqrt(n/64.)*vec2(cos(a),sin(a));
    vec2 uv=solarDisk.xy+source*solarDisk.zw;
    float visible=step(solarFront,texture2D(depth,uv).r);
    vec3 radiance=texture2D(plate,uv).rgb*visible;
    vec2 q=p-source;
    float d=dot(q,q);
    // Area-normalized Moffat profiles, integrated over the area of the unit disk.
    float nearWing=.22*.9/.81*pow(1.+d/.81,-1.9);
    float farWing=.29*.65/9.*pow(1.+d/9.,-1.65);
    sum+=radiance*(nearWing+farWing);
  }
  return sum*((1.-smoothstep(144.,196.,r2))/64.);
}
void main(){
  float d=texture2D(depth,vUv).x;
  float z=nearClip*farClip/(farClip-d*(farClip-nearClip));
  float coc=clamp(abs(1.-focus/z)-.18,0.,1.)*min(.00076,.58*pixel.y);
  vec2 stepUV=coc*vec2(pixel.x/pixel.y,1.);
  vec3 c=texture2D(plate,vUv).rgb*.34;
  for(int i=0;i<6;i++){
    float a=1.04719755*float(i);
    c+=.11*texture2D(plate,vUv+stepUV*vec2(cos(a),sin(a))).rgb;
  }
  // Redistribute the scattered part of the measured source, retaining its hot core.
  vec2 disk=(vUv-solarDisk.xy)/solarDisk.zw;
  float core=1.-smoothstep(.94,1.,dot(disk,disk));
  c*=1.-.51*core*step(solarFront,d);
  c+=scatteredSun(vUv);
  vec2 q=vUv*2.-1.;
  float t=beltTransmission(vUv,z);
  c=c*t+dustLight(normalize(vec3(q*shotLens,-1.)),sun)*(1.-t);
  c+=vec3(.002,.003,.005);
  c*=1.-.14*smoothstep(.35,1.75,dot(q,q));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`})}function QA(n,e,t,i){const r=Math.tan(rt.degToRad(e.fov)/2),s=t.clone().project(e),a=t.length()*Math.tan(i),o=a/(-2*t.z*r);n.uniforms.solarDisk.value.set(.5*s.x+.5,.5*s.y+.5,o/e.aspect,o);const c=t.clone().setLength(t.length()-a*1.15).project(e);n.uniforms.solarFront.value=c.z*.5+.5}const e2=32e3,ro=37,t2=1.024;function n2(n){const e=2*Math.PI*n/e2;return{x:.43*Math.sin(e),y:.16*(Math.sin(e+.45)-Math.sin(.45))}}class i2{constructor(e,t=al,i=Lp){this.world=e,this.rulebook=i,this.systems=new Map(e.systems.map(r=>[r.id,new Ip(r,t,i)]))}world;rulebook;gateState;systems;local(e){const t=this.systems.get(e);if(!t)throw new Error("Destination system unavailable.");return t}center(e){return this.local(e).system.position.map(t=>t*Ba)}global(e,t){const i=this.local(e).orient(t),r=this.center(e);return i.map((s,a)=>s+r[a])}unorient(e,t){const i=this.local(e);return[[1,0,0],[0,1,0],[0,0,1]].map(r=>i.orient(r).reduce((s,a,o)=>s+a*t[o],0))}boundary(e){const t=this.local(e),i=Xc(t.system);return Math.max(...t.system.planets.map(r=>i.get(r.id)+t.envelope(r.id)))+18}}const Op=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),r2=(n,e)=>{const t=Op(n,e)||1;return[(e[0]-n[0])/t,(e[1]-n[1])/t,(e[2]-n[2])/t]},so=(n,e,t)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t];function s2(n,e){const t=n.slice(1).map((o,c)=>Op(n[c],o)),i=t.map((o,c)=>r2(n[c],n[c+1])),r=n.map((o,c)=>c===0||c===n.length-1?0:Math.max(0,Math.min(t[c-1]*.25,t[c]*.25,e(c)*.8))),s=t.reduce((o,c)=>o+c,0);function a(o){let c=tr(o)*s;for(let l=0;l<t.length;l++){const u=t[l]-c,d=r[l+1];if(d>0&&Math.abs(u)<=d){const h=(d-u)/(2*d),f=n[l+1];return so(so(f,i[l],-d*(1-h)**2),i[l+1],d*h*h)}if(c<=t[l])return so(n[l],i[l],c);c-=t[l]}return n[n.length-1]}return{total:s,headings:i,sample:a}}const fi=.17;function a2(n){return n.ftlEnd-fi*(n.ftlEnd-n.ftlStart)}function o2(n,e,t){const i=(1-fi*(e+t)/2)/(1-fi),r=(s,a)=>{const o=s/fi;return a*s+(i-a)*fi*o**3*(1-.5*o)};return n<=fi?r(n,e):n>=1-fi?1-r(1-n,t):r(fi,e)+i*(n-fi)}function c2(n,e,t,i,r){const s=s2(i,r),a=n.ftlEnd-n.ftlStart,o=s.total/a,c=(h,f,g,b,p)=>{const m=hl(h.plane,f,h.gate,g,b),_=Math.abs(b-g),T=Math.min(m.span*.65,o*_*.175),x=h.unorient(p),S=2*T/_,M=h===t&&n.attackVelocity?Sp(h.plane,h.gate,f,b,g,[-x[0]*S,-x[1]*S,-x[2]*S],n.attackVelocity):void 0;return{speed:S,sample(E){const v=I=>h.global(fl(h.plane,I,E,n.avoidLasers?.[h===e?n.fromSystemId:n.toSystemId],h===e?n:void 0));if(M)return v(M(E));const w=tr((E-g)/(b-g)),R=w*w,F=so(h.gate,x,(R-1)*T);if(R>=.92)return v(m.clear(F,E));const C=m.sample(E,R);return h===e&&dl(C,n.departureVelocity,E-g,_,h.plane.scaleAt(f.planetId)),R<=.42?v(m.clear(C,E)):v(m.clear(hA(C,F,Zn((R-.42)/.5)),E))}}},l=c(e,n.from,n.start,n.ftlStart,s.headings[0]),u=s.headings.at(-1),d=c(t,n.to,n.end,n.ftlEnd,[-u[0],-u[1],-u[2]]);return h=>h<n.ftlStart?l.sample(Math.max(n.start,h)):h>=n.ftlEnd?d.sample(h):s.sample(o2((h-n.ftlStart)/a,l.speed/o,d.speed/o))}const kp=2.65,zp=n=>rt.smoothstep(n,.06,.9),ao=24,Ml=new Float32Array((ao+1)*6);for(let n=0;n<=ao;n++){const e=1-n/ao,t=[kp*e,zp(e),(.082+.13*Math.sin(Math.PI*e**.75))*(1-.74*e)];Ml.set(t,n*6),Ml.set(t,n*6+3)}function l2(n){const e=new st({uniforms:{tint:{value:n},power:{value:0},phase:{value:0},wakeDirection:{value:new P}},transparent:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1,vertexShader:`
      varying vec2 jetUV;
      attribute vec3 jetProfile;
      uniform vec3 wakeDirection;
      #include <logdepthbuf_pars_vertex>
      void main() {
        jetUV = uv;
        vec3 head = modelViewMatrix[3].xyz;
        vec3 aft = -modelViewMatrix[2].xyz;
        vec3 wake = mat3(viewMatrix) * wakeDirection * length(aft);
        vec3 axis = mix(aft, wake, jetProfile.y);
        vec3 eyeRay = normalize(head);
        vec3 baseSide = cross(eyeRay, normalize(aft));
        if (length(baseSide) < .02) {
          baseSide = normalize(modelViewMatrix[0].xyz);
          baseSide -= eyeRay * dot(eyeRay, baseSide);
        }
        baseSide = normalize(baseSide);
        vec3 side = cross(eyeRay, normalize(axis));
        if (dot(side, baseSide) < 0.) side = -side;
        side = normalize(mix(baseSide, side, smoothstep(.01, .08, length(side))));
        vec3 offset = side * (uv.x * 2. - 1.) * jetProfile.z * length(aft);
        gl_Position = projectionMatrix * vec4(head + axis * jetProfile.x + offset, 1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      uniform vec3 tint;
      uniform float power, phase;
      varying vec2 jetUV;
      #include <logdepthbuf_pars_fragment>
      void main() {
        #include <logdepthbuf_fragment>
        float x = jetUV.x * 2. - 1.;
        float t = jetUV.y;
        float pulse = .5 + .5 * cos(31. * t - phase);
        float core = exp(-x * x * (22. + 14. * pulse)) * exp(-3.5 * t);
        float sheath = max(0., exp(-4.5 * x * x) - .012) * pow(1. - t, 1.1);
        vec3 color = mix(tint, vec3(.90, .96, 1.), core);
        gl_FragColor = vec4(color, power * min(1., core + sheath * (.62 + .27 * pulse)));
        #include <colorspace_fragment>
      }`}),t=new Bn(1,1,1,ao);t.setAttribute("jetProfile",new zt(Ml,3));const i=new Ye(t,e);return i.frustumCulled=!1,i.visible=!1,i}const Jn={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function u2(n,e){const t=rt.smoothstep(e,n.start,n.ftlStart),i=rt.smoothstep(e,n.ftlStart,Math.min(n.ftlStart+2,n.ftlEnd)),r=1-rt.smoothstep(e,n.ftlEnd,n.end);return t*(1-.4*i)*r}function d2(n,e,t,i=n.ftlEnd,r){const{ftlStart:s,ftlEnd:a,approachStart:o}=n,c=Math.min(o,a+Jn.arrivalFadeSeconds);if(e<=s||e>=c)return[];const l=1-rt.smoothstep(e,a,c),u=Math.min(e,i);if(u<=s)return[];const d=(a-s)/(Jn.samples-1);if(d<=0)return[];const h=b=>{const p=e-b,m=Math.max(0,1-p/Jn.trailSeconds)**1.5,_=.17*Math.exp(-p/(2*Jn.trailSeconds));return l*(m+(1-m)*_)},f=b=>({position:t(b),strength:h(b)*1}),g=[f(u)];for(let b=Math.min(Jn.samples-2,Math.ceil((u-s)/d)-1);b>=0;b--){const p=s+b*d;g.push(f(p))}return g}const oo=14,ir=Jn.samples+oo;class h2{root=new tn;texture;glow;core;plume;geometry=new Rt;material=new xi({vertexColors:!0,transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2,toneMapped:!1});trail;positions=new Float32Array(ir*6);colors=new Float32Array(ir*6);tint;color;backward=new P;jetTurn=new pt;jetCourse=new pt;hullAft=new P;sternOffset=new P;inverse=new pt;courseRight=new P;courseUp=new P;previousSide=new P;join=new P;side=new P;nozzle=new P;edge=new P;sampleColor=new be;centers=Array.from({length:ir},()=>new P);strengths=new Float64Array(ir);constructor(e){this.color=e,this.tint=new be(e),this.plume=l2(this.tint);const t=64,i=new Uint8Array(t*t*4);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const c=Math.hypot((o+.5)/t*2-1,(a+.5)/t*2-1),l=(a*t+o)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new Hi(i,t,t),this.texture.magFilter=this.texture.minFilter=1006,this.texture.needsUpdate=!0,this.material.map=this.texture;const r=new Float32Array(ir*4);for(let a=0;a<ir;a++)r.set([0,.5,1,.5],a*4);this.geometry.setAttribute("uv",new zt(r,2)),this.glow=new Io(new Fo({map:this.texture,color:e,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.core=new Io(new Fo({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.geometry.setAttribute("position",new zt(this.positions,3)),this.geometry.setAttribute("color",new zt(this.colors,3));const s=[];for(let a=0;a<ir-1;a++)s.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);this.geometry.setIndex(s),this.trail=new Ye(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(e){this.color!==e&&(this.color=e,this.tint.set(e),this.glow.material.color.copy(this.tint))}update(e,t,i,r,s,a=1,o=1/0,c,l=0,u=!0,d=t[0]?.position??e,h=1){const f=i.matrixWorldInverse.elements,g=2/(Math.max(1,r)*i.projectionMatrix.elements[5]),b=w=>Math.max(i.near,-(f[2]*w.x+f[6]*w.y+f[10]*w.z+f[14]))*g;this.glow.position.copy(e),this.core.position.copy(e);const p=b(e),m=c&&Number.isFinite(o)?rt.smoothstep(o,1,20):0,_=Number.isFinite(o)?p*o:0;if(s*=h,this.material.opacity=.85*h,this.plume.visible=m*s*a>.001,this.plume.visible&&c){this.plume.position.copy(e),this.plume.quaternion.copy(c),this.plume.scale.setScalar(_*a);const w=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),w.copy(this.hullAft),u&&t.length>1&&(this.backward.subVectors(t[1].position,t[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),w.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=m*Math.min(1,s*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(p*Math.min(a*Jn.glowPixels,2.5+o*1.15)),this.core.scale.setScalar(p*Math.min(a*Jn.corePixels,1.8+o*.45)),this.glow.material.opacity=s,this.core.material.opacity=s,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=s>.001,this.trail.visible=t.length>1&&h>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(e,d),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let T=0;const x=this.plume.visible?_*a*kp:0,S=u&&c?Math.max(_*3.2,x*1.2):0,M=(w,R,F)=>{const C=this.centers[T].copy(w);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),C.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):C.add(this.sternOffset),F<S){const I=x>0?zp(F/x):0;this.join.copy(e).addScaledVector(this.hullAft,F*(1-I)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,F*I),C.lerp(this.join,1-rt.smoothstep(F,x,S))}this.strengths[T++]=R};let E=0,v=1;this.backward.copy(this.hullAft);for(let w=0;w<t.length;w++){const R=t[w],F=t[w+1],C=F?R.position.distanceTo(F.position):0;if(C>1e-12&&this.backward.subVectors(F.position,R.position).divideScalar(C),M(R.position,R.strength,E),F&&C>0&&S>0)for(;v<=oo&&S*v/oo<=E+C;){const I=S*v++/oo,U=(I-E)/C;U>0&&U<1&&(this.nozzle.lerpVectors(R.position,F.position,U),M(this.nozzle,rt.lerp(R.strength,F.strength,U),I))}E+=C}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let w=0;w<T;w++){const R=this.centers[w],F=this.strengths[w];this.backward.subVectors(this.centers[Math.min(T-1,w+1)],this.centers[Math.max(0,w-1)]).normalize(),this.side.subVectors(this.trail.position,R).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const C=u&&_>0?R.distanceTo(e)/_:1/0,I=_*.032*m/(1+C/8);this.side.multiplyScalar((b(R)*Jn.trailPixels+I)*2.7*a*(.12+F*.88));const U=m*.82*Math.exp(-C/2);this.sampleColor.copy(this.tint).multiplyScalar(F*(1-U));for(let L=0;L<2;L++){const O=(w*2+L)*3;this.edge.subVectors(R,this.trail.position).addScaledVector(this.side,L?1:-1).toArray(this.positions,O),this.sampleColor.toArray(this.colors,O)}}this.geometry.setDrawRange(0,(T-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const wl=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i])),f2=(n,e,t)=>t.minimumSeconds+wl(n,e)*t.secondsPerLightYear;class p2{envelopes=[];detours=[];edges;constructor(e){for(const t of e.systems.keys()){const i=e.center(t),r=e.boundary(t);this.envelopes.push({center:i,radius:r})}}clear(e,t){const i=t[0]-e[0],r=t[1]-e[1],s=t[2]-e[2],a=Math.max(1e-9,i*i+r*r+s*s);for(const{center:o,radius:c}of this.envelopes){const l=tr(((o[0]-e[0])*i+(o[1]-e[1])*r+(o[2]-e[2])*s)/a),u=c-1e-6,d=e[0]+i*l-o[0];if(Math.abs(d)>=u)continue;const h=e[1]+r*l-o[1];if(Math.abs(h)>=u)continue;const f=e[2]+s*l-o[2];if(!(Math.abs(f)>=u)&&!(Math.hypot(d,h,f)>=u))return!1}return!0}route(e,t){if(this.clear(e,t))return[e,t];if(!this.edges){for(const{center:l,radius:u}of this.envelopes)for(let d=0;d<3;d++)for(const h of[-1,1]){const f=[...l];f[d]+=h*u*1.8,this.detours.push(f)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[e,t,...this.detours],r=this.detours.length,s=this.edges,a=new Float64Array(i.length).fill(1/0),o=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(a[0]=0;;){let l=-1;for(let d=0;d<i.length;d++)!c[d]&&(l<0||a[d]<a[l])&&(l=d);if(l<0||!Number.isFinite(a[l]))break;if(l===1){const d=[];for(let h=1;h>=0;h=o[h])d.unshift(i[h]);return d}c[l]=1;const u=i[l];for(let d=0;d<i.length;d++){if(c[d])continue;const h=i[d],f=a[l]+Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2]);if(f<a[d]){if(l>=2&&d>=2){const g=(l-2)*r+(d-2);if(s[g]===0&&(s[g]=this.clear(u,h)?1:-1),s[g]<0)continue}else if(!this.clear(u,h))continue;a[d]=f,o[d]=l}}}throw new Error("No open FTL corridor to the destination.")}}const Bp=new WeakMap;function m2(n,e,t){let i=Bp.get(n);i||(i={graph:new p2(n),corridors:new Map},Bp.set(n,i));const{graph:r,corridors:s}=i,a=JSON.stringify([e,t]),o=s.get(a);if(o)return o;const c=n.center(e),l=n.center(t),u=(g,b)=>{const p=n.unorient(g,b),m=Math.hypot(...p),_=n.boundary(g)+15;return p.map(T=>T/m*_)},d=u(e,l.map((g,b)=>g-c[b])),h=u(t,c.map((g,b)=>g-l[b])),f={exit:d,entry:h,distanceLightYears:wl(c,l)/Ba,route:r.route(n.global(e,d),n.global(t,h))};return s.set(a,f),f}function VP(n,e,t,i,r,s,a,o,c=n.rulebook.traffic.cruiseSpeed){const l=dA(n.gateState,e,t,a,{from:i,to:r});if(l?.length)return g2(n,l,i,r,s,o,!1,c)}function g2(n,e,t,i,r,s,a=!1,o=n.rulebook.traffic.cruiseSpeed){const c=e[0].pair.mouths[e[0].side].systemId,l=e[e.length-1],u=l.pair.mouths[1-l.side].systemId,d=[];let h=t,f=r;for(const{pair:p,side:m}of e){const _=p.mouths[m],T=Mp(n.local(_.systemId),h,_.berth,f,o,d.length?void 0:{departureVelocity:s});a&&Qa(h,_.berth)&&(T.end=f+n.rulebook.fixedStep),T.gateAperture=d.length?"both":"to",d.push({systemId:_.systemId,motion:T}),h=p.mouths[1-m].berth,f=T.end}const g=Mp(n.local(u),h,i,f,o);a&&Qa(h,i)&&(g.end=f+n.rulebook.fixedStep),g.gateAperture="from",d.push({systemId:u,motion:g});const b=d[0].motion;return{fromSystemId:c,toSystemId:u,from:t,to:i,gateLegs:d,start:r,launchEnd:r,ftlStart:b.end,ftlEnd:g.start,approachStart:g.start,end:g.end,exit:n.local(c).point(b.to,b.end),entry:n.local(u).point(h,g.start),route:[],distanceLightYears:0}}function b2(n,e,t,i,r,s,a,o,c){const u=m2(n,e,t),d=s+a.launchSeconds,h=d+a.departureSeconds,f=h+f2(n.local(e).system.position,n.local(t).system.position,a),g=f+a.arrivalSeconds;return{fromSystemId:e,toSystemId:t,from:i,to:r,exit:[...u.exit],entry:[...u.entry],route:u.route.map(b=>[...b]),start:s,launchEnd:d,ftlStart:h,ftlEnd:f,approachStart:g,end:g+a.approachSeconds,distanceLightYears:u.distanceLightYears,...o}}function v2(n,e){return n.gateLegs?.find(t=>e<t.motion.end)??n.gateLegs?.at(-1)}const _2=(n,e)=>Math.min(...[...n.systems.keys()].map(t=>wl(e,n.center(t))-n.boundary(t))),Gp=new WeakMap;function x2(n,e,t){const i=v2(e,t);if(i)return n.global(i.systemId,Ep(n.local(i.systemId),i.motion,t));let r=Gp.get(n);r||Gp.set(n,r=new WeakMap);let s=r.get(e);if(!s){const a=(o,c)=>({plane:n.local(o),gate:c,global:l=>n.global(o,l),unorient:l=>n.unorient(o,l)});s=c2(e,a(e.fromSystemId,e.exit),a(e.toSystemId,e.entry),e.route,o=>_2(n,e.route[o])),r.set(e,s)}return s(t)}const y2={...Y_,...Q_,empty:vd,Capital:vd,kit:"#aab7a9"},S2=["Metals","Volatiles","Fissiles","Crystals"];function M2(n,e,t,i,r,s,a,o){const c=qt(t),l=n.world.systems.filter(Ne=>Ne.id!==e.id),u=l[Math.floor(c()*l.length)],[d,h]=c()<.5?[e,u]:[u,e],f=d.planets[Math.floor(c()*d.planets.length)],g=h.planets[Math.floor(c()*h.planets.length)],b=b2(n,d.id,h.id,n.local(d.id).berth(f.id),n.local(h.id).berth(g.id),0,n.rulebook.economy.ftl,void 0,{}),p=S2.filter(Ne=>(f.resources[Ne]??0)>0),m=a?"kit":p.length&&c()>.14?p[Math.floor(c()*p.length)]:"empty",_=Ne=>new P().fromArray(x2(n,b,Ne)),T=b.ftlEnd-b.ftlStart,x=b.ftlStart+T*(.35+.28*c()),S=_(x),M=Math.min(T*.43,6+c()*12),E=_(x-M*.5),w=_(x+M*.5).sub(E),R=Math.max(s.gateDepth+8,23),F=[[R,R+7],[55,82],[155,249],[R+9,53],[94,141]],[C,I]=F[i],U=rt.lerp(C,I,c()),L=c()<.5?-1:1,O=rt.degToRad((c()<.55?o.convoyAngle:o.crossingAngle)+(c()-.5)*28),B=(.13+.62*c())*(c()<.5?-1:1),V=new P(L*Math.cos(O),L*Math.sin(O),B).normalize(),$=Math.sqrt(48*U)*s.lens*(1.25+.7*c())/Math.max(.001,w.length()),X=new pt().setFromUnitVectors(w.normalize(),V),ne=(c()-.5)*1.55,se=i===0?.13+.62*c():-.22+1.04*c(),Ce=new P(ne*U*s.lens*r,se*U*s.lens,-U),Oe=Ce.clone().addScaledVector(V,s.planet.clone().sub(Ce).dot(V)).sub(s.planet),K=s.planetaryRadius*1.1;Oe.length()<K&&Ce.addScaledVector(Oe.clone().normalize(),K-Oe.length());const ie=Ne=>_(Ne).sub(S).multiplyScalar($).applyQuaternion(X).add(Ce),ee=T/64;let xe=x,Me=x;for(let Ne=0;Ne<=64;Ne++){const Ve=b.ftlStart+Ne*ee,$e=ie(Ve),Ke=-$e.z*s.lens;-$e.z>1&&Math.abs($e.x)<1.35*r*Ke&&Math.abs($e.y)<1.35*Ke&&(xe=Math.min(xe,Ve),Me=Math.max(Me,Ve))}const ye=Math.max(b.start,xe-ee-2),at=Math.min(b.end,Me+ee+Jn.trailSeconds*2);return{journey:b,position:ie,centerTime:x,load:m,depth:U,entry:ye,exit:at,wait:1+c()*5}}function w2(n){let e=0,t=n(0),i=-t.centerTime,r=0;return s=>{for(s<r&&(e=0,t=n(0),i=-t.centerTime),r=s;s>=i+t.exit+t.wait;){const a=i+t.exit+t.wait;t=n(++e),i=a-t.entry}return{mission:t,at:s-i}}}const T2=new P(0,0,1);function E2(n,e,t,i,r,s){const a=new i2(n),o=new tn,c=qt(t.seed^118860577),l=3+Math.floor(c()*3),u=Array.from({length:l},(d,h)=>{const f=h===1&&c()<.72||h>2&&c()<.3,g=f?"builder":"freighter",b=i.children.filter(U=>U.userData.role===g);if(!b.length)throw Error("No flight model for "+g);const p=b[Math.floor(c()*b.length)].clone(!0),m=new Map;function _(U){let L=m.get(U);return L||(L=U.clone(),m.set(U,L)),L}p.traverse(U=>{U instanceof Ye&&(U.material=Array.isArray(U.material)?U.material.map(_):_(U.material))});let T=-1;const x=f?.91:1.1;p.scale.setScalar(x);const S=new P().fromArray(p.userData.stern),M=p.children.filter(U=>U.userData.manifest),E=new h2(16777215);o.add(p,E.root);const v=(t.seed^Math.imul(h+1,73244475))>>>0,w=w2(U=>M2(a,e,v+Math.imul(U,2654435769)>>>0,h,s,r,f,t)),R=new P,F=new P;function C(U,L,O){const{mission:B,at:V}=w(U),{journey:$,position:X}=B;if(p.visible=E.root.visible=V>=B.entry&&V<B.exit,!p.visible)return;for(const ee of M)ee.visible=ee.userData.manifest===B.load;p.position.copy(X(V)),F.copy(X(V+.07)).sub(X(V-.07)).normalize(),F.lengthSq()>0&&p.quaternion.setFromUnitVectors(T2,F),R.copy(S).multiplyScalar(x).applyQuaternion(p.quaternion).add(p.position);const ne=a2($),se=V>=$.ftlStart&&V<ne,Ce=d2($,V,X,ne),He=-p.position.z,Oe=O*L.projectionMatrix.elements[5]*x/(2*Math.max(L.near,He)),K=rt.smoothstep(V,B.entry,B.entry+1.2)*(1-rt.smoothstep(V,B.exit-2,B.exit));if(K!==T){for(const[ee,xe]of m)xe.opacity=ee.opacity*K;T=K}const ie=rt.clamp(.3+Oe*.085,.35,1)*K;E.setColor(y2[B.load]),E.update(R,Ce,L,O,se?u2($,V):0,1,Oe,p.quaternion,V,se,p.position,ie)}function I(){E.dispose();for(const U of m.values())U.dispose()}return{draw:C,dispose:I}});return{group:o,draw(d,h,f){for(const g of u)g.draw(d,h,f)},dispose(){for(const d of u)d.dispose();o.clear()}}}function A2(n,e,t,i,r,s,a,o,c,l,u){const d=new Kt(Math.ceil(e.width/2),Math.ceil(e.height/2),{depthBuffer:!1,minFilter:1003,magFilter:1003,generateMipmaps:!1}),h=new Bn(2,2),f=new st({uniforms:{body:{value:e.depthTexture},rocks:{value:t.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),g=new gi;g.add(new Ye(h,f));try{n.setRenderTarget(d),n.render(g,new $i)}finally{n.setRenderTarget(null),h.dispose(),f.dispose()}const b=i.rings,p=i.data.appearance.rings,m=b?.material.uniforms.uRingMap.value.clone();m&&(m.needsUpdate=!0);const _=i.root.scale.x,T=new nt,x={dustColumn:{value:u},filmedDepth:{value:d.texture},plateShift:{value:T},bufferSize:{value:new we},shotLens:{value:new we(o*s/a,o)},ringPos:{value:i.root.position},ringNormal:{value:new P(0,1,0).applyQuaternion(i.tilt.quaternion)},bandMap:{value:m??d.texture},band:{value:new P((p?.innerRadius??0)*_,(p?.outerRadius??0)*_,p?.opacity??0)},clipDistance:{value:new we}},S=Sl+`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${t2};
      float z=min(unpackDepth(texture2D(filmedDepth,bodyUV).rg),unpackDepth(texture2D(filmedDepth,uv-plateShift.zw).ba));
      if(gl_FragCoord.z>z+.000009)discard;
      vec3 ray=vec3((2.*bodyUV-1.)*shotLens,-1.);
      float cosAngle=dot(ray,ringNormal);
      float shipDepth=clipDistance.x*clipDistance.y/(clipDistance.y-gl_FragCoord.z*(clipDistance.y-clipDistance.x));
      float transmission=beltTransmission(uv-plateShift.zw,shipDepth);
      if(band.z<=0.||abs(cosAngle)<.0001)return transmission;
      float hit=dot(ringPos,ringNormal)/cosAngle;
      if(hit<=0.||hit>=shipDepth)return transmission;
      float u=(length(ray*hit-ringPos)-band.x)/(band.y-band.x);
      if(u<=0.||u>=1.)return transmission;
      float opticalDepth=1.55*texture2D(bandMap,vec2(u,.5)).a;
      return transmission*(1.-band.z*(1.-exp(-opticalDepth/max(.13,abs(cosAngle)/length(ray)))));
    }`;return{bind(M,E){x.clipDistance.value.set(E.near,E.far);const v=new Set;M.traverse(w=>{if(w instanceof Ye||w instanceof Io)for(const R of Array.isArray(w.material)?w.material:[w.material])v.add(R)});for(const w of v)w.transparent=!0,w.onBeforeCompile=R=>{Object.assign(R.uniforms,x),R.fragmentShader=S+`
`+R.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},w.needsUpdate=!0;n.getDrawingBufferSize(x.bufferSize.value)},move(M,E){const v=r*(1/ro-1/c),w=r*(1/ro-1/l);T.set(M*v/s,E*v/a,M*w/s,E*w/a)},dispose(){m?.dispose(),d.dispose()}}}var R2={"assets/asteroids/belt-scans.glb":"8bbb72cfc4fb","assets/cinematic/traffic.glb":"e5384e8ff2c0","assets/design-foundry/axial.glb":"eac07051c6c6","assets/design-foundry/convoy.glb":"badc9e626783","assets/design-foundry/orbital.glb":"764ffe09a30f","assets/faction-kits/donor-parts.glb":"8afad1a7ccdc","assets/flight-sections/convoy.glb":"0e05cd98e178","assets/flight-sections/forge.glb":"52201f25acf1","assets/flight-sections/machines.glb":"9a070c058d7b","assets/flight-sections/orbitals.glb":"e8b6d765053d","assets/flight-sections/ships.glb":"487a07d55ddf","assets/flight-sections/stations.glb":"e0281629b36f","assets/gates/gate-flight.glb":"c7a00ee98d15","assets/gates/gate-kit.glb":"9b9c4a972e55","assets/machine-sections/sections.glb":"b9502ce13710","assets/original/artillery-missile.glb":"d1a77d34a21d","assets/original/missile-sleeves.glb":"d4644ec2eb79","assets/original/orbital-platforms.glb":"ae01a121b733","assets/original/service-bay.glb":"a5720a5ba51a","assets/original/sterna.glb":"a1040e7be482","assets/prototypes/station-lights.webp":"e6b91328395f","assets/prototypes/station-normal.webp":"91e32ca53074","assets/prototypes/station-orm.webp":"bd06026da53a","assets/prototypes/station-plate.webp":"201bddecbef0","assets/re1monsen/black-honey-arm.glb":"114a8e7150b9","assets/re1monsen/builder.glb":"fe989ae8664d","assets/re1monsen/cannon.glb":"a906677735b5","assets/re1monsen/cargo-kit.glb":"2625dab46c1b","assets/re1monsen/cargo.glb":"0f95676bd599","assets/re1monsen/corvette.glb":"6ab9d3459a61","assets/re1monsen/fighter.glb":"358466efc31a","assets/re1monsen/industrial-kit.glb":"4b901b2e6d22","assets/re1monsen/orbital-sectors.glb":"b9e2f10e569f","assets/re1monsen/station-modules.glb":"317b2abdbf19","assets/re1monsen/sub-ftl-sector.glb":"3b69c9859b1e","assets/re1monsen/sub-ftl-station.glb":"888dcd6ab4df","assets/ship-sections/sections.glb":"6a97648b1452","assets/station-sections/sectors.glb":"574e014658bd"};function C2(n){const e="./"+n,t=R2[n];return e+"?v="+t}var P2=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}];const Vp=P2.map(n=>{const e=new Rt;e.setAttribute("position",new ct(n.positions,3)),e.setIndex(n.indices),e.computeVertexNormals();const t=e.getAttribute("normal").array;return e.dispose(),{...n,normals:t}});function D2(n,e,t){const{planet:i,lens:r}=e,s=Math.max(e.gateDepth+24,52),a=.49+.095*Math.sin(n.orbit.node),c=new P(0,a*r*s,-s).clone().sub(i),l=c.length(),u=-n.side*(.18+.095*Math.sin(n.orbit.anomaly)),d=-(c.x+u*c.y)/(c.z-a*r*c.y),h=new P(1,u-a*r*d,d).normalize();c.normalize();const f=c.clone().cross(h).normalize(),g=l*.07,b=l*.022;function p(_,T,x,S){const M=l+T*g;return S.copy(i).addScaledVector(c,M*Math.cos(_)).addScaledVector(h,M*Math.sin(_)).addScaledVector(f,x*b)}function m(_){const T=_*r*t,x=l*(c.x+T*c.z),S=l*(h.x+T*h.z),M=Math.atan2(S,x),E=Math.acos(rt.clamp(-(i.x+T*i.z)/Math.hypot(x,S),-1,1)),v=F=>Math.atan2(Math.sin(F),Math.cos(F)),w=v(M-E),R=v(M+E);return Math.abs(w)<Math.abs(R)?w:R}return{center:i,radius:l,radial:c,tangent:h,pole:f,width:g,thickness:b,depth:s,point:p,nearAngle:m}}const Hp=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function F2(n){return new st({uniforms:n,toneMapped:!1,side:2,vertexShader:Hp+`
      void main(){vec3 p=mat3(instanceMatrix)*position/length(instanceMatrix[0].xyz);
        shadowCoordinate(p);gl_Position=vec4(2.*shadowUv-1.,2.*receiverZ-1.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}"})}function L2(n,e){return new st({uniforms:n,vertexColors:e,defines:e?{RESOLVED_ROCK:1}:{},vertexShader:Hp+`
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying float sky,occultation;
      varying vec3 shineDir, dustDir;
      attribute float sunExposure;
      uniform vec3 planet,beltPole;
      void main(){
        mat3 rotation=mat3(instanceMatrix)/length(instanceMatrix[0].xyz);
        vec3 world=(instanceMatrix*vec4(position,1.)).xyz;
        surface=position;localNormal=normal;coat=instanceColor;
        lightLocal=transpose(rotation)*sun;viewLocal=transpose(rotation)*(cameraPosition-world);
        shineDir=transpose(rotation)*normalize(planet-world);
        vec3 sheet=dot(instanceMatrix[3].xyz-planet,beltPole)>0.?-beltPole:beltPole;
        dustDir=transpose(rotation)*normalize(sheet+.22*sun);
        occultation=sunExposure;sky=1.;
        #ifdef RESOLVED_ROCK
          sky=color.a;
          localNormal=normalize(mix(normal,color.rgb*2.-1.,.32));
          shadowCoordinate(rotation*position);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D grain;
      uniform sampler2D rockShadow;
      uniform vec3 starlight;
      uniform float shadowPixel;
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying vec2 shadowUv;
      varying float receiverZ,sky,occultation;
      varying vec3 shineDir,dustDir;
      float depthTest(vec2 uv,float depth){return step(depth,texture2D(rockShadow,uv).r);}
      void main(){
        vec3 n=normalize(localNormal), l=normalize(lightLocal);
        vec3 albedo=mix(vec3(.115,.098,.087),vec3(.52,.47,.39),coat.r);
        albedo=mix(albedo,vec3(.25,.275,.286),coat.g*.55);
        float ao=1.,visibility=1.;
        #ifdef RESOLVED_ROCK
          vec3 p=surface+coat.b*7.3;
          vec2 bed=texture(grain,p*.71).rg;
          vec2 chips=texture(grain,p*3.8+bed.r*.24).rg;
          vec2 grit=texture(grain,p*19.).rg;
          // Folded mineral seams are broken by impact fractures. The same
          // object-space height field supplies the pits, raised lips and normals.
          float seam=abs(sin(9.*dot(p,vec3(.83,-.36,.42))+6.*bed.r+2.2*chips.r));
          float fissure=1.-smoothstep(.035,.18,seam);
          float ridge=1.-smoothstep(.03,.20,abs(seam-.23));
          float pits=smoothstep(.48,.76,chips.g)*smoothstep(.38,.65,grit.r);
          float h=.048*bed.r+.014*chips.g+.0024*grit.r+.004*ridge-.005*fissure-.004*pits;
          vec3 dx=dFdx(surface),dy=dFdy(surface),rx=cross(dy,n),ry=cross(n,dx);
          float det=dot(dx,rx);
          n=normalize(abs(det)*n-sign(det)*(dFdx(h)*rx+dFdy(h)*ry));
          ao=clamp(.94+.13*bed.g-.17*fissure-.25*pits,.50,1.);
          albedo*=.33+.95*bed.r+.36*grit.r+.13*ridge-.12*fissure;
          float depth=receiverZ-max(.0028,.010*(1.-max(0.,dot(normalize(localNormal),l))));
          vec2 px=vec2(shadowPixel*.75,0.);
          visibility=.25*(depthTest(shadowUv+px.xy,depth)+depthTest(shadowUv-px.xy,depth)+
                          depthTest(shadowUv+px.yx,depth)+depthTest(shadowUv-px.yx,depth));
        #endif
        float incident=max(0.,dot(n,l))*visibility*occultation;
        float sheet=max(0.,dot(n,normalize(dustDir))+.12)/1.12;
        float planetLight=max(0.,dot(n,normalize(shineDir)));
        vec3 bounce=vec3(.07,.084,.106)+vec3(.56,.48,.38)*sheet+vec3(.15,.18,.22)*planetLight;
        vec3 halfV=normalize(l+normalize(viewLocal));
        float sheen=.055*pow(max(dot(n,halfV),0.),18.)*incident;
        gl_FragColor=vec4(albedo*(bounce*ao*sky
            +starlight*incident*1.85)+starlight*sheen,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function I2(n,e,t,i,r){const s=new tn,a=new gi,o=10,c=1024,l=new Kt(c,c,{minFilter:1003,magFilter:1003}),u=new P,d=new P,h=new P,f=new P,g=new P,b=qt(n.seed^12240659),p=new wt,m=new be,_=(Math.floor(n.seed/4)+3)%Vp.length;let T=0;const x=Vp.flatMap((S,M)=>{const E=new Rt;return E.setAttribute("position",new ct(S.positions,3)),E.setAttribute("normal",new ct(S.normals,3)),E.setIndex(S.indices),[2,18,510].map((v,w)=>{const R=w<2,F=R?e.getObjectByName(S.name+(w===0?"-near":"-middle")).geometry:E,C={sun:{value:i},starlight:{value:r},grain:{value:t},planet:{value:h},beltPole:{value:f},rockShadow:{value:l.texture},firstTile:{value:T},cells:{value:o},solarRight:{value:u},solarUp:{value:d},shadowPixel:{value:1/c}};R&&(T+=v);const I=L2(C,R),U=R?F2(C):null,L=new Vo(F,I,v),O=new ia(new Float32Array(v),1);F.setAttribute("sunExposure",O),L.frustumCulled=!1,s.add(L);const B=Array.from({length:v},(V,$)=>{const X=w===0?$===0:b()<.59,ne=M===_&&w===0?-n.side*(.6+.13*b()):w===0?-.94+(M+.18+.52*b())*.38:(b()*2-1)*1.38,se=w===2&&$%4===0,Ce=se?Math.sin($%7*4.17+n.orbit.node)*1.2+.14*ne:ne,He=b()*2*Math.PI,Oe=(b()-b())*2,K=(b()-b())*2.5,ie=w===0?M===_?X?.215:.11:.048+.065*b():w===1?.009+.03*b()**2:9e-4+.009*b()**3;return{near:X,x:Ce,phase:He,lane:Oe,elevation:se?K*.35+.4*Math.sin($%7):K,radius:ie,tilt:[b()*6.28,b()*6.28,b()*6.28],coat:[b(),b(),b()]}});return{mesh:L,caster:U,material:I,pieces:B}})});return{group:s,layout(S,M,E){const v=D2(n,S,M);h.copy(S.planet),f.copy(v.pole),u.crossVectors(i,Math.abs(i.y)<.9?new P(0,1,0):new P(1,0,0)).normalize(),d.crossVectors(i,u).normalize();for(const{mesh:C,pieces:I}of x){let U=0;for(const L of I){const O=L.near?v.nearAngle(L.x):L.phase,B=.45*Math.sin(3*O+n.orbit.node)+.23*Math.sin(8*O);if(v.point(O,L.lane+B,L.elevation,p.position),-p.position.z<S.gateDepth+5)continue;const V=L.radius*v.depth*S.lens,$=V+-p.position.z*Math.tan(n.solarRadius)*1.4;g.copy(p.position).cross(i).lengthSq()<$*$||(p.scale.setScalar(V),p.rotation.set(L.tilt[0],L.tilt[1],L.tilt[2]),p.updateMatrix(),C.setMatrixAt(U,p.matrix),C.geometry.getAttribute("sunExposure").setX(U,bd(g.subVectors(h,p.position),S.planetaryRadius,i,n.solarRadius)),C.setColorAt(U++,m.setRGB(L.coat[0],L.coat[1],L.coat[2])))}C.geometry.getAttribute("sunExposure").needsUpdate=!0,C.count=U,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0)}const w=E.getClearColor(new be),R=E.getClearAlpha(),F=E.getRenderTarget();try{for(const{mesh:C,caster:I}of x)I&&(C.material=I,a.add(C));E.setRenderTarget(l),E.setClearColor(16777215,1),E.render(a,new $i)}finally{for(const{mesh:C,material:I,caster:U}of x)U&&(C.material=I,s.add(C));E.setRenderTarget(F),E.setClearColor(w,R)}return v},dispose(){l.dispose();for(const S of x)S.caster?.dispose()}}}async function N2(n,e){const t=await fetch(n,{signal:e});if(!t.ok)throw Error("Cinematic asset unavailable: "+n);return t}function Ls(n){const e=new Set,t=new Set,i=new Set;n.traverse(r=>{if(r instanceof Vo&&r.dispose(),r instanceof Ye||r instanceof ss){e.add(r.geometry);for(const s of Array.isArray(r.material)?r.material:[r.material])t.add(s)}});for(const r of t){for(const s of Object.values(r))s instanceof Vt&&i.add(s);r.dispose()}for(const r of e)r.dispose();for(const r of i)r.dispose(),r.source.data instanceof ImageBitmap&&r.source.data.close()}async function U2(n,e,t,i,r){const s=[],a=[],o=()=>{for(;a.length;)a.pop()()},c=()=>{for(o();s.length;)s.pop()()};r.addEventListener("abort",c,{once:!0});function l(u,d,h=s){return r.aborted&&(d(u),r.throwIfAborted()),h.push(()=>d(u)),u}try{const u=new hT().setMeshoptDecoder($T);async function d(L,O=s){const B=await N2(L,r),V=await u.parseAsync(await B.arrayBuffer(),new URL(".",L).href);return l(V.scene,Ls,O)}const h=new URL(C2("assets/asteroids/belt-scans.glb"),new URL("../../",e)),[f,g,b]=await Promise.all([d(e),d(t),d(h.href,a)]);r.throwIfAborted();const p=l(new K_({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),L=>{L.dispose(),L.forceContextLoss()});if(!p.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");p.shadowMap.autoUpdate=!1,p.shadowMap.type=1,p.toneMapping=4,p.toneMappingExposure=1.03;const m=l(new gi,L=>{L.remove(f),Ls(L)}),_=new sn(40,1,1,550),T=new P,x=new P,S=new Nu(16777215,5.1);m.add(S),S.castShadow=!0,S.shadow.autoUpdate=!1,S.target=f,Object.assign(S.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1024,1024),S.shadow.normalBias=.007,s.push(()=>S.shadow.dispose()),f.traverse(L=>{L instanceof Ye&&(L.castShadow=!0,L.receiveShadow=!0)});for(const L of f.children)L.visible=[i.frame,i.emitter,i.service].includes(L.userData.choice);f.rotation.set(i.pitch,i.yaw,i.roll,"ZXY"),m.add(f);const M=l(new gi,Ls,a),E=l(KA(p,i),L=>{M.remove(L.group),L.dispose()},a);M.add(E.group),S.color.copy(E.starlight);const v=l(new nE,L=>{M.remove(L.group,L.dust),L.dispose()},a);v.group.rotation.y=i.orbit.node,M.add(v.group,v.dust);const w=I2(i,b,E.noise,x,E.starlight);m.add(w.group);const R=l(new Kt(1,1,{type:1016,samples:Math.min(2,p.capabilities.maxSamples),depthTexture:new yi(1,1)}),L=>L.dispose(),a),F=l(new gi,Ls,a),C=new $i,I=YA(R,_.near,_.far,13);F.add(new Ye(new Bn(2,2),I)),a.push(()=>{m.remove(w.group),Ls(w.group),w.dispose()});async function U({width:L,height:O,density:B}){_.aspect=L/O;const V=XA(i,_.aspect),$=V.lens;_.fov=rt.radToDeg(2*Math.atan($)),_.updateProjectionMatrix(),f.position.copy(V.gate),f.scale.setScalar(V.gateRadius),I.uniforms.focus.value=V.gateDepth,x.copy(V.light),T.copy(x).multiplyScalar(320),S.position.copy(x).multiplyScalar(22).add(f.position),Z_(f,V.planet,V.planetaryRadius,x,i.solarRadius),M.background=E.layout(V,T,_,L,O),M.backgroundIntensity=2.15;const X=w.layout(V,_.aspect,p),ne=l(ZA(p,X,$,_.aspect,E.noise,V.gateDepth+5),ie=>ie.dispose());I.uniforms.dustColumn.value=ne.texture,I.uniforms.shotLens.value.set($*_.aspect,$),I.uniforms.sun.value.copy(x);const se=Math.min(B,2,Math.sqrt(63e5/(L*O))),Ce=Math.max(1,Math.round(L*se)),He=Math.max(1,Math.round(O*se));p.setSize(Ce,He,!1),v.update(_,-V.planet.z,se,O/(2*$),!0),R.setSize(Ce,He),I.uniforms.pixel.value.set(1/Ce,1/He),p.setClearColor(0,0);const Oe=[];async function K(ie){const ee=await createImageBitmap(n);Oe.push({bitmap:ee,depth:ie}),r.throwIfAborted()}try{let ie=function(it){const{x:yt,y:Et}=n2(it*1e3);Ve.position.set(yt,Et,0),Ve.updateMatrixWorld(),Ve.projectionMatrix.copy($e),Ve.projectionMatrix.elements[8]-=2*yt*Me/(ro*L),Ve.projectionMatrix.elements[9]-=2*Et*Me/(ro*O),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),ye.move(yt,Et),Ne.draw(it,Ve,O),p.render(m,Ve)};p.setRenderTarget(R),p.render(M,_),QA(I,_,T,i.solarRadius),p.setRenderTarget(null),p.render(F,C),await K(-V.planet.z),f.visible=!1,w.group.visible=!0;const ee=l(new Kt(Ce,He,{type:1016,samples:Math.min(2,p.capabilities.maxSamples),depthTexture:new yi(Ce,He)}),it=>it.dispose(),a);p.setRenderTarget(ee),p.render(m,_);const xe=JA(ee,R,ne.texture,_.near,_.far,x,$,_.aspect);F.children[0].material=xe,I.dispose(),p.setRenderTarget(null),p.render(F,C),await K(X.depth);const Me=O/(2*$),ye=l(A2(p,R,ee,E.planet,Me,L,O,$,-V.planet.z,X.depth,ne.texture),it=>it.dispose());E.star.visible=!1,s.push(J_(p,M,f,V.gate,null,_.near,_.far)),o();const at=Math.min(se,1.5,Math.sqrt(37e5/(L*O)));at<se&&p.setSize(Math.round(L*at),Math.round(O*at),!1);const Ne=l(E2(E.world,E.home,i,g,V,_.aspect),it=>{m.remove(it.group),it.dispose()});m.add(Ne.group);const Ve=_.clone(),$e=Ve.projectionMatrix.clone();f.visible=!0,l(uT(f,m),it=>it.dispose()),p.shadowMap.enabled=!0,p.shadowMap.needsUpdate=!0,S.shadow.needsUpdate=!0,ye.bind(Ne.group,Ve);const Ke={width:L,height:O,focal:Me,layers:Oe};return ie(0),{film:Ke,draw:ie}}catch(ie){for(const ee of Oe)ee.bitmap.close();throw ie}}return U}catch(u){throw c(),u}}function O2(n){const e=qt(n),t=n%4,i=t%2===0?-1:1,r={seed:n,angle:t,side:i,frame:["bastion","keel","trefoil","keel"][t],emitter:["coil","prism","lamella","coil"][t],service:["radiator","bridge","pods","pods"][t],heroX:i*(.4+e()*.15),heroY:[.025,-.1,.16,-.16][t]+e()*.13,yaw:i*([.58,.79,.86,.53][t]+e()*.31),pitch:-.25+e()*.58,roll:i*([.05,1.04,.4,1.35][t]+e()*.29),size:[.76,.78,.94,.84][t]+e()*.08,planetX:-i*([.29,.41,.52,.34][t]+e()*.16),planetY:[-.84,-.5,-.81,-.95][t]-e()*.12,radius:[1.21,.82,.97,1.34][t]+e()*.1,orbit:{semilatus:[2.32,3.05,2.7,2.22][t]+.24*e(),eccentricity:.015+.055*e(),node:2*Math.PI*e(),inclination:(.14+.075*e())*Math.PI,anomaly:[.68,1.31,-.81,.56][t]+.29*e()},northAngle:i*(.05+.13*e()),solarBearing:-i*(.09+.13*e()),solarClearance:.003+.014*e(),solarRadius:.0078+.0021*e(),rotationPhase:2*Math.PI*e(),convoyAngle:i*(23+9*e()),crossingAngle:-i*(35+9*e()),preferRings:((n>>>2)+t+2)%5!==4,ringOpening:.31+.18*e(),ringRoll:i*(.28+.21*e()),random:e};if(t===2){const s=Math.sin(r.yaw),a=-Math.sin(r.pitch)*Math.cos(r.yaw),c=(52+6*Math.sin(r.orbit.node))*Math.PI/180-Math.atan2(s,-a)-r.roll;r.roll+=.5*Math.atan2(Math.sin(2*c),Math.cos(2*c))}return r}function k2(n,e){let t=0;const i=typeof requestAnimationFrame=="function"?requestAnimationFrame.bind(globalThis):a=>setTimeout(()=>a(performance.now()),1e3/120),r=typeof cancelAnimationFrame=="function"?cancelAnimationFrame.bind(globalThis):clearTimeout;function s(){t&&r(t),t=0}return e.addEventListener("abort",s,{once:!0}),a=>{s();function o(){if(e.aborted)return;const c=a.elapsed+(a.playing?Math.max(0,performance.timeOrigin+performance.now()-a.at):0);n(c/1e3),a.playing&&(t=i(o))}o()}}const Tl=new AbortController;let Wp;self.onmessage=async({data:n})=>{if(n.type==="playback"){Wp?.(n.clock);return}try{const e=await U2(n.canvas,n.gateURL,n.hullURL,O2(n.seed),Tl.signal),{film:t,draw:i}=await e(n.view);Wp=k2(i,Tl.signal),self.postMessage({film:t},{transfer:t.layers.map(r=>r.bitmap)})}catch(e){self.postMessage({error:String(e)}),Tl.abort(),self.close()}}})();
