import{r as Te,a as Fe,d as te,b as Pe,c as _e,o as Ae,e as Ue,f as je}from"./orbit-DCaevsA6.js";import{aH as Le,H as fe,aI as qe,M as K,t as Me,S as ae,A as Ee,ax as De,aJ as Ve,aK as ye,aL as Be,aM as We,P as ue,K as xe,G as ke,a6 as he,V as L,W as le,b as Q,$ as ne,aE as ve,p as J,a7 as Ie,aN as we,aj as Oe,Q as Ne,X as Ge,h as Ze,a0 as $e,a1 as He,Z as be}from"./three-yVuF7QFE.js";import{a as Qe}from"./visualScale-CF7RkEoC.js";import{S as Ke,i as Xe,j as Je,x as Ye,N as et,k as tt,h as at,n as rt,d as ot,l as nt,b as st}from"./volumeNoise-DSmVSrLz.js";import{E as Se}from"./schema-CS1Cgtba.js";import{g as it}from"./generate-BN7XiRq7.js";import{bn as lt,V as ct,ah as ut,j as pt,a0 as dt,aj as ft,ae as mt,af as ht,ac as vt,ag as gt}from"./ftlCargo-PWiBpWp9.js";import{c as ce,b as yt,t as xt}from"./game-C--vYRcQ.js";import{e as wt}from"./worksCatalog-C3MQmFmg.js";import{r as Ce}from"./random-fbURcrJ2.js";import{m as bt}from"./modelUrl-BvVvaIyN.js";import"./stellarLight-CdNf1st_.js";import"./rules-Do48BdFn.js";import"./GLTFLoader-GNa6uJpq.js";import"./factions-q5FCkW2v.js";import"./identity-CTNmmM7G.js";import"./productionCosts-C-e33Vgl.js";import"./celestialNames-BSMbheGM.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function St(n,t,l,r,v,u,p){const b=new Le(64,{type:fe}),i=new qe(u,p,b),g=t.background,M=t.backgroundIntensity,m=new Map;try{t.background=v,t.backgroundIntensity=.8,i.position.copy(r),i.update(n,t),l.traverse(a=>{if(a instanceof K)for(const D of Array.isArray(a.material)?a.material:[a.material])D instanceof Me&&m.set(D,D.envMap)});for(const a of m.keys())a.envMap=b.texture,a.needsUpdate=!0}catch(a){throw b.dispose(),a}finally{t.background=g,t.backgroundIntensity=M}return()=>{for(const[a,D]of m)a.envMap=D,a.needsUpdate=!0;b.dispose()}}function Mt(n,t,l,r){const u=new ae({uniforms:{radius:{value:6},field:{value:t},light:{value:l},phase:{value:r%4093/71}},vertexShader:`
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
      }`,side:De,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ee}),p=new K(n,u);return p.frustumCulled=!1,p.renderOrder=-2,p}function Dt(n,t,l){const r=new ae({uniforms:{surface:{value:1/t},density:{value:l}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:De,blending:We,blendSrc:ye,blendDst:Be,blendSrcAlpha:ye,blendDstAlpha:Ve}),v=new K(n,r);return v.renderOrder=0,v}function kt(n,t){const l=it("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),r=Se[((t.seed>>>4)+t.angle)%Se.length],v=l.systems.flatMap(c=>c.planets.map((e,h)=>({system:c,data:e,index:h}))),u=v.filter(c=>!!c.data.appearance.rings===t.preferRings),p=u.filter(c=>c.data.kind===r),b=p.length?p:u.length?u:v,{system:i,data:g,index:M}=b[t.seed%b.length],m=new Ke(new lt(i)),a=Xe(),D=new Je(a,void 0,Math.min(Ye,n.capabilities.maxTextureSize)),F=new et(a);D.bake(n,{kind:g.kind,seed:g.appearance.seed});const o=new ue(2,2),d=new xe(1,48,32),f={value:0},k=new tt(i.star,d,o,a,m.light.uStarlight.value,F.medium,void 0,f),z=Mt(d,a,k.color,t.seed);k.group.add(z),F.setStars([{data:i,frame:m,position:m.origin,star:{color:m.light.uStarlight.value,luminosity:k.luminosity}}]);const y=new ke,T=new xe(1,128,72),C=at(),R={value:0};y.add(k.group);const s=rt(g,m,y,M,{sphere:T,moonSphere:T,medium:F.medium,surfaces:D,noise:a,clouds:R,activity:f,detailSwitches:{value:new he(1,1,1,1)},fineSurfaceLight:{value:!0}}),w={uStar:{value:new L},uStarRadius:{value:0}};for(const c of[s.surface,s.clouds,s.atmosphere,s.rings])c&&Object.assign(c.material.uniforms,w);const P={value:new L};for(const c of[s.surface,s.clouds])c&&(c.material.defines={...c.material.defines,ORBITAL_EXPOSURE:1},c.material.uniforms.uRakingLight=P);if(s.atmosphere){const c=s.atmosphere.material;c.defines={...c.defines,ORBITAL_ATMOSPHERE:1}}s.orbit.visible=!1;for(const c of s.moons)c.mesh.visible=!1;s.surface.material.uniforms.uSurfaceDetail.value=1,s.surface.material.transparent=!1,s.clouds&&(s.clouds.visible=!0,s.clouds.material.uniforms.uOpacity.value=1);const q=s.atmosphere&&Dt(T,s.atmosphere.scale.x,g.appearance.atmosphere);q&&s.atmosphere.add(q);const _=new L(0,1,0);return{group:y,world:l,noise:a,home:i,planet:s,star:k.group,starlight:m.light.uStarlight.value,layout(c,e,h,Z,x){const S=x*h.projectionMatrix.elements[5]*c.planetaryRadius/c.planet.length();nt(s,C,S,x);const V=c.planet.clone().normalize().negate();P.value.copy(c.light).projectOnPlane(V).normalize().addScaledVector(V,-.29).normalize(),m.origin.copy(e),k.group.position.copy(e);const B=e.length()*Math.tan(t.solarRadius);k.photograph(B,10),m.light.uStarRadius.value=B;const W=1e5*c.planetaryRadius;w.uStar.value.copy(c.light).multiplyScalar(W),w.uStarRadius.value=W*Math.sin(t.solarRadius),m.light.uShadowCount.value=i.planets.length,m.light.uPlanets.value[M].set(c.planet.x,c.planet.y,c.planet.z,c.planetaryRadius);const I=s.rings?Te(c.planet,t):c.bodyAttitude;return s.rings&&(s.rings.material.uniforms.uCasterMask.value=1<<M),s.surface.material.uniforms.uRingNormal.value.copy(_).applyQuaternion(I),s.root.position.copy(c.planet),s.root.scale.setScalar(c.planetaryRadius),s.tilt.quaternion.copy(I),h.updateMatrixWorld(),F.background(n,h,!0,!0,!0,!1,{width:Z,height:x})},dispose(){ot(s),q?.material.dispose(),z.material.dispose(),k.dispose(),o.dispose(),d.dispose(),T.dispose(),C.dispose(),F.dispose(),D.dispose(),a.dispose()}}}const me=14,se=120,ze="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",ge=`
