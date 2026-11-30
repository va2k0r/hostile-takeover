(function(){"use strict";const Tl="attached",Cp="detached",Gt="srgb",dn="srgb-linear",Rs="linear",ft="srgb",wl="300 es";function Pp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fp(){const n=Hr("canvas");return n.style.display="block",n}const El={};function Cs(...n){const e="THREE."+n.shift();console.log(e,...n)}function Al(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=Al(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=Al(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){const e=n.join(" ");e in El||(El[e]=!0,Re(...n))}function Ip(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Lp={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const Wr=Math.PI/180,tr=180/Math.PI;function Tn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function io(n,e){return(n%e+e)%e}function Np(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Up(n,e,t){return n!==e?(t-n)/(e-n):0}function qr(n,e,t){return(1-t)*n+t*e}function Op(n,e,t,i){return qr(n,e,1-Math.exp(-t*i))}function kp(n,e=1){return e-Math.abs(io(n,e*2)-e)}function zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vp(n,e){return n+Math.random()*(e-n)}function Hp(n){return n*(.5-Math.random())}function Wp(n){n!==void 0&&(Rl=n);let e=Rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(n){return n*Wr}function Xp(n){return n*tr}function $p(n){return(n&n-1)===0&&n!==0}function jp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zp(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const lt={DEG2RAD:Wr,RAD2DEG:tr,generateUUID:Tn,clamp:Qe,euclideanModulo:io,mapLinear:Np,inverseLerp:Up,lerp:qr,damp:Op,pingpong:kp,smoothstep:zp,smootherstep:Bp,randInt:Gp,randFloat:Vp,randFloatSpread:Hp,seededRandom:Wp,degToRad:qp,radToDeg:Xp,isPowerOfTwo:$p,ceilPowerOfTwo:jp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:Zp,normalize:pt,denormalize:wn},bl=class bl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bl.prototype.isVector2=!0;let Ne=bl;class _t{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],g=s[a+2],b=s[a+3];if(d!==b||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*b;m<0&&(h=-h,f=-f,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+b*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+b*o;const y=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=y,l*=y,u*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vl=class vl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;let F=vl;const ro=new F,Cl=new _t,_l=class _l{constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],b=r[0],m=r[3],p=r[6],y=r[1],T=r[4],_=r[7],S=r[2],M=r[5],E=r[8];return s[0]=a*b+o*y+c*S,s[3]=a*m+o*T+c*M,s[6]=a*p+o*_+c*E,s[1]=l*b+u*y+d*S,s[4]=l*m+u*T+d*M,s[7]=l*p+u*_+d*E,s[2]=h*b+f*y+g*S,s[5]=h*m+f*T+g*M,s[8]=h*p+f*_+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=d*b,e[1]=(r*l-u*i)*b,e[2]=(o*i-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_l.prototype.isMatrix3=!0;let Ve=_l;const so=new Ve,Pl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const n={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Rs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dn]:{primaries:e,whitePoint:i,transfer:Rs,toXYZ:Pl,fromXYZ:Dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Pl,fromXYZ:Dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const et=Jp();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ir;class Yp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=Hr("canvas")),ir.width=e.width,ir.height=e.height;const r=ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qp=0;class ao{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(oo(r[a].image)):s.push(oo(r[a]))}else s=oo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}let em=0;const co=new F;class Vt extends Oi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=Vt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Tn(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1;const xl=class xl{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,_=(f+1)/2,S=(p+1)/2,M=(u+h)/4,E=(d+b)/4,v=(g+m)/4;return T>_&&T>S?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=M/i,s=E/i):_>S?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=v/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=E/s,r=v/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-b)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xl.prototype.isVector4=!0;let tt=xl;class tm extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Vt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends tm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fl extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Il extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eo=class eo{constructor(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,m)}set(e,t,i,r,s,a,o,c,l,u,d,h,f,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eo().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,b=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,b=l*d;t[0]=h+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,b=l*d;t[0]=h-b*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,b=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+b,t[1]=c*d,t[5]=b*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-b*d}else if(e.order==="XZY"){const h=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,i){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),fi.crossVectors(i,hn),fi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),fi.crossVectors(i,hn)),fi.normalize(),Ps.crossVectors(hn,fi),r[0]=fi.x,r[4]=Ps.x,r[8]=hn.x,r[1]=fi.y,r[5]=Ps.y,r[9]=hn.y,r[2]=fi.z,r[6]=Ps.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],b=i[6],m=i[10],p=i[14],y=i[3],T=i[7],_=i[11],S=i[15],M=r[0],E=r[4],v=r[8],w=r[12],R=r[1],P=r[5],D=r[9],L=r[13],O=r[2],I=r[6],N=r[10],k=r[14],H=r[3],B=r[7],ee=r[11],ne=r[15];return s[0]=a*M+o*R+c*O+l*H,s[4]=a*E+o*P+c*I+l*B,s[8]=a*v+o*D+c*N+l*ee,s[12]=a*w+o*L+c*k+l*ne,s[1]=u*M+d*R+h*O+f*H,s[5]=u*E+d*P+h*I+f*B,s[9]=u*v+d*D+h*N+f*ee,s[13]=u*w+d*L+h*k+f*ne,s[2]=g*M+b*R+m*O+p*H,s[6]=g*E+b*P+m*I+p*B,s[10]=g*v+b*D+m*N+p*ee,s[14]=g*w+b*L+m*k+p*ne,s[3]=y*M+T*R+_*O+S*H,s[7]=y*E+T*P+_*I+S*B,s[11]=y*v+T*D+_*N+S*ee,s[15]=y*w+T*L+_*k+S*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15],y=c*f-l*h,T=o*f-l*d,_=o*h-c*d,S=a*f-l*u,M=a*h-c*u,E=a*d-o*u;return t*(b*y-m*T+p*_)-i*(g*y-m*S+p*M)+r*(g*T-b*S+p*E)-s*(g*_-b*M+m*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],y=t*o-i*a,T=t*c-r*a,_=t*l-s*a,S=i*c-r*o,M=i*l-s*o,E=r*l-s*c,v=u*b-d*g,w=u*m-h*g,R=u*p-f*g,P=d*m-h*b,D=d*p-f*b,L=h*p-f*m,O=y*L-T*D+_*P+S*R-M*w+E*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/O;return e[0]=(o*L-c*D+l*P)*I,e[1]=(r*D-i*L-s*P)*I,e[2]=(b*E-m*M+p*S)*I,e[3]=(h*M-d*E-f*S)*I,e[4]=(c*R-a*L-l*w)*I,e[5]=(t*L-r*R+s*w)*I,e[6]=(m*_-g*E-p*T)*I,e[7]=(u*E-h*_+f*T)*I,e[8]=(a*D-o*R+l*v)*I,e[9]=(i*R-t*D-s*v)*I,e[10]=(g*M-b*_+p*y)*I,e[11]=(d*_-u*M-f*y)*I,e[12]=(o*w-a*P-c*v)*I,e[13]=(t*P-i*w+r*v)*I,e[14]=(b*T-g*S-m*y)*I,e[15]=(u*S-d*T+h*y)*I,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,g=s*d,b=a*u,m=a*d,p=o*d,y=c*l,T=c*u,_=c*d,S=i.x,M=i.y,E=i.z;return r[0]=(1-(b+p))*S,r[1]=(f+_)*S,r[2]=(g-T)*S,r[3]=0,r[4]=(f-_)*M,r[5]=(1-(h+p))*M,r[6]=(m+y)*M,r[7]=0,r[8]=(g+T)*E,r[9]=(m-y)*E,r[10]=(1-(h+b))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length();const o=rr.set(r[4],r[5],r[6]).length(),c=rr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),En.copy(this);const l=1/a,u=1/o,d=1/c;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=2e3,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===2e3)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};eo.prototype.isMatrix4=!0;let Ge=eo;const rr=new F,En=new Ge,nm=new F(0,0,0),im=new F(1,1,1),fi=new F,Ps=new F,hn=new F,Ll=new Ge,Nl=new _t;class Un{constructor(e=0,t=0,i=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Ul{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rm=0;const Ol=new F,sr=new _t,ei=new Ge,Ds=new F,Xr=new F,sm=new F,am=new _t,kl=new F(1,0,0),zl=new F(0,1,0),Bl=new F(0,0,1),Gl={type:"added"},om={type:"removed"},ar={type:"childadded",child:null},lo={type:"childremoved",child:null};class wt extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new F,t=new Un,i=new _t,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ve}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(kl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ds.copy(e):Ds.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Xr,Ds,this.up):ei.lookAt(Ds,Xr,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(ei),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),ar.child=e,this.dispatchEvent(ar),ar.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}wt.DEFAULT_UP=new F(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cm={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function ho(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class _e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=io(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ho(a,s,e+1/3),this.g=ho(a,s,e),this.b=ho(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Vl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return et.workingToColorSpace(Yt.copy(this),e),Math.round(Qe(Yt.r*255,0,255))*65536+Math.round(Qe(Yt.g*255,0,255))*256+Math.round(Qe(Yt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Yt.copy(this),t);const i=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Gt){et.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,i=Yt.g,r=Yt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Fs);const i=qr(pi.h,Fs.h,t),r=qr(pi.s,Fs.s,t),s=qr(pi.l,Fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new _e;_e.NAMES=Vl;class or extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new F,ti=new F,fo=new F,ni=new F,cr=new F,lr=new F,Hl=new F,po=new F,mo=new F,go=new F,bo=new tt,vo=new tt,_o=new tt;class bn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),An.subVectors(e,t),r.cross(An);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){An.subVectors(r,t),ti.subVectors(i,t),fo.subVectors(e,t);const a=An.dot(An),o=An.dot(ti),c=An.dot(fo),l=ti.dot(ti),u=ti.dot(fo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(o,ni.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return bo.setScalar(0),vo.setScalar(0),_o.setScalar(0),bo.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,i),_o.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bo,s.x),a.addScaledVector(vo,s.y),a.addScaledVector(_o,s.z),a}static isFrontFacing(e,t,i,r){return An.subVectors(i,t),ti.subVectors(e,t),An.cross(ti).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),An.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;cr.subVectors(r,i),lr.subVectors(s,i),po.subVectors(e,i);const c=cr.dot(po),l=lr.dot(po);if(c<=0&&l<=0)return t.copy(i);mo.subVectors(e,r);const u=cr.dot(mo),d=lr.dot(mo);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(cr,a);go.subVectors(e,s);const f=cr.dot(go),g=lr.dot(go);if(g>=0&&f<=g)return t.copy(s);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(lr,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Hl.subVectors(s,r),o=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Hl,o);const p=1/(m+b+h);return a=b*p,o=h*p,t.copy(i).addScaledVector(cr,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ii{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Is.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Is.copy(i.boundingBox)),Is.applyMatrix4(e.matrixWorld),this.union(Is)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),Ls.subVectors(this.max,$r),ur.subVectors(e.a,$r),dr.subVectors(e.b,$r),hr.subVectors(e.c,$r),mi.subVectors(dr,ur),gi.subVectors(hr,dr),ki.subVectors(ur,hr);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!xo(t,ur,dr,hr,Ls)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,ur,dr,hr,Ls))?!1:(Ns.crossVectors(mi,gi),t=[Ns.x,Ns.y,Ns.z],xo(t,ur,dr,hr,Ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,Is=new ii,ur=new F,dr=new F,hr=new F,mi=new F,gi=new F,ki=new F,$r=new F,Ls=new F,Ns=new F,zi=new F;function xo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){zi.fromArray(n,s);const o=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),u=i.dot(zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Bt=new F,Us=new Ne;let lm=0;class Ut extends Oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Us.fromBufferAttribute(this,t),Us.applyMatrix3(e),this.setXY(t,Us.x,Us.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Wl extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ql extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}}const um=new ii,jr=new F,yo=new F;class On{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):um.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);const t=jr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(jr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(yo)),this.expandByPoint(jr.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dm=0;const vn=new Ge,So=new wt,fr=new F,fn=new ii,Kr=new ii,Xt=new F;class At extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?ql:Wl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(fn.min,Kr.min),fn.expandByPoint(Xt),Xt.addVectors(fn.max,Kr.max),fn.expandByPoint(Xt)):(fn.expandByPoint(Kr.min),fn.expandByPoint(Kr.max))}fn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Xt.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),Xt.add(fr)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let v=0;v<i.count;v++)o[v]=new F,c[v]=new F;const l=new F,u=new F,d=new F,h=new Ne,f=new Ne,g=new Ne,b=new F,m=new F;function p(v,w,R){l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),h.fromBufferAttribute(s,v),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,R),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),o[v].add(b),o[w].add(b),o[R].add(b),c[v].add(m),c[w].add(m),c[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,w=y.length;v<w;++v){const R=y[v],P=R.start,D=R.count;for(let L=P,O=P+D;L<O;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const T=new F,_=new F,S=new F,M=new F;function E(v){S.fromBufferAttribute(r,v),M.copy(S);const w=o[v];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(M,w);const P=_.dot(c[v])<0?-1:1;a.setXYZW(v,T.x,T.y,T.z,P)}for(let v=0,w=y.length;v<w;++v){const R=y[v],P=R.start,D=R.count;for(let L=P,O=P+D;L<O;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Ut(h,u,d)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mo{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new F;class kn{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Cs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let hm=0;class Cn extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class To extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pr;const Zr=new F,mr=new F,gr=new F,br=new Ne,Jr=new Ne,Xl=new Ge,Os=new F,Yr=new F,ks=new F,$l=new Ne,wo=new Ne,jl=new Ne;class Eo extends wt{constructor(e=new To){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mo(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new kn(i,3,0,!1)),pr.setAttribute("uv",new kn(i,2,3,!1))}this.geometry=pr,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Xl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;zs(Os.set(-.5,-.5,0),gr,a,mr,r,s),zs(Yr.set(.5,-.5,0),gr,a,mr,r,s),zs(ks.set(.5,.5,0),gr,a,mr,r,s),$l.set(0,0),wo.set(1,0),jl.set(1,1);let o=e.ray.intersectTriangle(Os,Yr,ks,!1,Zr);if(o===null&&(zs(Yr.set(-.5,.5,0),gr,a,mr,r,s),wo.set(0,1),o=e.ray.intersectTriangle(Os,ks,Yr,!1,Zr),o===null))return;const c=e.ray.origin.distanceTo(Zr);c<e.near||c>e.far||t.push({distance:c,point:Zr.clone(),uv:bn.getInterpolation(Zr,Os,Yr,ks,$l,wo,jl,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function zs(n,e,t,i,r,s){br.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Jr.x=s*br.x-r*br.y,Jr.y=r*br.x+s*br.y):Jr.copy(br),n.copy(e),n.x+=Jr.x,n.y+=Jr.y,n.applyMatrix4(Xl)}const si=new F,Ao=new F,Bs=new F,bi=new F,Ro=new F,Gs=new F,Co=new F;class Vs{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ao.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Ao);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Bs),o=bi.dot(this.direction),c=-bi.dot(Bs),l=bi.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=s*u,d>=0)if(h>=-g)if(h<=g){const b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ao).addScaledVector(Bs,h),f}intersectSphere(e,t){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,s){Ro.subVectors(t,e),Gs.subVectors(i,e),Co.crossVectors(Ro,Gs);let a=this.direction.dot(Co),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);const c=o*this.direction.dot(Gs.crossVectors(bi,Gs));if(c<0)return null;const l=o*this.direction.dot(Ro.cross(bi));if(l<0||c+l>a)return null;const u=-o*bi.dot(Co);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vi extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kl=new Ge,Bi=new Vs,Hs=new On,Zl=new F,Ws=new F,qs=new F,Xs=new F,Po=new F,$s=new F,Jl=new F,js=new F;class nt extends wt{constructor(e=new At,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){$s.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(Po.fromBufferAttribute(d,e),a?$s.addScaledVector(Po,u):$s.addScaledVector(Po.sub(t),u))}t.add($s)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Hs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Hs,Zl)===null||Bi.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(Kl.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(Kl),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=T;_<S;_+=3){const M=o.getX(_),E=o.getX(_+1),v=o.getX(_+2);r=Ks(this,p,e,i,l,u,d,M,E,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const y=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);r=Ks(this,a,e,i,l,u,d,y,T,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=h.length;g<b;g++){const m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=T;_<S;_+=3){const M=_,E=_+1,v=_+2;r=Ks(this,p,e,i,l,u,d,M,E,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const y=m,T=m+1,_=m+2;r=Ks(this,a,e,i,l,u,d,y,T,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function fm(n,e,t,i,r,s,a,o){let c;if(e.side===1?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===0,o),c===null)return null;js.copy(o),js.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(js);return l<t.near||l>t.far?null:{distance:l,point:js.clone(),object:n}}function Ks(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Ws),n.getVertexPosition(c,qs),n.getVertexPosition(l,Xs);const u=fm(n,e,t,i,Ws,qs,Xs,Jl);if(u){const d=new F;bn.getBarycoord(Jl,Ws,qs,Xs,d),r&&(u.uv=bn.getInterpolatedAttribute(r,o,c,l,d,new Ne)),s&&(u.uv1=bn.getInterpolatedAttribute(s,o,c,l,d,new Ne)),a&&(u.normal=bn.getInterpolatedAttribute(a,o,c,l,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new F,materialIndex:0};bn.getNormal(Ws,qs,Xs,h.normal),u.face=h,u.barycoord=d}return u}const Qr=new tt,Yl=new tt,Ql=new tt,pm=new tt,eu=new Ge,Zs=new F,Do=new On,tu=new Ge,Fo=new Vs;class mm extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zs),this.boundingBox.expandByPoint(Zs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zs),this.boundingSphere.expandByPoint(Zs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(r),e.ray.intersectsSphere(Do)!==!1&&(tu.copy(r).invert(),Fo.copy(e.ray).applyMatrix4(tu),!(this.boundingBox!==null&&Fo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;Yl.fromBufferAttribute(r.attributes.skinIndex,e),Ql.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Qr.copy(t),t.set(0,0,0,0)):(Qr.set(...t,1),t.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=Ql.getComponent(s);if(a!==0){const o=Yl.getComponent(s);eu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(pm.copy(Qr).applyMatrix4(eu),a)}}return t.isVector4&&(t.w=Qr.w),t.applyMatrix4(this.bindMatrixInverse)}}class nu extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gi extends Vt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=1003,u=1003,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const iu=new Ge,gm=new Ge;class Io{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:gm;iu.multiplyMatrices(o,t[s]),iu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Io(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Gi(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(Re("Skeleton: No bone found with UUID:",s),a=new nu),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class Lo extends Ut{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vr=new Ge,ru=new Ge,Js=[],su=new ii,bm=new Ge,es=new nt,ts=new On;class No extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),su.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(su)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),ts.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(i),e.ray.intersectsSphere(ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vr),ru.multiplyMatrices(i,vr),es.matrixWorld=ru,es.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){const c=Js[a];c.instanceId=s,c.object=this,t.push(c)}Js.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uo=new F,vm=new F,_m=new Ve;class Vi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Uo.subVectors(i,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Uo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||_m.getNormalMatrix(e),r=this.coplanarPoint(Uo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new On,xm=new Ne(.5,.5),Ys=new F;class Oo{constructor(e=new Vi,t=new Vi,i=new Vi,r=new Vi,s=new Vi,a=new Vi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],b=s[9],m=s[10],p=s[11],y=s[12],T=s[13],_=s[14],S=s[15];if(r[0].setComponents(l-a,f-u,p-g,S-y).normalize(),r[1].setComponents(l+a,f+u,p+g,S+y).normalize(),r[2].setComponents(l+o,f+d,p+b,S+T).normalize(),r[3].setComponents(l-o,f-d,p-b,S-T).normalize(),i)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,f-h,p-m,S-_).normalize();else if(r[4].setComponents(l-c,f-h,p-m,S-_).normalize(),t===2e3)r[5].setComponents(l+c,f+h,p+m,S+_).normalize();else if(t===2001)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=xm.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ys.x=r.normal.x>0?e.max.x:e.min.x,Ys.y=r.normal.y>0?e.max.y:e.min.y,Ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ko extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qs=new F,ea=new F,au=new Ge,ns=new Vs,ta=new On,zo=new F,ou=new F;class Bo extends wt{constructor(e=new At,t=new ko){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Qs.fromBufferAttribute(t,r-1),ea.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Qs.distanceTo(ea);e.setAttribute("lineDistance",new ut(i,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),ta.radius+=s,e.ray.intersectsSphere(ta)===!1)return;au.copy(r).invert(),ns.copy(e.ray).applyMatrix4(au);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=u.getX(b),y=u.getX(b+1),T=na(this,e,ns,c,p,y,b);T&&t.push(T)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(f),p=na(this,e,ns,c,b,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=na(this,e,ns,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=na(this,e,ns,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function na(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Qs.fromBufferAttribute(o,r),ea.fromBufferAttribute(o,s),t.distanceSqToSegment(Qs,ea,zo,ou)>i)return;zo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(zo);if(!(l<e.near||l>e.far))return{distance:l,point:ou.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const cu=new F,lu=new F;class ym extends Bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)cu.fromBufferAttribute(t,r),lu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+cu.distanceTo(lu);e.setAttribute("lineDistance",new ut(i,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uu extends Bo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class du extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hu=new Ge,Go=new Vs,ia=new On,ra=new F;class is extends wt{constructor(e=new At,t=new du){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;hu.copy(r).invert(),Go.copy(e.ray).applyMatrix4(hu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,b=f;g<b;g++){const m=l.getX(g);ra.fromBufferAttribute(d,m),fu(ra,m,c,r,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,b=f;g<b;g++)ra.fromBufferAttribute(d,g),fu(ra,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function fu(n,e,t,i,r,s,a){const o=Go.distanceSqToPoint(n);if(o<t){const c=new F;Go.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pu extends Vt{constructor(e=[],t=301,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _i extends Vt{constructor(e,t,i=1014,r,s,a,o=1003,c=1003,l,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sm extends _i{constructor(e,t=1014,i=301,r,s,a=1003,o=1003,c,l=1026){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mu extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rs extends At{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(b,m,p,y,T,_,S,M,E,v,w){const R=_/E,P=S/v,D=_/2,L=S/2,O=M/2,I=E+1,N=v+1;let k=0,H=0;const B=new F;for(let ee=0;ee<N;ee++){const ne=ee*P-L;for(let se=0;se<I;se++){const Oe=se*R-D;B[b]=Oe*y,B[m]=ne*T,B[p]=O,l.push(B.x,B.y,B.z),B[b]=0,B[m]=0,B[p]=M>0?1:-1,u.push(B.x,B.y,B.z),d.push(se/E),d.push(1-ee/v),k+=1}}for(let ee=0;ee<v;ee++)for(let ne=0;ne<E;ne++){const se=h+ne+I*ee,Oe=h+ne+I*(ee+1),Xe=h+(ne+1)+I*(ee+1),Ie=h+(ne+1)+I*ee;c.push(se,Oe,Ie),c.push(Oe,Xe,Ie),H+=6}o.addGroup(f,H,w),f+=H,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zn extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const y=p*h-a;for(let T=0;T<l;T++){const _=T*d-s;g.push(_,-y,0),b.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const T=y+l*p,_=y+l*(p+1),S=y+1+l*(p+1),M=y+1+l*p;f.push(T,_,M),f.push(_,S,M)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(b,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vo extends At{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/r,f=new F,g=new Ne;for(let b=0;b<=r;b++){for(let m=0;m<=i;m++){const p=s+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let b=0;b<r;b++){const m=b*(i+1);for(let p=0;p<i;p++){const y=p+m,T=y,_=y+i+1,S=y+i+2,M=y+1;o.push(T,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _r extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new F,h=new F,f=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){const y=[],T=p/i,_=a+T*o,S=e*Math.cos(_),M=Math.sqrt(e*e-S*S);let E=0;p===0&&a===0?E=.5/t:p===i&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){const w=v/t,R=r+w*s;d.x=-M*Math.cos(R),d.y=S,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),m.push(w+E,1-T),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const T=u[p][y+1],_=u[p][y],S=u[p+1][y],M=u[p+1][y+1];(p!==0||a>0)&&f.push(T,_,M),(p!==i-1||c<Math.PI)&&f.push(_,S,M)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(b,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function xr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(gu(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(gu(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=xr(n[t]);for(const r in i)e[r]=i[r]}return e}function gu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Tm={clone:xr,merge:rn};var wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class st extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Am extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ss extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends ss{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rm extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cm extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function sa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Pm(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function vu(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=n[o+c]}return r}function Dm(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class yr{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Fm extends yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-i;break;case 2402:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,c=2*i-t;break;case 2402:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),b=g*g,m=b*g,p=-h*m+2*h*b-h*g,y=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*b+.5*g,_=f*m-f*b;for(let S=0;S!==o;++S)s[S]=p*a[u+S]+y*a[l+S]+T*a[c+S]+_*a[d+S];return s}}class Im extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}}class Lm extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nm extends yr{interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){const g=(i-t)/(r-t),b=1-g;for(let m=0;m!==o;++m)s[m]=a[l+m]*b+a[c+m]*g;return s}const h=o*2,f=e-1;for(let g=0;g!==o;++g){const b=a[l+g],m=a[c+g],p=f*h+g*2,y=d[p],T=d[p+1],_=e*h+g*2,S=u[_],M=u[_+1];let E=(i-t)/(r-t),v,w,R,P,D;for(let L=0;L<8;L++){v=E*E,w=v*E,R=1-E,P=R*R,D=P*R;const I=D*t+3*P*E*y+3*R*v*S+w*r-i;if(Math.abs(I)<1e-10)break;const N=3*P*(y-t)+6*R*E*(S-y)+3*v*(r-S);if(Math.abs(N)<1e-10)break;E=E-I/N,E=Math.max(0,Math.min(1,E))}s[g]=D*b+3*P*E*T+3*R*v*M+w*m}return s}}class Pn{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Nm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Dp(r))for(let o=0,c=r.length;o!==c;++o){const l=r[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,s=e.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{const d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){const b=t[d+g];if(b!==t[h+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Pn.prototype.ValueTypeName="",Pn.prototype.TimeBufferType=Float32Array,Pn.prototype.ValueBufferType=Float32Array,Pn.prototype.DefaultInterpolation=2301;class Sr extends Pn{constructor(e,t,i){super(e,t,i)}}Sr.prototype.ValueTypeName="bool",Sr.prototype.ValueBufferType=Array,Sr.prototype.DefaultInterpolation=2300,Sr.prototype.InterpolantFactoryMethodLinear=void 0,Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class _u extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}_u.prototype.ValueTypeName="color";class as extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}as.prototype.ValueTypeName="number";class Um extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t);let l=e*o;for(let u=l+o;l!==u;l+=4)_t.slerpFlat(s,0,a,l-o,a,l,c);return s}}class os extends Pn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}}os.prototype.ValueTypeName="quaternion",os.prototype.InterpolantFactoryMethodSmooth=void 0;class Mr extends Pn{constructor(e,t,i){super(e,t,i)}}Mr.prototype.ValueTypeName="string",Mr.prototype.ValueBufferType=Array,Mr.prototype.DefaultInterpolation=2300,Mr.prototype.InterpolantFactoryMethodLinear=void 0,Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class aa extends Pn{constructor(e,t,i,r){super(e,t,i,r)}}aa.prototype.ValueTypeName="vector";class Om{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(zm(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Pn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const u=Pm(c);c=vu(c,1,u),l=vu(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new as(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(s);if(u&&u.length>1){const d=u[1];let h=r[d];h||(r[d]=h=[]),h.push(l)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function km(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return aa;case"color":return _u;case"quaternion":return os;case"bool":case"boolean":return Sr;case"string":return Mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function zm(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=km(n.type);if(n.times===void 0){const t=[],i=[];Dm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const ai={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Bm{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Gm=new Bm;class Tr{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";const oi={};class Vm extends Error{constructor(e,t){super(e),this.response=t}}class yu extends Tr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ai.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:i,onError:r});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=oi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let b=0;const m=new ReadableStream({start(p){y();function y(){d.read().then(({done:T,value:_})=>{if(T)p.close();else{b+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let M=0,E=u.length;M<E;M++){const v=u[M];v.onProgress&&v.onProgress(S)}p.enqueue(_),y()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Vm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ai.add(`file:${e}`,l);const u=oi[e];delete oi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=oi[e];if(u===void 0)throw this.manager.itemError(e),l;delete oi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const wr=new WeakMap;class Hm extends Tr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=wr.get(a);d===void 0&&(d=[],wr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Hr("img");function c(){u(),t&&t(this);const d=wr.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}wr.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),ai.remove(`image:${e}`);const h=wr.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}wr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Wm extends Tr{constructor(e){super(e)}load(e,t,i,r){const s=new Vt,a=new Hm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ho extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Wo=new Ge,Su=new F,Mu=new F;class qo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oa=new F,ca=new _t,Gn=new F;class cs extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,ca,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,ca,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(oa,ca,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,ca,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xi=new F,Tu=new Ne,wu=new Ne;class sn extends cs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,wu),t.subVectors(wu,Tu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class qm extends qo{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=tr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Xm extends Ho{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new qm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class $m extends qo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class jm extends Ho{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $m}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class la extends cs{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Km extends qo{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eu extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Km}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ls{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zm extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Xo=new WeakMap;class Jm extends Tr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ai.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{Xo.has(a)===!0?(r&&r(Xo.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){ai.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),Xo.set(c,l),ai.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Er=-90,Ar=1;class Au extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(Er,Ar,e,t);r.layers=this.layers,this.add(r);const s=new sn(Er,Ar,e,t);s.layers=this.layers,this.add(s);const a=new sn(Er,Ar,e,t);a.layers=this.layers,this.add(a);const o=new sn(Er,Ar,e,t);o.layers=this.layers,this.add(o);const c=new sn(Er,Ar,e,t);c.layers=this.layers,this.add(c);const l=new sn(Er,Ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ym extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const $o="\\[\\]\\.:\\/",Qm=new RegExp("["+$o+"]","g"),jo="[^"+$o+"]",eg="[^"+$o.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",jo),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),sg=new RegExp("^"+tg+ng+ig+rg+"$"),ag=["material","materials","bones","map"];class og{constructor(e,t,i){const r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class mt{constructor(e,t,i){this.path=t,this.parsedPath=i||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,i):new mt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){const t=sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);ag.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[r];if(a===void 0){const l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=og,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class cg extends Mo{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const yl=class yl{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};yl.prototype.isMatrix2=!0;let Ru=yl;function Cu(n,e,t,i){const r=lg(i);switch(t){case 1021:return n*e;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}})),typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Pu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ug(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],b=d[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,d[h]=b)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const b=d[f];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ug=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $e={alphahash_fragment:dg,alphahash_pars_fragment:hg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:bg,aomap_pars_fragment:vg,batching_pars_vertex:_g,batching_vertex:xg,begin_vertex:yg,beginnormal_vertex:Sg,bsdfs:Mg,iridescence_fragment:Tg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:Dg,color_pars_vertex:Fg,color_vertex:Ig,common:Lg,cube_uv_reflection_fragment:Ng,defaultnormal_vertex:Ug,displacementmap_pars_vertex:Og,displacementmap_vertex:kg,emissivemap_fragment:zg,emissivemap_pars_fragment:Bg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Hg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:qg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:i0,envmap_vertex:$g,fog_vertex:jg,fog_pars_vertex:Kg,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Qg,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:s0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:h0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:b0,map_fragment:v0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:M0,morphinstance_vertex:T0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:D0,normal_pars_vertex:F0,normal_vertex:I0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:B0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:j0,shadowmap_vertex:K0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:Y0,skinning_vertex:Q0,skinnormal_vertex:eb,specularmap_fragment:tb,specularmap_pars_fragment:nb,tonemapping_fragment:ib,tonemapping_pars_fragment:rb,transmission_fragment:sb,transmission_pars_fragment:ab,uv_pars_fragment:ob,uv_pars_vertex:cb,uv_vertex:lb,worldpos_vertex:ub,background_vert:`varying vec2 vUv;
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
}`},fe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Vn={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vn.physical={uniforms:rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const ua={r:0,b:0,g:0},db=new Ge,Du=new Ve;Du.set(-1,0,0,0,1,0,0,0,1);function hb(n,e,t,i,r,s){const a=new _e(0);let o=r===!0?0:1,c,l,u=null,d=0,h=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const _=y.backgroundBlurriness>0;T=e.get(T,_)}return T}function g(y){let T=!1;const _=f(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),T=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,T){const _=f(T);_&&(_.isCubeTexture||_.mapping===306)?(l===void 0&&(l=new nt(new rs(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:xr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(db.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Du),l.material.toneMapped=et.getTransfer(_.colorSpace)!==ft,(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new nt(new zn(2,2),new st({name:"BackgroundMaterial",uniforms:xr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=et.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,T){y.getRGB(ua,bu(n)),t.buffers.color.setClear(ua.r,ua.g,ua.b,T,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:b,dispose:p}}function fb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(P,D,L,O,I){let N=!1;const k=d(P,O,L,D);s!==k&&(s=k,l(s.object)),N=f(P,O,L,I),N&&g(P,O,L,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(P,D,L,O),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,D,L,O){const I=O.wireframe===!0;let N=i[D.id];N===void 0&&(N={},i[D.id]=N);const k=P.isInstancedMesh===!0?P.id:0;let H=N[k];H===void 0&&(H={},N[k]=H);let B=H[L.id];B===void 0&&(B={},H[L.id]=B);let ee=B[I];return ee===void 0&&(ee=h(c()),B[I]=ee),ee}function h(P){const D=[],L=[],O=[];for(let I=0;I<t;I++)D[I]=0,L[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,D,L,O){const I=s.attributes,N=D.attributes;let k=0;const H=L.getAttributes();for(const B in H)if(H[B].location>=0){const ne=I[B];let se=N[B];if(se===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),ne===void 0||ne.attribute!==se||se&&ne.data!==se.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function g(P,D,L,O){const I={},N=D.attributes;let k=0;const H=L.getAttributes();for(const B in H)if(H[B].location>=0){let ne=N[B];ne===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));const se={};se.attribute=ne,ne&&ne.data&&(se.data=ne.data),I[B]=se,k++}s.attributes=I,s.attributesNum=k,s.index=O}function b(){const P=s.newAttributes;for(let D=0,L=P.length;D<L;D++)P[D]=0}function m(P){p(P,0)}function p(P,D){const L=s.newAttributes,O=s.enabledAttributes,I=s.attributeDivisors;L[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),I[P]!==D&&(n.vertexAttribDivisor(P,D),I[P]=D)}function y(){const P=s.newAttributes,D=s.enabledAttributes;for(let L=0,O=D.length;L<O;L++)D[L]!==P[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function T(P,D,L,O,I,N,k){k===!0?n.vertexAttribIPointer(P,D,L,I,N):n.vertexAttribPointer(P,D,L,O,I,N)}function _(P,D,L,O){b();const I=O.attributes,N=L.getAttributes(),k=D.defaultAttributeValues;for(const H in N){const B=N[H];if(B.location>=0){let ee=I[H];if(ee===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){const ne=ee.normalized,se=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;const Xe=Oe.buffer,Ie=Oe.type,j=Oe.bytesPerElement,re=Ie===n.INT||Ie===n.UNSIGNED_INT||ee.gpuType===1013;if(ee.isInterleavedBufferAttribute){const te=ee.data,ve=te.stride,Me=ee.offset;if(te.isInstancedInterleavedBuffer){for(let Se=0;Se<B.locationSize;Se++)p(B.location+Se,te.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<B.locationSize;Se++)m(B.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Se=0;Se<B.locationSize;Se++)T(B.location+Se,se/B.locationSize,Ie,ne,ve*j,(Me+se/B.locationSize*Se)*j,re)}else{if(ee.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)p(B.location+te,ee.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<B.locationSize;te++)m(B.location+te);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let te=0;te<B.locationSize;te++)T(B.location+te,se/B.locationSize,Ie,ne,se*j,se/B.locationSize*te*j,re)}}else if(k!==void 0){const ne=k[H];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(B.location,ne);break;case 3:n.vertexAttrib3fv(B.location,ne);break;case 4:n.vertexAttrib4fv(B.location,ne);break;default:n.vertexAttrib1fv(B.location,ne)}}}}y()}function S(){w();for(const P in i){const D=i[P];for(const L in D){const O=D[L];for(const I in O){const N=O[I];for(const k in N)u(N[k].object),delete N[k];delete O[I]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;const D=i[P.id];for(const L in D){const O=D[L];for(const I in O){const N=O[I];for(const k in N)u(N[k].object),delete N[k];delete O[I]}}delete i[P.id]}function E(P){for(const D in i){const L=i[D];for(const O in L){const I=L[O];if(I[P.id]===void 0)continue;const N=I[P.id];for(const k in N)u(N[k].object),delete N[k];delete I[P.id]}}}function v(P){for(const D in i){const L=i[D],O=P.isInstancedMesh===!0?P.id:0,I=L[O];if(I!==void 0){for(const N in I){const k=I[N];for(const H in k)u(k[H].object),delete k[H];delete I[N]}delete L[O],Object.keys(L).length===0&&delete i[D]}}}function w(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function pb(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==1023&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const v=E===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==1009&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!v)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Re("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:S,samples:M}}function gb(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Vi,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:i,T=y*4;let _=p.clippingState||null;c.value=_,_=u(g,h,T,f);for(let S=0;S!==T;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const b=d!==null?d.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=f+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,_=f;T!==b;++T,_+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}const yi=4,Fu=[.125,.215,.35,.446,.526,.582],Wi=20,bb=256,us=new la,Iu=new _e;let Ko=null,Zo=0,Jo=0,Yo=!1;const vb=new F;class Lu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=vb}=s;Ko=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ko,Zo,Jo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ko=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:dn,depthBuffer:!1},r=Nu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_b(s)),this._blurMaterial=yb(s,e,t),this._ggxMaterial=xb(s,e,t)}return r}_compileMaterial(e){const t=new nt(new At,e);this._renderer.compile(t,us)}_sceneToCubeUV(e,t,i,r,s){const c=new sn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Iu),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nt(new rs,new vi({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,m=b.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(Iu),p=!0);for(let T=0;T<6;T++){const _=T%3;_===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[T],s.y,s.z)):_===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[T]));const S=this._cubeSize;Rr(r,_*S,T>2?S:0,S,S),d.setRenderTarget(r),p&&d.render(b,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,us)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:g}=this,b=this._sizeLods[i],m=3*b*(i>g-yi?i-g+yi:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Rr(s,m,p,3*b,2*b),r.setRenderTarget(s),r.render(o,us),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,Rr(e,m,p,3*b,2*b),r.setRenderTarget(e),r.render(o,us)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),b=s/g,m=isFinite(s)?1+Math.floor(u*b):Wi;m>Wi&&Re(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);const p=[];let y=0;for(let E=0;E<Wi;++E){const v=E/b,w=Math.exp(-v*v/2);p.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-i;const _=this._sizeLods[r],S=3*_*(r>T-yi?r-T+yi:0),M=4*(this._cubeSize-_);Rr(t,S,M,3*_,2*_),c.setRenderTarget(t),c.render(d,us)}}function _b(n){const e=[],t=[],i=[];let r=n;const s=n-yi+1+Fu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-yi?c=Fu[a-n+yi-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,b=3,m=2,p=1,y=new Float32Array(b*g*f),T=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let M=0;M<f;M++){const E=M%3*2/3-1,v=M>2?0:-1,w=[E,v,0,E+2/3,v,0,E+2/3,v+1,0,E,v,0,E+2/3,v+1,0,E,v+1,0];y.set(w,b*g*M),T.set(h,m*g*M);const R=[M,M,M,M,M,M];_.set(R,p*g*M)}const S=new At;S.setAttribute("position",new Ut(y,b)),S.setAttribute("uv",new Ut(T,m)),S.setAttribute("faceIndex",new Ut(_,p)),i.push(new nt(S,null)),r>yi&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Nu(n,e,t){const i=new en(n,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function xb(n,e,t){return new st({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:da(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yb(n,e,t){const i=new Float32Array(Wi),r=new F(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:da(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uu(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:da(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ou(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function da(){return`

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
	`}class Qo extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),s=new st({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new nt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Au(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function Sb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===303||f===304)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const b=new Qo(g.height);return b.fromEquirectangularTexture(n,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,g=f===303||f===304,b=f===301||f===302;if(g||b){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Lu(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return g&&y&&y.height>0||b&&y&&c(y)?(i===null&&(i=new Lu(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===303?h.mapping=301:f===304&&(h.mapping=302),h}function c(h){let f=0;const g=6;for(let b=0;b<g;b++)h[b]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Mb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&er("WebGLRenderer: "+i+" extension not supported."),r}}}function Tb(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,g=d.attributes.position;let b=0;if(g===void 0)return;if(f!==null){const y=f.array;b=f.version;for(let T=0,_=y.length;T<_;T+=3){const S=y[T+0],M=y[T+1],E=y[T+2];h.push(S,M,M,E,E,S)}}else{const y=g.array;b=g.version;for(let T=0,_=y.length/3-1;T<_;T+=3){const S=T+0,M=T+1,E=T+2;h.push(S,M,M,E,E,S)}}const m=new(g.count>=65535?ql:Wl)(h,1);m.version=b;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function wb(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let b=0;for(let m=0;m<f;m++)b+=h[m];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Eb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ab(n,e,t){const i=new WeakMap,r=new tt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let w=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),b===!0&&(T=3);let _=o.attributes.position.count*T,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const M=new Float32Array(_*S*4*d),E=new Fl(M,_,S,d);E.type=1015,E.needsUpdate=!0;const v=T*4;for(let R=0;R<d;R++){const P=m[R],D=p[R],L=y[R],O=_*S*4*R;for(let I=0;I<P.count;I++){const N=I*v;f===!0&&(r.fromBufferAttribute(P,I),M[O+N+0]=r.x,M[O+N+1]=r.y,M[O+N+2]=r.z,M[O+N+3]=0),g===!0&&(r.fromBufferAttribute(D,I),M[O+N+4]=r.x,M[O+N+5]=r.y,M[O+N+6]=r.z,M[O+N+7]=0),b===!0&&(r.fromBufferAttribute(L,I),M[O+N+8]=r.x,M[O+N+9]=r.y,M[O+N+10]=r.z,M[O+N+11]=L.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ne(_,S)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Rb(n,e,t,i,r){let s=new WeakMap;function a(l){const u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Cb={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Pb(n,e,t,i,r,s){const a=new en(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,depthTexture:r?new _i(e,t):void 0}),o=new en(e,t,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new At;c.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ut([0,2,0,0,2,0],2));const l=new Am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(c,l),d=new la(-1,1,1,-1,0,1);let h=null,f=null,g=!1,b,m=null,p=[],y=!1;this.setSize=function(T,_){a.setSize(T,_),o.setSize(T,_);for(let S=0;S<p.length;S++){const M=p[S];M.setSize&&M.setSize(T,_)}},this.setEffects=function(T){p=T,y=p.length>0&&p[0].isRenderPass===!0;const _=a.width,S=a.height;for(let M=0;M<p.length;M++){const E=p[M];E.setSize&&E.setSize(_,S)}},this.begin=function(T,_){if(g||T.toneMapping===0&&p.length===0)return!1;if(m=_,_!==null){const S=_.width,M=_.height;(a.width!==S||a.height!==M)&&this.setSize(S,M)}return y===!1&&T.setRenderTarget(a),b=T.toneMapping,T.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(T,_){T.toneMapping=b,g=!0;let S=a,M=o;for(let E=0;E<p.length;E++){const v=p[E];if(v.enabled!==!1&&(v.render(T,M,S,_),v.needsSwap!==!1)){const w=S;S=M,M=w}}if(h!==T.outputColorSpace||f!==T.toneMapping){h=T.outputColorSpace,f=T.toneMapping,l.defines={},et.getTransfer(h)===ft&&(l.defines.SRGB_TRANSFER="");const E=Cb[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,T.setRenderTarget(m),T.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}const ku=new Vt,ec=new _i(1,1),zu=new Fl,Bu=new Il,Gu=new pu,Vu=[],Hu=[],Wu=new Float32Array(16),qu=new Float32Array(9),Xu=new Float32Array(4);function Cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vu[r];if(s===void 0&&(s=new Float32Array(r),Vu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ha(n,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function Nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),Wt(t,i)}}function Ub(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),Wt(t,i)}}function Ob(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Wu.set(i),n.uniformMatrix4fv(this.addr,!1,Wu),Wt(t,i)}}function kb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Vb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function qb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Xb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ec.compareFunction=t.isReversedDepthBuffer()?518:515,s=ec):s=ku,t.setTexture2D(e||s,r)}function $b(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bu,r)}function jb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Gu,r)}function Kb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zu,r)}function Zb(n){switch(n){case 5126:return Db;case 35664:return Fb;case 35665:return Ib;case 35666:return Lb;case 35674:return Nb;case 35675:return Ub;case 35676:return Ob;case 5124:case 35670:return kb;case 35667:case 35671:return zb;case 35668:case 35672:return Bb;case 35669:case 35673:return Gb;case 5125:return Vb;case 36294:return Hb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return Kb}}function Jb(n,e){n.uniform1fv(this.addr,e)}function Yb(n,e){const t=Cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qb(n,e){const t=Cr(e,this.size,3);n.uniform3fv(this.addr,t)}function ev(n,e){const t=Cr(e,this.size,4);n.uniform4fv(this.addr,t)}function tv(n,e){const t=Cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nv(n,e){const t=Cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iv(n,e){const t=Cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rv(n,e){n.uniform1iv(this.addr,e)}function sv(n,e){n.uniform2iv(this.addr,e)}function av(n,e){n.uniform3iv(this.addr,e)}function ov(n,e){n.uniform4iv(this.addr,e)}function cv(n,e){n.uniform1uiv(this.addr,e)}function lv(n,e){n.uniform2uiv(this.addr,e)}function uv(n,e){n.uniform3uiv(this.addr,e)}function dv(n,e){n.uniform4uiv(this.addr,e)}function hv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ec:a=ku;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function fv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Bu,s[a])}function pv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gu,s[a])}function mv(n,e,t){const i=this.cache,r=e.length,s=ha(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zu,s[a])}function gv(n){switch(n){case 5126:return Jb;case 35664:return Yb;case 35665:return Qb;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return rv;case 35667:case 35671:return sv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class bv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}}class vv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}}class _v{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function $u(n,e){n.seq.push(e),n.map[e.id]=e}function xv(n,e,t){const i=n.name,r=i.length;for(tc.lastIndex=0;;){const s=tc.exec(i),a=tc.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){$u(t,l===void 0?new bv(o,n,e):new vv(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new _v(o),$u(t,d)),t=d}}}class fa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);xv(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ju(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const yv=37297;let Sv=0;function Mv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ku=new Ve;function Tv(n){et._getMatrix(Ku,et.workingColorSpace,n);const e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Rs:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Mv(n.getShaderSource(e),o)}else return s}function wv(n,e){const t=Tv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ev={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Av(n,e){const t=Ev[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new F;function Rv(){et.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function Pv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ds(n){return n!==""}function Ju(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(Fv,Lv)}const Iv=new Map;function Lv(n,e){let t=$e[e];if(t===void 0){const i=Iv.get(e);if(i!==void 0)t=$e[i],Re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return nc(t)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(n){return n.replace(Nv,Uv)}function Uv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ed(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Ov={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function kv(n){return Ov[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zv={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Bv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":zv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Gv={302:"ENVMAP_MODE_REFRACTION"};function Vv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hv={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Wv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[n.combine]||"ENVMAP_BLENDING_NONE"}function qv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=kv(t),l=Bv(t),u=Vv(t),d=Wv(t),h=qv(t),f=Cv(t),g=Pv(s),b=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?$e.tonemapping_pars_fragment:"",t.toneMapping!==0?Av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),a=nc(a),a=Ju(a,t),a=Yu(a,t),o=nc(o),o=Ju(o,t),o=Yu(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=y+m+a,_=y+p+o,S=ju(r,r.VERTEX_SHADER,T),M=ju(r,r.FRAGMENT_SHADER,_);r.attachShader(b,S),r.attachShader(b,M),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function E(P){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(b)||"",L=r.getShaderInfoLog(S)||"",O=r.getShaderInfoLog(M)||"",I=D.trim(),N=L.trim(),k=O.trim();let H=!0,B=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,S,M);else{const ee=Zu(r,S,"vertex"),ne=Zu(r,M,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+ee+`
`+ne)}else I!==""?Re("WebGLProgram: Program Info Log:",I):(N===""||k==="")&&(B=!1);B&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(S),r.deleteShader(M),v=new fa(r,b),w=Dv(r,b)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(b,yv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=M,this}let $v=0;class jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Kv(e),t.set(e,i)),i}}class Kv{constructor(e){this.id=$v++,this.code=e,this.usedTimes=0}}function Zv(n){return n===1030||n===37490||n===36285}function Jv(n,e,t,i,r,s){const a=new Ul,o=new jv,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer;let h=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function b(v,w,R,P,D,L){const O=P.fog,I=D.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||N,k),B=H&&H.mapping===306?H.image.height:null,ee=f[v.type];v.precision!==null&&(h=i.getMaxPrecision(v.precision),h!==v.precision&&Re("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=ne!==void 0?ne.length:0;let Oe=0;I.morphAttributes.position!==void 0&&(Oe=1),I.morphAttributes.normal!==void 0&&(Oe=2),I.morphAttributes.color!==void 0&&(Oe=3);let Xe,Ie,j,re;if(ee){const Te=Vn[ee];Xe=Te.vertexShader,Ie=Te.fragmentShader}else{Xe=v.vertexShader,Ie=v.fragmentShader;const Te=o.getVertexShaderStage(v),Lt=o.getFragmentShaderStage(v);o.update(v,Te,Lt),j=Te.id,re=Lt.id}const te=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Me=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,at=!!v.map,De=!!v.matcap,Ye=!!H,He=!!v.aoMap,We=!!v.lightMap,it=!!v.bumpMap&&v.wireframe===!1,Pt=!!v.normalMap,Ft=!!v.displacementMap,ht=!!v.emissiveMap,ot=!!v.metalnessMap,bt=!!v.roughnessMap,z=v.anisotropy>0,Zt=v.clearcoat>0,ct=v.dispersion>0,C=v.iridescence>0,x=v.sheen>0,V=v.transmission>0,W=z&&!!v.anisotropyMap,K=Zt&&!!v.clearcoatMap,ae=Zt&&!!v.clearcoatNormalMap,ce=Zt&&!!v.clearcoatRoughnessMap,Z=C&&!!v.iridescenceMap,Y=C&&!!v.iridescenceThicknessMap,le=x&&!!v.sheenColorMap,we=x&&!!v.sheenRoughnessMap,de=!!v.specularMap,oe=!!v.specularColorMap,Ee=!!v.specularIntensityMap,ke=V&&!!v.transmissionMap,ze=V&&!!v.thicknessMap,U=!!v.gradientMap,ue=!!v.alphaMap,Q=v.alphaTest>0,he=!!v.alphaHash,ge=!!v.extensions;let ie=0;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Pe={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:Xe,fragmentShader:Ie,defines:v.defines,customVertexShaderID:j,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:Me,instancingColor:Me&&D.instanceColor!==null,instancingMorph:Me&&D.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:De,envMap:Ye,envMapMode:Ye&&H.mapping,envMapCubeUVHeight:B,aoMap:He,lightMap:We,bumpMap:it,normalMap:Pt,displacementMap:Ft,emissiveMap:ht,normalMapObjectSpace:Pt&&v.normalMapType===1,normalMapTangentSpace:Pt&&v.normalMapType===0,packedNormalMap:Pt&&v.normalMapType===0&&Zv(v.normalMap.format),metalnessMap:ot,roughnessMap:bt,anisotropy:z,anisotropyMap:W,clearcoat:Zt,clearcoatMap:K,clearcoatNormalMap:ae,clearcoatRoughnessMap:ce,dispersion:ct,iridescence:C,iridescenceMap:Z,iridescenceThicknessMap:Y,sheen:x,sheenColorMap:le,sheenRoughnessMap:we,specularMap:de,specularColorMap:oe,specularIntensityMap:Ee,transmission:V,transmissionMap:ke,thicknessMap:ze,gradientMap:U,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:Q,alphaHash:he,combine:v.combine,mapUv:at&&g(v.map.channel),aoMapUv:He&&g(v.aoMap.channel),lightMapUv:We&&g(v.lightMap.channel),bumpMapUv:it&&g(v.bumpMap.channel),normalMapUv:Pt&&g(v.normalMap.channel),displacementMapUv:Ft&&g(v.displacementMap.channel),emissiveMapUv:ht&&g(v.emissiveMap.channel),metalnessMapUv:ot&&g(v.metalnessMap.channel),roughnessMapUv:bt&&g(v.roughnessMap.channel),anisotropyMapUv:W&&g(v.anisotropyMap.channel),clearcoatMapUv:K&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(v.sheenRoughnessMap.channel),specularMapUv:de&&g(v.specularMap.channel),specularColorMapUv:oe&&g(v.specularColorMap.channel),specularIntensityMapUv:Ee&&g(v.specularIntensityMap.channel),transmissionMapUv:ke&&g(v.transmissionMap.channel),thicknessMapUv:ze&&g(v.thicknessMap.channel),alphaMapUv:ue&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pt||z),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(at||ue),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function m(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(w,v),y(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function T(v){const w=f[v.type];let R;if(w){const P=Vn[w];R=Tm.clone(P.uniforms)}else R=v.uniforms;return R}function _(v,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new Xv(n,w,v,r),l.push(R),u.set(w,R)),R}function S(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function E(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:T,acquireProgram:_,releaseProgram:S,releaseShaderCache:M,programs:l,dispose:E}}function Yv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function td(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,b,m,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=g,y.materialVariant=a(h),y.groupOrder=b,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function c(h,f,g,b,m,p){const y=o(h,f,g,b,m,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function l(h,f,g,b,m,p){const y=o(h,f,g,b,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,f,g){t.length>1&&t.sort(h||Qv),i.length>1&&i.sort(f||td),r.length>1&&r.sort(f||td),g&&(t.reverse(),i.reverse(),r.reverse())}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function e_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new nd,n.set(i,[a])):r>=s.length?(a=new nd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function t_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new _e};break;case"SpotLight":t={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function n_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let i_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s_(n){const e=new t_,t=n_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const r=new F,s=new Ge,a=new Ge;function o(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,y=0,T=0,_=0,S=0,M=0,E=0;l.sort(r_);for(let w=0,R=l.length;w<R;w++){const P=l[w],D=P.color,L=P.intensity,O=P.distance;let I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===1030?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*L,d+=D.g*L,h+=D.b*L;else if(P.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(P.sh.coefficients[N],L);E++}else if(P.isDirectionalLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,H=t.get(P);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=P.shadow.matrix,y++}i.directional[f]=N,f++}else if(P.isSpotLight){const N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(D).multiplyScalar(L),N.distance=O,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[b]=N;const k=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,k.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[b]=k.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=I,_++}b++}else if(P.isRectAreaLight){const N=e.get(P);N.color.copy(D).multiplyScalar(L),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=N,m++}else if(P.isPointLight){const N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const k=P.shadow,H=t.get(P);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=N,g++}else if(P.isHemisphereLight){const N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(L),N.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const v=i.hash;(v.directionalLength!==f||v.pointLength!==g||v.spotLength!==b||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==y||v.numPointShadows!==T||v.numSpotShadows!==_||v.numSpotMaps!==S||v.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=_+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,v.directionalLength=f,v.pointLength=g,v.spotLength=b,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=y,v.numPointShadows=T,v.numSpotShadows=_,v.numSpotMaps=S,v.numLightProbes=E,i.version=i_++)}function c(l,u){let d=0,h=0,f=0,g=0,b=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const T=l[p];if(T.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(T.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(T.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const _=i.point[h];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){const _=i.hemi[b];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function id(n){const e=new s_(n),t=[],i=[],r=[];function s(h){d.camera=h,t.length=0,i.length=0,r.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function c(h){r.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function a_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new id(n),e.set(r,[o])):s>=a.length?(o=new id(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,l_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],u_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],rd=new Ge,hs=new F,ic=new F;function d_(n,e,t){let i=new Oo;const r=new Ne,s=new Ne,a=new tt,o=new Rm,c=new Cm,l={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:o_,fragmentShader:c_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(M,E,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===2&&(Re("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const w=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(0),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==this.type;L&&E.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(I=>I.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,I=M.length;O<I;O++){const N=M[O],k=N.shadow;if(k===void 0){Re("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const H=k.getFrameExtents();r.multiply(H),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,k.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===3){if(N.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new _i(r.x,r.y,1015),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=1026,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003}else N.isPointLight?(k.map=new Qo(r.x),k.map.depthTexture=new Sm(r.x,1014)):(k.map=new en(r.x,r.y),k.map.depthTexture=new _i(r.x,r.y,1014)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=1026,this.type===1?(k.map.depthTexture.compareFunction=B?518:515,k.map.depthTexture.minFilter=1006,k.map.depthTexture.magFilter=1006):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003);k.camera.updateProjectionMatrix()}const ee=k.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<ee;ne++){if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(k.map),n.clear());const se=k.getViewport(ne);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),D.viewport(a)}if(N.isPointLight){const se=k.camera,Oe=k.matrix,Xe=N.distance||se.far;Xe!==se.far&&(se.far=Xe,se.updateProjectionMatrix()),hs.setFromMatrixPosition(N.matrixWorld),se.position.copy(hs),ic.copy(se.position),ic.add(l_[ne]),se.up.copy(u_[ne]),se.lookAt(ic),se.updateMatrixWorld(),Oe.makeTranslation(-hs.x,-hs.y,-hs.z),rd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),k._frustum.setFromProjectionMatrix(rd,se.coordinateSystem,se.reversedDepth)}else k.updateMatrices(N);i=k.getFrustum(),_(E,v,k.camera,N,this.type)}k.isPointLightShadow!==!0&&this.type===3&&y(k,v),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,P)};function y(M,E){const v=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new en(r.x,r.y,{format:1030,type:1016})),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,v,h,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,v,f,b,null)}function T(M,E,v,w){let R=null;const P=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=v.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=R.uuid,L=E.uuid;let O=l[D];O===void 0&&(O={},l[D]=O);let I=O[L];I===void 0&&(I=R.clone(),O[L]=I,E.addEventListener("dispose",S)),R=I}if(R.visible=E.visible,R.wireframe=E.wireframe,w===3?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:d[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=n.properties.get(R);D.light=v}return R}function _(M,E,v,w,R){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const L=e.update(M),O=M.material;if(Array.isArray(O)){const I=L.groups;for(let N=0,k=I.length;N<k;N++){const H=I[N],B=O[H.materialIndex];if(B&&B.visible){const ee=T(M,B,w,R);M.onBeforeShadow(n,M,E,v,L,ee,H),n.renderBufferDirect(v,null,L,ee,M,H),M.onAfterShadow(n,M,E,v,L,ee,H)}}}else if(O.visible){const I=T(M,O,w,R);M.onBeforeShadow(n,M,E,v,L,I,null),n.renderBufferDirect(v,null,L,I,M,null),M.onAfterShadow(n,M,E,v,L,I,null)}}const D=M.children;for(let L=0,O=D.length;L<O;L++)_(D[L],E,v,w,R)}function S(M){M.target.removeEventListener("dispose",S);for(const v in l){const w=l[v],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function h_(n,e){function t(){let U=!1;const ue=new tt;let Q=null;const he=new tt(0,0,0,0);return{setMask:function(ge){Q!==ge&&!U&&(n.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){U=ge},setClear:function(ge,ie,Pe,Te,Lt){Lt===!0&&(ge*=Te,ie*=Te,Pe*=Te),ue.set(ge,ie,Pe,Te),he.equals(ue)===!1&&(n.clearColor(ge,ie,Pe,Te),he.copy(ue))},reset:function(){U=!1,Q=null,he.set(-1,0,0,0)}}}function i(){let U=!1,ue=!1,Q=null,he=null,ge=null;return{setReversed:function(ie){if(ue!==ie){const Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;const Te=ge;ge=null,this.setClear(Te)}},getReversed:function(){return ue},setTest:function(ie){ie?te(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ie){Q!==ie&&!U&&(n.depthMask(ie),Q=ie)},setFunc:function(ie){if(ue&&(ie=Lp[ie]),he!==ie){switch(ie){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ie}},setLocked:function(ie){U=ie},setClear:function(ie){ge!==ie&&(ge=ie,ue&&(ie=1-ie),n.clearDepth(ie))},reset:function(){U=!1,Q=null,he=null,ge=null,ue=!1}}}function r(){let U=!1,ue=null,Q=null,he=null,ge=null,ie=null,Pe=null,Te=null,Lt=null;return{setTest:function(Mt){U||(Mt?te(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Mt){ue!==Mt&&!U&&(n.stencilMask(Mt),ue=Mt)},setFunc:function(Mt,Zn,Jn){(Q!==Mt||he!==Zn||ge!==Jn)&&(n.stencilFunc(Mt,Zn,Jn),Q=Mt,he=Zn,ge=Jn)},setOp:function(Mt,Zn,Jn){(ie!==Mt||Pe!==Zn||Te!==Jn)&&(n.stencilOp(Mt,Zn,Jn),ie=Mt,Pe=Zn,Te=Jn)},setLocked:function(Mt){U=Mt},setClear:function(Mt){Lt!==Mt&&(n.clearStencil(Mt),Lt=Mt)},reset:function(){U=!1,ue=null,Q=null,he=null,ge=null,ie=null,Pe=null,Te=null,Lt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],b=null,m=!1,p=null,y=null,T=null,_=null,S=null,M=null,E=null,v=new _e(0,0,0),w=0,R=!1,P=null,D=null,L=null,O=null,I=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=H>=2);let ee=null,ne={};const se=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Xe=new tt().fromArray(se),Ie=new tt().fromArray(Oe);function j(U,ue,Q,he){const ge=new Uint8Array(4),ie=n.createTexture();n.bindTexture(U,ie),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Q;Pe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ue+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ie}const re={};re[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(3),it(!1),Pt(1),te(n.CULL_FACE),He(0);function te(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function ve(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Me(U,ue){return h[U]!==ue?(n.bindFramebuffer(U,ue),h[U]=ue,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Se(U,ue){let Q=g,he=!1;if(U){Q=f.get(ue),Q===void 0&&(Q=[],f.set(ue,Q));const ge=U.textures;if(Q.length!==ge.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Pe=ge.length;ie<Pe;ie++)Q[ie]=n.COLOR_ATTACHMENT0+ie;Q.length=ge.length,he=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,he=!0);he&&n.drawBuffers(Q)}function at(U){return b!==U?(n.useProgram(U),b=U,!0):!1}const De={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};De[103]=n.MIN,De[104]=n.MAX;const Ye={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function He(U,ue,Q,he,ge,ie,Pe,Te,Lt,Mt){if(U===0){m===!0&&(ve(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),U!==5){if(U!==p||Mt!==R){if((y!==100||S!==100)&&(n.blendEquation(n.FUNC_ADD),y=100,S=100),Mt)switch(U){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",U);break}else switch(U){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",U);break}T=null,_=null,M=null,E=null,v.set(0,0,0),w=0,p=U,R=Mt}return}ge=ge||ue,ie=ie||Q,Pe=Pe||he,(ue!==y||ge!==S)&&(n.blendEquationSeparate(De[ue],De[ge]),y=ue,S=ge),(Q!==T||he!==_||ie!==M||Pe!==E)&&(n.blendFuncSeparate(Ye[Q],Ye[he],Ye[ie],Ye[Pe]),T=Q,_=he,M=ie,E=Pe),(Te.equals(v)===!1||Lt!==w)&&(n.blendColor(Te.r,Te.g,Te.b,Lt),v.copy(Te),w=Lt),p=U,R=!1}function We(U,ue){U.side===2?ve(n.CULL_FACE):te(n.CULL_FACE);let Q=U.side===1;ue&&(Q=!Q),it(Q),U.blending===1&&U.transparent===!1?He(0):He(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const he=U.stencilWrite;o.setTest(he),he&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function Pt(U){U!==0?(te(n.CULL_FACE),U!==D&&(U===1?n.cullFace(n.BACK):U===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),D=U}function Ft(U){U!==L&&(k&&n.lineWidth(U),L=U)}function ht(U,ue,Q){U?(te(n.POLYGON_OFFSET_FILL),(O!==ue||I!==Q)&&(O=ue,I=Q,a.getReversed()&&(ue=-ue),n.polygonOffset(ue,Q))):ve(n.POLYGON_OFFSET_FILL)}function ot(U){U?te(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function bt(U){U===void 0&&(U=n.TEXTURE0+N-1),ee!==U&&(n.activeTexture(U),ee=U)}function z(U,ue,Q){Q===void 0&&(ee===null?Q=n.TEXTURE0+N-1:Q=ee);let he=ne[Q];he===void 0&&(he={type:void 0,texture:void 0},ne[Q]=he),(he.type!==U||he.texture!==ue)&&(ee!==Q&&(n.activeTexture(Q),ee=Q),n.bindTexture(U,ue||re[U]),he.type=U,he.texture=ue)}function Zt(){const U=ne[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function x(){try{n.texSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function V(){try{n.texSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function ae(){try{n.texStorage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function ce(){try{n.texStorage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Z(){try{n.texImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function Y(){try{n.texImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function le(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function we(U,ue){d[U]!==ue&&(n.pixelStorei(U,ue),d[U]=ue)}function de(U){Xe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function oe(U){Ie.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ie.copy(U))}function Ee(U,ue){let Q=l.get(ue);Q===void 0&&(Q=new WeakMap,l.set(ue,Q));let he=Q.get(U);he===void 0&&(he=n.getUniformBlockIndex(ue,U.name),Q.set(U,he))}function ke(U,ue){const he=l.get(ue).get(U);c.get(ue)!==he&&(n.uniformBlockBinding(ue,he,U.__bindingPointIndex),c.set(ue,he))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,ne={},h={},f=new WeakMap,g=[],b=null,m=!1,p=null,y=null,T=null,_=null,S=null,M=null,E=null,v=new _e(0,0,0),w=0,R=!1,P=null,D=null,L=null,O=null,I=null,Xe.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:ve,bindFramebuffer:Me,drawBuffers:Se,useProgram:at,setBlending:He,setMaterial:We,setFlipSided:it,setCullFace:Pt,setLineWidth:Ft,setPolygonOffset:ht,setScissorTest:ot,activeTexture:bt,bindTexture:z,unbindTexture:Zt,compressedTexImage2D:ct,compressedTexImage3D:C,texImage2D:Z,texImage3D:Y,pixelStorei:we,getParameter:le,updateUBOMapping:Ee,uniformBlockBinding:ke,texStorage2D:ae,texStorage3D:ce,texSubImage2D:x,texSubImage3D:V,compressedTexSubImage2D:W,compressedTexSubImage3D:K,scissor:de,viewport:oe,reset:ze}}function f_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,x){return g?new OffscreenCanvas(C,x):Hr("canvas")}function m(C,x,V){let W=1;const K=ct(C);if((K.width>V||K.height>V)&&(W=V/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ae=Math.floor(W*K.width),ce=Math.floor(W*K.height);h===void 0&&(h=b(ae,ce));const Z=x?b(ae,ce):h;return Z.width=ae,Z.height=ce,Z.getContext("2d").drawImage(C,0,0,ae,ce),Re("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ae+"x"+ce+")."),Z}else return"data"in C&&Re("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function p(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,x,V,W,K,ae=!1){if(C!==null){if(n[C]!==void 0)return n[C];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;W&&(ce=e.get("EXT_texture_norm16"),ce||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),V===n.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),x===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),x===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),V===n.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(V===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),V===n.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){const Y=ae?Rs:et.getTransfer(K);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Y===ft?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),V===n.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function S(C,x){let V;return C?x===null||x===1014||x===1020?V=n.DEPTH24_STENCIL8:x===1015?V=n.DEPTH32F_STENCIL8:x===1012&&(V=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?V=n.DEPTH_COMPONENT24:x===1015?V=n.DEPTH_COMPONENT32F:x===1012&&(V=n.DEPTH_COMPONENT16),V}function M(C,x){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function E(C){const x=C.target;x.removeEventListener("dispose",E),w(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&d.delete(x)}function v(C){const x=C.target;x.removeEventListener("dispose",v),P(x)}function w(C){const x=i.get(C);if(x.__webglInit===void 0)return;const V=C.source,W=f.get(V);if(W){const K=W[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&R(C),Object.keys(W).length===0&&f.delete(V)}i.remove(C)}function R(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const V=C.source,W=f.get(V);delete W[x.__cacheKey],a.memory.textures--}function P(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let K=0;K<x.__webglFramebuffer[W].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[W][K]);else n.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)n.deleteFramebuffer(x.__webglFramebuffer[W]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=C.textures;for(let W=0,K=V.length;W<K;W++){const ae=i.get(V[W]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(V[W])}i.remove(C)}let D=0;function L(){D=0}function O(){return D}function I(C){D=C}function N(){const C=D;return C>=r.maxTextures&&Re("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function k(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function H(C,x){const V=i.get(C);if(C.isVideoTexture&&z(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const W=C.image;if(W===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(V,C,x);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+x)}function B(C,x){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ve(V,C,x);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+x)}function ee(C,x){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ve(V,C,x);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+x)}function ne(C,x){const V=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){Me(V,C,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+x)}const se={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Oe={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},Xe={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Ie(C,x){if(x.type===1015&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,se[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,se[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,se[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Oe[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Oe[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function j(C,x){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",E));const W=x.source;let K=f.get(W);K===void 0&&(K={},f.set(W,K));const ae=k(x);if(ae!==C.__cacheKey){K[ae]===void 0&&(K[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[ae].usedTimes++;const ce=K[C.__cacheKey];ce!==void 0&&(K[C.__cacheKey].usedTimes--,ce.usedTimes===0&&R(x)),C.__cacheKey=ae,C.__webglTexture=K[ae].texture}return V}function re(C,x,V){return Math.floor(Math.floor(C/V)/x)}function te(C,x,V,W){const ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,V,W,x.data);else{ae.sort((we,de)=>we.start-de.start);let ce=0;for(let we=1;we<ae.length;we++){const de=ae[ce],oe=ae[we],Ee=de.start+de.count,ke=re(oe.start,x.width,4),ze=re(de.start,x.width,4);oe.start<=Ee+1&&ke===ze&&re(oe.start+oe.count-1,x.width,4)===ke?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++ce,ae[ce]=oe)}ae.length=ce+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let we=0,de=ae.length;we<de;we++){const oe=ae[we],Ee=Math.floor(oe.start/4),ke=Math.ceil(oe.count/4),ze=Ee%x.width,U=Math.floor(Ee/x.width),ue=ke,Q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,ze,U,ue,Q,V,W,x.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function ve(C,x,V){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);const K=j(C,x),ae=x.source;t.bindTexture(W,C.__webglTexture,n.TEXTURE0+V);const ce=i.get(ae);if(ae.version!==ce.__version||K===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const Q=et.getPrimaries(et.workingColorSpace),he=x.colorSpace===""?null:et.getPrimaries(x.colorSpace),ge=x.colorSpace===""||Q===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=m(x.image,!1,r.maxTextureSize);Y=Zt(x,Y);const le=s.convert(x.format,x.colorSpace),we=s.convert(x.type);let de=_(x.internalFormat,le,we,x.normalized,x.colorSpace,x.isVideoTexture);Ie(W,x);let oe;const Ee=x.mipmaps,ke=x.isVideoTexture!==!0,ze=ce.__version===void 0||K===!0,U=ae.dataReady,ue=M(x,Y);if(x.isDepthTexture)de=S(x.format===1027,x.type),ze&&(ke?t.texStorage2D(n.TEXTURE_2D,1,de,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,de,Y.width,Y.height,0,le,we,null));else if(x.isDataTexture)if(Ee.length>0){ke&&ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Ee[0].width,Ee[0].height);for(let Q=0,he=Ee.length;Q<he;Q++)oe=Ee[Q],ke?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,le,we,oe.data):t.texImage2D(n.TEXTURE_2D,Q,de,oe.width,oe.height,0,le,we,oe.data);x.generateMipmaps=!1}else ke?(ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Y.width,Y.height),U&&te(x,Y,le,we)):t.texImage2D(n.TEXTURE_2D,0,de,Y.width,Y.height,0,le,we,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ke&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,de,Ee[0].width,Ee[0].height,Y.depth);for(let Q=0,he=Ee.length;Q<he;Q++)if(oe=Ee[Q],x.format!==1023)if(le!==null)if(ke){if(U)if(x.layerUpdates.size>0){const ge=Cu(oe.width,oe.height,x.format,x.type);for(const ie of x.layerUpdates){const Pe=oe.data.subarray(ie*ge/oe.data.BYTES_PER_ELEMENT,(ie+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ie,oe.width,oe.height,1,le,Pe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,Y.depth,le,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,de,oe.width,oe.height,Y.depth,0,oe.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,Y.depth,le,we,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,de,oe.width,oe.height,Y.depth,0,le,we,oe.data)}else{ke&&ze&&t.texStorage2D(n.TEXTURE_2D,ue,de,Ee[0].width,Ee[0].height);for(let Q=0,he=Ee.length;Q<he;Q++)oe=Ee[Q],x.format!==1023?le!==null?ke?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,de,oe.width,oe.height,0,oe.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,le,we,oe.data):t.texImage2D(n.TEXTURE_2D,Q,de,oe.width,oe.height,0,le,we,oe.data)}else if(x.isDataArrayTexture)if(ke){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,de,Y.width,Y.height,Y.depth),U)if(x.layerUpdates.size>0){const Q=Cu(Y.width,Y.height,x.format,x.type);for(const he of x.layerUpdates){const ge=Y.data.subarray(he*Q/Y.data.BYTES_PER_ELEMENT,(he+1)*Q/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,Y.width,Y.height,1,le,we,ge)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,we,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,Y.width,Y.height,Y.depth,0,le,we,Y.data);else if(x.isData3DTexture)ke?(ze&&t.texStorage3D(n.TEXTURE_3D,ue,de,Y.width,Y.height,Y.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,le,we,Y.data)):t.texImage3D(n.TEXTURE_3D,0,de,Y.width,Y.height,Y.depth,0,le,we,Y.data);else if(x.isFramebufferTexture){if(ze)if(ke)t.texStorage2D(n.TEXTURE_2D,ue,de,Y.width,Y.height);else{let Q=Y.width,he=Y.height;for(let ge=0;ge<ue;ge++)t.texImage2D(n.TEXTURE_2D,ge,de,Q,he,0,le,we,null),Q>>=1,he>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const Q=n.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),Y.parentNode!==Q){Q.appendChild(Y),d.add(x),Q.onpaint=he=>{const ge=he.changedElements;for(const ie of d)ge.includes(ie.image)&&(ie.needsUpdate=!0)},Q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{const ge=n.RGBA,ie=n.RGBA,Pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ge,ie,Pe,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ke&&ze){const Q=ct(Ee[0]);t.texStorage2D(n.TEXTURE_2D,ue,de,Q.width,Q.height)}for(let Q=0,he=Ee.length;Q<he;Q++)oe=Ee[Q],ke?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le,we,oe):t.texImage2D(n.TEXTURE_2D,Q,de,le,we,oe);x.generateMipmaps=!1}else if(ke){if(ze){const Q=ct(Y);t.texStorage2D(n.TEXTURE_2D,ue,de,Q.width,Q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,we,Y)}else t.texImage2D(n.TEXTURE_2D,0,de,le,we,Y);p(x)&&y(W),ce.__version=ae.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Me(C,x,V){if(x.image.length!==6)return;const W=j(C,x),K=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const ae=i.get(K);if(K.version!==ae.__version||W===!0){t.activeTexture(n.TEXTURE0+V);const ce=et.getPrimaries(et.workingColorSpace),Z=x.colorSpace===""?null:et.getPrimaries(x.colorSpace),Y=x.colorSpace===""||ce===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const le=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,de=[];for(let ie=0;ie<6;ie++)!le&&!we?de[ie]=m(x.image[ie],!0,r.maxCubemapSize):de[ie]=we?x.image[ie].image:x.image[ie],de[ie]=Zt(x,de[ie]);const oe=de[0],Ee=s.convert(x.format,x.colorSpace),ke=s.convert(x.type),ze=_(x.internalFormat,Ee,ke,x.normalized,x.colorSpace),U=x.isVideoTexture!==!0,ue=ae.__version===void 0||W===!0,Q=K.dataReady;let he=M(x,oe);Ie(n.TEXTURE_CUBE_MAP,x);let ge;if(le){U&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,oe.width,oe.height);for(let ie=0;ie<6;ie++){ge=de[ie].mipmaps;for(let Pe=0;Pe<ge.length;Pe++){const Te=ge[Pe];x.format!==1023?Ee!==null?U?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,ze,Te.width,Te.height,0,Te.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Te.width,Te.height,Ee,ke,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,ze,Te.width,Te.height,0,Ee,ke,Te.data)}}}else{if(ge=x.mipmaps,U&&ue){ge.length>0&&he++;const ie=ct(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(we){U?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,de[ie].width,de[ie].height,Ee,ke,de[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ze,de[ie].width,de[ie].height,0,Ee,ke,de[ie].data);for(let Pe=0;Pe<ge.length;Pe++){const Lt=ge[Pe].image[ie].image;U?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Lt.width,Lt.height,Ee,ke,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,ze,Lt.width,Lt.height,0,Ee,ke,Lt.data)}}else{U?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ee,ke,de[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ze,Ee,ke,de[ie]);for(let Pe=0;Pe<ge.length;Pe++){const Te=ge[Pe];U?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Ee,ke,Te.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,ze,Ee,ke,Te.image[ie])}}}p(x)&&y(n.TEXTURE_CUBE_MAP),ae.__version=K.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Se(C,x,V,W,K,ae){const ce=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),Y=_(V.internalFormat,ce,Z,V.normalized,V.colorSpace),le=i.get(x),we=i.get(V);if(we.__renderTarget=x,!le.__hasExternalTextures){const de=Math.max(1,x.width>>ae),oe=Math.max(1,x.height>>ae);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,ae,Y,de,oe,x.depth,0,ce,Z,null):t.texImage2D(K,ae,Y,de,oe,0,ce,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),bt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,K,we.__webglTexture,0,ot(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,K,we.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(C,x,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const W=x.depthTexture,K=W&&W.isDepthTexture?W.type:null,ae=S(x.stencilBuffer,K),ce=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(x),ae,x.width,x.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(x),ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,C)}else{const W=x.textures;for(let K=0;K<W.length;K++){const ae=W[K],ce=s.convert(ae.format,ae.colorSpace),Z=s.convert(ae.type),Y=_(ae.internalFormat,ce,Z,ae.normalized,ae.colorSpace);bt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(x),Y,x.width,x.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(x),Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(C,x,V){const W=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(x.depthTexture);if(K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W){if(K.__webglInit===void 0&&(K.__webglInit=!0,x.depthTexture.addEventListener("dispose",E)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,x.depthTexture);const le=s.convert(x.depthTexture.format),we=s.convert(x.depthTexture.type);let de;x.depthTexture.format===1026?de=n.DEPTH_COMPONENT24:x.depthTexture.format===1027&&(de=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,de,x.width,x.height,0,le,we,null)}}else H(x.depthTexture,0);const ae=K.__webglTexture,ce=ot(x),Z=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Y=x.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===1026)bt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,ae,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,ae,0);else if(x.depthTexture.format===1027)bt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,ae,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(C){const x=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const W=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=W}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let W=0;W<6;W++)De(x.__webglFramebuffer[W],C,W);else{const W=C.texture.mipmaps;W&&W.length>0?De(x.__webglFramebuffer[0],C,0):De(x.__webglFramebuffer,C,0)}else if(V){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=n.createRenderbuffer(),at(x.__webglDepthbuffer[W],C,!1);else{const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ae)}}else{const W=C.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),at(x.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(C,x,V){const W=i.get(C);x!==void 0&&Se(W.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ye(C)}function We(C){const x=C.texture,V=i.get(C),W=i.get(x);C.addEventListener("dispose",v);const K=C.textures,ae=C.isWebGLCubeRenderTarget===!0,ce=K.length>1;if(ce||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let Y=0;Y<x.mipmaps.length;Y++)V.__webglFramebuffer[Z][Y]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Z=0,Y=K.length;Z<Y;Z++){const le=i.get(K[Z]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&bt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){const Y=K[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const le=s.convert(Y.format,Y.colorSpace),we=s.convert(Y.type),de=_(Y.internalFormat,le,we,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),oe=ot(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,de,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),at(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)Se(V.__webglFramebuffer[Z][Y],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Y);else Se(V.__webglFramebuffer[Z],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(x)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Z=0,Y=K.length;Z<Y;Z++){const le=K[Z],we=i.get(le);let de=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,we.__webglTexture),Ie(de,le),Se(V.__webglFramebuffer,C,le,n.COLOR_ATTACHMENT0+Z,de,0),p(le)&&y(de)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,W.__webglTexture),Ie(Z,x),x.mipmaps&&x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)Se(V.__webglFramebuffer[Y],C,x,n.COLOR_ATTACHMENT0,Z,Y);else Se(V.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,Z,0);p(x)&&y(Z),t.unbindTexture()}C.depthBuffer&&Ye(C)}function it(C){const x=C.textures;for(let V=0,W=x.length;V<W;V++){const K=x[V];if(p(K)){const ae=T(C),ce=i.get(K).__webglTexture;t.bindTexture(ae,ce),y(ae),t.unbindTexture()}}}const Pt=[],Ft=[];function ht(C){if(C.samples>0){if(bt(C)===!1){const x=C.textures,V=C.width,W=C.height;let K=n.COLOR_BUFFER_BIT;const ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(C),Z=x.length>1;if(Z)for(let le=0;le<x.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const Y=C.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<x.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const we=i.get(x[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,V,W,0,0,V,W,K,n.NEAREST),c===!0&&(Pt.length=0,Ft.length=0,Pt.push(n.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pt.push(ae),Ft.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let le=0;le<x.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const we=i.get(x[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ot(C){return Math.min(r.maxSamples,C.samples)}function bt(C){const x=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function z(C){const x=a.render.frame;u.get(C)!==x&&(u.set(C,x),C.update())}function Zt(C,x){const V=C.colorSpace,W=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==dn&&V!==""&&(et.getTransfer(V)===ft?(W!==1023||K!==1009)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",V)),x}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.getTextureUnits=O,this.setTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=ee,this.setTextureCube=ne,this.rebindTextures=He,this.setupRenderTarget=We,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=bt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function p_(n,e){function t(i,r=""){let s;const a=et.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return s.COMPRESSED_R11_EAC;if(i===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return s.COMPRESSED_RG11_EAC;if(i===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new st({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends Oi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",m=new b_,p={},y=t.getContextAttributes();let T=null,_=null;const S=[],M=[],E=new Ne;let v=null;const w=new sn;w.viewport=new tt;const R=new sn;R.viewport=new tt;const P=[w,R],D=new Ym;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=S[j];return re===void 0&&(re=new uo,S[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=S[j];return re===void 0&&(re=new uo,S[j]=re),re.getGripSpace()},this.getHand=function(j){let re=S[j];return re===void 0&&(re=new uo,S[j]=re),re.getHandSpace()};function I(j){const re=M.indexOf(j.inputSource);if(re===-1)return;const te=S[re];te!==void 0&&(te.update(j.inputSource,j.frame,l||a),te.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",k);for(let j=0;j<S.length;j++){const re=M[j];re!==null&&(M[j]=null,S[j].disconnect(re))}L=null,O=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(T),f=null,h=null,d=null,r=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ve=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?1027:1026,ve=y.stencil?1020:1014);const Se={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Se),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new en(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new _i(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new en(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(j){for(let re=0;re<j.removed.length;re++){const te=j.removed[re],ve=M.indexOf(te);ve>=0&&(M[ve]=null,S[ve].disconnect(te))}for(let re=0;re<j.added.length;re++){const te=j.added[re];let ve=M.indexOf(te);if(ve===-1){for(let Se=0;Se<S.length;Se++)if(Se>=M.length){M.push(te),ve=Se;break}else if(M[Se]===null){M[Se]=te,ve=Se;break}if(ve===-1)break}const Me=S[ve];Me&&Me.connect(te)}}const H=new F,B=new F;function ee(j,re,te){H.setFromMatrixPosition(re.matrixWorld),B.setFromMatrixPosition(te.matrixWorld);const ve=H.distanceTo(B),Me=re.projectionMatrix.elements,Se=te.projectionMatrix.elements,at=Me[14]/(Me[10]-1),De=Me[14]/(Me[10]+1),Ye=(Me[9]+1)/Me[5],He=(Me[9]-1)/Me[5],We=(Me[8]-1)/Me[0],it=(Se[8]+1)/Se[0],Pt=at*We,Ft=at*it,ht=ve/(-We+it),ot=ht*-We;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ot),j.translateZ(ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Me[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const bt=at+ht,z=De+ht,Zt=Pt-ot,ct=Ft+(ve-ot),C=Ye*De/z*bt,x=He*De/z*bt;j.projectionMatrix.makePerspective(Zt,ct,C,x,bt,z),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ne(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let re=j.near,te=j.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(te=m.depthFar)),D.near=R.near=w.near=re,D.far=R.far=w.far=te,(L!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,O=D.far),D.layers.mask=j.layers.mask|6,w.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const ve=j.parent,Me=D.cameras;ne(D,ve);for(let Se=0;Se<Me.length;Se++)ne(Me[Se],ve);Me.length===2?ee(D,w,R):D.projectionMatrix.copy(w.projectionMatrix),se(j,D,ve)};function se(j,re,te){te===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(te.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=tr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Oe=null;function Xe(j,re){if(u=re.getViewerPose(l||a),g=re,u!==null){const te=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ve=!1;te.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let De=0;De<te.length;De++){const Ye=te[De];let He=null;if(f!==null)He=f.getViewport(Ye);else{const it=d.getViewSubImage(h,Ye);He=it.viewport,De===0&&(e.setRenderTargetTextures(_,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(_))}let We=P[De];We===void 0&&(We=new sn,We.layers.enable(De),We.viewport=new tt,P[De]=We),We.matrix.fromArray(Ye.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ye.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(He.x,He.y,He.width,He.height),De===0&&(D.matrix.copy(We.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(We)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=i.getBinding();const De=d.getDepthInformation(te[0]);De&&De.isValid&&De.texture&&m.init(De,r.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let De=0;De<te.length;De++){const Ye=te[De].camera;if(Ye){let He=p[Ye];He||(He=new mu,p[Ye]=He);const We=d.getCameraImage(Ye);He.sourceTexture=We}}}}for(let te=0;te<S.length;te++){const ve=M[te],Me=S[te];ve!==null&&Me!==void 0&&Me.update(ve,re,l||a)}Oe&&Oe(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const Ie=new Pu;Ie.setAnimationLoop(Xe),this.setAnimationLoop=function(j){Oe=j},this.dispose=function(){}}}const __=new Ge,sd=new Ve;sd.set(-1,0,0,0,1,0,0,0,1);function x_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,T,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),T=y.envMap,_=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function y_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){const M=S.program;i.uniformBlockBinding(_,M)}function l(_,S){let M=r[_.id];M===void 0&&(m(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",y));const E=S.program;i.updateUBOMapping(_,E);const v=e.render.frame;s[_.id]!==v&&(h(_),s[_.id]=v)}function u(_){const S=d();_.__bindingPointIndex=S;const M=n.createBuffer(),E=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const S=r[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,w=M.length;v<w;v++){const R=M[v];if(Array.isArray(R))for(let P=0,D=R.length;P<D;P++)f(R[P],v,P,E);else f(R,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,S,M,E){if(b(_,S,M,E)===!0){const v=_.__offset,w=_.value;if(Array.isArray(w)){let R=0;for(let P=0;P<w.length;P++){const D=w[P],L=p(D);g(D,_.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function g(_,S,M){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,M)}function b(_,S,M,E){const v=_.value,w=S+"_"+M;if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{const R=E[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(_){const S=_.uniforms;let M=0;const E=16;for(let w=0,R=S.length;w<R;w++){const P=Array.isArray(S[w])?S[w]:[S[w]];for(let D=0,L=P.length;D<L;D++){const O=P[D],I=Array.isArray(O.value)?O.value:[O.value];for(let N=0,k=I.length;N<k;N++){const H=I[N],B=p(H),ee=M%E,ne=ee%B.boundary,se=ee+ne;M+=ne,se!==0&&E-se<B.storage&&(M+=E-se),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=B.storage}}}const v=M%E;return v>0&&(M+=E-v),_.__size=M,_.__cache={},this}function p(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",_),S}function y(_){const S=_.target;S.removeEventListener("dispose",y);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function T(){for(const _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:c,update:l,dispose:T}}const S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function M_(){return Hn===null&&(Hn=new Gi(S_,16,16,1030,1016),Hn.name="DFG_LUT",Hn.minFilter=1006,Hn.magFilter=1006,Hn.wrapS=1001,Hn.wrapT=1001,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class T_{constructor(e={}){const{canvas:t=Fp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const b=f,m=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),T=new Int32Array(4),_=new F;let S=null,M=null;const E=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,D=null,L=null,O=null,I=null;this._outputColorSpace=Gt;let N=0,k=0,H=null,B=-1,ee=null;const ne=new tt,se=new tt;let Oe=null;const Xe=new _e(0);let Ie=0,j=t.width,re=t.height,te=1,ve=null,Me=null;const Se=new tt(0,0,j,re),at=new tt(0,0,j,re);let De=!1;const Ye=new Oo;let He=!1,We=!1;const it=new Ge,Pt=new F,Ft=new tt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function bt(){return H===null?te:1}let z=i;function Zt(A,G){return t.getContext(A,G)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r185"),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",Zn,!1),z===null){const G="webgl2";if(z=Zt(G,A),z===null)throw Zt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Be("WebGLRenderer: "+A.message),A}let ct,C,x,V,W,K,ae,ce,Z,Y,le,we,de,oe,Ee,ke,ze,U,ue,Q,he,ge,ie;function Pe(){ct=new Mb(z),ct.init(),he=new p_(z,ct),C=new mb(z,ct,e,he),x=new h_(z,ct),C.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),L=z.createFramebuffer(),O=z.createFramebuffer(),I=z.createFramebuffer(),V=new Eb(z),W=new Yv,K=new f_(z,ct,x,W,C,he,V),ae=new Sb(R),ce=new ug(z),ge=new fb(z,ce),Z=new Tb(z,ce,V,ge),Y=new Rb(z,Z,ce,ge,V),U=new Ab(z,C,K),Ee=new gb(W),le=new Jv(R,ae,ct,C,ge,Ee),we=new x_(R,W),de=new e_,oe=new a_(ct),ze=new hb(R,ae,x,Y,g,c),ke=new d_(R,Y,C),ie=new y_(z,V,C,x),ue=new pb(z,ct,V),Q=new wb(z,ct,V),V.programs=le.programs,R.capabilities=C,R.extensions=ct,R.properties=W,R.renderLists=de,R.shadowMap=ke,R.state=x,R.info=V}Pe(),b!==1009&&(w=new Pb(b,t.width,t.height,o,r,s));const Te=new v_(R,z);this.xr=Te,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(j,re,!1))},this.getSize=function(A){return A.set(j,re)},this.setSize=function(A,G,$=!0){if(Te.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,re=G,t.width=Math.floor(A*te),t.height=Math.floor(G*te),$===!0&&(t.style.width=A+"px",t.style.height=G+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(j*te,re*te).floor()},this.setDrawingBufferSize=function(A,G,$){j=A,re=G,te=$,t.width=Math.floor(A*$),t.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(b===1009){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Se)},this.setViewport=function(A,G,$,q){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,G,$,q),x.viewport(ne.copy(Se).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,G,$,q){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,G,$,q),x.scissor(se.copy(at).multiplyScalar(te).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(A){x.setScissorTest(De=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){Me=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let q=0;if(A){let X=!1;if(H!==null){const me=H.texture.format;X=m.has(me)}if(X){const me=H.texture.type,ye=p.has(me),pe=ze.getClearColor(),Ae=ze.getClearAlpha(),Fe=pe.r,qe=pe.g,Ke=pe.b;ye?(y[0]=Fe,y[1]=qe,y[2]=Ke,y[3]=Ae,z.clearBufferuiv(z.COLOR,0,y)):(T[0]=Fe,T[1]=qe,T[2]=Ke,T[3]=Ae,z.clearBufferiv(z.COLOR,0,T))}else q|=z.COLOR_BUFFER_BIT}G&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Zn,!1),ze.dispose(),de.dispose(),oe.dispose(),W.dispose(),ae.dispose(),Y.dispose(),ge.dispose(),ie.dispose(),le.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",yp),Te.removeEventListener("sessionend",Sp),Qi.stop()};function Lt(A){A.preventDefault(),Cs("WebGLRenderer: Context Lost."),P=!0}function Mt(){Cs("WebGLRenderer: Context Restored."),P=!1;const A=V.autoReset,G=ke.enabled,$=ke.autoUpdate,q=ke.needsUpdate,X=ke.type;Pe(),V.autoReset=A,ke.enabled=G,ke.autoUpdate=$,ke.needsUpdate=q,ke.type=X}function Zn(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jn(A){const G=A.target;G.removeEventListener("dispose",Jn),t2(G)}function t2(A){n2(A),W.remove(A)}function n2(A){const G=W.get(A).programs;G!==void 0&&(G.forEach(function($){le.releaseProgram($)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,q,X,me){G===null&&(G=ht);const ye=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=s2(A,G,$,q,X);x.setMaterial(q,ye);let Ae=$.index,Fe=1;if(q.wireframe===!0){if(Ae=Z.getWireframeAttribute($),Ae===void 0)return;Fe=2}const qe=$.drawRange,Ke=$.attributes.position;let Le=qe.start*Fe,vt=(qe.start+qe.count)*Fe;me!==null&&(Le=Math.max(Le,me.start*Fe),vt=Math.min(vt,(me.start+me.count)*Fe)),Ae!==null?(Le=Math.max(Le,0),vt=Math.min(vt,Ae.count)):Ke!=null&&(Le=Math.max(Le,0),vt=Math.min(vt,Ke.count));const kt=vt-Le;if(kt<0||kt===1/0)return;ge.setup(X,q,pe,$,Ae);let Nt,yt=ue;if(Ae!==null&&(Nt=ce.get(Ae),yt=Q,yt.setIndex(Nt)),X.isMesh)q.wireframe===!0?(x.setLineWidth(q.wireframeLinewidth*bt()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(X.isLine){let Qt=q.linewidth;Qt===void 0&&(Qt=1),x.setLineWidth(Qt*bt()),X.isLineSegments?yt.setMode(z.LINES):X.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else X.isPoints?yt.setMode(z.POINTS):X.isSprite&&yt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Qt=X._multiDrawStarts,xe=X._multiDrawCounts,gn=X._multiDrawCount,rt=Ae?ce.get(Ae).bytesPerElement:1,Mn=W.get(q).currentProgram.getUniforms();for(let Yn=0;Yn<gn;Yn++)Mn.setValue(z,"_gl_DrawID",Yn),yt.render(Qt[Yn]/rt,xe[Yn])}else if(X.isInstancedMesh)yt.renderInstances(Le,kt,X.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,xe=Math.min($.instanceCount,Qt);yt.renderInstances(Le,kt,xe)}else yt.render(Le,kt)};function xp(A,G,$){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,no(A,G,$),A.side=0,A.needsUpdate=!0,no(A,G,$),A.side=2):no(A,G,$)}this.compile=function(A,G,$=null){$===null&&($=A),M=oe.get($),M.init(G),v.push(M),$.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),A!==$&&A.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights();const q=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const me=X.material;if(me)if(Array.isArray(me))for(let ye=0;ye<me.length;ye++){const pe=me[ye];xp(pe,$,X),q.add(pe)}else xp(me,$,X),q.add(me)}),M=v.pop(),q},this.compileAsync=function(A,G,$=null){const q=this.compile(A,G,$);return new Promise(X=>{function me(){if(q.forEach(function(ye){W.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){X(A);return}setTimeout(me,10)}ct.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Sl=null;function i2(A){Sl&&Sl(A)}function yp(){Qi.stop()}function Sp(){Qi.start()}const Qi=new Pu;Qi.setAnimationLoop(i2),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(A){Sl=A,Te.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},Te.addEventListener("sessionstart",yp),Te.addEventListener("sessionend",Sp),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,G);const $=Te.enabled===!0&&Te.isPresenting===!0,q=w!==null&&(H===null||$)&&w.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(G),G=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,H),M=oe.get(A,v.length),M.init(G),M.state.textureUnits=K.getTextureUnits(),v.push(M),it.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ye.setFromProjectionMatrix(it,2e3,G.reversedDepth),We=this.localClippingEnabled,He=Ee.init(this.clippingPlanes,We),S=de.get(A,E.length),S.init(),E.push(S),Te.enabled===!0&&Te.isPresenting===!0){const ye=R.xr.getDepthSensingMesh();ye!==null&&Ml(ye,G,-1/0,R.sortObjects)}Ml(A,G,0,R.sortObjects),S.finish(),R.sortObjects===!0&&S.sort(ve,Me,G.reversedDepth),ot=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ot&&ze.addToRenderList(S,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),He===!0&&Ee.beginShadows();const X=M.state.shadowsArray;if(ke.render(X,A,G),He===!0&&Ee.endShadows(),(q&&w.hasRenderPass())===!1){const ye=S.opaque,pe=S.transmissive;if(M.setupLights(),G.isArrayCamera){const Ae=G.cameras;if(pe.length>0)for(let Fe=0,qe=Ae.length;Fe<qe;Fe++){const Ke=Ae[Fe];Tp(ye,pe,A,Ke)}ot&&ze.render(A);for(let Fe=0,qe=Ae.length;Fe<qe;Fe++){const Ke=Ae[Fe];Mp(S,A,Ke,Ke.viewport)}}else pe.length>0&&Tp(ye,pe,A,G),ot&&ze.render(A),Mp(S,A,G)}H!==null&&k===0&&(K.updateMultisampleRenderTarget(H),K.updateRenderTargetMipmap(H)),q&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),ge.resetDefaultState(),B=-1,ee=null,v.pop(),v.length>0?(M=v[v.length-1],K.setTextureUnits(M.state.textureUnits),He===!0&&Ee.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,D!==null&&D.renderEnd()};function Ml(A,G,$,q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)M.pushLightProbeGrid(A);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ye.intersectsSprite(A)){q&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(it);const ye=Y.update(A),pe=A.material;pe.visible&&S.push(A,ye,pe,$,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ye.intersectsObject(A))){const ye=Y.update(A),pe=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ft.copy(ye.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(it)),Array.isArray(pe)){const Ae=ye.groups;for(let Fe=0,qe=Ae.length;Fe<qe;Fe++){const Ke=Ae[Fe],Le=pe[Ke.materialIndex];Le&&Le.visible&&S.push(A,ye,Le,$,Ft.z,Ke)}}else pe.visible&&S.push(A,ye,pe,$,Ft.z,null)}}const me=A.children;for(let ye=0,pe=me.length;ye<pe;ye++)Ml(me[ye],G,$,q)}function Mp(A,G,$,q){const{opaque:X,transmissive:me,transparent:ye}=A;M.setupLightsView($),He===!0&&Ee.setGlobalState(R.clippingPlanes,$),q&&x.viewport(ne.copy(q)),X.length>0&&to(X,G,$),me.length>0&&to(me,G,$),ye.length>0&&to(ye,G,$),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Tp(A,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){const Le=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new en(1,1,{generateMipmaps:!0,type:Le?1016:1009,minFilter:1008,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace})}const me=M.state.transmissionRenderTarget[q.id],ye=q.viewport||ne;me.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(Xe),Ie=R.getClearAlpha(),Ie<1&&R.setClearColor(16777215,.5),R.clear(),ot&&ze.render($);const qe=R.toneMapping;R.toneMapping=0;const Ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),He===!0&&Ee.setGlobalState(R.clippingPlanes,q),to(A,$,q),K.updateMultisampleRenderTarget(me),K.updateRenderTargetMipmap(me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let vt=0,kt=G.length;vt<kt;vt++){const Nt=G[vt],{object:yt,geometry:Qt,material:xe,group:gn}=Nt;if(xe.side===2&&yt.layers.test(q.layers)){const rt=xe.side;xe.side=1,xe.needsUpdate=!0,wp(yt,$,q,Qt,xe,gn),xe.side=rt,xe.needsUpdate=!0,Le=!0}}Le===!0&&(K.updateMultisampleRenderTarget(me),K.updateRenderTargetMipmap(me))}R.setRenderTarget(pe,Ae,Fe),R.setClearColor(Xe,Ie),Ke!==void 0&&(q.viewport=Ke),R.toneMapping=qe}function to(A,G,$){const q=G.isScene===!0?G.overrideMaterial:null;for(let X=0,me=A.length;X<me;X++){const ye=A[X],{object:pe,geometry:Ae,group:Fe}=ye;let qe=ye.material;qe.allowOverride===!0&&q!==null&&(qe=q),pe.layers.test($.layers)&&wp(pe,G,$,Ae,qe,Fe)}}function wp(A,G,$,q,X,me){A.onBeforeRender(R,G,$,q,X,me),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,G,$,q,A,me),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,R.renderBufferDirect($,G,q,X,A,me),X.side=0,X.needsUpdate=!0,R.renderBufferDirect($,G,q,X,A,me),X.side=2):R.renderBufferDirect($,G,q,X,A,me),A.onAfterRender(R,G,$,q,X,me)}function no(A,G,$){G.isScene!==!0&&(G=ht);const q=W.get(A),X=M.state.lights,me=M.state.shadowsArray,ye=X.state.version,pe=le.getParameters(A,X.state,me,G,$,M.state.lightProbeGridArray),Ae=le.getProgramCacheKey(pe);let Fe=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;const qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=ae.get(A.envMap||q.environment,qe),q.envMapRotation=q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",Jn),Fe=new Map,q.programs=Fe);let Ke=Fe.get(Ae);if(Ke!==void 0){if(q.currentProgram===Ke&&q.lightsStateVersion===ye)return Ap(A,pe),Ke}else pe.uniforms=le.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,$,pe),A.onBeforeCompile(pe,R),Ke=le.acquireProgram(pe,Ae),Fe.set(Ae,Ke),q.uniforms=pe.uniforms;const Le=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Le.clippingPlanes=Ee.uniform),Ap(A,pe),q.needsLights=o2(A),q.lightsStateVersion=ye,q.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),q.lightProbeGrid=M.state.lightProbeGridArray.length>0,q.currentProgram=Ke,q.uniformsList=null,Ke}function Ep(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=fa.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ap(A,G){const $=W.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function r2(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(G.matrixWorld);for(let $=0,q=A.length;$<q;$++){const X=A[$];if(X.texture!==null&&X.boundingBox.containsPoint(_))return X}return null}function s2(A,G,$,q,X){G.isScene!==!0&&(G=ht),K.resetTextureUnits();const me=G.fog,ye=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,pe=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:et.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=ae.get(q.envMap||ye,Ae),qe=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!$.morphAttributes.position,vt=!!$.morphAttributes.normal,kt=!!$.morphAttributes.color;let Nt=0;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Nt=R.toneMapping);const yt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qt=yt!==void 0?yt.length:0,xe=W.get(q),gn=M.state.lights;if(He===!0&&(We===!0||A!==ee)){const Tt=A===ee&&q.id===B;Ee.setState(q,A,Tt)}let rt=!1;q.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==gn.state.version||xe.outputColorSpace!==pe||X.isBatchedMesh&&xe.batching===!1||!X.isBatchedMesh&&xe.batching===!0||X.isBatchedMesh&&xe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&xe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&xe.instancing===!1||!X.isInstancedMesh&&xe.instancing===!0||X.isSkinnedMesh&&xe.skinning===!1||!X.isSkinnedMesh&&xe.skinning===!0||X.isInstancedMesh&&xe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&xe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&xe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&xe.instancingMorph===!1&&X.morphTexture!==null||xe.envMap!==Fe||q.fog===!0&&xe.fog!==me||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Ee.numPlanes||xe.numIntersection!==Ee.numIntersection)||xe.vertexAlphas!==qe||xe.vertexTangents!==Ke||xe.morphTargets!==Le||xe.morphNormals!==vt||xe.morphColors!==kt||xe.toneMapping!==Nt||xe.morphTargetsCount!==Qt||!!xe.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,xe.__version=q.version);let Mn=xe.currentProgram;rt===!0&&(Mn=no(q,G,X),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Mn,xe));let Yn=!1,Li=!1,Gr=!1;const St=Mn.getUniforms(),zt=xe.uniforms;if(x.useProgram(Mn.program)&&(Yn=!0,Li=!0,Gr=!0),q.id!==B&&(B=q.id,Li=!0),xe.needsLights){const Tt=r2(M.state.lightProbeGridArray,X);xe.lightProbeGrid!==Tt&&(xe.lightProbeGrid=Tt,Li=!0)}if(Yn||ee!==A){x.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",A.projectionMatrix),St.setValue(z,"viewMatrix",A.matrixWorldInverse);const Ui=St.map.cameraPosition;Ui!==void 0&&Ui.setValue(z,Pt.setFromMatrixPosition(A.matrixWorld)),C.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Li=!0,Gr=!0)}if(xe.needsLights&&(gn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",gn.state.directionalShadowMap,K),gn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",gn.state.spotShadowMap,K),gn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",gn.state.pointShadowMap,K)),X.isSkinnedMesh){St.setOptional(z,X,"bindMatrix"),St.setOptional(z,X,"bindMatrixInverse");const Tt=X.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),St.setValue(z,"boneTexture",Tt.boneTexture,K))}X.isBatchedMesh&&(St.setOptional(z,X,"batchingTexture"),St.setValue(z,"batchingTexture",X._matricesTexture,K),St.setOptional(z,X,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",X._indirectTexture,K),St.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",X._colorsTexture,K));const Ni=$.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&U.update(X,$,Mn),(Li||xe.receiveShadow!==X.receiveShadow)&&(xe.receiveShadow=X.receiveShadow,St.setValue(z,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(zt.envMapIntensity.value=G.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=M_()),Li){if(St.setValue(z,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&a2(zt,Gr),me&&q.fog===!0&&we.refreshFogUniforms(zt,me),we.refreshMaterialUniforms(zt,q,te,re,M.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.lightProbeGrid){const Tt=xe.lightProbeGrid;zt.probesSH.value=Tt.texture,zt.probesMin.value.copy(Tt.boundingBox.min),zt.probesMax.value.copy(Tt.boundingBox.max),zt.probesResolution.value.copy(Tt.resolution)}fa.upload(z,Ep(xe),zt,K)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fa.upload(z,Ep(xe),zt,K),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(z,"center",X.center),St.setValue(z,"modelViewMatrix",X.modelViewMatrix),St.setValue(z,"normalMatrix",X.normalMatrix),St.setValue(z,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){const Tt=q.uniformsGroups;for(let Ui=0,Vr=Tt.length;Ui<Vr;Ui++){const Rp=Tt[Ui];ie.update(Rp,Mn),ie.bind(Rp,Mn)}}return Mn}function a2(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function o2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,G,$){const q=W.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=G,W.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const $=W.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){H=A,N=G,k=$;let q=null,X=!1,me=!1;if(A){const pe=W.get(A);if(pe.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(A.viewport),se.copy(A.scissor),Oe=A.scissorTest,x.viewport(ne),x.scissor(se),x.setScissorTest(Oe),B=-1;return}else if(pe.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(pe.__hasExternalTextures)K.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(pe.__boundDepthTexture!==qe){if(qe!==null&&W.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);const Fe=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?q=Fe[G][$]:q=Fe[G],X=!0):A.samples>0&&K.useMultisampledRTT(A)===!1?q=W.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[$]:q=Fe,ne.copy(A.viewport),se.copy(A.scissor),Oe=A.scissorTest}else ne.copy(Se).multiplyScalar(te).floor(),se.copy(at).multiplyScalar(te).floor(),Oe=De;if($!==0&&(q=L),x.bindFramebuffer(z.FRAMEBUFFER,q)&&x.drawBuffers(A,q),x.viewport(ne),x.scissor(se),x.setScissorTest(Oe),X){const pe=W.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe.__webglTexture,$)}else if(me){const pe=G;for(let Ae=0;Ae<A.textures.length;Ae++){const Fe=W.get(A.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,$,pe)}}else if(A!==null&&$!==0){const pe=W.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,$)}B=-1},this.readRenderTargetPixels=function(A,G,$,q,X,me,ye,pe=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){x.bindFramebuffer(z.FRAMEBUFFER,Ae);try{const Fe=A.textures[pe],qe=Fe.format,Ke=Fe.type;if(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe),!C.textureFormatReadable(qe)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(Ke)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-q&&$>=0&&$<=A.height-X&&z.readPixels(G,$,q,X,he.convert(qe),he.convert(Ke),me)}finally{const Fe=H!==null?W.get(H).__webglFramebuffer:null;x.bindFramebuffer(z.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,q,X,me,ye,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae)if(G>=0&&G<=A.width-q&&$>=0&&$<=A.height-X){x.bindFramebuffer(z.FRAMEBUFFER,Ae);const Fe=A.textures[pe],qe=Fe.format,Ke=Fe.type;if(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe),!C.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(G,$,q,X,he.convert(qe),he.convert(Ke),0);const vt=H!==null?W.get(H).__webglFramebuffer:null;x.bindFramebuffer(z.FRAMEBUFFER,vt);const kt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ip(z,kt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.deleteBuffer(Le),z.deleteSync(kt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,$=0){const q=Math.pow(2,-$),X=Math.floor(A.image.width*q),me=Math.floor(A.image.height*q),ye=G!==null?G.x:0,pe=G!==null?G.y:0;K.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,ye,pe,X,me),x.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,q=null,X=0,me=0){let ye,pe,Ae,Fe,qe,Ke,Le,vt,kt;const Nt=A.isCompressedTexture?A.mipmaps[me]:A.image;if($!==null)ye=$.max.x-$.min.x,pe=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Fe=$.min.x,qe=$.min.y,Ke=$.isBox3?$.min.z:0;else{const zt=Math.pow(2,-X);ye=Math.floor(Nt.width*zt),pe=Math.floor(Nt.height*zt),A.isDataArrayTexture?Ae=Nt.depth:A.isData3DTexture?Ae=Math.floor(Nt.depth*zt):Ae=1,Fe=0,qe=0,Ke=0}q!==null?(Le=q.x,vt=q.y,kt=q.z):(Le=0,vt=0,kt=0);const yt=he.convert(G.format),Qt=he.convert(G.type);let xe;G.isData3DTexture?(K.setTexture3D(G,0),xe=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(K.setTexture2DArray(G,0),xe=z.TEXTURE_2D_ARRAY):(K.setTexture2D(G,0),xe=z.TEXTURE_2D),x.activeTexture(z.TEXTURE0),x.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),x.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),x.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const gn=x.getParameter(z.UNPACK_ROW_LENGTH),rt=x.getParameter(z.UNPACK_IMAGE_HEIGHT),Mn=x.getParameter(z.UNPACK_SKIP_PIXELS),Yn=x.getParameter(z.UNPACK_SKIP_ROWS),Li=x.getParameter(z.UNPACK_SKIP_IMAGES);x.pixelStorei(z.UNPACK_ROW_LENGTH,Nt.width),x.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nt.height),x.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),x.pixelStorei(z.UNPACK_SKIP_ROWS,qe),x.pixelStorei(z.UNPACK_SKIP_IMAGES,Ke);const Gr=A.isDataArrayTexture||A.isData3DTexture,St=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const zt=W.get(A),Ni=W.get(G),Tt=W.get(zt.__renderTarget),Ui=W.get(Ni.__renderTarget);x.bindFramebuffer(z.READ_FRAMEBUFFER,Tt.__webglFramebuffer),x.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Vr=0;Vr<Ae;Vr++)Gr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(A).__webglTexture,X,Ke+Vr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(G).__webglTexture,me,kt+Vr)),z.blitFramebuffer(Fe,qe,ye,pe,Le,vt,ye,pe,z.DEPTH_BUFFER_BIT,z.NEAREST);x.bindFramebuffer(z.READ_FRAMEBUFFER,null),x.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||W.has(A)){const zt=W.get(A),Ni=W.get(G);x.bindFramebuffer(z.READ_FRAMEBUFFER,O),x.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let Tt=0;Tt<Ae;Tt++)Gr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.__webglTexture,X,Ke+Tt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,X),St?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ni.__webglTexture,me,kt+Tt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ni.__webglTexture,me),X!==0?z.blitFramebuffer(Fe,qe,ye,pe,Le,vt,ye,pe,z.COLOR_BUFFER_BIT,z.NEAREST):St?z.copyTexSubImage3D(xe,me,Le,vt,kt+Tt,Fe,qe,ye,pe):z.copyTexSubImage2D(xe,me,Le,vt,Fe,qe,ye,pe);x.bindFramebuffer(z.READ_FRAMEBUFFER,null),x.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else St?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(xe,me,Le,vt,kt,ye,pe,Ae,yt,Qt,Nt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(xe,me,Le,vt,kt,ye,pe,Ae,yt,Nt.data):z.texSubImage3D(xe,me,Le,vt,kt,ye,pe,Ae,yt,Qt,Nt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,Le,vt,ye,pe,yt,Qt,Nt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,Le,vt,Nt.width,Nt.height,yt,Nt.data):z.texSubImage2D(z.TEXTURE_2D,me,Le,vt,ye,pe,yt,Qt,Nt);x.pixelStorei(z.UNPACK_ROW_LENGTH,gn),x.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),x.pixelStorei(z.UNPACK_SKIP_PIXELS,Mn),x.pixelStorei(z.UNPACK_SKIP_ROWS,Yn),x.pixelStorei(z.UNPACK_SKIP_IMAGES,Li),me===0&&G.generateMipmaps&&z.generateMipmap(xe),x.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),x.unbindTexture()},this.resetState=function(){N=0,k=0,H=null,x.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function ad(n){let e=0,t=0,i=0;for(let s=380;s<=780;s+=5){const a=(c,l,u)=>Math.exp(-.5*((s-c)*(s<c?l:u))**2),o=(550/s)**5/Math.expm1(14387770/(s*n));e+=o*(.362*a(442,.0624,.0374)+1.056*a(599.8,.0264,.0323)-.065*a(501.1,.049,.0382)),t+=o*(.821*a(568.8,.0213,.0247)+.286*a(530.9,.0613,.0322)),i+=o*(1.217*a(437,.0845,.0278)+.681*a(459,.0385,.0725))}const r=new _e(Math.max(0,3.2406*e-1.5372*t-.4986*i),Math.max(0,-.9689*e+1.8758*t+.0415*i),Math.max(0,.0557*e-.204*t+1.057*i));return r.multiplyScalar(1/Math.max(r.r,r.g,r.b))}function od(n,e,t){if(n<=0||e<=0||t>=n+e)return 1;if(t<=Math.abs(n-e))return Math.max(0,1-(e/n)**2);const i=n*n,r=e*e,s=t*t,a=l=>Math.acos(Math.max(-1,Math.min(1,l))),o=i*a((s+i-r)/(2*n*t))+r*a((s+r-i)/(2*e*t)),c=.5*Math.sqrt(Math.max(0,4*s*i-(s+i-r)**2));return Math.max(0,1-(o-c)/(Math.PI*i))}function w_(n,e,t,i){const r=n.dot(t);if(r<=0)return 1;const s=n.lengthSq(),a=Math.asin(Math.min(1,e/Math.sqrt(s))),o=Math.sqrt(Math.max(0,s-r*r));return od(i,a,Math.atan2(o,r))}function E_(n,e,t,i,r){n.updateWorldMatrix(!0,!0);const s=new F,a=new Set;n.traverseVisible(o=>{if(!(o instanceof nt))return;const c=o.geometry.getAttribute("position"),l=new Uint8Array(c.count);for(let u=0;u<l.length;u++)s.fromBufferAttribute(c,u).applyMatrix4(o.matrixWorld),s.subVectors(e,s),l[u]=Math.round(255*w_(s,t,i,r));o.geometry.setAttribute("solarExposure",new Ut(l,1,!0));for(const u of Array.isArray(o.material)?o.material:[o.material])u instanceof ss&&a.add(u)});for(const o of a)o.onBeforeCompile=c=>{c.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),c.fragmentShader=`varying float vSolarExposure;
`+c.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},o.needsUpdate=!0}function A_(n,e,t,i,r,s,a){const o=new Qo(64,{type:1016}),c=new Au(s,a,o),l=e.background,u=e.backgroundIntensity,d=new Map;try{e.background=r,e.backgroundIntensity=.8,c.position.copy(i),c.update(n,e),t.traverse(h=>{if(h instanceof nt)for(const f of Array.isArray(h.material)?h.material:[h.material])f instanceof ss&&d.set(f,f.envMap)});for(const h of d.keys())h.envMap=o.texture,h.needsUpdate=!0}catch(h){throw o.dispose(),h}finally{e.background=l,e.backgroundIntensity=u}return()=>{for(const[h,f]of d)h.envMap=f,h.needsUpdate=!0;o.dispose()}}const R_={GateScramblers:"#e7cb83",WeaponsSystems:"#f6a78e",Deflectors:"#72d0b4",EnergyShields:"#89c9ff",EnergyFieldModules:"#afa1ff",PlasmaModules:"#f3a1e1",Metals:"#ffcc72",Volatiles:"#82eaff",Fissiles:"#c4f15a",Crystals:"#e0b1ff"},C_={Armory:"#cb7759",Foundry:"#8fb3a8",Assembler:"#c8a7c7",Shipyard:"#faf3ec",Mine:"#44989f",Refinery:"#de912f",Extractor:"#ad75d0",Harvester:"#839828",Artillery:"#ec8aa6",Gate:"#d8bd82",ShieldGenerator:"#59bbf3"},cd="#869199",P_="#bbbbb4",D_=["#438dff","#ff514a","#0dce84","#fa47b3","#1aea00","#00ffb6","#d04eff","#00b600","#ff82ff","#9c9cff","#b6eab6","#ffb6b6","#00d0d0","#00b69c","#82d01a","#68ff68","#9cd082","#689cd0","#b6d0ff","#ff8268","#82b668","#ff4eea","#d082ff","#d09c82","#4eead0","#ffd0ea","#b69cd0","#9c9c68","#ead000","#ea6800","#b69c00","#4e9c68","#b6829c","#00ea82","#ea6882","#eab682","#8282ea","#ff9cd0","#d068b6","#eab634","#00b668","#00d000","#00ffff","#ea82d0","#ff9c4e","#82b600","#d0d09c","#82d0b6","#82d0ea","#68b6b6","#9cb6ff","#ffd0b6","#82ea9c","#9cea00","#ff9c9c","#b68234","#ffb6ea","#b6d000","#b668ff","#d09cff","#b6b668","#d082b6","#009cea","#ff68d0","#ff8200","#d0d068","#00d0ff","#00b6d0","#d068ea","#9c82b6","#689cff","#ff9cff"];function Dn(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}function $t(n){let e=n>>>0;return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function rc(n){const e=Object.values(n).filter(i=>typeof i=="number");return Object.entries(n).filter(([i,r])=>e.indexOf(+i)===-1).map(([i,r])=>r)}function ld(n,e="|"){return n.map(t=>md(t)).join(e)}function sc(n,e){return typeof e=="bigint"?e.toString():e}class F_{constructor(e){this._getter=e,this._value=void 0}get value(){const e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}}function ac(n){return new F_(n)}function I_(n){return n==null}function oc(n){const e=n.startsWith("^")?1:0,t=n.endsWith("$")?n.length-1:n.length;return n.slice(e,t)}function L_(n,e){const t=n/e,i=Math.round(t),r=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<r?0:t-i}function Si(n,e,t){Object.defineProperty(n,e,{value:t,writable:!0,enumerable:!0,configurable:!0})}function ud(n){const e=Object.getOwnPropertyDescriptor(n,"shape");return e?.get?e.get.raw:e?.value}function ci(n){return ud(n._zod.def)??n._zod.def.shape}function dd(n,e,t){Object.defineProperty(n,e,{get(){const i=t();return Si(this,e,i),i},enumerable:!0,configurable:!0})}function hd(n,e,t){e in n?Si(n,e,t):n[e]=t}function qi(n,e,t,i){const r=ci(e);for(const s of t){const a=Object.getOwnPropertyDescriptor(r,s);a.enumerable&&(a.get?dd(n,s,()=>{const o=e._zod.def.shape[s];return i?i(o,s):o}):hd(n,s,i?i(a.value,s):a.value))}}function N_(n,e){for(const t of Reflect.ownKeys(e)){const i=Object.getOwnPropertyDescriptor(e,t);i.enumerable&&(i.get?dd(n,t,()=>e[t]):hd(n,t,i.value))}}function pn(...n){const e={};for(const t of n){const i=Object.getOwnPropertyDescriptors(t);Object.assign(e,i)}return Object.defineProperties({},e)}function U_(n){return JSON.stringify(n)}function O_(n){return n.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const fd="captureStackTrace"in Error?Error.captureStackTrace:(...n)=>{};function ma(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const k_=ac(()=>{if(_n.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const n=Function;return new n(""),!0}catch{return!1}});function Pr(n){if(ma(n)===!1)return!1;const e=n.constructor;if(e===void 0||typeof e!="function")return!0;const t=e.prototype;return!(ma(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function pd(n){return Pr(n)?{...n}:Array.isArray(n)?[...n]:n instanceof Map?new Map(n):n instanceof Set?new Set(n):n}const z_=new Set(["string","number","symbol"]);function Dr(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Mi(n,e,t){const i=new n._zod.constr(e??n._zod.def);return(!e||t?.parent)&&(i._zod.parent=n),i}function Ce(n){const e=n;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function md(n){return typeof n=="bigint"?n.toString()+"n":typeof n=="string"?`"${n}"`:`${n}`}function B_(n){return Object.keys(n).filter(e=>n[e]._zod.optin!==void 0&&n[e]._zod.optout==="optional")}const gd={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},G_={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function V_(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return qi(s,n,ga(n,e)),Mi(n,pn(t,{shape:s,checks:[]}))}function ga(n,e){const t=ci(n),i=[];for(const r of Reflect.ownKeys(e)){if(!Object.getOwnPropertyDescriptor(t,r)?.enumerable)throw new Error(`Unrecognized key: "${String(r)}"`);e[r]&&i.push(r)}return i}function H_(n,e){const t=n._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(ga(n,e)),a={};return qi(a,n,Reflect.ownKeys(ci(n)).filter(o=>!s.has(o))),Mi(n,pn(t,{shape:a,checks:[]}))}function W_(n,e){if(!Pr(e))throw new Error("Invalid input to extend: expected a plain object");const t=n._zod.def.checks;if(t&&t.length>0){const r=ci(n);for(const s of Reflect.ownKeys(e))if(Object.getOwnPropertyDescriptor(r,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Mi(n,pn(n._zod.def,{shape:bd(n,e)}))}function bd(n,e){const t={};return qi(t,n,Reflect.ownKeys(ci(n))),N_(t,e),t}function q_(n,e){if(!Pr(e))throw new Error("Invalid input to safeExtend: expected a plain object");return Mi(n,pn(n._zod.def,{shape:bd(n,e)}))}function X_(n,e){if(!e?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(n._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};qi(t,n,Reflect.ownKeys(ci(n))),qi(t,e,Reflect.ownKeys(ci(e)));const i=pn(n._zod.def,{shape:t,get catchall(){return e._zod.def.catchall},checks:e._zod.def.checks??[]});return Mi(n,i)}function vd(n,e,t,i="partial"){const s=e._zod.def.checks;if(s&&s.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);const o=t?new Set(ga(e,t)):void 0,c={};return qi(c,e,Reflect.ownKeys(ci(e)),n&&((l,u)=>o&&!o.has(u)?l:new n({type:"optional",innerType:l}))),Mi(e,pn(e._zod.def,{shape:c,checks:[]}))}function $_(n,e,t){const i=t?new Set(ga(e,t)):void 0,r={};return qi(r,e,Reflect.ownKeys(ci(e)),(s,a)=>i&&!i.has(a)?s:new n({type:"nonoptional",innerType:s})),Mi(e,pn(e._zod.def,{shape:r}))}function Fn(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue!==!0)return!0;return!1}function j_(n,e=0){if(n.aborted===!0)return!0;for(let t=e;t<n.issues.length;t++)if(n.issues[t]?.continue===!1)return!0;return!1}function Ti(n,e){return e.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(n),t})}function fs(n){return typeof n=="string"?n:n?.message}function _d(n){const e=[];for(const t of n??[]){const i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;const r=i.maximum??i.length??i.size;r>=0&&e.push([r,t])}return e}function cc(n,e,t){var i;for(let r=e;r<n.length;r++)(i=n[r]).schema??(i.schema=t)}function wi(n,e,t){var i;const r=n.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(i=n).schema??(i.schema=n.inst):n.schema=n.inst);const s=n.schema!==n.inst?n.schema?._zod.def?.error:void 0,a=n.message?n.message:fs(n.inst?._zod.def?.error?.(n))??fs(s?.(n))??fs(e?.error?.(n))??fs(t.customError?.(n))??fs(t.localeError?.(n))??"Invalid input",o={};for(const c of Object.keys(n))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(o[c]=n[c]);return o.path??(o.path=[]),o.message=a,e?.reportInput&&(o.input=n.input),o}const K_=/[\uD800-\uDBFF]/;function lc(n){const e=n.length;if(!K_.test(n))return e;let t=e;for(let i=0;i<e-1;i++)(n.charCodeAt(i)&64512)===55296&&(n.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function uc(n){return Array.isArray(n)?"array":typeof n=="string"?"string":"unknown"}function Z_(n){const e=typeof n;switch(e){case"number":return Number.isNaN(n)?"nan":"number";case"object":{if(n===null)return"null";if(Array.isArray(n))return"array";const t=n;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return e}function ps(...n){const[e,t,i]=n;return typeof e=="string"?{message:e,code:"custom",input:t,inst:i}:{...e}}function J_(n,e){for(const t in e){const i=Object.getOwnPropertyDescriptor(e,t);i.get?Object.defineProperty(n,t,{...i,enumerable:!1}):Y_(n,t,i.value)}}function Ei(n,e,t,i=!0){return Object.defineProperty(n,e,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function xd(n,e,t){return Ei(n,e,t,!1)}function yd(n,e){for(const t in n){const i=n[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){return Ei(this,t,i(this))},set(r){Ei(this,t,r)}})}return e}function Y_(n,e,t){Object.defineProperty(n,e,{configurable:!0,get(){return this==null?t:Ei(this,e,t.bind(this))},set(i){Ei(this,e,i)}})}function Q_(n,e){const t=Object.getPrototypeOf(n);return e in t?void 0:t}let dc,Ai=!1;const ex={configurable:!0,get(){Ai=!0}};function dt(n,e,t){const i=Object.getPrototypeOf(n._zod);if(e in i&&dc!==n._zod){dc=void 0;return}dc=n._zod,Object.defineProperty(i,e,{configurable:!0,get(){Object.defineProperty(this,e,ex);const r=Ai;Ai=!1;try{const s=t(this);return Ai?delete this[e]:Object.defineProperty(this,e,{configurable:!0,writable:!0,value:s}),Ai=Ai||r,s}catch(s){throw delete this[e],Ai=Ai||r,s}},set(r){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:r})}})}function tx(n,e,t,i){const r=Q_(n,e);r&&Object.defineProperty(r,e,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,e,s),s.value=t(this),Object.defineProperty(this,e,s),s.value},set(s){Object.defineProperty(this,e,{configurable:!0,writable:!0,enumerable:i,value:s})}})}const nx="~constantCatch";function ix(n){const e=()=>n;return e[nx]=!0,e}var Sd;const hc={value:void 0,enumerable:!1};let Md="captureStackTrace"in Error?Error:null;function rx(n){const e=Md;if(e){const t=e.stackTraceLimit;if(typeof t=="number"){try{e.stackTraceLimit=0}catch{return Md=null,new n}try{return new n}finally{e.stackTraceLimit=t}}}return new n}function J(n,e,t,i){const r={};function s(h){this.def=h,this.constr=d,this.traits=new Set}s.prototype=r;const a=t,o=a&&new WeakSet;function c(h,f){if(h._zod){if(h._zod.traits.has(n))return}else{hc.value=new s(f);try{Object.defineProperty(h,"_zod",hc)}finally{hc.value=void 0}}if(h._zod.traits.add(n),e(h,f),o){const b=Object.getPrototypeOf(h),m=h._zod.constr.prototype;let p=b;for(;p&&p!==m;)p=Object.getPrototypeOf(p);const y=p??b;o.has(y)||(o.add(y),J_(y,a))}const g=d.prototype;for(const b in g)Object.prototype.hasOwnProperty.call(g,b)&&(b in h||(h[b]=g[b].bind(h)))}const l=i?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:n});function d(h){const f=i?.Parent?rx(u):this;c(f,h);const g=f._zod.deferred;if(g){for(const m of g)m();f._zod.deferred=void 0}const b=globalThis.__zod_globalConfig?.postProcessor;return b&&b(f),f}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:h=>i?.Parent&&h instanceof i.Parent?!0:h?._zod?.traits?.has(n)}),Object.defineProperty(d,"name",{value:n}),d}class Xi extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Td extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}(Sd=globalThis).__zod_globalConfig??(Sd.__zod_globalConfig={});const _n=globalThis.__zod_globalConfig;function Wn(n){return n&&Object.assign(_n,n),_n}function sx(){const n=this._zod;return n.message??(n.message=JSON.stringify(n.def,sc,2)),n.message}function ax(n){this._zod.message=n}const ox={get:sx,set:ax,enumerable:!0,configurable:!0},fc={value:void 0,enumerable:!1},wd=new WeakSet([Object.prototype,Error.prototype]),cx=J("$ZodError",(n,e)=>{n.name="$ZodError",fc.value=e,Object.defineProperty(n,"issues",fc),fc.value=void 0,Object.defineProperty(n,"message",ox);const t=Object.getPrototypeOf(n);wd.has(t)||(wd.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))});function lx(n,e,t){return Object.prototype.hasOwnProperty.call(n,e)||(e==="__proto__"?Object.defineProperty(n,e,{value:t(),writable:!0,enumerable:!0,configurable:!0}):n[e]=t()),n[e]}function ux(n,e=t=>t.message){const t={},i=[];for(const r of n.issues)r.path.length>0?lx(t,r.path[0],()=>[]).push(e(r)):i.push(e(r));return{formErrors:i,fieldErrors:t}}function dx(n,e=t=>t.message){const t={_errors:[]},i=(r,s=[])=>{for(const a of r.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(o=>i({issues:o},[...s,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...s,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...s,...a.path]);else{const o=[...s,...a.path];if(o.length===0)t._errors.push(e(a));else{let c=t,l=0;for(;l<o.length;){const u=o[l],d=l===o.length-1;if(u==="_errors"){d&&c._errors.push(e(a)),l++;continue}Object.prototype.hasOwnProperty.call(c,u)||Object.defineProperty(c,u,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const h=c[u];d&&h._errors.push(e(a)),c=h,l++}}}};return i(n),t}function ba(n,e){return{callee:e?.callee??n,Err:e?.Err}}const pc=n=>{const e=(t,i,r,s)=>{const a=r?{...r,async:!1}:{async:!1},o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise)throw new Xi;if(o.issues.length){const c=new(s?.Err??n)(o.issues.map(l=>wi(l,a,Wn())));throw fd(c,s?.callee??e),c}return o.value};return e},mc=n=>{const e=async(t,i,r,s)=>{const a=r?{...r,async:!0}:{async:!0};let o=t._zod.run({value:i,issues:[]},a);if(o instanceof Promise&&(o=await o),o.issues.length){const c=new(s?.Err??n)(o.issues.map(l=>wi(l,a,Wn())));throw fd(c,s?.callee??e),c}return o.value};return e},gc=n=>(e,t,i)=>{const r=i?{...i,async:!1}:{async:!1},s=e._zod.run({value:t,issues:[]},r);if(s instanceof Promise)throw new Xi;return s.issues.length?Ed(n,s.issues,r):{success:!0,data:s.value}};function Ed(n,e,t){let i;return{success:!1,get error(){return i||(i=new n(e.map(r=>wi(r,t,Wn()))),e=void 0,t=void 0),i},set error(r){i=r,e=void 0,t=void 0}}}const bc=n=>async(e,t,i)=>{const r=i?{...i,async:!0}:{async:!0};let s=e._zod.run({value:t,issues:[]},r);return s instanceof Promise&&(s=await s),s.issues.length?Ed(n,s.issues,r):{success:!0,data:s.value}},hx=Symbol.for("zod.compile.invalid"),fx=Symbol.for("zod.compile.fallback"),px=((n,e,t)=>{const i=n._zod.bag.validator;if(i!==void 0){if(i(e)!==hx)return!0;if(i.definite===!0&&t===void 0)return!1}return mx(n,e,t)});function mx(n,e,t){const i=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=n._zod.bag.fallbackRun;let s;if(r?(i[fx]=!0,s=r({value:e,issues:[]},i)):s=n._zod.run({value:e,issues:[]},i),s instanceof Promise)throw new Xi;return s.issues.length===0}const gx=async(n,e,t)=>{const i=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let r=n._zod.run({value:e,issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},bx=n=>{const e=pc(n),t=(i,r,s,a)=>{const o=s?{...s,direction:"backward"}:{direction:"backward"};return e(i,r,o,ba(t,a))};return t},vx=n=>{const e=pc(n),t=(i,r,s,a)=>e(i,r,s,ba(t,a));return t},_x=n=>{const e=mc(n),t=async(i,r,s,a)=>{const o=s?{...s,direction:"backward"}:{direction:"backward"};return await e(i,r,o,ba(t,a))};return t},xx=n=>{const e=mc(n),t=async(i,r,s,a)=>await e(i,r,s,ba(t,a));return t},yx=n=>(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return gc(n)(e,t,r)},Sx=n=>(e,t,i)=>gc(n)(e,t,i),Mx=n=>async(e,t,i)=>{const r=i?{...i,direction:"backward"}:{direction:"backward"};return bc(n)(e,t,r)},Tx=n=>async(e,t,i)=>bc(n)(e,t,i),wx=/^[cC][0-9a-z]{6,}$/,Ex=/^[0-9a-z]+$/,Ax=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Rx=/^[0-9a-vA-V]{20}$/,Cx=/^[A-Za-z0-9]{27}$/,Px=/^[a-zA-Z0-9_-]{21}$/;function Dx(n){return new RegExp(`^[a-zA-Z0-9_-]{${n}}$`)}const Fx=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Ix=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Ad=n=>n?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${n}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Lx=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Nx="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Ux(){return new RegExp(Nx,"u")}const Ox=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,kx=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,zx=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Bx=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Gx=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Vx=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Hx=/^https?$/,Wx=/^\+[1-9]\d{6,14}$/,Rd="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function qx(n){return new RegExp(`^${n}$`)}const Xx=qx(Rd);function vc(n){const e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof n.precision=="number"?n.precision===-1?`${e}`:n.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${n.precision}}`:n.seconds?`${e}:[0-5]\\d(?:\\.\\d+)?`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function $x(n){return new RegExp(`^${vc(n)}$`)}function jx(n){const e=["Z"];n.offset&&e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${vc({precision:n.precision,seconds:!0})}(?:${e.join("|")})`,i=n.local?`${t}|${vc({precision:n.precision})}`:t;return new RegExp(`^${Rd}T(?:${i})$`)}const Kx=/^[\s\S]{0,}$/,Zx=/^-?\d+$/,_c=/^-?\d+(?:\.\d+)?$/,Jx=/^(?:true|false)$/i,Yx=/^[^A-Z]*$/,Qx=/^[^a-z]*$/,cn=J("$ZodCheck",(n,e)=>{var t;n._zod??(n._zod={}),n._zod.def=e,(t=n._zod).onattach??(t.onattach=[])}),xc=n=>{const e=n.value;return!I_(e)&&e.length!==void 0},va={number:"number",bigint:"bigint",object:"date"},Cd=J("$ZodCheckLessThan",(n,e)=>{cn.init(n,e);const t=va[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value<=e.value:i.value<e.value)||i.issues.push({origin:va[typeof i.value]??t,code:"too_big",maximum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),Pd=J("$ZodCheckGreaterThan",(n,e)=>{cn.init(n,e);const t=va[typeof e.value];n._zod.check=i=>{(e.inclusive?i.value>=e.value:i.value>e.value)||i.issues.push({origin:va[typeof i.value]??t,code:"too_small",minimum:typeof e.value=="object"?e.value.getTime():e.value,input:i.value,inclusive:e.inclusive,inst:n,continue:!e.abort})}}),ey=J("$ZodCheckMultipleOf",(n,e)=>{cn.init(n,e),n._zod.check=t=>{if(typeof t.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?e.value!==BigInt(0)&&t.value%e.value===BigInt(0):L_(t.value,e.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:e.value,input:t.value,inst:n,continue:!e.abort})}}),ty=J("$ZodCheckNumberFormat",(n,e)=>{cn.init(n,e),e.format=e.format||"float64";const t=e.format?.includes("int"),i=t?"int":"number",[r,s]=gd[e.format];n._zod.check=a=>{const o=a.value;if(t){if(!Number.isInteger(o)){a.issues.push({expected:i,format:e.format,code:"invalid_type",continue:!1,input:o,inst:n});return}if(!Number.isSafeInteger(o)){o>0?a.issues.push({input:o,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort}):a.issues.push({input:o,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:n,origin:i,inclusive:!0,continue:!e.abort});return}}o<r&&a.issues.push({origin:"number",input:o,code:"too_small",minimum:r,inclusive:!0,inst:n,continue:!e.abort}),o>s&&a.issues.push({origin:"number",input:o,code:"too_big",maximum:s,inclusive:!0,inst:n,continue:!e.abort})}}),ny=J("$ZodCheckMaxLength",(n,e)=>{var t;cn.init(n,e),(t=n._zod.def).when??(t.when=xc),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>e.maximum?lc(r):s)<=e.maximum)return;const o=uc(r);i.issues.push({origin:o,code:"too_big",maximum:e.maximum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),iy=J("$ZodCheckMinLength",(n,e)=>{var t;cn.init(n,e),(t=n._zod.def).when??(t.when=xc),n._zod.check=i=>{const r=i.value,s=r.length;if((typeof r=="string"&&s>=e.minimum&&s<e.minimum*2?lc(r):s)>=e.minimum)return;const o=uc(r);i.issues.push({origin:o,code:"too_small",minimum:e.minimum,inclusive:!0,input:r,inst:n,continue:!e.abort})}}),ry=J("$ZodCheckLengthEquals",(n,e)=>{var t;cn.init(n,e),(t=n._zod.def).when??(t.when=xc),n._zod.check=i=>{const r=i.value,s=r.length,a=typeof r=="string"&&s>=e.length&&s<=e.length*2?lc(r):s;if(a===e.length)return;const o=uc(r),c=a>e.length;i.issues.push({origin:o,...c?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:i.value,inst:n,continue:!e.abort})}}),_a=J("$ZodCheckStringFormat",(n,e)=>{var t,i;cn.init(n,e),e.pattern?(t=n._zod).check??(t.check=r=>{e.pattern.lastIndex=0,!e.pattern.test(r.value)&&r.issues.push({origin:"string",code:"invalid_format",format:e.format,input:r.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:n,continue:!e.abort})}):(i=n._zod).check??(i.check=()=>{})}),sy=J("$ZodCheckRegex",(n,e)=>{_a.init(n,e),n._zod.check=t=>{e.pattern.lastIndex=0,!e.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:e.pattern.toString(),inst:n,continue:!e.abort})}}),ay=J("$ZodCheckLowerCase",(n,e)=>{e.pattern??(e.pattern=Yx),_a.init(n,e)}),oy=J("$ZodCheckUpperCase",(n,e)=>{e.pattern??(e.pattern=Qx),_a.init(n,e)}),cy=J("$ZodCheckIncludes",(n,e)=>{cn.init(n,e);const t=Dr(e.includes),i=new RegExp(typeof e.position=="number"?`^.{${e.position},}${t}`:t);e.pattern=i,n._zod.check=r=>{r.value.includes(e.includes,e.position)||r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:r.value,inst:n,continue:!e.abort})}}),ly=J("$ZodCheckStartsWith",(n,e)=>{cn.init(n,e);const t=new RegExp(`^${Dr(e.prefix)}.*`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.startsWith(e.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:i.value,inst:n,continue:!e.abort})}}),uy=J("$ZodCheckEndsWith",(n,e)=>{cn.init(n,e);const t=new RegExp(`.*${Dr(e.suffix)}$`);e.pattern??(e.pattern=t),n._zod.check=i=>{i.value.endsWith(e.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:i.value,inst:n,continue:!e.abort})}}),dy=J("$ZodCheckOverwrite",(n,e)=>{cn.init(n,e),n._zod.check=t=>{t.value=e.tx(t.value)}});class hy{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{this.indent-=1}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}const i=e.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),s=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*2)+a);for(const a of s)this.content.push(a)}compile(){const e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const fy={major:4,minor:6,patch:7},Et=J("$ZodType",(n,e)=>{var t;n??(n={}),n._zod.def=e,n._zod.bag=n._zod.bag||{},n._zod.version=fy;const i=n._zod.def.checks,r=n._zod.traits.has("$ZodCheck")?[n,...i??[]]:i?.length?[...i]:[];for(const s of r)for(const a of s._zod.onattach)a(n);if(r.length===0)(t=n._zod).deferred??(t.deferred=[]),n._zod.deferred?.push(()=>{n._zod.run=n._zod.parse});else{const s=(o,c,l)=>{if(o.memo)return o;let u=Fn(o),d;for(const h of c){if(h._zod.def.when){if(j_(o)||!h._zod.def.when(o))continue}else if(u)continue;const f=o.issues.length,g=h._zod.check(o);if(g instanceof Promise&&l?.async===!1)throw new Xi;if(d||g instanceof Promise)d=(d??Promise.resolve()).then(async()=>{await g,o.issues.length!==f&&(cc(o.issues,f,n),u||(u=Fn(o,f)))});else{if(o.issues.length===f)continue;cc(o.issues,f,n),u||(u=Fn(o,f))}}return d?d.then(()=>o):o},a=(o,c,l)=>{if(Fn(o))return o.aborted=!0,o;const u=s(c,r,l);if(u instanceof Promise){if(l.async===!1)throw new Xi;return u.then(d=>n._zod.parse(d,l))}return n._zod.parse(u,l)};n._zod.run=(o,c)=>{if(c.skipChecks)return n._zod.parse(o,c);if(c.direction==="backward"){const u=n._zod.parse({value:o.value,issues:[]},{...c,skipChecks:!0});return u instanceof Promise?u.then(d=>a(d,o,c)):a(u,o,c)}const l=n._zod.parse(o,c);if(l instanceof Promise){if(c.async===!1)throw new Xi;return l.then(u=>s(u,r,c))}return s(l,r,c)}}},{get"~standard"(){return xd(this,"~standard",Fd(this))},set"~standard"(n){Ei(this,"~standard",n)}}),Dd=(n,e)=>n.issues.length?{issues:n.issues.map(t=>wi(t,e,Wn()))}:{value:n.value};async function py(n,e){const t={async:!0};return Dd(await n._zod.run({value:e,issues:[]},t),t)}function Fd(n){return{validate:e=>{const t={async:!1};try{const i=n._zod.run({value:e,issues:[]},t);if(!(i instanceof Promise))return Dd(i,t)}catch{}return py(n,e)},vendor:"zod",version:1}}const yc=J("$ZodString",(n,e)=>{Et.init(n,e),n._zod.pattern=e.pattern??Kx,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:n}),t}}),Rt=J("$ZodStringFormat",(n,e)=>{_a.init(n,e),yc.init(n,e)}),my=J("$ZodGUID",(n,e)=>{e.pattern??(e.pattern=Ix),Rt.init(n,e)}),gy=J("$ZodUUID",(n,e)=>{if(e.version){const i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(i===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=Ad(i))}else e.pattern??(e.pattern=Ad());Rt.init(n,e)}),by=J("$ZodEmail",(n,e)=>{e.pattern??(e.pattern=Lx),Rt.init(n,e)}),Id=1,xa=2;function Ld(n){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(n):(new URL(n),!0)}catch{return!1}}function vy(n,e){return!("normalize"in e)&&!("hostname"in e)&&!("protocol"in e)?Ld(n)||xa:_y(n,e)}function _y(n,e){if(!e.normalize&&e.protocol?.source===Hx.source&&!/^https?:\/\//i.test(n))return Id;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(n)??xa}return new URL(n)}catch{return xa}}const xy=/[\t\n\r]/g;function Nd(n){return n.replace(xy,"")}function yy(n,e){return e.lastIndex=0,e.test(n.hostname)}function Sy(n,e){return e.lastIndex=0,e.test(n.protocol.endsWith(":")?n.protocol.slice(0,-1):n.protocol)}const My=J("$ZodURL",(n,e)=>{Rt.init(n,e),n._zod.check=t=>{try{const i=t.value.trim(),r=vy(i,e);if(r===Id){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:n,continue:!e.abort});return}if(r===xa){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort});return}if(r===!0){t.value=Nd(i);return}e.hostname&&!yy(r,e.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:e.hostname.source,input:t.value,inst:n,continue:!e.abort}),e.protocol&&!Sy(r,e.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:t.value,inst:n,continue:!e.abort}),t.value=e.normalize?r.href:Nd(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:n,continue:!e.abort})}}}),Ty=J("$ZodEmoji",(n,e)=>{e.pattern??(e.pattern=Ux()),Rt.init(n,e)}),wy=J("$ZodNanoID",(n,e)=>{if(e.length!==void 0&&(!Number.isInteger(e.length)||e.length<1))throw new Error(`Invalid nanoid length: ${e.length}`);e.pattern??(e.pattern=e.length===void 0?Px:Dx(e.length)),Rt.init(n,e)}),Ey=J("$ZodCUID",(n,e)=>{e.pattern??(e.pattern=wx),Rt.init(n,e)}),Ay=J("$ZodCUID2",(n,e)=>{e.pattern??(e.pattern=Ex),Rt.init(n,e)}),Ry=J("$ZodULID",(n,e)=>{e.pattern??(e.pattern=Ax),Rt.init(n,e)}),Cy=J("$ZodXID",(n,e)=>{e.pattern??(e.pattern=Rx),Rt.init(n,e)}),Py=J("$ZodKSUID",(n,e)=>{e.pattern??(e.pattern=Cx),Rt.init(n,e)}),Dy=J("$ZodISODateTime",(n,e)=>{e.pattern??(e.pattern=jx(e)),Rt.init(n,e)}),Fy=J("$ZodISODate",(n,e)=>{e.pattern??(e.pattern=Xx),Rt.init(n,e)}),Iy=J("$ZodISOTime",(n,e)=>{e.pattern??(e.pattern=$x(e)),Rt.init(n,e)}),Ly=J("$ZodISODuration",(n,e)=>{e.pattern??(e.pattern=Fx),Rt.init(n,e)}),Ny=J("$ZodIPv4",(n,e)=>{e.pattern??(e.pattern=Ox),Rt.init(n,e)}),Uy=/^[0-9a-fA-F:.]+$/;function Ud(n){return Uy.test(n)?Ld(`http://[${n}]`):!1}const Oy=J("$ZodIPv6",(n,e)=>{e.pattern??(e.pattern=kx),Rt.init(n,e),n._zod.check=t=>{Ud(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:n,continue:!e.abort})}}),ky=J("$ZodCIDRv4",(n,e)=>{e.pattern??(e.pattern=zx),Rt.init(n,e)});function zy(n){const e=n.split("/");if(e.length!==2)return!1;const[t,i]=e;if(!i)return!1;const r=Number(i);return`${r}`!==i||r<0||r>128?!1:Ud(t)}const By=J("$ZodCIDRv6",(n,e)=>{e.pattern??(e.pattern=Bx),Rt.init(n,e),n._zod.check=t=>{zy(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:n,continue:!e.abort})}});function Od(n){if(n==="")return!0;if(/\s/.test(n)||n.length%4!==0)return!1;try{return atob(n),!0}catch{return!1}}const kd=/^[0-9a-zA-Z+/]*={0,2}$/,Gy=J("$ZodBase64",(n,e)=>{e.pattern??(e.pattern=kd),Rt.init(n,e),n._zod.check=t=>{Od(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:n,continue:!e.abort})}}),Sc=/^[A-Za-z0-9_-]*$/;function Vy(n){if(!Sc.test(n))return!1;const e=n.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=e.padEnd(Math.ceil(e.length/4)*4,"=");return Od(t)}const Hy=J("$ZodBase64URL",(n,e)=>{e.pattern??(e.pattern=Sc),Rt.init(n,e),n._zod.check=t=>{Vy(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:n,continue:!e.abort})}}),Wy=J("$ZodE164",(n,e)=>{e.pattern??(e.pattern=Wx),Rt.init(n,e)});function qy(n,e=null){try{const t=n.split(".");if(t.length!==3)return!1;const[i]=t;if(!i)return!1;const r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||e&&(!("alg"in r)||r.alg!==e))}catch{return!1}}const Xy=J("$ZodJWT",(n,e)=>{Rt.init(n,e),n._zod.check=t=>{qy(t.value,e.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:n,continue:!e.abort})}}),zd=J("$ZodNumber",(n,e)=>{Et.init(n,e),n._zod.pattern=_c,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=Number(t.value)}catch{}const r=t.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return t;const s=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:r,inst:n,...s?{received:s}:{}}),t}}),$y=J("$ZodNumberFormat",(n,e)=>{ty.init(n,e),zd.init(n,e)}),jy=J("$ZodBoolean",(n,e)=>{Et.init(n,e),n._zod.pattern=Jx,n._zod.parse=(t,i)=>{if(e.coerce)try{t.value=!!t.value}catch{}const r=t.value;return typeof r=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:n}),t}}),Ky=J("$ZodUnknown",(n,e)=>{Et.init(n,e),n._zod.parse=t=>t}),Zy=J("$ZodNever",(n,e)=>{Et.init(n,e),n._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:n}),t)});function Jy(n,e){const t=_d(n._zod.def.checks);if(!t.length)return;const i=Math.min(...t.map(s=>s[0])),r=n._zod.parse;n._zod.parse=(s,a)=>{const o=e(s.value);if(o>i&&!a?.skipChecks&&a?.direction!=="backward"){for(const[c,l]of _d(n._zod.def.checks))if(o>c&&l._zod.def.when(s)){const u=s.issues.length;return l._zod.check(s),s.issues[u].continue=!1,cc(s.issues,u,n),s}}return r(s,a)}}const Yy=n=>Array.isArray(n)?n.length:-1;function Bd(n,e,t){n.issues.length&&e.issues.push(...Ti(t,n.issues)),e.value[t]=n.value}const Qy=J("$ZodArray",(n,e)=>{Et.init(n,e);const t=_n.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Array.isArray(s))return i.issues.push({expected:"array",code:"invalid_type",input:s,inst:n}),i;i.value=t?t.alloc(n,i,Array(s.length),r):Array(s.length);const a=[],o=r?.abortEarly;for(let c=0;c<s.length;c++){const l=s[c],u=e.element._zod.run({value:l,issues:[]},r);if(u instanceof Promise)a.push(u.then(d=>Bd(d,i,c)));else if(Bd(u,i,c),o&&u.issues.length!==0&&Fn(u))break}return a.length?Promise.all(a).then(()=>i):i},Jy(n,Yy)});function ya(n,e,t,i,r,s){const a=t in i,o=s==="optional";if(!(!a&&o&&r==="optional")){if(n.issues.length){if(r!==void 0&&o&&!a)return;e.issues.push(...Ti(t,n.issues))}if(!a&&r===void 0){n.issues.length||e.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}n.value===void 0?(a||r==="defaulted"&&!o)&&(e.value[t]=void 0):e.value[t]=n.value}}const eS=[];function Gd(n){const e=Object.keys(n.shape),t=Object.getOwnPropertySymbols(n.shape),i=t.length?t:eS,r=i.length?[...e,...i]:e;for(const a of r)if(!n.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);const s=B_(n.shape);return{...n,allKeys:r,symbolKeys:i,keySet:new Set(e),numKeys:e.length,optionalKeys:new Set(s)}}function Vd(n,e,t,i,r,s,a){const o=[],c=r.keySet,l=r.catchall._zod,u=l.def.type,d=l.optin,h=l.optout;let f=0;for(const g in e){if(a&&t.issues.length!==f){if(Fn(t,f))break;f=t.issues.length}if(c.has(g))continue;if(g==="__proto__"){u==="never"&&o.push(g);continue}if(u==="never"){o.push(g);continue}const b=l.run({value:e[g],issues:[]},i);b instanceof Promise?n.push(b.then(m=>ya(m,t,g,e,d,h))):ya(b,t,g,e,d,h)}return o.length&&t.issues.push({code:"unrecognized_keys",keys:o,input:e,inst:s,continue:!0}),n.length?Promise.all(n).then(()=>t):t}const tS=J("$ZodObject",(n,e)=>{Et.init(n,e);const t=Object.getOwnPropertyDescriptor(e,"shape"),i=t?.get?t.get.raw:e.shape??{};if(i){const l=()=>{const u={...i};return Object.defineProperty(e,"shape",{value:u}),l.raw=u,u};l.raw=i,Object.defineProperty(e,"shape",{get:l})}const r=ac(()=>Gd(e));dt(n,"propValues",l=>{const u=l.def.shape,d={};for(const h in u){const f=u[h]._zod;if(f.values){Object.prototype.hasOwnProperty.call(d,h)||Si(d,h,new Set);for(const g of f.values)d[h].add(g);f.optin!==void 0&&d[h].add(void 0)}}return d});const s=ma,a=e.catchall;let o;const c=_n.memoizer;c?.attach(n),n._zod.parse=(l,u)=>{o??(o=r.value);const d=l.value;if(!s(d))return l.issues.push({expected:"object",code:"invalid_type",input:d,inst:n}),l;l.value=c?c.alloc(n,l,{},u):{};const h=[],f=o.shape,g=u?.abortEarly;let b=l.issues.length;for(const m of o.allKeys){if(g&&l.issues.length!==b){if(Fn(l,b))break;b=l.issues.length}if(m==="__proto__")continue;const p=f[m],y=p._zod.optin,T=p._zod.optout,_=p._zod.run({value:d[m],issues:[]},u);_ instanceof Promise?h.push(_.then(S=>ya(S,l,m,d,y,T))):ya(_,l,m,d,y,T)}return a?Vd(h,d,l,u,r.value,n,g===!0):h.length?Promise.all(h).then(()=>l):l}}),nS=J("$ZodObjectJIT",(n,e)=>{tS.init(n,e);const t=n._zod.parse,i=ac(()=>Gd(e)),r=_n.memoizer,s=f=>{const g=i.value,b=g.symbolKeys,m=new hy(["payload","ctx"],{shape:f,inst:n,memo:r,syms:b}),p=S=>`shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`,y=(S,M)=>`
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
          }`;m.write("const input = payload.value;");const T=Object.create(null);let _=0;for(const S of g.allKeys)T[S]=`key_${_++}`;m.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const S of g.allKeys){if(S==="__proto__")continue;const M=T[S],E=typeof S=="symbol"?`syms[${b.indexOf(S)}]`:U_(S),v=`${E} in input`,w=f[S],R=w?._zod?.optin,P=R!==void 0,D=w?._zod?.optout==="optional";if(m.write(`const ${M} = ${p(E)};`),P&&D){const L=R==="optional"?`${M}_present`:`${M}.value !== undefined || ${M}_present`;m.write(`
        const ${M}_present = ${v};
        if (!${M}.issues.length || ${M}_present) {
          if (${M}.issues.length) {${y(M,E)}
          }

          if (${L}) {
            newResult[${E}] = ${M}.value;
          }
        }

      `)}else P?(m.write(`
        if (${M}.issues.length) {${y(M,E)}
        }
      `),R==="defaulted"?m.write(`newResult[${E}] = ${M}.value;`):m.write(`
        if (${M}.value !== undefined || ${v}) {
          newResult[${E}] = ${M}.value;
        }
      `)):m.write(`
        const ${M}_present = ${v};
        if (${M}.issues.length) {${y(M,E)}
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

      `)}return m.write("payload.value = newResult;"),m.write("return payload;"),m.compile()};let a;const o=ma,c=!_n.jitless,u=c&&k_.value,d=e.catchall;let h;n._zod.parse=(f,g)=>{h??(h=i.value);const b=f.value;return o(b)?c&&u&&g?.async===!1&&g.jitless!==!0?(a||(a=s(e.shape)),f=a(f,g),d?Vd([],b,f,g,h,n,g?.abortEarly===!0):f):t(f,g):(f.issues.push({expected:"object",code:"invalid_type",input:b,inst:n}),f)}});function Hd(n,e,t,i){for(const s of n)if(s.issues.length===0)return e.value=s.value,e;const r=n.filter(s=>!Fn(s));return r.length===1?(e.value=r[0].value,r[0]):(e.issues.push({code:"invalid_union",input:e.value,inst:t,errors:n.map(s=>s.issues.map(a=>wi(a,i,Wn())))}),e)}const iS=J("$ZodUnion",(n,e)=>{Et.init(n,e),dt(n,"optin",i=>i.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),dt(n,"optout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),dt(n,"values",i=>{if(i.def.options.every(r=>r._zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),dt(n,"pattern",i=>{if(i.def.options.every(r=>r._zod.pattern)){const r=i.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${r.map(s=>oc(s.source)).join("|")})$`)}});const t=e.options.length===1?e.options[0]._zod.run:null;n._zod.parse=(i,r)=>{if(t)return t(i,r);let s=!1;const a=[];for(const o of e.options){const c=o._zod.run({value:i.value,issues:[]},r);if(c instanceof Promise)a.push(c),s=!0;else{if(c.issues.length===0)return c;a.push(c)}}return s?Promise.all(a).then(o=>Hd(o,i,n,r)):Hd(a,i,n,r)}}),rS=J("$ZodIntersection",(n,e)=>{Et.init(n,e),n._zod.parse=(t,i)=>{const r=t.value,s=e.left._zod.run({value:r,issues:[]},i),a=e.right._zod.run({value:r,issues:[]},i);return s instanceof Promise||a instanceof Promise?Promise.all([s,a]).then(([c,l])=>Wd(t,c,l)):Wd(t,s,a)}});function Mc(n,e){if(n===e)return{valid:!0,data:n};if(n instanceof Date&&e instanceof Date&&+n==+e)return{valid:!0,data:n};if(Pr(n)&&Pr(e)){const t=Object.keys(e),i=Object.keys(n).filter(s=>t.indexOf(s)!==-1),r={...n,...e};Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(const s of i){if(s==="__proto__")continue;const a=Mc(n[s],e[s]);if(!a.valid)return{valid:!1,mergeErrorPath:[s,...a.mergeErrorPath]};r[s]=a.data}return{valid:!0,data:r}}if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let i=0;i<n.length;i++){const r=n[i],s=e[i],a=Mc(r,s);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Wd(n,e,t){const i=new Map;let r;const s=new Map,a=(l,u)=>{let d;if(l.code==="unrecognized_keys"&&!l.path?.length)r??(r=l),d=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){const h=String(l.path[0]);s.has(h)||s.set(h,l),d=[h]}else return!1;for(const h of d)i.has(h)||i.set(h,{}),i.get(h)[u]=!0;return!0};for(const l of e.issues)a(l,"l")||n.issues.push(l);for(const l of t.issues)a(l,"r")||n.issues.push(l);const o=[...i].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(o.length){const l=r?o.filter(u=>r.keys.includes(u)):[];l.length&&n.issues.push({...r,keys:l});for(const u of o)!l.includes(u)&&s.has(u)&&n.issues.push(s.get(u))}const c=Mc(e.value,t.value);if(!c.valid){if(Fn(n))return n;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return n.value=c.data,n}const sS=J("$ZodTuple",(n,e)=>{Et.init(n,e);const t=e.items,i=_n.memoizer;i?.attach(n),n._zod.parse=(r,s)=>{const a=r.value;if(!Array.isArray(a))return r.issues.push({input:a,inst:n,expected:"tuple",code:"invalid_type"}),r;r.value=i?i.alloc(n,r,[],s):[];const o=[],c=qd(t,"optin"),l=qd(t,"optout");if(!e.rest){if(a.length<c)return r.issues.push({code:"too_small",minimum:c,inclusive:!0,input:a,inst:n,origin:"array"}),r;a.length>t.length&&r.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:a,inst:n,origin:"array"})}const u=new Array(t.length),d=e.rest?s?.abortEarly:void 0;let h=!1;for(let f=0;f<t.length;f++){const g=t[f]._zod.run({value:a[f],issues:[]},s);g instanceof Promise?o.push(g.then(b=>{u[f]=b})):(u[f]=g,d&&!h&&g.issues.length&&(h=Fn(g)))}if(e.rest&&!h){let f=t.length-1;const g=a.slice(t.length);let b=r.issues.length;for(const m of g){if(d&&r.issues.length!==b){if(Fn(r,b))break;b=r.issues.length}f++;const p=e.rest._zod.run({value:m,issues:[]},s);p instanceof Promise?o.push(p.then(y=>Xd(y,r,f))):Xd(p,r,f)}}return o.length?Promise.all(o).then(()=>$d(u,r,t,a,l)):$d(u,r,t,a,l)}});function qd(n,e){for(let t=n.length-1;t>=0;t--)if(!(e==="optin"?n[t]._zod.optin!==void 0:n[t]._zod.optout==="optional"))return t+1;return 0}function Xd(n,e,t){n.issues.length&&e.issues.push(...Ti(t,n.issues)),e.value[t]=n.value}function $d(n,e,t,i,r){for(let s=0;s<t.length;s++){const a=n[s],o=s<i.length;if(!o&&s>=r&&t[s]._zod.optin==="optional"){e.value.length=s;break}if(a.issues.length){if(!o&&s>=r){e.value.length=s;break}e.issues.push(...Ti(s,a.issues))}e.value[s]=a.value}for(let s=e.value.length-1;s>=i.length&&(t[s]._zod.optout==="optional"&&e.value[s]===void 0);s--)e.value.length=s;return e}const aS=J("$ZodRecord",(n,e)=>{Et.init(n,e);const t=_n.memoizer;t?.attach(n),n._zod.parse=(i,r)=>{const s=i.value;if(!Pr(s))return i.issues.push({expected:"record",code:"invalid_type",input:s,inst:n}),i;const a=[],o=e.keyType._zod.values;if(o&&!e.partial){i.value=t?t.alloc(n,i,{},r):{};const c=new Set;for(const u of o)if(typeof u=="string"||typeof u=="number"||typeof u=="symbol"){if(c.add(typeof u=="number"?u.toString():u),u==="__proto__")continue;const d=e.keyType._zod.run({value:u,issues:[]},r);if(d instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(d.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:d.issues.map(g=>wi(g,r,Wn())),input:u,path:[u],inst:n});continue}const h=d.value;if(h==="__proto__")continue;const f=e.valueType._zod.run({value:s[u],issues:[]},r);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ti(u,g.issues)),i.value[h]=g.value})):(f.issues.length&&i.issues.push(...Ti(u,f.issues)),i.value[h]=f.value)}let l;for(const u in s)if(!c.has(u))if(e.mode==="loose"){if(u==="__proto__")continue;i.value[u]=s[u]}else l=l??[],l.push(u);l&&l.length>0&&i.issues.push({code:"unrecognized_keys",input:s,inst:n,keys:l,continue:!0})}else{i.value=t?t.alloc(n,i,{},r):{};let c;for(const l of Reflect.ownKeys(s)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(s,l))continue;let u=e.keyType._zod.run({value:l,issues:[]},r);if(u instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&_c.test(l)&&u.issues.length){const g=e.keyType._zod.run({value:Number(l),issues:[]},r);if(g instanceof Promise)throw new Error("Async schemas not supported in object keys currently");g.issues.length===0&&(u=g)}if(u.issues.length){e.mode==="loose"?i.value[l]=s[l]:o?(c=c??[],c.push(l)):i.issues.push({code:"invalid_key",origin:"record",issues:u.issues.map(g=>wi(g,r,Wn())),input:l,path:[l],inst:n});continue}const h=u.value;if(h==="__proto__")continue;const f=e.valueType._zod.run({value:s[l],issues:[]},r);f instanceof Promise?a.push(f.then(g=>{g.issues.length&&i.issues.push(...Ti(l,g.issues)),i.value[h]=g.value})):(f.issues.length&&i.issues.push(...Ti(l,f.issues)),i.value[h]=f.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:s,inst:n,keys:c,continue:!0})}return a.length?Promise.all(a).then(()=>i):i}}),oS=J("$ZodEnum",(n,e)=>{Et.init(n,e);const t=rc(e.entries),i=new Set(t);n._zod.values=i,dt(n,"pattern",r=>{const s=rc(r.def.entries).filter(a=>z_.has(typeof a));return new RegExp(s.length?`^(${s.map(a=>Dr(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(r,s)=>{const a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:t,input:a,inst:n}),r}}),cS=J("$ZodLiteral",(n,e)=>{Et.init(n,e);const t=new Set(e.values);n._zod.values=t,dt(n,"pattern",i=>{const r=i.def.values;return new RegExp(r.length?`^(${r.map(s=>typeof s=="string"?Dr(s):s?Dr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),n._zod.parse=(i,r)=>{const s=i.value;return t.has(s)||i.issues.push({code:"invalid_value",values:e.values,input:s,inst:n}),i}}),lS=J("$ZodTransform",(n,e)=>{Et.init(n,e),n._zod.optin="optional",_n.memoizer?.guard(n),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Td(n.constructor.name);const r=e.transform(t.value,t);if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(t.value=a,t));if(r instanceof Promise)throw new Xi;return t.value=r,t}});function jd(n,e){return n.value=e.issues.length?void 0:e.value,n}const Kd=J("$ZodOptional",(n,e)=>{Et.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),n._zod.optout="optional",dt(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),dt(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${oc(i.source)})?$`):void 0}),n._zod.parse=(t,i)=>{if(t.value===void 0){if(e.innerType._zod.optin!=="defaulted")return t;const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>jd(t,s)):jd(t,r)}return e.innerType._zod.run(t,i)}}),uS=J("$ZodExactOptional",(n,e)=>{Kd.init(n,e),dt(n,"values",t=>t.def.innerType._zod.values),dt(n,"pattern",t=>t.def.innerType._zod.pattern),n._zod.parse=(t,i)=>e.innerType._zod.run(t,i)}),dS=J("$ZodNullable",(n,e)=>{Et.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin),dt(n,"optout",t=>t.def.innerType._zod.optout),dt(n,"pattern",t=>{const i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${oc(i.source)}|null)$`):void 0}),dt(n,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),n._zod.parse=(t,i)=>t.value===null?t:e.innerType._zod.run(t,i)}),hS=J("$ZodDefault",(n,e)=>{Et.init(n,e),n._zod.optin="defaulted",dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);if(t.value===void 0)return t.value=e.defaultValue,t;const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>Zd(s,e)):Zd(r,e)}});function Zd(n,e){return n.value===void 0&&(n.value=e.defaultValue),n}const fS=J("$ZodPrefault",(n,e)=>{Et.init(n,e),n._zod.optin="defaulted",dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=e.defaultValue),e.innerType._zod.run(t,i))}),pS=J("$ZodNonOptional",(n,e)=>{Et.init(n,e),dt(n,"values",t=>{const i=t.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),n._zod.parse=(t,i)=>{const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(s=>Jd(s,n)):Jd(r,n)}});function Jd(n,e){return!n.issues.length&&n.value===void 0&&n.issues.push({code:"invalid_type",expected:"nonoptional",input:n.value,inst:e}),n}function Yd(n,e,t,i){return e.issues.length?(n.value=t.catchValue({...e,value:n.value,error:{issues:e.issues.map(r=>wi(r,i,Wn()))},input:n.value}),n):(n.value=e.value,e.memo&&(n.memo=!0),n)}const mS=J("$ZodCatch",(n,e)=>{Et.init(n,e),dt(n,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),dt(n,"optout",t=>t.def.innerType._zod.optout),dt(n,"values",t=>t.def.innerType._zod.values),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(s=>Yd(t,s,e,i)):Yd(t,r,e,i)}}),gS=J("$ZodPipe",(n,e)=>{Et.init(n,e),dt(n,"values",t=>t.def.in._zod.values),dt(n,"optin",t=>t.def.in._zod.optin),dt(n,"optout",t=>t.def.out._zod.optout),dt(n,"propValues",t=>t.def.in._zod.propValues),n._zod.parse=(t,i)=>{if(i.direction==="backward"){const s=e.out._zod.run(t,i);return s instanceof Promise?s.then(a=>Sa(a,e.in,i)):Sa(s,e.in,i)}const r=e.in._zod.run(t,i);return r instanceof Promise?r.then(s=>Sa(s,e.out,i)):Sa(r,e.out,i)}});function Sa(n,e,t){return n.issues.some(i=>i.code!=="unrecognized_keys")?(n.aborted=!0,n):e._zod.run({value:n.value,issues:n.issues},t)}const bS=J("$ZodReadonly",(n,e)=>{Et.init(n,e),dt(n,"propValues",t=>t.def.innerType._zod.propValues),dt(n,"values",t=>t.def.innerType._zod.values),dt(n,"optin",t=>t.def.innerType?._zod?.optin),dt(n,"optout",t=>t.def.innerType?._zod?.optout),n._zod.parse=(t,i)=>{if(i.direction==="backward")return e.innerType._zod.run(t,i);const r=e.innerType._zod.run(t,i);return r instanceof Promise?r.then(Qd):Qd(r)}});function Qd(n){return n.memo||(n.value=Object.freeze(n.value)),n}const vS=J("$ZodCustom",(n,e)=>{cn.init(n,e),Et.init(n,e),n._zod.parse=(t,i)=>t,n._zod.check=t=>{const i=t.value,r=e.fn(i);if(r instanceof Promise)return r.then(s=>eh(s,t,i,n));eh(r,t,i,n)}});function eh(n,e,t,i){if(!n){const r={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),e.issues.push(ps(r))}}class _S extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Tc="~memo",th=[];function nh(n){return n!==null&&typeof n=="object"}function wc(n){return n.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}const ih=new WeakMap,ms=0,Ma=1,gs=2;function Ta(n,e,t){const i=ih.get(n);if(i!==void 0)return i?gs:ms;if(e.has(n))return gs;e.add(n);let r=ms;const s=u=>{if(r!==gs&&u?._zod){const d=Ta(u,e);d>r&&(r=d)}},a=(u,d)=>{let h=ms;for(const f of Reflect.ownKeys(u)){const g=Object.getOwnPropertyDescriptor(u,f);if(!g.enumerable)continue;const b=g.get?Ma:g.value?._zod?Ta(g.value,e):ms;b>h&&(h=b)}return h},o=u=>{u>r&&(r=u)},c=n._zod.def;switch(c.type){case"object":{const u=ud(c);o(u?a(u):Ma),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const u of c.items)s(u);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const u of c.options)s(u);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const u=c._cachedInner??void 0;o(u?Ta(u,e):Ma);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const u in c){const d=Object.getOwnPropertyDescriptor(c,u);if(!d||d.get)continue;const h=d.value;if(!(!h||typeof h!="object")){if(h._zod)s(h);else if(Array.isArray(h))for(const f of h)s(f)}}}return e.delete(n),xS(n,r)}function xS(n,e){return e!==Ma&&ih.set(n,e===gs),e}function yS(n,e){let t=n.buckets.get(e);return t||(t=new WeakMap,n.buckets.set(e,t)),t}let wa;const Ea=[],SS={alloc(n,e,t){const i=wa;if(!i)return t;wa=void 0;const r={value:t,issues:null};return i.set(e.value,r),Ea.push(r),t},guard(n){var e;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const t=n._zod.parse,i=(r,s)=>{if(s.direction!=="backward"&&TS(s,r.value))throw new _S;return t(r,s)};n._zod.parse=i,n._zod.run===t&&(n._zod.run=i)})},attach(n){var e;let t,i=!1,r,s;(e=n._zod).deferred??(e.deferred=[]),n._zod.deferred.push(()=>{const a=n._zod.parse,o=(c,l)=>{if(t===void 0){const p=Ta(n,new Set);if(p===ms)return n._zod.parse=a,n._zod.run===o&&(n._zod.run=a),a(c,l);p===gs||i?t=!0:i=!0}const u=c.value;if(!nh(u))return a(c,l);let d=l[Tc];d||(d={buckets:new WeakMap,backEdges:void 0},l[Tc]=d);let h;r===l?h=s:(h=yS(d,n),r=l,s=h);const f=h.get(u);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...wc(f.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(f.value)),c;wa=h;const g=Ea.length,b=a(c,l);wa=void 0;const m=Ea.length>g?Ea.pop():void 0;return b instanceof Promise?b.then(p=>(m&&(m.issues=p.issues.length?wc(p.issues):th),p)):(m&&(m.issues=b.issues.length?wc(b.issues):th),b)};n._zod.parse=o,n._zod.run===a&&(n._zod.run=o)})}};function MS(){return SS}function TS(n,e){const t=n[Tc]?.backEdges;return t!==void 0&&nh(e)&&t.has(e)}const wS=()=>{const n={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function e(s){return n[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function r(s,a){return s==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[s]??s}return s=>{switch(s.code){case"invalid_type":{const a=r(s.expected),o=Z_(s.input),c=r(o,s.input);return`Invalid input: expected ${a}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${md(s.values[0])}`:`Invalid option: expected one of ${ld(s.values,"|")}`;case"too_big":{const a=s.exact?"exactly ":s.inclusive?"<=":"<",o=e(s.origin);return o?`Too big: expected ${s.origin??"value"} to have ${a}${s.maximum.toString()} ${o.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${a}${s.maximum.toString()}`}case"too_small":{const a=s.exact?"exactly ":s.inclusive?">=":">",o=e(s.origin);return o?`Too small: expected ${s.origin} to have ${a}${s.minimum.toString()} ${o.unit}`:`Too small: expected ${s.origin} to be ${a}${s.minimum.toString()}`}case"invalid_format":{const a=s;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${ld(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(o=>`'${o}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function ES(){return{localeError:wS()}}var rh;class AS{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent;if(t){const i={...this.get(t)??{}};delete i.id;const r={...i,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function RS(){return new AS}(rh=globalThis).__zod_globalRegistry??(rh.__zod_globalRegistry=RS());const bs=globalThis.__zod_globalRegistry;function sh(n){return n.checks&&(n.checks=[...n.checks]),n}function CS(n,e){return new n(sh({type:"string",...Ce(e)}))}function PS(n,e){return new n({type:"string",format:"email",check:"string_format",abort:!1,...Ce(e)})}function DS(n,e){return new n({type:"string",format:"guid",check:"string_format",abort:!1,...Ce(e)})}function FS(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,...Ce(e)})}function IS(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Ce(e)})}function LS(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Ce(e)})}function NS(n,e){return new n({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Ce(e)})}function US(n,e){return new n({type:"string",format:"url",check:"string_format",abort:!1,...Ce(e)})}function OS(n,e){return new n({type:"string",format:"emoji",check:"string_format",abort:!1,...Ce(e)})}function kS(n,e){return new n({type:"string",format:"nanoid",check:"string_format",abort:!1,...Ce(e)})}function zS(n,e){return new n({type:"string",format:"cuid",check:"string_format",abort:!1,...Ce(e)})}function BS(n,e){return new n({type:"string",format:"cuid2",check:"string_format",abort:!1,...Ce(e)})}function GS(n,e){return new n({type:"string",format:"ulid",check:"string_format",abort:!1,...Ce(e)})}function VS(n,e){return new n({type:"string",format:"xid",check:"string_format",abort:!1,...Ce(e)})}function HS(n,e){return new n({type:"string",format:"ksuid",check:"string_format",abort:!1,...Ce(e)})}function WS(n,e){return new n({type:"string",format:"ipv4",check:"string_format",abort:!1,...Ce(e)})}function qS(n,e){return new n({type:"string",format:"ipv6",check:"string_format",abort:!1,...Ce(e)})}function XS(n,e){return new n({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Ce(e)})}function $S(n,e){return new n({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Ce(e)})}function jS(n,e){return new n({type:"string",format:"base64",check:"string_format",abort:!1,...Ce(e)})}function KS(n,e){return new n({type:"string",format:"base64url",check:"string_format",abort:!1,...Ce(e)})}function ZS(n,e){return new n({type:"string",format:"e164",check:"string_format",abort:!1,...Ce(e)})}function JS(n,e){return new n({type:"string",format:"jwt",check:"string_format",abort:!1,...Ce(e)})}function YS(n,e){return new n({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Ce(e)})}function QS(n,e){return new n({type:"string",format:"date",check:"string_format",...Ce(e)})}function eM(n,e){return new n({type:"string",format:"time",check:"string_format",precision:null,...Ce(e)})}function tM(n,e){return new n({type:"string",format:"duration",check:"string_format",...Ce(e)})}function nM(n,e){return new n(sh({type:"number",checks:[],...Ce(e)}))}function iM(n,e){return new n({type:"number",check:"number_format",abort:!1,format:"safeint",...Ce(e)})}function rM(n,e){return new n({type:"boolean",...Ce(e)})}function sM(n){return new n({type:"unknown"})}function aM(n,e){return new n({type:"never",...Ce(e)})}function ah(n,e){return new Cd({check:"less_than",...Ce(e),value:n,inclusive:!1})}function Ec(n,e){return new Cd({check:"less_than",...Ce(e),value:n,inclusive:!0})}function oh(n,e){return new Pd({check:"greater_than",...Ce(e),value:n,inclusive:!1})}function Ac(n,e){return new Pd({check:"greater_than",...Ce(e),value:n,inclusive:!0})}function ch(n,e){return new ey({check:"multiple_of",...Ce(e),value:n})}function lh(n,e){return new ny({check:"max_length",...Ce(e),maximum:n})}function Aa(n,e){return new iy({check:"min_length",...Ce(e),minimum:n})}function uh(n,e){return new ry({check:"length_equals",...Ce(e),length:n})}function oM(n,e){return new sy({check:"string_format",format:"regex",...Ce(e),pattern:n})}function cM(n){return new ay({check:"string_format",format:"lowercase",...Ce(n)})}function lM(n){return new oy({check:"string_format",format:"uppercase",...Ce(n)})}function uM(n,e){return new cy({check:"string_format",format:"includes",...Ce(e),includes:n})}function dM(n,e){return new ly({check:"string_format",format:"starts_with",...Ce(e),prefix:n})}function hM(n,e){return new uy({check:"string_format",format:"ends_with",...Ce(e),suffix:n})}function Fr(n){return new dy({check:"overwrite",tx:n})}function fM(n){return Fr(e=>e.normalize(n))}function pM(){return Fr(n=>n.trim())}function mM(){return Fr(n=>n.toLowerCase())}function gM(){return Fr(n=>n.toUpperCase())}function bM(){return Fr(n=>O_(n))}function vM(n,e,t){return new n({type:"array",element:e,...Ce(t)})}function _M(n,e,t){return new n({type:"custom",check:"custom",fn:e,...Ce(t)})}function xM(n,e){const t=yM(i=>(i.addIssue=r=>{if(typeof r=="string")i.issues.push(ps(r,i.value,t._zod.def));else{const s=r;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=i.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),i.issues.push(ps(s))}},n(i.value,i)),e);return t}function yM(n,e){const t=new cn({check:"custom",...Ce(e)});return t._zod.check=n,t}function vs(n,...e){for(const t of e)for(const i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Si(n,i,t[i]);return n}function dh(n){let e=n?.target??"draft-2020-12";return e==="draft-4"&&(e="draft-04"),e==="draft-7"&&(e="draft-07"),{processors:n.processors??{},metadataRegistry:n?.metadata??bs,target:e,unrepresentable:n?.unrepresentable??"throw",override:n?.override??(()=>{}),io:n?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:n?.cycles??"ref",reused:n?.reused??"inline",intersections:[],deferred:[],external:n?.external??void 0}}function Ri(n,e,t,i,r){const s=typeof e.unrepresentable=="function"?e.unrepresentable({zodSchema:n,path:i.path,message:r}):e.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(r);return Object.assign(t,s),!0}function It(n,e,t={path:[],schemaPath:[]}){var i;const r=n._zod.def,s=e.seen.get(n);if(s)return s.count++,t.schemaPath.includes(n)&&(s.cycle=t.path),s.schema;const a={schema:{},count:1,cycle:void 0,path:t.path};e.seen.set(n,a),e.sharedDefsExtractedFor=void 0,e.sharedEmitDoneFor=void 0;const o=n._zod.toJSONSchema?.();if(o)a.schema=o;else{const u={...t,schemaPath:[...t.schemaPath,n],path:t.path};if(n._zod.processJSONSchema)n._zod.processJSONSchema(e,a.schema,u);else{const h=a.schema,f=e.processors[r.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);f(n,e,h,u)}const d=n._zod.parent;d&&(a.ref||(a.ref=d),It(d,e,u),e.seen.get(d).isParent=!0)}const c=e.metadataRegistry.get(n);return c&&vs(a.schema,c),e.io==="input"&&an(n)&&(delete a.schema.examples,delete a.schema.default),e.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,e.seen.get(n).schema}function hh(n){return n.replace(/~/g,"~0").replace(/\//g,"~1")}function fh(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(n.external&&n.sharedDefsExtractedFor===n.external)return;const i=new Map;for(const a of n.seen.entries()){const o=n.metadataRegistry.get(a[0])?.id;if(o){const c=i.get(o);if(c&&c!==a[0])throw new Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(o,a[0])}}const r=a=>{const o=n.target==="draft-2020-12"?"$defs":"definitions";if(n.external){const d=n.external.registry.get(a[0])?.id,h=n.external.uri??(g=>g);if(d)return{ref:h(d)};const f=a[1].defId??a[1].schema.id??`schema${n.counter++}`;return a[1].defId=f,{defId:f,ref:`${h("__shared")}#/${o}/${hh(f)}`}}const c="#",l=`${c}/${o}/`;if(a[1]===t&&!a[1].schema.id)return{ref:c};const u=a[1].schema.id??`__schema${n.counter++}`;return{defId:u,ref:l+hh(u)}},s=a=>{if(a[1].schema.$ref)return;const o=a[1],{ref:c,defId:l}=r(a);o.def={...o.schema},l&&(o.defId=l);const u=o.schema;for(const d in u)delete u[d];u.$ref=c};if(n.cycles==="throw")for(const a of n.seen.entries()){const o=a[1];if(o.cycle)throw new Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const a of n.seen.entries()){const o=a[1];if(e===a[0]){s(a);continue}if(n.external){const l=n.external.registry.get(a[0])?.id;if(e!==a[0]&&l){s(a);continue}}if(n.metadataRegistry.get(a[0])?.id){s(a);continue}if(o.cycle){s(a);continue}o.count>1&&n.reused==="ref"&&s(a)}n.external&&(n.sharedDefsExtractedFor=n.external)}function ph(n){const e=n.anyOf;if(!Array.isArray(e)||e.length===0||n.type!==void 0)return;const t=[];for(const i of e){if(!i||typeof i!="object")return;ph(i);const r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;const s=i.type;for(const a of Array.isArray(s)?s:[s]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete n.anyOf,n.type=t.length===1?t[0]:t}const mh=new Set(["type","properties","required","additionalProperties"]),gh=["oneOf","anyOf"];function bh(n){const e=n.additionalProperties;return e===void 0||e===!1||typeof e!="object"||e===null?null:Object.keys(e).length?e:null}function Rc(n){const e=[];for(const s of n){if(typeof s!="object"||s.type!=="object")return null;for(const a in s)if(!mh.has(a))return null;e.push(s)}const t={},i=new Set;for(const s of e){for(const a in s.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;const o=[];for(const l of e){const u=l.properties?.[a]??bh(l);u!=null&&(o.some(d=>JSON.stringify(d)===JSON.stringify(u))||o.push(u))}const c=o.length===1?o[0]:Rc(o)??{allOf:o};Si(t,a,c)}for(const a of s.required??[])i.add(a)}const r={type:"object",properties:t};if(i.size&&(r.required=[...i]),e.every(s=>s.additionalProperties===!1))r.additionalProperties=!1;else{const s=[];for(const a of e){const o=bh(a);o&&!s.some(c=>JSON.stringify(c)===JSON.stringify(o))&&s.push(o)}s.length===1?r.additionalProperties=s[0]:s.length>1&&(r.additionalProperties={allOf:s})}return r}function SM(n){const e=n.allOf;if(!Array.isArray(e)||e.length<2)return;for(const r of mh)if(r in n)return;const t=e.filter(r=>gh.some(s=>Array.isArray(r[s])));let i=null;if(!t.length)i=Rc(e);else{const r=t[0],s=gh.find(c=>Array.isArray(r[c]));if(Object.keys(r).length!==1)return;const a=e.filter(c=>c!==r),o=r[s].map(c=>Rc([...a,c]));if(o.some(c=>!c))return;i={[s]:o}}i&&(delete n.allOf,vs(n,i))}function vh(n,e){const t=n.seen.get(e);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const i=o=>{const c=n.seen.get(o);if(c.ref===null)return;const l=c.def??c.schema,u={...l},d=c.ref;if(c.ref=null,d){i(d);const f=n.seen.get(d),g=f.schema;if(g.$ref&&(n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):vs(l,g),vs(l,u),o._zod.parent===d)for(const m in l)m==="$ref"||m==="allOf"||m in u||delete l[m];if(g.$ref&&f.def)for(const m in l)m==="$ref"||m==="allOf"||m in f.def&&JSON.stringify(l[m])===JSON.stringify(f.def[m])&&delete l[m]}const h=o._zod.parent;if(h&&h!==d){i(h);const f=n.seen.get(h);if(f?.schema.$ref&&(l.$ref=f.schema.$ref,f.def))for(const g in l)g==="$ref"||g==="allOf"||g in f.def&&JSON.stringify(l[g])===JSON.stringify(f.def[g])&&delete l[g]}n.override({zodSchema:o,jsonSchema:l,path:c.path??[]})};if(!n.external||n.sharedEmitDoneFor!==n.external){for(const o of[...n.seen.entries()].reverse())i(o[0]);if(n.target!=="openapi-3.0")for(const o of n.seen.entries())ph(o[1].def??o[1].schema);for(const o of n.deferred)o();if(n.intersections.length){const o=new Map;for(const c of n.seen.values())for(const l of[c.schema,c.def]){const u=l?.allOf;if(!Array.isArray(u))continue;const d=o.get(u);d?d.push(l):o.set(u,[l])}for(const c of n.intersections)for(const l of o.get(c)??[])SM(l)}}const r={};if(n.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":n.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":n.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":n.target,n.external?.uri){const o=n.external.registry.get(e)?.id;if(!o)throw new Error("Schema is missing an `id` property");r.$id=n.external.uri(o)}vs(r,t.defId?t.schema:t.def??t.schema);const s=n.metadataRegistry.get(e)?.id;s!==void 0&&r.id===s&&delete r.id;const a=n.external?.defs??{};if(!n.external||n.sharedEmitDoneFor!==n.external)for(const o of n.seen.entries()){const c=o[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Si(a,c.defId,c.def))}n.external&&(n.sharedEmitDoneFor=n.external),n.external||Object.keys(a).length>0&&(n.target==="draft-2020-12"?r.$defs=a:r.definitions=a);try{const o=JSON.parse(JSON.stringify(r));return Object.defineProperty(o,"~standard",{value:{...e["~standard"],jsonSchema:{input:Ra(e,"input",n.processors),output:Ra(e,"output",n.processors)}},enumerable:!1,writable:!1}),o}catch{throw new Error("Error converting schema to JSON.")}}function an(n,e){const t=e??{seen:new Set};if(t.seen.has(n))return!1;t.seen.add(n);const i=n._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return an(i.element,t);if(i.type==="set")return an(i.valueType,t);if(i.type==="lazy")return an(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return an(i.innerType,t);if(i.type==="intersection")return an(i.left,t)||an(i.right,t);if(i.type==="record"||i.type==="map")return an(i.keyType,t)||an(i.valueType,t);if(i.type==="pipe")return n._zod.traits.has("$ZodCodec")?!0:an(i.in,t)||an(i.out,t);if(i.type==="object"){for(const r in i.shape)if(an(i.shape[r],t))return!0;return!1}if(i.type==="union"){for(const r of i.options)if(an(r,t))return!0;return!1}if(i.type==="tuple"){for(const r of i.items)if(an(r,t))return!0;return!!(i.rest&&an(i.rest,t))}return!1}const MM=(n,e={})=>t=>{const i=dh({...t,processors:e});return It(n,i),fh(i,n),vh(i,n)},Ra=(n,e,t={})=>i=>{const{libraryOptions:r,target:s}=i??{},a=dh({...r??{},target:s,io:e,processors:t});return It(n,a),fh(a,n),vh(a,n)},Ir=(n,e,t)=>{(n[e]===void 0||t>n[e])&&(n[e]=t)},Lr=(n,e,t)=>{(n[e]===void 0||t<n[e])&&(n[e]=t)},_h=(n,e)=>{Ir(n,"minimum",e),Lr(n,"maximum",e)},xh=(n,e)=>{n.multipleOf??(n.multipleOf=[]),n.multipleOf.includes(e)||n.multipleOf.push(e)},yh=(n,e)=>{n.patterns??(n.patterns=new Set),n.patterns.add(e)},Sh=(n,e)=>{n.mime=n.mime?n.mime.filter(t=>e.includes(t)):[...e]},Mh=(n,e)=>{n.format=e,e.includes("int")&&(n.isInt=!0)},Th=(n,e)=>Ir(n,"minimum",e.minimum),wh=(n,e)=>Lr(n,"maximum",e.maximum),Eh=n=>(e,t)=>{Mh(e,t.format);const[i,r]=n[t.format];Ir(e,"minimum",i),Lr(e,"maximum",r)},TM={greater_than:(n,e)=>Ir(n,e.inclusive?"minimum":"exclusiveMinimum",e.value),less_than:(n,e)=>Lr(n,e.inclusive?"maximum":"exclusiveMaximum",e.value),multiple_of:(n,e)=>xh(n,e.value),number_format:Eh(gd),bigint_format:Eh(G_),min_length:Th,max_length:wh,length_equals:(n,e)=>_h(n,e.length),min_size:Th,max_size:wh,size_equals:(n,e)=>_h(n,e.size),string_format:(n,e)=>{Mh(n,e.format),e.pattern&&yh(n,e.pattern),(e.format==="base64"||e.format==="base64url")&&(n.contentEncoding=e.format),(e.local||e.precision===-1)&&(n.laxFormat=!0)},mime_type:(n,e)=>Sh(n,e.mime)};function xn(n){const e={},t=n._zod.def,i=n._zod.traits.has("$ZodCheck")?[n,...t.checks??[]]:t.checks??[];for(const s of i)TM[s._zod.def.check]?.(e,s._zod.def);const r=n._zod.bag;r.minimum!==void 0&&Ir(e,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&Ir(e,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&Lr(e,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&Lr(e,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&xh(e,r.multipleOf),r.format!==void 0&&(e.format??(e.format=r.format),r.format.includes("int")&&(e.isInt=!0)),r.mime&&Sh(e,r.mime);for(const s of r.patterns??[])yh(e,s);return e}const wM={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},EM=new Map([[kd,Gx],[Sc,Vx]]),Ah=n=>EM.get(n)??n,AM=(n,e,t,i)=>{const r=t;r.type="string";const{minimum:s,maximum:a,format:o,patterns:c,contentEncoding:l,laxFormat:u}=xn(n);if(typeof s=="number"&&(r.minLength=s),typeof a=="number"&&(r.maxLength=a),o&&(r.format=wM[o]??o,r.format===""&&delete r.format,(o==="time"||u)&&delete r.format),l&&(r.contentEncoding=l),c&&c.size>0){const d=[...c].map(Ah);d.length===1?r.pattern=d[0].source:d.length>1&&(r.allOf=[...d.map(h=>({...e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0"?{type:"string"}:{},pattern:h.source}))])}},RM=(n,e,t,i)=>{const r=t,{minimum:s,maximum:a,multipleOf:o,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=xn(n);r.type=u?"integer":"number";const d=typeof l=="number"&&l>=(s??Number.NEGATIVE_INFINITY),h=typeof c=="number"&&c<=(a??Number.POSITIVE_INFINITY),f=e.target==="draft-04"||e.target==="openapi-3.0";if(d?f?(r.minimum=l,r.exclusiveMinimum=!0):r.exclusiveMinimum=l:typeof s=="number"&&(r.minimum=s),h?f?(r.maximum=c,r.exclusiveMaximum=!0):r.exclusiveMaximum=c:typeof a=="number"&&(r.maximum=a),o){const g=new Set;for(const p of o)Number.isFinite(p)&&p!==0?g.add(Math.abs(p)):Ri(n,e,r,i,`A multipleOf divisor of ${p} cannot be represented in JSON Schema`);const[b,...m]=g;b!==void 0&&(r.multipleOf=b),m.length&&(r.allOf=[...r.allOf??[],...m.map(p=>({multipleOf:p}))])}},CM=(n,e,t,i)=>{t.type="boolean"},PM=(n,e,t,i)=>{t.not={}},DM=(n,e,t,i)=>{},FM=(n,e,t,i)=>{const r=n._zod.def,s=rc(r.entries);if(s.length===0){t.not={};return}s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),t.enum=s},IM=(n,e,t,i)=>{const r=n._zod.def;if(r.values.length===0){t.not={};return}const s=[];for(const a of r.values)if(a===void 0){if(Ri(n,e,t,i,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(Ri(n,e,t,i,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(a))}else s.push(a);if(s.length!==0)if(s.length===1){const a=s[0];t.type=a===null?"null":typeof a,e.target==="draft-04"||e.target==="openapi-3.0"?t.enum=[a]:t.const=a}else s.every(a=>typeof a=="number")&&(t.type="number"),s.every(a=>typeof a=="string")&&(t.type="string"),s.every(a=>typeof a=="boolean")&&(t.type="boolean"),s.every(a=>a===null)&&(t.type="null"),t.enum=s},LM=(n,e,t,i)=>{Ri(n,e,t,i,"Custom types cannot be represented in JSON Schema")},NM=(n,e,t,i)=>{Ri(n,e,t,i,"Transforms cannot be represented in JSON Schema")},UM=(n,e,t,i)=>{const r=t,s=n._zod.def,{minimum:a,maximum:o}=xn(n);typeof a=="number"&&(r.minItems=a),typeof o=="number"&&(r.maxItems=o),r.type="array",r.items=It(s.element,e,{...i,path:[...i.path,"items"]})};function _s(n){const e=n._zod.def;return e.type==="pipe"&&e.in._zod.traits.has("$ZodTransform")?_s(e.out):e.type==="catch"?_s(e.innerType):n._zod.optin}const OM=(n,e,t,i)=>{const r=t,s=n._zod.def,a=s.shape;if(Object.getOwnPropertySymbols(a).length&&Ri(n,e,r,i,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(const l in a)Si(r.properties,l,It(a[l],e,{...i,path:[...i.path,"properties",l]}));const c=[];for(const l of Object.keys(a)){const u=s.shape[l];(e.io==="input"?_s(u)===void 0:u._zod.optout===void 0)&&c.push(l)}c.length>0&&(r.required=c),s.catchall?._zod.def.type==="never"?r.additionalProperties=!1:s.catchall?s.catchall&&(r.additionalProperties=It(s.catchall,e,{...i,path:[...i.path,"additionalProperties"]})):e.io==="output"&&(r.additionalProperties=!1)},kM=(n,e,t,i)=>{const r=n._zod.def,s=r.inclusive===!1,a=r.options.map((o,c)=>It(o,e,{...i,path:[...i.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=a:t.anyOf=a},zM=(n,e,t,i)=>{const r=n._zod.def,s=It(r.left,e,{...i,path:[...i.path,"allOf",0]}),a=It(r.right,e,{...i,path:[...i.path,"allOf",1]}),o=l=>"allOf"in l&&Object.keys(l).length===1,c=[...o(s)?s.allOf:[s],...o(a)?a.allOf:[a]];t.allOf=c,e.intersections.push(c)},BM=(n,e,t,i)=>{const r=t,s=n._zod.def;r.type="array";const a=e.target==="draft-2020-12"?"prefixItems":"items",o=e.target==="draft-2020-12"||e.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((b,m)=>It(b,e,{...i,path:[...i.path,a,m]})),l=s.rest?It(s.rest,e,{...i,path:[...i.path,o,...e.target==="openapi-3.0"?[s.items.length]:[]]}):null;let u=s.items.length;for(;u>0;){const b=s.items[u-1];if(!(e.io==="input"?_s(b)!==void 0:b._zod.optout==="optional"))break;u--}const d=s.items.length,h=!s.rest;e.target==="draft-2020-12"?(r.prefixItems=c,h?r.items=!1:l&&(r.items=l),u>0&&(r.minItems=u),h&&(r.maxItems=d)):e.target==="openapi-3.0"?(r.items={anyOf:c},l&&r.items.anyOf.push(l),u>0&&(r.minItems=u),h&&(r.maxItems=d)):(r.items=c,h?r.additionalItems=!1:l&&(r.additionalItems=l),u>0&&(r.minItems=u),h&&(r.maxItems=d));const{minimum:f,maximum:g}=xn(n);typeof f=="number"&&(r.minItems=f),typeof g=="number"&&(r.maxItems=g)};function Cc(n,e,t){if(e.$ref){if(t.has(e))return e;t.add(e);const g=n.get(e)?.def;if(!g)return e;const b=Cc(n,g,t);return b===g?e:b}for(const g of["anyOf","oneOf"]){const b=e[g];if(!Array.isArray(b))continue;const m=b.map(p=>Cc(n,p,t));m.some((p,y)=>p!==b[y])&&(e={...e,[g]:m})}const i=Array.isArray(e.type)?e.type:[e.type],r=!i.includes("string")&&i.some(g=>g==="number"||g==="integer"),s=e.enum??(e.const!==void 0?[e.const]:void 0);if(!r&&!s?.some(g=>typeof g=="number"))return e;const{minimum:a,maximum:o,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:h,...f}=e;return f.enum?f.enum=f.enum.map(g=>typeof g=="number"?String(g):g):typeof f.const=="number"&&(f.const=String(f.const)),r&&(f.type="string",s||(f.pattern=(i.includes("number")?_c:Zx).source)),f}const Pc=new WeakMap;function GM(n){const e=new Map;for(const i of n.seen.values())i.def&&!e.has(i.schema)&&e.set(i.schema,i);const t=new Map;for(const i of Pc.get(n)??[]){const r=n.seen.get(i),s=(r?.def??r?.schema)?.propertyNames;if(!s||s===!0||t.has(s))continue;const a=Cc(e,s,new Set);a!==s&&t.set(s,a)}if(t.size)for(const i of n.seen.values())for(const r of[i.schema,i.def]){const s=r&&t.get(r.propertyNames);s&&(r.propertyNames=s)}}const VM=(n,e,t,i)=>{const r=t,s=n._zod.def;r.type="object";const a=s.keyType,o=xn(a).patterns;if(s.mode==="loose"&&o&&o.size>0){const u=It(s.valueType,e,{...i,path:[...i.path,"patternProperties","*"]});r.patternProperties={};for(const d of o)Si(r.patternProperties,Ah(d).source,u)}else{if(e.target==="draft-07"||e.target==="draft-2020-12"){r.propertyNames=It(s.keyType,e,{...i,path:[...i.path,"propertyNames"]});let u=Pc.get(e);u||(u=[],Pc.set(e,u),e.deferred.push(()=>GM(e))),u.push(n)}r.additionalProperties=It(s.valueType,e,{...i,path:[...i.path,"additionalProperties"]})}const c=a._zod.values,l=e.io==="input"&&_s(s.valueType)!==void 0;if(c&&!s.partial&&!l){const u=[...c].filter(d=>typeof d=="string"||typeof d=="number");u.length>0&&(r.required=u.map(String))}},HM=(n,e,t,i)=>{const r=n._zod.def,s=It(r.innerType,e,i),a=e.seen.get(n);e.target==="openapi-3.0"?(a.ref=r.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},WM=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Dc=Symbol();function Rh(n,e,t,i,r){let s=!1;const a=JSON.stringify(n,(o,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Ri(e,t,i,r,"BigInt defaults cannot be represented in JSON Schema"),Dc):JSON.parse(a)}const qM=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;const a=Rh(r.defaultValue,n,e,t,i);a!==Dc&&(t.default=a)},XM=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);if(s.ref=r.innerType,e.io!=="input")return;const a=Rh(r.defaultValue,n,e,t,i);a!==Dc&&(t._prefault=a)},$M=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{Ri(n,e,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},jM=(n,e,t,i)=>{const r=n._zod.def,s=r.in._zod.traits.has("$ZodTransform"),a=e.io==="input"?s?r.out:r.in:r.out;It(a,e,i);const o=e.seen.get(n);o.ref=a},KM=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType,t.readOnly=!0},Ch=(n,e,t,i)=>{const r=n._zod.def;It(r.innerType,e,i);const s=e.seen.get(n);s.ref=r.innerType},Ph=new WeakSet([Object.prototype,Error.prototype]);function Ca(n,e,t){Object.defineProperty(n,e,{configurable:!0,enumerable:!1,get(){const i=t(this);return Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,e,{value:i,configurable:!0,writable:!0})}})}const yn=J("ZodError",(n,e)=>{cx.init(n,e),n.name="ZodError";const t=Object.getPrototypeOf(n);Ph.has(t)||(Ph.add(t),Ca(t,"format",i=>r=>dx(i,r)),Ca(t,"flatten",i=>r=>ux(i,r)),Ca(t,"addIssue",i=>r=>{i.issues.push(r),i.message=JSON.stringify(i.issues,sc,2)}),Ca(t,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,sc,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),ZM=pc(yn),JM=mc(yn),YM=gc(yn),QM=bc(yn),e1=bx(yn),t1=vx(yn),n1=_x(yn),i1=xx(yn),r1=yx(yn),s1=Sx(yn),a1=Mx(yn),o1=Tx(yn);function c1(){_n.localeError||Wn(ES())}function xs(){_n.memoizer||Wn({memoizer:MS()})}const Ct=J("ZodType",(n,e)=>(c1(),Et.init(n,e),n.def=e,n.type=e.type,n),{check(...n){const e=this.def;return this.clone(pn(e,{checks:[...e.checks??[],...n.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...n){return this.check(...n)},clone(n,e){return Mi(this,n,e)},brand(){return this},register(n,e){return n.add(this,e),this},refine(n,e){return this.check(aT(n,e))},superRefine(n,e){return this.check(oT(n,e))},overwrite(n){return this.check(Fr(n))},optional(){return Oh(this)},exactOptional(){return $1(this)},nullable(){return zh(this)},nullish(){return Oh(zh(this))},nonoptional(n){return Q1(this,n)},array(){return Nr(this)},or(n){return Ci([this,n])},and(n){return G1(this,n)},transform(n){return Gh(this,X1(n))},default(n){return Z1(this,n)},prefault(n){return Y1(this,n)},catch(n){return tT(this,n)},pipe(n){return Gh(this,n)},readonly(){return rT(this)},describe(n){const e=this.clone();return bs.add(e,{description:n}),e},meta(...n){if(n.length===0)return bs.get(this);const e=this.clone();return bs.add(e,n[0]),e},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(n,...e){return e.length===0?n(this):n(this,...e)},get"~standard"(){return xd(this,"~standard",{...Fd(this),jsonSchema:{input:Ra(this,"input"),output:Ra(this,"output")}})},set"~standard"(n){Ei(this,"~standard",n)},parse:function n(e,t){return ZM(this,e,t,{callee:n})},parseAsync:async function n(e,t){return await JM(this,e,t,{callee:n})},safeParse(n,e){return YM(this,n,e)},async safeParseAsync(n,e){return QM(this,n,e)},get spa(){return this?.safeParseAsync},set spa(n){Ei(this,"spa",n)},validate(n,e){return px(this,n,e)},validateAsync(n,e){return gx(this,n,e)},encode:function n(e,t){return e1(this,e,t,{callee:n})},decode:function n(e,t){return t1(this,e,t,{callee:n})},encodeAsync:async function n(e,t){return await n1(this,e,t,{callee:n})},decodeAsync:async function n(e,t){return await i1(this,e,t,{callee:n})},safeEncode(n,e){return r1(this,n,e)},safeDecode(n,e){return s1(this,n,e)},async safeEncodeAsync(n,e){return a1(this,n,e)},async safeDecodeAsync(n,e){return o1(this,n,e)},toJSONSchema(n){return MM(this,{})(n)},get description(){return bs.get(this)?.description},get _def(){return this._zod.def}}),Dh=J("_ZodString",(n,e)=>{yc.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>AM(n,t,i)},yd({format:n=>xn(n).format??null,minLength:n=>xn(n).minimum??null,maxLength:n=>xn(n).maximum??null},{regex(...n){return this.check(oM(...n))},includes(...n){return this.check(uM(...n))},startsWith(...n){return this.check(dM(...n))},endsWith(...n){return this.check(hM(...n))},min(...n){return this.check(Aa(...n))},max(...n){return this.check(lh(...n))},length(...n){return this.check(uh(...n))},nonempty(...n){return this.check(Aa(1,...n))},lowercase(n){return this.check(cM(n))},uppercase(n){return this.check(lM(n))},trim(){return this.check(pM())},normalize(...n){return this.check(fM(...n))},toLowerCase(){return this.check(mM())},toUpperCase(){return this.check(gM())},slugify(){return this.check(bM())}})),l1=J("ZodString",(n,e)=>{yc.init(n,e),Dh.init(n,e)},{email(n){return this.check(PS(p1,n))},url(n){return this.check(US(g1,n))},jwt(n){return this.check(JS(D1,n))},emoji(n){return this.check(OS(b1,n))},guid(n){return this.check(DS(m1,n))},uuid(n){return this.check(FS(Pa,n))},uuidv4(n){return this.check(IS(Pa,n))},uuidv6(n){return this.check(LS(Pa,n))},uuidv7(n){return this.check(NS(Pa,n))},nanoid(n){return this.check(kS(v1,n))},cuid(n){return this.check(zS(_1,n))},cuid2(n){return this.check(BS(x1,n))},ulid(n){return this.check(GS(y1,n))},base64(n){return this.check(jS(R1,n))},base64url(n){return this.check(KS(C1,n))},xid(n){return this.check(VS(S1,n))},ksuid(n){return this.check(HS(M1,n))},ipv4(n){return this.check(WS(T1,n))},ipv6(n){return this.check(qS(w1,n))},cidrv4(n){return this.check(XS(E1,n))},cidrv6(n){return this.check($S(A1,n))},e164(n){return this.check(ZS(P1,n))},datetime(n){return this.check(YS(u1,n))},date(n){return this.check(QS(d1,n))},time(n){return this.check(eM(h1,n))},duration(n){return this.check(tM(f1,n))}});function qn(n){return CS(l1,n)}const Dt=J("ZodStringFormat",(n,e)=>{Rt.init(n,e),Dh.init(n,e)}),u1=J("ZodISODateTime",(n,e)=>{Dy.init(n,e),Dt.init(n,e)}),d1=J("ZodISODate",(n,e)=>{Fy.init(n,e),Dt.init(n,e)}),h1=J("ZodISOTime",(n,e)=>{Iy.init(n,e),Dt.init(n,e)}),f1=J("ZodISODuration",(n,e)=>{Ly.init(n,e),Dt.init(n,e)}),p1=J("ZodEmail",(n,e)=>{by.init(n,e),Dt.init(n,e)}),m1=J("ZodGUID",(n,e)=>{my.init(n,e),Dt.init(n,e)}),Pa=J("ZodUUID",(n,e)=>{gy.init(n,e),Dt.init(n,e)}),g1=J("ZodURL",(n,e)=>{My.init(n,e),Dt.init(n,e)}),b1=J("ZodEmoji",(n,e)=>{Ty.init(n,e),Dt.init(n,e)}),v1=J("ZodNanoID",(n,e)=>{wy.init(n,e),Dt.init(n,e)}),_1=J("ZodCUID",(n,e)=>{Ey.init(n,e),Dt.init(n,e)}),x1=J("ZodCUID2",(n,e)=>{Ay.init(n,e),Dt.init(n,e)}),y1=J("ZodULID",(n,e)=>{Ry.init(n,e),Dt.init(n,e)}),S1=J("ZodXID",(n,e)=>{Cy.init(n,e),Dt.init(n,e)}),M1=J("ZodKSUID",(n,e)=>{Py.init(n,e),Dt.init(n,e)}),T1=J("ZodIPv4",(n,e)=>{Ny.init(n,e),Dt.init(n,e)}),w1=J("ZodIPv6",(n,e)=>{Oy.init(n,e),Dt.init(n,e)}),E1=J("ZodCIDRv4",(n,e)=>{ky.init(n,e),Dt.init(n,e)}),A1=J("ZodCIDRv6",(n,e)=>{By.init(n,e),Dt.init(n,e)}),R1=J("ZodBase64",(n,e)=>{Gy.init(n,e),Dt.init(n,e)}),C1=J("ZodBase64URL",(n,e)=>{Hy.init(n,e),Dt.init(n,e)}),P1=J("ZodE164",(n,e)=>{Wy.init(n,e),Dt.init(n,e)}),D1=J("ZodJWT",(n,e)=>{Xy.init(n,e),Dt.init(n,e)}),Fh=J("ZodNumber",(n,e)=>{zd.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>RM(n,t,i,r),n.isFinite=!0},yd({minValue:n=>{const{minimum:e,exclusiveMinimum:t}=xn(n);return Math.max(e??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:n=>{const{maximum:e,exclusiveMaximum:t}=xn(n);return Math.min(e??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:n=>{const{isInt:e,multipleOf:t}=xn(n);return!!e||!!t?.some(Number.isSafeInteger)},format:n=>xn(n).format??null},{gt(n,e){return this.check(oh(n,e))},gte(n,e){return this.check(Ac(n,e))},min(n,e){return this.check(Ac(n,e))},lt(n,e){return this.check(ah(n,e))},lte(n,e){return this.check(Ec(n,e))},max(n,e){return this.check(Ec(n,e))},int(n){return this.check(Ih(n))},safe(n){return this.check(Ih(n))},positive(n){return this.check(oh(0,n))},nonnegative(n){return this.check(Ac(0,n))},negative(n){return this.check(ah(0,n))},nonpositive(n){return this.check(Ec(0,n))},multipleOf(n,e){return this.check(ch(n,e))},step(n,e){return this.check(ch(n,e))},finite(){return this}}));function je(n){return nM(Fh,n)}const F1=J("ZodNumberFormat",(n,e)=>{$y.init(n,e),Fh.init(n,e)});function Ih(n){return iM(F1,n)}const I1=J("ZodBoolean",(n,e)=>{jy.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>CM(n,t,i)});function In(n){return rM(I1,n)}const L1=J("ZodUnknown",(n,e)=>{Ky.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>DM()});function Lh(){return sM(L1)}const N1=J("ZodNever",(n,e)=>{Zy.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>PM(n,t,i)});function U1(n){return aM(N1,n)}const O1=J("ZodArray",(n,e)=>{xs(),Qy.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>UM(n,t,i,r),n.element=e.element},{min(n,e){return this.check(Aa(n,e))},nonempty(n){return this.check(Aa(1,n))},max(n,e){return this.check(lh(n,e))},length(n,e){return this.check(uh(n,e))},unwrap(){return this.element}});function Nr(n,e){return vM(O1,n,e)}const k1=J("ZodObject",(n,e)=>{xs(),nS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>OM(n,t,i,r),tx(n,"shape",t=>t._zod.def.shape,!1)},{keyof(){return ln(Object.keys(this._zod.def.shape))},catchall(n){return this.clone(pn(this._zod.def,{catchall:n}))},passthrough(){return this.clone(pn(this._zod.def,{catchall:Lh()}))},loose(){return this.clone(pn(this._zod.def,{catchall:Lh()}))},strict(){return this.clone(pn(this._zod.def,{catchall:U1()}))},strip(){return this.clone(pn(this._zod.def,{catchall:void 0}))},extend(n){return W_(this,n)},safeExtend(n){return q_(this,n)},merge(n){return X_(this,n)},pick(n){return V_(this,n)},omit(n){return H_(this,n)},partial(...n){return vd(Ic,this,n[0])},exactPartial(...n){return vd(kh,this,n[0],"exactPartial")},required(...n){return $_(Bh,this,n[0])}});function Ue(n,e){const t={type:"object",shape:n??{},...Ce(e)};return new k1(t)}const z1=J("ZodUnion",(n,e)=>{iS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>kM(n,t,i,r),n.options=e.options});function Ci(n,e){return new z1({type:"union",options:n,...Ce(e)})}const B1=J("ZodIntersection",(n,e)=>{rS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>zM(n,t,i,r)});function G1(n,e){return new B1({type:"intersection",left:n,right:e})}const V1=J("ZodTuple",(n,e)=>{xs(),sS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>BM(n,t,i,r)},{rest(n){return this.clone({...this._zod.def,rest:n})},partial(){const n=this._zod.def;if(n.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...n,items:n.items.map(e=>new Ic({type:"optional",innerType:e}))})}});function H1(n,e,t){const i=e instanceof Et,r=i?t:e,s=i?e:null;return new V1({type:"tuple",items:n,rest:s,...Ce(r)})}const Nh=J("ZodRecord",(n,e)=>{xs(),aS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>VM(n,t,i,r),n.keyType=e.keyType,n.valueType=e.valueType});function Uh(n,e,t){return!e||!e._zod?new Nh({type:"record",keyType:qn(),valueType:n,...Ce(e)}):new Nh({type:"record",keyType:n,valueType:e,...Ce(t)})}const Fc=J("ZodEnum",(n,e)=>{oS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(i,r,s)=>FM(n,i,r),n.enum=e.entries,n.options=[...n._zod.values];const t=new Set(Object.keys(e.entries));n.extract=(i,r)=>{const s={};for(const a of i)if(t.has(a))s[a]=e.entries[a];else throw new Error(`Key ${a} not found in enum`);return new Fc({...e,checks:[],...Ce(r),entries:s})},n.exclude=(i,r)=>{const s={...e.entries};for(const a of i)if(t.has(a))delete s[a];else throw new Error(`Key ${a} not found in enum`);return new Fc({...e,checks:[],...Ce(r),entries:s})}});function ln(n,e){const t=Array.isArray(n)?Object.fromEntries(n.map(i=>[i,i])):n;return new Fc({type:"enum",entries:t,...Ce(e)})}const W1=J("ZodLiteral",(n,e)=>{cS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>IM(n,t,i,r),n.values=new Set(e.values),Object.defineProperty(n,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function Ze(n,e){return new W1({type:"literal",values:Array.isArray(n)?n:[n],...Ce(e)})}const q1=J("ZodTransform",(n,e)=>{xs(),lS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>NM(n,t,i,r),n._zod.parse=(t,i)=>{if(i.direction==="backward")throw new Td(n.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(ps(s,t.value,e));else{const a=s;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=n),t.issues.push(ps(a))}};const r=e.transform(t.value,t);return r instanceof Promise?r.then(s=>(t.value=s,t)):(t.value=r,t)}});function X1(n){return new q1({type:"transform",transform:n})}const Ic=J("ZodOptional",(n,e)=>{Kd.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Ch(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Oh(n){return new Ic({type:"optional",innerType:n})}const kh=J("ZodExactOptional",(n,e)=>{uS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>Ch(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function $1(n){return new kh({type:"optional",innerType:n})}const j1=J("ZodNullable",(n,e)=>{dS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>HM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function zh(n){return new j1({type:"nullable",innerType:n})}const K1=J("ZodDefault",(n,e)=>{hS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>qM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeDefault=n.unwrap});function Z1(n,e){return new K1({type:"default",innerType:n,get defaultValue(){return typeof e=="function"?e():pd(e)}})}const J1=J("ZodPrefault",(n,e)=>{fS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>XM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Y1(n,e){return new J1({type:"prefault",innerType:n,get defaultValue(){return typeof e=="function"?e():pd(e)}})}const Bh=J("ZodNonOptional",(n,e)=>{pS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>WM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function Q1(n,e){return new Bh({type:"nonoptional",innerType:n,...Ce(e)})}const eT=J("ZodCatch",(n,e)=>{mS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>$M(n,t,i,r),n.unwrap=()=>n._zod.def.innerType,n.removeCatch=n.unwrap});function tT(n,e){return new eT({type:"catch",innerType:n,catchValue:typeof e=="function"?e:ix(e)})}const nT=J("ZodPipe",(n,e)=>{gS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>jM(n,t,i,r),n.in=e.in,n.out=e.out});function Gh(n,e){return new nT({type:"pipe",in:n,out:e})}const iT=J("ZodReadonly",(n,e)=>{bS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>KM(n,t,i,r),n.unwrap=()=>n._zod.def.innerType});function rT(n){return new iT({type:"readonly",innerType:n})}const sT=J("ZodCustom",(n,e)=>{vS.init(n,e),Ct.init(n,e),n._zod.processJSONSchema=(t,i,r)=>LM(n,t,i,r)});function aT(n,e={}){return _M(sT,n,e)}function oT(n,e){return xM(n,e)}const Vh=3,Kt=24,Lc=Kt-2,cT=6,lT=24,Nc=12,$i=8,Da=8,uT=6,dT=5,hT=3600,Uc=3,un=8,Oc=["Mine","Refinery","Shipyard","Extractor","Artillery","Harvester","ShieldGenerator","Gate","Armory","Foundry","Assembler"],Hh=Ue({gatePairs:je().int().min(0).max(Kt/2).optional(),autonomousArtillery:je().int().min(0).max($i).optional(),wildShields:je().int().min(0).max($i).optional(),defenseTurrets:je().int().min(0).max($i).optional(),fighterPeoples:je().int().min(0).max(Da).optional(),specializedSites:je().int().min(0).max(Kt*un).optional(),independentProducer:ln(["random","off","Mine","Refinery","Extractor"]).optional(),nomadFleets:je().int().min(0).max(Nc).optional(),nomadShips:je().int().min(0).max(uT).optional(),nomadStaySeconds:je().int().min(dT).max(hT).optional(),subFtlFactions:Ci([Ze("random"),je().int().min(0).max(Lc)]).optional(),subFtlFighterCap:je().int().min(cT).max(lT).optional(),systemCount:je().int().min(Vh).max(Kt),planetsMin:je().int().min(Uc).max(un),planetsMax:je().int().min(Uc).max(un)}).strict().refine(n=>(n.gatePairs??0)<=Math.floor(n.systemCount/2),"Each ancient Gate mouth needs its own system.").refine(n=>n.planetsMin<=n.planetsMax,"The minimum planet count exceeds the maximum."),li=je().finite().positive(),ys=qn().trim().min(1).max(80),kc=qn().regex(/^[a-zA-Z0-9_-]{1,100}$/),Ss=qn().regex(/^#[0-9a-fA-F]{6}$/),Fa=je().finite().min(-Math.PI*2).max(Math.PI*2),Ur=["rocky","desert","volcanic","ice","ocean","gas","metallic","crystalline"],fT=Ue({id:kc,name:ys,kind:ln(Ur),specialization:ln(Oc).optional(),surveyed:Ze(!0).optional(),sites:Nr(Nr(ln(Oc)).nonempty()).max(2).refine(n=>new Set(n.flat()).size===n.flat().length,"A building must have a unique orbital site.").optional(),radiusEarth:li.min(.2).max(20),orbit:Ue({radiusAU:li.min(.1).max(100),periodDays:li.min(1).max(1e6),phase:Fa}).strict(),rotationHours:li.min(1).max(1e3),axialTilt:Fa,moonCount:je().int().min(0).max(4).optional(),appearance:Ue({seed:je().int().min(0).max(4294967295),color:Ss,accent:Ss,atmosphere:je().min(0).max(1),atmosphereColor:Ss,rings:Ue({innerRadius:li.min(1.2).max(2),outerRadius:li.min(2.05).max(3.5),color:Ss,opacity:je().min(.1).max(1)}).strict().nullable()}).strict(),resources:Ue({Metals:je().int().min(0).max(100),Volatiles:je().int().min(0).max(100),Crystals:je().int().min(0).max(100).optional(),Fissiles:je().int().min(0).max(100).optional()}).strict()}).strict().refine(n=>n.surveyed?!!n.sites?.length:n.resources.Metals+n.resources.Volatiles>0,"A surveyed planet needs a build site and a historical planet needs a resource."),pT=Ue({id:kc,name:ys,frontierApproach:Ze(!0).optional(),position:H1([je().finite().min(-48).max(48),je().finite().min(-48).max(48),je().finite().min(-48).max(48)]),plane:Ue({tilt:Fa,node:Fa}).strict(),star:Ue({id:kc,name:ys,spectralClass:ln(["A","F","G","K","M"]),massSolar:li.min(.1).max(5),radiusSolar:li.min(.1).max(5),temperatureK:li.min(2e3).max(12e3),color:Ss}).strict(),planets:Nr(fT).min(Uc).max(un)}).strict(),mT=Ue({schemaVersion:Ze(1),generator:Ue({name:Ze("hostile-universe"),version:ys,subFtlRandomMin:Ze(0).optional(),startingSystems:je().int().min(1).max(4).optional()}).strict(),seed:qn().min(1).max(100),name:ys,config:Hh,systems:Nr(pT).min(Vh).max(Kt)}).strict().superRefine((n,e)=>{const t=r=>e.addIssue({code:"custom",message:r});n.systems.length!==n.config.systemCount&&t("System count does not match configuration.");const i=new Set;for(const r of n.systems){(r.planets.length<n.config.planetsMin||r.planets.length>n.config.planetsMax)&&t(`Invalid planet count in ${r.name}.`);for(const a of[r,r.star,...r.planets])i.has(a.id)&&t(`Duplicate ID: ${a.id}.`),i.add(a.id);let s=r.star.radiusSolar*.00465047;for(const a of r.planets){const o=a.radiusEarth*42635e-9*(a.appearance.rings?.outerRadius??1);a.orbit.radiusAU-o<=s&&t(`Overlapping or unordered orbits in ${r.name}.`),s=a.orbit.radiusAU+o}}for(let r=0;r<n.systems.length;r++)for(let s=0;s<r;s++){const a=n.systems[r].position,o=n.systems[s].position;Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2])<3&&t("Systems are too close together.")}});function zc(n,e){return n.moonCount??(n.kind==="gas"?2:e===0||n.appearance.seed%3===0?1:0)}function Wh(n){return typeof n=="object"&&n!==null&&(Object.values(n).forEach(Wh),Object.freeze(n)),n}const qh=new WeakSet;function gT(n){if(typeof n=="object"&&n!==null&&qh.has(n))return n;const e=Wh(mT.parse(n));return qh.add(e),e}const Xh={player:0,enemy:1,rival:2,frontier:3,neutral:4},$h=32,jh=Nc,Kh=$h+jh,Zh=Kh+Da;function Jh(n){if(Object.hasOwn(Xh,n))return Xh[n];const e=/^subftl-([1-9]\d*)$/.exec(n);if(e&&Number(e[1])<=Lc)return 4+Number(e[1]);const t=/^nomad-([1-9]\d*)$/.exec(n);if(t&&Number(t[1])<=jh)return $h-1+Number(t[1]);const i=/^(flock|sentry)-([1-9]\d*)$/.exec(n);if(i&&Number(i[2])<=(i[1]==="flock"?Da:$i))return(i[1]==="flock"?Kh:Zh)+Number(i[2])-1;const r=/^(battery|ward)-([1-9]\d*)$/.exec(n);if(r&&Number(r[2])<=$i)return Zh+(r[1]==="battery"?1:2)*$i+Number(r[2])-1;throw new RangeError(`Unknown faction ${n}`)}const Yh=[{roots:"Ismer Talven Odran Selvar Nerem Anvel Elsin Caldrin Veylor Imbril Orvel Darsen",glosses:["winter harbour","tide clock","sunken quay","pilots’ oath","inland sea","windward passage","last mooring","deep channel","distant lantern","sheltered water","estuary","low tide"],endings:["i","ai","en","eth","or"],institutions:["Soundings Office","Compact of Pilots","Harbour Commonwealth","Tide Assembly"]},{roots:"Keth Tarash Ithrek Marukh Vardek Soreth Ulmar Kherav Oshren Tebrak Adreth Iskor",glosses:["first furnace","firebreak","braced arch","deep seam","sealed crucible","casting floor","low vault","hollow mountain","banked coals","hammer stroke","buried gate","furnace draft"],endings:["ari","esh","an","ir","ai"],institutions:["Foundry Compact","Council of Measures","Union of the Vaults","Metallurgical Directorate"]},{roots:"Avel Lurev Tirel Neral Siovan Carien Iolar Mares Edril Valien Oriel Farel",glosses:["morning orbit","season of shadow","unbroken interval","returning comet","lost meridian","proper motion","long eclipse","sickle moon","shared horizon","solar crossing","first transit","dusk line"],endings:["ei","an","ori","une","is"],institutions:["Calendar Synod","Meridian Assembly","Union of Ephemerides","Transit Commonwealth"]},{roots:"Shavar Eshnar Thesil Ashkel Noshir Veshan Ishral Shaulen Koshel Mezhar Thavol Shern",glosses:["ancestral echo","second voice","resonant chamber","sung accord","long silence","low register","summons","answering stone","shared breath","dawn chorus","underground bell","returning sound"],endings:["ai","eth","im","ar","uun"],institutions:["Chamber of Voices","Listening Houses","Convocation","Accord of Witnesses"]},{roots:"Ordan Velkar Borun Durven Ardem Torval Mardel Ursev Jorren Halvek Keldan Brasen",glosses:["common span","load-bearing pier","measured share","river crossing","foundation stone","keystone","joint claim","eastern stair","old viaduct","winter granary","treaty wall","survey marker"],endings:["ic","ai","en","ori","ar"],institutions:["League of Free Polities","Survey Authority","Federated Cantons","Common Treasury"]},{roots:"Ushen Amoun Oshen Iruv Sohel Hesur Ushal Moiren Soval Auren Yevar Holun",glosses:["floating seed","dormant garden","salt orchard","first rain","long harvest","last pollinator","shared canopy","rootstock","brackish spring","seasonal flood","shelter grove","seed vault"],endings:["ei","a","un","ath","im"],institutions:["Custodial Union","Conservatory","Council of Seasons","Graft Commonwealth"]},{roots:"Temir Sefran Vezel Ilven Damir Eltar Volsen Teymar Belisar Kerem Nasrev Sevran",glosses:["sealed ledger","first witness","common weight","land allotment","old mint","freight warrant","cleared debt","public seal","private archive","missing page","river toll","double entry"],endings:["an","id","i","esh","ai"],institutions:["Clearing Houses","Mercantile Republic","Exchange Compact","Office of Weights"]},{roots:"Raud Talur Omren Amdel Haurin Emdar Verul Saumet Aundel Molkar Roveth Duven",glosses:["dust road","open shelter","first caravan","distant well","lee of a ridge","winter relay","common trail","hollow beacon","long migration","south pass","waystone","sunward road"],endings:["en","ai","or","athi","in"],institutions:["Waystation League","Relay Confederacy","Assembly of Routes","Passage Trust"]}].map(n=>n.roots.split(" ")),Qh=Yh.length*Yh[0].length;function bT(n,e){for(;e;)[n,e]=[e,n%e];return n===1}Array.from({length:Qh},(n,e)=>e).filter(n=>bT(n,Qh));const vT=["player","neutral","enemy","rival","frontier"],_T=n=>`subftl-${n}`,xT=n=>`nomad-${n}`,yT=n=>`flock-${n}`,ST=n=>`sentry-${n}`,MT=n=>`battery-${n}`,TT=n=>`ward-${n}`,ef=[...vT,...Array.from({length:Lc},(n,e)=>_T(e+1)),...Array.from({length:Nc},(n,e)=>xT(e+1)),...Array.from({length:Da},(n,e)=>yT(e+1)),...Array.from({length:$i},(n,e)=>[ST(e+1),MT(e+1),TT(e+1)]).flat()],tf={player:"Faction 1",enemy:"Faction 2",rival:"Faction 3",frontier:"Faction 4",neutral:"Neutrals"},wT={subftl:"Sub-FTL",nomad:"Nomad fleet",sentry:"Sentry",ward:"Wild shield",battery:"Autonomous artillery",flock:"Fighter people"};function ET(n){if(Object.hasOwn(tf,n))return tf[n];const[e,t]=n.split("-");return wT[e]+" "+t}const Bc=[...ef].sort((n,e)=>Jh(n)-Jh(e)),AT=Object.fromEntries(Bc.map(n=>[n,{label:ET(n),ink:"",color:0,tint:0}]));let nf=[];function RT(n){const e=new Set(n);nf=Bc.filter(i=>e.has(i));let t=0;for(const i of[...nf,...Bc.filter(r=>!e.has(r))]){const r=i==="neutral"?P_:D_[t++],s=Number.parseInt(r.slice(1),16),a=c=>Math.round(108+(s>>c&255)*(147/255)),o=i==="neutral"?16777215:a(16)<<16|a(8)<<8|a(0);Object.assign(AT[i],{ink:r,color:s,tint:o})}}RT(ef);function on(n,e,t){const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}const Ia=180;function CT(n){return 15+Math.log2(1+n.orbit.radiusAU*3)*16}function Xn(n){return Math.pow(n.radiusEarth,.65)*1.25}function Ms(n){return 2.6+Math.sqrt(n.star.radiusSolar)*1.1}function Gc(n){const e=new Map;let t=Ms(n)+8;for(const i of n.planets){const r=Xn(i)*(i.appearance.rings?.outerRadius??1),s=Math.max(CT(i),t+r+5);e.set(i.id,s),t=s+r}return e}function PT(n,e){const t=n/1.7+e/(2*Math.PI),i=t-Math.floor(t);return 1-.84*(on(.12,.21,i)*(1-on(.34,.47,i)))}const La=10;function DT(){const n=new _r(1,10,6),e=n.getAttribute("position"),t=e.count,i=new Zm;return i.setAttribute("position",new ut([...e.array,-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setAttribute("halo",new Ut(new Uint8Array(t+4).fill(1,t),1)),i.setIndex([...n.index.array,t,t+1,t+2,t,t+2,t+3]),n.dispose(),i.instanceCount=0,i}class FT{constructor(e){this.owner=e,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new st({transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,uniforms:{focalPixels:{value:1}},vertexShader:`
      attribute vec3 site;
      attribute vec4 lensColor;
      attribute float lensRadius, strength, blink, halo;
      uniform float focalPixels;
      varying vec3 local, eyeNormal;
      varying vec4 tint;
      varying float intensity, isHalo, unresolved, close;
      void main() {
        vec4 eye = modelViewMatrix * vec4(site, 1.);
        float unitsPerPixel = max(0.001, -eye.z) / focalPixels;
        float lensPixels = lensRadius / unitsPerPixel;
        close = smoothstep(0.12, 0.55, lensPixels);
        unresolved = 1. - smoothstep(0.65, 2., lensPixels);
        float pulse = mix(1., blink, close);
        local = position;
        eyeNormal = mat3(modelViewMatrix) * position;
        if (halo > 0.5) {
          float haloPixels = mix(1.15, max(1.15, 7.5 * lensPixels), close);
          eye.xy += position.xy * unitsPerPixel * haloPixels * (0.75 + 0.25 * pulse);
        } else {
          eye.xyz += eyeNormal * lensRadius;
        }
        gl_Position = projectionMatrix * eye;
        tint = lensColor;
        intensity = strength * pulse;
        isHalo = halo;
      }`,fragmentShader:`
      varying vec3 local, eyeNormal;
      varying vec4 tint;
      varying float intensity, isHalo, unresolved, close;
      void main() {
        vec3 light;
        float alpha = intensity;
        if (isHalo > 0.5) {
          float d = length(local.xy);
          if (d >= 1.) discard;
          float core = unresolved * (1. - smoothstep(0.12, 0.29, d));
          float glow = (0.76 * exp(-5.8 * d*d) + 0.22 * exp(-2.8*d)) * (1. - smoothstep(0.65, 1., d));
          float point = 1. - smoothstep(0.55, 1., d);
          light = mix(tint.rgb, vec3(1.), tint.a * mix(0.45 * point, 0.92 * core, close));
          alpha *= mix(point, core + (1. - core) * glow, close);
        } else {
          vec3 normal = normalize(eyeNormal);
          float glass = 0.65 * smoothstep(0.1, 1.0, normal.z);
          float glint = 0.35 * pow(max(0., dot(normal, vec3(-0.36, 0.48, 0.8))), 12.);
          light = mix(tint.rgb, vec3(1.), tint.a * (0.55 + 0.45 * (glass + glint)));
        }
        gl_FragColor = vec4(light, alpha);
        #include <colorspace_fragment>
      }`});geometry=DT();mesh=new nt(this.geometry,this.material);buffer;position=new F;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(e){if(!this.buffer||e>this.buffer.count){const t=Math.max(32,e,(this.buffer?.count??0)*2),i=new Float32Array(t*La);this.buffer&&(i.set(this.buffer.array),this.geometry.dispose()),this.buffer=new cg(i,La).setUsage(35048),this.geometry.setAttribute("site",new kn(this.buffer,3,0)),this.geometry.setAttribute("lensColor",new kn(this.buffer,4,3)),this.geometry.setAttribute("lensRadius",new kn(this.buffer,1,7)),this.geometry.setAttribute("strength",new kn(this.buffer,1,8)),this.geometry.setAttribute("blink",new kn(this.buffer,1,9))}}begin(e,t,i=performance.now()/1e3,r){this.count=0,r?this.mesh.position.copy(r):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:i,this.material.uniforms.focalPixels.value=e.projectionMatrix.elements[5]*t/2}add(e,t,i,r,s=0,a){if(r<=0)return;const o=this.count+e.points.length;this.reserve(o);const c=this.buffer.array,l=e.radius*t.getMaxScaleOnAxis();for(const[u,d]of e.points.entries()){if(this.position.set(...d).applyMatrix4(t),a&&a.distanceToPoint(this.position)<0)continue;const h=this.count++*La;this.position.sub(this.mesh.position).toArray(c,h),i.toArray(c,h+3),c[h+6]=e.whiteHighlight??1,c[h+7]=l,c[h+8]=r,c[h+9]=e.steady||this.seconds===void 0?1:PT(this.seconds,s+u*.48)}}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*La),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function IT(n){const e=n.userData.practicalLamps;if(e?.points?.length)return{...e,steady:!0,color:new _e(e.color)}}function LT(n,e,t,i){const r=new FT(e);n.updateWorldMatrix(!0,!0);const s=e.matrixWorld.clone().invert(),a=new Ge;return r.begin(t,i),n.traverseVisible(o=>{const c=IT(o);c&&o.parent&&(a.multiplyMatrices(s,o.parent.matrixWorld),r.add(c,a,c.color,c.intensity))}),r.end(),r}function rf(n,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===2||e===1){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===2)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function NT(n){const e=new Map,t=new Map,i=n.clone();return sf(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function sf(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)sf(n.children[i],e.children[i],t)}class UT extends Tr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new GT(t)}),this.register(function(t){return new VT(t)}),this.register(function(t){return new JT(t)}),this.register(function(t){return new YT(t)}),this.register(function(t){return new QT(t)}),this.register(function(t){return new WT(t)}),this.register(function(t){return new qT(t)}),this.register(function(t){return new XT(t)}),this.register(function(t){return new $T(t)}),this.register(function(t){return new BT(t)}),this.register(function(t){return new jT(t)}),this.register(function(t){return new HT(t)}),this.register(function(t){return new ZT(t)}),this.register(function(t){return new KT(t)}),this.register(function(t){return new kT(t)}),this.register(function(t){return new af(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new af(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ew(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ls.extractUrlBase(e);a=ls.resolveURL(l,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new yu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===of){try{a[Je.KHR_BINARY_GLTF]=new tw(e)}catch(d){r&&r(d);return}s=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new pw(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case Je.KHR_MATERIALS_UNLIT:a[d]=new zT;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[d]=new nw(s,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[d]=new iw;break;case Je.KHR_MESH_QUANTIZATION:a[d]=new rw;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function OT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ot(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kT{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],dn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Eu(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jm(u),l.distance=d;break;case"spot":l=new Xm(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$n(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class zT{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return vi}extendParams(e,t,i){const r=[];e.color=new _e(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Gt))}return Promise.all(r)}}class BT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class GT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(s,s)}return Promise.all(r)}}class VT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class HT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class WT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],dn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Gt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class qT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class XT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(s[0],s[1],s[2],dn),Promise.all(r)}}class $T{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class jT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(s[0],s[1],s[2],dn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Gt)),Promise.all(r)}}class KT{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class ZT{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){const i=Ot(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class JT{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class YT{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}}class QT{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}}class af{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}}class ew{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const l of r.primitives)if(l.mode!==Sn.TRIANGLES&&l.mode!==Sn.TRIANGLE_STRIP&&l.mode!==Sn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(const g of d){const b=new Ge,m=new F,p=new _t,y=new F(1,1,1),T=new No(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),T.setMatrixAt(_,b.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const S=c[_];T.instanceColor=new Lo(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);wt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const of="glTF",Ts=12,cf={JSON:1313821514,BIN:5130562};class tw{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ts),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Ts,s=new DataView(e,Ts);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===cf.JSON){const l=new Uint8Array(e,Ts+a,o);this.content=i.decode(l)}else if(c===cf.BIN){const l=Ts+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const d=Hc[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=Hc[u]||u.toLowerCase();if(a[u]!==void 0){const h=i.accessors[e.attributes[u]],f=Or[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(const g in f.attributes){const b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}d(f)},o,l,dn,h)})})}}class iw{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class rw{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class lf extends yr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,b=g-l,m=-2*f+3*h,p=f-h,y=1-m,T=p-h+d;for(let _=0;_!==o;_++){const S=a[b+_+o],M=a[b+_+c]*u,E=a[g+_+o],v=a[g+_]*u;s[_]=y*S+T*M+m*E+p*v}return s}}const sw=new _t;class aw extends lf{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return sw.fromArray(s).normalize().toArray(s),s}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uf={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},df={33071:1001,33648:1002,10497:1e3},Vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ss({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),n.DefaultMaterial}function ji(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function $n(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lw(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(i){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(h)}if(r){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(h)}if(s){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function uw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dw(n){let e;const t=n.extensions&&n.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qc(t.attributes):e=n.indices+":"+qc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+qc(n.targets[i]);return e}function qc(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Xc(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fw=new Ge;class pw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new OT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new Wm(this.options.manager):this.textureLoader=new Jm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return ji(s,o,r),$n(o,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())s(u,o.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(ls.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Vc[r.type],o=Or[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new Ut(l,a,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=Vc[r.type],l=Or[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let b,m;if(f&&f!==d){const p=Math.floor(h/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count;let T=t.cache.get(y);T||(b=new l(o,p*f,r.count*f/u),T=new Mo(b,f/u),t.cache.add(y,T)),m=new kn(T,c,h%f/u,g)}else o===null?b=new l(r.count*c):b=new l(o,h,r.count*c),m=new Ut(b,c,g);if(r.sparse!==void 0){const p=Vc.SCALAR,y=Or[r.sparse.indices.componentType],T=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,S=new y(a[1],T,r.sparse.count*p),M=new l(a[2],_,r.sparse.count*c);o!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,v=S.length;E<v;E++){const w=S[E];if(m.setX(w,M[E*c]),c>=2&&m.setY(w,M[E*c+1]),c>=3&&m.setZ(w,M[E*c+2]),c>=4&&m.setW(w,M[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(s.samplers||{})[a.sampler]||{};return u.magFilter=uf[h.magFilter]||1006,u.minFilter=uf[h.minFilter]||1008,u.wrapS=df[h.wrapS]||1e3,u.wrapT=df[h.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=r.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const h=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(b){const m=new Vt(b);m.needsUpdate=!0,h(m)}),t.load(ls.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),$n(d,a),d.userData.mimeType=a.mimeType||hw(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Je.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new du,Cn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new ko,Cn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ss}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},c=s.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){const d=r[Je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],dn),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Gt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=2);const u=s.alphaMode||Wc.OPAQUE;if(u===Wc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Wc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==vi){const d=s.emissiveFactor;o.emissive=new _e().setRGB(d[0],d[1],d[2],dn)}return s.emissiveTexture!==void 0&&a!==vi&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Gt)),Promise.all(l).then(function(){const d=new a(o);return s.name&&(d.name=s.name),$n(d,s),t.associations.set(d,{materials:e}),s.extensions&&ji(r,d,s),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return hf(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=dw(l),d=r[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=hf(new At,l,t),r[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?cw(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const b=u[f],m=a[f];let p;const y=l[f];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new mm(b,y):new nt(b,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Sn.TRIANGLE_STRIP?p.geometry=rf(p.geometry,1):m.mode===Sn.TRIANGLE_FAN&&(p.geometry=rf(p.geometry,2));else if(m.mode===Sn.LINES)p=new ym(b,y);else if(m.mode===Sn.LINE_STRIP)p=new Bo(b,y);else if(m.mode===Sn.LINE_LOOP)p=new uu(b,y);else if(m.mode===Sn.POINTS)p=new is(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uw(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),$n(p,s),m.extensions&&ji(r,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&ji(r,d[0],s),d[0];const h=new tn;s.extensions&&ji(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new sn(lt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new la(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),$n(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const d=a[l];if(d){o.push(d);const h=new Ge;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Io(o,c)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){const f=r.channels[d],g=r.samplers[f.sampler],b=f.target,m=b.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],b=d[3],m=d[4],p=[];for(let T=0,_=h.length;T<_;T++){const S=h[T],M=f[T],E=g[T],v=b[T],w=m[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const R=i._createAnimationTracks(S,M,E,v,w);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}const y=new Om(s,void 0,p);return $n(y,r),y})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));const c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,fw)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){const f=u.userData.pivot,g=d[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new nu:l.length>1?u=new tn:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(s.name&&(u.userData.name=s.name,u.name=a),$n(u,s),s.extensions&&ji(i,u,s),s.matrix!==void 0){const d=new Ge;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new tn;i.name&&(s.name=r.createUniqueName(i.name)),$n(s,i),i.extensions&&ji(t,s,i);const a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){const h=c[u];h.parent!==null?s.add(NT(h)):s.add(h)}const l=u=>{const d=new Map;for(const[h,f]of r.associations)(h instanceof Cn||h instanceof Vt)&&d.set(h,f);return u.traverse(h=>{const f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Pi[s.path]===Pi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Pi[s.path]){case Pi.weights:u=as;break;case Pi.rotation:u=os;break;case Pi.translation:case Pi.scale:u=aa;break;default:i.itemSize===1?u=as:u=aa;break}const d=r.interpolation!==void 0?ow[r.interpolation]:2301,h=this._getArrayFromAccessor(i);for(let f=0,g=c.length;f<g;f++){const b=new u(c[f]+"."+Pi[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Xc(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof os?aw:lf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function mw(n,e,t){const i=e.attributes,r=new ii;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){const u=Xc(Or[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new F,c=new F;for(let l=0,u=s.length;l<u;l++){const d=s[l];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const b=Xc(Or[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new On;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function hf(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(const a in i){const o=Hc[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return et.workingColorSpace!==dn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),$n(n,e),mw(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?lw(n,e.targets,t):n})}var gw=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),s,a=WebAssembly.instantiate(r,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),T=0;T<p.length;++T){var _=p.charCodeAt(T);y[T]=_>96?_-97:_>64?_-39:_+4}for(var S=0,T=0;T<p.length;++T)y[S++]=y[T]<60?i[y[T]]:(y[T]-60)*64+y[++T];return y.buffer.slice(0,S)}function c(p,y,T,_,S,M,E){var v=p.exports.sbrk,w=_+3&-4,R=v(w*S),P=v(M.length),D=new Uint8Array(p.exports.memory.buffer);D.set(M,P);var L=y(R,_,S,P,M.length);if(L==0&&E&&E(R,w,S),T.set(D.subarray(R,R+_*S)),v(R-v(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(T){var _=T.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),T=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(T),S=d.length;S<p;++S)d[S]=f(_);for(var S=p;S<d.length;++S)d[S].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function b(p,y,T,_,S){for(var M=d[0],E=1;E<d.length;++E)d[E].pending<M.pending&&(M=d[E]);return new Promise(function(v,w){var R=new Uint8Array(T),P=++h;M.pending+=p,M.requests[P]={resolve:v,reject:w},M.object.postMessage({id:P,count:p,size:y,source:R,mode:_,filter:S},[R.buffer])})}function m(p){var y=p.data;self.ready.then(function(T){if(!y.id)return self.close();try{var _=new Uint8Array(y.count*y.size);c(T,T.exports[y.mode],_,y.count,y.size,y.source,T.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,T,_,S){c(s,s.exports.meshopt_decodeVertexBuffer,p,y,T,_,s.exports[l[S]])},decodeIndexBuffer:function(p,y,T,_){c(s,s.exports.meshopt_decodeIndexBuffer,p,y,T,_)},decodeIndexSequence:function(p,y,T,_){c(s,s.exports.meshopt_decodeIndexSequence,p,y,T,_)},decodeGltfBuffer:function(p,y,T,_,S,M){c(s,s.exports[u[S]],p,y,T,_,s.exports[l[M]])},decodeGltfBufferAsync:function(p,y,T,_,S){return d.length>0?b(p,y,T,u[_],l[S]):a.then(function(){var M=new Uint8Array(p*y);return c(s,s.exports[u[_]],M,p,y,T,s.exports[l[S]]),M})}}})();const Di=48,kr=24,Fi=8,$c=Di*kr,ws=256,Es=$c*Fi/4,ff=2048,pf=Math.ceil((Es+2*ff)/ws),bw=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ws},i/${ws}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Di}.,${kr}.)),ivec2(0),ivec2(${Di-1},${kr-1}));
  return (cell.y*${Di}+cell.x)*${Fi/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Fi};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${Es}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,vw=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Fi};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${Es}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${un},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,_w=`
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
}`;class xw{data=new Float32Array(ws*pf*4);next=new Float32Array(this.data.length);scores=new Float32Array($c*Fi);texture=new Gi(this.data,ws,pf,1023,1015);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new Ne(1,1)}};a=new F;b=new F;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,t,i,r,s,a,o){const c=this.uniforms.uHasLocalCones.value;if(!s)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=o?3:Fi;let u=a||this.lastLimit!==l;this.lastLimit=l;for(let S=0;S<i.length;S++){const M=i[S].frame.light.secondary.value;(this.stamps[S]!==M.revision||this.counts[S]!==M.count)&&(u=!0),this.stamps[S]=M.revision,this.counts[S]=M.count}if(!u)return!1;this.count=0,this.next.fill(0,0,$c*Fi),this.scores.fill(0);const d=e.projectionMatrix.elements,h=e.matrixWorldInverse,f=.5*d[5]*t,g=.5*Di*d[0],b=.5*kr*d[5],m=.5*Di*(1-d[8]),p=.5*kr*(1-d[9]);for(let S=0;S<i.length;S++){if(r[S*4+3]<=0)continue;const{frame:M,position:E}=i[S],v=M.light.secondary.value,w=v.sunRadius,R=r[S*4+1];for(let P=0;P<v.count&&this.count<ff;P++){const D=v.bodies[P],L=Math.sqrt(D.range2);this.a.set(D.x+E.x,D.y+E.y,D.z+E.z).applyMatrix4(h);const O=f*D.r/Math.max(e.near,this.a.length()-D.r),I=lt.smoothstep(O,o?.65:.33,o?1.6:1.15);if(!I)continue;const N=Math.min(L+R,D.r*L/Math.max(.001,.28*w-D.r)),k=(w+D.r)/L,H=(D.r+k*N)/Math.sqrt(Math.max(.002,1-k*k)),B=1+N/L;this.b.set(E.x+D.x*B,E.y+D.y*B,E.z+D.z*B).applyMatrix4(h);const ee=-this.a.z,ne=-this.b.z;if(Math.max(ee+D.r,ne+H)<e.near)continue;const se=this.a.x/Math.max(e.near,ee),Oe=this.a.y/Math.max(e.near,ee),Xe=this.b.x/Math.max(e.near,ne),Ie=this.b.y/Math.max(e.near,ne),j=D.r/Math.max(.001,ee-D.r),re=H/Math.max(.001,ne-H),te=m+se*g,ve=p+Oe*b,Me=m+Xe*g,Se=p+Ie*b,at=g*j*(1+Math.abs(se)),De=b*j*(1+Math.abs(Oe)),Ye=g*re*(1+Math.abs(Xe)),He=b*re*(1+Math.abs(Ie)),We=Math.max(0,Math.floor(Math.min(te-at,Me-Ye)-.15)),it=Math.min(Di-1,Math.floor(Math.max(te+at,Me+Ye)+.15)),Pt=Math.max(0,Math.floor(Math.min(ve-De,Se-He)-.15)),Ft=Math.min(kr-1,Math.floor(Math.max(ve+De,Se+He)+.15));if(We>it||Pt>Ft)continue;const ht=this.count+1,ot=Me-te,bt=Se-ve,z=Math.max(.001,ot*ot+bt*bt),Zt=Math.max(at,De),ct=Math.max(Ye,He)-Zt,C=I*Math.min(64,O);let x=!1;for(let W=Pt;W<=Ft;W++)for(let K=We;K<=it;K++){const ae=K+.5-te,ce=W+.5-ve,Z=lt.clamp((ae*ot+ce*bt)/z,0,1),Y=ae-Z*ot,le=ce-Z*bt,we=Y*Y+le*le,de=Zt+Z*ct+.95;if(we>de*de)continue;const oe=C/(1+2*Z+Math.max(0,Math.sqrt(we)-.7)),Ee=(W*Di+K)*Fi,ke=Ee+l-1;if(!this.next[Ee]){this.scores[Ee]=oe,this.next[Ee]=ht,x=!0;continue}if(oe<=this.scores[ke])continue;let ze=ke;for(;ze>Ee&&oe>this.scores[ze-1];)this.scores[ze]=this.scores[ze-1],this.next[ze]=this.next[ze-1],ze--;this.scores[ze]=oe,this.next[ze]=ht,x=!0}if(!x)continue;const V=4*(Es+2*this.count++);this.next[V]=D.x,this.next[V+1]=D.y,this.next[V+2]=D.z,this.next[V+3]=D.r,this.next[V+4]=S,this.next[V+5]=I,this.next[V+6]=N}}const y=this.count>0;if(this.uniforms.uHasLocalCones.value=y,!y)return c;const T=4*(Es+2*this.count);let _=T!==this.used||!c;for(let S=0;!_&&S<T;S++)_=this.next[S]!==this.data[S];return _&&(this.data.set(this.next.subarray(0,T)),this.texture.needsUpdate=!0,this.used=T),_}dispose(){this.texture.dispose()}}const Na=8,ui=64,jc=2*Math.PI;class yw{constructor(e){this.star=e}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:ui},()=>[]);scores=new Float64Array(Na);begin(e,t){if(this.changed=!1,this.enabled=e,this.sunRadius=t,!!this.count){this.count=0;for(const i of this.buckets)i.length=0}}add(e,t,i,r,s,a){if(!this.enabled||!(r>.001))return;e-=this.star.x,t-=this.star.y,i-=this.star.z;const o=e*e+t*t+i*i;if(o<=(this.sunRadius+r)**2)return;const c=this.count++;let l=this.bodies[c];!this.changed&&(!l||l.x!==e||l.y!==t||l.z!==i||l.r!==r||l.owner!==s)&&(this.revision++,this.changed=!0),l?(l.x=e,l.y=t,l.z=i,l.r=r,l.range2=o,l.owner=s,l.kind=a):this.bodies[c]=l={x:e,y:t,z:i,r,range2:o,owner:s,kind:a};const u=(Math.atan2(i,e)/jc+.5)*ui,d=Math.sqrt(e*e+i*i),h=this.sunRadius+r,f=d<=h?ui/2:Math.asin(h/d)*ui/jc,g=Math.floor(u-f),b=Math.min(g+ui-1,Math.floor(u+f));for(let m=g;m<=b;m++)this.buckets[m+ui&ui-1].push(c)}visibility(e,t,i,r){if(!this.count)return 1;e-=this.star.x,t-=this.star.y,i-=this.star.z;const s=e*e+t*t+i*i;if(s<=this.sunRadius*this.sunRadius)return 1;const a=Math.floor((Math.atan2(i,e)/jc+.5)*ui)&ui-1;let o=1;for(const c of this.buckets[a]){const l=this.bodies[c];if(l.owner===r)continue;const u=(e*l.x+t*l.y+i*l.z)/s;if(u<=0||u>=1)continue;const d=Math.max(0,l.range2-u*u*s),h=l.r+this.sunRadius*(1-u);if(d>h*h)continue;const f=(1-u)*(1-u)*s+d;if(f<=l.r*l.r)continue;const g=Math.asin(this.sunRadius/Math.sqrt(s)),b=Math.asin(Math.min(.9999,l.r/Math.sqrt(f))),m=Math.asin(Math.min(1,Math.sqrt(d/f)));if(o=Math.min(o,od(g,b,m)),o<=0)break}return o}select(e,t,i,r,s,a){e-=this.star.x,t-=this.star.y,i-=this.star.z;const o=e*e+t*t+i*i,c=Math.sqrt(o);let l=0;if(!this.count||c<=0)return l;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===s)continue;const h=(e*d.x+t*d.y+i*d.z)/o;if(h<=0||(h-1)*c>r)continue;const f=Math.min(1,h),g=d.r+this.sunRadius*(1-f)+f*r;if(d.range2-h*h*o>g*g)continue;const b=d.r/Math.max(.001,d.r*.08,(1-h)*c-r);if(l===a.length&&b<=this.scores[l-1])continue;let m=Math.min(l,a.length-1);for(;m>0&&b>this.scores[m-1];)a[m].copy(a[m-1]),this.scores[m]=this.scores[m-1],m--;this.scores[m]=b,a[m].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),l=Math.min(a.length,l+1)}return l}}function mf(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:Na},()=>new tt)}}}const gf=`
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
}`,Ua=`
uniform vec4 uPlanets[${un}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${Na}];
#endif
${gf}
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
    for(int i=0;i<${Na};i++){
      if(i>=uNearbyCount || visible<=0.) break;
      visible=min(visible,sourceVisibility(point,sun,uStarRadius,uNearby[i]));
    }
  #endif
  return visible;
}`,Sw=`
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
}`,Mw=new _e(1,.4,.13);function Tw(n,e){return{uStar:{value:n},uBeamStart:{value:new tt},uBeamEnd:{value:new F},uBeamTint:{value:new _e},uBlast:{value:new tt},uBlastTint:{value:Mw.clone()},uBounceBody:{value:new tt},uBounceColor:{value:new _e},occupiedBodies:{value:new Set},secondary:{value:new yw(n)},uStarlight:{value:e},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:un},()=>new tt)}}}const ww=`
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
`,Oa=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,bf=`
precision highp sampler3D;
${gf}
#ifdef FILTER_ORBITAL_SHADOWS
${bw}
#endif
${ww}
#ifdef FILTER_ORBITAL_SHADOWS
${vw}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${Kt}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${Kt}]; // RGB scattered light and a system-stable density seed
${Oa}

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

uniform vec4 uOrbitLayer[${Kt}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${Kt}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${_w}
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
  for (int i=0; i<${Kt}; i++) {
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
}`,As=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class Ew{group=new tn;dust;material;haze={value:!0};nearPan=new _t;farPan=new _t;orbitalTransmission=new Ne(1,1);constructor(){const e=$t(619),t=[],i=[],r=[],s=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:$t(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:$t(3109)}],a=new _t().setFromAxisAngle(new F(0,0,1),.42),o=new F,c=new _e;for(const{count:g,isotropic:b,radius:m,depth:p,sample:y}of s)for(let T=0;T<g;T++){const _=y()*Math.PI*2,S=T<b?y()*2-1:(y()+y()+y()-1.5)*.33,M=Math.sqrt(1-S*S);o.set(Math.cos(_)*M,S,Math.sin(_)*M).multiplyScalar(m+y()*p).applyQuaternion(a),t.push(o.x,o.y,o.z);const E=y();c.setHSL(E<.12?.055+E*.35:.55+E*.15,.09+y()*.23,.62+y()*.3),i.push(c.r,c.g,c.b),r.push(1+y()**3*2.4)}const l=new At;l.setAttribute("position",new ut(t,3)),l.setAttribute("color",new ut(i,3)),l.setAttribute("aSize",new ut(r,1)),this.material=new st({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Oa}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new is(l,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const d=[],h=[];for(let g=0;g<5600;g++){const b=e()*Math.PI*2,m=300+Math.pow(e(),.65)*10800,p=(e()+e()+e()-1.5)*3300;d.push(m*Math.cos(b),p+m*.19*Math.sin(b*2),m*Math.sin(b)),h.push(.45+e()**4*3.8)}const f=new At;f.setAttribute("position",new ut(d,3)),f.setAttribute("aSize",new ut(h,1)),this.dust=new is(f,new st({transparent:!0,depthWrite:!1,blending:2,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Oa}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,t){const i=e.getWorldDirection(new F).cross(t),r=i.length();if(r<1e-10)return;i.divideScalar(r);const s=new _t;this.nearPan.premultiply(s.setFromAxisAngle(i,r*.06)).normalize(),this.farPan.premultiply(s.setFromAxisAngle(i,r*.022)).normalize()}update(e,t,i,r,s){const a=4800*Math.tanh(Math.log(Math.max(1,t)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-a).add(e.position),this.haze.value=s,this.material.uniforms.uDensity.value=.72+Math.min(1,t/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=r*i}dispose(){this.group.traverse(e=>{e instanceof is&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Aw=`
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
}`,vf=`
${bf}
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
}`,Kc=`${vf}
void main(){projectBody(position);}`,Zc=`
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
}`,_f=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,xf=`
#define HEIGHT_PASS
${vf}
${Zc}
${_f}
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
}`,Rw=`${xf}
void main() { projectBody(reliefVertex(1.)); }`,yf=`${xf}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,Sf=`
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
}`,Cw=`
${As}
#define RECEIVER_CULLING
${Ua}
${Sf}
${Zc}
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
}`,Mf=`
precision highp sampler3D;
${As}
#define RECEIVER_CULLING
${Ua}
${Sf}
${Zc}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${Sw}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${_f}
${Aw}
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
}`,Pw=`
#define RECEIVER_CULLING
${Ua}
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
}`,Dw=`
${As}
#define RECEIVER_CULLING
${Ua}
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
}`,Fw=`
${As}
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
}`,Iw=`
${Oa}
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
}`,Lw=`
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
}`;function Nw(n){const e=$t(n),t=[],i=[],r=[],s=[];for(let o=0;o<15;o++){const c=e()*2*Math.PI,l=e()*2-1,u=Math.sqrt(1-l*l),d=new F(u*Math.cos(c),l,u*Math.sin(c)),h=new F().crossVectors(d,Math.abs(l)>.9?new F(1,0,0):new F(0,1,0)).normalize();h.applyAxisAngle(d,e()*2*Math.PI);const f=new F().crossVectors(d,h),g=.045+.24*e()**2,b=.075+.18*e(),m=e()*6.28;for(let p=0;p<3;p++){const y=t.length/3,T=(p-1)*.012,_=S=>{const M=Math.sin(Math.PI*S);return d.clone().addScaledVector(h,(2*S-1)*b).addScaledVector(f,T+M*(.11*Math.sin(m+3.7*S)+.024*Math.sin(m*2+8*S)+T)).normalize().multiplyScalar(.981+(g+T)*M*(.83+.23*Math.sin(m+3.2*S)))};for(let S=0;S<=18;S++){const M=S/18,E=_(M),v=_(M+.001).sub(_(M-.001)).normalize();for(const w of[-1,1])t.push(E.x,E.y,E.z),i.push(v.x,v.y,v.z),r.push(w,M,m+p*.42,p===1?.029:.013);if(S<18){const w=y+2*S;s.push(w,w+1,w+2,w+2,w+1,w+3)}}}}const a=new At;return a.setAttribute("position",new ut(t,3)),a.setAttribute("aTangent",new ut(i,3)),a.setAttribute("aRibbon",new ut(r,4)),a.setIndex(s),a}const Uw=`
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
}`,Ow=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class kw{group=new tn;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(e,t,i,r,s,a,o={value:0},c={value:0}){this.color=s,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.uniforms={uNoise:{value:r},...a,uColor:{value:this.color},uCool:{value:ad(e.temperatureK*.7)},uHalo:{value:new _e(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new _e(16539961).lerp(new _e(8433640),on(5400,9e3,e.temperatureK))},uTime:c,uSeed:{value:Dn(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:o,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new nt(t,new st({...l,vertexShader:Kc,fragmentShader:Fw,transparent:!0})),this.arcs=new nt(Nw(Dn(e.id)),new st({...l,vertexShader:Uw,fragmentShader:Ow,transparent:!0,side:2,depthWrite:!1,blending:2,forceSinglePass:!0})),this.halo=new nt(i,new st({...l,vertexShader:Iw,fragmentShader:Lw,transparent:!0,depthWrite:!1,blending:2})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,t,i,r=+(e.mode==="model"),s=2*e.radius/Math.max(e.pixels,1e-6),a=+(e.mode==="model")){if(this.uniforms.uWeight.value=r,this.group.visible=r>0,!this.group.visible)return;const o=e.naturalPixels??e.pixels,c=a*on(9,26,o),l=Math.min(e.pixels/2,1.04+.53*this.uniforms.uFlux.value)*s;this.opticalRadius=lt.lerp(l,e.radius,c),this.group.scale.setScalar(this.opticalRadius);const u=r*a*on(10,23,o);this.uniforms.uSurfaceWeight.value=u,this.surface.material.depthWrite=u>.99,this.surface.visible=u>.001,this.surface.rotation.y=t%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&o>25;const d=this.uniforms;d.uPoint.value=1-c,d.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,d.uPlasma.value=Number(i.plasma),d.uBloom.value=Number(i.bloom),d.uStrength.value=r*a*on(25,65,o)}photograph(e,t){this.group.scale.setScalar(e),this.opticalRadius=e,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=t}get weight(){return this.uniforms.uWeight.value}transmission(e,t,i){const r=this.uniforms;r.uBlurVariance.value=i*i,r.uExtent.value=Math.max(r.uExtent.value,3*i),r.uFocusWeight.value=t,this.surface.material.depthWrite=r.uSurfaceWeight.value*t>.99,r.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}function zw(n,e,t,i){const s=new st({uniforms:{radius:{value:6},field:{value:e},light:{value:t},phase:{value:i%4093/71}},vertexShader:`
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
      }`,side:0,transparent:!0,depthTest:!0,depthWrite:!1,blending:2}),a=new nt(n,s);return a.frustumCulled=!1,a.renderOrder=-2,a}function Bw(n,e,t){const i=new st({uniforms:{surface:{value:1/e},density:{value:t}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:0,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201}),r=new nt(n,i);return r.renderOrder=0,r}const Ii=2*Math.PI,Jc=5.25;function Gw(n,e,t){const i=$t(Dn(`open-cloud:1:${n}`)),r=[...t],s=i()*Ii,a=Math.cos(s),o=Math.sin(s),c=.48+i()*.5;for(;r.length<e;)for(let l=0;;l++){let u,d;if(l<32){const h=i()<.7,f=h?r[Math.floor(i()*r.length)]:[0,0,0],g=i()*Ii,b=h?5.5+7*i():(10+e)*Math.sqrt(i()),m=Math.cos(g)*b,p=Math.sin(g)*b*c;u=f[0]+m*a-p*o,d=f[2]+m*o+p*a}else if(e>12){const h=(l-32)%25;u=11*(h%5-2),d=11*(Math.floor(h/5)-2)}else{const h=s+(l-32)*Ii/e;u=26*Math.cos(h),d=26*Math.sin(h)}if(!(Math.hypot(u,d)>28&&(e<=12||l<32)||r.some(([h,,f])=>Math.hypot(u-h,d-f)<Jc))){r.push([u,.14*(u*a+d*o)+(i()-.5)*4,d]);break}}return r}function Vw(n,e){if(e>12)return Hw(n,e);const t=$t(Dn(`constellation:1:${n}`)),i=6.5+3*t(),r=Ii*t(),s=(t()<.5?-1:1)*(.19+.12*t()),a=[Ii*t(),Ii*t()],o=.8+2.8*t(),c=[[-i,0,0],[i,0,0]],l=e%2?[0,3*(t()-.5),(t()<.5?-1:1)*(3+9*t())]:void 0,u=l?[...c,l]:[...c];function d(m,p,y){for(let T=0;T<9;T++){const _=y?(T/8-.5)*Math.PI:t()<.65?a[m<0?0:1]+(t()-.5)*o:t()*Ii,S=y?0:p*(t()-.5)*.28,M=Math.sqrt(p*p-S*S),E=m*(i+M*Math.cos(_)),v=M*Math.sin(_);if(!(m*E<Jc/2)&&u.every(([w,,R])=>Math.hypot(E-w,v-R)>=Jc))return[E,S,v]}}for(;c.length+(l?1:0)<e;)for(let m=0;m<=24;m++){const p=m===24,y=p?18:c.length===2?5.8+t()*3.8:6+t()*(7+e*.48),T=d(-1,y,p),_=d(1,y,p);if(T&&_){c.push(T,_),u.push(T,_);break}if(p)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const h=Math.cos(s),f=Math.sin(s),g=Math.cos(r),b=Math.sin(r);return c.map(([m,p,y])=>{const T=m*h-p*f;return[T*g-y*b,m*f+p*h,T*b+y*g]})}function Hw(n,e){const t=$t(Dn(`duel-outer-reach:${n}`)),i=t()*Ii,r=6.5+3*t(),s=[[r,0,0],[r+6+2*t(),2*t()-1,2*t()-1]],a=[];for(const d of[7,14,21])for(const h of[-18,-9,9,18])a.push([d+t()-.5,6*t()-3,h+t()-.5]);for(;s.length<Math.floor(e/2);)s.push(a.splice(Math.floor(t()*a.length),1)[0]);const o=[],c=Math.cos(i),l=Math.sin(i),u=(d,h,f)=>[d*c-f*l,h,d*l+f*c];for(const[d,h,f]of s)o.push(u(-d,h,f),u(d,h,f));return e%2&&o.push(u(0,4*t()-2,10*t()-5)),o}const Ww="1.4.0",qw={systemCount:8,planetsMin:5,planetsMax:8},Ki=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],ka=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],Tf=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],wf=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],Xw={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},$w={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},jw=(n,e)=>e===0?Xw[n]:$w[n][e-1],Ef=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function Kw(n,e=qw,t="open",i,r){if(!n.trim()||n.length>100)throw new Error("The seed must contain 1 to 100 characters.");const s=Hh.parse(e),a=Dn(`1.0.0:${n}`),o=$t(a),c=[],l=Math.floor(o()*Ki.length),u=o()*Math.PI*2,d=["desert","ocean","gas","ice","volcanic","rocky"],h=Array.from({length:s.systemCount},(g,b)=>{const m=`s-${a.toString(36)}-${b}`,p=$t(Dn(`${m}:world`)),y=b<Ki.length?Ki[(l+b)%Ki.length]:b<Ki.length+ka.length?ka[(l+b-Ki.length)%ka.length]:Tf[(l+b-Ki.length-ka.length)%Tf.length],T=5.4+p()*2.2,_=s.planetsMin+Math.floor(p()*(s.planetsMax-s.planetsMin+1)),S={...Ef[(b+Math.floor(a%3))%Ef.length],id:`${m}-star`,name:y},M=$t(Dn(`${m}:architecture`)),E=Math.floor(M()*3),v=[.24,.63,.37][E]*(1+.57*M()),w=1+Math.floor(M()*(_-1)),R=M();let P=.34+p()*.12;t!=="classic"&&(P=v);const D=Array.from({length:_},(O,I)=>{const N=d[(I+b*2)%d.length],k=$t(Dn(`${m}:composition:${I}`)),H=k();let B=N;t!=="classic"&&((B==="rocky"||B==="desert")&&H<.42?B="metallic":(B==="ice"||B==="ocean")&&H<.39&&(B="crystalline"));const ee=Dn(`${m}:surface:${I}`),ne=$t(ee),se=Math.floor(ne()*3),[Oe,Xe,Ie]=jw(B,se);if(I>0){const Me=p(),Se=E===0?1.34+Me*.25:E===1?1.63+Me*.24:I===w?2.35:1.43+Me*.27;P*=t==="classic"?1.85+Me*.25:Se}const j=B==="gas"?5+p()*4:B==="rocky"?.45+p()*.45:.8+p()*1.2,re=B==="gas"&&(b%2===0||p()>.3)||B==="ice"&&p()>.8,te=!re&&(B==="rocky"&&ne()<.31||B==="volcanic"&&ne()<.19||B==="desert"&&I>0&&ne()<.14),ve=k()*.75+R*.25;return{id:`${m}-p${I}`,name:wf[(b*5+I+a%5)%wf.length],kind:B,...t==="classic"?{}:{moonCount:B==="gas"?Math.min(4,Math.floor(ve*5.2)):ve<.5?0:ve<.81?1:2},radiusEarth:j,orbit:{radiusAU:P,periodDays:365.25*Math.sqrt(P**3/S.massSolar),phase:(I*2.39996+p()*.6+u)%(Math.PI*2)},rotationHours:120+p()*500,axialTilt:(p()-.5)*1.2,appearance:{seed:ee,color:Oe,accent:Xe,atmosphereColor:Ie,atmosphere:B==="ocean"?.7:B==="gas"?.45:B==="desert"?.22:B==="ice"?.16:0,rings:re?{innerRadius:1.4,outerRadius:2.3+p()*.5,color:b%2?"#91b5c5":"#d8c5a1",opacity:.7+p()*.2}:te?{innerRadius:1.34+ne()*.32,outerRadius:2.06+ne()*.34,color:B==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+ne()*.21}:null},resources:{Metals:B==="metallic"?77+Math.round(p()*22):B==="crystalline"?40+Math.round(p()*32):B==="gas"?0:Math.round((B==="ice"||B==="ocean"?18:55)+p()*30),Volatiles:B==="metallic"?0:B==="crystalline"?38+Math.round(p()*37):B==="volcanic"||B==="rocky"?p()>.6?12:0:Math.round((B==="desert"?8:62)+p()*28)}}}),L=(b%2?1:-1)*(1.2+p()*2.5);if(b<2){const O=u+b*Math.PI/2;c.push([Math.cos(O)*T,L,Math.sin(O)*T])}return{id:m,name:y,plane:{tilt:(p()-.5)*.55,node:p()*Math.PI*2},star:S,planets:D}}),f=t==="balanced"?Vw(n,s.systemCount):Gw(n,s.systemCount,c);return gT({schemaVersion:1,generator:{name:"hostile-universe",version:s.systemCount>12?Ww:t==="classic"?"1.2.0":"1.3.0",...s.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:n,name:"Perseus Reach",config:s,systems:h.map((g,b)=>({...g,position:f[b]}))})}function Af(n,e){return n.orbit.phase+e%n.orbit.periodDays/n.orbit.periodDays*Math.PI*2}function Zw(n,e,t){const i=-e*Math.sin(t.tilt),r=e*Math.cos(t.tilt);return[n*Math.cos(t.node)+r*Math.sin(t.node),i,-n*Math.sin(t.node)+r*Math.cos(t.node)]}function Jw(n,e){return e*24%n.rotationHours/n.rotationHours*Math.PI*2}const Rf={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},Cf={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},Pf={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},Df={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function Yw(n){const e=n.appearance.seed,t=e%7,i=n.kind==="gas"?t===3?Pf:t===2?Df:t===4?Cf:Rf:n.kind==="ice"?t%3===0?Rf:Cf:n.kind==="rocky"||t%2===0?Df:Pf,r=1024,s=new Uint8Array(r*4),a=e%997/997*Math.PI*2,o=$t(e),c=Array.from({length:17},()=>({center:o(),width:.0014+.007*o(),depth:.29+.57*o()})),l=Array.from({length:5},()=>({center:o(),frequency:600+800*o(),strength:.12+.13*o()}));for(let d=0;d<r;d++){const h=(d+.5)/r,f=h+.012*Math.sin(a+h*12)*Math.sin(Math.PI*h);let g=.8+.13*Math.sin(f*97+a+1.5*Math.sin(f*28))+.07*Math.sin(f*411+2.7*Math.sin(f*59+a));for(const{center:S,frequency:M,strength:E}of l){const v=S-f;v>0&&v<.16&&(g+=E*Math.exp(-22*v)*Math.sin(M*v*(1+4*v)))}let b=1;for(const{center:S,width:M,depth:E}of c)b*=1-E*(1-lt.smoothstep(Math.abs(f-S),0,M));let m=0,p=0,y=0,T=0;for(const[S,M,E,v]of i.bands){const w=Math.min(.013,(M-S)*.27),R=E*lt.smoothstep(f,S,S+w)*(1-lt.smoothstep(f,M-w,M));m+=R,p+=R*(v>>16),y+=R*(v>>8&255),T+=R*(v&255)}const _=d*4;if(m>0){const S=.65+.36*g+.08*Math.sin(a+f*39);s[_]=Math.min(255,p/m*S),s[_+1]=Math.min(255,y/m*S),s[_+2]=Math.min(255,T/m*(S+.038*Math.sin(f*49+a))),s[_+3]=Math.round(255*Math.min(1,m*g*b))}}const u=new Gi(s,r,1);return u.colorSpace=Gt,u.generateMipmaps=!0,u.minFilter=1008,u.magFilter=1006,u.needsUpdate=!0,{texture:u,optics:new Ne(i.ice,i.dust)}}const Ff=(n,e)=>.16+(n>>>4+e)%10/100,Qw=n=>Math.min(.12,.16*Xn(n)),If={Fighter:.061,Cargo:.069,Constructor:.081,Freighter:.092,Capital:.108};function eE(n,e){return e==="light"&&(n==="Planet"||n==="Moon")?"icon":e}const Ln=(n=1,e=n)=>({near:n,far:e}),qt=(n,e,t,i=1)=>({near:1,far:i,minimum:n,threshold:e,fallback:t});function tE(){return{overrides:{},objects:{Star:qt(7,7,"light"),Planet:qt(2,2.5,"icon"),Moon:qt(2,1.8,"icon"),Shipyard:qt(15,20,"icon"),Mine:qt(12,16,"icon"),Refinery:qt(12,16,"icon"),Harvester:qt(12,16,"icon"),Armory:qt(12,16,"icon"),Foundry:qt(12,16,"icon"),Assembler:qt(12,16,"icon"),Gate:qt(12,16,"icon"),ShieldGenerator:qt(12,16,"icon"),Extractor:qt(12,16,"icon"),Artillery:qt(12,16,"icon"),Fighter:qt(2,4,"light",.55),Capital:qt(9,12,"icon",.8),Cargo:qt(2,4,"light",.6),Freighter:qt(9,11,"icon",.7),Constructor:qt(8,9,"icon",.75)},curves:{systems:Ln(),orbits:Ln(1,.85),moonOrbits:Ln(),naturalRings:Ln(),starSpin:Ln(),planetSpin:Ln(),planetOrbit:Ln(),moonSpin:Ln(),moonOrbit:Ln(),drive:Ln(1,.55),effects:Ln(1,.6)}}}const za=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],nE={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},Ba=n=>on(270,1800,n),jn=(n,e)=>n.near+(n.far-n.near)*e;function iE(n,e){const t=Math.min(1,n.near);return t+(Math.min(1,n.far)-t)*e}function rE(n,e){return e===1||n.mode==="hidden"?n:e===0?{mode:"hidden",radius:n.radius,pixels:0,signal:void 0}:{...n,visibility:e,pixels:n.pixels*e,signal:n.signal&&{...n.signal,radius:n.signal.radius*e}}}function Lf(n,e,t,i,r,s=!1){const a=e*(s?iE(n,t):jn(n,t)),o=2*a/i;let c=o<n.threshold?n.fallback:"model";if(c==="hidden"||r?.visibility===0)return{mode:"hidden",radius:a,pixels:0,signal:void 0};let l=Math.max(n.minimum,o),u;if(n.threshold>0&&(n.fallback==="icon"||n.fallback==="light")){const h=n.threshold+Math.max(4,n.threshold*.65),f=on(n.threshold,h,o),g=Math.max(r?.detail??1,r?.resolveHull?f:0),b=1-f*g;if(b>0){const m=Math.max(n.minimum,Math.min(o,n.threshold))/2,p=Math.min(1,m),y=p+(m-p)*g;u={kind:r&&g<1&&y<=1.25?"light":n.fallback,opacity:b,radius:y},r&&b===1&&(c=u.kind,l=2*y)}}const d=Math.max(a,n.minimum*i/2);return rE({mode:c,signal:u,naturalPixels:o,radius:c==="model"&&!s?d+(a-d)*(u?.opacity??0):a,pixels:l},r?.visibility??1)}class sE{days=0;pace=1;clocks=Object.fromEntries(za.map(e=>[e,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=1,this.individual.clear();for(const e of Object.values(this.clocks))e.days=0,e.rate=1}update(e,t,i,r={},s){e<this.days&&this.reset();const a=e-this.days;a>0&&(this.pace=s===void 0?1:Math.min(1,Math.max(0,Math.min(s,.25))/a));for(const[o,c]of Object.entries(r))if(c.curves)for(const l of za){if(!c.curves[l])continue;let u=this.individual.get(o);u||this.individual.set(o,u={}),u[l]??={...this.clocks[l]}}for(const[o,c]of this.individual)for(const l of za){const u=c[l];if(!u)continue;const d=r[o]?.curves?.[l];u.rate=this.pace*jn(d?{...i[l],...d}:i[l],t),u.days+=a*u.rate}for(const o of za){const c=this.clocks[o];c.rate=this.pace*jn(i[o],t),c.days+=a*c.rate}this.days=e}get hasIndividualClocks(){return this.individual.size>0}sample(e,t,i){const r=i&&this.individual.get(i)?.[e]||this.clocks[e];return r.days+(t-this.days)*r.rate}}const Nf={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"},Yc=Math.PI*2,aE=new F(0,1,0);function oE(n,e){const t=n.appearance.seed,i=Xn(n),r=zc(n,e),s=$t(t),a=[];let o=Math.max(1,n.appearance.rings?.outerRadius??0);for(let c=0;c<r;c++){const l=Ff(t,c),u=1.65+s()*.8,d=.008+.032*s(),h=(o+l+u)/(1-d),f=new _t().setFromEuler(new Un((s()-.5)*.12,s()*Yc,n.axialTilt,"ZYX")).multiply(new _t().setFromAxisAngle(aE,s()*Yc));a.push({id:n.id+".moon."+(c+1),name:n.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:h,gap:u,inner:a[c-1],plane:f,eccentricity:d,phase:s()*Yc,period:(n.kind==="gas"?.095:.065)*h**1.5}),o=h*(1+d)+l}return a}function cE(n,e,t,i,r){const s=e.light,a=e.orbitRadius(n.id),o=new tn,c=new tn;o.add(c),t.add(o),c.rotation.z=n.axialTilt;const l=n.appearance.rings,u=l?Yw(n):null,d=new Ne(l?.innerRadius??0,l?.outerRadius??0),h=1+n.appearance.atmosphere*(n.kind==="desert"?.105:.071),f=new nt(r.sphere,new st({vertexShader:yf,fragmentShader:Mf,transparent:!0,uniforms:{...r.medium,uBase:{value:new _e(n.appearance.color)},uAccent:{value:new _e(n.appearance.accent)},...s,uReceiver:{value:i},...mf(),...r.surfaces.uniforms(n.kind,n.appearance.seed),uGrain:{value:r.noise},uFineSurfaceLight:r.fineSurfaceLight,uCloudPhase:r.clouds,uWeatherTime:r.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:r.sphere.parameters.widthSegments},uDetailSwitches:r.detailSwitches,uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new F(-Math.sin(n.axialTilt),Math.cos(n.axialTilt),0)},uRingBounds:{value:d},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:n.appearance.atmosphere},uAtmosphereColor:{value:new _e(n.appearance.atmosphereColor)}}}));c.add(f);let g=null;n.kind==="gas"&&(g=new nt(r.sphere,new st({vertexShader:Rw,fragmentShader:Cw,transparent:!0,depthWrite:!1,uniforms:{...f.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),g.scale.setScalar(1.017),g.visible=!1,c.add(g));let b=null;n.appearance.atmosphere>0&&(b=new nt(r.sphere,new st({vertexShader:Kc,fragmentShader:Pw,transparent:!0,depthWrite:!1,side:1,blending:2,uniforms:{...r.medium,uColor:{value:new _e(n.appearance.atmosphereColor)},uShell:{value:h},uCasterMask:f.material.uniforms.uCasterMask,uNearbyCount:f.material.uniforms.uNearbyCount,uNearby:f.material.uniforms.uNearby,...s,uReceiver:{value:i},uOpacity:{value:n.appearance.atmosphere}}})),b.scale.setScalar(h),n.kind==="gas"&&(b.scale.y*=.955),b.renderOrder=1,c.add(b));let m=null;u&&l&&(m=new nt(new Vo(l.innerRadius,l.outerRadius,192),new st({vertexShader:Kc,fragmentShader:Dw,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:2,uniforms:{...r.medium,uColor:{value:new _e(l.color)},...s,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:f.material.uniforms.uNearbyCount,uNearby:f.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:l.opacity}}})),m.rotation.x=Math.PI/2,m.renderOrder=2,c.add(m));const p=Array.from({length:192},(_,S)=>{const M=S/192*Math.PI*2,E=a;return e.orbitalOffset(Math.cos(M)*E,Math.sin(M)*E)}),y=new uu(new At().setFromPoints(p),new ko({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));t.add(y);const T=oE(n,i).map(_=>{const S=(n.appearance.seed^Math.imul(1+Math.floor(_.phase*937),2654435761))>>>0,M=new st({vertexShader:yf,fragmentShader:Mf,transparent:!0,uniforms:{...f.material.uniforms,...r.surfaces.uniforms("rocky",S,!0),uMeshSegments:{value:r.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new _e("#778492")},uAccent:{value:new _e("#c4c6bd")},...mf(),uRingBounds:{value:new Ne},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),E=new nt(r.moonSphere,M);return t.add(E),{data:_,mesh:E}});return{data:n,index:i,moons:T,orbitRadius:a,root:o,tilt:c,surface:f,clouds:g,atmosphere:b,rings:m,orbit:y}}function lE(n,e,t,i){const r=e/Math.max(1,t);n.uReliefScale.value=.78+.1*lt.smoothstep(r,.35,1.65),n.uMeshSegments.value=lt.clamp(e*.32,12,i)}function uE(n,e,t,i){n.surface.geometry=e,lE(n.surface.material.uniforms,t,i,e.parameters.widthSegments),n.clouds&&(n.clouds.geometry=e)}function dE(n){n.surface.material.dispose(),n.clouds?.material.dispose();for(const e of n.moons)e.mesh.material.dispose();n.atmosphere?.material.dispose(),n.orbit.geometry.dispose(),n.orbit.material.dispose(),n.rings?.geometry.dispose(),n.rings?.material.uniforms.uRingMap.value.dispose(),n.rings?.material.dispose()}var hE={schemaVersion:5,fleetScale:1,description:"Each Shipyard supports 10 Fighters and one active Capital. Each settled system shares one 180-unit FTL freighter per industrial faction. It can use the full hold in either direction. One unit of any material or finished product takes one unit of space.",unitFreight:!0,systemFreight:!0,cycleSeconds:5,fabricationSeconds:25,capitalShieldHP:1680,siegeEconomy:{fissilesPerMissile:6,breachCharges:5},fighter:{Metals:15,Volatiles:20},capital:{Metals:80,Volatiles:150},equipment:{GateScramblers:{Deflectors:1,WeaponsSystems:1,Fissiles:60},WeaponsSystems:{Fissiles:180,Volatiles:120},Deflectors:{Metals:80,Crystals:120},EnergyFieldModules:{Deflectors:1,Crystals:90},PlasmaModules:{WeaponsSystems:2,Crystals:90}},builders:{Armory:{Metals:32,Volatiles:12,Fissiles:12},Foundry:{Metals:32,Volatiles:12,Crystals:12},Assembler:{Metals:48,Volatiles:36},Mine:{Metals:8,Volatiles:12},Refinery:{Metals:8,Volatiles:12},Extractor:{Metals:16,Volatiles:0},Gate:{Metals:32,Volatiles:12,Crystals:24},Harvester:{Metals:8,Volatiles:12},ShieldGenerator:{Metals:32,Volatiles:0,Crystals:24},Artillery:{Metals:32,Volatiles:0,Fissiles:24},Shipyard:{Metals:320,Volatiles:480}}};const jt=.5,Uf=.6,Nn=jt*Uf,Qc=2*jt,el={Fighter:{role:"military",weapon:"laser",travel:["local"]},Capital:{role:"military",weapon:"plasma",travel:["local","ftl"]},Cargo:{role:"civilian",weapon:null,travel:["local","ftl"],integrity:70},Constructor:{role:"civilian",weapon:null,travel:["local","ftl"],integrity:160}},Of={Armory:{resource:null,weapon:null},Foundry:{resource:null,weapon:null},Assembler:{resource:null,weapon:null},Mine:{resource:"Metals",weapon:null},Refinery:{resource:"Volatiles",weapon:null},Harvester:{resource:"Crystals",weapon:null},Gate:{resource:null,weapon:null},ShieldGenerator:{resource:null,weapon:null},Extractor:{resource:"Fissiles",weapon:null},Artillery:{resource:null,weapon:"laser"},Shipyard:{resource:null,weapon:"laser"}},Ga={Mine:{cost:{Metals:36,Volatiles:18},seconds:7/jt},Refinery:{cost:{Metals:30,Volatiles:24},seconds:8/jt},Shipyard:{cost:{Metals:48,Volatiles:30},seconds:10/jt}},fE={fighterCap:12,capitalCap:1,fighter:{cost:{Metals:12,Volatiles:6},seconds:4/jt},capital:{cost:{Metals:96,Volatiles:60},seconds:24/jt},construction:Ga,ftlConstruction:{Mine:{...Ga.Mine,seconds:18/jt},Refinery:{...Ga.Refinery,seconds:20/jt},Shipyard:{...Ga.Shipyard,seconds:24/jt}},ftl:{minimumSeconds:40,secondsPerLightYear:5,launchSeconds:2/Nn,departureSeconds:6/Nn,arrivalSeconds:6/Nn,approachSeconds:4/Nn},ftlCargoCapacity:32,cargoCapacity:4,extractionPerSecond:{Metals:10*jt,Volatiles:8*jt},unloadingSeconds:.7/jt,installationSeconds:5/jt},pE={fighter:{integrity:100,speed:11*Nn,range:14,damage:14,interval:1.15/jt},capital:{integrity:980,speed:4*Nn,range:16,damage:56,interval:1.1/jt},producer:{integrity:560,range:16,damage:59,interval:1.1/jt},shipyard:{integrity:1680,range:32,damage:26,interval:1.65/jt}},mE={cruiseSpeed:24*Nn,liftSeconds:1.5/Nn,dockingSeconds:.8/Nn,idleRate:.28*Nn,fighterRate:.43*Nn},gE=n=>n==="Mine"||n==="Refinery"||n==="Extractor"||n==="Harvester";function kf(n,e=!1){return e||n==="AutonomousTurret"?1:n==="Shipyard"||gE(n)?3:1}const zf={metallic:["Mine"],gas:["Refinery"],rocky:["Armory","Assembler","Shipyard","Gate","Mine","Artillery","ShieldGenerator"],ice:["Foundry","Mine","Refinery","Harvester"],ocean:["Assembler","Shipyard","Refinery","Gate"],volcanic:["Foundry","Armory","Mine","Refinery","Extractor"],desert:["Armory","Assembler","Shipyard","Gate","Mine","Extractor","Artillery","ShieldGenerator"],crystalline:["Foundry","Assembler","Shipyard","Gate","Mine","Refinery","Extractor","Harvester","ShieldGenerator"]},bE={...zf,metallic:["Mine","Foundry","Armory"],gas:["Refinery","Gate"],ice:["Foundry","Refinery","Harvester"],crystalline:["Foundry","Gate","Harvester","ShieldGenerator"]};function vE(n){return(n.surveyed||n.sites?.length===0?bE:zf)[n.kind]}function _E(n){const e=n.sites;if(!e)return;const t=vE(n);if(!e.length)return[[...t]];if(n.surveyed)return e;const i=[["Armory",["Artillery","Extractor","Shipyard","Mine"]],["Foundry",["Harvester","Extractor","Mine","Refinery"]],["Assembler",["Shipyard","Refinery","Mine"]],["Gate",["Shipyard"]],["Harvester",["Extractor","Refinery","Mine"]],["ShieldGenerator",["Artillery","Shipyard","Mine"]]];let r=e;for(const[s,a]of i){if(!t.includes(s)||r.some(c=>c.includes(s)))continue;const o=a.find(c=>r.some(l=>l.includes(c)));o&&(r=r.map(c=>c.includes(o)?[...c,s]:c))}return r}function xE(n,e){const t=_E(n);return e?.singleSiteOrbits&&t&&t.length>1?[t.flat()]:t}const gt=je().int().positive().max(1e6),Va=je().positive().max(3600),mn=Ue({Metals:gt,Volatiles:gt}).strict(),Bf=Ue({GateScramblers:Ue({Deflectors:gt,WeaponsSystems:gt,Fissiles:gt}).strict(),WeaponsSystems:Ue({Fissiles:gt,Volatiles:gt}).strict(),Deflectors:Ue({Metals:gt,Crystals:gt}).strict(),EnergyShields:Ue({Deflectors:gt,Fissiles:gt}).strict().optional(),EnergyFieldModules:Ue({Deflectors:gt,Crystals:gt}).strict(),PlasmaModules:Ue({WeaponsSystems:gt,Crystals:gt}).strict()}).strict(),yE=mn.extend({Volatiles:Ze(0),Fissiles:gt}),SE={Armory:mn.extend({Fissiles:gt}).optional(),Foundry:mn.extend({Crystals:gt}).optional(),Assembler:mn.optional()},tl=Ue({...SE,Mine:mn,Refinery:mn,Shipyard:mn,Extractor:mn.extend({Volatiles:gt.or(Ze(0))}),Artillery:yE,Gate:mn.extend({Crystals:gt}).optional(),Harvester:mn.optional(),ShieldGenerator:mn.extend({Volatiles:Ze(0),Crystals:gt}).optional()}).strict(),nl=Ue({description:qn(),cycleSeconds:Va,fighter:mn,capital:mn}).strict(),Gf=tl.refine(n=>!!n.Harvester==!!n.ShieldGenerator,"Harvester and Shield Generator need construction prices together"),ME=nl.extend({schemaVersion:Ze(4),builders:Gf}),Vf=Ue({fissilesPerMissile:gt,breachCharges:gt}).strict(),TE=Vf.extend({launchVolatiles:gt,launchWindowSeconds:Va}),Hf=nl.extend({schemaVersion:Ze(5),builders:Gf,equipment:Bf.optional(),fabricationSeconds:Va.optional(),fleetScale:Ci([Ze(1),Ze(2),Ze(4)]).optional(),capitalShieldHP:gt.optional(),siegeEconomy:Ci([Vf,TE]).optional(),unitFreight:Ze(!0).optional(),systemFreight:Ze(!0).optional(),ftlLoads:Ue({Metals:gt,Volatiles:gt,Fissiles:gt,Crystals:gt}).strict().optional()}).refine(n=>n.unitFreight||n.ftlLoads,"Volume-based freight needs per-material hold sizes"),wE=nl.extend({schemaVersion:Ze(3),builders:Ue({local:tl,ftl:tl}).strict()}).refine(n=>{const e=[n.builders.local,n.builders.ftl];return e.every(t=>!t.Harvester&&!t.ShieldGenerator)||e.every(t=>t.Harvester&&t.ShieldGenerator)},"Harvester and Shield Generator need both local and FTL prices"),Wf=je().int().positive().max(1e3),Ha=Ue({producers:Wf,shipyards:Wf}).strict(),zr=Ue({Metal:Ha,Fuel:Ha}).strict(),EE=Ue({Metal:Ha,Fissile:Ha}).strict(),qf=Ue({Mine:zr,Refinery:zr,Shipyard:zr,Extractor:zr.optional(),Artillery:EE.optional()}).strict(),AE=Ue({schemaVersion:Ci([Ze(1),Ze(2)]),description:qn(),referenceSupplySeconds:Va,fighter:zr,capital:zr,builders:Ue({local:qf,ftl:qf}).strict()}).strict(),RE=Ci([Hf,ME,wE,AE]);Hf.parse(hE);const CE=1.55,PE=(n,e)=>xE(n)?.[1]?.includes(e)?Math.PI/3:0,Xf=n=>typeof n!="string"&&n.kind==="Capital"&&!!n.equipment?.gateScrambler,$f=n=>typeof n=="string"?n:n.owner,Wa=n=>n.installationId??n.systemId+"/"+n.berth.planetId;function DE(n,e){const t=new Map;for(const s of e){const a={installationId:s.id,systemId:s.systemId,berth:s.gateBerth};t.set(s.id,{mouth:a,key:s.id,site:s,owner:s.owner})}for(const s of n.gates??[])for(const a of s.mouths){const o=Wa(a),c=t.get(o);if(!c&&a.installationId)continue;const l=c??{key:o,mouth:a};(s.artifactIndex!==void 0||!c)&&(l.relic=s),t.set(o,l)}const i=new Map,r=new Map;for(const s of t.values()){const a=s.mouth.systemId,o=i.get(a)??[];if(o.push(s),i.set(a,o),s.owner&&s.owner!=="neutral"){const c=r.get(s.owner)??[];c.push(s),r.set(s.owner,c)}}return{terminals:t,bySystem:i,byOwner:r,sites:e,owners:e.map(s=>s.owner),routes:new Map}}const jf=new WeakMap;function FE(n){const e=jf.get(n),t=e&&e.pairs===n.gates&&e.chart.sites.every((s,a)=>s.owner===e.chart.owners[a]);if(t&&e.installations===n.installations&&e.count===n.installations.length)return e.chart;const i=n.installations.filter(s=>s.kind==="Gate"&&s.gateBerth),r=t&&i.length===e.chart.sites.length&&i.every((s,a)=>s===e.chart.sites[a])?e.chart:DE(n,i);return jf.set(n,{pairs:n.gates,installations:n.installations,count:n.installations.length,chart:r}),r}function Kf(n,e,t){if(Xf(t))return[...n.terminals.values()].filter(s=>s!==e);if(e.owner&&e.owner!=="neutral")return e.owner===$f(t)?n.byOwner.get(e.owner).filter(s=>s!==e):[];if(!e.relic)return[];const i=e.relic.mouths.find(s=>Wa(s)!==e.key),r=i&&n.terminals.get(Wa(i));return r&&(!r.owner||r.owner==="neutral")?[r]:[]}function Zf(n,e){if(n.relic&&n.relic===e.relic)return{pair:n.relic,side:Wa(n.relic.mouths[0])===n.key?0:1};const t=n.key>e.key,[i,r]=t?[e,n]:[n,e];return{pair:{id:"link-"+i.key+"-"+r.key,mouths:[i.mouth,r.mouth]},side:t?1:0}}const qa=(n,e)=>n.planetId===e.planetId&&n.radius===e.radius&&n.height===e.height&&n.angle===e.angle;function IE(n,e,t,i="player",r){if(!n||e===t&&!r)return;const s=FE(n),a=s.bySystem.get(e);if(!a||!s.bySystem.has(t)||e===t&&a.length<2)return;if(r){const l=r.from.planetId===r.to.planetId;let u,d=-1;for(const h of a)for(const f of Kf(s,h,i)){if(f.mouth.systemId!==t)continue;const g=h.mouth.berth.planetId===r.from.planetId,b=f.mouth.berth.planetId===r.to.planetId;if(e===t&&(!g||!b))continue;const m=qa(h.mouth.berth,r.from),p=qa(f.mouth.berth,r.to);if(e===t&&l&&!(m&&p))continue;const y=Number(g)*2+Number(b)*4+Number(m)+Number(p);y>d&&(u=Zf(h,f),d=y)}if(u)return[u]}if(e===t)return;const o=(Xf(i)?"*":$f(i))+"/"+e;let c=s.routes.get(o);if(!c){c=new Map([[e,[]]]);const l=[e];for(const u of l)for(const d of s.bySystem.get(u))for(const h of Kf(s,d,i)){const f=h.mouth.systemId;c.has(f)||(c.set(f,[...c.get(u),Zf(d,h)]),l.push(f))}s.routes.set(o,c)}return c.get(t)}const Zi=n=>Math.min(1,Math.max(0,n)),di=n=>{const e=Zi(n);return e*e*(3-2*e)},LE=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],il=(n,e)=>Math.atan2(Math.sin(n-e),Math.cos(n-e));function rl(n,e,t,i,r){const s=Math.min(1.5,i*.15);if(!e||t<=0||t>=s)return;const a=r*t*(1-t/s)**3;for(let o=0;o<3;o++)n[o]+=e[o]*a}function Jf(n,e,t){if(Array.isArray(e))return{center:e,radius:0,angle:0};const i=n.center(e.planetId,t),r=n.scaleAt(e.planetId);return{center:[i[0],e.height*r,i[2]],radius:e.radius*r,angle:e.angle,id:e.planetId}}function sl(n,e,t,i,r){const s=Jf(n,e,i),a=Jf(n,t,r),o=a.center[0]-s.center[0],c=a.center[2]-s.center[2],l=Math.hypot(o,c),u=Math.atan2(c,o),d=Math.cos(u),h=Math.sin(u),f=il(s.angle,u),g=il(a.angle,u+Math.PI),m=(Math.sign(-h*s.center[0]+d*s.center[2])||1)*(.15+.055*Math.sin(s.angle+.7*a.angle)),p=l-s.radius-a.radius,y=L=>Math.min(.46,Math.max(.055,2.5*L/Math.max(1,l))),T=y(s.radius),_=y(a.radius),S=s.id===a.id,M=L=>[L.center[0]+L.radius*Math.cos(L.angle),L.center[1],L.center[2]+L.radius*Math.sin(L.angle)],E=M(s),v=M(a),w=[0,0,0],R=n.bodies.map(({id:L,radius:O})=>{const I=O*n.scaleAt(L),N=L?n.center(L,i):w,k=L?n.center(L,r):w,H=(Ie,j)=>Math.hypot(Ie[0]-j[0],Ie[2]-j[2])-I,B=Math.max(.02,Math.min(I,.9*H(E,N),.9*H(v,k))),ee=I+B,ne=(Math.sqrt(ee*ee+8*I*I)-ee)/2,se=Math.sqrt(Math.max(0,I*I-ne*ne)),Oe=l?Zi(((N[0]+k[0])*.5-s.center[0])*d/l+((N[2]+k[2])*.5-s.center[2])*h/l):.5,Xe=Math.sign(L===s.id?E[1]:L===a.id?v[1]:E[1]+(v[1]-E[1])*Oe)||1;return{id:L,r:I,edge:ee,margin:B,tangent:ne,height:se,sign:Xe}});function P(L,O){for(const{id:I,r:N,edge:k,margin:H,tangent:B,height:ee,sign:ne}of R){const se=I?n.center(I,O):w,Oe=L[0]-se[0],Xe=L[2]-se[2],Ie=Oe*Oe+Xe*Xe;if(Ie>=k*k)continue;const j=Math.sqrt(Ie),re=j<=B?Math.sqrt(N*N-j*j):ee*((k-j)/(k-B))**2,te=ne*L[1],ve=Math.min(.18,re*.25);if(te>=re+ve)continue;const Me=Math.max(0,te),Se=Me<=re-ve?re-Me:(re+ve-Me)**2/(4*ve);L[1]+=ne*(Se-Math.min(0,te)*di((k-j)/H))}return L}function D(L,O){const I=Zi(O);if(S){const ee=n.center(s.id,L),ne=s.angle+il(a.angle,s.angle)*I,se=s.radius+(a.radius-s.radius)*I;return[ee[0]+se*Math.cos(ne),s.center[1]+(a.center[1]-s.center[1])*I,ee[2]+se*Math.sin(ne)]}const N=s.radius+p*I,k=4*m*p*I*(1-I),H=[s.center[0]+d*N-h*k,s.center[1]+(a.center[1]-s.center[1])*I,s.center[2]+h*N+d*k],B=I<T?s:I>1-_?a:void 0;if(B?.id){const ee=1-di(B===s?I/T:(1-I)/_),ne=(B===s?f:g)*ee,se=H[0]-B.center[0],Oe=H[2]-B.center[2],Xe=n.center(B.id,L);H[0]=B.center[0]+se*Math.cos(ne)-Oe*Math.sin(ne)+(Xe[0]-B.center[0])*ee,H[2]=B.center[2]+se*Math.sin(ne)+Oe*Math.cos(ne)+(Xe[2]-B.center[2])*ee}return H}return{sample:D,clear:P,span:Math.hypot(o,a.center[1]-s.center[1],c)}}const NE=3;function al(n,e,t,i){if(!i)return e;for(const{planetId:r,mount:s,radius:a}of i){const o=n.center(r,t),c=n.scaleAt(r),l=(s?.radius??0)*c,u=s?.angle??0,d=o[0]+l*Math.cos(u),h=o[2]+l*Math.sin(u),f=Math.hypot(e[0]-d,e[2]-h),g=(a+NE)*c;if(f>=2*g)continue;const b=o[1]+(s?.height??0)*c,m=g*(1-(f/(2*g))**2)**2,p=Math.min(0,e[1]-b)*di(f/g-1);e[1]=Math.max(e[1],b+m+p)}return e}const Yf=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],UE=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Qf=(n,e)=>[n[0]*e,n[1]*e,n[2]*e];function Xa(n,e,t){const i=n.scaleAt(e.planetId);return Yf(n.center(e.planetId,t),[i*e.radius*Math.cos(e.angle),i*e.height,i*e.radius*Math.sin(e.angle)])}function ep(n,e,t,i){const s=Qf(UE(n.center(e.planetId,t+.02),n.center(e.planetId,t-.02)),25);return Yf(s,Qf(i,n.scaleAt(e.planetId)))}function tp(n,e,t,i,r,s,a){const o=Array.isArray(e),c=o?e:Xa(n,e,i),l=Xa(n,t,r),u=o?s:ep(n,e,i,s),d=ep(n,t,r,a),h=r-i,f=sl(n,t,e,r,i);return g=>{if(g>r)return Xa(n,t,g);if(g<i&&!o)return Xa(n,e,g);const b=Zi((g-i)/h),m=di(b),p=h*b*(1-b)**2,y=-h*b*b*(1-b),T=[0,0,0];for(let _=0;_<3;_++)T[_]=c[_]+(l[_]-c[_])*m+u[_]*p+d[_]*y;return f.clear(T,g)}}const ol=(n,e,t)=>n+(e-n)*t,OE=(n,e)=>{if(n.kind==="orbit")return{...n.berth,angle:n.berth.angle+(e-n.since)*n.rate};if(n.kind==="transfer")return n.to;const t=di((e-n.start)/(n.end-n.start)),i=Math.atan2(Math.sin(n.to.angle-n.from.angle),Math.cos(n.to.angle-n.from.angle));return{planetId:n.to.planetId,angle:n.from.angle+i*t,radius:ol(n.from.radius,n.to.radius,t),height:ol(n.from.height,n.to.height,t)}};function kE(n,e){return{cruiseSpeed:n.cruiseSpeed*(e?.72:1),dockingSeconds:n.dockingSeconds*(e?.55:1)}}function np(n,e,t,i,r=kE(n.rulebook.traffic,n.rulebook.economy.parallelFreight).cruiseSpeed,s){let a=2*n.rulebook.traffic.liftSeconds;const o=n.point(e,i);for(let c=0;c<5;c++){const l=n.point(t,i+a);a=2*n.rulebook.traffic.liftSeconds+Math.hypot(o[0]-l[0],o[1]-l[1],o[2]-l[2])/r}return{kind:"transfer",from:e,to:t,start:i,end:i+a,...s}}function ip(n,e){const t=(s,a)=>{if(!e.avoidLasers?.length)return s;const o=s[1];if(al(n,s,a,e.avoidLasers),e.gateAperture){const c=Math.min(3,(e.end-e.start)/3),l=e.gateAperture==="to"?1:di((a-e.start)/c),u=e.gateAperture==="from"?1:di((e.end-a)/c);s[1]=ol(o,s[1],l*u)}return s};if(e.attackVelocity){const s=tp(n,e.from,e.to,e.start,e.end,e.departureVelocity??[0,0,0],e.attackVelocity);return a=>t(s(a),a)}const i=sl(n,e.from,e.to,e.start,e.end),r=e.end-e.start;return s=>{const a=i.sample(s,di((s-e.start)/r));return rl(a,e.departureVelocity,s-e.start,r,n.scaleAt(e.from.planetId)),rl(a,e.arrivalVelocity,e.end-s,r,-n.scaleAt(e.to.planetId)),t(i.clear(a,s),s)}}const rp=new WeakMap;function sp(n,e,t){if(e.kind!=="transfer")return al(n,n.point(OE(e,t),t),t,e.avoidLasers);let i=rp.get(n);i||rp.set(n,i=new WeakMap);let r=i.get(e);return r||i.set(e,r=ip(n,e)),r(t)}const zE=3,BE=n=>n*2*Math.PI/zE;function GE(n,e){return e?new F(Math.cos(e.angle)*e.radius,e.height,Math.sin(e.angle)*e.radius):new F(n,0,0)}new _t().setFromEuler(new Un(-.24,.42,0,"YXZ"));const VE={Armory:.76,Foundry:.74,Assembler:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function HE(n,e){return e?.62:VE[n]}function WE(n,e){return{visibility:on(Math.max(30,.045*e),Math.max(90,.12*e),n),detail:on(.5,1.1,n/e)}}const qE=new F(0,1,0);class XE{profile=tE();time=new sE;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const t=(i,r,s)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],s),this.bodyReferences.set(this.subject(i,r),{family:i,radius:s})};for(const i of e)i.planets.forEach((r,s)=>{const a=Xn(r);t("Planet",r.id,a);for(let o=0;o<zc(r,s);o++)t("Moon",r.id+".moon."+(o+1),a*Ff(r.appearance.seed,o))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:t}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(t.near,t.far));for(const r in this.profile.overrides){const s=this.bodyReferences.get(r),a=this.profile.overrides[r].object;if(!s||!a)continue;const o=this.profile.objects[s.family];i=Math.min(i,s.radius*Math.min(a.near??o.near,a.far??o.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/If.Capital)}subject(e,t){return"view/"+this.namespace+"/"+e+"/"+t}object(e,t){const i=this.profile.objects[e],r=t&&this.profile.overrides[this.subject(e,t)]?.object,s=r?{...i,...r}:i,a=eE(e,s.fallback);return a===s.fallback?s:{...s,fallback:a}}days(e,t,i){const r=this.time.hasIndividualClocks?this.subject(Nf[e],i):void 0;return this.time.sample(e,t,r)/nE[e]}prepare(e,t,i){this.zoom=Ba(t),this.updateShipScale(),this.orbitalSpread=1-on(Math.log(26),Math.log(320),Math.log(Math.max(1,t))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(e,t=this.zoom,i){const r=this.profile.curves[e],s=Nf[e],a=s&&i&&this.profile.overrides[this.subject(s,i)]?.curves?.[e];return jn(a?{...r,...a}:r,t)}}function cl(n,e,t){const i=e.matrixWorldInverse.elements,r=-(i[2]*n.x+i[6]*n.y+i[10]*n.z+i[14]);return 2*Math.max(e.near,r)/(Math.max(1,t)*e.projectionMatrix.elements[5])}class $E{constructor(e,t=new XE){this.space=e,this.settings=t,this.orbitalRotation=new _t().setFromAxisAngle(qE,e.system.plane.node),this.light=Tw(this.origin,ad(e.system.star.temperatureK)),this.baseOrbits=Gc(e.system);for(const i of e.system.planets)this.orbitSamples.set(i.id,{planet:i,day:NaN,x:0,z:0});e.system.planets.forEach((i,r)=>this.moons.set(i.id,Array.from({length:zc(i,r)},(s,a)=>i.id+".moon."+(a+1)))),this.flightFrame={bodies:e.bodies,center:(i,r)=>{const s=this.orbitBearing(i,r*e.daysPerSecond),a=this.orbitRadius(i);return[s.x*a,0,s.z*a]},scaleAt:i=>i?this.attachmentScale(i):jn(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new F;orbitalRotation;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Ia*this.settings.interstellarScale)}surveyCenter(){return new F(...this.space.system.position).multiplyScalar(Ia*this.settings.factor("systems",1))}updateCamera(e,t){this.camera=e,this.height=t,this.updateOrigin(),this.mix=Ba(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,t=this.surveyRadius/Math.cos(Math.PI/e),i=Math.max(Ms(this.space.system),...this.space.system.planets.map(r=>{const s=this.settings.object("Planet",r.id),a=Math.max(this.settings.factor("naturalRings",0,r.id),this.settings.factor("naturalRings",1,r.id));return Xn(r)*Math.max(s.near,s.far)*Math.max(1,(r.appearance.rings?.outerRadius??0)*a)}));this.surveyBounds.length=0;for(let r=0;r<e;r++){const s=2*Math.PI*r/e;this.surveyBounds.push({offset:this.orbitalOffset(t*Math.cos(s),t*Math.sin(s)).toArray(),radius:i})}}placeOrbits(e,t){const i=(l,u)=>t===void 0?Math.max(this.settings.factor(l,0,u),this.settings.factor(l,1,u)):this.settings.factor(l,t,u),r=(l,u)=>{const d=this.settings.object(l,u);return t===void 0?Math.max(d.near,d.far):jn(d,t)};let a=Ms(this.space.system)*r("Star",this.space.system.star.id),o=0,c=0;for(const l of this.space.system.planets){const u=i("orbits",l.id),d=i("naturalRings",l.id);o===0&&(a+=8*u);const h=r("Planet",l.id),f=Xn(l)*h*Math.max(1,(l.appearance.rings?.outerRadius??0)*d),g=l.orbit.radiusAU,b=48*Math.log2(1+1.8*g)+210*g*e,m=Math.max(c+(b-o)*u,a+f+5*u);c=m,o=b,t!==void 0&&(this.orbits.set(l.id,m),this.planetScales.set(l.id,h),this.attachments.set(l.id,h),this.boundaryScale=m/this.baseOrbits.get(l.id)),a=m+f}return a}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?cl(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return WE(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:t,visibility:i}=this.localTraffic,r=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-t)*i*(1-on(1,2,r))}orbitBearing(e,t){const i=this.orbitSamples.get(e),r=this.settings.days("planetOrbit",t,e);if(r!==i.day){const s=i.planet,a=Af(s,r*Math.min(1,s.orbit.periodDays/40));i.day=r,i.x=Math.cos(a),i.z=Math.sin(a)}return i}centerDays(e,t){const i=this.orbitBearing(e,t),r=this.orbitRadius(e);return new F(i.x*r,0,i.z*r)}center(e,t){return this.centerDays(e,t*this.space.daysPerSecond)}spinDays(e,t){return this.settings.days("planetSpin",t,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,t){return new F(e,0,t).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,t,i,r,s){const a=this.camera?cl(i,this.camera,this.height):.01,o=this.camera?Ba(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(If,e),l=c?t*this.settings.shipScale:t,u=this.settings.object(e,r);return s&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")&&(s={detail:s.detail,visibility:1,resolveHull:!0}),Lf(u,l,o,a,s,c)}sizePlanet(e,t){const i=this.look("Planet",Xn(e),t,e.id),r=i.radius/Xn(e);return this.planetScales.set(e.id,r),this.attachments.set(e.id,r),i}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,t,i,r=!1,s=0,a=kf(t,r),o=!1,c){const l=this.space.planet(e),u=this.planetScale(e),d=this.space.ringRadius(e),h=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),f=(Xn(l)*h+.15)*u,g=Math.max(f,d*u),b=g*(o?CE:1);this.attachments.set(e,g/d);const m=Jw(l,this.spinDays(l,s*this.space.daysPerSecond))+PE(l,t),p=Math.cos(l.axialTilt),y=Math.sin(l.axialTilt),T=new F,_=new F,S=new F;let M=0,E=1/0;for(let B=0;B<a;B++){const ee=m-BE(B),ne=b*Math.cos(ee);if(t==="Gate"?_.copy(GE(d,c)).multiplyScalar(g/d).applyQuaternion(this.orbitalRotation).add(i):_.set(ne*p,ne*y,-b*Math.sin(ee)).add(i),!this.camera){T.copy(_);break}S.copy(_).project(this.camera);const se=Math.abs(S.z)>1?1/0:Math.max(Math.abs(S.x),Math.abs(S.y));if((B===0||se<E)&&(E=se,M=B,T.copy(_)),se<=1)break}const v=this.camera?Ba(this.camera.position.distanceTo(T)):this.mix,w=this.settings.object(t,e);let R=Math.min(1,jn(w,v),jn(this.settings.object("Planet",e),v),jn(this.settings.object("Moon"),v));for(const B of this.moons.get(e)??[])R=Math.min(R,jn(this.settings.object("Moon",B),v));const D=Math.min(Qw(l)*R,this.settings.smallestDisplayedBodyRadius)*HE(t,r),L=this.camera?cl(T,this.camera,this.height):.01,O=Math.max(28,2*w.minimum),I=on(O,O*2,b/L),N=Math.min(w.threshold,Math.max(3,w.threshold*.25)),k=w.fallback==="icon"||w.fallback==="light"?w.threshold+(N-w.threshold)*I:w.threshold;return{look:Lf({...w,near:1,far:1,threshold:k},D,v,L,void 0,!0),world:T,sector:M,scale:b/d,moduleScale:D/b,physicalRadius:D}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,t,i){const r=this.space.center(t,i),s=this.space.ringRadius(t),a=this.space.rulebook.combat.capital.range,o=Math.hypot(e[0]-r[0],e[1]-r[1],e[2]-r[2]),c=on(s+a,s+3*a,o);if(c>=1)return this.combatPoint(e,i);const l=this.near(e,t,i);return c>0?l.lerp(this.combatPoint(e,i),c):l}combatPoint(e,t){const i=this.space.system.planets;if(!i.length)return new F(...e);const r=i.map(c=>{const l=this.space.center(c.id,t);return Math.hypot(e[0]-l[0],e[1]-l[1],e[2]-l[2])}),s=Math.max(1e-6,Math.min(...r)),a=new F;let o=0;for(let c=0;c<i.length;c++){const l=1-on(1,1.8,r[c]/s);l&&(a.addScaledVector(this.near(e,i[c].id,t),l),o+=l)}return a.multiplyScalar(1/o)}near(e,t,i){const r=this.space.center(t,i);return new F(e[0]-r[0],e[1]-r[1],e[2]-r[2]).multiplyScalar(this.attachmentScale(t)).add(this.center(t,i))}eventPoint(e,t){let i=this.eventPoints.get(e);if(!i||i.time!==t){const r=this.closestPlanet(e,t);i={time:t,planet:r,bearing:this.center(r,t).normalize(),offset:new F(...e).sub(new F(...this.space.center(r,t)))},this.eventPoints.set(e,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(e){if(e.kind!=="transfer")return i=>this.near(sp(this.space,e,i),e.kind==="orbit"?e.berth.planetId:e.to.planetId,i);const t=ip(this.flightFrame,e);return i=>new F(...t(i))}motion(e,t){return this.motionSampler(e)(t)}closestPlanet(e,t){let i=this.space.system.planets[0],r=1/0;for(const s of this.space.system.planets){const a=this.space.center(s.id,t),o=Math.hypot(e[0]-a[0],e[2]-a[2]);o<r&&(i=s,r=o)}return i.id}}const jE=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,KE=`
#define FILTER_ORBITAL_SHADOWS
${bf}
${As}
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
}`;class ZE{scene=new or;medium;triangle=new At;gas;target=new en(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Gt,minFilter:1006,magFilter:1006});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new Ge;lastProjection=new Ge;shadowTiles=new xw;warming=!1;lastTarget;layers=new Float32Array(4*Kt);casters=new Float32Array(4*un*Kt);casterTexture=new Gi(this.casters,un,Kt,1023,1015);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*Kt);dirty=!0;black=new _e(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(Kt)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*Kt)},uGasRadiance:{value:new Float32Array(4*Kt)}},this.gas=new st({vertexShader:jE,fragmentShader:KE,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new Ge},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new tt(0,0,0,0)},uFlashTint:{value:new _e(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new ut([-1,-1,0,3,-1,0,-1,3,0],3));const t=new nt(this.triangle,this.gas);t.frustumCulled=!1,this.scene.add(t)}setDetonation(e,t){const i=this.gas.uniforms.uFlashTint.value;t&&!i.equals(t)&&(i.copy(t),this.dirty=!0);const r=this.gas.uniforms.uDetonation.value;e&&!r.equals(e)?(r.copy(e),this.dirty=!0):!e&&r.w>0&&(r.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:t,frame:i})=>({position:t,frame:i,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:t,star:i},r)=>{const s=i.luminosity,a=540*lt.clamp(s**.32,.5,2.3),o=4*r;this.medium.uGasStars.value[o+3]=1/a;const{r:c,g:l,b:u}=i.color,d=.0057*lt.clamp(s**.18,.62,1.65),h=Dn(t.id)/2**32;this.medium.uGasRadiance.value.set([d*c**1.65,d*l**1.65,d*u**1.65,h],o)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,t,i){const r=e.matrixWorld.elements,s=.5*t*e.projectionMatrix.elements[5];let a=!1;for(let o=0;o<this.stars.length;o++){const{frame:c,position:l}=this.stars[o],u=c.light,d=c.space.system.planets.length,h=r[12]-l.x,f=r[13]-l.y,g=r[14]-l.z,b=Math.max(e.near,Math.hypot(h,f,g)),m=h*r[8]+f*r[9]+g*r[10],p=u.uStarRadius.value,y=c.outerOrbitRadius*1.8+4*p;let T=0;if(m+y>e.near&&c.hazeTransmission>.001)for(let R=0;R<d;R++){const P=u.uPlanets.value[R];if(P.w<=0)continue;const D=Math.max(e.near,Math.hypot(P.x-r[12],P.y-r[13],P.z-r[14]));T=Math.max(T,2*s*P.w/D)}const _=2*s*c.outerOrbitRadius/b,M=(.22+.78*lt.smoothstep(Math.abs(f)/b,.025,.4))*lt.smoothstep(T,.65,3.5)*lt.smoothstep(_,10,37),E=c.settings.orbitalSpread**2*lt.smoothstep(T,4,14),v=Math.max(E,M),w=4*o;if(this.store(this.layers,w+3,v),!!v&&(a=!0,this.store(this.medium.uOrbitFill.value,o,.34+.66*E/v),this.store(this.layers,w,p),this.store(this.layers,w+1,y),this.store(this.layers,w+2,Math.max(.3,p*.22)),!!i))for(let R=0;R<un;R++){const P=u.uPlanets.value[R],D=4*(un*o+R);this.store(this.casters,D+3,R<d?P.w:0),!(R>=d||!P.w)&&(this.store(this.casters,D,P.x-l.x),this.store(this.casters,D+1,P.y-l.y),this.store(this.casters,D+2,P.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),a}store(e,t,i){const r=Math.fround(i);e[t]!==r&&(e[t]=r,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,t,i,r,s,a=!1,{width:o,height:c}=e.domElement){if(!r)return this.black;const l=this.updateOrbitalLight(t,c,s),u=s&&l,d=u||s&&this.warming,h=d?this.shadowTargets[i?1:0]:this.target,f=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),b=Math.min(1,(d?i?480:320:f)/Math.max(o,c)),m=Math.max(1,Math.round(o*b)),p=Math.max(1,Math.round(c*b));(h!==this.lastTarget||h.width!==m||h.height!==p)&&(h.setSize(m,p),this.lastTarget=h,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(m,p);const y=!this.lastView.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix);this.shadowTiles.update(t,c,this.stars,this.layers,u,this.dirty||y,a)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const T=this.medium.uGasStars.value,_=t.matrixWorld.elements;for(let M=0;M<this.stars.length;M++){const E=this.stars[M],v=E.position,w=4*M,R=T[w+3];if(E.transmission!==E.frame.hazeTransmission){E.transmission=E.frame.hazeTransmission;for(let O=w;O<w+3;O++)this.medium.uGasRadiance.value[O]=this.fullRadiance[O]*E.transmission;this.dirty=!0}const P=Math.fround((v.x-_[12])*R),D=Math.fround((v.y-_[13])*R),L=Math.fround((v.z-_[14])*R);T[w]===P&&T[w+1]===D&&T[w+2]===L||(T[w]=P,T[w+1]=D,T[w+2]=L,this.dirty=!0)}const S=e.getRenderTarget();return(this.dirty||y)&&(this.gas.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.gas.uniforms.uReach.value=t.far,this.gas.uniforms.uDustTexelAngle.value=2/(p*t.projectionMatrix.elements[5]),this.lastView.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),h.scissorTest&&h.scissor.set(0,0,1,1),e.setRenderTarget(h),e.render(this.scene,t),this.dirty=!1),e.setRenderTarget(S),h.texture}prepare(e,t){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const r of i)r.scissorTest=!0;try{this.background(e,t,!1,!0,!1),this.background(e,t,!1,!0,!0),this.background(e,t,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const r of i)r.scissorTest=!1,r.scissor.set(0,0,r.width,r.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const JE=`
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
}`,YE=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,QE=[.049,.055,.072,.057,.043,.026,.056,.08],ap=4096;function eA(){return new _r(1,384,192)}function op(n){const e=new en(n,n/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:1e3,minFilter:1008,magFilter:1006}),t=e.clone();return t.texture.format=1030,{terrain:e,slopes:t}}const cp="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class tA{constructor(e,t,i=1024){this.inspectionRenderer=t,this.layers=Array.from({length:Ur.length*2},()=>{const r=op(i);return{base:r,uTerrain:{value:r.terrain.texture},uTerrainSlope:{value:r.slopes.texture}}}),this.geology=new st({vertexShader:cp,fragmentShader:JE,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:e},uKind:{value:0},uVariant:{value:0}}}),this.quad=new nt(new zn(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new st({vertexShader:cp,fragmentShader:YE,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new or;camera=new cs;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(e,t,i,r,s=0,a=i.terrain.height){const o=r?i.slopes:i.terrain,c=e.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(t/2),this.geology.uniforms.uVariant.value=t%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=r?this.slopes:this.geology,o.scissorTest=a<o.height,o.scissor.set(0,s,o.width,a),e.setRenderTarget(o),o.texture.generateMipmaps=s+a>=o.height,e.render(this.scene,this.camera)}finally{o.texture.generateMipmaps=!0,e.setRenderTarget(c)}}compile(e){const t=e.getRenderTarget(),i=this.quad.material;try{const{base:r}=this.layers[0];for(const[s,a]of[[this.geology,r.terrain],[this.slopes,r.slopes]])this.quad.material=s,e.setRenderTarget(a),e.compile(this.scene,this.camera)}finally{this.quad.material=i,e.setRenderTarget(t)}}bake(e,t){for(const i of this.bakeLayers(e,t));}*bakeLayers(e,t){t||this.resetClose();const i=t&&this.layer(t);for(const[r,{base:s}]of this.layers.entries())i!==void 0&&i!==r||(this.paint(e,r,s,!1),this.paint(e,r,s,!0),this.resident.add(r),yield)}resetClose(){if(this.closeLayer>=0){const e=this.layers[this.closeLayer];e.uTerrain.value=e.base.terrain.texture,e.uTerrainSlope.value=e.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(e){return this.close??=op(Math.min(ap,e.capabilities.maxTextureSize))}*prepareRefinement(e){const t=this.closeMaps(e);for(const i of[t.terrain,t.slopes])e.initRenderTarget(i),yield}refine(e,t,i){const r=this.layer({kind:t,seed:i});this.closeLayer!==r&&(this.resetClose(),this.closeLayer=r);const s=this.closeMaps(e),a=this.layers[r];if(a.uTerrain.value===s.terrain.texture)return;const o=Math.min(64,s.terrain.height-this.row);this.paint(e,r,s,this.paintingSlopes,this.row,o),this.row+=o,!(this.row<s.terrain.height)&&(this.row=0,this.paintingSlopes&&(a.uTerrain.value=s.terrain.texture,a.uTerrainSlope.value=s.slopes.texture),this.paintingSlopes=!0)}layer(e){return Ur.indexOf(e.kind)*2+(e.seed>>>4&1)}uniforms(e,t,i=!1){const r=Ur.indexOf(e),s=this.layer({kind:e,seed:t});this.inspectionRenderer&&!this.resident.has(s)&&this.bake(this.inspectionRenderer,{kind:e,seed:t});const{uTerrain:a,uTerrainSlope:o}=this.layers[s];return{uKind:{value:r},uTerrain:a,uTerrainSlope:o,uMapFrame:{value:new F((t>>>8)/16777216,t&1?1:-1,((t>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:QE[r]*(i?1.38:.87+.26*((t>>>3)%127)/126)}}}dispose(){for(const{base:e}of this.layers)e.terrain.dispose(),e.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function nA(){const e=new Uint8Array(524288),t=$t(36682),i=[4,8,16,32],r=[.52,.27,.14,.07],s=l=>l*l*(3-2*l),a=i.map(l=>Float32Array.from({length:l**3},t));function o(l,u,d,h){const f=i[h],g=a[h],b=Math.floor(l),m=Math.floor(u),p=Math.floor(d),y=s(l-b),T=s(u-m),_=s(d-p);let S=0;for(let M=0;M<2;M++)for(let E=0;E<2;E++)for(let v=0;v<2;v++)S+=g[(b+v&f-1)+f*((m+E&f-1)+f*(p+M&f-1))]*(v?y:1-y)*(E?T:1-T)*(M?_:1-_);return S}for(let l=0;l<64;l++)for(let u=0;u<64;u++)for(let d=0;d<64;d++){let h=0,f=0;for(let b=0;b<4;b++){const m=i[b]/64,p=r[b],y=o(d*m,u*m,l*m,b);h+=p*y,f+=p*(1-Math.abs(2*y-1))}const g=2*(d+64*(u+64*l));e[g]=Math.round(255*h),e[g+1]=Math.round(255*f)}const c=new Il(e,64,64,64);return c.format=1030,c.wrapS=c.wrapT=c.wrapR=1e3,c.magFilter=1006,c.minFilter=1008,c.generateMipmaps=!0,c.needsUpdate=!0,c}const iA=(1-3*.24)/2;function rA(n,e,t){const r=1.5*(2*Math.PI/3*(e+.4))/t;return Math.max(n,Math.min(1,n/4)*r/iA)}function ll(n){return Array.isArray(n)?`[${n.map(ll).join(",")}]`:n&&typeof n=="object"?`{${Object.entries(n).filter(([,e])=>e!==void 0).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${JSON.stringify(e)}:${ll(t)}`).join(",")}}`:JSON.stringify(n)}function sA(n){let e=2166136261;for(const t of ll(n))e=Math.imul(e^t.charCodeAt(0),16777619);return`fnv1a-${(e>>>0).toString(16).padStart(8,"0")}`}const be=je().finite().gt(0).max(1e8),Ji=je().finite().min(0).max(1e8),lp=Ue({Metals:Ji,Volatiles:Ji,Fissiles:Ji.optional(),Crystals:Ji.optional()}).strict(),xt=Ue({cost:lp,seconds:be}).strict(),$a=Ue({integrity:be,range:be,damage:Ji,interval:be}).strict(),ul=$a.extend({speed:be,baseDamageVsFighters:Ji.optional()}),ja=qn().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),aA=Ue({behavior:ln(Oc),resource:ln(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:Ze("laser").nullable(),local:xt,ftl:xt,capitalType:ja}).strict(),oA=Ue({behavior:ln(["Fighter","Capital","Cargo","Constructor"]),capabilities:Nr(qn()).min(1),weapon:ln(["laser","plasma"]).nullable(),combat:ul.optional(),recipe:xt.optional(),integrity:be.optional()}).strict(),cA=Ue({version:qn().min(1),fixedStep:Ze(.05),astronomyDaysPerSecond:be,resources:ln(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:Ue({fighterCap:je().int().min(0).max(256),capitalCap:je().int().min(1).max(32),capitalAtFighterCap:In().optional(),capitalCommissioning:Ue({volatiles:be,windowSeconds:be}).strict().optional(),automaticGateDefense:In().optional(),singleSiteOrbits:Ze(!0).optional(),orbitalBuilderTravel:Ze(!0).optional(),shareInterstellarOutput:In().optional(),industry:Ue({recipeUpgrades:Ci([Ze(!0),Ze("substitutions")]).optional(),foundryKineticShields:Ze(!0).optional(),energyShieldRefit:Ze(!0).optional(),gateScramblers:Ze(!0).optional(),equipment:Bf.optional(),cycleSeconds:be,stockLimit:be.int(),moduleReserve:be.int().max(32).optional(),shieldCapacity:be,fissileBreachCharges:be.int().optional(),shieldRechargeSeconds:be.optional(),shieldRepairSeconds:be.optional(),energyBeamAbsorption:be.max(1).optional(),kineticShieldRadius:be.optional(),breachSeconds:be}).strict().refine(n=>n.shieldRechargeSeconds===void 0!=(n.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:Ue({rangeFraction:be.lt(1),passageSeconds:be.optional(),multiFrontRadiusLy:Ue({three:be,four:be}).strict().optional(),crystalsPerSecond:be,capacity:be}).strict().optional(),artillery:Ue({rangeLy:be,multiFrontRangeLy:be,interval:be,supportCycleSeconds:be.optional(),capitalMissileInterval:be.optional(),capitalSalvo:Ue({rounds:je().int().min(2),spacing:be,damageScale:be,flightScale:be}).strict().optional(),damage:be,shipDamage:be.optional(),fireControl:In().optional(),travelFactor:be,localFlightSeconds:be.optional(),fighterScreenRange:be.optional(),defenseHits:Ci([Ze(1),Ze(2)]).optional(),capitalSiegeFlight:Ue({baseSeconds:be,speed:be}).strict().optional(),structureDefense:Ue({lockSeconds:be,burstSeconds:be}).strict().optional(),reloadProducers:Ue({Fissiles:be,Volatiles:je().nonnegative()}).strict().optional()}).strict().refine(n=>!n.capitalSalvo||n.capitalSalvo.spacing<=(n.capitalMissileInterval??n.supportCycleSeconds??n.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:be.optional(),yardDamageControl:Ue({quietSeconds:be,halfLifeSeconds:be}).strict().optional(),defendAgainstCapitalShips:In().optional(),reserveLocalOutput:In().optional(),continuousCapitalSupply:In().optional(),parallelFreight:In().optional(),streamLocalFleetSupply:In().optional(),materialDrivenFighters:In().optional(),requireFactoryMinerals:In().optional(),productionCosts:RE.optional(),fighter:xt,capital:xt,construction:Ue({Mine:xt,Refinery:xt,Shipyard:xt,Extractor:xt.optional(),Artillery:xt.optional(),Harvester:xt.optional(),ShieldGenerator:xt.optional(),Gate:xt.optional(),Armory:xt.optional(),Foundry:xt.optional(),Assembler:xt.optional()}).strict(),ftlConstruction:Ue({Mine:xt,Refinery:xt,Shipyard:xt,Extractor:xt.optional(),Artillery:xt.optional(),Harvester:xt.optional(),ShieldGenerator:xt.optional(),Gate:xt.optional(),Armory:xt.optional(),Foundry:xt.optional(),Assembler:xt.optional()}).strict(),ftl:Ue({minimumSeconds:be,secondsPerLightYear:be,launchSeconds:be,departureSeconds:be,arrivalSeconds:be,approachSeconds:be}).strict(),ftlCargoCapacity:be,cargoCapacity:be,extractionPerSecond:lp,unloadingSeconds:Ji,installationSeconds:be,flow:Ue({freightersPerProducer:je().int().min(1).max(32),localDispatchSeconds:be,freightDispatchSeconds:be,freightCorridorSeconds:be,assaultDispatchSeconds:be,supplyBufferShips:je().int().min(1).max(32)}).strict().optional()}).strict(),combat:Ue({fighter:ul,capital:ul,shipyard:$a,producer:$a.optional(),turret:$a.optional()}).strict(),traffic:Ue({cruiseSpeed:be,liftSeconds:be,dockingSeconds:be,idleRate:be,fighterRate:be,maneuverPace:be.optional()}).strict(),civilianIntegrity:Ue({Cargo:be,Constructor:be,shuttle:be.optional()}).strict(),additionalUnits:Uh(ja,oA),additionalStructures:Uh(ja,aA),capitalType:ja,behavior:Ue({production:Ze("committed-civil-defense-capital-fighter"),supply:ln(["local-first-single-remote-source","local-first-shared-streams"]),offensive:ln(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:Ze("continuous").optional(),builderGateRouting:Ze("shortcuts").optional(),trackCapitalArrivals:Ze(!0).optional(),capitalTargeting:Ze("fighters-first").optional(),finishDamagedFighters:Ze(!0).optional(),siegeFighterThreshold:je().int().nonnegative().optional(),targeting:ln(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:Ze("one-sequential-queue-per-faction"),terminal:Ze("none")}).strict()}).strict(),lA={version:"ht-m9.4",fixedStep:.05,astronomyDaysPerSecond:Qc,resources:"Metals+Volatiles",economy:fE,combat:pE,traffic:{...mE,maneuverPace:Uf},civilianIntegrity:{Cargo:el.Cargo.integrity,Constructor:el.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function Ka(n){if(n&&typeof n=="object"){for(const e of Object.values(n))Ka(e);Object.freeze(n)}return n}function uA(n=lA){const e=n&&typeof n=="object"?{...n}:n;e&&typeof e=="object"&&delete e.fingerprint;const t=cA.safeParse(e);if(!t.success)throw new Error(`Invalid ruleset: ${t.error.issues.map(a=>`${a.path.join(".")}: ${a.message}`).join("; ")}`);const i=t.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(a=>!a.Artillery||!a.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(a=>!a.Harvester||!a.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const r=dA(i),s=hA(i);for(const a of Object.keys(i.additionalUnits))if(a in el)throw new Error(`additionalUnits.${a}: duplicate ID`);for(const a of Object.keys(i.additionalStructures))if(a in Of)throw new Error(`additionalStructures.${a}: duplicate ID`);for(const[a,o]of Object.entries(r)){if((o.behavior==="Capital"?["local","ftl",o.weapon??"laser","siege"]:o.behavior==="Fighter"?["local",o.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!o.capabilities.includes(l)))throw new Error(`units.${a}: missing required capabilities`);if((o.behavior==="Capital"||o.behavior==="Fighter")&&(!o.combat||!o.recipe||!o.weapon))throw new Error(`units.${a}: combat settings and recipe required`);if(o.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${a}: no supported behavior for these capabilities`)}if(r[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[a,o]of Object.entries(s)){if(o.behavior==="Shipyard"&&o.weapon!=="laser"||o.behavior!=="Shipyard"&&o.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${a}.weapon: weapon incompatible with behavior`);if(r[o.capitalType]?.behavior!=="Capital")throw new Error(`structures.${a}.capitalType: reference does not exist`);if(o.resource!==(o.behavior==="Mine"?"Metals":o.behavior==="Refinery"?"Volatiles":o.behavior==="Extractor"?"Fissiles":o.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${a}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const a of Object.values(r))a.behavior==="Capital"&&a.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,a.combat.range));return Ka({...i,fingerprint:sA(i)})}const up=new WeakMap,dp=new WeakMap;function dA(n){const e=up.get(n);if(e)return e;const t={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:n.combat.fighter,recipe:n.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",n.economy.industry?"laser":"plasma","siege"],weapon:n.economy.industry?"laser":"plasma",combat:n.combat.capital,recipe:n.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:n.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:n.civilianIntegrity.Constructor},...n.additionalUnits};return Object.isFrozen(n)&&(Ka(t),up.set(n,t)),t}function hA(n){const e=dp.get(n);if(e)return e;const t={...Object.fromEntries(Object.entries(Of).filter(([i])=>n.economy.construction[i]&&n.economy.ftlConstruction[i]).map(([i,r])=>[i,{...r,weapon:i==="Shipyard"||n.combat.producer?"laser":null,behavior:i,local:n.economy.construction[i],ftl:n.economy.ftlConstruction[i],capitalType:n.capitalType}])),...n.additionalStructures};return Object.isFrozen(n)&&(Ka(t),dp.set(n,t)),t}const hp=uA();class fp{constructor(e,t=Qc,i=hp){this.system=e,this.daysPerSecond=t,this.rulebook=i,this.radii=Gc(e),this.planetsById=new Map(e.planets.map(r=>[r.id,r]));for(const r of e.planets)this.centers.set(r.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:Ms(e)+.8},...e.planets.map(r=>({id:r.id,radius:this.envelope(r.id)+.5}))],this.cruiseHeight=Math.max(Ms(e)+6,...e.planets.map(r=>this.envelope(r.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(e){return 1}planet(e){return this.planetsById.get(e)}envelope(e){const t=this.planet(e);return Xn(t)*Math.max(1.15,t.appearance.rings?.outerRadius??1)}ringRadius(e){return this.envelope(e)+1.35}installationSeconds(e,t){const{economy:i,traffic:r}=this.rulebook;return i.orbitalBuilderTravel&&kf(t)===3?rA(i.installationSeconds,this.ringRadius(e),r.cruiseSpeed):i.installationSeconds}center(e,t){const i=this.centers.get(e);let r=i.time.indexOf(t);if(r<0){const s=Af(this.planet(e),t*this.daysPerSecond),a=this.radii.get(e);r=i.next,i.next=(r+1)%i.time.length,i.time[r]=t,i.x[r]=Math.cos(s)*a,i.z[r]=Math.sin(s)*a}return[i.x[r],0,i.z[r]]}berth(e,t=0){return{planetId:e,angle:t*Math.PI/4,radius:this.ringRadius(e)+1.55,height:.9}}point(e,t){const i=this.center(e.planetId,t);return[i[0]+Math.cos(e.angle)*e.radius,e.height,i[2]+Math.sin(e.angle)*e.radius]}orient(e){const t=Zw(e[0],e[2],this.system.plane),{tilt:i,node:r}=this.system.plane;return[t[0]+e[1]*Math.sin(i)*Math.sin(r),t[1]+e[1]*Math.cos(i),t[2]+e[1]*Math.sin(i)*Math.cos(r)]}}const dl=40,hl=2.73,fA=new F(0,0,-1),fl=new F(0,1,0),pA=new F(0,0,1);function mA(n,e){const{semilatus:t,eccentricity:i,node:r,inclination:s,anomaly:a}=n.orbit,o=new F(Math.cos(r),0,-Math.sin(r)),c=new F(-Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s)),l=new F().crossVectors(o,c),u=o.clone().multiplyScalar(Math.cos(a)).addScaledVector(c,Math.sin(a)),d=new F().crossVectors(l,u),h=dl*t/(1+i*Math.cos(a)),f=u.clone().multiplyScalar(h),g=Math.asin(dl/h),b=g+n.solarClearance,m=u.clone().multiplyScalar(-Math.cos(b)).addScaledVector(l,Math.sin(b)*Math.cos(n.solarBearing)).addScaledVector(d,Math.sin(b)*Math.sin(n.solarBearing)),p=lt.clamp((1.3-e)/.7,0,1),y=Math.tan(g)/(n.radius*(1-.22*p))*Math.max(1,.52/e),T=n.planetX*(1-.63*p),_=n.planetY-.05*p,S=new F(T*e*y,_*y,-1).normalize(),M=new _t().setFromRotationMatrix(new Ge().makeBasis(d,l,u)).multiply(new _t().setFromAxisAngle(pA,n.northAngle)).multiply(new _t().setFromUnitVectors(S,fA)),E=M.clone().invert(),v=f.clone().negate().applyQuaternion(E),w=m.clone().applyQuaternion(E),R=new Ne(-w.x/(w.z*y*e),-w.y/(w.z*y)),P=E.clone().multiply(new _t().setFromAxisAngle(fl,n.rotationPhase)),D=hl/(n.size*(1-.52*p)*y),L=new F(n.heroX*(1-.26*p)*e*y,(n.heroY+.4*p)*y,-1).multiplyScalar(D),O=1.36*hl+D*Math.tan(n.solarRadius)+.36;if(L.clone().cross(w).lengthSq()<O*O){const I=L.x*w.x+L.z*w.z,N=1-w.y*w.y,k=L.x*L.x+L.z*L.z-I*I-O*O;L.y=(I*w.y+Math.sqrt(Math.max(0,(I*w.y)**2-N*k)))/N}return{observer:f,sunDirection:m,limbAngle:g,sensorToWorld:M,planet:v,light:w,sunNdc:R,bodyAttitude:P,gate:L,gateDepth:D,gateRadius:hl,planetaryRadius:dl,lens:y}}function gA(n,e){const t=n.clone().normalize().negate(),i=new F(1,0,0).addScaledVector(t,-t.x).normalize(),r=t.clone().cross(i),s=i.multiplyScalar(Math.cos(e.ringRoll)).addScaledVector(r,Math.sin(e.ringRoll)),a=e.angle===0?1:-1,o=t.clone().cross(s).multiplyScalar(a*Math.sqrt(1-e.ringOpening**2)).addScaledVector(t,e.ringOpening);return new _t().setFromUnitVectors(fl,o).multiply(new _t().setFromAxisAngle(fl,e.rotationPhase))}function bA(n,e){const t=Kw("title-"+e.seed,{systemCount:4,planetsMin:5,planetsMax:7}),i=Ur[((e.seed>>>4)+e.angle)%Ur.length],r=t.systems.flatMap(D=>D.planets.map((L,O)=>({system:D,data:L,index:O}))),s=r.filter(D=>!!D.data.appearance.rings===e.preferRings),a=s.filter(D=>D.data.kind===i),o=a.length?a:s.length?s:r,{system:c,data:l,index:u}=o[e.seed%o.length],d=new $E(new fp(c)),h=nA(),f=new tA(h,void 0,Math.min(ap,n.capabilities.maxTextureSize)),g=new ZE(h);f.bake(n,{kind:l.kind,seed:l.appearance.seed});const b=new zn(2,2),m=new _r(1,48,32),p={value:0},y=new kw(c.star,m,b,h,d.light.uStarlight.value,g.medium,void 0,p),T=zw(m,h,y.color,e.seed);y.group.add(T),g.setStars([{data:c,frame:d,position:d.origin,star:{color:d.light.uStarlight.value,luminosity:y.luminosity}}]);const _=new tn,S=new _r(1,128,72),M=eA(),E={value:0};_.add(y.group);const v=cE(l,d,_,u,{sphere:S,moonSphere:S,medium:g.medium,surfaces:f,noise:h,clouds:E,activity:p,detailSwitches:{value:new tt(1,1,1,1)},fineSurfaceLight:{value:!0}}),w={uStar:{value:new F},uStarRadius:{value:0}};for(const D of[v.surface,v.clouds,v.atmosphere,v.rings])D&&Object.assign(D.material.uniforms,w);v.orbit.visible=!1;for(const D of v.moons)D.mesh.visible=!1;v.surface.material.uniforms.uSurfaceDetail.value=1,v.surface.material.transparent=!1,v.clouds&&(v.clouds.visible=!0,v.clouds.material.uniforms.uOpacity.value=1);const R=v.atmosphere&&Bw(S,v.atmosphere.scale.x,l.appearance.atmosphere);R&&v.atmosphere.add(R);const P=new F(0,1,0);return{group:_,world:t,home:c,planet:v,star:y.group,starlight:d.light.uStarlight.value,layout(D,L,O,I,N){const k=N*O.projectionMatrix.elements[5]*D.planetaryRadius/D.planet.length();uE(v,M,k,N),d.origin.copy(L),y.group.position.copy(L);const H=L.length()*Math.tan(e.solarRadius);y.photograph(H,10),d.light.uStarRadius.value=H;const B=1e5*D.planetaryRadius;w.uStar.value.copy(D.light).multiplyScalar(B),w.uStarRadius.value=B*Math.sin(e.solarRadius),d.light.uShadowCount.value=c.planets.length,d.light.uPlanets.value[u].set(D.planet.x,D.planet.y,D.planet.z,D.planetaryRadius);const ee=v.rings?gA(D.planet,e):D.bodyAttitude;return v.rings&&(v.rings.material.uniforms.uCasterMask.value=1<<u),v.surface.material.uniforms.uRingNormal.value.copy(P).applyQuaternion(ee),v.root.position.copy(D.planet),v.root.scale.setScalar(D.planetaryRadius),v.tilt.quaternion.copy(ee),O.updateMatrixWorld(),g.background(n,O,!0,!0,!0,!1,{width:I,height:N})},dispose(){dE(v),R?.material.dispose(),T.material.dispose(),y.dispose(),b.dispose(),m.dispose(),S.dispose(),M.dispose(),g.dispose(),f.dispose(),h.dispose()}}}function vA(n,e,t,i){return new st({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:new Ne},solarDisk:{value:new tt},solarFront:{value:0},nearClip:{value:e},farClip:{value:t},focus:{value:i}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  c+=vec3(.002,.003,.005);
  c*=1.-.14*smoothstep(.35,1.75,dot(q,q));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`})}const _A=32e3,Za=37,xA=1.024;function yA(n){const e=2*Math.PI*n/_A;return{x:.43*Math.sin(e),y:.16*(Math.sin(e+.45)-Math.sin(.45))}}class SA{constructor(e,t=Qc,i=hp){this.world=e,this.rulebook=i,this.systems=new Map(e.systems.map(r=>[r.id,new fp(r,t,i)]))}world;rulebook;gateState;systems;local(e){const t=this.systems.get(e);if(!t)throw new Error("Destination system unavailable.");return t}center(e){return this.local(e).system.position.map(t=>t*Ia)}global(e,t){const i=this.local(e).orient(t),r=this.center(e);return i.map((s,a)=>s+r[a])}unorient(e,t){const i=this.local(e);return[[1,0,0],[0,1,0],[0,0,1]].map(r=>i.orient(r).reduce((s,a,o)=>s+a*t[o],0))}boundary(e){const t=this.local(e),i=Gc(t.system);return Math.max(...t.system.planets.map(r=>i.get(r.id)+t.envelope(r.id)))+18}}const pp=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),MA=(n,e)=>{const t=pp(n,e)||1;return[(e[0]-n[0])/t,(e[1]-n[1])/t,(e[2]-n[2])/t]},Ja=(n,e,t)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t];function TA(n,e){const t=n.slice(1).map((o,c)=>pp(n[c],o)),i=t.map((o,c)=>MA(n[c],n[c+1])),r=n.map((o,c)=>c===0||c===n.length-1?0:Math.max(0,Math.min(t[c-1]*.25,t[c]*.25,e(c)*.8))),s=t.reduce((o,c)=>o+c,0);function a(o){let c=Zi(o)*s;for(let l=0;l<t.length;l++){const u=t[l]-c,d=r[l+1];if(d>0&&Math.abs(u)<=d){const h=(d-u)/(2*d),f=n[l+1];return Ja(Ja(f,i[l],-d*(1-h)**2),i[l+1],d*h*h)}if(c<=t[l])return Ja(n[l],i[l],c);c-=t[l]}return n[n.length-1]}return{total:s,headings:i,sample:a}}const hi=.17;function wA(n){return n.ftlEnd-hi*(n.ftlEnd-n.ftlStart)}function EA(n,e,t){const i=(1-hi*(e+t)/2)/(1-hi),r=(s,a)=>{const o=s/hi;return a*s+(i-a)*hi*o**3*(1-.5*o)};return n<=hi?r(n,e):n>=1-hi?1-r(1-n,t):r(hi,e)+i*(n-hi)}function AA(n,e,t,i,r){const s=TA(i,r),a=n.ftlEnd-n.ftlStart,o=s.total/a,c=(h,f,g,b,m)=>{const p=sl(h.plane,f,h.gate,g,b),y=Math.abs(b-g),T=Math.min(p.span*.65,o*y*.175),_=h.unorient(m),S=2*T/y,M=h===t&&n.attackVelocity?tp(h.plane,h.gate,f,b,g,[-_[0]*S,-_[1]*S,-_[2]*S],n.attackVelocity):void 0;return{speed:S,sample(E){const v=L=>h.global(al(h.plane,L,E,n.avoidLasers?.[h===e?n.fromSystemId:n.toSystemId]));if(M)return v(M(E));const w=Zi((E-g)/(b-g)),R=w*w,P=Ja(h.gate,_,(R-1)*T);if(R>=.92)return v(p.clear(P,E));const D=p.sample(E,R);return h===e&&rl(D,n.departureVelocity,E-g,y,h.plane.scaleAt(f.planetId)),R<=.42?v(p.clear(D,E)):v(p.clear(LE(D,P,di((R-.42)/.5)),E))}}},l=c(e,n.from,n.start,n.ftlStart,s.headings[0]),u=s.headings.at(-1),d=c(t,n.to,n.end,n.ftlEnd,[-u[0],-u[1],-u[2]]);return h=>h<n.ftlStart?l.sample(Math.max(n.start,h)):h>=n.ftlEnd?d.sample(h):s.sample(EA((h-n.ftlStart)/a,l.speed/o,d.speed/o))}const mp=2.65,gp=n=>lt.smoothstep(n,.06,.9),Ya=24,pl=new Float32Array((Ya+1)*6);for(let n=0;n<=Ya;n++){const e=1-n/Ya,t=[mp*e,gp(e),(.082+.13*Math.sin(Math.PI*e**.75))*(1-.74*e)];pl.set(t,n*6),pl.set(t,n*6+3)}function RA(n){const e=new st({uniforms:{tint:{value:n},power:{value:0},phase:{value:0},wakeDirection:{value:new F}},transparent:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1,vertexShader:`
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
      }`}),t=new zn(1,1,1,Ya);t.setAttribute("jetProfile",new Ut(pl,3));const i=new nt(t,e);return i.frustumCulled=!1,i.visible=!1,i}const Kn={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function CA(n,e){const t=lt.smoothstep(e,n.start,n.ftlStart),i=lt.smoothstep(e,n.ftlStart,Math.min(n.ftlStart+2,n.ftlEnd)),r=1-lt.smoothstep(e,n.ftlEnd,n.end);return t*(1-.4*i)*r}function PA(n,e,t,i=n.ftlEnd,r){const{ftlStart:s,ftlEnd:a,approachStart:o}=n,c=Math.min(o,a+Kn.arrivalFadeSeconds);if(e<=s||e>=c)return[];const l=1-lt.smoothstep(e,a,c),u=Math.min(e,i);if(u<=s)return[];const d=(a-s)/(Kn.samples-1);if(d<=0)return[];const h=b=>{const m=e-b,p=Math.max(0,1-m/Kn.trailSeconds)**1.5,y=.17*Math.exp(-m/(2*Kn.trailSeconds));return l*(p+(1-p)*y)},f=b=>({position:t(b),strength:h(b)*1}),g=[f(u)];for(let b=Math.min(Kn.samples-2,Math.ceil((u-s)/d)-1);b>=0;b--){const m=s+b*d;g.push(f(m))}return g}const Qa=14,Yi=Kn.samples+Qa;class DA{root=new tn;texture;glow;core;plume;geometry=new At;material=new vi({vertexColors:!0,transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2,toneMapped:!1});trail;positions=new Float32Array(Yi*6);colors=new Float32Array(Yi*6);tint;color;backward=new F;jetTurn=new _t;jetCourse=new _t;hullAft=new F;sternOffset=new F;inverse=new _t;courseRight=new F;courseUp=new F;previousSide=new F;join=new F;side=new F;nozzle=new F;edge=new F;sampleColor=new _e;centers=Array.from({length:Yi},()=>new F);strengths=new Float64Array(Yi);constructor(e){this.color=e,this.tint=new _e(e),this.plume=RA(this.tint);const t=64,i=new Uint8Array(t*t*4);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const c=Math.hypot((o+.5)/t*2-1,(a+.5)/t*2-1),l=(a*t+o)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new Gi(i,t,t),this.texture.magFilter=this.texture.minFilter=1006,this.texture.needsUpdate=!0,this.material.map=this.texture;const r=new Float32Array(Yi*4);for(let a=0;a<Yi;a++)r.set([0,.5,1,.5],a*4);this.geometry.setAttribute("uv",new Ut(r,2)),this.glow=new Eo(new To({map:this.texture,color:e,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.core=new Eo(new To({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),this.geometry.setAttribute("position",new Ut(this.positions,3)),this.geometry.setAttribute("color",new Ut(this.colors,3));const s=[];for(let a=0;a<Yi-1;a++)s.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);this.geometry.setIndex(s),this.trail=new nt(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(e){this.color!==e&&(this.color=e,this.tint.set(e),this.glow.material.color.copy(this.tint))}update(e,t,i,r,s,a=1,o=1/0,c,l=0,u=!0,d=t[0]?.position??e,h=1){const f=i.matrixWorldInverse.elements,g=2/(Math.max(1,r)*i.projectionMatrix.elements[5]),b=w=>Math.max(i.near,-(f[2]*w.x+f[6]*w.y+f[10]*w.z+f[14]))*g;this.glow.position.copy(e),this.core.position.copy(e);const m=b(e),p=c&&Number.isFinite(o)?lt.smoothstep(o,1,20):0,y=Number.isFinite(o)?m*o:0;if(s*=h,this.material.opacity=.85*h,this.plume.visible=p*s*a>.001,this.plume.visible&&c){this.plume.position.copy(e),this.plume.quaternion.copy(c),this.plume.scale.setScalar(y*a);const w=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),w.copy(this.hullAft),u&&t.length>1&&(this.backward.subVectors(t[1].position,t[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),w.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=p*Math.min(1,s*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(m*Math.min(a*Kn.glowPixels,2.5+o*1.15)),this.core.scale.setScalar(m*Math.min(a*Kn.corePixels,1.8+o*.45)),this.glow.material.opacity=s,this.core.material.opacity=s,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=s>.001,this.trail.visible=t.length>1&&h>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(e,d),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let T=0;const _=this.plume.visible?y*a*mp:0,S=u&&c?Math.max(y*3.2,_*1.2):0,M=(w,R,P)=>{const D=this.centers[T].copy(w);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),D.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):D.add(this.sternOffset),P<S){const L=_>0?gp(P/_):0;this.join.copy(e).addScaledVector(this.hullAft,P*(1-L)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,P*L),D.lerp(this.join,1-lt.smoothstep(P,_,S))}this.strengths[T++]=R};let E=0,v=1;this.backward.copy(this.hullAft);for(let w=0;w<t.length;w++){const R=t[w],P=t[w+1],D=P?R.position.distanceTo(P.position):0;if(D>1e-12&&this.backward.subVectors(P.position,R.position).divideScalar(D),M(R.position,R.strength,E),P&&D>0&&S>0)for(;v<=Qa&&S*v/Qa<=E+D;){const L=S*v++/Qa,O=(L-E)/D;O>0&&O<1&&(this.nozzle.lerpVectors(R.position,P.position,O),M(this.nozzle,lt.lerp(R.strength,P.strength,O),L))}E+=D}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let w=0;w<T;w++){const R=this.centers[w],P=this.strengths[w];this.backward.subVectors(this.centers[Math.min(T-1,w+1)],this.centers[Math.max(0,w-1)]).normalize(),this.side.subVectors(this.trail.position,R).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const D=u&&y>0?R.distanceTo(e)/y:1/0,L=y*.032*p/(1+D/8);this.side.multiplyScalar((b(R)*Kn.trailPixels+L)*2.7*a*(.12+P*.88));const O=p*.82*Math.exp(-D/2);this.sampleColor.copy(this.tint).multiplyScalar(P*(1-O));for(let I=0;I<2;I++){const N=(w*2+I)*3;this.edge.subVectors(R,this.trail.position).addScaledVector(this.side,I?1:-1).toArray(this.positions,N),this.sampleColor.toArray(this.colors,N)}}this.geometry.setDrawRange(0,(T-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const ml=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i])),FA=(n,e,t)=>t.minimumSeconds+ml(n,e)*t.secondsPerLightYear;class IA{envelopes=[];detours=[];edges;constructor(e){for(const t of e.systems.keys()){const i=e.center(t),r=e.boundary(t);this.envelopes.push({center:i,radius:r})}}clear(e,t){const i=t[0]-e[0],r=t[1]-e[1],s=t[2]-e[2],a=Math.max(1e-9,i*i+r*r+s*s);for(const{center:o,radius:c}of this.envelopes){const l=Zi(((o[0]-e[0])*i+(o[1]-e[1])*r+(o[2]-e[2])*s)/a),u=c-1e-6,d=e[0]+i*l-o[0];if(Math.abs(d)>=u)continue;const h=e[1]+r*l-o[1];if(Math.abs(h)>=u)continue;const f=e[2]+s*l-o[2];if(!(Math.abs(f)>=u)&&!(Math.hypot(d,h,f)>=u))return!1}return!0}route(e,t){if(this.clear(e,t))return[e,t];if(!this.edges){for(const{center:l,radius:u}of this.envelopes)for(let d=0;d<3;d++)for(const h of[-1,1]){const f=[...l];f[d]+=h*u*1.8,this.detours.push(f)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[e,t,...this.detours],r=this.detours.length,s=this.edges,a=new Float64Array(i.length).fill(1/0),o=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(a[0]=0;;){let l=-1;for(let d=0;d<i.length;d++)!c[d]&&(l<0||a[d]<a[l])&&(l=d);if(l<0||!Number.isFinite(a[l]))break;if(l===1){const d=[];for(let h=1;h>=0;h=o[h])d.unshift(i[h]);return d}c[l]=1;const u=i[l];for(let d=0;d<i.length;d++){if(c[d])continue;const h=i[d],f=a[l]+Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2]);if(f<a[d]){if(l>=2&&d>=2){const g=(l-2)*r+(d-2);if(s[g]===0&&(s[g]=this.clear(u,h)?1:-1),s[g]<0)continue}else if(!this.clear(u,h))continue;a[d]=f,o[d]=l}}}throw new Error("No open FTL corridor to the destination.")}}const bp=new WeakMap;function LA(n,e,t){let i=bp.get(n);i||(i={graph:new IA(n),corridors:new Map},bp.set(n,i));const{graph:r,corridors:s}=i,a=JSON.stringify([e,t]),o=s.get(a);if(o)return o;const c=n.center(e),l=n.center(t),u=(g,b)=>{const m=n.unorient(g,b),p=Math.hypot(...m),y=n.boundary(g)+15;return m.map(T=>T/p*y)},d=u(e,l.map((g,b)=>g-c[b])),h=u(t,c.map((g,b)=>g-l[b])),f={exit:d,entry:h,distanceLightYears:ml(c,l)/Ia,route:r.route(n.global(e,d),n.global(t,h))};return s.set(a,f),f}function nP(n,e,t,i,r,s,a,o,c=n.rulebook.traffic.cruiseSpeed){const l=IE(n.gateState,e,t,a,{from:i,to:r});if(l?.length)return NA(n,l,i,r,s,o,!1,c)}function NA(n,e,t,i,r,s,a=!1,o=n.rulebook.traffic.cruiseSpeed){const c=e[0].pair.mouths[e[0].side].systemId,l=e[e.length-1],u=l.pair.mouths[1-l.side].systemId,d=[];let h=t,f=r;for(const{pair:m,side:p}of e){const y=m.mouths[p],T=np(n.local(y.systemId),h,y.berth,f,o,d.length?void 0:{departureVelocity:s});a&&qa(h,y.berth)&&(T.end=f+n.rulebook.fixedStep),T.gateAperture=d.length?"both":"to",d.push({systemId:y.systemId,motion:T}),h=m.mouths[1-p].berth,f=T.end}const g=np(n.local(u),h,i,f,o);a&&qa(h,i)&&(g.end=f+n.rulebook.fixedStep),g.gateAperture="from",d.push({systemId:u,motion:g});const b=d[0].motion;return{fromSystemId:c,toSystemId:u,from:t,to:i,gateLegs:d,start:r,launchEnd:r,ftlStart:b.end,ftlEnd:g.start,approachStart:g.start,end:g.end,exit:n.local(c).point(b.to,b.end),entry:n.local(u).point(h,g.start),route:[],distanceLightYears:0}}function UA(n,e,t,i,r,s,a,o,c){const u=LA(n,e,t),d=s+a.launchSeconds,h=d+a.departureSeconds,f=h+FA(n.local(e).system.position,n.local(t).system.position,a),g=f+a.arrivalSeconds;return{fromSystemId:e,toSystemId:t,from:i,to:r,exit:[...u.exit],entry:[...u.entry],route:u.route.map(b=>[...b]),start:s,launchEnd:d,ftlStart:h,ftlEnd:f,approachStart:g,end:g+a.approachSeconds,distanceLightYears:u.distanceLightYears,...o}}function OA(n,e){return n.gateLegs?.find(t=>e<t.motion.end)??n.gateLegs?.at(-1)}const kA=(n,e)=>Math.min(...[...n.systems.keys()].map(t=>ml(e,n.center(t))-n.boundary(t))),vp=new WeakMap;function zA(n,e,t){const i=OA(e,t);if(i)return n.global(i.systemId,sp(n.local(i.systemId),i.motion,t));let r=vp.get(n);r||vp.set(n,r=new WeakMap);let s=r.get(e);if(!s){const a=(o,c)=>({plane:n.local(o),gate:c,global:l=>n.global(o,l),unorient:l=>n.unorient(o,l)});s=AA(e,a(e.fromSystemId,e.exit),a(e.toSystemId,e.entry),e.route,o=>kA(n,e.route[o])),r.set(e,s)}return s(t)}const BA={...R_,...C_,empty:cd,Capital:cd,kit:"#aab7a9"},GA=["Metals","Volatiles","Fissiles","Crystals"];function VA(n,e,t,i,r,s,a,o){const c=$t(t),l=n.world.systems.filter(De=>De.id!==e.id),u=l[Math.floor(c()*l.length)],[d,h]=c()<.5?[e,u]:[u,e],f=d.planets[Math.floor(c()*d.planets.length)],g=h.planets[Math.floor(c()*h.planets.length)],b=UA(n,d.id,h.id,n.local(d.id).berth(f.id),n.local(h.id).berth(g.id),0,n.rulebook.economy.ftl,void 0,{}),m=GA.filter(De=>(f.resources[De]??0)>0),p=a?"kit":m.length&&c()>.14?m[Math.floor(c()*m.length)]:"empty",y=De=>new F().fromArray(zA(n,b,De)),T=b.ftlEnd-b.ftlStart,_=b.ftlStart+T*(.35+.28*c()),S=y(_),M=Math.min(T*.43,6+c()*12),E=y(_-M*.5),w=y(_+M*.5).sub(E),R=Math.max(s.gateDepth+8,23),P=[[R,R+7],[55,82],[155,249],[R+9,53],[94,141]],[D,L]=P[i],O=lt.lerp(D,L,c()),I=c()<.5?-1:1,N=lt.degToRad((c()<.55?o.convoyAngle:o.crossingAngle)+(c()-.5)*28),k=(.13+.62*c())*(c()<.5?-1:1),H=new F(I*Math.cos(N),I*Math.sin(N),k).normalize(),B=Math.sqrt(48*O)*s.lens*(1.25+.7*c())/Math.max(.001,w.length()),ee=new _t().setFromUnitVectors(w.normalize(),H),ne=(c()-.5)*1.55,se=i===0?.13+.62*c():-.22+1.04*c(),Oe=new F(ne*O*s.lens*r,se*O*s.lens,-O),Ie=Oe.clone().addScaledVector(H,s.planet.clone().sub(Oe).dot(H)).sub(s.planet),j=s.planetaryRadius*1.1;Ie.length()<j&&Oe.addScaledVector(Ie.clone().normalize(),j-Ie.length());const re=De=>y(De).sub(S).multiplyScalar(B).applyQuaternion(ee).add(Oe),te=T/64;let ve=_,Me=_;for(let De=0;De<=64;De++){const Ye=b.ftlStart+De*te,He=re(Ye),We=-He.z*s.lens;-He.z>1&&Math.abs(He.x)<1.35*r*We&&Math.abs(He.y)<1.35*We&&(ve=Math.min(ve,Ye),Me=Math.max(Me,Ye))}const Se=Math.max(b.start,ve-te-2),at=Math.min(b.end,Me+te+Kn.trailSeconds*2);return{journey:b,position:re,centerTime:_,load:p,depth:O,entry:Se,exit:at,wait:1+c()*5}}function HA(n){let e=0,t=n(0),i=-t.centerTime,r=0;return s=>{for(s<r&&(e=0,t=n(0),i=-t.centerTime),r=s;s>=i+t.exit+t.wait;){const a=i+t.exit+t.wait;t=n(++e),i=a-t.entry}return{mission:t,at:s-i}}}const WA=new F(0,0,1);function qA(n,e,t,i,r,s){const a=new SA(n),o=new tn,c=$t(t.seed^118860577),l=3+Math.floor(c()*3),u=Array.from({length:l},(d,h)=>{const f=h===1&&c()<.72||h>2&&c()<.3,g=f?"builder":"freighter",b=i.children.filter(O=>O.userData.role===g);if(!b.length)throw Error("No flight model for "+g);const m=b[Math.floor(c()*b.length)].clone(!0),p=new Map;function y(O){let I=p.get(O);return I||(I=O.clone(),p.set(O,I)),I}m.traverse(O=>{O instanceof nt&&(O.material=Array.isArray(O.material)?O.material.map(y):y(O.material))});let T=-1;const _=f?.91:1.1;m.scale.setScalar(_);const S=new F().fromArray(m.userData.stern),M=m.children.filter(O=>O.userData.manifest),E=new DA(16777215);o.add(m,E.root);const v=(t.seed^Math.imul(h+1,73244475))>>>0,w=HA(O=>VA(a,e,v+Math.imul(O,2654435769)>>>0,h,s,r,f,t)),R=new F,P=new F;function D(O,I,N){const{mission:k,at:H}=w(O),{journey:B,position:ee}=k;if(m.visible=E.root.visible=H>=k.entry&&H<k.exit,!m.visible)return;for(const te of M)te.visible=te.userData.manifest===k.load;m.position.copy(ee(H)),P.copy(ee(H+.07)).sub(ee(H-.07)).normalize(),P.lengthSq()>0&&m.quaternion.setFromUnitVectors(WA,P),R.copy(S).multiplyScalar(_).applyQuaternion(m.quaternion).add(m.position);const ne=wA(B),se=H>=B.ftlStart&&H<ne,Oe=PA(B,H,ee,ne),Xe=-m.position.z,Ie=N*I.projectionMatrix.elements[5]*_/(2*Math.max(I.near,Xe)),j=lt.smoothstep(H,k.entry,k.entry+1.2)*(1-lt.smoothstep(H,k.exit-2,k.exit));if(j!==T){for(const[te,ve]of p)ve.opacity=te.opacity*j;T=j}const re=lt.clamp(.3+Ie*.085,.35,1)*j;E.setColor(BA[k.load]),E.update(R,Oe,I,N,se?CA(B,H):0,1,Ie,m.quaternion,H,se,m.position,re)}function L(){E.dispose();for(const O of p.values())O.dispose()}return{draw:D,dispose:L}});return{group:o,draw(d,h,f){for(const g of u)g.draw(d,h,f)},dispose(){for(const d of u)d.dispose();o.clear()}}}function XA(n,e,t,i,r,s,a,o,c){const l=new en(Math.ceil(e.width/2),Math.ceil(e.height/2),{depthBuffer:!1,minFilter:1003,magFilter:1003,generateMipmaps:!1}),u=new zn(2,2),d=new st({uniforms:{body:{value:e.depthTexture},rocks:{value:t.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),h=new or;h.add(new nt(u,d));try{n.setRenderTarget(l),n.render(h,new cs)}finally{n.setRenderTarget(null),u.dispose(),d.dispose()}const f=i.rings,g=i.data.appearance.rings,b=f?.material.uniforms.uRingMap.value.clone();b&&(b.needsUpdate=!0);const m=i.root.scale.x,p=new tt,y={filmedDepth:{value:l.texture},plateShift:{value:p},bufferSize:{value:new Ne},shotLens:{value:new Ne(o*s/a,o)},ringPos:{value:i.root.position},ringNormal:{value:new F(0,1,0).applyQuaternion(i.tilt.quaternion)},bandMap:{value:b??l.texture},band:{value:new F((g?.innerRadius??0)*m,(g?.outerRadius??0)*m,g?.opacity??0)},clipDistance:{value:new Ne}},T=`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${xA};
      float z=min(unpackDepth(texture2D(filmedDepth,bodyUV).rg),unpackDepth(texture2D(filmedDepth,uv-plateShift.zw).ba));
      if(gl_FragCoord.z>z+.000009)discard;
      vec3 ray=vec3((2.*bodyUV-1.)*shotLens,-1.);
      float cosAngle=dot(ray,ringNormal);
      if(band.z<=0.||abs(cosAngle)<.0001)return 1.;
      float hit=dot(ringPos,ringNormal)/cosAngle;
      float shipDepth=clipDistance.x*clipDistance.y/(clipDistance.y-gl_FragCoord.z*(clipDistance.y-clipDistance.x));
      if(hit<=0.||hit>=shipDepth)return 1.;
      float u=(length(ray*hit-ringPos)-band.x)/(band.y-band.x);
      if(u<=0.||u>=1.)return 1.;
      float opticalDepth=1.55*texture2D(bandMap,vec2(u,.5)).a;
      return 1.-band.z*(1.-exp(-opticalDepth/max(.13,abs(cosAngle)/length(ray))));
    }`;return{bind(_,S){y.clipDistance.value.set(S.near,S.far);const M=new Set;_.traverse(E=>{if(E instanceof nt||E instanceof Eo)for(const v of Array.isArray(E.material)?E.material:[E.material])M.add(v)});for(const E of M)E.transparent=!0,E.onBeforeCompile=v=>{Object.assign(v.uniforms,y),v.fragmentShader=T+`
`+v.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},E.needsUpdate=!0;n.getDrawingBufferSize(y.bufferSize.value)},move(_,S){const M=r*(1/Za-1/c),E=r*(1/Za-1/69);p.set(_*M/s,S*M/a,_*E/s,S*E/a)},dispose(){b?.dispose(),l.dispose()}}}var $A=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}];const jA=$A.map(n=>{const e=new At;e.setAttribute("position",new ut(n.positions,3)),e.setIndex(n.indices),e.computeVertexNormals();const t=e.getAttribute("normal").array;return e.dispose(),{...n,normals:t}}),KA=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`;function ZA(n,e,t){const i=new tn,r=new st({uniforms:{sun:{value:e},starlight:{value:t},planet:{value:new F}},vertexShader:`
      ${KA}
      uniform vec3 sun,starlight,planet;
      varying vec3 stone;
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        vec3 n=normalize(mat3(m)*normal);
        vec3 ambient=asteroidLight(instanceColor.r,0.,0.,starlight);
        float earthshine=max(0.,dot(n,normalize(planet-m[3].xyz)));
        stone=asteroidLight(instanceColor.r,max(dot(n,sun),0.),1.,starlight)
             + ambient*(vec3(.78,.93,1.)*2.4*earthshine-.48);
        gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);
      }`,fragmentShader:`varying vec3 stone; void main(){gl_FragColor=vec4(stone,1.);
      #include <colorspace_fragment>
    }`}),s=new wt,a=jA.map((o,c)=>{const l=new At;l.setAttribute("position",new ut(o.positions,3)),l.setIndex(o.indices),l.setAttribute("normal",new ut(o.normals,3));const u=12,d=new No(l,r,u);d.frustumCulled=!1;const h=Array.from({length:u},(f,g)=>{const b=n.random()*2.34-1.17,m=37+n.random()*60,p=g===0?.043+n.random()*.031:g<4?.012+.018*n.random():.004+.01*n.random()**2;return d.setColorAt(g,new _e().setRGB(.37+.26*n.random(),.37+.18*n.random(),.36+.15*n.random())),{x:b,y:.04-b*n.side*.24+(n.random()-.5)*(.4+.15*c),depth:m,size:p,rx:n.random()*6,ry:n.random()*6,rz:n.random()*6}});return i.add(d),{mesh:d,pieces:h}});return{group:i,layout(o,c,l,u,d,h){r.uniforms.planet.value.copy(h);for(const{mesh:f,pieces:g}of a)g.forEach((b,m)=>{const p=Math.hypot((b.x-u)*l,b.y-d)<.07+b.size;o(b.x,p?b.y-.16-b.size:b.y,b.depth,s.position),s.scale.setScalar(b.size*b.depth*c),s.rotation.set(b.rx,b.ry,b.rz),s.updateMatrix(),f.setMatrixAt(m,s.matrix)}),f.instanceMatrix.needsUpdate=!0}}}async function JA(n,e){const t=await fetch(n,{signal:e});if(!t.ok)throw Error("Cinematic asset unavailable: "+n);return t}function Br(n){const e=new Set,t=new Set,i=new Set;n.traverse(r=>{if(r instanceof No&&r.dispose(),r instanceof nt||r instanceof is){e.add(r.geometry);for(const s of Array.isArray(r.material)?r.material:[r.material])t.add(s)}});for(const r of t){for(const s of Object.values(r))s instanceof Vt&&i.add(s);r.dispose()}for(const r of e)r.dispose();for(const r of i)r.dispose(),r.source.data instanceof ImageBitmap&&r.source.data.close()}async function YA(n,e,t,i,r){const s=[],a=[],o=()=>{for(;a.length;)a.pop()()},c=()=>{for(o();s.length;)s.pop()()};r.addEventListener("abort",c,{once:!0});function l(u,d,h=s){return r.aborted&&(d(u),r.throwIfAborted()),h.push(()=>d(u)),u}try{const u=new UT().setMeshoptDecoder(gw);async function d(N){const k=await JA(N,r),H=await u.parseAsync(await k.arrayBuffer(),new URL(".",N).href);return l(H.scene,Br)}const[h,f]=await Promise.all([d(e),d(t)]);r.throwIfAborted();const g=l(new T_({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),N=>{N.dispose(),N.forceContextLoss()});if(!g.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");g.shadowMap.autoUpdate=!1,g.shadowMap.type=1,g.toneMapping=4,g.toneMappingExposure=1.03;const b=l(new or,N=>{N.remove(h),Br(N)}),m=new sn(40,1,1,550);let p=1;const y=(N,k,H,B)=>B.set(N*H*p*m.aspect,k*H*p,-H),T=new F,_=new F,S=new Eu(16777215,5.1);b.add(S),S.castShadow=!0,S.shadow.autoUpdate=!1,S.target=h,Object.assign(S.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1024,1024),S.shadow.normalBias=.007,s.push(()=>S.shadow.dispose()),h.traverse(N=>{N instanceof nt&&(N.castShadow=!0,N.receiveShadow=!0)});for(const N of h.children)N.visible=[i.frame,i.emitter,i.service].includes(N.userData.choice);h.rotation.set(i.pitch,i.yaw,i.roll,"ZXY"),b.add(h);const M=l(new or,Br,a),E=l(bA(g,i),N=>{M.remove(N.group),N.dispose()},a);M.add(E.group),S.color.copy(E.starlight);const v=l(new Ew,N=>{M.remove(N.group,N.dust),N.dispose()},a);v.group.rotation.y=i.orbit.node,M.add(v.group,v.dust);const w=ZA(i,_,E.starlight);b.add(w.group);const R=l(new en(1,1,{type:1016,samples:Math.min(2,g.capabilities.maxSamples),depthTexture:new _i(1,1)}),N=>N.dispose(),a),P=l(new or,Br,a),D=new cs,L=vA(R,m.near,m.far,13);P.add(new nt(new zn(2,2),L));const O=new nt(new zn(2,2),new st({uniforms:{depthMap:{value:R.depthTexture}},colorWrite:!1,depthFunc:1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));O.frustumCulled=!1,O.renderOrder=-1e3,b.add(O),a.push(()=>{b.remove(w.group,O),Br(w.group),Br(O)});async function I({width:N,height:k,density:H}){m.aspect=N/k;const B=mA(i,m.aspect);p=B.lens,m.fov=lt.radToDeg(2*Math.atan(p)),m.updateProjectionMatrix(),h.position.copy(B.gate),h.scale.setScalar(B.gateRadius),L.uniforms.focus.value=B.gateDepth,_.copy(B.light),T.copy(_).multiplyScalar(320),S.position.copy(_).multiplyScalar(22).add(h.position),E_(h,B.planet,B.planetaryRadius,_,i.solarRadius),M.background=E.layout(B,T,m,N,k),M.backgroundIntensity=2.15,w.layout(y,p,m.aspect,B.sunNdc.x,B.sunNdc.y,B.planet);const ee=Math.min(H,2,Math.sqrt(63e5/(N*k))),ne=Math.max(1,Math.round(N*ee)),se=Math.max(1,Math.round(k*ee));g.setSize(ne,se,!1),v.update(m,-B.planet.z,ee,k/(2*p),!0),R.setSize(ne,se),L.uniforms.pixel.value.set(1/ne,1/se),g.setClearColor(0,0);const Oe=[];async function Xe(Ie){const j=await createImageBitmap(n);Oe.push({bitmap:j,depth:Ie}),r.throwIfAborted()}try{let Ie=function(ht){const{x:ot,y:bt}=yA(ht*1e3);it.position.set(ot,bt,0),it.updateMatrixWorld(),it.projectionMatrix.copy(Pt),it.projectionMatrix.elements[8]-=2*ot*De/(Za*N),it.projectionMatrix.elements[9]-=2*bt*De/(Za*k),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),Ye.move(ot,bt),We.draw(ht,it,k),g.render(b,it)};g.setRenderTarget(R),g.render(M,m);const j=T.clone().project(m),re=T.length()*Math.tan(i.solarRadius),te=re/(-2*T.z*p);L.uniforms.solarDisk.value.set(.5*j.x+.5,.5*j.y+.5,te/m.aspect,te);const ve=T.clone().setLength(T.length()-re*1.15).project(m);L.uniforms.solarFront.value=ve.z*.5+.5,g.setRenderTarget(null),g.render(P,D),await Xe(-B.planet.z),h.visible=!1,w.group.visible=!0,O.visible=!0,g.render(b,m),await Xe(69),O.visible=!1;const Me=Math.ceil(ne/2),Se=Math.ceil(se/2),at=new en(Me,Se,{depthTexture:new _i(Me,Se)}),De=k/(2*p),Ye=(()=>{try{return g.setRenderTarget(at),g.render(b,m),l(XA(g,R,at,E.planet,De,N,k,p,-B.planet.z),ht=>ht.dispose())}finally{g.setRenderTarget(null),at.dispose()}})();E.star.visible=!1,s.push(A_(g,M,h,B.gate,null,m.near,m.far)),o();const He=Math.min(ee,1.5,Math.sqrt(37e5/(N*k)));He<ee&&g.setSize(Math.round(N*He),Math.round(k*He),!1);const We=l(qA(E.world,E.home,i,f,B,m.aspect),ht=>{b.remove(ht.group),ht.dispose()});b.add(We.group);const it=m.clone(),Pt=it.projectionMatrix.clone();h.visible=!0,l(LT(h,b,it,k),ht=>ht.dispose()),g.shadowMap.enabled=!0,g.shadowMap.needsUpdate=!0,S.shadow.needsUpdate=!0,Ye.bind(We.group,it);const Ft={width:N,height:k,focal:De,layers:Oe};return Ie(0),{film:Ft,draw:Ie}}catch(Ie){for(const j of Oe)j.bitmap.close();throw Ie}}return I}catch(u){throw c(),u}}function QA(n){const e=$t(n),t=n%4,i=t%2===0?-1:1;return{seed:n,angle:t,side:i,frame:["bastion","keel","trefoil","keel"][t],emitter:["coil","prism","lamella","coil"][t],service:["radiator","bridge","pods","pods"][t],heroX:i*(.4+e()*.15),heroY:[.025,-.1,.16,-.16][t]+e()*.13,yaw:i*([.58,.79,.86,.53][t]+e()*.31),pitch:-.25+e()*.58,roll:i*([.05,1.04,.4,1.35][t]+e()*.29),size:[.76,.78,.94,.84][t]+e()*.08,planetX:-i*([.29,.41,.52,.34][t]+e()*.16),planetY:[-.84,-.5,-.81,-.95][t]-e()*.12,radius:[1.21,.82,.97,1.34][t]+e()*.1,orbit:{semilatus:[2.32,3.05,2.7,2.22][t]+.24*e(),eccentricity:.015+.055*e(),node:2*Math.PI*e(),inclination:(.14+.075*e())*Math.PI,anomaly:[.68,1.31,-.81,.56][t]+.29*e()},northAngle:i*(.05+.13*e()),solarBearing:-i*(.09+.13*e()),solarClearance:.003+.014*e(),solarRadius:.0078+.0021*e(),rotationPhase:2*Math.PI*e(),convoyAngle:i*(23+9*e()),crossingAngle:-i*(35+9*e()),preferRings:((n>>>2)+t+2)%5!==4,ringOpening:.31+.18*e(),ringRoll:i*(.28+.21*e()),random:e}}function e2(n,e){let t=0;const i=typeof requestAnimationFrame=="function"?requestAnimationFrame.bind(globalThis):a=>setTimeout(()=>a(performance.now()),1e3/120),r=typeof cancelAnimationFrame=="function"?cancelAnimationFrame.bind(globalThis):clearTimeout;function s(){t&&r(t),t=0}return e.addEventListener("abort",s,{once:!0}),a=>{s();function o(){if(e.aborted)return;const c=a.elapsed+(a.playing?Math.max(0,performance.timeOrigin+performance.now()-a.at):0);n(c/1e3),a.playing&&(t=i(o))}o()}}const gl=new AbortController;let _p;self.onmessage=async({data:n})=>{if(n.type==="playback"){_p?.(n.clock);return}try{const e=await YA(n.canvas,n.gateURL,n.hullURL,QA(n.seed),gl.signal),{film:t,draw:i}=await e(n.view);_p=e2(i,gl.signal),self.postMessage({film:t},{transfer:t.layers.map(r=>r.bitmap)})}catch(e){self.postMessage({error:String(e)}),gl.abort(),self.close()}}})();
