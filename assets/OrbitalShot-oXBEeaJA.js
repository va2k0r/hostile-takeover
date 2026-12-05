import{r as Re,a as Fe,d as te,b as Pe,c as Ue,o as _e,e as Ae,f as qe}from"./orbit-DLqVXu0N.js";import{aG as je,H as fe,aH as Le,M as X,t as Me,S as ae,A as Ve,aw as De,aI as We,aJ as ye,aK as Ee,aL as Be,P as ue,K as xe,G as Ce,a4 as ve,V as j,W as le,b as $,$ as ne,aD as he,p as J,a5 as Ie,aM as we,ai as Ge,Q as Ne,X as Oe,h as Ze,a0 as $e,a1 as He,Z as be}from"./three-Bk-b_roT.js";import{a as Qe}from"./visualScale-D5wys-zp.js";import{S as Xe,h as Ke,i as Je,t as Ye,N as et,j as tt,g as at,l as rt,d as ot,k as nt,b as st}from"./volumeNoise-mOELyjHU.js";import{E as Se}from"./schema-Cd4ypE2V.js";import{g as it}from"./generate-DMUw9IdA.js";import{b6 as lt,P as ct,ab as ut,j as pt,W as dt,ad as ft,a8 as mt,a9 as vt,a6 as ht,aa as gt}from"./ftlCargo-Dar2mxHf.js";import{c as ce,b as yt,t as xt}from"./game-COU9UYdd.js";import{X as wt}from"./stellarLight-HYp8DJSr.js";import{r as ke}from"./random-fbURcrJ2.js";import{m as bt}from"./modelUrl-BQGy3sGN.js";import"./GLTFLoader-CFcm6f-R.js";import"./rules-CMTqFVIA.js";import"./factions-8_lgK6tW.js";import"./productionCosts-tbmUB29C.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function St(n,t,i,r,v,u,p){const b=new je(64,{type:fe}),s=new Le(u,p,b),h=t.background,M=t.backgroundIntensity,m=new Map;try{t.background=v,t.backgroundIntensity=.8,s.position.copy(r),s.update(n,t),i.traverse(a=>{if(a instanceof X)for(const D of Array.isArray(a.material)?a.material:[a.material])D instanceof Me&&m.set(D,D.envMap)});for(const a of m.keys())a.envMap=b.texture,a.needsUpdate=!0}catch(a){throw b.dispose(),a}finally{t.background=h,t.backgroundIntensity=M}return()=>{for(const[a,D]of m)a.envMap=D,a.needsUpdate=!0;b.dispose()}}function Mt(n,t,i,r){const u=new ae({uniforms:{radius:{value:6},field:{value:t},light:{value:i},phase:{value:r%4093/71}},vertexShader:`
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
      }`,side:De,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ve}),p=new X(n,u);return p.frustumCulled=!1,p.renderOrder=-2,p}function Dt(n,t,i){const r=new ae({uniforms:{surface:{value:1/t},density:{value:i}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:De,blending:Be,blendSrc:ye,blendDst:Ee,blendSrcAlpha:ye,blendDstAlpha:We}),v=new X(n,r);return v.renderOrder=0,v}function Ct(n,t){const i=it("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),r=Se[((t.seed>>>4)+t.angle)%Se.length],v=i.systems.flatMap(c=>c.planets.map((L,e)=>({system:c,data:L,index:e}))),u=v.filter(c=>!!c.data.appearance.rings===t.preferRings),p=u.filter(c=>c.data.kind===r),b=p.length?p:u.length?u:v,{system:s,data:h,index:M}=b[t.seed%b.length],m=new Xe(new lt(s)),a=Ke(),D=new Je(a,void 0,Math.min(Ye,n.capabilities.maxTextureSize)),P=new et(a);D.bake(n,{kind:h.kind,seed:h.appearance.seed});const o=new ue(2,2),d=new xe(1,48,32),f={value:0},C=new tt(s.star,d,o,a,m.light.uStarlight.value,P.medium,void 0,f),z=Mt(d,a,C.color,t.seed);C.group.add(z),P.setStars([{data:s,frame:m,position:m.origin,star:{color:m.light.uStarlight.value,luminosity:C.luminosity}}]);const g=new Ce,R=new xe(1,128,72),k=at(),T={value:0};g.add(C.group);const l=rt(h,m,g,M,{sphere:R,moonSphere:R,medium:P.medium,surfaces:D,noise:a,clouds:T,activity:f,detailSwitches:{value:new ve(1,1,1,1)},fineSurfaceLight:{value:!0}}),y={uStar:{value:new j},uStarRadius:{value:0}};for(const c of[l.surface,l.clouds,l.atmosphere,l.rings])c&&Object.assign(c.material.uniforms,y);l.surface.material.defines={...l.surface.material.defines,ORBITAL_EXPOSURE:1},l.orbit.visible=!1;for(const c of l.moons)c.mesh.visible=!1;l.surface.material.uniforms.uSurfaceDetail.value=1,l.surface.material.transparent=!1,l.clouds&&(l.clouds.visible=!0,l.clouds.material.uniforms.uOpacity.value=1);const F=l.atmosphere&&Dt(R,l.atmosphere.scale.x,h.appearance.atmosphere);F&&l.atmosphere.add(F);const E=new j(0,1,0);return{group:g,world:i,noise:a,home:s,planet:l,star:C.group,starlight:m.light.uStarlight.value,layout(c,L,e,x,G){const w=G*e.projectionMatrix.elements[5]*c.planetaryRadius/c.planet.length();nt(l,k,w,G),m.origin.copy(L),C.group.position.copy(L);const S=L.length()*Math.tan(t.solarRadius);C.photograph(S,10),m.light.uStarRadius.value=S;const V=1e5*c.planetaryRadius;y.uStar.value.copy(c.light).multiplyScalar(V),y.uStarRadius.value=V*Math.sin(t.solarRadius),m.light.uShadowCount.value=s.planets.length,m.light.uPlanets.value[M].set(c.planet.x,c.planet.y,c.planet.z,c.planetaryRadius);const W=l.rings?Re(c.planet,t):c.bodyAttitude;return l.rings&&(l.rings.material.uniforms.uCasterMask.value=1<<M),l.surface.material.uniforms.uRingNormal.value.copy(E).applyQuaternion(W),l.root.position.copy(c.planet),l.root.scale.setScalar(c.planetaryRadius),l.tilt.quaternion.copy(W),e.updateMatrixWorld(),P.background(n,e,!0,!0,!0,!1,{width:x,height:G})},dispose(){ot(l),F?.material.dispose(),z.material.dispose(),C.dispose(),o.dispose(),d.dispose(),R.dispose(),k.dispose(),P.dispose(),D.dispose(),a.dispose()}}}const me=14,se=120,ze="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",ge=`