uniform sampler2D dustColumn;
float beltBin(vec2 uv,float i){
  if(i<0.)return 1.;
  vec2 p=vec2(clamp(uv.x,0.,1.),(floor(i/4.)+clamp(uv.y,.5/${se}.,1.-.5/${se}.))/4.);
  return texture2D(dustColumn,p)[int(mod(i,4.))];
}
float beltTransmission(vec2 uv,float depth){
  float bin=clamp(depth/${me}.-1.,-1.,15.);
  float i=floor(bin);return mix(beltBin(uv,i),beltBin(uv,min(15.,i+1.)),fract(bin));
}`,Re=`
vec3 dustLight(vec3 ray,vec3 sun){
  float scattering=.23+.77*pow(max(0.,dot(ray,sun)),23.);
  return vec3(.104,.083,.066)*scattering;
}`;function Ct(n,t,l,r,v,u){const p=new le(Math.max(96,Math.min(320,Math.round(se*r))),4*se,{depthBuffer:!1}),b=new ue(2,2),i=new ae({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:v},center:{value:t.center},pole:{value:t.pole},radius:{value:t.radius},tube:{value:new Q(t.width,t.thickness)},lens:{value:new Q(l*r,l)},minimumDepth:{value:u},panelSize:{value:new Q(p.width,se)}},vertexShader:ze,fragmentShader:`precision highp sampler3D;
    uniform sampler3D grain;uniform vec3 center,pole;uniform vec2 tube,lens,panelSize;uniform float radius,minimumDepth;
    varying vec2 uv0;
    void main(){
      float panel=floor(gl_FragCoord.y/panelSize.y);
      vec2 uv=vec2(gl_FragCoord.x,mod(gl_FragCoord.y,panelSize.y))/panelSize;
      vec3 ray=vec3((uv*2.-1.)*lens,-1.);
      vec4 channels=vec4(1.);float column=0.;
      for(int i=0;i<96;i++){
        float z=(float(i)+.5)*(${me}./6.);
        vec3 point=z*ray-center;
        float h=dot(point,pole),dr=length(point-h*pole)-radius;
        if(abs(dr)<3.9*tube.x&&abs(h)<5.*tube.y&&z>minimumDepth){
          vec2 cloud=textureLod(grain,point*.022,0.).rg;
          vec2 filaments=textureLod(grain,point*.076,0.).rg;
          vec2 coord=vec2(dr/(1.15*tube.x),(h+(cloud.r-.5)*tube.y*2.5)/(1.22*tube.y));
          float filon=.44+1.25*smoothstep(.31,.76,.6*cloud.r+.4*filaments.r);
          float density=exp(-.5*dot(coord,coord))*filon*smoothstep(.24,.76,.67*cloud.r+.33*filaments.g);
          column+=density*length(ray)*(${me}./6.)*.060*smoothstep(minimumDepth,minimumDepth+5.,z);
        }
        if(i%6==5){int j=i/6; if(j/4==int(panel))channels[j%4]=exp(-column);
          if(j==int(panel)*4+3)break;}
      }
      gl_FragColor=channels;
    }`}),g=new ne;g.add(new K(b,i));const M=n.getRenderTarget();try{return n.setRenderTarget(p),n.render(g,new ve),p}catch(m){throw p.dispose(),m}finally{n.setRenderTarget(M),b.dispose(),i.dispose()}}function zt(n,t,l,r,v,u,p,b){return new ae({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:n.texture},rockZ:{value:n.depthTexture},worldZ:{value:t.depthTexture},dustColumn:{value:l},clip:{value:new Q(r,v)},sun:{value:u},lens:{value:new Q(b*p,p)}},vertexShader:ze,fragmentShader:ge+Re+`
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
    }`})}function Rt(n,t,l){return new ae({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new Q},sun:{value:new L},plate:{value:n.texture},depth:{value:n.depthTexture},solarDisk:{value:new he},solarFront:{value:0},nearClip:{value:t},farClip:{value:l}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${ge}
${Re}
uniform vec2 shotLens;uniform vec3 sun;
uniform sampler2D plate,depth;
uniform vec4 solarDisk;
uniform float solarFront, nearClip, farClip;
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
  vec3 c=texture2D(plate,vUv).rgb;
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
  // Lower the far plane's midtones while letting stars and the exposed sun keep their brilliance.
  float peak=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  gl_FragColor.rgb*=mix(.85,1.,smoothstep(.24,.86,peak));
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`})}function Tt(n,t,l,r){const v=Math.tan(J.degToRad(t.fov)/2),u=l.clone().project(t),p=l.length()*Math.tan(r),b=p/(-2*l.z*v);n.uniforms.solarDisk.value.set(.5*u.x+.5,.5*u.y+.5,b/t.aspect,b);const i=l.clone().setLength(l.length()-p*1.15).project(t);n.uniforms.solarFront.value=i.z*.5+.5}const Ft=["Metals","Volatiles","Fissiles","Crystals"];function Pt(n,t,l,r,v,u,p,b){const i=Ce(l),g=n.world.systems.filter(j=>j.id!==t.id),M=g[Math.floor(i()*g.length)],[m,a]=i()<.5?[t,M]:[M,t],D=m.planets[Math.floor(i()*m.planets.length)],F=a.planets[Math.floor(i()*a.planets.length)],o=ct(n,m.id,a.id,n.local(m.id).berth(D.id),n.local(a.id).berth(F.id),0,n.rulebook.economy.ftl,void 0,{directFtl:!0}),d=Ft.filter(j=>(D.resources[j]??0)>0),f=p?"kit":d.length&&i()>.14?d[Math.floor(i()*d.length)]:"empty",k=j=>new L().fromArray(pt(n,o,j)),z=o.ftlEnd-o.ftlStart,y=o.ftlStart+z*(.35+.28*i()),T=k(y),C=Math.min(z*.43,6+i()*12),R=k(y-C*.5),w=k(y+C*.5).sub(R),P=Math.max(u.gateDepth+8,23),q=[[P,P+7],[55,82],[155,249],[P+9,53],[94,141]],[_,c]=q[r],e=J.lerp(_,c,i()),h=i()<.5?-1:1,Z=J.degToRad((i()<.55?b.convoyAngle:b.crossingAngle)+(i()-.5)*28),x=(.13+.62*i())*(i()<.5?-1:1),S=new L(h*Math.cos(Z),h*Math.sin(Z),x).normalize(),V=Math.sqrt(48*e)*u.lens*(1.25+.7*i())/Math.max(.001,w.length()),B=new Ie().setFromUnitVectors(w.normalize(),S),W=(i()-.5)*1.55,I=r===0?.13+.62*i():-.22+1.04*i(),N=new L(W*e*u.lens*v,I*e*u.lens,-e),$=N.clone().addScaledVector(S,u.planet.clone().sub(N).dot(S)).sub(u.planet),A=u.planetaryRadius*1.1;$.length()<A&&N.addScaledVector($.clone().normalize(),A-$.length());const O=j=>k(j).sub(T).multiplyScalar(V).applyQuaternion(B).add(N),H=z/64;let G=y,X=y;for(let j=0;j<=64;j++){const U=o.ftlStart+j*H,ee=O(U),ie=-ee.z*u.lens;-ee.z>1&&Math.abs(ee.x)<1.35*v*ie&&Math.abs(ee.y)<1.35*ie&&(G=Math.min(G,U),X=Math.max(X,U))}const re=Math.max(o.start,G-H-2),oe=Math.min(o.end,X+H+ut.trailSeconds*2);return{journey:o,position:O,centerTime:y,load:f,depth:e,entry:re,exit:oe,wait:1+i()*5}}function _t(n){let t=0,l=n(0),r=-l.centerTime,v=0;return u=>{for(u<v&&(t=0,l=n(0),r=-l.centerTime),v=u;u>=r+l.exit+l.wait;){const p=r+l.exit+l.wait;l=n(++t),r=p-l.entry}return{mission:l,at:u-r}}}const At=new L(0,0,1);function Ut(n,t,l,r,v,u){const p=new dt(n),b=new ke,i=Ce(l.seed^118860577),g=3+Math.floor(i()*3),M=Array.from({length:g},(m,a)=>{const D=a===1&&i()<.72||a>2&&i()<.3,F=D?"builder":"freighter",o=r.children.filter(e=>e.userData.role===F);if(!o.length)throw Error("No flight model for "+F);const d=o[Math.floor(i()*o.length)].clone(!0),f=new Map;function k(e){let h=f.get(e);return h||(h=e.clone(),h instanceof Me&&wt(h),f.set(e,h)),h}d.traverse(e=>{e instanceof K&&(e.material=Array.isArray(e.material)?e.material.map(k):k(e.material))});let z=-1;const y=D?.91:1.1;d.scale.setScalar(y);const T=new L().fromArray(d.userData.stern),C=d.children.filter(e=>e.userData.payload),R=new ft(16777215);b.add(d,R.root);const s=(l.seed^Math.imul(a+1,73244475))>>>0,w=_t(e=>Pt(p,t,s+Math.imul(e,2654435769)>>>0,a,u,v,D,l)),P=new L,q=new L;function _(e,h,Z){const{mission:x,at:S}=w(e*.65),{journey:V,position:B}=x;if(d.visible=R.root.visible=S>=x.entry&&S<x.exit,!d.visible)return;for(const H of C)H.visible=x.load!=="empty";d.position.copy(B(S)),q.copy(B(S+.07)).sub(B(S-.07)).normalize(),q.lengthSq()>0&&d.quaternion.setFromUnitVectors(At,q),P.copy(T).multiplyScalar(y).applyQuaternion(d.quaternion).add(d.position);const W=mt(V),I=S>=V.ftlStart&&S<W,N=ht(V,S,B,W),Y=-d.position.z,$=Z*h.projectionMatrix.elements[5]*y/(2*Math.max(h.near,Y)),A=J.smoothstep(S,x.entry,x.entry+1.2)*(1-J.smoothstep(S,x.exit-2,x.exit));if(A!==z){for(const[H,G]of f)G.opacity=H.opacity*A;z=A}const O=J.clamp(.3+$*.085,.35,1)*A;R.setColor(vt[x.load]),R.update(P,N,h,Z,I?gt(V,S):0,1,$,d.quaternion,S,I,d.position,O)}function c(){R.dispose();for(const e of f.values())e.dispose()}return{draw:_,dispose:c}});return{group:b,draw(m,a,D){for(const F of M)F.draw(m,a,D)},dispose(){for(const m of M)m.dispose();b.clear()}}}function jt(n,t,l,r,v,u,p,b,i,g,M){const m=new le(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:we,magFilter:we,generateMipmaps:!1}),a=new ue(2,2),D=new ae({uniforms:{body:{value:t.depthTexture},rocks:{value:l.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),F=new ne;F.add(new K(a,D));try{n.setRenderTarget(m),n.render(F,new ve)}finally{n.setRenderTarget(null),a.dispose(),D.dispose()}const o=r.rings,d=r.data.appearance.rings,f=o?.material.uniforms.uRingMap.value.clone();f&&(f.needsUpdate=!0);const k=r.root.scale.x,z=new he,y={dustColumn:{value:M},filmedDepth:{value:m.texture},plateShift:{value:z},bufferSize:{value:new Q},shotLens:{value:new Q(b*u/p,b)},ringPos:{value:r.root.position},ringNormal:{value:new L(0,1,0).applyQuaternion(r.tilt.quaternion)},bandMap:{value:f??m.texture},band:{value:new L((d?.innerRadius??0)*k,(d?.outerRadius??0)*k,d?.opacity??0)},clipDistance:{value:new Q}},T=ge+`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${yt};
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
    }`;return{bind(C,R){y.clipDistance.value.set(R.near,R.far);const s=new Set;C.traverse(w=>{if(w instanceof K||w instanceof Oe)for(const P of Array.isArray(w.material)?w.material:[w.material])s.add(P)});for(const w of s){w.transparent=!0;const P=w.onBeforeCompile,q=w.customProgramCacheKey();w.customProgramCacheKey=()=>q+"/orbital-transmission",w.onBeforeCompile=function(_,c){P.call(this,_,c),Object.assign(_.uniforms,y),_.fragmentShader=T+`
`+_.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},w.needsUpdate=!0}n.getDrawingBufferSize(y.bufferSize.value)},move(C,R){const s=v*(1/ce-1/i),w=v*(1/ce-1/g);z.set(C*s/u,R*s/p,C*w/u,R*w/p)},dispose(){f?.dispose(),m.dispose()}}}async function aa(n,t,l,r,v){const u=[],p=[],b=()=>{for(;p.length;)p.pop()()},i=()=>{for(b();u.length;)u.pop()()};v.addEventListener("abort",i,{once:!0});function g(M,m,a=u){return v.aborted&&(m(M),v.throwIfAborted()),a.push(()=>m(M)),M}try{const M=async(e,h=u)=>g(await Fe(e,v),te,h),m=new URL(bt("assets/asteroids/belt-scans.glb"),new URL("../../",t)),[a,D,F]=await Promise.all([M(t),Pe(l,v).then(e=>g(e,te)),M(m.href,p)]);v.throwIfAborted();const o=g(new Ne({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),e=>{e.dispose(),e.forceContextLoss()});if(!o.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");o.shadowMap.autoUpdate=!1,o.shadowMap.type=Ge,o.toneMapping=Ze,o.toneMappingExposure=1.03;const d=g(new ne,e=>{e.remove(a),te(e)}),f=new $e(40,1,1,550),k=new L,z=new L,y=new He(16777215,5.55);d.add(y),y.castShadow=!0,y.shadow.autoUpdate=!1,y.target=a,Object.assign(y.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),y.shadow.camera.updateProjectionMatrix(),y.shadow.mapSize.set(1024,1024),y.shadow.normalBias=.007,u.push(()=>y.shadow.dispose()),a.traverse(e=>{e instanceof K&&(e.castShadow=!0,e.receiveShadow=!0)});for(const e of a.children)e.visible=[r.frame,r.emitter,r.service].includes(e.userData.choice);a.rotation.set(r.pitch,r.yaw,r.roll,"ZXY"),d.add(a);const T=g(new ne,te,p),C=g(kt(o,r),e=>{T.remove(e.group),e.dispose()},p);T.add(C.group),y.color.copy(C.starlight);const R=g(new st,e=>{T.remove(e.group,e.dust),e.dispose()},p);R.group.rotation.y=r.orbit.node,T.add(R.group,R.dust);const s=_e(r,F,z,C.starlight);d.add(s.group);const w=g(new le(1,1,{type:fe,samples:Math.min(2,o.capabilities.maxSamples),depthTexture:new be(1,1)}),e=>e.dispose(),p),P=g(new ne,te,p),q=new ve,_=Rt(w,f.near,f.far);P.add(new K(new ue(2,2),_)),p.push(()=>{d.remove(s.group),te(s.group),s.dispose()});async function c({width:e,height:h,density:Z}){f.aspect=e/h;const x=Ae(r,f.aspect),S=x.lens;f.fov=J.radToDeg(2*Math.atan(S)),f.updateProjectionMatrix(),a.position.copy(x.gate),a.scale.setScalar(x.gateRadius),z.copy(x.light),k.copy(z).multiplyScalar(320),y.position.copy(z).multiplyScalar(22).add(a.position),Ue(a,x.planet,x.planetaryRadius,z,r.solarRadius),T.background=C.layout(x,k,f,e,h),T.backgroundIntensity=2.15;const V=s.layout(x,f.aspect,o),B=g(Ct(o,V,S,f.aspect,C.noise,x.gateDepth+5),A=>A.dispose());_.uniforms.dustColumn.value=B.texture,_.uniforms.shotLens.value.set(S*f.aspect,S),_.uniforms.sun.value.copy(z);const W=Math.min(Z,2,Math.sqrt(63e5/(e*h))),I=Math.max(1,Math.round(e*W)),N=Math.max(1,Math.round(h*W));o.setSize(I,N,!1),R.update(f,-x.planet.z,W,h/(2*S),!0),w.setSize(I,N),o.setClearColor(0,0);const Y=[];async function $(A){const O=await createImageBitmap(n);Y.push({bitmap:O,depth:A}),v.throwIfAborted()}try{let A=function(E){const{x:pe,y:de}=xt(E*1e3);U.position.set(pe,de,0),U.updateMatrixWorld(),U.projectionMatrix.copy(ee),U.projectionMatrix.elements[8]-=2*pe*G/(ce*e),U.projectionMatrix.elements[9]-=2*de*G/(ce*h),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),X.move(pe,de),re.clock.value=E,j.draw(E,U,h),o.render(d,U)};o.setRenderTarget(w),o.render(T,f),Tt(_,f,k,r.solarRadius),o.setRenderTarget(null),o.render(P,q),await $(-x.planet.z),a.visible=!1,s.group.visible=!0;const O=g(new le(I,N,{type:fe,samples:Math.min(2,o.capabilities.maxSamples),depthTexture:new be(I,N)}),E=>E.dispose(),p);o.setRenderTarget(O),o.render(d,f);const H=zt(O,w,B.texture,f.near,f.far,z,S,f.aspect);P.children[0].material=H,_.dispose(),o.setRenderTarget(null),o.render(P,q),await $(V.depth);const G=h/(2*S),X=g(jt(o,w,O,C.planet,G,e,h,S,-x.planet.z,V.depth,B.texture),E=>E.dispose());C.star.visible=!1,u.push(St(o,T,a,x.gate,null,f.near,f.far));const re=g(je(o,r,x,f.aspect,F,C.starlight),E=>E.dispose());b(),d.add(re.group);const oe=Math.min(W,1.5,Math.sqrt(37e5/(e*h)));oe<W&&o.setSize(Math.round(e*oe),Math.round(h*oe),!1);const j=g(Ut(C.world,C.home,r,D,x,f.aspect),E=>{d.remove(E.group),E.dispose()});d.add(j.group);const U=f.clone(),ee=U.projectionMatrix.clone();a.visible=!0,g(Qe(a,d),E=>E.dispose()),o.shadowMap.enabled=!0,o.shadowMap.needsUpdate=!0,y.shadow.needsUpdate=!0,X.bind(j.group,U),X.bind(re.group,U);const ie={width:e,height:h,focal:G,layers:Y};return A(0),{film:ie,draw:A}}catch(A){for(const O of Y)O.bitmap.close();throw A}}return c}catch(M){throw i(),M}}export{aa as showShot};
