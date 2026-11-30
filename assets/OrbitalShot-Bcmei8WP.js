import{c as I,V as P,d as qe,K as ze,a8 as Ue,a9 as Ce,aa as _e,S as re,A as Ve,ab as Ae,ac as je,ad as xe,ae as Ee,af as Le,Q as Z,b as Be,k as se,M as J,a6 as ce,s as we,G as ge,a as ye,a2 as he,ag as be,W as le,ah as ke,q as We,O as Oe,i as Ie,F as Me,o as Re,C as Ne,Z as Ge,ai as Qe,aj as Xe,U as Ye,$ as $e,ak as Se,al as He,P as Ze,a3 as Je}from"./three-5RyaB4uh.js";import{aM as Ke,b5 as et,b6 as tt,i as at}from"./orbitalAssembly-DNROQvyo.js";import{ap as rt,a9 as nt,bt as ot,bc as st,bd as it,bu as lt,be as ct,bf as ut,bb as dt,bh as pt,al as ft,bg as mt,Q as ht,ag as vt,j as gt,X as yt,ai as xt,ad as wt,ae as bt,ab as Mt,af as St,b9 as Dt,ba as zt,b5 as Ct}from"./asteroidSurface-BLZJHGGJ.js";import{a6 as De}from"./rules-BVknCEbC.js";import{c as ue,b as At,t as kt}from"./game-DIkTgNqX.js";import{r as Fe}from"./modelUrl-CNKPxCoY.js";import"./productionCosts-D3Rgogo5.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function Rt(e,t,c,o){const a=e.dot(c);if(a<=0)return 1;const r=e.lengthSq(),v=Math.asin(Math.min(1,t/Math.sqrt(r))),p=Math.sqrt(Math.max(0,r-a*a));return Ke(o,v,Math.atan2(p,a))}function Ft(e,t,c,o,a){e.updateWorldMatrix(!0,!0);const r=new P,v=new Set;e.traverseVisible(p=>{if(!(p instanceof I))return;const s=p.geometry.getAttribute("position"),m=new Uint8Array(s.count);for(let g=0;g<m.length;g++)r.fromBufferAttribute(s,g).applyMatrix4(p.matrixWorld),r.subVectors(t,r),m[g]=Math.round(255*Rt(r,c,o,a));p.geometry.setAttribute("solarExposure",new qe(m,1,!0));for(const g of Array.isArray(p.material)?p.material:[p.material])g instanceof ze&&v.add(g)});for(const p of v)p.onBeforeCompile=s=>{s.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),s.fragmentShader=`varying float vSolarExposure;
`+s.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},p.needsUpdate=!0}function Tt(e,t,c,o,a,r,v){const p=new Ue(64,{type:Ce}),s=new _e(r,v,p),m=t.background,g=t.backgroundIntensity,h=new Map;try{t.background=a,t.backgroundIntensity=.8,s.position.copy(o),s.update(e,t),c.traverse(n=>{if(n instanceof I)for(const D of Array.isArray(n.material)?n.material:[n.material])D instanceof ze&&h.set(D,D.envMap)});for(const n of h.keys())n.envMap=p.texture,n.needsUpdate=!0}catch(n){throw p.dispose(),n}finally{t.background=m,t.backgroundIntensity=g}return()=>{for(const[n,D]of h)n.envMap=D,n.needsUpdate=!0;p.dispose()}}function Pt(e,t,c,o){const r=new re({uniforms:{radius:{value:6},field:{value:t},light:{value:c},phase:{value:o%4093/71}},vertexShader:`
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
      }`,side:Ae,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ve}),v=new I(e,r);return v.frustumCulled=!1,v.renderOrder=-2,v}function qt(e,t,c){const o=new re({uniforms:{surface:{value:1/t},density:{value:c}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Ae,blending:Le,blendSrc:xe,blendDst:Ee,blendSrcAlpha:xe,blendDstAlpha:je}),a=new I(e,o);return a.renderOrder=0,a}const fe=40,me=2.73,Ut=new P(0,0,-1),ve=new P(0,1,0),_t=new P(0,0,1);function Vt(e,t){const{semilatus:c,eccentricity:o,node:a,inclination:r,anomaly:v}=e.orbit,p=new P(Math.cos(a),0,-Math.sin(a)),s=new P(-Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),m=new P().crossVectors(p,s),g=p.clone().multiplyScalar(Math.cos(v)).addScaledVector(s,Math.sin(v)),h=new P().crossVectors(m,g),n=fe*c/(1+o*Math.cos(v)),D=g.clone().multiplyScalar(n),u=Math.asin(fe/n),i=u+e.solarClearance,l=g.clone().multiplyScalar(-Math.cos(i)).addScaledVector(m,Math.sin(i)*Math.cos(e.solarBearing)).addScaledVector(h,Math.sin(i)*Math.sin(e.solarBearing)),b=J.clamp((1.3-t)/.7,0,1),S=Math.tan(u)/(e.radius*(1-.22*b))*Math.max(1,.52/t),q=e.planetX*(1-.63*b),A=e.planetY-.05*b,z=new P(q*t*S,A*S,-1).normalize(),F=new Z().setFromRotationMatrix(new Be().makeBasis(h,m,g)).multiply(new Z().setFromAxisAngle(_t,e.northAngle)).multiply(new Z().setFromUnitVectors(z,Ut)),x=F.clone().invert(),y=D.clone().negate().applyQuaternion(x),k=l.clone().applyQuaternion(x),_=new se(-k.x/(k.z*S*t),-k.y/(k.z*S)),B=x.clone().multiply(new Z().setFromAxisAngle(ve,e.rotationPhase)),w=me/(e.size*(1-.52*b)*S),T=new P(e.heroX*(1-.26*b)*t*S,(e.heroY+.4*b)*S,-1).multiplyScalar(w),f=1.36*me+w*Math.tan(e.solarRadius)+.36;if(T.clone().cross(k).lengthSq()<f*f){const U=T.x*k.x+T.z*k.z,d=1-k.y*k.y,M=T.x*T.x+T.z*T.z-U*U-f*f;T.y=(U*k.y+Math.sqrt(Math.max(0,(U*k.y)**2-d*M)))/d}return{observer:D,sunDirection:l,limbAngle:u,sensorToWorld:F,planet:y,light:k,sunNdc:_,bodyAttitude:B,gate:T,gateDepth:w,gateRadius:me,planetaryRadius:fe,lens:S}}function jt(e,t){const c=e.clone().normalize().negate(),o=new P(1,0,0).addScaledVector(c,-c.x).normalize(),a=c.clone().cross(o),r=o.multiplyScalar(Math.cos(t.ringRoll)).addScaledVector(a,Math.sin(t.ringRoll)),v=t.angle===0?1:-1,p=c.clone().cross(r).multiplyScalar(v*Math.sqrt(1-t.ringOpening**2)).addScaledVector(c,t.ringOpening);return new Z().setFromUnitVectors(ve,p).multiply(new Z().setFromAxisAngle(ve,t.rotationPhase))}function Et(e,t){const c=rt("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),o=De[((t.seed>>>4)+t.angle)%De.length],a=c.systems.flatMap(w=>w.planets.map((T,f)=>({system:w,data:T,index:f}))),r=a.filter(w=>!!w.data.appearance.rings===t.preferRings),v=r.filter(w=>w.data.kind===o),p=v.length?v:r.length?r:a,{system:s,data:m,index:g}=p[t.seed%p.length],h=new nt(new ot(s)),n=st(),D=new it(n,void 0,Math.min(lt,e.capabilities.maxTextureSize)),u=new ct(n);D.bake(e,{kind:m.kind,seed:m.appearance.seed});const i=new ce(2,2),l=new we(1,48,32),b={value:0},S=new ut(s.star,l,i,n,h.light.uStarlight.value,u.medium,void 0,b),q=Pt(l,n,S.color,t.seed);S.group.add(q),u.setStars([{data:s,frame:h,position:h.origin,star:{color:h.light.uStarlight.value,luminosity:S.luminosity}}]);const A=new ge,z=new we(1,128,72),F=dt(),x={value:0};A.add(S.group);const y=pt(m,h,A,g,{sphere:z,moonSphere:z,medium:u.medium,surfaces:D,noise:n,clouds:x,activity:b,detailSwitches:{value:new ye(1,1,1,1)},fineSurfaceLight:{value:!0}}),k={uStar:{value:new P},uStarRadius:{value:0}};for(const w of[y.surface,y.clouds,y.atmosphere,y.rings])w&&Object.assign(w.material.uniforms,k);y.orbit.visible=!1;for(const w of y.moons)w.mesh.visible=!1;y.surface.material.uniforms.uSurfaceDetail.value=1,y.surface.material.transparent=!1,y.clouds&&(y.clouds.visible=!0,y.clouds.material.uniforms.uOpacity.value=1);const _=y.atmosphere&&qt(z,y.atmosphere.scale.x,m.appearance.atmosphere);_&&y.atmosphere.add(_);const B=new P(0,1,0);return{group:A,world:c,home:s,planet:y,star:S.group,starlight:h.light.uStarlight.value,layout(w,T,f,U,d){const M=d*f.projectionMatrix.elements[5]*w.planetaryRadius/w.planet.length();mt(y,F,M,d),h.origin.copy(T),S.group.position.copy(T);const R=T.length()*Math.tan(t.solarRadius);S.photograph(R,10),h.light.uStarRadius.value=R;const C=1e5*w.planetaryRadius;k.uStar.value.copy(w.light).multiplyScalar(C),k.uStarRadius.value=C*Math.sin(t.solarRadius),h.light.uShadowCount.value=s.planets.length,h.light.uPlanets.value[g].set(w.planet.x,w.planet.y,w.planet.z,w.planetaryRadius);const j=y.rings?jt(w.planet,t):w.bodyAttitude;return y.rings&&(y.rings.material.uniforms.uCasterMask.value=1<<g),y.surface.material.uniforms.uRingNormal.value.copy(B).applyQuaternion(j),y.root.position.copy(w.planet),y.root.scale.setScalar(w.planetaryRadius),y.tilt.quaternion.copy(j),f.updateMatrixWorld(),u.background(e,f,!0,!0,!0,!1,{width:U,height:d})},dispose(){ft(y),_?.material.dispose(),q.material.dispose(),S.dispose(),i.dispose(),l.dispose(),z.dispose(),F.dispose(),u.dispose(),D.dispose(),n.dispose()}}}function Lt(e,t,c,o){return new re({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new se},solarDisk:{value:new ye},solarFront:{value:0},nearClip:{value:t},farClip:{value:c},focus:{value:o}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`})}const Bt=["Metals","Volatiles","Fissiles","Crystals"];function Wt(e,t,c,o,a,r,v,p){const s=Fe(c),m=e.world.systems.filter(V=>V.id!==t.id),g=m[Math.floor(s()*m.length)],[h,n]=s()<.5?[t,g]:[g,t],D=h.planets[Math.floor(s()*h.planets.length)],u=n.planets[Math.floor(s()*n.planets.length)],i=ht(e,h.id,n.id,e.local(h.id).berth(D.id),e.local(n.id).berth(u.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),l=Bt.filter(V=>(D.resources[V]??0)>0),b=v?"kit":l.length&&s()>.14?l[Math.floor(s()*l.length)]:"empty",S=V=>new P().fromArray(gt(e,i,V)),q=i.ftlEnd-i.ftlStart,A=i.ftlStart+q*(.35+.28*s()),z=S(A),F=Math.min(q*.43,6+s()*12),x=S(A-F*.5),k=S(A+F*.5).sub(x),_=Math.max(r.gateDepth+8,23),B=[[_,_+7],[55,82],[155,249],[_+9,53],[94,141]],[w,T]=B[o],f=J.lerp(w,T,s()),U=s()<.5?-1:1,d=J.degToRad((s()<.55?p.convoyAngle:p.crossingAngle)+(s()-.5)*28),M=(.13+.62*s())*(s()<.5?-1:1),R=new P(U*Math.cos(d),U*Math.sin(d),M).normalize(),C=Math.sqrt(48*f)*r.lens*(1.25+.7*s())/Math.max(.001,k.length()),j=new Z().setFromUnitVectors(k.normalize(),R),G=(s()-.5)*1.55,Q=o===0?.13+.62*s():-.22+1.04*s(),N=new P(G*f*r.lens*a,Q*f*r.lens,-f),L=N.clone().addScaledVector(R,r.planet.clone().sub(N).dot(R)).sub(r.planet),E=r.planetaryRadius*1.1;L.length()<E&&N.addScaledVector(L.clone().normalize(),E-L.length());const $=V=>S(V).sub(z).multiplyScalar(C).applyQuaternion(j).add(N),O=q/64;let H=A,K=A;for(let V=0;V<=64;V++){const ee=i.ftlStart+V*O,Y=$(ee),te=-Y.z*r.lens;-Y.z>1&&Math.abs(Y.x)<1.35*a*te&&Math.abs(Y.y)<1.35*te&&(H=Math.min(H,ee),K=Math.max(K,ee))}const ie=Math.max(i.start,H-O-2),oe=Math.min(i.end,K+O+vt.trailSeconds*2);return{journey:i,position:$,centerTime:A,load:b,depth:f,entry:ie,exit:oe,wait:1+s()*5}}function Ot(e){let t=0,c=e(0),o=-c.centerTime,a=0;return r=>{for(r<a&&(t=0,c=e(0),o=-c.centerTime),a=r;r>=o+c.exit+c.wait;){const v=o+c.exit+c.wait;c=e(++t),o=v-c.entry}return{mission:c,at:r-o}}}const It=new P(0,0,1);function Nt(e,t,c,o,a,r){const v=new yt(e),p=new ge,s=Fe(c.seed^118860577),m=3+Math.floor(s()*3),g=Array.from({length:m},(h,n)=>{const D=n===1&&s()<.72||n>2&&s()<.3,u=D?"builder":"freighter",i=o.children.filter(f=>f.userData.role===u);if(!i.length)throw Error("No flight model for "+u);const l=i[Math.floor(s()*i.length)].clone(!0),b=new Map;function S(f){let U=b.get(f);return U||(U=f.clone(),b.set(f,U)),U}l.traverse(f=>{f instanceof I&&(f.material=Array.isArray(f.material)?f.material.map(S):S(f.material))});let q=-1;const A=D?.91:1.1;l.scale.setScalar(A);const z=new P().fromArray(l.userData.stern),F=l.children.filter(f=>f.userData.manifest),x=new xt(16777215);p.add(l,x.root);const y=(c.seed^Math.imul(n+1,73244475))>>>0,k=Ot(f=>Wt(v,t,y+Math.imul(f,2654435769)>>>0,n,r,a,D,c)),_=new P,B=new P;function w(f,U,d){const{mission:M,at:R}=k(f),{journey:C,position:j}=M;if(l.visible=x.root.visible=R>=M.entry&&R<M.exit,!l.visible)return;for(const O of F)O.visible=O.userData.manifest===M.load;l.position.copy(j(R)),B.copy(j(R+.07)).sub(j(R-.07)).normalize(),B.lengthSq()>0&&l.quaternion.setFromUnitVectors(It,B),_.copy(z).multiplyScalar(A).applyQuaternion(l.quaternion).add(l.position);const G=wt(C),Q=R>=C.ftlStart&&R<G,N=bt(C,R,j,G),ne=-l.position.z,L=d*U.projectionMatrix.elements[5]*A/(2*Math.max(U.near,ne)),E=J.smoothstep(R,M.entry,M.entry+1.2)*(1-J.smoothstep(R,M.exit-2,M.exit));if(E!==q){for(const[O,H]of b)H.opacity=O.opacity*E;q=E}const $=J.clamp(.3+L*.085,.35,1)*E;x.setColor(Mt[M.load]),x.update(_,N,U,d,Q?St(C,R):0,1,L,l.quaternion,R,Q,l.position,$)}function T(){x.dispose();for(const f of b.values())f.dispose()}return{draw:w,dispose:T}});return{group:p,draw(h,n,D){for(const u of g)u.draw(h,n,D)},dispose(){for(const h of g)h.dispose();p.clear()}}}function Gt(e,t,c,o,a,r,v,p,s){const m=new he(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:be,magFilter:be,generateMipmaps:!1}),g=new ce(2,2),h=new re({uniforms:{body:{value:t.depthTexture},rocks:{value:c.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),n=new le;n.add(new I(g,h));try{e.setRenderTarget(m),e.render(n,new ke)}finally{e.setRenderTarget(null),g.dispose(),h.dispose()}const D=o.rings,u=o.data.appearance.rings,i=D?.material.uniforms.uRingMap.value.clone();i&&(i.needsUpdate=!0);const l=o.root.scale.x,b=new ye,S={filmedDepth:{value:m.texture},plateShift:{value:b},bufferSize:{value:new se},shotLens:{value:new se(p*r/v,p)},ringPos:{value:o.root.position},ringNormal:{value:new P(0,1,0).applyQuaternion(o.tilt.quaternion)},bandMap:{value:i??m.texture},band:{value:new P((u?.innerRadius??0)*l,(u?.outerRadius??0)*l,u?.opacity??0)},clipDistance:{value:new se}},q=`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${At};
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
    }`;return{bind(A,z){S.clipDistance.value.set(z.near,z.far);const F=new Set;A.traverse(x=>{if(x instanceof I||x instanceof We)for(const y of Array.isArray(x.material)?x.material:[x.material])F.add(y)});for(const x of F)x.transparent=!0,x.onBeforeCompile=y=>{Object.assign(y.uniforms,S),y.fragmentShader=q+`
`+y.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},x.needsUpdate=!0;e.getDrawingBufferSize(S.bufferSize.value)},move(A,z){const F=a*(1/ue-1/s),x=a*(1/ue-1/69);b.set(A*F/r,z*F/v,A*x/r,z*x/v)},dispose(){i?.dispose(),m.dispose()}}}function Qt(e,t,c){const o=new ge,a=new re({uniforms:{sun:{value:t},starlight:{value:c},planet:{value:new P}},vertexShader:`
      ${Dt}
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
    }`}),r=new Oe,v=zt.map((p,s)=>{const m=new Ie;m.setAttribute("position",new Me(p.positions,3)),m.setIndex(p.indices),m.setAttribute("normal",new Me(p.normals,3));const g=12,h=new Re(m,a,g);h.frustumCulled=!1;const n=Array.from({length:g},(D,u)=>{const i=e.random()*2.34-1.17,l=37+e.random()*60,b=u===0?.043+e.random()*.031:u<4?.012+.018*e.random():.004+.01*e.random()**2;return h.setColorAt(u,new Ne().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:i,y:.04-i*e.side*.24+(e.random()-.5)*(.4+.15*s),depth:l,size:b,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return o.add(h),{mesh:h,pieces:n}});return{group:o,layout(p,s,m,g,h,n){a.uniforms.planet.value.copy(n);for(const{mesh:D,pieces:u}of v)u.forEach((i,l)=>{const b=Math.hypot((i.x-g)*m,i.y-h)<.07+i.size;p(i.x,b?i.y-.16-i.size:i.y,i.depth,r.position),r.scale.setScalar(i.size*i.depth*s),r.rotation.set(i.rx,i.ry,i.rz),r.updateMatrix(),D.setMatrixAt(l,r.matrix)}),D.instanceMatrix.needsUpdate=!0}}}async function Xt(e,t){const c=await fetch(e,{signal:t});if(!c.ok)throw Error("Cinematic asset unavailable: "+e);return c}function ae(e){const t=new Set,c=new Set,o=new Set;e.traverse(a=>{if(a instanceof Re&&a.dispose(),a instanceof I||a instanceof Ze){t.add(a.geometry);for(const r of Array.isArray(a.material)?a.material:[a.material])c.add(r)}});for(const a of c){for(const r of Object.values(a))r instanceof Je&&o.add(r);a.dispose()}for(const a of t)a.dispose();for(const a of o)a.dispose(),a.source.data instanceof ImageBitmap&&a.source.data.close()}async function ra(e,t,c,o,a){const r=[],v=[],p=()=>{for(;v.length;)v.pop()()},s=()=>{for(p();r.length;)r.pop()()};a.addEventListener("abort",s,{once:!0});function m(g,h,n=r){return a.aborted&&(h(g),a.throwIfAborted()),n.push(()=>h(g)),g}try{const g=new et().setMeshoptDecoder(tt);async function h(d){const M=await Xt(d,a),R=await g.parseAsync(await M.arrayBuffer(),new URL(".",d).href);return m(R.scene,ae)}const[n,D]=await Promise.all([h(t),h(c)]);a.throwIfAborted();const u=m(new Ge({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),d=>{d.dispose(),d.forceContextLoss()});if(!u.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");u.shadowMap.autoUpdate=!1,u.shadowMap.type=Qe,u.toneMapping=Xe,u.toneMappingExposure=1.03;const i=m(new le,d=>{d.remove(n),ae(d)}),l=new Ye(40,1,1,550);let b=1;const S=(d,M,R,C)=>C.set(d*R*b*l.aspect,M*R*b,-R),q=new P,A=new P,z=new $e(16777215,5.1);i.add(z),z.castShadow=!0,z.shadow.autoUpdate=!1,z.target=n,Object.assign(z.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),z.shadow.camera.updateProjectionMatrix(),z.shadow.mapSize.set(1024,1024),z.shadow.normalBias=.007,r.push(()=>z.shadow.dispose()),n.traverse(d=>{d instanceof I&&(d.castShadow=!0,d.receiveShadow=!0)});for(const d of n.children)d.visible=[o.frame,o.emitter,o.service].includes(d.userData.choice);n.rotation.set(o.pitch,o.yaw,o.roll,"ZXY"),i.add(n);const F=m(new le,ae,v),x=m(Et(u,o),d=>{F.remove(d.group),d.dispose()},v);F.add(x.group),z.color.copy(x.starlight);const y=m(new Ct,d=>{F.remove(d.group,d.dust),d.dispose()},v);y.group.rotation.y=o.orbit.node,F.add(y.group,y.dust);const k=Qt(o,A,x.starlight);i.add(k.group);const _=m(new he(1,1,{type:Ce,samples:Math.min(2,u.capabilities.maxSamples),depthTexture:new Se(1,1)}),d=>d.dispose(),v),B=m(new le,ae,v),w=new ke,T=Lt(_,l.near,l.far,13);B.add(new I(new ce(2,2),T));const f=new I(new ce(2,2),new re({uniforms:{depthMap:{value:_.depthTexture}},colorWrite:!1,depthFunc:He,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));f.frustumCulled=!1,f.renderOrder=-1e3,i.add(f),v.push(()=>{i.remove(k.group,f),ae(k.group),ae(f)});async function U({width:d,height:M,density:R}){l.aspect=d/M;const C=Vt(o,l.aspect);b=C.lens,l.fov=J.radToDeg(2*Math.atan(b)),l.updateProjectionMatrix(),n.position.copy(C.gate),n.scale.setScalar(C.gateRadius),T.uniforms.focus.value=C.gateDepth,A.copy(C.light),q.copy(A).multiplyScalar(320),z.position.copy(A).multiplyScalar(22).add(n.position),Ft(n,C.planet,C.planetaryRadius,A,o.solarRadius),F.background=x.layout(C,q,l,d,M),F.backgroundIntensity=2.15,k.layout(S,b,l.aspect,C.sunNdc.x,C.sunNdc.y,C.planet);const j=Math.min(R,2,Math.sqrt(63e5/(d*M))),G=Math.max(1,Math.round(d*j)),Q=Math.max(1,Math.round(M*j));u.setSize(G,Q,!1),y.update(l,-C.planet.z,j,M/(2*b),!0),_.setSize(G,Q),T.uniforms.pixel.value.set(1/G,1/Q),u.setClearColor(0,0);const N=[];async function ne(L){const E=await createImageBitmap(e);N.push({bitmap:E,depth:L}),a.throwIfAborted()}try{let L=function(X){const{x:de,y:pe}=kt(X*1e3);W.position.set(de,pe,0),W.updateMatrixWorld(),W.projectionMatrix.copy(Te),W.projectionMatrix.elements[8]-=2*de*V/(ue*d),W.projectionMatrix.elements[9]-=2*pe*V/(ue*M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),ee.move(de,pe),te.draw(X,W,M),u.render(i,W)};u.setRenderTarget(_),u.render(F,l);const E=q.clone().project(l),$=q.length()*Math.tan(o.solarRadius),O=$/(-2*q.z*b);T.uniforms.solarDisk.value.set(.5*E.x+.5,.5*E.y+.5,O/l.aspect,O);const H=q.clone().setLength(q.length()-$*1.15).project(l);T.uniforms.solarFront.value=H.z*.5+.5,u.setRenderTarget(null),u.render(B,w),await ne(-C.planet.z),n.visible=!1,k.group.visible=!0,f.visible=!0,u.render(i,l),await ne(69),f.visible=!1;const K=Math.ceil(G/2),ie=Math.ceil(Q/2),oe=new he(K,ie,{depthTexture:new Se(K,ie)}),V=M/(2*b),ee=(()=>{try{return u.setRenderTarget(oe),u.render(i,l),m(Gt(u,_,oe,x.planet,V,d,M,b,-C.planet.z),X=>X.dispose())}finally{u.setRenderTarget(null),oe.dispose()}})();x.star.visible=!1,r.push(Tt(u,F,n,C.gate,null,l.near,l.far)),p();const Y=Math.min(j,1.5,Math.sqrt(37e5/(d*M)));Y<j&&u.setSize(Math.round(d*Y),Math.round(M*Y),!1);const te=m(Nt(x.world,x.home,o,D,C,l.aspect),X=>{i.remove(X.group),X.dispose()});i.add(te.group);const W=l.clone(),Te=W.projectionMatrix.clone();n.visible=!0,m(at(n,i,W,M),X=>X.dispose()),u.shadowMap.enabled=!0,u.shadowMap.needsUpdate=!0,z.shadow.needsUpdate=!0,ee.bind(te.group,W);const Pe={width:d,height:M,focal:V,layers:N};return L(0),{film:Pe,draw:L}}catch(L){for(const E of N)E.bitmap.close();throw L}}return U}catch(g){throw s(),g}}export{ra as showShot};
