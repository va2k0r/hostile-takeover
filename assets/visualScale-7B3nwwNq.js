import{A as Ce,ac as ke,z as W,$ as de}from"./stellarLight-By1U_LD-.js";import{h as D}from"./rules-Cj_vK-8a.js";import{G as q,ag as Q,a7 as fe,ap as he,am as Re,a as Fe,an as Ee,V as b,B as me,b5 as ze,C as H,S as Be,M as pe,aG as Le,ac as Oe,ad as Te,ae as Ie,ab as He,F as J,a8 as ee,a6 as L}from"./three-yVuF7QFE.js";import{m as be,v as De,f as Ge}from"./factions-DHoUHIsr.js";import{G as j}from"./schema-BhBATeyA.js";const vt=(e,t)=>.16+(e>>>4+t)%10/100,Ve=e=>Math.min(.12,.16*e),xt=e=>Ve(Ce(e)),z={Fighter:.037,Cargo:.056,Constructor:.071,Freighter:.089,Capital:.108},te={file:"cargo.glb",node:"cargo",length:2,lodPixels:36},F=(e,t)=>({directory:"original",file:"orbital-platforms.glb",node:e,length:1,lodPixels:t}),P={gate:{directory:"gates",file:"gate-flight.glb",node:"gate-frame-bastion",length:1,radius:1.35,lodPixels:1/0},autonomousTurretHull:F("autonomousTurretHull",52),autonomousTurretHead:F("autonomousTurretHead",52),shieldPlatformHull:F("shieldPlatformHull",52),shieldFieldEmitter:F("shieldFieldEmitter",52),fissileExtractorSector:F("fissileExtractorSector",52),crystalHarvesterSector:F("crystalHarvesterSector",52),crystalPod:{file:null,node:"crystalPod",length:1,lodPixels:25},extractorModule:{file:null,node:"extractorModule",length:1,lodPixels:46},serviceCoupler:{file:null,node:"serviceCoupler",length:1,lodPixels:28},artilleryModule:{file:null,node:"artilleryModule",length:1,lodPixels:46},fissileCask:{file:null,node:"fissileCask",length:1,lodPixels:25},subFtlStation:{file:"sub-ftl-station.glb",node:"subFtlStation",length:1,lodPixels:55},subFtlSector:{file:"sub-ftl-sector.glb",node:"subFtlSector",length:2,lodPixels:55},builder:{file:"builder.glb",node:"builder",length:1.9,lodPixels:36},blackHoneyArm:{file:"black-honey-arm.glb",node:"blackHoneyArm",length:.41,lodPixels:25},berthSpine:{directory:"original",file:"service-bay.glb",node:"berthSpine",length:1,lodPixels:38},serviceBay:{directory:"original",file:"service-bay.glb",node:"serviceBay",length:1,lodPixels:38},fighter:{file:"fighter.glb",node:"fighter",length:1.65,lodPixels:28},cargo:te,freighter:te,corvette:{file:"corvette.glb",node:"corvette",length:1.9,lodPixels:42},cannon:{file:"cannon.glb",node:"cannon",length:1.65,lodPixels:40},gantry:{file:"station-modules.glb",node:"gantry",length:1,lodPixels:45},platform:{file:"station-modules.glb",node:"platform",length:1,lodPixels:45},machinery:{file:"station-modules.glb",node:"machinery",length:1,lodPixels:45},station06:{file:"industrial-kit.glb",node:"station06",length:1,lodPixels:65},station13:{file:"industrial-kit.glb",node:"station13",length:1,lodPixels:65},mineHeadframe:{file:"orbital-sectors.glb",node:"mineHeadframe",length:1,lodPixels:65},ring3Sector:{file:"industrial-kit.glb",node:"ring3Sector",length:1,lodPixels:65},ring4Sector:{file:"industrial-kit.glb",node:"ring4Sector",length:1,lodPixels:65},refineryDeck:{file:"orbital-sectors.glb",node:"refineryDeck",length:1,lodPixels:65},twinDockSector:{file:"orbital-sectors.glb",node:"twinDockSector",length:1,lodPixels:65},crate14:{file:"cargo-kit.glb",node:"crate14",length:1,lodPixels:25},crate27:{file:"cargo-kit.glb",node:"crate27",length:1,lodPixels:25}};function St(e){const t=P[e].file;return e==="serviceCoupler"||e==="extractorModule"||e==="artilleryModule"||t==="orbital-platforms.glb"||t==="orbital-sectors.glb"||t==="industrial-kit.glb"||t==="station-modules.glb"||t==="service-bay.glb"||t==="sub-ftl-station.glb"||t==="sub-ftl-sector.glb"}const wt=["fighter","cargo","freighter","corvette","builder","blackHoneyArm","berthSpine","serviceBay","serviceCoupler","crate14","crate27","mineHeadframe","refineryDeck","twinDockSector","subFtlSector","extractorModule","artilleryModule","fissileCask","autonomousTurretHull","autonomousTurretHead","shieldPlatformHull","shieldFieldEmitter","fissileExtractorSector","crystalHarvesterSector"],Mt={Fighter:z.Fighter/P.fighter.length,Cargo:z.Cargo/P.cargo.length,Constructor:z.Constructor/P.builder.length,Freighter:z.Freighter/P.freighter.length,Capital:z.Capital/P.corvette.length},At={deck:[.16,.051508,.24],roll:-14.315*Math.PI/180,toolTip:[0,.55658591,.83001899]},k={Metals:{asset:"crate14",width:.502964,deck:.252832,length:.62,ftlLength:1},Volatiles:{asset:"crate27",width:.77382,deck:.38746,length:.56,ftlLength:.9},Fissiles:{asset:"fissileCask",width:.69,deck:.345,length:.6,ftlLength:.94},Crystals:{asset:"crystalPod",width:.63,deck:.315,length:.62,ftlLength:.96}},Pt={...k,WeaponsSystems:k.Metals,Deflectors:k.Volatiles,PlasmaModules:k.Metals,EnergyShields:k.Volatiles,EnergyFieldModules:k.Crystals,GateScramblers:k.Fissiles},Ct={builder:{engine:[0,0,-.482*P.builder.length],weapons:[],cargo:[]},fighter:{engine:[0,0,-.82],weapons:[[-.24,0,.7],[.24,0,.7]],cargo:[]},cargo:{engine:[0,0,-1],weapons:[],cargo:[[-.345,.03,-.38],[-.345,.03,.3],[.345,.03,-.38],[.345,.03,.3]]},freighter:{engine:[0,0,-1],weapons:[],cargo:[[-.342,-.032,0],[.342,-.032,0]]}},X={AutonomousTurret:{asset:"autonomousTurretHull",sectors:D("AutonomousTurret"),radius:.35,port:[.1422,.026,.016],light:[.092,.0442,.101]},ShieldGenerator:{asset:"shieldPlatformHull",sectors:D("ShieldGenerator"),radius:.377,port:[.1988,-.026,.037],light:[-.089,.0201,.165]},Extractor:{asset:"fissileExtractorSector",sectors:D("Extractor"),radius:.371,port:[.1449,-.038,-.008],light:[.011,.2807,.006]},Harvester:{asset:"crystalHarvesterSector",sectors:D("Harvester"),radius:.401,port:[.1278,-.026,.016],light:[.216,.0347,.237]}};function ge(e){return Object.hasOwn(X,e)}function ye(e){return X[e]}function kt(e,t,o,a){const n=new q;n.name=e+" assembly",n.scale.setScalar(o),t.add(n);const s=[a(X[e].asset,n,!0)],r={root:n,dispose(){for(const l of s)l.dispose();n.removeFromParent()}};if(e==="AutonomousTurret"){const l=new q,c=new Q;l.name="Turret swivel",l.position.y=.06,n.add(l),s.push(a("autonomousTurretHead",l,!1)),c.name="Forward muzzle",c.position.set(0,.06669,.28236),l.add(c),r.turretPivot=l,r.muzzle=c}else if(e==="ShieldGenerator"){const l=new q,c=new Q;l.name="Field ring bearing",l.position.y=.0832,n.add(l),s.push(a("shieldFieldEmitter",l,!1)),c.name="Shield field origin",c.position.set(0,.1352,0),l.add(c),r.fieldPivot=l,r.emitter=c}return r}const ve=3,xe=e=>e*2*Math.PI/ve;function Rt(e,t,o){const a=xe(t);e.position.set(o*Math.cos(a),0,o*Math.sin(a)),e.rotation.y=-a}const _e={Mine:{asset:"mineHeadframe",radius:.292},Refinery:{asset:"refineryDeck",radius:.29538},Shipyard:{asset:"twinDockSector",radius:.318}},We={..._e,Armory:{asset:"twinDockSector",radius:.43},Foundry:{asset:"refineryDeck",radius:.43},Forge:{asset:"shieldPlatformHull",radius:.43},AdvancedWorkshop:{asset:"twinDockSector",radius:.46},Assembler:{asset:"mineHeadframe",radius:.45},Gate:{asset:"gate",radius:P.gate.radius},Artillery:{asset:"artilleryModule",radius:.608}},Ft=e=>ge(e)?ye(e):We[e];function Et(e,t){return t?new b(Math.cos(t.angle)*t.radius,t.height,Math.sin(t.angle)*t.radius):new b(e,0,0)}const je=e=>new fe().setFromEuler(new he(-.48,Math.PI/2-e,0,"YXZ")),Ne=new fe().setFromEuler(new he(-.24,.42,0,"YXZ"));function zt(e,t){return{orientation:e.clone().multiply(je(t)).multiply(Ne),fill:.52,minimumPixels:150}}const qe={Armory:.76,Foundry:.74,Assembler:.8,Forge:.76,AdvancedWorkshop:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function Bt(e,t){return t?.62:qe[e]}const Ue={Armory:.43,Foundry:.43,Assembler:.45,Forge:.43,AdvancedWorkshop:.46,Mine:.297,Refinery:.373,Shipyard:.319,Extractor:.775,Artillery:.608,Gate:P.gate.radius,Harvester:.401,ShieldGenerator:.377};function Lt(e,t=!1){const o=e.radius*.17*(t?ke:1),[a,n,s]=e.port,r=Math.hypot(Math.max(Math.abs(a-.106*o),Math.abs(a+1.055*o)),Math.max(Math.abs(n-.311*o),Math.abs(n+.323*o)),Math.abs(s)+.493*o);return{...e,reach:Math.max(e.reach,r)}}function Ot(e,t){return t?t.reach/t.radius:ge(e)?ye(e).radius:Ue[e]}function Tt(e,t){const o=.2*t/e.reach,a=new b(o,o*.22,o),n=new b(...e.port).multiply(a).negate();return n.x-=.11*t,n.y-=.01*t,{scale:a,position:n}}function It(e,t,o=ve){const a=[];for(let s=0;s<o;s++){const r=xe(s);for(let l=0;l<12;l++)for(const c of[l,l+1]){const i=r+(c/12-.5)*Math.PI/4;a.push(new b(e*Math.cos(i),0,e*Math.sin(i)))}}const n=new Re(new Fe().setFromPoints(a),new Ee({color:t,transparent:!0,opacity:.08}));return n.visible=!1,n}const ae=new WeakMap,K=new b,C=new ze,v=new b,R=new b,O=new b,se=new b,oe=new b,ie=new b,G=new b,Se=new b,U=Math.hypot(1.7,.67);function $e(e){const t=[];for(const{geometry:o,matrix:a}of e){const n=o.getAttribute("position");if(!n)continue;const s=new Float32Array(3*n.count);for(let i=0;i<n.count;i++)K.fromBufferAttribute(n,i).applyMatrix4(a).toArray(s,i*3);const r=o.index?.array,l=o.drawRange.start,c=Math.min(r?.length??n.count,l+o.drawRange.count);for(let i=l;i+2<c;i+=96){const u=Math.min(i+96,c),d=new me;for(let f=i;f<u;f++)d.expandByPoint(K.fromArray(s,(r?r[f]:f)*3));t.push({xyz:s,indices:r,start:i,end:u,box:d})}}return t}function we(e,t,o,a){const n=(Math.abs(t.x)<.85?new b(1,0,0):new b(0,0,1)).projectOnPlane(t).normalize();return{at:e.toArray(),face:a,across:n.clone().cross(t).multiplyScalar(o),along:n.multiplyScalar(o),normal:t.clone().multiplyScalar(o)}}function Me(e,t){const{xyz:o,indices:a}=e;C.a.fromArray(o,(a?a[t]:t)*3),C.b.fromArray(o,(a?a[t+1]:t+1)*3),C.c.fromArray(o,(a?a[t+2]:t+2)*3)}function Ze(e,t,o,a){const n=we(v.fromArray(t),new b(...a).normalize(),o,-1),s=1e-6;for(const r of[-1.7,0,1.7])for(const l of[-.67,0,.67]){v.fromArray(t).addScaledVector(n.along,r).addScaledVector(n.across,l);let c=!1;for(const i of e)if(!(i.box.clampPoint(v,Se).distanceToSquared(v)>s*s)){for(let u=i.start;u+2<i.end;u+=3)if(Me(i,u),!(C.getNormal(O).dot(n.normal)<.99*o)&&!(C.closestPointToPoint(v,R).distanceToSquared(v)>s*s)){c=!0;break}if(c)break}if(!c)return}return n}function Ke(e,t,o){v.fromArray(t);let a=1/0,n;for(const s of e)if(!(s.box.clampPoint(v,Se).distanceToSquared(v)>a))for(let r=s.start;r+2<s.end;r+=3){Me(s,r);const{a:l,b:c,c:i}=C;if(C.closestPointToPoint(v,R),R.distanceToSquared(v)>=a)continue;O.crossVectors(se.subVectors(c,l),oe.subVectors(i,l));const u=O.length();if(!(u>1e-14))continue;const d=c.distanceTo(i),f=oe.length(),h=se.length(),m=d+f+h,g=u/m,p=Math.min(o,g/(U*1.03));C.getBarycoord(R,G);const S=u*Math.min(G.x/d,G.y/f,G.z/h),M=p*U;S<M&&(ie.copy(l).multiplyScalar(d).addScaledVector(c,f).addScaledVector(i,h).multiplyScalar(1/m),R.lerp(ie,(M-S)/(g-S)));const E=R.distanceToSquared(v)+(U*(o-p))**2;E>=a||(a=E,O.divideScalar(u),n=we(R,O,p,r/3))}return n}function Xe(e,t){const o=e.geometry.getAttribute("position"),a=e.geometry.index,n=new Float32Array(9);for(let s=0;s<3;s++){const r=3*t+s;K.fromBufferAttribute(o,a?a.getX(r):r).applyMatrix4(e.matrix).toArray(n,3*s)}return[{xyz:n,indices:void 0,start:0,end:3,box:new me().setFromArray(n)}]}function Ye(e,t,o,a,n){let s=ae.get(e);s||(s={seats:new WeakMap},ae.set(e,s));let r=s.seats.get(t);if(r?.radius!==o||r.facing!==a){const l=n!==void 0?Xe(e[0],n):s.blocks??=$e(e),c=a?Ze(l,t,o,a):Ke(l,t,o);c&&n!==void 0&&(c.face=n),r={radius:o,facing:a,seat:c},s.seats.set(t,r)}return r.seat}function Ht(e){let t=2166136261;for(let o=0;o<e.length;o++)t=Math.imul(t^e.charCodeAt(o),16777619);return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),t^=t>>>16,(t>>>0)/4294967296*Math.PI*2}function Qe(e,t){const o=e/1.7+t/(2*Math.PI),a=o-Math.floor(o);return 1-.84*(W(.12,.21,a)*(1-W(.34,.47,a)))}function Je(e,t){return Ge(t??(e==="hostile"?"enemy":e==="neutral"?"neutral":"player"))}const et={...De,...be},tt=e=>be[e];function Dt({kind:e,resource:t},o,a,n){return e==="Cargo"?et[t??"Metals"]:e==="Constructor"?tt(a??"Shipyard"):Je(o,n)}function Gt(e,t,o){return t.some(a=>(!a.mode||a.mode==="model")&&(a.opacity??1)>.99&&a.ref.bodyId!==o&&a.depth<e.depth&&Math.hypot(a.x-e.x,a.y-e.y)<(a.solidRadius??a.radius)*.85)}const Vt=e=>({ink:e,color:new H(e),opacity:1,phase:0});function _t(e,t){e.ink!==t&&(e.ink=t,e.color.set(t))}function at(){const e=[],t=[],o=[],a=(s,r,l,c)=>{const i=r*.38;for(const[u,d]of[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]])e.push(u,l,d),t.push(c)};a(1.7,.67,-.28,.15),a(1.7,.67,.1,.26),a(1.53,.56,.27,.68),a(1.3,.37,.27,.48),a(1.26,.34,.19,.16),a(1.26,.34,.19,1);for(let s=0;s<4;s++)for(let r=0;r<8;r++){const l=s*8+r,c=s*8+(r+1)%8;o.push(l,c,c+8,l,c+8,l+8)}for(let s=1;s<7;s++)o.push(40,40+s,41+s);const n=new He;return n.setAttribute("position",new J(e,3)),n.setAttribute("finish",new J(t,1)),n.setIndex(o),n.instanceCount=0,n}const V=19;class st{constructor(t){this.owner=t,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new Be({transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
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
      }`});geometry=at();mesh=new pe(this.geometry,this.material);buffer;position=new b;linear=new Le;along=new b;normal=new b;across=new b;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(t){if(this.buffer&&t<=this.buffer.count)return;const o=Math.max(32,t,(this.buffer?.count??0)*2),a=new Float32Array(o*V);this.buffer&&(a.set(this.buffer.array),this.geometry.dispose()),this.buffer=new Oe(a,V).setUsage(Te);const n=[["site",3,0],["lensColor",4,3],["strength",1,7],["blink",1,8],["along",3,9],["surfaceNormal",3,12],["across",3,15],["power",1,18]];for(const[s,r,l]of n)this.geometry.setAttribute(s,new Ie(this.buffer,r,l))}begin(t,o=performance.now()/1e3){this.count=0,t?this.mesh.position.copy(t):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:o}add(t,o,a,n,s,r=0,l,c=1){if(s<=0)return;this.reserve(this.count+t.points.length);const i=this.buffer.array;this.linear.setFromMatrix4(a);let u;for(const[d,f]of t.points.entries()){const h=Ye(o,f,t.radius,t.facing);if(!h)continue;if(this.position.fromArray(h.at).applyMatrix4(a),this.along.copy(h.along).applyMatrix3(this.linear),this.normal.copy(h.normal).applyMatrix3(this.linear),this.across.copy(h.across).applyMatrix3(this.linear),l){const g=l.normal,p=1.7*Math.abs(g.dot(this.along))+.67*Math.abs(g.dot(this.across))+.28*Math.abs(g.dot(this.normal));if(l.distanceToPoint(this.position)<p)continue}u??=h.at;const m=this.count++*V;this.position.sub(this.mesh.position).toArray(i,m),n.toArray(i,m+3),i[m+6]=t.whiteHighlight??1,i[m+7]=s,i[m+8]=t.steady||this.seconds===void 0?1:Qe(this.seconds,r+d*.48),this.along.toArray(i,m+9),this.normal.toArray(i,m+12),this.across.toArray(i,m+15),i[m+18]=c}return u}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*V),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function ot(e){const t=e.userData.practicalLamps;if(t?.points?.length)return{...t,steady:!0,color:new H(t.color)}}function Wt(e,t){const o=new st(t);e.updateWorldMatrix(!0,!0);const a=t.matrixWorld.clone().invert(),n=new ee;return o.begin(),e.traverseVisible(s=>{const r=ot(s);if(r&&s.parent){n.multiplyMatrices(a,s.parent.matrixWorld);const l=s.parent.matrixWorld.clone().invert(),c=[];s.traverseVisible(i=>{i instanceof pe&&c.push({geometry:i.geometry,matrix:new ee().multiplyMatrices(l,i.matrixWorld)})}),o.add(r,c,n,r.color,1,0,void 0,r.intensity)}}),o.end(),o}const N=8,A=64,$=2*Math.PI;class it{constructor(t){this.star=t}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:A},()=>[]);scores=new Float64Array(N);begin(t,o){if(this.changed=!1,this.enabled=t,this.sunRadius=o,!!this.count){this.count=0;for(const a of this.buckets)a.length=0}}add(t,o,a,n,s,r){if(!this.enabled||!(n>.001))return;t-=this.star.x,o-=this.star.y,a-=this.star.z;const l=t*t+o*o+a*a;if(l<=(this.sunRadius+n)**2)return;const c=this.count++;let i=this.bodies[c];!this.changed&&(!i||i.x!==t||i.y!==o||i.z!==a||i.r!==n||i.owner!==s)&&(this.revision++,this.changed=!0),i?(i.x=t,i.y=o,i.z=a,i.r=n,i.range2=l,i.owner=s,i.kind=r):this.bodies[c]=i={x:t,y:o,z:a,r:n,range2:l,owner:s,kind:r};const u=(Math.atan2(a,t)/$+.5)*A,d=Math.sqrt(t*t+a*a),f=this.sunRadius+n,h=d<=f?A/2:Math.asin(f/d)*A/$,m=Math.floor(u-h),g=Math.min(m+A-1,Math.floor(u+h));for(let p=m;p<=g;p++)this.buckets[p+A&A-1].push(c)}visibility(t,o,a,n){if(!this.count)return 1;t-=this.star.x,o-=this.star.y,a-=this.star.z;const s=t*t+o*o+a*a;if(s<=this.sunRadius*this.sunRadius)return 1;const r=Math.floor((Math.atan2(a,t)/$+.5)*A)&A-1;let l=1;for(const c of this.buckets[r]){const i=this.bodies[c];if(i.owner===n)continue;const u=(t*i.x+o*i.y+a*i.z)/s;if(u<=0||u>=1)continue;const d=Math.max(0,i.range2-u*u*s),f=i.r+this.sunRadius*(1-u);if(d>f*f)continue;const h=(1-u)*(1-u)*s+d;if(h<=i.r*i.r)continue;const m=Math.asin(this.sunRadius/Math.sqrt(s)),g=Math.asin(Math.min(.9999,i.r/Math.sqrt(h))),p=Math.asin(Math.min(1,Math.sqrt(d/h)));if(l=Math.min(l,de(m,g,p)),l<=0)break}return l}select(t,o,a,n,s,r){t-=this.star.x,o-=this.star.y,a-=this.star.z;const l=t*t+o*o+a*a,c=Math.sqrt(l);let i=0;if(!this.count||c<=0)return i;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===s)continue;const f=(t*d.x+o*d.y+a*d.z)/l;if(f<=0||(f-1)*c>n)continue;const h=Math.min(1,f),m=d.r+this.sunRadius*(1-h)+h*n;if(d.range2-f*f*l>m*m)continue;const g=d.r/Math.max(.001,d.r*.08,(1-f)*c-n);if(i===r.length&&g<=this.scores[i-1])continue;let p=Math.min(i,r.length-1);for(;p>0&&g>this.scores[p-1];)r[p].copy(r[p-1]),this.scores[p]=this.scores[p-1],p--;this.scores[p]=g,r[p].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),i=Math.min(r.length,i+1)}return i}}function jt(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:N},()=>new L)}}}const nt=`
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
}`,Nt=`
uniform vec4 uPlanets[${j}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${N}];
#endif
${nt}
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
    for(int i=0;i<${N};i++){
      if(i>=uNearbyCount || visible<=0.) break;
      visible=min(visible,sourceVisibility(point,sun,uStarRadius,uNearby[i]));
    }
  #endif
  return visible;
}`,qt=`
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
}`,rt=new H(1,.4,.13);function Ut(e,t){return{uStar:{value:e},uBeamStart:{value:new L},uBeamEnd:{value:new b},uBeamTint:{value:new H},uBlast:{value:new L},uBlastTint:{value:rt.clone()},uBounceBody:{value:new L},uBounceColor:{value:new H},occupiedBodies:{value:new Set},secondary:{value:new it(e)},uStarlight:{value:t},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:j},()=>new L)}}}function $t(e,t,o,a,n){const s=e.uStar.value,r=t-s.x,l=o-s.y,c=a-s.z,i=Math.max(1e-12,r*r+l*l+c*c),u=Math.max(n,e.uStarRadius.value);let d=0;for(let f=0;f<e.uShadowCount.value;f++){const h=e.uPlanets.value[f];if(h.w<=0)continue;const m=h.x-s.x,g=h.y-s.y,p=h.z-s.z,S=Math.max(0,Math.min(1,(m*r+g*l+p*c)/i)),M=m-S*r,E=g-S*l,Y=p-S*c;M*M+E*E+Y*Y<=(u+h.w)**2&&(d|=1<<f)}return d}const _=new b,Z=new b;function Zt(e,t,o){_.copy(t.uStar.value).sub(e);const a=_.length();if(a<=t.uStarRadius.value)return 1;_.multiplyScalar(1/a);const n=t.uStarRadius.value/a;let s=1;for(let r=0;r<t.uShadowCount.value;r++){const l=t.uPlanets.value[r];if(!l.w)continue;Z.set(l.x-e.x,l.y-e.y,l.z-e.z);const c=Z.dot(_);if(c<=0||c>=a)continue;const i=Z.lengthSq(),u=Math.max(0,i-c*c);if(u>=2*(n*n*i+l.w*l.w))continue;const d=Math.sqrt(i),f=Math.min(.9999,l.w/d),h=Math.sqrt(u/i);h<n+f&&(s=Math.min(s,de(Math.asin(n),Math.asin(f),Math.asin(Math.min(1,h)))))}return!s||!t.uShadowCount.value?s:Math.min(s,t.secondary.value.visibility(e.x,e.y,e.z,o))}const Kt=`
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
`,T={Armory:"Armory",Foundry:"Workshop",Assembler:"Forge",Forge:"Fabricator",AdvancedWorkshop:"Assembler"},lt={WeaponsSystems:"Weapons",EnergyShields:"Kinetic Shields",EnergyFieldModules:"Energy Shields",GateScramblers:"Gate Scramblers",PlasmaModules:"Plasma Modules",...T,ShieldGenerator:"Shield Generator",Mine:"Mine",Refinery:"Refinery",Shipyard:"Shipyard",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo",Constructor:"Construction ship"},Xt=e=>lt[e]??e,ct={Star:"Stars",Planet:"Planets",Moon:"Moons",Armory:"Armories",Foundry:`${T.Foundry}s`,Assembler:`${T.Assembler}s`,Forge:`${T.Forge}s`,AdvancedWorkshop:`${T.AdvancedWorkshop}s`,Shipyard:"Shipyards",Mine:"Mines",Refinery:"Refineries",Harvester:"Harvesters",Gate:"Gates",ShieldGenerator:"Shield generators",Extractor:"Extractors",Artillery:"Artillery",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo shuttle",Freighter:"FTL freighters",Constructor:"Construction ships"},ne={model:"3D model",icon:"Icon",light:"Point of light",hidden:"Hidden"};function ut(e,t){return t==="light"&&(e==="Planet"||e==="Moon")?"icon":t}const re={systems:"Distance between systems",orbits:"Distance between planets",moonOrbits:"Moon orbital distance",naturalRings:"Natural ring width",starSpin:"Stellar rotation",planetSpin:"Planetary rotation",planetOrbit:"Planetary orbits",moonSpin:"Lunar rotation",moonOrbit:"Lunar orbits",drive:"FTL trail size",effects:"Combat effect size"},Yt="hostile-takeover.visual-scale.v1",x=(e=1,t=e)=>({near:e,far:t}),y=(e,t,o,a=1)=>({near:1,far:a,minimum:e,threshold:t,fallback:o});function dt(){return{overrides:{},objects:{Star:y(7,7,"light"),Planet:y(2,2.5,"icon"),Moon:y(2,1.8,"icon"),Shipyard:y(15,20,"icon"),Mine:y(12,16,"icon"),Refinery:y(12,16,"icon"),Harvester:y(12,16,"icon"),Armory:y(12,16,"icon"),Foundry:y(12,16,"icon"),Assembler:y(12,16,"icon"),Forge:y(12,16,"icon"),AdvancedWorkshop:y(12,16,"icon"),Gate:y(12,16,"icon"),ShieldGenerator:y(12,16,"icon"),Extractor:y(12,16,"icon"),Artillery:y(12,16,"icon"),Fighter:y(2,4,"light",.55),Capital:y(9,12,"icon",.8),Cargo:y(2,4,"light",.6),Freighter:y(9,11,"icon",.7),Constructor:y(8,9,"icon",.75)},curves:{systems:x(),orbits:x(1,.85),moonOrbits:x(),naturalRings:x(),starSpin:x(),planetSpin:x(),planetOrbit:x(),moonSpin:x(),moonOrbit:x(),drive:x(1,.55),effects:x(1,.6)}}}const I=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],Qt={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},le=e=>I.includes(e)?[0,8]:e==="drive"||e==="effects"?[0,4]:e==="naturalRings"?[.75,2]:[.35,3],ce=[.15,4],ue=[0,40],Jt=e=>W(270,1800,e),Ae=(e,t)=>e.near+(e.far-e.near)*t,w=e=>e&&typeof e=="object"?e:{},B=(e,t,[o,a])=>typeof e=="number"&&Number.isFinite(e)?Math.min(a,Math.max(o,e)):t;function ea(e){const t=dt(),o=w(e);for(const a of Object.keys(ct)){const n=w(w(o.objects)[a]),s=t.objects[a];for(const r of["near","far"])s[r]=B(n[r],s[r],ce);for(const r of["minimum","threshold"])s[r]=B(n[r],s[r],ue);typeof n.fallback=="string"&&Object.hasOwn(ne,n.fallback)&&(s.fallback=ut(a,n.fallback))}for(const a of Object.keys(re)){const n=w(w(o.curves)[a]);for(const s of["near","far"])t.curves[a][s]=B(n[s],t.curves[a][s],le(a))}for(const[a,n]of Object.entries(w(o.overrides))){if(!a.startsWith("view/")||a.length>550)continue;const s=w(n),r=w(s.object),l={};for(const c of["near","far","minimum","threshold"]){const i=r[c];typeof i=="number"&&Number.isFinite(i)&&((l.object??={})[c]=B(i,1,c==="near"||c==="far"?ce:ue))}typeof r.fallback=="string"&&Object.hasOwn(ne,r.fallback)&&((l.object??={}).fallback=r.fallback);for(const c of Object.keys(re)){const i=w(w(s.curves)[c]);for(const u of["near","far"]){const d=i[u];typeof d=="number"&&Number.isFinite(d)&&(((l.curves??={})[c]??={})[u]=B(d,1,le(c)))}}(l.object||l.curves)&&(t.overrides[a]=l)}return t}function ta(e){return e.kind==="Cargo"&&e.mode==="ftl"?"Freighter":e.kind}function Pe(e,t){const o=Math.min(1,e.near);return o+(Math.min(1,e.far)-o)*t}function ft(e,t){return e.fallback==="model"?e.minimum:t?7.5:4.5}function aa(e,t,o,a,n){const s=t*Pe(e,o),r=2*s/a,l=r<e.threshold?e.fallback:"model",c=l==="hidden"?0:Math.max(r,ft(e,n)),i=l==="icon"||l==="light"?{kind:l,radius:c/2,opacity:1}:void 0;return{mode:l,radius:s,naturalPixels:r,pixels:c,signal:i}}const sa=e=>e.mode==="model"?(1-(e.signal?.opacity??0))*(e.visibility??1):0;function ht(e,t){return t===1||e.mode==="hidden"?e:t===0?{mode:"hidden",radius:e.radius,pixels:0,signal:void 0}:{...e,visibility:t,pixels:e.pixels*t,signal:e.signal&&{...e.signal,radius:e.signal.radius*t}}}function oa(e,t,o,a,n,s=!1){const r=t*(s?Pe(e,o):Ae(e,o)),l=2*r/a;let c=l<e.threshold?e.fallback:"model";if(c==="hidden"||n?.visibility===0)return{mode:"hidden",radius:r,pixels:0,signal:void 0};let i=Math.max(e.minimum,l),u;if(e.threshold>0&&(e.fallback==="icon"||e.fallback==="light")){const f=e.threshold+Math.max(4,e.threshold*.65),h=W(e.threshold,f,l),m=Math.max(n?.detail??1,n?.resolveHull?h:0),g=1-h*m;if(g>0){const p=Math.max(e.minimum,Math.min(l,e.threshold))/2,S=Math.min(1,p),M=S+(p-S)*m;u={kind:n&&m<1&&M<=1.25?"light":e.fallback,opacity:g,radius:M},n&&g===1&&(c=u.kind,i=2*M)}}const d=Math.max(r,e.minimum*a/2);return ht({mode:c,signal:u,naturalPixels:l,radius:c==="model"&&!s?d+(r-d)*(u?.opacity??0):r,pixels:i},n?.visibility??1)}class ia{days=0;pace=1;orbitPace=1;clocks=Object.fromEntries(I.map(t=>[t,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=this.orbitPace=1,this.individual.clear();for(const t of Object.values(this.clocks))t.days=0,t.rate=1}update(t,o,a,n={},s,r=1){t<this.days&&this.reset();const l=t-this.days;if(l>0){const i=s===void 0?1:Math.max(0,Math.min(s,.25))/l;this.pace=Math.min(1,i),this.orbitPace=Math.min(1,i*r)}const c=(i,u)=>(i==="planetOrbit"?this.orbitPace:this.pace)*Ae(u,o);for(const[i,u]of Object.entries(n))if(u.curves)for(const d of I){if(!u.curves[d])continue;let f=this.individual.get(i);f||this.individual.set(i,f={}),f[d]??={...this.clocks[d]}}for(const[i,u]of this.individual)for(const d of I){const f=u[d];if(!f)continue;const h=n[i]?.curves?.[d];f.rate=c(d,h?{...a[d],...h}:a[d]),f.days+=l*f.rate}for(const i of I){const u=this.clocks[i];u.rate=c(i,a[i]),u.days+=l*u.rate}this.days=t}get hasIndividualClocks(){return this.individual.size>0}sample(t,o,a){const n=a&&this.individual.get(a)?.[t]||this.clocks[t];return n.days+(o-this.days)*n.rate}}const na={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"};export{kt as $,P as A,re as B,ne as C,ut as D,ce as E,T as F,wt as G,ue as H,le as I,ea as J,zt as K,nt as L,Kt as M,Nt as N,qt as O,vt as P,jt as Q,ia as R,z as S,Qt as T,oa as U,Yt as V,xt as W,xe as X,Bt as Y,ve as Z,ye as _,Wt as a,St as a0,Ve as a1,Vt as a2,tt as a3,ge as a4,At as a5,Ye as a6,Pt as a7,ot as a8,st as a9,Ct as aa,et as ab,It as ac,Ft as ad,Tt as ae,Lt as af,Gt as b,Mt as c,Ot as d,Ht as e,_t as f,Dt as g,rt as h,Et as i,je as j,Xt as k,Je as l,sa as m,Ut as n,Zt as o,Rt as p,Ae as q,ht as r,ta as s,aa as t,$t as u,dt as v,na as w,ct as x,I as y,Jt as z};
