import{u as Pt,ad as Ct,t as _,V as ut}from"./stellarLight-DTJ4iiVP.js";import{d as A}from"./rules-D3mKwUjs.js";import{G as q,af as Y,a5 as dt,ao as ft,al as kt,a as Rt,am as Ft,V as b,B as ht,b3 as Et,C as H,S as zt,M as mt,aF as Bt,ab as Lt,ac as It,ad as Ot,aa as Tt,F as Q,a6 as J,a4 as I}from"./three-Bk-b_roT.js";import{w as pt,G as Ht,a as Dt}from"./factions-CXE7a3PD.js";import{G as W}from"./schema-jrqfm8x9.js";const ge=(t,e)=>.16+(t>>>4+e)%10/100,Vt=t=>Math.min(.12,.16*t),ye=t=>Vt(Pt(t)),B={Fighter:.037,Cargo:.056,Constructor:.071,Freighter:.089,Capital:.108},tt={file:"cargo.glb",node:"cargo",length:2,lodPixels:36},E=(t,e)=>({directory:"original",file:"orbital-platforms.glb",node:t,length:1,lodPixels:e}),C={gate:{directory:"gates",file:"gate-flight.glb",node:"gate-frame-bastion",length:1,radius:1.35,lodPixels:1/0},autonomousTurretHull:E("autonomousTurretHull",52),autonomousTurretHead:E("autonomousTurretHead",52),shieldPlatformHull:E("shieldPlatformHull",52),shieldFieldEmitter:E("shieldFieldEmitter",52),fissileExtractorSector:E("fissileExtractorSector",52),crystalHarvesterSector:E("crystalHarvesterSector",52),crystalPod:{file:null,node:"crystalPod",length:1,lodPixels:25},extractorModule:{file:null,node:"extractorModule",length:1,lodPixels:46},serviceCoupler:{file:null,node:"serviceCoupler",length:1,lodPixels:28},artilleryModule:{file:null,node:"artilleryModule",length:1,lodPixels:46},fissileCask:{file:null,node:"fissileCask",length:1,lodPixels:25},subFtlStation:{file:"sub-ftl-station.glb",node:"subFtlStation",length:1,lodPixels:55},subFtlSector:{file:"sub-ftl-sector.glb",node:"subFtlSector",length:2,lodPixels:55},builder:{file:"builder.glb",node:"builder",length:1.9,lodPixels:36},blackHoneyArm:{file:"black-honey-arm.glb",node:"blackHoneyArm",length:.41,lodPixels:25},berthSpine:{directory:"original",file:"service-bay.glb",node:"berthSpine",length:1,lodPixels:38},serviceBay:{directory:"original",file:"service-bay.glb",node:"serviceBay",length:1,lodPixels:38},fighter:{file:"fighter.glb",node:"fighter",length:1.65,lodPixels:28},cargo:tt,freighter:tt,corvette:{file:"corvette.glb",node:"corvette",length:1.9,lodPixels:42},cannon:{file:"cannon.glb",node:"cannon",length:1.65,lodPixels:40},gantry:{file:"station-modules.glb",node:"gantry",length:1,lodPixels:45},platform:{file:"station-modules.glb",node:"platform",length:1,lodPixels:45},machinery:{file:"station-modules.glb",node:"machinery",length:1,lodPixels:45},station06:{file:"industrial-kit.glb",node:"station06",length:1,lodPixels:65},station13:{file:"industrial-kit.glb",node:"station13",length:1,lodPixels:65},mineHeadframe:{file:"orbital-sectors.glb",node:"mineHeadframe",length:1,lodPixels:65},ring3Sector:{file:"industrial-kit.glb",node:"ring3Sector",length:1,lodPixels:65},ring4Sector:{file:"industrial-kit.glb",node:"ring4Sector",length:1,lodPixels:65},refineryDeck:{file:"orbital-sectors.glb",node:"refineryDeck",length:1,lodPixels:65},twinDockSector:{file:"orbital-sectors.glb",node:"twinDockSector",length:1,lodPixels:65},crate14:{file:"cargo-kit.glb",node:"crate14",length:1,lodPixels:25},crate27:{file:"cargo-kit.glb",node:"crate27",length:1,lodPixels:25}};function ve(t){const e=C[t].file;return t==="serviceCoupler"||t==="extractorModule"||t==="artilleryModule"||e==="orbital-platforms.glb"||e==="orbital-sectors.glb"||e==="industrial-kit.glb"||e==="station-modules.glb"||e==="service-bay.glb"||e==="sub-ftl-station.glb"||e==="sub-ftl-sector.glb"}const xe=["fighter","cargo","freighter","corvette","builder","blackHoneyArm","berthSpine","serviceBay","serviceCoupler","crate14","crate27","mineHeadframe","refineryDeck","twinDockSector","subFtlSector","extractorModule","artilleryModule","fissileCask","autonomousTurretHull","autonomousTurretHead","shieldPlatformHull","shieldFieldEmitter","fissileExtractorSector","crystalHarvesterSector"],Se={Fighter:B.Fighter/C.fighter.length,Cargo:B.Cargo/C.cargo.length,Constructor:B.Constructor/C.builder.length,Freighter:B.Freighter/C.freighter.length,Capital:B.Capital/C.corvette.length},we={deck:[.16,.051508,.24],roll:-14.315*Math.PI/180,toolTip:[0,.55658591,.83001899]},R={Metals:{asset:"crate14",width:.502964,deck:.252832,length:.62,ftlLength:1},Volatiles:{asset:"crate27",width:.77382,deck:.38746,length:.56,ftlLength:.9},Fissiles:{asset:"fissileCask",width:.69,deck:.345,length:.6,ftlLength:.94},Crystals:{asset:"crystalPod",width:.63,deck:.315,length:.62,ftlLength:.96}},Me={...R,WeaponsSystems:R.Metals,Deflectors:R.Volatiles,PlasmaModules:R.Metals,EnergyShields:R.Volatiles,EnergyFieldModules:R.Crystals,GateScramblers:R.Fissiles},Ae={builder:{engine:[0,0,-.482*C.builder.length],weapons:[],cargo:[]},fighter:{engine:[0,0,-.82],weapons:[[-.24,0,.7],[.24,0,.7]],cargo:[]},cargo:{engine:[0,0,-1],weapons:[],cargo:[[-.345,.03,-.38],[-.345,.03,.3],[.345,.03,-.38],[.345,.03,.3]]},freighter:{engine:[0,0,-1],weapons:[],cargo:[[-.342,-.032,0],[.342,-.032,0]]}},K={Armory:{asset:"twinDockSector",sectors:A("Armory"),radius:.43,port:[.14,.03,-.07],light:[.04,.12,.08]},Foundry:{asset:"refineryDeck",sectors:A("Foundry"),radius:.43,port:[.151,-.068,.055],light:[.12,.08,.13]},Forge:{asset:"shieldPlatformHull",sectors:A("Forge"),radius:.43,port:[.1988,-.026,.037],light:[-.089,.0201,.165]},AdvancedWorkshop:{asset:"twinDockSector",sectors:A("AdvancedWorkshop"),radius:.46,port:[.14,.03,-.07],light:[.04,.12,.08]},Assembler:{asset:"mineHeadframe",sectors:A("Assembler"),radius:.45,port:[.046,.147,.018],light:[.03,.16,.04]},AutonomousTurret:{asset:"autonomousTurretHull",sectors:A("AutonomousTurret"),radius:.35,port:[.1422,.026,.016],light:[.092,.0442,.101]},ShieldGenerator:{asset:"shieldPlatformHull",sectors:A("ShieldGenerator"),radius:.377,port:[.1988,-.026,.037],light:[-.089,.0201,.165]},Extractor:{asset:"fissileExtractorSector",sectors:A("Extractor"),radius:.371,port:[.1449,-.038,-.008],light:[.011,.2807,.006]},Harvester:{asset:"crystalHarvesterSector",sectors:A("Harvester"),radius:.401,port:[.1278,-.026,.016],light:[.216,.0347,.237]}};function bt(t){return Object.hasOwn(K,t)}function gt(t){return K[t]}function Pe(t,e,i,o){const r=new q;r.name=t+" assembly",r.scale.setScalar(i),e.add(r);const s=[o(K[t].asset,r,!0)],l={root:r,dispose(){for(const n of s)n.dispose();r.removeFromParent()}};if(t==="Armory"||t==="Foundry"||t==="Assembler"){const n=t==="Armory"?"artilleryModule":t==="Foundry"?"shieldFieldEmitter":"twinDockSector";for(const c of[-1,1]){const a=o(n,r,!1);a.root.position.set(0,t==="Foundry"?.1:-.05,c*.16),a.root.scale.setScalar(t==="Armory"?.39:.55),a.root.rotation.y=c*Math.PI/2,s.push(a)}}else if(t==="Forge"||t==="AdvancedWorkshop")for(const n of[-1,1]){const c=o("shieldFieldEmitter",r,!1);t==="Forge"?(c.root.position.set(0,n*.075,0),c.root.rotation.z=n>0?0:Math.PI,c.root.scale.setScalar(.78)):(c.root.position.set(0,.025,n*.11),c.root.rotation.x=n*Math.PI/2,c.root.scale.setScalar(.64)),s.push(c)}else if(t==="AutonomousTurret"){const n=new q,c=new Y;n.name="Turret swivel",n.position.y=.06,r.add(n),s.push(o("autonomousTurretHead",n,!1)),c.name="Forward muzzle",c.position.set(0,.06669,.28236),n.add(c),l.turretPivot=n,l.muzzle=c}else if(t==="ShieldGenerator"){const n=new q,c=new Y;n.name="Field ring bearing",n.position.y=.0832,r.add(n),s.push(o("shieldFieldEmitter",n,!1)),c.name="Shield field origin",c.position.set(0,.1352,0),n.add(c),l.fieldPivot=n,l.emitter=c}return l}const yt=3,vt=t=>t*2*Math.PI/yt;function Ce(t,e,i){const o=vt(e);t.position.set(i*Math.cos(o),0,i*Math.sin(o)),t.rotation.y=-o}const Gt={Mine:{asset:"mineHeadframe",radius:.292},Refinery:{asset:"refineryDeck",radius:.29538},Shipyard:{asset:"twinDockSector",radius:.318}},_t={...Gt,Gate:{asset:"gate",radius:C.gate.radius},Artillery:{asset:"artilleryModule",radius:.608}},ke=t=>bt(t)?gt(t):_t[t];function Re(t,e){return e?new b(Math.cos(e.angle)*e.radius,e.height,Math.sin(e.angle)*e.radius):new b(t,0,0)}const Wt=t=>new dt().setFromEuler(new ft(-.48,Math.PI/2-t,0,"YXZ")),jt=new dt().setFromEuler(new ft(-.24,.42,0,"YXZ"));function Fe(t,e){return{orientation:t.clone().multiply(Wt(e)).multiply(jt),fill:.52,minimumPixels:150}}const qt={Armory:.76,Foundry:.74,Assembler:.8,Forge:.76,AdvancedWorkshop:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function Ee(t,e){return e?.62:qt[t]}const Nt={Armory:.43,Foundry:.43,Assembler:.45,Forge:.43,AdvancedWorkshop:.46,Mine:.297,Refinery:.373,Shipyard:.319,Extractor:.775,Artillery:.608,Gate:C.gate.radius,Harvester:.401,ShieldGenerator:.377};function ze(t,e=!1){const i=t.radius*.17*(e?Ct:1),[o,r,s]=t.port,l=Math.hypot(Math.max(Math.abs(o-.106*i),Math.abs(o+1.055*i)),Math.max(Math.abs(r-.311*i),Math.abs(r+.323*i)),Math.abs(s)+.493*i);return{...t,reach:Math.max(t.reach,l)}}function Be(t,e){return e?e.reach/e.radius:bt(t)?gt(t).radius:Nt[t]}function Le(t,e){const i=.2*e/t.reach,o=new b(i,i*.22,i),r=new b(...t.port).multiply(o).negate();return r.x-=.11*e,r.y-=.01*e,{scale:o,position:r}}function Ie(t,e,i=yt){const o=[];for(let s=0;s<i;s++){const l=vt(s);for(let n=0;n<12;n++)for(const c of[n,n+1]){const a=l+(c/12-.5)*Math.PI/4;o.push(new b(t*Math.cos(a),0,t*Math.sin(a)))}}const r=new kt(new Rt().setFromPoints(o),new Ft({color:e,transparent:!0,opacity:.08}));return r.visible=!1,r}const et=new WeakMap,$=new b,k=new Et,v=new b,F=new b,O=new b,ot=new b,at=new b,st=new b,D=new b,xt=new b,N=Math.hypot(1.7,.67);function Ut(t){const e=[];for(const{geometry:i,matrix:o}of t){const r=i.getAttribute("position");if(!r)continue;const s=new Float32Array(3*r.count);for(let a=0;a<r.count;a++)$.fromBufferAttribute(r,a).applyMatrix4(o).toArray(s,a*3);const l=i.index?.array,n=i.drawRange.start,c=Math.min(l?.length??r.count,n+i.drawRange.count);for(let a=n;a+2<c;a+=96){const u=Math.min(a+96,c),d=new ht;for(let f=a;f<u;f++)d.expandByPoint($.fromArray(s,(l?l[f]:f)*3));e.push({xyz:s,indices:l,start:a,end:u,box:d})}}return e}function St(t,e,i,o){const r=(Math.abs(e.x)<.85?new b(1,0,0):new b(0,0,1)).projectOnPlane(e).normalize();return{at:t.toArray(),face:o,across:r.clone().cross(e).multiplyScalar(i),along:r.multiplyScalar(i),normal:e.clone().multiplyScalar(i)}}function wt(t,e){const{xyz:i,indices:o}=t;k.a.fromArray(i,(o?o[e]:e)*3),k.b.fromArray(i,(o?o[e+1]:e+1)*3),k.c.fromArray(i,(o?o[e+2]:e+2)*3)}function Zt(t,e,i,o){const r=St(v.fromArray(e),new b(...o).normalize(),i,-1),s=1e-6;for(const l of[-1.7,0,1.7])for(const n of[-.67,0,.67]){v.fromArray(e).addScaledVector(r.along,l).addScaledVector(r.across,n);let c=!1;for(const a of t)if(!(a.box.clampPoint(v,xt).distanceToSquared(v)>s*s)){for(let u=a.start;u+2<a.end;u+=3)if(wt(a,u),!(k.getNormal(O).dot(r.normal)<.99*i)&&!(k.closestPointToPoint(v,F).distanceToSquared(v)>s*s)){c=!0;break}if(c)break}if(!c)return}return r}function $t(t,e,i){v.fromArray(e);let o=1/0,r;for(const s of t)if(!(s.box.clampPoint(v,xt).distanceToSquared(v)>o))for(let l=s.start;l+2<s.end;l+=3){wt(s,l);const{a:n,b:c,c:a}=k;if(k.closestPointToPoint(v,F),F.distanceToSquared(v)>=o)continue;O.crossVectors(ot.subVectors(c,n),at.subVectors(a,n));const u=O.length();if(!(u>1e-14))continue;const d=c.distanceTo(a),f=at.length(),h=ot.length(),m=d+f+h,g=u/m,p=Math.min(i,g/(N*1.03));k.getBarycoord(F,D);const S=u*Math.min(D.x/d,D.y/f,D.z/h),M=p*N;S<M&&(st.copy(n).multiplyScalar(d).addScaledVector(c,f).addScaledVector(a,h).multiplyScalar(1/m),F.lerp(st,(M-S)/(g-S)));const z=F.distanceToSquared(v)+(N*(i-p))**2;z>=o||(o=z,O.divideScalar(u),r=St(F,O,p,l/3))}return r}function Kt(t,e){const i=t.geometry.getAttribute("position"),o=t.geometry.index,r=new Float32Array(9);for(let s=0;s<3;s++){const l=3*e+s;$.fromBufferAttribute(i,o?o.getX(l):l).applyMatrix4(t.matrix).toArray(r,3*s)}return[{xyz:r,indices:void 0,start:0,end:3,box:new ht().setFromArray(r)}]}function Xt(t,e,i,o,r){let s=et.get(t);s||(s={seats:new WeakMap},et.set(t,s));let l=s.seats.get(e);if(l?.radius!==i||l.facing!==o){const n=r!==void 0?Kt(t[0],r):s.blocks??=Ut(t),c=o?Zt(n,e,i,o):$t(n,e,i);c&&r!==void 0&&(c.face=r),l={radius:i,facing:o,seat:c},s.seats.set(e,l)}return l.seat}function Oe(t){let e=2166136261;for(let i=0;i<t.length;i++)e=Math.imul(e^t.charCodeAt(i),16777619);return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),e^=e>>>16,(e>>>0)/4294967296*Math.PI*2}function Yt(t,e){const i=t/1.7+e/(2*Math.PI),o=i-Math.floor(i);return 1-.84*(_(.12,.21,o)*(1-_(.34,.47,o)))}function Qt(t,e){return Dt(e??(t==="hostile"?"enemy":t==="neutral"?"neutral":"player"))}const Jt={...Ht,...pt},te=t=>pt[t];function Te({kind:t,resource:e},i,o,r){return t==="Cargo"?Jt[e??"Metals"]:t==="Constructor"?te(o??"Shipyard"):Qt(i,r)}function He(t,e,i){return e.some(o=>(!o.mode||o.mode==="model")&&(o.opacity??1)>.99&&o.ref.bodyId!==i&&o.depth<t.depth&&Math.hypot(o.x-t.x,o.y-t.y)<(o.solidRadius??o.radius)*.85)}const De=t=>({ink:t,color:new H(t),opacity:1,phase:0});function Ve(t,e){t.ink!==e&&(t.ink=e,t.color.set(e))}function ee(){const t=[],e=[],i=[],o=(s,l,n,c)=>{const a=l*.38;for(const[u,d]of[[-s+a,l],[s-a,l],[s,l-a],[s,-l+a],[s-a,-l],[-s+a,-l],[-s,-l+a],[-s,l-a]])t.push(u,n,d),e.push(c)};o(1.7,.67,-.28,.15),o(1.7,.67,.1,.26),o(1.53,.56,.27,.68),o(1.3,.37,.27,.48),o(1.26,.34,.19,.16),o(1.26,.34,.19,1);for(let s=0;s<4;s++)for(let l=0;l<8;l++){const n=s*8+l,c=s*8+(l+1)%8;i.push(n,c,c+8,n,c+8,n+8)}for(let s=1;s<7;s++)i.push(40,40+s,41+s);const r=new Tt;return r.setAttribute("position",new Q(t,3)),r.setAttribute("finish",new Q(e,1)),r.setIndex(i),r.instanceCount=0,r}const V=19;class oe{constructor(e){this.owner=e,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new zt({transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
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
      }`});geometry=ee();mesh=new mt(this.geometry,this.material);buffer;position=new b;linear=new Bt;along=new b;normal=new b;across=new b;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(e){if(this.buffer&&e<=this.buffer.count)return;const i=Math.max(32,e,(this.buffer?.count??0)*2),o=new Float32Array(i*V);this.buffer&&(o.set(this.buffer.array),this.geometry.dispose()),this.buffer=new Lt(o,V).setUsage(It);const r=[["site",3,0],["lensColor",4,3],["strength",1,7],["blink",1,8],["along",3,9],["surfaceNormal",3,12],["across",3,15],["power",1,18]];for(const[s,l,n]of r)this.geometry.setAttribute(s,new Ot(this.buffer,l,n))}begin(e,i=performance.now()/1e3){this.count=0,e?this.mesh.position.copy(e):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:i}add(e,i,o,r,s,l=0,n,c=1){if(s<=0)return;this.reserve(this.count+e.points.length);const a=this.buffer.array;this.linear.setFromMatrix4(o);let u;for(const[d,f]of e.points.entries()){const h=Xt(i,f,e.radius,e.facing);if(!h)continue;if(this.position.fromArray(h.at).applyMatrix4(o),this.along.copy(h.along).applyMatrix3(this.linear),this.normal.copy(h.normal).applyMatrix3(this.linear),this.across.copy(h.across).applyMatrix3(this.linear),n){const g=n.normal,p=1.7*Math.abs(g.dot(this.along))+.67*Math.abs(g.dot(this.across))+.28*Math.abs(g.dot(this.normal));if(n.distanceToPoint(this.position)<p)continue}u??=h.at;const m=this.count++*V;this.position.sub(this.mesh.position).toArray(a,m),r.toArray(a,m+3),a[m+6]=e.whiteHighlight??1,a[m+7]=s,a[m+8]=e.steady||this.seconds===void 0?1:Yt(this.seconds,l+d*.48),this.along.toArray(a,m+9),this.normal.toArray(a,m+12),this.across.toArray(a,m+15),a[m+18]=c}return u}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*V),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function ae(t){const e=t.userData.practicalLamps;if(e?.points?.length)return{...e,steady:!0,color:new H(e.color)}}function Ge(t,e){const i=new oe(e);t.updateWorldMatrix(!0,!0);const o=e.matrixWorld.clone().invert(),r=new J;return i.begin(),t.traverseVisible(s=>{const l=ae(s);if(l&&s.parent){r.multiplyMatrices(o,s.parent.matrixWorld);const n=s.parent.matrixWorld.clone().invert(),c=[];s.traverseVisible(a=>{a instanceof mt&&c.push({geometry:a.geometry,matrix:new J().multiplyMatrices(n,a.matrixWorld)})}),i.add(l,c,r,l.color,1,0,void 0,l.intensity)}}),i.end(),i}const j=8,P=64,U=2*Math.PI;class se{constructor(e){this.star=e}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:P},()=>[]);scores=new Float64Array(j);begin(e,i){if(this.changed=!1,this.enabled=e,this.sunRadius=i,!!this.count){this.count=0;for(const o of this.buckets)o.length=0}}add(e,i,o,r,s,l){if(!this.enabled||!(r>.001))return;e-=this.star.x,i-=this.star.y,o-=this.star.z;const n=e*e+i*i+o*o;if(n<=(this.sunRadius+r)**2)return;const c=this.count++;let a=this.bodies[c];!this.changed&&(!a||a.x!==e||a.y!==i||a.z!==o||a.r!==r||a.owner!==s)&&(this.revision++,this.changed=!0),a?(a.x=e,a.y=i,a.z=o,a.r=r,a.range2=n,a.owner=s,a.kind=l):this.bodies[c]=a={x:e,y:i,z:o,r,range2:n,owner:s,kind:l};const u=(Math.atan2(o,e)/U+.5)*P,d=Math.sqrt(e*e+o*o),f=this.sunRadius+r,h=d<=f?P/2:Math.asin(f/d)*P/U,m=Math.floor(u-h),g=Math.min(m+P-1,Math.floor(u+h));for(let p=m;p<=g;p++)this.buckets[p+P&P-1].push(c)}visibility(e,i,o,r){if(!this.count)return 1;e-=this.star.x,i-=this.star.y,o-=this.star.z;const s=e*e+i*i+o*o;if(s<=this.sunRadius*this.sunRadius)return 1;const l=Math.floor((Math.atan2(o,e)/U+.5)*P)&P-1;let n=1;for(const c of this.buckets[l]){const a=this.bodies[c];if(a.owner===r)continue;const u=(e*a.x+i*a.y+o*a.z)/s;if(u<=0||u>=1)continue;const d=Math.max(0,a.range2-u*u*s),f=a.r+this.sunRadius*(1-u);if(d>f*f)continue;const h=(1-u)*(1-u)*s+d;if(h<=a.r*a.r)continue;const m=Math.asin(this.sunRadius/Math.sqrt(s)),g=Math.asin(Math.min(.9999,a.r/Math.sqrt(h))),p=Math.asin(Math.min(1,Math.sqrt(d/h)));if(n=Math.min(n,ut(m,g,p)),n<=0)break}return n}select(e,i,o,r,s,l){e-=this.star.x,i-=this.star.y,o-=this.star.z;const n=e*e+i*i+o*o,c=Math.sqrt(n);let a=0;if(!this.count||c<=0)return a;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===s)continue;const f=(e*d.x+i*d.y+o*d.z)/n;if(f<=0||(f-1)*c>r)continue;const h=Math.min(1,f),m=d.r+this.sunRadius*(1-h)+h*r;if(d.range2-f*f*n>m*m)continue;const g=d.r/Math.max(.001,d.r*.08,(1-f)*c-r);if(a===l.length&&g<=this.scores[a-1])continue;let p=Math.min(a,l.length-1);for(;p>0&&g>this.scores[p-1];)l[p].copy(l[p-1]),this.scores[p]=this.scores[p-1],p--;this.scores[p]=g,l[p].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),a=Math.min(l.length,a+1)}return a}}function _e(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:j},()=>new I)}}}const ie=`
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
}`,We=`
uniform vec4 uPlanets[${W}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${j}];
#endif
${ie}
float sunlight(vec3 point, vec3 sun) {
  if(uShadowCount==0) return 1.;
  #ifdef RECEIVER_CULLING
    if(uCasterMask==0 && uNearbyCount==0) return 1.;
  #endif
  float visible=1.;
  for(int i=0;i<${W};i++) {
    if(i>=uShadowCount) break;
    #ifdef RECEIVER_CULLING
      if((uCasterMask >> i)==0) break;
      if((uCasterMask & (1 << i))==0) continue;
    #endif
    if(i!=uReceiver) visible=min(visible,sourceVisibility(point,sun,uStarRadius,uPlanets[i]));
  }
  #ifdef RECEIVER_CULLING
    for(int i=0;i<${j};i++){
      if(i>=uNearbyCount || visible<=0.) break;
      visible=min(visible,sourceVisibility(point,sun,uStarRadius,uNearby[i]));
    }
  #endif
  return visible;
}`,je=`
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
}`,re=new H(1,.4,.13);function qe(t,e){return{uStar:{value:t},uBeamStart:{value:new I},uBeamEnd:{value:new b},uBeamTint:{value:new H},uBlast:{value:new I},uBlastTint:{value:re.clone()},uBounceBody:{value:new I},uBounceColor:{value:new H},occupiedBodies:{value:new Set},secondary:{value:new se(t)},uStarlight:{value:e},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:W},()=>new I)}}}function Ne(t,e,i,o,r){const s=t.uStar.value,l=e-s.x,n=i-s.y,c=o-s.z,a=Math.max(1e-12,l*l+n*n+c*c),u=Math.max(r,t.uStarRadius.value);let d=0;for(let f=0;f<t.uShadowCount.value;f++){const h=t.uPlanets.value[f];if(h.w<=0)continue;const m=h.x-s.x,g=h.y-s.y,p=h.z-s.z,S=Math.max(0,Math.min(1,(m*l+g*n+p*c)/a)),M=m-S*l,z=g-S*n,X=p-S*c;M*M+z*z+X*X<=(u+h.w)**2&&(d|=1<<f)}return d}const G=new b,Z=new b;function Ue(t,e,i){G.copy(e.uStar.value).sub(t);const o=G.length();if(o<=e.uStarRadius.value)return 1;G.multiplyScalar(1/o);const r=e.uStarRadius.value/o;let s=1;for(let l=0;l<e.uShadowCount.value;l++){const n=e.uPlanets.value[l];if(!n.w)continue;Z.set(n.x-t.x,n.y-t.y,n.z-t.z);const c=Z.dot(G);if(c<=0||c>=o)continue;const a=Z.lengthSq(),u=Math.max(0,a-c*c);if(u>=2*(r*r*a+n.w*n.w))continue;const d=Math.sqrt(a),f=Math.min(.9999,n.w/d),h=Math.sqrt(u/a);h<r+f&&(s=Math.min(s,ut(Math.asin(r),Math.asin(f),Math.asin(Math.min(1,h)))))}return!s||!e.uShadowCount.value?s:Math.min(s,e.secondary.value.visibility(t.x,t.y,t.z,i))}const Ze=`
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
  for(int p=0;p<${W};p++) {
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
`,ne={Star:"Stars",Planet:"Planets",Moon:"Moons",Armory:"Armories",Foundry:"Fabricators",Assembler:"Assemblers",Forge:"Forges",AdvancedWorkshop:"Advanced Workshop",Shipyard:"Shipyards",Mine:"Mines",Refinery:"Refineries",Harvester:"Harvesters",Gate:"Gates",ShieldGenerator:"Shield generators",Extractor:"Extractors",Artillery:"Artillery",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo shuttle",Freighter:"FTL freighters",Constructor:"Construction ships"},it={model:"3D model",icon:"Icon",light:"Point of light",hidden:"Hidden"};function le(t,e){return e==="light"&&(t==="Planet"||t==="Moon")?"icon":e}const rt={systems:"Distance between systems",orbits:"Distance between planets",moonOrbits:"Moon orbital distance",naturalRings:"Natural ring width",starSpin:"Stellar rotation",planetSpin:"Planetary rotation",planetOrbit:"Planetary orbits",moonSpin:"Lunar rotation",moonOrbit:"Lunar orbits",drive:"FTL trail size",effects:"Combat effect size"},$e="hostile-takeover.visual-scale.v1",x=(t=1,e=t)=>({near:t,far:e}),y=(t,e,i,o=1)=>({near:1,far:o,minimum:t,threshold:e,fallback:i});function ce(){return{overrides:{},objects:{Star:y(7,7,"light"),Planet:y(2,2.5,"icon"),Moon:y(2,1.8,"icon"),Shipyard:y(15,20,"icon"),Mine:y(12,16,"icon"),Refinery:y(12,16,"icon"),Harvester:y(12,16,"icon"),Armory:y(12,16,"icon"),Foundry:y(12,16,"icon"),Assembler:y(12,16,"icon"),Forge:y(12,16,"icon"),AdvancedWorkshop:y(12,16,"icon"),Gate:y(12,16,"icon"),ShieldGenerator:y(12,16,"icon"),Extractor:y(12,16,"icon"),Artillery:y(12,16,"icon"),Fighter:y(2,4,"light",.55),Capital:y(9,12,"icon",.8),Cargo:y(2,4,"light",.6),Freighter:y(9,11,"icon",.7),Constructor:y(8,9,"icon",.75)},curves:{systems:x(),orbits:x(1,.85),moonOrbits:x(),naturalRings:x(),starSpin:x(),planetSpin:x(),planetOrbit:x(),moonSpin:x(),moonOrbit:x(),drive:x(1,.55),effects:x(1,.6)}}}const T=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],Ke={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},nt=t=>T.includes(t)?[0,8]:t==="drive"||t==="effects"?[0,4]:t==="naturalRings"?[.75,2]:[.35,3],lt=[.15,4],ct=[0,40],Xe=t=>_(270,1800,t),Mt=(t,e)=>t.near+(t.far-t.near)*e,w=t=>t&&typeof t=="object"?t:{},L=(t,e,[i,o])=>typeof t=="number"&&Number.isFinite(t)?Math.min(o,Math.max(i,t)):e;function Ye(t){const e=ce(),i=w(t);for(const o of Object.keys(ne)){const r=w(w(i.objects)[o]),s=e.objects[o];for(const l of["near","far"])s[l]=L(r[l],s[l],lt);for(const l of["minimum","threshold"])s[l]=L(r[l],s[l],ct);typeof r.fallback=="string"&&Object.hasOwn(it,r.fallback)&&(s.fallback=le(o,r.fallback))}for(const o of Object.keys(rt)){const r=w(w(i.curves)[o]);for(const s of["near","far"])e.curves[o][s]=L(r[s],e.curves[o][s],nt(o))}for(const[o,r]of Object.entries(w(i.overrides))){if(!o.startsWith("view/")||o.length>550)continue;const s=w(r),l=w(s.object),n={};for(const c of["near","far","minimum","threshold"]){const a=l[c];typeof a=="number"&&Number.isFinite(a)&&((n.object??={})[c]=L(a,1,c==="near"||c==="far"?lt:ct))}typeof l.fallback=="string"&&Object.hasOwn(it,l.fallback)&&((n.object??={}).fallback=l.fallback);for(const c of Object.keys(rt)){const a=w(w(s.curves)[c]);for(const u of["near","far"]){const d=a[u];typeof d=="number"&&Number.isFinite(d)&&(((n.curves??={})[c]??={})[u]=L(d,1,nt(c)))}}(n.object||n.curves)&&(e.overrides[o]=n)}return e}function Qe(t){return t.kind==="Cargo"&&t.mode==="ftl"?"Freighter":t.kind}function At(t,e){const i=Math.min(1,t.near);return i+(Math.min(1,t.far)-i)*e}function ue(t,e){return t.fallback==="model"?t.minimum:e?7.5:4.5}function Je(t,e,i,o,r){const s=e*At(t,i),l=2*s/o,n=l<t.threshold?t.fallback:"model",c=n==="hidden"?0:Math.max(l,ue(t,r)),a=n==="icon"||n==="light"?{kind:n,radius:c/2,opacity:1}:void 0;return{mode:n,radius:s,naturalPixels:l,pixels:c,signal:a}}const to=t=>t.mode==="model"?(1-(t.signal?.opacity??0))*(t.visibility??1):0;function de(t,e){return e===1||t.mode==="hidden"?t:e===0?{mode:"hidden",radius:t.radius,pixels:0,signal:void 0}:{...t,visibility:e,pixels:t.pixels*e,signal:t.signal&&{...t.signal,radius:t.signal.radius*e}}}function eo(t,e,i,o,r,s=!1){const l=e*(s?At(t,i):Mt(t,i)),n=2*l/o;let c=n<t.threshold?t.fallback:"model";if(c==="hidden"||r?.visibility===0)return{mode:"hidden",radius:l,pixels:0,signal:void 0};let a=Math.max(t.minimum,n),u;if(t.threshold>0&&(t.fallback==="icon"||t.fallback==="light")){const f=t.threshold+Math.max(4,t.threshold*.65),h=_(t.threshold,f,n),m=Math.max(r?.detail??1,r?.resolveHull?h:0),g=1-h*m;if(g>0){const p=Math.max(t.minimum,Math.min(n,t.threshold))/2,S=Math.min(1,p),M=S+(p-S)*m;u={kind:r&&m<1&&M<=1.25?"light":t.fallback,opacity:g,radius:M},r&&g===1&&(c=u.kind,a=2*M)}}const d=Math.max(l,t.minimum*o/2);return de({mode:c,signal:u,naturalPixels:n,radius:c==="model"&&!s?d+(l-d)*(u?.opacity??0):l,pixels:a},r?.visibility??1)}class oo{days=0;pace=1;orbitPace=1;clocks=Object.fromEntries(T.map(e=>[e,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=this.orbitPace=1,this.individual.clear();for(const e of Object.values(this.clocks))e.days=0,e.rate=1}update(e,i,o,r={},s,l=1){e<this.days&&this.reset();const n=e-this.days;if(n>0){const a=s===void 0?1:Math.max(0,Math.min(s,.25))/n;this.pace=Math.min(1,a),this.orbitPace=Math.min(1,a*l)}const c=(a,u)=>(a==="planetOrbit"?this.orbitPace:this.pace)*Mt(u,i);for(const[a,u]of Object.entries(r))if(u.curves)for(const d of T){if(!u.curves[d])continue;let f=this.individual.get(a);f||this.individual.set(a,f={}),f[d]??={...this.clocks[d]}}for(const[a,u]of this.individual)for(const d of T){const f=u[d];if(!f)continue;const h=r[a]?.curves?.[d];f.rate=c(d,h?{...o[d],...h}:o[d]),f.days+=n*f.rate}for(const a of T){const u=this.clocks[a];u.rate=c(a,o[a]),u.days+=n*u.rate}this.days=e}get hasIndividualClocks(){return this.individual.size>0}sample(e,i,o){const r=o&&this.individual.get(o)?.[e]||this.clocks[e];return r.days+(i-this.days)*r.rate}}const ao={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"};export{Vt as $,C as A,it as B,le as C,lt as D,ct as E,nt as F,xe as G,Ye as H,Fe as I,ie as J,Ze as K,We as L,je as M,ge as N,_e as O,oo as P,Ke as Q,eo as R,B as S,ye as T,vt as U,$e as V,Ee as W,yt as X,gt as Y,Pe as Z,ve as _,Ge as a,De as a0,te as a1,bt as a2,we as a3,Xt as a4,Me as a5,ae as a6,oe as a7,Ae as a8,Jt as a9,Ie as aa,ke as ab,Le as ac,ze as ad,He as b,Se as c,Be as d,Oe as e,Ve as f,Te as g,re as h,Re as i,Wt as j,Qt as k,qe as l,to as m,Ue as n,Mt as o,Ce as p,de as q,Ne as r,Qe as s,Je as t,ce as u,ao as v,ne as w,T as x,rt as y,Xe as z};