uniform sampler2D dustColumn;
float beltBin(vec2 uv,float i){
  if(i<0.)return 1.;
  vec2 p=vec2(clamp(uv.x,0.,1.),(floor(i/4.)+clamp(uv.y,.5/${se}.,1.-.5/${se}.))/4.);
  return texture2D(dustColumn,p)[int(mod(i,4.))];
}
float beltTransmission(vec2 uv,float depth){
  float bin=clamp(depth/${me}.-1.,-1.,15.);
  float i=floor(bin);return mix(beltBin(uv,i),beltBin(uv,min(15.,i+1.)),fract(bin));
}`,Te=`
vec3 dustLight(vec3 ray,vec3 sun){
  float scattering=.23+.77*pow(max(0.,dot(ray,sun)),23.);
  return vec3(.104,.083,.066)*scattering;
}`;function kt(n,t,i,r,v,u){const p=new le(Math.max(96,Math.min(320,Math.round(se*r))),4*se,{depthBuffer:!1}),b=new ue(2,2),s=new ae({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:v},center:{value:t.center},pole:{value:t.pole},radius:{value:t.radius},tube:{value:new $(t.width,t.thickness)},lens:{value:new $(i*r,i)},minimumDepth:{value:u},panelSize:{value:new $(p.width,se)}},vertexShader:ze,fragmentShader:`precision highp sampler3D;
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
    }`}),h=new ne;h.add(new X(b,s));const M=n.getRenderTarget();try{return n.setRenderTarget(p),n.render(h,new he),p}catch(m){throw p.dispose(),m}finally{n.setRenderTarget(M),b.dispose(),s.dispose()}}function zt(n,t,i,r,v,u,p,b){return new ae({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:n.texture},rockZ:{value:n.depthTexture},worldZ:{value:t.depthTexture},dustColumn:{value:i},clip:{value:new $(r,v)},sun:{value:u},lens:{value:new $(b*p,p)}},vertexShader:ze,fragmentShader:ge+Te+`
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
    }`})}function Tt(n,t,i,r){return new ae({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new $},sun:{value:new j},plate:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:new $},solarDisk:{value:new ve},solarFront:{value:0},nearClip:{value:t},farClip:{value:i},focus:{value:r}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${ge}
${Te}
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
}`})}function Rt(n,t,i,r){const v=Math.tan(J.degToRad(t.fov)/2),u=i.clone().project(t),p=i.length()*Math.tan(r),b=p/(-2*i.z*v);n.uniforms.solarDisk.value.set(.5*u.x+.5,.5*u.y+.5,b/t.aspect,b);const s=i.clone().setLength(i.length()-p*1.15).project(t);n.uniforms.solarFront.value=s.z*.5+.5}const Ft=["Metals","Volatiles","Fissiles","Crystals"];function Pt(n,t,i,r,v,u,p,b){const s=ke(i),h=n.world.systems.filter(A=>A.id!==t.id),M=h[Math.floor(s()*h.length)],[m,a]=s()<.5?[t,M]:[M,t],D=m.planets[Math.floor(s()*m.planets.length)],P=a.planets[Math.floor(s()*a.planets.length)],o=ct(n,m.id,a.id,n.local(m.id).berth(D.id),n.local(a.id).berth(P.id),0,n.rulebook.economy.ftl,void 0,{directFtl:!0}),d=Ft.filter(A=>(D.resources[A]??0)>0),f=p?"kit":d.length&&s()>.14?d[Math.floor(s()*d.length)]:"empty",C=A=>new j().fromArray(pt(n,o,A)),z=o.ftlEnd-o.ftlStart,g=o.ftlStart+z*(.35+.28*s()),R=C(g),k=Math.min(z*.43,6+s()*12),T=C(g-k*.5),y=C(g+k*.5).sub(T),F=Math.max(u.gateDepth+8,23),E=[[F,F+7],[55,82],[155,249],[F+9,53],[94,141]],[c,L]=E[r],e=J.lerp(c,L,s()),x=s()<.5?-1:1,G=J.degToRad((s()<.55?b.convoyAngle:b.crossingAngle)+(s()-.5)*28),w=(.13+.62*s())*(s()<.5?-1:1),S=new j(x*Math.cos(G),x*Math.sin(G),w).normalize(),V=Math.sqrt(48*e)*u.lens*(1.25+.7*s())/Math.max(.001,y.length()),W=new Ie().setFromUnitVectors(y.normalize(),S),N=(s()-.5)*1.55,O=r===0?.13+.62*s():-.22+1.04*s(),B=new j(N*e*u.lens*v,O*e*u.lens,-e),H=B.clone().addScaledVector(S,u.planet.clone().sub(B).dot(S)).sub(u.planet),U=u.planetaryRadius*1.1;H.length()<U&&B.addScaledVector(H.clone().normalize(),U-H.length());const I=A=>C(A).sub(R).multiplyScalar(V).applyQuaternion(W).add(B),Q=z/64;let Z=g,K=g;for(let A=0;A<=64;A++){const _=o.ftlStart+A*Q,ee=I(_),ie=-ee.z*u.lens;-ee.z>1&&Math.abs(ee.x)<1.35*v*ie&&Math.abs(ee.y)<1.35*ie&&(Z=Math.min(Z,_),K=Math.max(K,_))}const re=Math.max(o.start,Z-Q-2),oe=Math.min(o.end,K+Q+ut.trailSeconds*2);return{journey:o,position:I,centerTime:g,load:f,depth:e,entry:re,exit:oe,wait:1+s()*5}}function Ut(n){let t=0,i=n(0),r=-i.centerTime,v=0;return u=>{for(u<v&&(t=0,i=n(0),r=-i.centerTime),v=u;u>=r+i.exit+i.wait;){const p=r+i.exit+i.wait;i=n(++t),r=p-i.entry}return{mission:i,at:u-r}}}const _t=new j(0,0,1);function At(n,t,i,r,v,u){const p=new dt(n),b=new Ce,s=ke(i.seed^118860577),h=3+Math.floor(s()*3),M=Array.from({length:h},(m,a)=>{const D=a===1&&s()<.72||a>2&&s()<.3,P=D?"builder":"freighter",o=r.children.filter(e=>e.userData.role===P);if(!o.length)throw Error("No flight model for "+P);const d=o[Math.floor(s()*o.length)].clone(!0),f=new Map;function C(e){let x=f.get(e);return x||(x=e.clone(),x instanceof Me&&wt(x),f.set(e,x)),x}d.traverse(e=>{e instanceof X&&(e.material=Array.isArray(e.material)?e.material.map(C):C(e.material))});let z=-1;const g=D?.91:1.1;d.scale.setScalar(g);const R=new j().fromArray(d.userData.stern),k=d.children.filter(e=>e.userData.payload),T=new ft(16777215);b.add(d,T.root);const l=(i.seed^Math.imul(a+1,73244475))>>>0,y=Ut(e=>Pt(p,t,l+Math.imul(e,2654435769)>>>0,a,u,v,D,i)),F=new j,E=new j;function c(e,x,G){const{mission:w,at:S}=y(e*.65),{journey:V,position:W}=w;if(d.visible=T.root.visible=S>=w.entry&&S<w.exit,!d.visible)return;for(const Q of k)Q.visible=w.load!=="empty";d.position.copy(W(S)),E.copy(W(S+.07)).sub(W(S-.07)).normalize(),E.lengthSq()>0&&d.quaternion.setFromUnitVectors(_t,E),F.copy(R).multiplyScalar(g).applyQuaternion(d.quaternion).add(d.position);const N=mt(V),O=S>=V.ftlStart&&S<N,B=vt(V,S,W,N),Y=-d.position.z,H=G*x.projectionMatrix.elements[5]*g/(2*Math.max(x.near,Y)),U=J.smoothstep(S,w.entry,w.entry+1.2)*(1-J.smoothstep(S,w.exit-2,w.exit));if(U!==z){for(const[Q,Z]of f)Z.opacity=Q.opacity*U;z=U}const I=J.clamp(.3+H*.085,.35,1)*U;T.setColor(ht[w.load]),T.update(F,B,x,G,O?gt(V,S):0,1,H,d.quaternion,S,O,d.position,I)}function L(){T.dispose();for(const e of f.values())e.dispose()}return{draw:c,dispose:L}});return{group:b,draw(m,a,D){for(const P of M)P.draw(m,a,D)},dispose(){for(const m of M)m.dispose();b.clear()}}}function qt(n,t,i,r,v,u,p,b,s,h,M){const m=new le(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:we,magFilter:we,generateMipmaps:!1}),a=new ue(2,2),D=new ae({uniforms:{body:{value:t.depthTexture},rocks:{value:i.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),P=new ne;P.add(new X(a,D));try{n.setRenderTarget(m),n.render(P,new he)}finally{n.setRenderTarget(null),a.dispose(),D.dispose()}const o=r.rings,d=r.data.appearance.rings,f=o?.material.uniforms.uRingMap.value.clone();f&&(f.needsUpdate=!0);const C=r.root.scale.x,z=new ve,g={dustColumn:{value:M},filmedDepth:{value:m.texture},plateShift:{value:z},bufferSize:{value:new $},shotLens:{value:new $(b*u/p,b)},ringPos:{value:r.root.position},ringNormal:{value:new j(0,1,0).applyQuaternion(r.tilt.quaternion)},bandMap:{value:f??m.texture},band:{value:new j((d?.innerRadius??0)*C,(d?.outerRadius??0)*C,d?.opacity??0)},clipDistance:{value:new $}},R=ge+`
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
    }`;return{bind(k,T){g.clipDistance.value.set(T.near,T.far);const l=new Set;k.traverse(y=>{if(y instanceof X||y instanceof Ge)for(const F of Array.isArray(y.material)?y.material:[y.material])l.add(F)});for(const y of l){y.transparent=!0;const F=y.onBeforeCompile,E=y.customProgramCacheKey();y.customProgramCacheKey=()=>E+"/orbital-transmission",y.onBeforeCompile=function(c,L){F.call(this,c,L),Object.assign(c.uniforms,g),c.fragmentShader=R+`
`+c.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},y.needsUpdate=!0}n.getDrawingBufferSize(g.bufferSize.value)},move(k,T){const l=v*(1/ce-1/s),y=v*(1/ce-1/h);z.set(k*l/u,T*l/p,k*y/u,T*y/p)},dispose(){f?.dispose(),m.dispose()}}}async function Yt(n,t,i,r,v){const u=[],p=[],b=()=>{for(;p.length;)p.pop()()},s=()=>{for(b();u.length;)u.pop()()};v.addEventListener("abort",s,{once:!0});function h(M,m,a=u){return v.aborted&&(m(M),v.throwIfAborted()),a.push(()=>m(M)),M}try{const M=async(e,x=u)=>h(await Fe(e,v),te,x),m=new URL(bt("assets/asteroids/belt-scans.glb"),new URL("../../",t)),[a,D,P]=await Promise.all([M(t),Pe(i,v).then(e=>h(e,te)),M(m.href,p)]);v.throwIfAborted();const o=h(new Ne({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),e=>{e.dispose(),e.forceContextLoss()});if(!o.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");o.shadowMap.autoUpdate=!1,o.shadowMap.type=Oe,o.toneMapping=Ze,o.toneMappingExposure=1.03;const d=h(new ne,e=>{e.remove(a),te(e)}),f=new $e(40,1,1,550),C=new j,z=new j,g=new He(16777215,5.1);d.add(g),g.castShadow=!0,g.shadow.autoUpdate=!1,g.target=a,Object.assign(g.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),g.shadow.camera.updateProjectionMatrix(),g.shadow.mapSize.set(1024,1024),g.shadow.normalBias=.007,u.push(()=>g.shadow.dispose()),a.traverse(e=>{e instanceof X&&(e.castShadow=!0,e.receiveShadow=!0)});for(const e of a.children)e.visible=[r.frame,r.emitter,r.service].includes(e.userData.choice);a.rotation.set(r.pitch,r.yaw,r.roll,"ZXY"),d.add(a);const R=h(new ne,te,p),k=h(Ct(o,r),e=>{R.remove(e.group),e.dispose()},p);R.add(k.group),g.color.copy(k.starlight);const T=h(new st,e=>{R.remove(e.group,e.dust),e.dispose()},p);T.group.rotation.y=r.orbit.node,R.add(T.group,T.dust);const l=Ue(r,P,z,k.starlight);d.add(l.group);const y=h(new le(1,1,{type:fe,samples:Math.min(2,o.capabilities.maxSamples),depthTexture:new be(1,1)}),e=>e.dispose(),p),F=h(new ne,te,p),E=new he,c=Tt(y,f.near,f.far,13);F.add(new X(new ue(2,2),c)),p.push(()=>{d.remove(l.group),te(l.group),l.dispose()});async function L({width:e,height:x,density:G}){f.aspect=e/x;const w=_e(r,f.aspect),S=w.lens;f.fov=J.radToDeg(2*Math.atan(S)),f.updateProjectionMatrix(),a.position.copy(w.gate),a.scale.setScalar(w.gateRadius),c.uniforms.focus.value=w.gateDepth,z.copy(w.light),C.copy(z).multiplyScalar(320),g.position.copy(z).multiplyScalar(22).add(a.position),Ae(a,w.planet,w.planetaryRadius,z,r.solarRadius),R.background=k.layout(w,C,f,e,x),R.backgroundIntensity=2.15;const V=l.layout(w,f.aspect,o),W=h(kt(o,V,S,f.aspect,k.noise,w.gateDepth+5),U=>U.dispose());c.uniforms.dustColumn.value=W.texture,c.uniforms.shotLens.value.set(S*f.aspect,S),c.uniforms.sun.value.copy(z);const N=Math.min(G,2,Math.sqrt(63e5/(e*x))),O=Math.max(1,Math.round(e*N)),B=Math.max(1,Math.round(x*N));o.setSize(O,B,!1),T.update(f,-w.planet.z,N,x/(2*S),!0),y.setSize(O,B),c.uniforms.pixel.value.set(1/O,1/B),o.setClearColor(0,0);const Y=[];async function H(U){const I=await createImageBitmap(n);Y.push({bitmap:I,depth:U}),v.throwIfAborted()}try{let U=function(q){const{x:pe,y:de}=xt(q*1e3);_.position.set(pe,de,0),_.updateMatrixWorld(),_.projectionMatrix.copy(ee),_.projectionMatrix.elements[8]-=2*pe*Z/(ce*e),_.projectionMatrix.elements[9]-=2*de*Z/(ce*x),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),K.move(pe,de),re.clock.value=q,A.draw(q,_,x),o.render(d,_)};o.setRenderTarget(y),o.render(R,f),Rt(c,f,C,r.solarRadius),o.setRenderTarget(null),o.render(F,E),await H(-w.planet.z),a.visible=!1,l.group.visible=!0;const I=h(new le(O,B,{type:fe,samples:Math.min(2,o.capabilities.maxSamples),depthTexture:new be(O,B)}),q=>q.dispose(),p);o.setRenderTarget(I),o.render(d,f);const Q=zt(I,y,W.texture,f.near,f.far,z,S,f.aspect);F.children[0].material=Q,c.dispose(),o.setRenderTarget(null),o.render(F,E),await H(V.depth);const Z=x/(2*S),K=h(qt(o,y,I,k.planet,Z,e,x,S,-w.planet.z,V.depth,W.texture),q=>q.dispose());k.star.visible=!1,u.push(St(o,R,a,w.gate,null,f.near,f.far));const re=h(qe(o,r,w,f.aspect,P,k.starlight),q=>q.dispose());b(),d.add(re.group);const oe=Math.min(N,1.5,Math.sqrt(37e5/(e*x)));oe<N&&o.setSize(Math.round(e*oe),Math.round(x*oe),!1);const A=h(At(k.world,k.home,r,D,w,f.aspect),q=>{d.remove(q.group),q.dispose()});d.add(A.group);const _=f.clone(),ee=_.projectionMatrix.clone();a.visible=!0,h(Qe(a,d),q=>q.dispose()),o.shadowMap.enabled=!0,o.shadowMap.needsUpdate=!0,g.shadow.needsUpdate=!0,K.bind(A.group,_),K.bind(re.group,_);const ie={width:e,height:x,focal:Z,layers:Y};return U(0),{film:ie,draw:U}}catch(U){for(const I of Y)I.bitmap.close();throw U}}return L}catch(M){throw s(),M}}export{Yt as showShot};
