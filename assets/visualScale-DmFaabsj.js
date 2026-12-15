import{C as Ct,ae as kt,A as j,a1 as dt}from"./stellarLight-CD_SVHv_.js";import{j as G}from"./rules-CmmRlXCe.js";import{G as U,ag as Q,a7 as ft,ap as ht,an as Rt,a as Ft,ao as Et,V as b,B as mt,b6 as zt,C as D,S as Bt,M as pt,au as Lt,ac as Ot,ad as Tt,ae as It,ab as Ht,F as J,a8 as tt,a6 as O}from"./three-M05U7Aku.js";import{o as bt,w as Dt,f as Gt}from"./factions-DwL5ptS_.js";import{G as N}from"./schema-bgddYg6Q.js";const ve=(t,e)=>.16+(t>>>4+e)%10/100,Vt=t=>Math.min(.12,.16*t),xe=t=>Vt(Ct(t)),B={Fighter:.037,Cargo:.056,Constructor:.071,Freighter:.089,Capital:.108},et={file:"cargo.glb",node:"cargo",length:2,lodPixels:36},z=(t,e)=>({directory:"original",file:"orbital-platforms.glb",node:t,length:1,lodPixels:e}),A={gate:{directory:"gates",file:"gate-flight.glb",node:"gate-frame-bastion",length:1,radius:1.35,lodPixels:1/0},autonomousTurretHull:z("autonomousTurretHull",52),autonomousTurretHead:z("autonomousTurretHead",52),shieldPlatformHull:z("shieldPlatformHull",52),shieldFieldEmitter:z("shieldFieldEmitter",52),fissileExtractorSector:z("fissileExtractorSector",52),crystalHarvesterSector:z("crystalHarvesterSector",52),crystalPod:{file:null,node:"crystalPod",length:1,lodPixels:25},extractorModule:{file:null,node:"extractorModule",length:1,lodPixels:46},serviceCoupler:{file:null,node:"serviceCoupler",length:1,lodPixels:28},artilleryModule:{file:null,node:"artilleryModule",length:1,lodPixels:46},fissileCask:{file:null,node:"fissileCask",length:1,lodPixels:25},subFtlStation:{file:"sub-ftl-station.glb",node:"subFtlStation",length:1,lodPixels:55},subFtlSector:{file:"sub-ftl-sector.glb",node:"subFtlSector",length:2,lodPixels:55},builder:{file:"builder.glb",node:"builder",length:1.9,lodPixels:36},blackHoneyArm:{file:"black-honey-arm.glb",node:"blackHoneyArm",length:.41,lodPixels:25},berthSpine:{directory:"original",file:"service-bay.glb",node:"berthSpine",length:1,lodPixels:38},serviceBay:{directory:"original",file:"service-bay.glb",node:"serviceBay",length:1,lodPixels:38},fighter:{file:"fighter.glb",node:"fighter",length:1.65,lodPixels:28},cargo:et,freighter:et,corvette:{file:"corvette.glb",node:"corvette",length:1.9,lodPixels:42},cannon:{file:"cannon.glb",node:"cannon",length:1.65,lodPixels:40},gantry:{file:"station-modules.glb",node:"gantry",length:1,lodPixels:45},platform:{file:"station-modules.glb",node:"platform",length:1,lodPixels:45},machinery:{file:"station-modules.glb",node:"machinery",length:1,lodPixels:45},station06:{file:"industrial-kit.glb",node:"station06",length:1,lodPixels:65},station13:{file:"industrial-kit.glb",node:"station13",length:1,lodPixels:65},mineHeadframe:{file:"orbital-sectors.glb",node:"mineHeadframe",length:1,lodPixels:65},ring3Sector:{file:"industrial-kit.glb",node:"ring3Sector",length:1,lodPixels:65},ring4Sector:{file:"industrial-kit.glb",node:"ring4Sector",length:1,lodPixels:65},refineryDeck:{file:"orbital-sectors.glb",node:"refineryDeck",length:1,lodPixels:65},twinDockSector:{file:"orbital-sectors.glb",node:"twinDockSector",length:1,lodPixels:65},crate14:{file:"cargo-kit.glb",node:"crate14",length:1,lodPixels:25},crate27:{file:"cargo-kit.glb",node:"crate27",length:1,lodPixels:25}};function Se(t){const e=A[t].file;return t==="serviceCoupler"||t==="extractorModule"||t==="artilleryModule"||e==="orbital-platforms.glb"||e==="orbital-sectors.glb"||e==="industrial-kit.glb"||e==="station-modules.glb"||e==="service-bay.glb"||e==="sub-ftl-station.glb"||e==="sub-ftl-sector.glb"}const we=["fighter","cargo","freighter","corvette","builder","blackHoneyArm","berthSpine","serviceBay","serviceCoupler","crate14","crate27","mineHeadframe","refineryDeck","twinDockSector","subFtlSector","extractorModule","artilleryModule","fissileCask","autonomousTurretHull","autonomousTurretHead","shieldPlatformHull","shieldFieldEmitter","fissileExtractorSector","crystalHarvesterSector"],Me={Fighter:B.Fighter/A.fighter.length,Cargo:B.Cargo/A.cargo.length,Constructor:B.Constructor/A.builder.length,Freighter:B.Freighter/A.freighter.length,Capital:B.Capital/A.corvette.length},Ae={deck:[.16,.051508,.24],roll:-14.315*Math.PI/180,toolTip:[0,.55658591,.83001899]},R={Metals:{asset:"crate14",width:.502964,deck:.252832,length:.62,ftlLength:1},Volatiles:{asset:"crate27",width:.77382,deck:.38746,length:.56,ftlLength:.9},Fissiles:{asset:"fissileCask",width:.69,deck:.345,length:.6,ftlLength:.94},Crystals:{asset:"crystalPod",width:.63,deck:.315,length:.62,ftlLength:.96}},Pe={...R,WeaponsSystems:R.Metals,Deflectors:R.Volatiles,PlasmaModules:R.Metals,EnergyShields:R.Volatiles,EnergyFieldModules:R.Crystals,GateScramblers:R.Fissiles},Ce={builder:{engine:[0,0,-.482*A.builder.length],weapons:[],cargo:[]},fighter:{engine:[0,0,-.82],weapons:[[-.24,0,.7],[.24,0,.7]],cargo:[]},cargo:{engine:[0,0,-1],weapons:[],cargo:[[-.345,.03,-.38],[-.345,.03,.3],[.345,.03,-.38],[.345,.03,.3]]},freighter:{engine:[0,0,-1],weapons:[],cargo:[[-.342,-.032,0],[.342,-.032,0]]}},Y={AutonomousTurret:{asset:"autonomousTurretHull",sectors:G("AutonomousTurret"),radius:.35,port:[.1422,.026,.016],light:[.092,.0442,.101]},ShieldGenerator:{asset:"shieldPlatformHull",sectors:G("ShieldGenerator"),radius:.377,port:[.1988,-.026,.037],light:[-.089,.0201,.165]},Extractor:{asset:"fissileExtractorSector",sectors:G("Extractor"),radius:.371,port:[.1449,-.038,-.008],light:[.011,.2807,.006]},Harvester:{asset:"crystalHarvesterSector",sectors:G("Harvester"),radius:.401,port:[.1278,-.026,.016],light:[.216,.0347,.237]}};function gt(t){return Object.hasOwn(Y,t)}function yt(t){return Y[t]}function ke(t,e,o,a){const n=new U;n.name=t+" assembly",n.scale.setScalar(o),e.add(n);const s=[a(Y[t].asset,n,!0)],r={root:n,dispose(){for(const l of s)l.dispose();n.removeFromParent()}};if(t==="AutonomousTurret"){const l=new U,c=new Q;l.name="Turret swivel",l.position.y=.06,n.add(l),s.push(a("autonomousTurretHead",l,!1)),c.name="Forward muzzle",c.position.set(0,.06669,.28236),l.add(c),r.turretPivot=l,r.muzzle=c}else if(t==="ShieldGenerator"){const l=new U,c=new Q;l.name="Field ring bearing",l.position.y=.0832,n.add(l),s.push(a("shieldFieldEmitter",l,!1)),c.name="Shield field origin",c.position.set(0,.1352,0),l.add(c),r.fieldPivot=l,r.emitter=c}return r}const vt=3,xt=t=>t*2*Math.PI/vt;function Re(t,e,o){const a=xt(e);t.position.set(o*Math.cos(a),0,o*Math.sin(a)),t.rotation.y=-a}const _t={Mine:{asset:"mineHeadframe",radius:.292},Refinery:{asset:"refineryDeck",radius:.29538},Shipyard:{asset:"twinDockSector",radius:.318}},Wt={..._t,Armory:{asset:"twinDockSector",radius:.43},Foundry:{asset:"refineryDeck",radius:.43},Forge:{asset:"shieldPlatformHull",radius:.43},AdvancedWorkshop:{asset:"twinDockSector",radius:.46},Assembler:{asset:"mineHeadframe",radius:.45},Gate:{asset:"gate",radius:A.gate.radius},Artillery:{asset:"artilleryModule",radius:.608}},Fe=t=>gt(t)?yt(t):Wt[t];function Ee(t,e){return e?new b(Math.cos(e.angle)*e.radius,e.height,Math.sin(e.angle)*e.radius):new b(t,0,0)}const jt=t=>new ft().setFromEuler(new ht(-.48,Math.PI/2-t,0,"YXZ")),Nt=new ft().setFromEuler(new ht(-.24,.42,0,"YXZ"));function ze(t,e){return{orientation:t.clone().multiply(jt(e)).multiply(Nt),fill:.52,minimumPixels:150}}const qt={Armory:.76,Foundry:.74,Assembler:.8,Forge:.76,AdvancedWorkshop:.8,Mine:.7,Refinery:.75,Shipyard:.82,Extractor:.72,Artillery:.78,Gate:.86,Harvester:.72,ShieldGenerator:.78};function Be(t,e){return e?.62:qt[t]}const Ut={Armory:.43,Foundry:.43,Assembler:.45,Forge:.43,AdvancedWorkshop:.46,Mine:.297,Refinery:.373,Shipyard:.319,Extractor:.775,Artillery:.608,Gate:A.gate.radius,Harvester:.401,ShieldGenerator:.377};function Le(t,e=!1){const o=t.radius*.17*(e?kt:1),[a,n,s]=t.port,r=Math.hypot(Math.max(Math.abs(a-.106*o),Math.abs(a+1.055*o)),Math.max(Math.abs(n-.311*o),Math.abs(n+.323*o)),Math.abs(s)+.493*o);return{...t,reach:Math.max(t.reach,r)}}function Oe(t,e){return e?e.reach/e.radius:gt(t)?yt(t).radius:Ut[t]}function Te(t,e){const o=.2*e/t.reach,a=new b(o,o*.22,o),n=new b(...t.port).multiply(a).negate();return n.x-=.11*e,n.y-=.01*e,{scale:a,position:n}}function Ie(t,e,o=vt){const a=[];for(let s=0;s<o;s++){const r=xt(s);for(let l=0;l<12;l++)for(const c of[l,l+1]){const i=r+(c/12-.5)*Math.PI/4;a.push(new b(t*Math.cos(i),0,t*Math.sin(i)))}}const n=new Rt(new Ft().setFromPoints(a),new Et({color:e,transparent:!0,opacity:.08}));return n.visible=!1,n}const at=new WeakMap,X=new b,k=new zt,v=new b,F=new b,T=new b,st=new b,ot=new b,it=new b,V=new b,St=new b,$=Math.hypot(1.7,.67);function $t(t){const e=[];for(const{geometry:o,matrix:a}of t){const n=o.getAttribute("position");if(!n)continue;const s=new Float32Array(3*n.count);for(let i=0;i<n.count;i++)X.fromBufferAttribute(n,i).applyMatrix4(a).toArray(s,i*3);const r=o.index?.array,l=o.drawRange.start,c=Math.min(r?.length??n.count,l+o.drawRange.count);for(let i=l;i+2<c;i+=96){const u=Math.min(i+96,c),d=new mt;for(let f=i;f<u;f++)d.expandByPoint(X.fromArray(s,(r?r[f]:f)*3));e.push({xyz:s,indices:r,start:i,end:u,box:d})}}return e}function wt(t,e,o,a){const n=(Math.abs(e.x)<.85?new b(1,0,0):new b(0,0,1)).projectOnPlane(e).normalize();return{at:t.toArray(),face:a,across:n.clone().cross(e).multiplyScalar(o),along:n.multiplyScalar(o),normal:e.clone().multiplyScalar(o)}}function Mt(t,e){const{xyz:o,indices:a}=t;k.a.fromArray(o,(a?a[e]:e)*3),k.b.fromArray(o,(a?a[e+1]:e+1)*3),k.c.fromArray(o,(a?a[e+2]:e+2)*3)}function Zt(t,e,o,a){const n=wt(v.fromArray(e),new b(...a).normalize(),o,-1),s=1e-6;for(const r of[-1.7,0,1.7])for(const l of[-.67,0,.67]){v.fromArray(e).addScaledVector(n.along,r).addScaledVector(n.across,l);let c=!1;for(const i of t)if(!(i.box.clampPoint(v,St).distanceToSquared(v)>s*s)){for(let u=i.start;u+2<i.end;u+=3)if(Mt(i,u),!(k.getNormal(T).dot(n.normal)<.99*o)&&!(k.closestPointToPoint(v,F).distanceToSquared(v)>s*s)){c=!0;break}if(c)break}if(!c)return}return n}function Kt(t,e,o){v.fromArray(e);let a=1/0,n;for(const s of t)if(!(s.box.clampPoint(v,St).distanceToSquared(v)>a))for(let r=s.start;r+2<s.end;r+=3){Mt(s,r);const{a:l,b:c,c:i}=k;if(k.closestPointToPoint(v,F),F.distanceToSquared(v)>=a)continue;T.crossVectors(st.subVectors(c,l),ot.subVectors(i,l));const u=T.length();if(!(u>1e-14))continue;const d=c.distanceTo(i),f=ot.length(),h=st.length(),p=d+f+h,y=u/p,m=Math.min(o,y/($*1.03));k.getBarycoord(F,V);const x=u*Math.min(V.x/d,V.y/f,V.z/h),P=m*$;x<P&&(it.copy(l).multiplyScalar(d).addScaledVector(c,f).addScaledVector(i,h).multiplyScalar(1/p),F.lerp(it,(P-x)/(y-x)));const C=F.distanceToSquared(v)+($*(o-m))**2;C>=a||(a=C,T.divideScalar(u),n=wt(F,T,m,r/3))}return n}function Xt(t,e){const o=t.geometry.getAttribute("position"),a=t.geometry.index,n=new Float32Array(9);for(let s=0;s<3;s++){const r=3*e+s;X.fromBufferAttribute(o,a?a.getX(r):r).applyMatrix4(t.matrix).toArray(n,3*s)}return[{xyz:n,indices:void 0,start:0,end:3,box:new mt().setFromArray(n)}]}function Yt(t,e,o,a,n){let s=at.get(t);s||(s={seats:new WeakMap},at.set(t,s));let r=s.seats.get(e);if(r?.radius!==o||r.facing!==a){const l=n!==void 0?Xt(t[0],n):s.blocks??=$t(t),c=a?Zt(l,e,o,a):Kt(l,e,o);c&&n!==void 0&&(c.face=n),r={radius:o,facing:a,seat:c},s.seats.set(e,r)}return r.seat}function He(t){let e=2166136261;for(let o=0;o<t.length;o++)e=Math.imul(e^t.charCodeAt(o),16777619);return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),e^=e>>>16,(e>>>0)/4294967296*Math.PI*2}function Qt(t,e){const o=t/1.7+e/(2*Math.PI),a=o-Math.floor(o);return 1-.84*(j(.12,.21,a)*(1-j(.34,.47,a)))}function Jt(t,e){return Gt(e??(t==="hostile"?"enemy":t==="neutral"?"neutral":"player"))}const te={...Dt,...bt},ee=t=>bt[t];function De({kind:t,resource:e},o,a,n){return t==="Cargo"?te[e??"Metals"]:t==="Constructor"?ee(a??"Shipyard"):Jt(o,n)}function Ge(t,e,o){return e.some(a=>(!a.mode||a.mode==="model")&&(a.opacity??1)>.99&&a.ref.bodyId!==o&&a.depth<t.depth&&Math.hypot(a.x-t.x,a.y-t.y)<(a.solidRadius??a.radius)*.85)}const Ve=t=>({ink:t,color:new D(t),opacity:1,phase:0});function _e(t,e){t.ink!==e&&(t.ink=e,t.color.set(e))}function ae(){const t=[],e=[],o=[],a=(s,r,l,c)=>{const i=r*.38;for(const[u,d]of[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]])t.push(u,l,d),e.push(c)};a(1.7,.67,-.28,.15),a(1.7,.67,.1,.26),a(1.53,.56,.27,.68),a(1.3,.37,.27,.48),a(1.26,.34,.19,.16),a(1.26,.34,.19,1);for(let s=0;s<4;s++)for(let r=0;r<8;r++){const l=s*8+r,c=s*8+(r+1)%8;o.push(l,c,c+8,l,c+8,l+8)}for(let s=1;s<7;s++)o.push(40,40+s,41+s);const n=new Ht;return n.setAttribute("position",new J(t,3)),n.setAttribute("finish",new J(e,1)),n.setIndex(o),n.instanceCount=0,n}const _=19;class se{constructor(e){this.owner=e,this.mesh.name="navigation-lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}owner;reduced=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;material=new Bt({transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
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
      }`});geometry=ae();mesh=new pt(this.geometry,this.material);buffer;position=new b;linear=new Lt;along=new b;normal=new b;across=new b;count=0;seconds;prepare(){this.reserve(1),this.mesh.visible=this.count>0,this.mesh.parent||this.owner.add(this.mesh)}reserve(e){if(this.buffer&&e<=this.buffer.count)return;const o=Math.max(32,e,(this.buffer?.count??0)*2),a=new Float32Array(o*_);this.buffer&&(a.set(this.buffer.array),this.geometry.dispose()),this.buffer=new Ot(a,_).setUsage(Tt);const n=[["site",3,0],["lensColor",4,3],["strength",1,7],["blink",1,8],["along",3,9],["surfaceNormal",3,12],["across",3,15],["power",1,18]];for(const[s,r,l]of n)this.geometry.setAttribute(s,new It(this.buffer,r,l))}begin(e,o=performance.now()/1e3){this.count=0,e?this.mesh.position.copy(e):this.mesh.position.set(0,0,0),this.seconds=this.reduced?.matches?void 0:o}add(e,o,a,n,s,r=0,l,c=1){if(s<=0)return;this.reserve(this.count+e.points.length);const i=this.buffer.array;this.linear.setFromMatrix4(a);let u;for(const[d,f]of e.points.entries()){const h=Yt(o,f,e.radius,e.facing);if(!h)continue;if(this.position.fromArray(h.at).applyMatrix4(a),this.along.copy(h.along).applyMatrix3(this.linear),this.normal.copy(h.normal).applyMatrix3(this.linear),this.across.copy(h.across).applyMatrix3(this.linear),l){const y=l.normal,m=1.7*Math.abs(y.dot(this.along))+.67*Math.abs(y.dot(this.across))+.28*Math.abs(y.dot(this.normal));if(l.distanceToPoint(this.position)<m)continue}u??=h.at;const p=this.count++*_;this.position.sub(this.mesh.position).toArray(i,p),n.toArray(i,p+3),i[p+6]=e.whiteHighlight??1,i[p+7]=s,i[p+8]=e.steady||this.seconds===void 0?1:Qt(this.seconds,r+d*.48),this.along.toArray(i,p+9),this.normal.toArray(i,p+12),this.across.toArray(i,p+15),i[p+18]=c}return u}end(){this.mesh.visible=this.count>0,this.geometry.instanceCount=this.count,this.count&&this.buffer&&(this.mesh.parent||this.owner.add(this.mesh),this.mesh.updateWorldMatrix(!1,!1),this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*_),this.buffer.needsUpdate=!0)}get visibleLamps(){return this.count}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}function oe(t){const e=t.userData.practicalLamps;if(e?.points?.length)return{...e,steady:!0,color:new D(e.color)}}function We(t,e){const o=new se(e);t.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),n=new tt;return o.begin(),t.traverseVisible(s=>{const r=oe(s);if(r&&s.parent){n.multiplyMatrices(a,s.parent.matrixWorld);const l=s.parent.matrixWorld.clone().invert(),c=[];s.traverseVisible(i=>{i instanceof pt&&c.push({geometry:i.geometry,matrix:new tt().multiplyMatrices(l,i.matrixWorld)})}),o.add(r,c,n,r.color,1,0,void 0,r.intensity)}}),o.end(),o}const q=8,M=64,Z=2*Math.PI;class ie{constructor(e){this.star=e}star;bodies=[];count=0;enabled=!1;sunRadius=1;revision=0;changed=!1;buckets=Array.from({length:M},()=>[]);scores=new Float64Array(q);begin(e,o){if(this.changed=!1,this.enabled=e,this.sunRadius=o,!!this.count){this.count=0;for(const a of this.buckets)a.length=0}}add(e,o,a,n,s,r){if(!this.enabled||!(n>.001))return;e-=this.star.x,o-=this.star.y,a-=this.star.z;const l=e*e+o*o+a*a;if(l<=(this.sunRadius+n)**2)return;const c=this.count++;let i=this.bodies[c];!this.changed&&(!i||i.x!==e||i.y!==o||i.z!==a||i.r!==n||i.owner!==s)&&(this.revision++,this.changed=!0),i?(i.x=e,i.y=o,i.z=a,i.r=n,i.range2=l,i.owner=s,i.kind=r):this.bodies[c]=i={x:e,y:o,z:a,r:n,range2:l,owner:s,kind:r};const u=(Math.atan2(a,e)/Z+.5)*M,d=Math.sqrt(e*e+a*a),f=this.sunRadius+n,h=d<=f?M/2:Math.asin(f/d)*M/Z,p=Math.floor(u-h),y=Math.min(p+M-1,Math.floor(u+h));for(let m=p;m<=y;m++)this.buckets[m+M&M-1].push(c)}visibility(e,o,a,n){if(!this.count)return 1;e-=this.star.x,o-=this.star.y,a-=this.star.z;const s=e*e+o*o+a*a;if(s<=this.sunRadius*this.sunRadius)return 1;const r=Math.floor((Math.atan2(a,e)/Z+.5)*M)&M-1;let l=1;for(const c of this.buckets[r]){const i=this.bodies[c];if(i.owner===n)continue;const u=(e*i.x+o*i.y+a*i.z)/s;if(u<=0||u>=1)continue;const d=Math.max(0,i.range2-u*u*s),f=i.r+this.sunRadius*(1-u);if(d>f*f)continue;const h=(1-u)*(1-u)*s+d;if(h<=i.r*i.r)continue;const p=Math.asin(this.sunRadius/Math.sqrt(s)),y=Math.asin(Math.min(.9999,i.r/Math.sqrt(h))),m=Math.asin(Math.min(1,Math.sqrt(d/h)));if(l=Math.min(l,dt(p,y,m)),l<=0)break}return l}select(e,o,a,n,s,r){e-=this.star.x,o-=this.star.y,a-=this.star.z;const l=e*e+o*o+a*a,c=Math.sqrt(l);let i=0;if(!this.count||c<=0)return i;for(let u=0;u<this.count;u++){const d=this.bodies[u];if(d.owner===s)continue;const f=(e*d.x+o*d.y+a*d.z)/l;if(f<=0||(f-1)*c>n)continue;const h=Math.min(1,f),p=d.r+this.sunRadius*(1-h)+h*n;if(d.range2-f*f*l>p*p)continue;const y=d.r/Math.max(.001,d.r*.08,(1-f)*c-n);if(i===r.length&&y<=this.scores[i-1])continue;let m=Math.min(i,r.length-1);for(;m>0&&y>this.scores[m-1];)r[m].copy(r[m-1]),this.scores[m]=this.scores[m-1],m--;this.scores[m]=y,r[m].set(d.x+this.star.x,d.y+this.star.y,d.z+this.star.z,d.r),i=Math.min(r.length,i+1)}return i}}function je(){return{uNearbyCount:{value:0},uNearby:{value:Array.from({length:q},()=>new O)}}}const ne=`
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
}`,Ne=`
uniform vec4 uPlanets[${N}];
uniform int uShadowCount, uReceiver;
uniform float uStarRadius;
#ifdef RECEIVER_CULLING
uniform int uCasterMask, uNearbyCount;
uniform vec4 uNearby[${q}];
#endif
${ne}
float sunlight(vec3 point, vec3 sun) {
  if(uShadowCount==0) return 1.;
  #ifdef RECEIVER_CULLING
    if(uCasterMask==0 && uNearbyCount==0) return 1.;
  #endif
  float visible=1.;
  for(int i=0;i<${N};i++) {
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
}`,qe=`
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
}`,re=new D(.72,.86,1);function Ue(t,e){return{uStar:{value:t},uBeamStart:{value:new O},uBeamEnd:{value:new b},uBeamTint:{value:new D},uBlast:{value:new O},uBlastTint:{value:re.clone()},uBounceBody:{value:new O},uBounceColor:{value:new D},occupiedBodies:{value:new Set},secondary:{value:new ie(t)},uStarlight:{value:e},uStarRadius:{value:1},uShadowCount:{value:0},uPlanets:{value:Array.from({length:N},()=>new O)}}}function $e(t,e,o,a,n){const s=t.uStar.value,r=e-s.x,l=o-s.y,c=a-s.z,i=Math.max(1e-12,r*r+l*l+c*c),u=Math.max(n,t.uStarRadius.value);let d=0;for(let f=0;f<t.uShadowCount.value;f++){const h=t.uPlanets.value[f];if(h.w<=0)continue;const p=h.x-s.x,y=h.y-s.y,m=h.z-s.z,x=Math.max(0,Math.min(1,(p*r+y*l+m*c)/i)),P=p-x*r,C=y-x*l,E=m-x*c;P*P+C*C+E*E<=(u+h.w)**2&&(d|=1<<f)}return d}const W=new b,K=new b;function Ze(t,e,o){W.copy(e.uStar.value).sub(t);const a=W.length();if(a<=e.uStarRadius.value)return 1;W.multiplyScalar(1/a);const n=e.uStarRadius.value/a;let s=1;for(let r=0;r<e.uShadowCount.value;r++){const l=e.uPlanets.value[r];if(!l.w)continue;K.set(l.x-t.x,l.y-t.y,l.z-t.z);const c=K.dot(W);if(c<=0||c>=a)continue;const i=K.lengthSq(),u=Math.max(0,i-c*c);if(u>=2*(n*n*i+l.w*l.w))continue;const d=Math.sqrt(i),f=Math.min(.9999,l.w/d),h=Math.sqrt(u/i);h<n+f&&(s=Math.min(s,dt(Math.asin(n),Math.asin(f),Math.asin(Math.min(1,h)))))}return!s||!e.uShadowCount.value?s:Math.min(s,e.secondary.value.visibility(t.x,t.y,t.z,o))}const Ke=`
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
  for(int p=0;p<${N};p++) {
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
`,I={Armory:"Armory",Foundry:"Workshop",Assembler:"Forge",Forge:"Fabricator",AdvancedWorkshop:"Assembler"},le={WeaponsSystems:"Weapons",EnergyShields:"Kinetic Shields",EnergyFieldModules:"Energy Shields",GateScramblers:"Gate Scramblers",PlasmaModules:"Plasma Modules",...I,ShieldGenerator:"Shield Generator",Mine:"Mine",Refinery:"Refinery",Shipyard:"Shipyard",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo",Constructor:"Construction ship"},Xe=t=>le[t]??t,ce={Star:"Stars",Planet:"Planets",Moon:"Moons",Armory:"Armories",Foundry:`${I.Foundry}s`,Assembler:`${I.Assembler}s`,Forge:`${I.Forge}s`,AdvancedWorkshop:`${I.AdvancedWorkshop}s`,Shipyard:"Shipyards",Mine:"Mines",Refinery:"Refineries",Harvester:"Harvesters",Gate:"Gates",ShieldGenerator:"Shield generators",Extractor:"Extractors",Artillery:"Artillery",Fighter:"Fighter",Capital:"Capital",Cargo:"Cargo shuttle",Freighter:"FTL freighters",Constructor:"Construction ships"},nt={model:"3D model",icon:"Icon",light:"Point of light",hidden:"Hidden"};function ue(t,e){return e==="light"&&(t==="Planet"||t==="Moon")?"icon":e}const rt={systems:"Distance between systems",orbits:"Distance between planets",moonOrbits:"Moon orbital distance",naturalRings:"Natural ring width",starSpin:"Stellar rotation",planetSpin:"Planetary rotation",planetOrbit:"Planetary orbits",moonSpin:"Lunar rotation",moonOrbit:"Lunar orbits",drive:"FTL trail size",effects:"Combat effect size"},Ye="hostile-takeover.visual-scale.v1",S=(t=1,e=t)=>({near:t,far:e}),g=(t,e,o,a=1)=>({near:1,far:a,minimum:t,threshold:e,fallback:o});function de(){return{overrides:{},objects:{Star:g(7,7,"light"),Planet:g(2,2.5,"icon"),Moon:g(2,1.8,"icon"),Shipyard:g(15,20,"icon"),Mine:g(12,16,"icon"),Refinery:g(12,16,"icon"),Harvester:g(12,16,"icon"),Armory:g(12,16,"icon"),Foundry:g(12,16,"icon"),Assembler:g(12,16,"icon"),Forge:g(12,16,"icon"),AdvancedWorkshop:g(12,16,"icon"),Gate:g(12,16,"icon"),ShieldGenerator:g(12,16,"icon"),Extractor:g(12,16,"icon"),Artillery:g(12,16,"icon"),Fighter:g(2,4,"light",.55),Capital:g(9,12,"icon",.8),Cargo:g(2,4,"light",.6),Freighter:g(9,11,"icon",.7),Constructor:g(8,9,"icon",.75)},curves:{systems:S(),orbits:S(1,.85),moonOrbits:S(),naturalRings:S(),starSpin:S(),planetSpin:S(),planetOrbit:S(),moonSpin:S(),moonOrbit:S(),drive:S(1,.55),effects:S(1,.6)}}}const H=["starSpin","planetSpin","planetOrbit","moonSpin","moonOrbit"],Qe={starSpin:16,planetSpin:24,planetOrbit:16,moonSpin:480,moonOrbit:480},lt=t=>H.includes(t)?[0,8]:t==="drive"||t==="effects"?[0,4]:t==="naturalRings"?[.75,2]:[.35,3],ct=[.15,4],ut=[0,40],Je=t=>j(270,1800,t),At=(t,e)=>t.near+(t.far-t.near)*e,w=t=>t&&typeof t=="object"?t:{},L=(t,e,[o,a])=>typeof t=="number"&&Number.isFinite(t)?Math.min(a,Math.max(o,t)):e;function ta(t){const e=de(),o=w(t);for(const a of Object.keys(ce)){const n=w(w(o.objects)[a]),s=e.objects[a];for(const r of["near","far"])s[r]=L(n[r],s[r],ct);for(const r of["minimum","threshold"])s[r]=L(n[r],s[r],ut);typeof n.fallback=="string"&&Object.hasOwn(nt,n.fallback)&&(s.fallback=ue(a,n.fallback))}for(const a of Object.keys(rt)){const n=w(w(o.curves)[a]);for(const s of["near","far"])e.curves[a][s]=L(n[s],e.curves[a][s],lt(a))}for(const[a,n]of Object.entries(w(o.overrides))){if(!a.startsWith("view/")||a.length>550)continue;const s=w(n),r=w(s.object),l={};for(const c of["near","far","minimum","threshold"]){const i=r[c];typeof i=="number"&&Number.isFinite(i)&&((l.object??={})[c]=L(i,1,c==="near"||c==="far"?ct:ut))}typeof r.fallback=="string"&&Object.hasOwn(nt,r.fallback)&&((l.object??={}).fallback=r.fallback);for(const c of Object.keys(rt)){const i=w(w(s.curves)[c]);for(const u of["near","far"]){const d=i[u];typeof d=="number"&&Number.isFinite(d)&&(((l.curves??={})[c]??={})[u]=L(d,1,lt(c)))}}(l.object||l.curves)&&(e.overrides[a]=l)}return e}function ea(t){return t.kind==="Cargo"&&t.mode==="ftl"?"Freighter":t.kind}function Pt(t,e){const o=Math.min(1,t.near);return o+(Math.min(1,t.far)-o)*e}function fe(t,e){return t.fallback==="model"?t.minimum:e?7.5:4.5}function aa(t,e,o,a,n){const s=e*Pt(t,o),r=2*s/a,l=r<t.threshold?t.fallback:"model",c=l==="hidden"?0:Math.max(r,fe(t,n)),i=l==="icon"||l==="light"?{kind:l,radius:c/2,opacity:1}:void 0;return{mode:l,radius:s,naturalPixels:r,pixels:c,signal:i}}const sa=t=>t.mode==="model"?(1-(t.signal?.opacity??0))*(t.visibility??1):0;function he(t,e){return e===1||t.mode==="hidden"?t:e===0?{mode:"hidden",radius:t.radius,pixels:0,signal:void 0}:{...t,visibility:e,pixels:t.pixels*e,signal:t.signal&&{...t.signal,radius:t.signal.radius*e}}}function oa(t,e,o,a,n,s=!1){const r=e*(s?Pt(t,o):At(t,o)),l=2*r/a;let c=l<t.threshold?t.fallback:"model";if(c==="hidden"||n?.visibility===0)return{mode:"hidden",radius:r,pixels:0,signal:void 0};let i=Math.max(t.minimum,l),u;if(t.threshold>0&&(t.fallback==="icon"||t.fallback==="light")){const f=n?.tacticalRadius??0,h=Math.max(t.threshold,2*f),p=h+Math.max(4,h*.65),y=j(h,p,l),m=Math.max(n?.detail??1,n?.resolveHull?y:0),x=1-y*m;if(x>0){const P=Math.max(t.minimum,Math.min(l,t.threshold))/2,C=Math.min(1,P),E=Math.max(f,C+(P-C)*m);u={kind:n&&m<1&&E<=1.25?"light":t.fallback,opacity:x,radius:E,...f>1.25&&{tactical:!0}},n&&x===1&&(c=u.kind,i=2*E)}}const d=Math.max(r,t.minimum*a/2);return he({mode:c,signal:u,naturalPixels:l,radius:c==="model"&&!s?d+(r-d)*(u?.opacity??0):r,pixels:i},n?.visibility??1)}class ia{days=0;pace=1;orbitPace=1;clocks=Object.fromEntries(H.map(e=>[e,{days:0,rate:1}]));individual=new Map;reset(){this.days=0,this.pace=this.orbitPace=1,this.individual.clear();for(const e of Object.values(this.clocks))e.days=0,e.rate=1}update(e,o,a,n={},s,r=1){e<this.days&&this.reset();const l=e-this.days;if(l>0){const i=s===void 0?1:Math.max(0,Math.min(s,.25))/l;this.pace=Math.min(1,i),this.orbitPace=Math.min(1,i*r)}const c=(i,u)=>(i==="planetOrbit"?this.orbitPace:this.pace)*At(u,o);for(const[i,u]of Object.entries(n))if(u.curves)for(const d of H){if(!u.curves[d])continue;let f=this.individual.get(i);f||this.individual.set(i,f={}),f[d]??={...this.clocks[d]}}for(const[i,u]of this.individual)for(const d of H){const f=u[d];if(!f)continue;const h=n[i]?.curves?.[d];f.rate=c(d,h?{...a[d],...h}:a[d]),f.days+=l*f.rate}for(const i of H){const u=this.clocks[i];u.rate=c(i,a[i]),u.days+=l*u.rate}this.days=e}get hasIndividualClocks(){return this.individual.size>0}sample(e,o,a){const n=a&&this.individual.get(a)?.[e]||this.clocks[e];return n.days+(o-this.days)*n.rate}}const na={orbits:"Planet",moonOrbits:"Moon",naturalRings:"Planet",starSpin:"Star",planetSpin:"Planet",planetOrbit:"Planet",moonSpin:"Moon",moonOrbit:"Moon"};export{ke as $,A,rt as B,nt as C,ue as D,ct as E,I as F,we as G,ut as H,lt as I,ta as J,ze as K,ne as L,Ke as M,Ne as N,qe as O,ve as P,je as Q,ia as R,B as S,Qe as T,oa as U,Ye as V,xe as W,xt as X,Be as Y,vt as Z,yt as _,We as a,Se as a0,Vt as a1,Ve as a2,ee as a3,gt as a4,Ae as a5,Yt as a6,Pe as a7,oe as a8,se as a9,Ce as aa,te as ab,Ie as ac,Fe as ad,Te as ae,Le as af,Ge as b,Me as c,Oe as d,He as e,_e as f,De as g,re as h,Ee as i,jt as j,Xe as k,Jt as l,sa as m,Ue as n,Ze as o,Re as p,At as q,he as r,ea as s,aa as t,$e as u,de as v,na as w,ce as x,H as y,Je as z};
