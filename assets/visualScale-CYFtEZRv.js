import{T as At,aR as Ct,V as ut,aq as Rt,a as kt,S as _,ao as dt}from"./stellarLight-D0TAWi64.js";import{k as R,ad as j}from"./rules-CM4Xi6h6.js";import{G as N,O as Y,Q as ft,w as ht,u as Et,i as Ft,v as zt,V as p,B as mt,aM as Bt,C as H,S as Lt,c as bt,aN as Ot,f as Tt,g as It,h as Ht,e as Dt,F as Q,b as J,a as O}from"./three-DeZui_Eo.js";const be=(t,e)=>.16+(t>>>4+e)%10/100,Vt=t=>Math.min(.12,.16*t),pe=t=>Vt(At(t)),B={Fighter:.037,Cargo:.056,Constructor:.071,Freighter:.089,Capital:.108},tt={file:"cargo.glb",node:"cargo",length:2,lodPixels:36},F=(t,e)=>({directory:"original",file:"orbital-platforms.glb",node:t,length:1,lodPixels:e}),A={gate:{directory:"gates",file:"gate-flight.glb",node:"gate-frame-bastion",length:1,radius:1.35,lodPixels:1/0},autonomousTurretHull:F("autonomousTurretHull",52),autonomousTurretHead:F("autonomousTurretHead",52),shieldPlatformHull:F("shieldPlatformHull",52),shieldFieldEmitter:F("shieldFieldEmitter",52),fissileExtractorSector:F("fissileExtractorSector",52),crystalHarvesterSector:F("crystalHarvesterSector",52),crystalPod:{file:null,node:"crystalPod",length:1,lodPixels:25},extractorModule:{file:null,node:"extractorModule",length:1,lodPixels:46},serviceCoupler:{file:null,node:"serviceCoupler",length:1,lodPixels:28},artilleryModule:{file:null,node:"artilleryModule",length:1,lodPixels:46},fissileCask:{file:null,node:"fissileCask",length:1,lodPixels:25},subFtlStation:{file:"sub-ftl-station.glb",node:"subFtlStation",length:1,lodPixels:55},subFtlSector:{file:"sub-ftl-sector.glb",node:"subFtlSector",length:2,lodPixels:55},builder:{file:"builder.glb",node:"builder",length:1.9,lodPixels:36},blackHoneyArm:{file:"black-honey-arm.glb",node:"blackHoneyArm",length:.41,lodPixels:25},berthSpine:{directory:"original",file:"service-bay.glb",node:"berthSpine",length:1,lodPixels:38},serviceBay:{directory:"original",file:"service-bay.glb",node:"serviceBay",length:1,lodPixels:38},fighter:{file:"fighter.glb",node:"fighter",length:1.65,lodPixels:28},cargo:tt,freighter:tt,corvette:{file:"corvette.glb",node:"corvette",length:1.9,lodPixels:42},cannon:{file:"cannon.glb",node:"cannon",length:1.65,lodPixels:40},gantry:{file:"station-modules.glb",node:"gantry",length:1,lodPixels:45},platform:{file:"station-modules.glb",node:"platform",length:1,lodPixels:45},machinery:{file:"station-modules.glb",node:"machinery",length:1,lodPixels:45},station06:{file:"industrial-kit.glb",node:"station06",length:1,lodPixels:65},station13:{file:"industrial-kit.glb",node:"station13",length:1,lodPixels:65},mineHeadframe:{file:"orbital-sectors.glb",node:"mineHeadframe",length:1,lodPixels:65},ring3Sector:{file:"industrial-kit.glb",node:"ring3Sector",length:1,lodPixels:65},ring4Sector:{file:"industrial-kit.glb",node:"ring4Sector",length:1,lodPixels:65},refineryDeck:{file:"orbital-sectors.glb",node:"refineryDeck",length:1,lodPixels:65},twinDockSector:{file:"orbital-sectors.glb",node:"twinDockSector",length:1,lodPixels:65},crate14:{file:"cargo-kit.glb",node:"crate14",length:1,lodPixels:25},crate27:{file:"cargo-kit.glb",node:"crate27",length:1,lodPixels:25}};function ye(t){const e=A[t].file;return t==="serviceCoupler"||t==="extractorModule"||t==="artilleryModule"||e==="orbital-platforms.glb"||e==="orbital-sectors.glb"||e==="industrial-kit.glb"||e==="station-modules.glb"||e==="service-bay.glb"||e==="sub-ftl-station.glb"||e==="sub-ftl-sector.glb"}const ge=["fighter","cargo","freighter","corvette","builder","blackHoneyArm","berthSpine","serviceBay","serviceCoupler","crate14","crate27","mineHeadframe","refineryDeck","twinDockSector","subFtlSector","extractorModule","artilleryModule","fissileCask","autonomousTurretHull","autonomousTurretHead","shieldPlatformHull","shieldFieldEmitter","fissileExtractorSector","crystalHarvesterSector"],ve={Fighter:B.Fighter/A.fighter.length,Cargo:B.Cargo/A.cargo.length,Constructor:B.Constructor/A.builder.length,Freighter:B.Freighter/A.freighter.length,Capital:B.Capital/A.corvette.length},xe={deck:[.16,.051508,.24],roll:-14.315*Math.PI/180,toolTip:[0,.55658591,.83001899]},k={Metals:{asset:"crate14",width:.502964,deck:.252832,length:.62,ftlLength:1},Volatiles:{asset:"crate27",width:.77382,deck:.38746,length:.56,ftlLength:.9},Fissiles:{asset:"fissileCask",width:.69,deck:.345,length:.6,ftlLength:.94},Crystals:{asset:"crystalPod",width:.63,deck:.315,length:.62,ftlLength:.96}},Se={...k,WeaponsSystems:k.Metals,Deflectors:k.Volatiles,PlasmaModules:k.Metals,EnergyShields:k.Volatiles,EnergyFieldModules:k.Crystals,GateScramblers:k.Fissiles},we={builder:{engine:[0,0,-.482*A.builder.length],weapons:[],cargo:[]},fighter:{engine:[0,0,-.82],weapons:[[-.24,0,.7],[.24,0,.7]],cargo:[]},cargo:{engine:[0,0,-1],weapons:[],cargo:[[-.345,.03,-.38],[-.345,.03,.3],[.345,.03,-.38],[.345,.03,.3]]},freighter:{engine:[0,0,-1],weapons:[],cargo:[[-.342,-.032,0],[.342,-.032,0]]}},K={Armory:{asset:"twinDockSector",sectors:R("Armory"),radius:.43,port:[.14,.03,-.07],light:[.04,.12,.08]},Foundry:{asset:"refineryDeck",sectors:R("Foundry"),radius:.43,port:[.151,-.068,.055],light:[.12,.08,.13]},Assembler:{asset:"mineHeadframe",sectors:R("Assembler"),radius:.45,port:[.046,.147,.018],light:[.03,.16,.04]},AutonomousTurret:{asset:"autonomousTurretHull",sectors:R("AutonomousTurret"),radius:.35,port:[.1422,.026,.016],light:[.092,.0442,.101]},ShieldGenerator:{asset:"shieldPlatformHull",sectors:R("ShieldGenerator"),radius:.377,port:[.1988,-.026,.037],light:[-.089,.0201,.165]},Extractor:{asset:"fissileExtractorSector",sectors:R("Extractor"),radius:.371,port:[.1449,-.038,-.008],light:[.011,.2807,.006]},Harvester:{asset:"crystalHarvesterSector",sectors:R("Harvester"),radius:.401,port:[.1278,-.026,.016],light:[.216,.0347,.237]}};function pt(t){return Object.hasOwn(K,t)}function yt(t){return K[t]}function Me(t,e,i,a){const n=new N;n.name=t+" assembly",n.scale.setScalar(i),e.add(n);const o=[a(K[t].asset,n,!0)],r={root:n,dispose(){for(const l of o)l.dispose();n.removeFromParent()}};if(t==="Armory"||t==="Foundry"||t==="Assembler"){const l=t==="Armory"?"artilleryModule":t==="Foundry"?"shieldFieldEmitter":"twinDockSector";for(const c of[-1,1]){const s=a(l,n,!1);s.root.position.set(0,t==="Foundry"?.1:-.05,c*.16),s.root.scale.setScalar(t==="Armory"?.39:.55),s.root.rotation.y=c*Math.PI/2,o.push(s)}}else if(t==="AutonomousTurret"){const l=new N,c=new Y;l.name="Turret swivel",l.position.y=.06,n.add(l),o.push(a("autonomousTurretHead",l,!1)),c.name="Forward muzzle",c.position.set(0,.06669,.28236),l.add(c),r.turretPivot=l,r.muzzle=c}else if(t==="ShieldGenerator"){const l=new N,c=new Y;l.name="Field ring bearing",l.position.y=.0832,n.add(l),o.push(a("shieldFieldEmitter",l,!1)),c.name="Shield field origin",c.position.set(0,.1352,0),l.add(c),r.fieldPivot=l,r.emitter=c}return r}const gt=3,vt=t=>t*2*Math.PI/gt;function Pe(t,e,i){const a=vt(e);t.position.set(i*Math.cos(a),0,i*Math.sin(a)),t.rotation.y=-a}const Gt={Mine:{asset:"mineHeadframe",radius:.292},Refinery:{asset:"refineryDeck",radius:.29538},Shipyard:{asset:"twinDockSector",radius:.318}},_t={...Gt,Gate:{asset:"gate",radius:A.gate.radius},Artillery:{asset:"artilleryModule",radius:.608}},Ae=t=>pt(t)?yt(t):_t[t];function Ce(t,e){return e?new p(Math.cos(e.angle)*e.radius,e.height,Math.sin(e.angle)*e.radius):new p(t,0,0)}const jt=t=>new ft().setFromEuler(new ht(-.48,Math.PI/2-t,0,"YXZ")),qt=new ft().setFromEuler(new ht(-.24,.42,0,"YXZ"));function Re(t,e){return{orientation:t.clone().multiply(jt(e)).multiply(qt),fill:.52,minimumPixels:150}}const Nt={Armory:.76,Foundry:.74,Assembler:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function ke(t,e){return e?.62:Nt[t]}const Wt={Armory:.43,Foundry:.43,Assembler:.45,Mine:.297,Refinery:.373,Shipyard:.319,Extractor:.775,Artillery:.608,Gate:A.gate.radius,Harvester:.401,ShieldGenerator:.377};function Ee(t,e=!1){const i=t.radius*.17*(e?Ct:1),[a,n,o]=t.port,r=Math.hypot(Math.max(Math.abs(a-.106*i),Math.abs(a+1.055*i)),Math.max(Math.abs(n-.311*i),Math.abs(n+.323*i)),Math.abs(o)+.493*i);return{...t,reach:Math.max(t.reach,r)}}function Fe(t,e){return e?e.reach/e.radius:pt(t)?yt(t).radius:Wt[t]}function ze(t,e){const i=.2*e/t.reach,a=new p(i,i*.22,i),n=new p(...t.port).multiply(a).negate();return n.x-=.11*e,n.y-=.01*e,{scale:a,position:n}}function Be(t,e,i=gt){const a=[];for(let o=0;o<i;o++){const r=vt(o);for(let l=0;l<12;l++)for(const c of[l,l+1]){const s=r+(c/12-.5)*Math.PI/4;a.push(new p(t*Math.cos(s),0,t*Math.sin(s)))}}const n=new Et(new Ft().setFromPoints(a),new zt({color:e,transparent:!0,opacity:.08}));return n.visible=!1,n}const et=new WeakMap,$=new p,C=new Bt,v=new p,E=new p,T=new p,at=new p,st=new p,ot=new p,D=new p,xt=new p,W=Math.hypot(1.7,.67);function Ut(t){const e=[];for(const{geometry:i,matrix:a}of t){const n=i.getAttribute("position");if(!n)continue;const o=new Float32Array(3*n.count);for(let s=0;s<n.count;s++)$.fromBufferAttribute(n,s).applyMatrix4(a).toArray(o,s*3);const r=i.index?.array,l=i.drawRange.start,c=Math.min(r?.length??n.count,l+i.drawRange.count);for(let s=l;s+2<c;s+=96){const u=Math.min(s+96,c),d=new mt;for(let f=s;f<u;f++)d.expandByPoint($.fromArray(o,(r?r[f]:f)*3));e.push({xyz:o,indices:r,start:s,end:u,box:d})}}return e}function St(t,e,i,a){const n=(Math.abs(e.x)<.85?new p(1,0,0):new p(0,0,1)).projectOnPlane(e).normalize();return{at:t.toArray(),face:a,across:n.clone().cross(e).multiplyScalar(i),along:n.multiplyScalar(i),normal:e.clone().multiplyScalar(i)}}function wt(t,e){const{xyz:i,indices:a}=t;C.a.fromArray(i,(a?a[e]:e)*3),C.b.fromArray(i,(a?a[e+1]:e+1)*3),C.c.fromArray(i,(a?a[e+2]:e+2)*3)}function Zt(t,e,i,a){const n=St(v.fromArray(e),new p(...a).normalize(),i,-1),o=1e-6;for(const r of[-1.7,0,1.7])for(const l of[-.67,0,.67]){v.fromArray(e).addScaledVector(n.along,r).addScaledVector(n.across,l);let c=!1;for(const s of t)if(!(s.box.clampPoint(v,xt).distanceToSquared(v)>o*o)){for(let u=s.start;u+2<s.end;u+=3)if(wt(s,u),!(C.getNormal(T).dot(n.normal)<.99*i)&&!(C.closestPointToPoint(v,E).distanceToSquared(v)>o*o)){c=!0;break}if(c)break}if(!c)return}return n}function $t(t,e,i){v.fromArray(e);let a=1/0,n;for(const o of t)if(!(o.box.clampPoint(v,xt).distanceToSquared(v)>a))for(let r=o.start;r+2<o.end;r+=3){wt(o,r);const{a:l,b:c,c:s}=C;if(C.closestPointToPoint(v,E),E.distanceToSquared(v)>=a)continue;T.crossVectors(at.subVectors(c,l),st.subVectors(s,l));const u=T.length();if(!(u>1e-14))continue;const d=c.distanceTo(s),f=st.length(),h=at.length(),m=d+f+h,y=u/m,b=Math.min(i,y/(W*1.03));C.getBarycoord(E,D);const S=u*Math.min(D.x/d,D.y/f,D.z/h),M=b*W;S<M&&(ot.copy(l).multiplyScalar(d).addScaledVector(c,f).addScaledVector(s,h).multiplyScalar(1/m),E.lerp(ot,(M-S)/(y-S)));const z=E.distanceToSquared(v)+(W*(i-b))**2;z>=a||(a=z,T.divideScalar(u),n=St(E,T,b,r/3))}return n}function Kt(t,e){const i=t.geometry.getAttribute("position"),a=t.geometry.index,n=new Float32Array(9);for(let o=0;o<3;o++){const r=3*e+o;$.fromBufferAttribute(i,a?a.getX(r):r).applyMatrix4(t.matrix).toArray(n,3*o)}return[{xyz:n,indices:void 0,start:0,end:3,box:new mt().setFromArray(n)}]}function Xt(t,e,i,a,n){let o=et.get(t);o||(o={seats:new WeakMap},et.set(t,o));let r=o.seats.get(e);if(r?.radius!==i||r.facing!==a){const l=n!==void 0?Kt(t[0],n):o.blocks??=Ut(t),c=a?Zt(l,e,i,a):$t(l,e,i);c&&n!==void 0&&(c.face=n),r={radius:i,facing:a,seat:c},o.seats.set(e,r)}return r.seat}function Le(t){let e=2166136261;for(let i=0;i<t.length;i++)e=Math.imul(e^t.charCodeAt(i),16777619);return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),e^=e>>>16,(e>>>0)/4294967296*Math.PI*2}function Yt(t,e){const i=t/1.7+e/(2*Math.PI),a=i-Math.floor(i);return 1-.84*(_(.12,.21,a)*(1-_(.34,.47,a)))}function Qt(t,e){return kt(e??(t==="hostile"?"enemy":t==="neutral"?"neutral":"player"))}const Jt={...Rt,...ut},te=t=>ut[t];function Oe({kind:t,resource:e},i,a,n){return t==="Cargo"?Jt[e??"Metals"]:t==="Constructor"?te(a??"Shipyard"):Qt(i,n)}function Te(t,e,i){return e.some(a=>(!a.mode||a.mode==="model")&&(a.opacity??1)>.99&&a.ref.bodyId!==i&&a.depth<t.depth&&Math.hypot(a.x-t.x,a.y-t.y)<(a.solidRadius??a.radius)*.85)}const Ie=t=>({ink:t,color:new H(t),opacity:1,phase:0});function He(t,e){t.ink!==e&&(t.ink=e,t.color.set(e))}function ee(){const t=[],e=[],i=[],a=(o,r,l,c)=>{const s=r*.38;for(const[u,d]of[[-o+s,r],[o-s,r],[o,r-s],[o,-r+s],[o-s,-r],[-o+s,-r],[-o,-r+s],[-o,r-s]])t.push(u,l,d),e.push(c)};a(1.7,.67,-.28,.15),a(1.7,.67,.1,.26),a(1.53,.56,.27,.68),a(1.3,.37,.27,.48),a(1.26,.34,.19,.16),a(1.26,.34,.19,1);for(let o=0;o<4;o++)for(let r=0;r<8;r++){const l=o*8+r,c=o*8+(r+1)%8;i.push(l,c,c+8,l,c+8,l+8)}for(let o=1;o<7;o++)i.push(40,40+o,41+o);const n=new Dt;return n.setAttribute("position",new Q(t,3)),n.setAttribute("finish",new Q(e,1)),n.setIndex(i),n.instanceCount=0,n}const V=19;class ae{constructor(e){this.owner=e,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new Lt({transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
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
      }`});geometry=ee();mesh=new bt(this.geometry,this.material);buffer;position=new p;linear=new Ot;along=new p;normal=new p;across=new p;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(e){if(this.buffer&&e<=this.buffer.count)return;const i=Math.max(32,e,(this.buffer?.count??0)*2),a=new Float32Array(i*V);this.buffer&&(a.set(this.buffer.array),this.geometry.dispose()),this.buffer=new Tt(a,V).setUsage(It);const n=[["site",3,0],["lensColor",4,3],["strength",1,7],["blink",1,8],["along",3,9],["surfaceNormal",3,12],["across",3,15],["power",1,18]];for(const[o,r,l]of n)this.geometry.setAttribute(o,new Ht(this.buffer,r,l))}begin(e,i=performance.now()/1e3){this.count=0,e?this.mesh.position.copy(e):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:i}add(e,i,a,n,o,r=0,l,c=1){if(o<=0)return;this.reserve(this.count+e.points.length);const s=this.buffer.array;this.linear.setFromMatrix4(a);let u;for(const[d,f]of e.points.entries()){const h=Xt(i,f,e.radius,e.facing);if(!h)continue;if(this.position.fromArray(h.at).applyMatrix4(a),this.along.copy(h.along).applyMatrix3(this.linear),this.normal.copy(h.normal).applyMatrix3(this.linear),this.across.copy(h.across).applyMatrix3(this.linear),l){const y=l.normal,b=1.7*Math.abs(y.dot(this.along))+.67*Math.abs(y.dot(this.across))+.28*Math.abs(y.dot(this.normal));if(l.distanceToPoint(this.position)<b)continue}u??=h.at;const m=this.count++*V;this.position.sub(this.mesh.position).toArray(s,m),n.toArray(s,m+3),s[m+6]=e.whiteHighlight??1,s[m+7]=o,s[m+8]=e.steady||this.seconds===void 0?1:Yt(this.seconds,r+d*.48),this.along.toArray(s,m+9),this.normal.toArray(s,m+12),this.across.toArray(s,m+15),s[m+18]=c}return u}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*V),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function se(t){const e=t.userData.practicalLamps;if(e?.points?.length)return{...e,steady:!0,color:new H(e.color)}}function De(t,e){const i=new ae(e);t.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),n=new J;return i.begin(),t.traverseVisible(o=>{const r=se(o);if(r&&o.parent){n.multiplyMatrices(a,o.parent.matrixWorld);const l=o.parent.matrixWorld.clone().invert(),c=[];o.traverseVisible(s=>{s instanceof bt&&c.push({geometry:s.geometry,matrix:new J().multiplyMatrices(l,s.matrixWorld)})}),i.add(r,c,n,r.color,1,0,void 0,r.intensity)}}),i.end(),i}const q=8,P=64,U=2*Math.PI;class oe{constructor(e){this.star=e}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:P},()=>[]);scores=new Float64Array(q);begin(e,i){if(this.changed=!1,this.enabled=e,this.sunRadius=i,!!this.count){this.count=0;for(const a of this.buckets)a.length=0}}add(e,i,a,n,o,r){if(!this.enabled||!(n>.001))return;e-=this.star.x,i-=this.star.y,a-=this.star.z;const l=e*e+i*i+a*a;if(l<=(this.sunRadius+n)**2)return;const c=this.count++;let s=this.bodies[c];!this.changed&&(!s||s.x!==e||s.y!==i||s.z!==a||s.r!==n||s.owner!==o)&&(this.revision++,this.changed=!0),s?(s.x=e,s.y=i,s.z=a,s.r=n,s.range2=l,s.owner=o,s.kind=r):this.bodies[c]=s={x:e,y:i,z:a,r:n,range2:l,owner:o,kind:r};const u=(Math.atan2(a,e)/U+.5)*P,d=Math.sqrt(e*e+a*a),f=this.sunRadius+n,h=d<=f?P/2:Math.asin(f/d)*P/U,m=Math.floor(u-h),y=Math.min(m+P-1,Math.floor(u+h));for(let b=m;b<=y;b++)this.buckets[b+P&P-1].push(c)}visibility(e,i,a,n){if(!this.count)return 1;e-=this.star.x,i-=this.star.y,a-=this.star.z;const o=e*e+i*i+a*a;if(o<=this.sunRadius*this.sunRadius)return 1;const r=Math.floor((Math.atan2(a,e)/U+.5)*P)&P-1;let l=1;for(const c of this.buckets[r]){const s=this.bodies[c];if(s.owner===n)continue;const u=(e*s.x+i*s.y+a*s.z)/o;if(u<=0||u>=1)continue;const d=Math.max(0,s.range2-u*u*o),f=s.r+this.sunRadius*(1-u);if(d>f*f)continue;const h=(1-u)*(1-u)*o+d;if(h<=s.r*s.r)continue;const m=Math.asin(this.sunRadius/Math.sqrt(o)),y=Math.asin(Math.min(.9999,s.r/Math.sqrt(h))),b=Math.asin(Math.min(1,Math.sqrt(d/h)));if(l=Math.min(l,dt(m,y,b)),l<=0)break}return l}select(e,i,a,n,o,r){e-=this.star.x,i-=this.star.y,a-=this.star.z;const l=e*e+i*i+a*a,c=Math.sqrt(l);let s=0;if(!this.count||c<=0)return s;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===o)continue;const f=(e*d.x+i*d.y+a*d.z)/l;if(f<=0||(f-1)*c>n)continue;const h=Math.min(1,f),m=d.r+this.sunRadius*(1-h)+h*n;if(d.range2-f*f*l>m*m)continue;const y=d.r/Math.max(.001,d.r*.08,(1-f)*c-n);if(s===r.length&&y<=this.scores[s-1])continue;let b=Math.min(s,r.length-1);for(;b>0&&y>this.scores[b-1];)r[b].copy(r[b-1]),this.scores[b]=this.scores[b-1],b--;this.scores[b]=y,r[b].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),s=Math.min(r.length,s+1)}return s}}function Ve(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:q},()=>new O)}}}const ie=`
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
}`,Ge=`
uniform vec4 uPlanets[${j}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${q}];
#endif
${ie}
float sunlight(vec3 point, vec3 sun) {
  if(uShadowCount==0) return 1.;
  #ifdef RECEIVER_CULLING
    if(uCasterMask==0 && uNearbyCount==0) return 1.;
  #endif
  float visible=1.;
  for(int i=0;i<${j};i++) {
    if(i>=uShadowCount) break;
    #ifdef RECEIVER_CULLING
      if((uCasterMask >> i)==0) break;
      if((uCasterMask & (1 << i))==0) continue;
    #endif
    if(i!=uReceiver) visible=min(visible,sourceVisibility(point,sun,uStarRadius,uPlanets[i]));
  }
  #ifdef RECEIVER_CULLING
    for(int i=0;i<${q};i++){
      if(i>=uNearbyCount || visible<=0.) break;
      visible=min(visible,sourceVisibility(point,sun,uStarRadius,uNearby[i]));
    }
  #endif
  return visible;
}`,_e=`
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
}`,ne=new H(1,.4,.13);function je(t,e){return{uStar:{value:t},uBeamStart:{value:new O},uBeamEnd:{value:new p},uBeamTint:{value:new H},uBlast:{value:new O},uBlastTint:{value:ne.clone()},uBounceBody:{value:new O},uBounceColor:{value:new H},occupiedBodies:{value:new Set},secondary:{value:new oe(t)},uStarlight:{value:e},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:j},()=>new O)}}}function qe(t,e,i,a,n){const o=t.uStar.value,r=e-o.x,l=i-o.y,c=a-o.z,s=Math.max(1e-12,r*r+l*l+c*c),u=Math.max(n,t.uStarRadius.value);let d=0;for(let f=0;f<t.uShadowCount.value;f++){const h=t.uPlanets.value[f];if(h.w<=0)continue;const m=h.x-o.x,y=h.y-o.y,b=h.z-o.z,S=Math.max(0,Math.min(1,(m*r+y*l+b*c)/s)),M=m-S*r,z=y-S*l,X=b-S*c;M*M+z*z+X*X<=(u+h.w)**2&&(d|=1<<f)}return d}const G=new p,Z=new p;function Ne(t,e,i){G.copy(e.uStar.value).sub(t);const a=G.length();if(a<=e.uStarRadius.value)return 1;G.multiplyScalar(1/a);const n=e.uStarRadius.value/a;let o=1;for(let r=0;r<e.uShadowCount.value;r++){const l=e.uPlanets.value[r];if(!l.w)continue;Z.set(l.x-t.x,l.y-t.y,l.z-t.z);const c=Z.dot(G);if(c<=0||c>=a)continue;const s=Z.lengthSq(),u=Math.max(0,s-c*c);if(u>=2*(n*n*s+l.w*l.w))continue;const d=Math.sqrt(s),f=Math.min(.9999,l.w/d),h=Math.sqrt(u/s);h<n+f&&(o=Math.min(o,dt(Math.asin(n),Math.asin(f),Math.asin(Math.min(1,h)))))}return!o||!e.uShadowCount.value?o:Math.min(o,e.secondary.value.visibility(t.x,t.y,t.z,i))}const We=`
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
  for(int p=0;p<${j};p++) {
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
`,re={Star:"Stars",Planet:"Planets",Moon:"Moons",Armory:"Armories",Foundry:"Foundries",Assembler:"Assemblers",Shipyard:"Shipyards",Mine:"Mines",Refinery:"Refineries",Harvester:"Harvesters",Gate:"Gates",ShieldGenerator:"Shield generators",Extractor:"Extractors",Artillery:"Artillery",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo shuttle",Freighter:"FTL freighters",Constructor:"Construction ships"},it={model:"3D model",icon:"Icon",light:"Point of light",hidden:"Hidden"};function le(t,e){return e==="light"&&(t==="Planet"||t==="Moon")?"icon":e}const nt={systems:"Distance between systems",orbits:"Distance between planets",moonOrbits:"Moon orbital distance",naturalRings:"Natural ring width",starSpin:"Stellar rotation",planetSpin:"Planetary rotation",planetOrbit:"Planetary orbits",moonSpin:"Lunar rotation",moonOrbit:"Lunar orbits",drive:"FTL trail size",effects:"Combat effect size"},Ue="hostile-takeover.visual-scale.v1",x=(t=1,e=t)=>({near:t,far:e}),g=(t,e,i,a=1)=>({near:1,far:a,minimum:t,threshold:e,fallback:i});function ce(){return{overrides:{},objects:{Star:g(7,7,"light"),Planet:g(2,2.5,"icon"),Moon:g(2,1.8,"icon"),Shipyard:g(15,20,"icon"),Mine:g(12,16,"icon"),Refinery:g(12,16,"icon"),Harvester:g(12,16,"icon"),Armory:g(12,16,"icon"),Foundry:g(12,16,"icon"),Assembler:g(12,16,"icon"),Gate:g(12,16,"icon"),ShieldGenerator:g(12,16,"icon"),Extractor:g(12,16,"icon"),Artillery:g(12,16,"icon"),Fighter:g(2,4,"light",.55),Capital:g(9,12,"icon",.8),Cargo:g(2,4,"light",.6),Freighter:g(9,11,"icon",.7),Constructor:g(8,9,"icon",.75)},curves:{systems:x(),orbits:x(1,.85),moonOrbits:x(),naturalRings:x(),starSpin:x(),planetSpin:x(),planetOrbit:x(),moonSpin:x(),moonOrbit:x(),drive:x(1,.55),effects:x(1,.6)}}}const I=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],Ze={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},rt=t=>I.includes(t)?[0,8]:t==="drive"||t==="effects"?[0,4]:t==="naturalRings"?[.75,2]:[.35,3],lt=[.15,4],ct=[0,40],$e=t=>_(270,1800,t),Mt=(t,e)=>t.near+(t.far-t.near)*e,w=t=>t&&typeof t=="object"?t:{},L=(t,e,[i,a])=>typeof t=="number"&&Number.isFinite(t)?Math.min(a,Math.max(i,t)):e;function Ke(t){const e=ce(),i=w(t);for(const a of Object.keys(re)){const n=w(w(i.objects)[a]),o=e.objects[a];for(const r of["near","far"])o[r]=L(n[r],o[r],lt);for(const r of["minimum","threshold"])o[r]=L(n[r],o[r],ct);typeof n.fallback=="string"&&Object.hasOwn(it,n.fallback)&&(o.fallback=le(a,n.fallback))}for(const a of Object.keys(nt)){const n=w(w(i.curves)[a]);for(const o of["near","far"])e.curves[a][o]=L(n[o],e.curves[a][o],rt(a))}for(const[a,n]of Object.entries(w(i.overrides))){if(!a.startsWith("view/")||a.length>550)continue;const o=w(n),r=w(o.object),l={};for(const c of["near","far","minimum","threshold"]){const s=r[c];typeof s=="number"&&Number.isFinite(s)&&((l.object??={})[c]=L(s,1,c==="near"||c==="far"?lt:ct))}typeof r.fallback=="string"&&Object.hasOwn(it,r.fallback)&&((l.object??={}).fallback=r.fallback);for(const c of Object.keys(nt)){const s=w(w(o.curves)[c]);for(const u of["near","far"]){const d=s[u];typeof d=="number"&&Number.isFinite(d)&&(((l.curves??={})[c]??={})[u]=L(d,1,rt(c)))}}(l.object||l.curves)&&(e.overrides[a]=l)}return e}function Xe(t){return t.kind==="Cargo"&&t.mode==="ftl"?"Freighter":t.kind}function Pt(t,e){const i=Math.min(1,t.near);return i+(Math.min(1,t.far)-i)*e}function ue(t,e){return t.fallback==="model"?t.minimum:e?7.5:4.5}function Ye(t,e,i,a,n){const o=e*Pt(t,i),r=2*o/a,l=r<t.threshold?t.fallback:"model",c=l==="hidden"?0:Math.max(r,ue(t,n)),s=l==="icon"||l==="light"?{kind:l,radius:c/2,opacity:1}:void 0;return{mode:l,radius:o,naturalPixels:r,pixels:c,signal:s}}const Qe=t=>t.mode==="model"?(1-(t.signal?.opacity??0))*(t.visibility??1):0;function de(t,e){return e===1||t.mode==="hidden"?t:e===0?{mode:"hidden",radius:t.radius,pixels:0,signal:void 0}:{...t,visibility:e,pixels:t.pixels*e,signal:t.signal&&{...t.signal,radius:t.signal.radius*e}}}function Je(t,e,i,a,n,o=!1){const r=e*(o?Pt(t,i):Mt(t,i)),l=2*r/a;let c=l<t.threshold?t.fallback:"model";if(c==="hidden"||n?.visibility===0)return{mode:"hidden",radius:r,pixels:0,signal:void 0};let s=Math.max(t.minimum,l),u;if(t.threshold>0&&(t.fallback==="icon"||t.fallback==="light")){const f=t.threshold+Math.max(4,t.threshold*.65),h=_(t.threshold,f,l),m=Math.max(n?.detail??1,n?.resolveHull?h:0),y=1-h*m;if(y>0){const b=Math.max(t.minimum,Math.min(l,t.threshold))/2,S=Math.min(1,b),M=S+(b-S)*m;u={kind:n&&m<1&&M<=1.25?"light":t.fallback,opacity:y,radius:M},n&&y===1&&(c=u.kind,s=2*M)}}const d=Math.max(r,t.minimum*a/2);return de({mode:c,signal:u,naturalPixels:l,radius:c==="model"&&!o?d+(r-d)*(u?.opacity??0):r,pixels:s},n?.visibility??1)}class ta{days=0;pace=1;orbitPace=1;clocks=Object.fromEntries(I.map(e=>[e,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=this.orbitPace=1,this.individual.clear();for(const e of Object.values(this.clocks))e.days=0,e.rate=1}update(e,i,a,n={},o,r=1){e<this.days&&this.reset();const l=e-this.days;if(l>0){const s=o===void 0?1:Math.max(0,Math.min(o,.25))/l;this.pace=Math.min(1,s),this.orbitPace=Math.min(1,s*r)}const c=(s,u)=>(s==="planetOrbit"?this.orbitPace:this.pace)*Mt(u,i);for(const[s,u]of Object.entries(n))if(u.curves)for(const d of I){if(!u.curves[d])continue;let f=this.individual.get(s);f||this.individual.set(s,f={}),f[d]??={...this.clocks[d]}}for(const[s,u]of this.individual)for(const d of I){const f=u[d];if(!f)continue;const h=n[s]?.curves?.[d];f.rate=c(d,h?{...a[d],...h}:a[d]),f.days+=l*f.rate}for(const s of I){const u=this.clocks[s];u.rate=c(s,a[s]),u.days+=l*u.rate}this.days=e}get hasIndividualClocks(){return this.individual.size>0}sample(e,i,a){const n=a&&this.individual.get(a)?.[e]||this.clocks[e];return n.days+(i-this.days)*n.rate}}const ea={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"};export{Vt as $,A,it as B,le as C,lt as D,ct as E,rt as F,ge as G,Ke as H,Re as I,ie as J,We as K,Ge as L,_e as M,be as N,Ve as O,ta as P,Ze as Q,Je as R,B as S,pe as T,vt as U,Ue as V,ke as W,gt as X,yt as Y,Me as Z,ye as _,De as a,Ie as a0,te as a1,pt as a2,xe as a3,Xt as a4,Se as a5,se as a6,ae as a7,we as a8,Jt as a9,Be as aa,Ae as ab,ze as ac,Ee as ad,Te as b,ve as c,Fe as d,Le as e,He as f,Oe as g,ne as h,Ce as i,jt as j,Qt as k,je as l,Qe as m,Ne as n,Mt as o,Pe as p,de as q,qe as r,Xe as s,Ye as t,ce as u,ea as v,re as w,I as x,nt as y,$e as z};
