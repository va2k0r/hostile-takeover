import{r as Te,a as Fe,d as te,b as Pe,c as Ue,o as Ae,e as _e,f as je}from"./orbit-BltGYVHF.js";import{aG as Le,H as fe,aH as qe,M as K,t as Me,S as ae,A as Ve,aw as De,aI as Ee,aJ as ye,aK as Be,aL as We,P as ue,K as xe,G as ke,a4 as ve,V as L,W as le,b as Z,$ as ne,aD as he,p as Y,a5 as Ie,aM as we,ai as Oe,Q as Ge,X as Ne,h as Ze,a0 as $e,a1 as He,Z as be}from"./three-CAf6gxW1.js";import{a as Qe}from"./visualScale-C-_Nl-Gj.js";import{S as Ke,i as Xe,j as Ye,x as Je,N as et,k as tt,h as at,n as ot,d as rt,l as nt,b as st}from"./volumeNoise-DE4EEDS1.js";import{E as Se}from"./schema-CS1Cgtba.js";import{g as it}from"./generate-BY44d9GW.js";import{bg as lt,V as ct,ah as ut,j as pt,a0 as dt,aj as ft,ae as mt,af as vt,ac as ht,ag as gt}from"./ftlCargo-B012CFzZ.js";import{c as ce,b as yt,t as xt}from"./game-LoPystHf.js";import{Y as wt}from"./stellarLight-gyT5n8HH.js";import{r as ze}from"./random-fbURcrJ2.js";import{m as bt}from"./modelUrl-Yt4hE0-K.js";import"./GLTFLoader-DJNO9AYH.js";import"./rules-Do48BdFn.js";import"./factions-aM-xF4W4.js";import"./productionCosts-BGOfbIaF.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function St(n,t,l,o,h,u,p){const b=new Le(64,{type:fe}),i=new qe(u,p,b),g=t.background,M=t.backgroundIntensity,m=new Map;try{t.background=h,t.backgroundIntensity=.8,i.position.copy(o),i.update(n,t),l.traverse(a=>{if(a instanceof K)for(const D of Array.isArray(a.material)?a.material:[a.material])D instanceof Me&&m.set(D,D.envMap)});for(const a of m.keys())a.envMap=b.texture,a.needsUpdate=!0}catch(a){throw b.dispose(),a}finally{t.background=g,t.backgroundIntensity=M}return()=>{for(const[a,D]of m)a.envMap=D,a.needsUpdate=!0;b.dispose()}}function Mt(n,t,l,o){const u=new ae({uniforms:{radius:{value:6},field:{value:t},light:{value:l},phase:{value:o%4093/71}},vertexShader:`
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
      }`,side:De,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ve}),p=new K(n,u);return p.frustumCulled=!1,p.renderOrder=-2,p}function Dt(n,t,l){const o=new ae({uniforms:{surface:{value:1/t},density:{value:l}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:De,blending:We,blendSrc:ye,blendDst:Be,blendSrcAlpha:ye,blendDstAlpha:Ee}),h=new K(n,o);return h.renderOrder=0,h}function kt(n,t){const l=it("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),o=Se[((t.seed>>>4)+t.angle)%Se.length],h=l.systems.flatMap(c=>c.planets.map((e,v)=>({system:c,data:e,index:v}))),u=h.filter(c=>!!c.data.appearance.rings===t.preferRings),p=u.filter(c=>c.data.kind===o),b=p.length?p:u.length?u:h,{system:i,data:g,index:M}=b[t.seed%b.length],m=new Ke(new lt(i)),a=Xe(),D=new Ye(a,void 0,Math.min(Je,n.capabilities.maxTextureSize)),P=new et(a);D.bake(n,{kind:g.kind,seed:g.appearance.seed});const r=new ue(2,2),d=new xe(1,48,32),f={value:0},k=new tt(i.star,d,r,a,m.light.uStarlight.value,P.medium,void 0,f),C=Mt(d,a,k.color,t.seed);k.group.add(C),P.setStars([{data:i,frame:m,position:m.origin,star:{color:m.light.uStarlight.value,luminosity:k.luminosity}}]);const x=new ke,T=new xe(1,128,72),z=at(),R={value:0};x.add(k.group);const s=ot(g,m,x,M,{sphere:T,moonSphere:T,medium:P.medium,surfaces:D,noise:a,clouds:R,activity:f,detailSwitches:{value:new ve(1,1,1,1)},fineSurfaceLight:{value:!0}}),w={uStar:{value:new L},uStarRadius:{value:0}};for(const c of[s.surface,s.clouds,s.atmosphere,s.rings])c&&Object.assign(c.material.uniforms,w);const U={value:new L};for(const c of[s.surface,s.clouds])c&&(c.material.defines={...c.material.defines,ORBITAL_EXPOSURE:1},c.material.uniforms.uRakingLight=U);if(s.atmosphere){const c=s.atmosphere.material;c.defines={...c.defines,ORBITAL_ATMOSPHERE:1}}s.orbit.visible=!1;for(const c of s.moons)c.mesh.visible=!1;s.surface.material.uniforms.uSurfaceDetail.value=1,s.surface.material.transparent=!1,s.clouds&&(s.clouds.visible=!0,s.clouds.material.uniforms.uOpacity.value=1);const q=s.atmosphere&&Dt(T,s.atmosphere.scale.x,g.appearance.atmosphere);q&&s.atmosphere.add(q);const F=new L(0,1,0);return{group:x,world:l,noise:a,home:i,planet:s,star:k.group,starlight:m.light.uStarlight.value,layout(c,e,v,$,y){const S=y*v.projectionMatrix.elements[5]*c.planetaryRadius/c.planet.length();nt(s,z,S,y);const E=c.planet.clone().normalize().negate();U.value.copy(c.light).projectOnPlane(E).normalize().addScaledVector(E,-.29).normalize(),m.origin.copy(e),k.group.position.copy(e);const B=e.length()*Math.tan(t.solarRadius);k.photograph(B,10),m.light.uStarRadius.value=B;const W=1e5*c.planetaryRadius;w.uStar.value.copy(c.light).multiplyScalar(W),w.uStarRadius.value=W*Math.sin(t.solarRadius),m.light.uShadowCount.value=i.planets.length,m.light.uPlanets.value[M].set(c.planet.x,c.planet.y,c.planet.z,c.planetaryRadius);const I=s.rings?Te(c.planet,t):c.bodyAttitude;return s.rings&&(s.rings.material.uniforms.uCasterMask.value=1<<M),s.surface.material.uniforms.uRingNormal.value.copy(F).applyQuaternion(I),s.root.position.copy(c.planet),s.root.scale.setScalar(c.planetaryRadius),s.tilt.quaternion.copy(I),v.updateMatrixWorld(),P.background(n,v,!0,!0,!0,!1,{width:$,height:y})},dispose(){rt(s),q?.material.dispose(),C.material.dispose(),k.dispose(),r.dispose(),d.dispose(),T.dispose(),z.dispose(),P.dispose(),D.dispose(),a.dispose()}}}const me=14,se=120,Ce="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",ge=`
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
}`;function zt(n,t,l,o,h,u){const p=new le(Math.max(96,Math.min(320,Math.round(se*o))),4*se,{depthBuffer:!1}),b=new ue(2,2),i=new ae({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:h},center:{value:t.center},pole:{value:t.pole},radius:{value:t.radius},tube:{value:new Z(t.width,t.thickness)},lens:{value:new Z(l*o,l)},minimumDepth:{value:u},panelSize:{value:new Z(p.width,se)}},vertexShader:Ce,fragmentShader:`precision highp sampler3D;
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
    }`}),g=new ne;g.add(new K(b,i));const M=n.getRenderTarget();try{return n.setRenderTarget(p),n.render(g,new he),p}catch(m){throw p.dispose(),m}finally{n.setRenderTarget(M),b.dispose(),i.dispose()}}function Ct(n,t,l,o,h,u,p,b){return new ae({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:n.texture},rockZ:{value:n.depthTexture},worldZ:{value:t.depthTexture},dustColumn:{value:l},clip:{value:new Z(o,h)},sun:{value:u},lens:{value:new Z(b*p,p)}},vertexShader:Ce,fragmentShader:ge+Re+`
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
    }`})}function Rt(n,t,l,o){return new ae({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new Z},sun:{value:new L},plate:{value:n.texture},depth:{value:n.depthTexture},pixel:{value:new Z},solarDisk:{value:new ve},solarFront:{value:0},nearClip:{value:t},farClip:{value:l},focus:{value:o}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${ge}
${Re}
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
}`})}function Tt(n,t,l,o){const h=Math.tan(Y.degToRad(t.fov)/2),u=l.clone().project(t),p=l.length()*Math.tan(o),b=p/(-2*l.z*h);n.uniforms.solarDisk.value.set(.5*u.x+.5,.5*u.y+.5,b/t.aspect,b);const i=l.clone().setLength(l.length()-p*1.15).project(t);n.uniforms.solarFront.value=i.z*.5+.5}const Ft=["Metals","Volatiles","Fissiles","Crystals"];function Pt(n,t,l,o,h,u,p,b){const i=ze(l),g=n.world.systems.filter(j=>j.id!==t.id),M=g[Math.floor(i()*g.length)],[m,a]=i()<.5?[t,M]:[M,t],D=m.planets[Math.floor(i()*m.planets.length)],P=a.planets[Math.floor(i()*a.planets.length)],r=ct(n,m.id,a.id,n.local(m.id).berth(D.id),n.local(a.id).berth(P.id),0,n.rulebook.economy.ftl,void 0,{directFtl:!0}),d=Ft.filter(j=>(D.resources[j]??0)>0),f=p?"kit":d.length&&i()>.14?d[Math.floor(i()*d.length)]:"empty",k=j=>new L().fromArray(pt(n,r,j)),C=r.ftlEnd-r.ftlStart,x=r.ftlStart+C*(.35+.28*i()),T=k(x),z=Math.min(C*.43,6+i()*12),R=k(x-z*.5),w=k(x+z*.5).sub(R),U=Math.max(u.gateDepth+8,23),q=[[U,U+7],[55,82],[155,249],[U+9,53],[94,141]],[F,c]=q[o],e=Y.lerp(F,c,i()),v=i()<.5?-1:1,$=Y.degToRad((i()<.55?b.convoyAngle:b.crossingAngle)+(i()-.5)*28),y=(.13+.62*i())*(i()<.5?-1:1),S=new L(v*Math.cos($),v*Math.sin($),y).normalize(),E=Math.sqrt(48*e)*u.lens*(1.25+.7*i())/Math.max(.001,w.length()),B=new Ie().setFromUnitVectors(w.normalize(),S),W=(i()-.5)*1.55,I=o===0?.13+.62*i():-.22+1.04*i(),O=new L(W*e*u.lens*h,I*e*u.lens,-e),H=O.clone().addScaledVector(S,u.planet.clone().sub(O).dot(S)).sub(u.planet),A=u.planetaryRadius*1.1;H.length()<A&&O.addScaledVector(H.clone().normalize(),A-H.length());const G=j=>k(j).sub(T).multiplyScalar(E).applyQuaternion(B).add(O),Q=C/64;let N=x,X=x;for(let j=0;j<=64;j++){const _=r.ftlStart+j*Q,ee=G(_),ie=-ee.z*u.lens;-ee.z>1&&Math.abs(ee.x)<1.35*h*ie&&Math.abs(ee.y)<1.35*ie&&(N=Math.min(N,_),X=Math.max(X,_))}const oe=Math.max(r.start,N-Q-2),re=Math.min(r.end,X+Q+ut.trailSeconds*2);return{journey:r,position:G,centerTime:x,load:f,depth:e,entry:oe,exit:re,wait:1+i()*5}}function Ut(n){let t=0,l=n(0),o=-l.centerTime,h=0;return u=>{for(u<h&&(t=0,l=n(0),o=-l.centerTime),h=u;u>=o+l.exit+l.wait;){const p=o+l.exit+l.wait;l=n(++t),o=p-l.entry}return{mission:l,at:u-o}}}const At=new L(0,0,1);function _t(n,t,l,o,h,u){const p=new dt(n),b=new ke,i=ze(l.seed^118860577),g=3+Math.floor(i()*3),M=Array.from({length:g},(m,a)=>{const D=a===1&&i()<.72||a>2&&i()<.3,P=D?"builder":"freighter",r=o.children.filter(e=>e.userData.role===P);if(!r.length)throw Error("No flight model for "+P);const d=r[Math.floor(i()*r.length)].clone(!0),f=new Map;function k(e){let v=f.get(e);return v||(v=e.clone(),v instanceof Me&&wt(v),f.set(e,v)),v}d.traverse(e=>{e instanceof K&&(e.material=Array.isArray(e.material)?e.material.map(k):k(e.material))});let C=-1;const x=D?.91:1.1;d.scale.setScalar(x);const T=new L().fromArray(d.userData.stern),z=d.children.filter(e=>e.userData.payload),R=new ft(16777215);b.add(d,R.root);const s=(l.seed^Math.imul(a+1,73244475))>>>0,w=Ut(e=>Pt(p,t,s+Math.imul(e,2654435769)>>>0,a,u,h,D,l)),U=new L,q=new L;function F(e,v,$){const{mission:y,at:S}=w(e*.65),{journey:E,position:B}=y;if(d.visible=R.root.visible=S>=y.entry&&S<y.exit,!d.visible)return;for(const Q of z)Q.visible=y.load!=="empty";d.position.copy(B(S)),q.copy(B(S+.07)).sub(B(S-.07)).normalize(),q.lengthSq()>0&&d.quaternion.setFromUnitVectors(At,q),U.copy(T).multiplyScalar(x).applyQuaternion(d.quaternion).add(d.position);const W=mt(E),I=S>=E.ftlStart&&S<W,O=vt(E,S,B,W),J=-d.position.z,H=$*v.projectionMatrix.elements[5]*x/(2*Math.max(v.near,J)),A=Y.smoothstep(S,y.entry,y.entry+1.2)*(1-Y.smoothstep(S,y.exit-2,y.exit));if(A!==C){for(const[Q,N]of f)N.opacity=Q.opacity*A;C=A}const G=Y.clamp(.3+H*.085,.35,1)*A;R.setColor(ht[y.load]),R.update(U,O,v,$,I?gt(E,S):0,1,H,d.quaternion,S,I,d.position,G)}function c(){R.dispose();for(const e of f.values())e.dispose()}return{draw:F,dispose:c}});return{group:b,draw(m,a,D){for(const P of M)P.draw(m,a,D)},dispose(){for(const m of M)m.dispose();b.clear()}}}function jt(n,t,l,o,h,u,p,b,i,g,M){const m=new le(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:we,magFilter:we,generateMipmaps:!1}),a=new ue(2,2),D=new ae({uniforms:{body:{value:t.depthTexture},rocks:{value:l.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),P=new ne;P.add(new K(a,D));try{n.setRenderTarget(m),n.render(P,new he)}finally{n.setRenderTarget(null),a.dispose(),D.dispose()}const r=o.rings,d=o.data.appearance.rings,f=r?.material.uniforms.uRingMap.value.clone();f&&(f.needsUpdate=!0);const k=o.root.scale.x,C=new ve,x={dustColumn:{value:M},filmedDepth:{value:m.texture},plateShift:{value:C},bufferSize:{value:new Z},shotLens:{value:new Z(b*u/p,b)},ringPos:{value:o.root.position},ringNormal:{value:new L(0,1,0).applyQuaternion(o.tilt.quaternion)},bandMap:{value:f??m.texture},band:{value:new L((d?.innerRadius??0)*k,(d?.outerRadius??0)*k,d?.opacity??0)},clipDistance:{value:new Z}},T=ge+`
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
    }`;return{bind(z,R){x.clipDistance.value.set(R.near,R.far);const s=new Set;z.traverse(w=>{if(w instanceof K||w instanceof Oe)for(const U of Array.isArray(w.material)?w.material:[w.material])s.add(U)});for(const w of s){w.transparent=!0;const U=w.onBeforeCompile,q=w.customProgramCacheKey();w.customProgramCacheKey=()=>q+"/orbital-transmission",w.onBeforeCompile=function(F,c){U.call(this,F,c),Object.assign(F.uniforms,x),F.fragmentShader=T+`
`+F.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},w.needsUpdate=!0}n.getDrawingBufferSize(x.bufferSize.value)},move(z,R){const s=h*(1/ce-1/i),w=h*(1/ce-1/g);C.set(z*s/u,R*s/p,z*w/u,R*w/p)},dispose(){f?.dispose(),m.dispose()}}}async function Jt(n,t,l,o,h){const u=[],p=[],b=()=>{for(;p.length;)p.pop()()},i=()=>{for(b();u.length;)u.pop()()};h.addEventListener("abort",i,{once:!0});function g(M,m,a=u){return h.aborted&&(m(M),h.throwIfAborted()),a.push(()=>m(M)),M}try{const M=async(e,v=u)=>g(await Fe(e,h),te,v),m=new URL(bt("assets/asteroids/belt-scans.glb"),new URL("../../",t)),[a,D,P]=await Promise.all([M(t),Pe(l,h).then(e=>g(e,te)),M(m.href,p)]);h.throwIfAborted();const r=g(new Ge({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),e=>{e.dispose(),e.forceContextLoss()});if(!r.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");r.shadowMap.autoUpdate=!1,r.shadowMap.type=Ne,r.toneMapping=Ze,r.toneMappingExposure=1.03;const d=g(new ne,e=>{e.remove(a),te(e)}),f=new $e(40,1,1,550),k=new L,C=new L,x=new He(16777215,5.1);d.add(x),x.castShadow=!0,x.shadow.autoUpdate=!1,x.target=a,Object.assign(x.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),x.shadow.camera.updateProjectionMatrix(),x.shadow.mapSize.set(1024,1024),x.shadow.normalBias=.007,u.push(()=>x.shadow.dispose()),a.traverse(e=>{e instanceof K&&(e.castShadow=!0,e.receiveShadow=!0)});for(const e of a.children)e.visible=[o.frame,o.emitter,o.service].includes(e.userData.choice);a.rotation.set(o.pitch,o.yaw,o.roll,"ZXY"),d.add(a);const T=g(new ne,te,p),z=g(kt(r,o),e=>{T.remove(e.group),e.dispose()},p);T.add(z.group),x.color.copy(z.starlight);const R=g(new st,e=>{T.remove(e.group,e.dust),e.dispose()},p);R.group.rotation.y=o.orbit.node,T.add(R.group,R.dust);const s=Ue(o,P,C,z.starlight);d.add(s.group);const w=g(new le(1,1,{type:fe,samples:Math.min(2,r.capabilities.maxSamples),depthTexture:new be(1,1)}),e=>e.dispose(),p),U=g(new ne,te,p),q=new he,F=Rt(w,f.near,f.far,13);U.add(new K(new ue(2,2),F)),p.push(()=>{d.remove(s.group),te(s.group),s.dispose()});async function c({width:e,height:v,density:$}){f.aspect=e/v;const y=Ae(o,f.aspect),S=y.lens;f.fov=Y.radToDeg(2*Math.atan(S)),f.updateProjectionMatrix(),a.position.copy(y.gate),a.scale.setScalar(y.gateRadius),F.uniforms.focus.value=y.gateDepth,C.copy(y.light),k.copy(C).multiplyScalar(320),x.position.copy(C).multiplyScalar(22).add(a.position),_e(a,y.planet,y.planetaryRadius,C,o.solarRadius),T.background=z.layout(y,k,f,e,v),T.backgroundIntensity=2.15;const E=s.layout(y,f.aspect,r),B=g(zt(r,E,S,f.aspect,z.noise,y.gateDepth+5),A=>A.dispose());F.uniforms.dustColumn.value=B.texture,F.uniforms.shotLens.value.set(S*f.aspect,S),F.uniforms.sun.value.copy(C);const W=Math.min($,2,Math.sqrt(63e5/(e*v))),I=Math.max(1,Math.round(e*W)),O=Math.max(1,Math.round(v*W));r.setSize(I,O,!1),R.update(f,-y.planet.z,W,v/(2*S),!0),w.setSize(I,O),F.uniforms.pixel.value.set(1/I,1/O),r.setClearColor(0,0);const J=[];async function H(A){const G=await createImageBitmap(n);J.push({bitmap:G,depth:A}),h.throwIfAborted()}try{let A=function(V){const{x:pe,y:de}=xt(V*1e3);_.position.set(pe,de,0),_.updateMatrixWorld(),_.projectionMatrix.copy(ee),_.projectionMatrix.elements[8]-=2*pe*N/(ce*e),_.projectionMatrix.elements[9]-=2*de*N/(ce*v),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),X.move(pe,de),oe.clock.value=V,j.draw(V,_,v),r.render(d,_)};r.setRenderTarget(w),r.render(T,f),Tt(F,f,k,o.solarRadius),r.setRenderTarget(null),r.render(U,q),await H(-y.planet.z),a.visible=!1,s.group.visible=!0;const G=g(new le(I,O,{type:fe,samples:Math.min(2,r.capabilities.maxSamples),depthTexture:new be(I,O)}),V=>V.dispose(),p);r.setRenderTarget(G),r.render(d,f);const Q=Ct(G,w,B.texture,f.near,f.far,C,S,f.aspect);U.children[0].material=Q,F.dispose(),r.setRenderTarget(null),r.render(U,q),await H(E.depth);const N=v/(2*S),X=g(jt(r,w,G,z.planet,N,e,v,S,-y.planet.z,E.depth,B.texture),V=>V.dispose());z.star.visible=!1,u.push(St(r,T,a,y.gate,null,f.near,f.far));const oe=g(je(r,o,y,f.aspect,P,z.starlight),V=>V.dispose());b(),d.add(oe.group);const re=Math.min(W,1.5,Math.sqrt(37e5/(e*v)));re<W&&r.setSize(Math.round(e*re),Math.round(v*re),!1);const j=g(_t(z.world,z.home,o,D,y,f.aspect),V=>{d.remove(V.group),V.dispose()});d.add(j.group);const _=f.clone(),ee=_.projectionMatrix.clone();a.visible=!0,g(Qe(a,d),V=>V.dispose()),r.shadowMap.enabled=!0,r.shadowMap.needsUpdate=!0,x.shadow.needsUpdate=!0,X.bind(j.group,_),X.bind(oe.group,_);const ie={width:e,height:v,focal:N,layers:J};return A(0),{film:ie,draw:A}}catch(A){for(const G of J)G.bitmap.close();throw A}}return c}catch(M){throw i(),M}}export{Jt as showShot};
