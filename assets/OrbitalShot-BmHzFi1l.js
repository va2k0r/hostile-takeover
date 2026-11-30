import{c as X,V as T,d as We,K as _e,a8 as Ne,a9 as we,aa as Ze,S as te,A as Ge,ab as Le,ac as Qe,ad as ke,ae as $e,af as Xe,Q as Y,b as Ke,M as H,k as $,a6 as pe,s as Re,G as Se,a as De,a2 as ce,W as re,ag as fe,ah as ue,q as Ye,D as He,O as Je,C as Ae,i as et,F as Te,o as Ve,y as tt,Z as at,ai as ot,aj as nt,U as rt,$ as st,ak as Fe,P as it,a3 as lt}from"./three-hA4haatT.js";import{aM as ct,b5 as ut,b6 as dt,i as pt}from"./orbitalAssembly-CCRSnYtF.js";import{ap as ft,a9 as mt,bt as ht,bc as vt,bd as gt,bu as yt,be as xt,bf as wt,bb as bt,bh as Mt,al as St,bg as Dt,Q as zt,ag as Ct,j as kt,X as Rt,ai as At,ad as Tt,ae as Ft,ab as Ut,af as Pt,ba as Ue,b5 as _t}from"./asteroidSurface-CFfHlhTp.js";import{a6 as Pe}from"./rules-BVknCEbC.js";import{c as de,b as Lt,t as Vt}from"./game-8gZI50Z_.js";import{r as ze,m as qt}from"./modelUrl-vknBmY5G.js";import"./productionCosts-D3Rgogo5.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function qe(e,t,c,n){const o=e.dot(c);if(o<=0)return 1;const i=e.lengthSq(),u=Math.asin(Math.min(1,t/Math.sqrt(i))),x=Math.sqrt(Math.max(0,i-o*o));return ct(n,u,Math.atan2(x,o))}function Et(e,t,c,n,o){e.updateWorldMatrix(!0,!0);const i=new T,u=new Set;e.traverseVisible(x=>{if(!(x instanceof X))return;const s=x.geometry.getAttribute("position"),v=new Uint8Array(s.count);for(let M=0;M<v.length;M++)i.fromBufferAttribute(s,M).applyMatrix4(x.matrixWorld),i.subVectors(t,i),v[M]=Math.round(255*qe(i,c,n,o));x.geometry.setAttribute("solarExposure",new We(v,1,!0));for(const M of Array.isArray(x.material)?x.material:[x.material])M instanceof _e&&u.add(M)});for(const x of u)x.onBeforeCompile=s=>{s.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),s.fragmentShader=`varying float vSolarExposure;
`+s.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},x.needsUpdate=!0}function jt(e,t,c,n,o,i,u){const x=new Ne(64,{type:we}),s=new Ze(i,u,x),v=t.background,M=t.backgroundIntensity,g=new Map;try{t.background=o,t.backgroundIntensity=.8,s.position.copy(n),s.update(e,t),c.traverse(m=>{if(m instanceof X)for(const w of Array.isArray(m.material)?m.material:[m.material])w instanceof _e&&g.set(w,w.envMap)});for(const m of g.keys())m.envMap=x.texture,m.needsUpdate=!0}catch(m){throw x.dispose(),m}finally{t.background=v,t.backgroundIntensity=M}return()=>{for(const[m,w]of g)m.envMap=w,m.needsUpdate=!0;x.dispose()}}function Bt(e,t,c,n){const i=new te({uniforms:{radius:{value:6},field:{value:t},light:{value:c},phase:{value:n%4093/71}},vertexShader:`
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
      }`,side:Le,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ge}),u=new X(e,i);return u.frustumCulled=!1,u.renderOrder=-2,u}function Ot(e,t,c){const n=new te({uniforms:{surface:{value:1/t},density:{value:c}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Le,blending:Xe,blendSrc:ke,blendDst:$e,blendSrcAlpha:ke,blendDstAlpha:Qe}),o=new X(e,n);return o.renderOrder=0,o}const ye=40,xe=2.73,It=new T(0,0,-1),be=new T(0,1,0),Wt=new T(0,0,1);function Nt(e,t){const{semilatus:c,eccentricity:n,node:o,inclination:i,anomaly:u}=e.orbit,x=new T(Math.cos(o),0,-Math.sin(o)),s=new T(-Math.sin(o)*Math.cos(i),Math.sin(i),-Math.cos(o)*Math.cos(i)),v=new T().crossVectors(x,s),M=x.clone().multiplyScalar(Math.cos(u)).addScaledVector(s,Math.sin(u)),g=new T().crossVectors(v,M),m=ye*c/(1+n*Math.cos(u)),w=M.clone().multiplyScalar(m),P=Math.asin(ye/m),b=P+e.solarClearance,r=M.clone().multiplyScalar(-Math.cos(b)).addScaledVector(v,Math.sin(b)*Math.cos(e.solarBearing)).addScaledVector(g,Math.sin(b)*Math.sin(e.solarBearing)),A=H.clamp((1.3-t)/.7,0,1),l=Math.tan(P)/(e.radius*(1-.22*A))*Math.max(1,.52/t),U=e.planetX*(1-.63*A),C=e.planetY-.05*A,S=new T(U*t*l,C*l,-1).normalize(),k=new Y().setFromRotationMatrix(new Ke().makeBasis(g,v,M)).multiply(new Y().setFromAxisAngle(Wt,e.northAngle)).multiply(new Y().setFromUnitVectors(S,It)),h=k.clone().invert();if(e.angle===2){const a=H.smoothstep(t,.95,1.55),R=new T((.536+.07*Math.sin(o))*t*l,(.204+.06*Math.sin(u+o))*l,-1).normalize(),L=r.clone().applyQuaternion(h),D=new Y().setFromUnitVectors(L,R);h.premultiply(new Y().identity().slerp(D,a)),k.copy(h).invert()}const d=w.clone().negate().applyQuaternion(h),p=r.clone().applyQuaternion(h),F=new $(-p.x/(p.z*l*t),-p.y/(p.z*l)),V=h.clone().multiply(new Y().setFromAxisAngle(be,e.rotationPhase)),f=xe/(e.size*(1-.52*A)*l),z=new T(e.heroX*(1-.26*A)*t*l,(e.heroY+.4*A)*l,-1).multiplyScalar(f),y=1.36*xe+f*Math.tan(e.solarRadius)+.36;if(z.clone().cross(p).lengthSq()<y*y){const a=z.x*p.x+z.z*p.z,R=1-p.y*p.y,L=z.x*z.x+z.z*z.z-a*a-y*y;z.y=(a*p.y+Math.sqrt(Math.max(0,(a*p.y)**2-R*L)))/R}return{observer:w,sunDirection:r,limbAngle:P,sensorToWorld:k,planet:d,light:p,sunNdc:F,bodyAttitude:V,gate:z,gateDepth:f,gateRadius:xe,planetaryRadius:ye,lens:l}}function Zt(e,t){const c=e.clone().normalize().negate(),n=new T(1,0,0).addScaledVector(c,-c.x).normalize(),o=c.clone().cross(n),i=n.multiplyScalar(Math.cos(t.ringRoll)).addScaledVector(o,Math.sin(t.ringRoll)),u=t.angle===0?1:-1,x=c.clone().cross(i).multiplyScalar(u*Math.sqrt(1-t.ringOpening**2)).addScaledVector(c,t.ringOpening);return new Y().setFromUnitVectors(be,x).multiply(new Y().setFromAxisAngle(be,t.rotationPhase))}function Gt(e,t){const c=ft("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),n=Pe[((t.seed>>>4)+t.angle)%Pe.length],o=c.systems.flatMap(f=>f.planets.map((z,y)=>({system:f,data:z,index:y}))),i=o.filter(f=>!!f.data.appearance.rings===t.preferRings),u=i.filter(f=>f.data.kind===n),x=u.length?u:i.length?i:o,{system:s,data:v,index:M}=x[t.seed%x.length],g=new mt(new ht(s)),m=vt(),w=new gt(m,void 0,Math.min(yt,e.capabilities.maxTextureSize)),P=new xt(m);w.bake(e,{kind:v.kind,seed:v.appearance.seed});const b=new pe(2,2),r=new Re(1,48,32),A={value:0},l=new wt(s.star,r,b,m,g.light.uStarlight.value,P.medium,void 0,A),U=Bt(r,m,l.color,t.seed);l.group.add(U),P.setStars([{data:s,frame:g,position:g.origin,star:{color:g.light.uStarlight.value,luminosity:l.luminosity}}]);const C=new Se,S=new Re(1,128,72),k=bt(),h={value:0};C.add(l.group);const d=Mt(v,g,C,M,{sphere:S,moonSphere:S,medium:P.medium,surfaces:w,noise:m,clouds:h,activity:A,detailSwitches:{value:new De(1,1,1,1)},fineSurfaceLight:{value:!0}}),p={uStar:{value:new T},uStarRadius:{value:0}};for(const f of[d.surface,d.clouds,d.atmosphere,d.rings])f&&Object.assign(f.material.uniforms,p);d.surface.material.defines={...d.surface.material.defines,ORBITAL_EXPOSURE:1},d.orbit.visible=!1;for(const f of d.moons)f.mesh.visible=!1;d.surface.material.uniforms.uSurfaceDetail.value=1,d.surface.material.transparent=!1,d.clouds&&(d.clouds.visible=!0,d.clouds.material.uniforms.uOpacity.value=1);const F=d.atmosphere&&Ot(S,d.atmosphere.scale.x,v.appearance.atmosphere);F&&d.atmosphere.add(F);const V=new T(0,1,0);return{group:C,world:c,noise:m,home:s,planet:d,star:l.group,starlight:g.light.uStarlight.value,layout(f,z,y,a,R){const L=R*y.projectionMatrix.elements[5]*f.planetaryRadius/f.planet.length();Dt(d,k,L,R),g.origin.copy(z),l.group.position.copy(z);const D=z.length()*Math.tan(t.solarRadius);l.photograph(D,10),g.light.uStarRadius.value=D;const _=1e5*f.planetaryRadius;p.uStar.value.copy(f.light).multiplyScalar(_),p.uStarRadius.value=_*Math.sin(t.solarRadius),g.light.uShadowCount.value=s.planets.length,g.light.uPlanets.value[M].set(f.planet.x,f.planet.y,f.planet.z,f.planetaryRadius);const q=d.rings?Zt(f.planet,t):f.bodyAttitude;return d.rings&&(d.rings.material.uniforms.uCasterMask.value=1<<M),d.surface.material.uniforms.uRingNormal.value.copy(V).applyQuaternion(q),d.root.position.copy(f.planet),d.root.scale.setScalar(f.planetaryRadius),d.tilt.quaternion.copy(q),y.updateMatrixWorld(),P.background(e,y,!0,!0,!0,!1,{width:a,height:R})},dispose(){St(d),F?.material.dispose(),U.material.dispose(),l.dispose(),b.dispose(),r.dispose(),S.dispose(),k.dispose(),P.dispose(),w.dispose(),m.dispose()}}}const Me=14,le=120,Ee="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",Ce=`
uniform sampler2D dustColumn;
float beltBin(vec2 uv,float i){
  if(i<0.)return 1.;
  vec2 p=vec2(clamp(uv.x,0.,1.),(floor(i/4.)+clamp(uv.y,.5/${le}.,1.-.5/${le}.))/4.);
  return texture2D(dustColumn,p)[int(mod(i,4.))];
}
float beltTransmission(vec2 uv,float depth){
  float bin=clamp(depth/${Me}.-1.,-1.,15.);
  float i=floor(bin);return mix(beltBin(uv,i),beltBin(uv,min(15.,i+1.)),fract(bin));
}`,je=`
vec3 dustLight(vec3 ray,vec3 sun){
  float scattering=.23+.77*pow(max(0.,dot(ray,sun)),23.);
  return vec3(.104,.083,.066)*scattering;
}`;function Qt(e,t,c,n,o,i){const u=new ce(Math.max(96,Math.min(320,Math.round(le*n))),4*le,{depthBuffer:!1}),x=new pe(2,2),s=new te({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:o},center:{value:t.center},pole:{value:t.pole},radius:{value:t.radius},tube:{value:new $(t.width,t.thickness)},lens:{value:new $(c*n,c)},minimumDepth:{value:i},panelSize:{value:new $(u.width,le)}},vertexShader:Ee,fragmentShader:`precision highp sampler3D;
    uniform sampler3D grain;uniform vec3 center,pole;uniform vec2 tube,lens,panelSize;uniform float radius,minimumDepth;
    varying vec2 uv0;
    void main(){
      float panel=floor(gl_FragCoord.y/panelSize.y);
      vec2 uv=vec2(gl_FragCoord.x,mod(gl_FragCoord.y,panelSize.y))/panelSize;
      vec3 ray=vec3((uv*2.-1.)*lens,-1.);
      vec4 channels=vec4(1.);float column=0.;
      for(int i=0;i<96;i++){
        float z=(float(i)+.5)*(${Me}./6.);
        vec3 point=z*ray-center;
        float h=dot(point,pole),dr=length(point-h*pole)-radius;
        if(abs(dr)<3.9*tube.x&&abs(h)<5.*tube.y&&z>minimumDepth){
          vec2 cloud=textureLod(grain,point*.022,0.).rg;
          vec2 filaments=textureLod(grain,point*.076,0.).rg;
          vec2 coord=vec2(dr/(1.15*tube.x),(h+(cloud.r-.5)*tube.y*2.5)/(1.22*tube.y));
          float filon=.44+1.25*smoothstep(.31,.76,.6*cloud.r+.4*filaments.r);
          float density=exp(-.5*dot(coord,coord))*filon*smoothstep(.24,.76,.67*cloud.r+.33*filaments.g);
          column+=density*length(ray)*(${Me}./6.)*.060*smoothstep(minimumDepth,minimumDepth+5.,z);
        }
        if(i%6==5){int j=i/6; if(j/4==int(panel))channels[j%4]=exp(-column);
          if(j==int(panel)*4+3)break;}
      }
      gl_FragColor=channels;
    }`}),v=new re;v.add(new X(x,s));const M=e.getRenderTarget();try{return e.setRenderTarget(u),e.render(v,new fe),u}catch(g){throw u.dispose(),g}finally{e.setRenderTarget(M),x.dispose(),s.dispose()}}function $t(e,t,c,n,o,i,u,x){return new te({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:e.texture},rockZ:{value:e.depthTexture},worldZ:{value:t.depthTexture},dustColumn:{value:c},clip:{value:new $(n,o)},sun:{value:i},lens:{value:new $(x*u,u)}},vertexShader:Ee,fragmentShader:Ce+je+`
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
    }`})}function Xt(e,t,c,n){return new te({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new $},sun:{value:new T},plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new $},solarDisk:{value:new De},solarFront:{value:0},nearClip:{value:t},farClip:{value:c},focus:{value:n}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${Ce}
${je}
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
}`})}const Kt=["Metals","Volatiles","Fissiles","Crystals"];function Yt(e,t,c,n,o,i,u,x){const s=ze(c),v=e.world.systems.filter(W=>W.id!==t.id),M=v[Math.floor(s()*v.length)],[g,m]=s()<.5?[t,M]:[M,t],w=g.planets[Math.floor(s()*g.planets.length)],P=m.planets[Math.floor(s()*m.planets.length)],b=zt(e,g.id,m.id,e.local(g.id).berth(w.id),e.local(m.id).berth(P.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),r=Kt.filter(W=>(w.resources[W]??0)>0),A=u?"kit":r.length&&s()>.14?r[Math.floor(s()*r.length)]:"empty",l=W=>new T().fromArray(kt(e,b,W)),U=b.ftlEnd-b.ftlStart,C=b.ftlStart+U*(.35+.28*s()),S=l(C),k=Math.min(U*.43,6+s()*12),h=l(C-k*.5),p=l(C+k*.5).sub(h),F=Math.max(i.gateDepth+8,23),V=[[F,F+7],[55,82],[155,249],[F+9,53],[94,141]],[f,z]=V[n],y=H.lerp(f,z,s()),a=s()<.5?-1:1,R=H.degToRad((s()<.55?x.convoyAngle:x.crossingAngle)+(s()-.5)*28),L=(.13+.62*s())*(s()<.5?-1:1),D=new T(a*Math.cos(R),a*Math.sin(R),L).normalize(),_=Math.sqrt(48*y)*i.lens*(1.25+.7*s())/Math.max(.001,p.length()),q=new Y().setFromUnitVectors(p.normalize(),D),G=(s()-.5)*1.55,O=n===0?.13+.62*s():-.22+1.04*s(),B=new T(G*y*i.lens*o,O*y*i.lens,-y),N=B.clone().addScaledVector(D,i.planet.clone().sub(B).dot(D)).sub(i.planet),I=i.planetaryRadius*1.1;N.length()<I&&B.addScaledVector(N.clone().normalize(),I-N.length());const E=W=>l(W).sub(S).multiplyScalar(_).applyQuaternion(q).add(B),j=U/64;let J=C,oe=C;for(let W=0;W<=64;W++){const ee=b.ftlStart+W*j,ae=E(ee),ne=-ae.z*i.lens;-ae.z>1&&Math.abs(ae.x)<1.35*o*ne&&Math.abs(ae.y)<1.35*ne&&(J=Math.min(J,ee),oe=Math.max(oe,ee))}const me=Math.max(b.start,J-j-2),se=Math.min(b.end,oe+j+Ct.trailSeconds*2);return{journey:b,position:E,centerTime:C,load:A,depth:y,entry:me,exit:se,wait:1+s()*5}}function Ht(e){let t=0,c=e(0),n=-c.centerTime,o=0;return i=>{for(i<o&&(t=0,c=e(0),n=-c.centerTime),o=i;i>=n+c.exit+c.wait;){const u=n+c.exit+c.wait;c=e(++t),n=u-c.entry}return{mission:c,at:i-n}}}const Jt=new T(0,0,1);function ea(e,t,c,n,o,i){const u=new Rt(e),x=new Se,s=ze(c.seed^118860577),v=3+Math.floor(s()*3),M=Array.from({length:v},(g,m)=>{const w=m===1&&s()<.72||m>2&&s()<.3,P=w?"builder":"freighter",b=n.children.filter(y=>y.userData.role===P);if(!b.length)throw Error("No flight model for "+P);const r=b[Math.floor(s()*b.length)].clone(!0),A=new Map;function l(y){let a=A.get(y);return a||(a=y.clone(),A.set(y,a)),a}r.traverse(y=>{y instanceof X&&(y.material=Array.isArray(y.material)?y.material.map(l):l(y.material))});let U=-1;const C=w?.91:1.1;r.scale.setScalar(C);const S=new T().fromArray(r.userData.stern),k=r.children.filter(y=>y.userData.manifest),h=new At(16777215);x.add(r,h.root);const d=(c.seed^Math.imul(m+1,73244475))>>>0,p=Ht(y=>Yt(u,t,d+Math.imul(y,2654435769)>>>0,m,i,o,w,c)),F=new T,V=new T;function f(y,a,R){const{mission:L,at:D}=p(y),{journey:_,position:q}=L;if(r.visible=h.root.visible=D>=L.entry&&D<L.exit,!r.visible)return;for(const j of k)j.visible=j.userData.manifest===L.load;r.position.copy(q(D)),V.copy(q(D+.07)).sub(q(D-.07)).normalize(),V.lengthSq()>0&&r.quaternion.setFromUnitVectors(Jt,V),F.copy(S).multiplyScalar(C).applyQuaternion(r.quaternion).add(r.position);const G=Tt(_),O=D>=_.ftlStart&&D<G,B=Ft(_,D,q,G),K=-r.position.z,N=R*a.projectionMatrix.elements[5]*C/(2*Math.max(a.near,K)),I=H.smoothstep(D,L.entry,L.entry+1.2)*(1-H.smoothstep(D,L.exit-2,L.exit));if(I!==U){for(const[j,J]of A)J.opacity=j.opacity*I;U=I}const E=H.clamp(.3+N*.085,.35,1)*I;h.setColor(Ut[L.load]),h.update(F,B,a,R,O?Pt(_,D):0,1,N,r.quaternion,D,O,r.position,E)}function z(){h.dispose();for(const y of A.values())y.dispose()}return{draw:f,dispose:z}});return{group:x,draw(g,m,w){for(const P of M)P.draw(g,m,w)},dispose(){for(const g of M)g.dispose();x.clear()}}}function ta(e,t,c,n,o,i,u,x,s,v,M){const g=new ce(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:ue,magFilter:ue,generateMipmaps:!1}),m=new pe(2,2),w=new te({uniforms:{body:{value:t.depthTexture},rocks:{value:c.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),P=new re;P.add(new X(m,w));try{e.setRenderTarget(g),e.render(P,new fe)}finally{e.setRenderTarget(null),m.dispose(),w.dispose()}const b=n.rings,r=n.data.appearance.rings,A=b?.material.uniforms.uRingMap.value.clone();A&&(A.needsUpdate=!0);const l=n.root.scale.x,U=new De,C={dustColumn:{value:M},filmedDepth:{value:g.texture},plateShift:{value:U},bufferSize:{value:new $},shotLens:{value:new $(x*i/u,x)},ringPos:{value:n.root.position},ringNormal:{value:new T(0,1,0).applyQuaternion(n.tilt.quaternion)},bandMap:{value:A??g.texture},band:{value:new T((r?.innerRadius??0)*l,(r?.outerRadius??0)*l,r?.opacity??0)},clipDistance:{value:new $}},S=Ce+`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${Lt};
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
    }`;return{bind(k,h){C.clipDistance.value.set(h.near,h.far);const d=new Set;k.traverse(p=>{if(p instanceof X||p instanceof Ye)for(const F of Array.isArray(p.material)?p.material:[p.material])d.add(F)});for(const p of d)p.transparent=!0,p.onBeforeCompile=F=>{Object.assign(F.uniforms,C),F.fragmentShader=S+`
`+F.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},p.needsUpdate=!0;e.getDrawingBufferSize(C.bufferSize.value)},move(k,h){const d=o*(1/de-1/s),p=o*(1/de-1/v);U.set(k*d/i,h*d/u,k*p/i,h*p/u)},dispose(){A?.dispose(),g.dispose()}}}function aa(e,t,c){const{planet:n,lens:o}=t,i=Math.max(t.gateDepth+24,52),u=.49+.095*Math.sin(e.orbit.node),s=new T(0,u*o*i,-i).clone().sub(n),v=s.length(),M=-e.side*(.18+.095*Math.sin(e.orbit.anomaly)),g=-(s.x+M*s.y)/(s.z-u*o*s.y),m=new T(1,M-u*o*g,g).normalize();s.normalize();const w=s.clone().cross(m).normalize(),P=v*.07,b=v*.022;function r(l,U,C,S){const k=v+U*P;return S.copy(n).addScaledVector(s,k*Math.cos(l)).addScaledVector(m,k*Math.sin(l)).addScaledVector(w,C*b)}function A(l){const U=l*o*c,C=v*(s.x+U*s.z),S=v*(m.x+U*m.z),k=Math.atan2(S,C),h=Math.acos(H.clamp(-(n.x+U*n.z)/Math.hypot(C,S),-1,1)),d=V=>Math.atan2(Math.sin(V),Math.cos(V)),p=d(k-h),F=d(k+h);return Math.abs(p)<Math.abs(F)?p:F}return{center:n,radius:v,radial:s,tangent:m,pole:w,width:P,thickness:b,depth:i,point:r,nearAngle:A}}const Be=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function oa(e){return new te({uniforms:e,toneMapped:!1,side:He,vertexShader:Be+`
      void main(){vec3 p=mat3(instanceMatrix)*position/length(instanceMatrix[0].xyz);
        shadowCoordinate(p);gl_Position=vec4(2.*shadowUv-1.,2.*receiverZ-1.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}"})}function na(e,t){return new te({uniforms:e,vertexColors:t,defines:t?{RESOLVED_ROCK:1}:{},vertexShader:Be+`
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
      }`})}function ra(e,t,c,n,o){const i=new Se,u=new re,x=10,s=1024,v=new ce(s,s,{minFilter:ue,magFilter:ue}),M=new T,g=new T,m=new T,w=new T,P=new T,b=ze(e.seed^12240659),r=new Je,A=new Ae,l=(Math.floor(e.seed/4)+3)%Ue.length;let U=0;const C=Ue.flatMap((S,k)=>{const h=new et;return h.setAttribute("position",new Te(S.positions,3)),h.setAttribute("normal",new Te(S.normals,3)),h.setIndex(S.indices),[2,18,510].map((d,p)=>{const F=p<2,V=F?t.getObjectByName(S.name+(p===0?"-near":"-middle")).geometry:h,f={sun:{value:n},starlight:{value:o},grain:{value:c},planet:{value:m},beltPole:{value:w},rockShadow:{value:v.texture},firstTile:{value:U},cells:{value:x},solarRight:{value:M},solarUp:{value:g},shadowPixel:{value:1/s}};F&&(U+=d);const z=na(f,F),y=F?oa(f):null,a=new Ve(V,z,d),R=new tt(new Float32Array(d),1);V.setAttribute("sunExposure",R),a.frustumCulled=!1,i.add(a);const L=Array.from({length:d},(D,_)=>{const q=p===0?_===0:b()<.59,G=k===l&&p===0?-e.side*(.6+.13*b()):p===0?-.94+(k+.18+.52*b())*.38:(b()*2-1)*1.38,O=p===2&&_%4===0,B=O?Math.sin(_%7*4.17+e.orbit.node)*1.2+.14*G:G,K=b()*2*Math.PI,N=(b()-b())*2,I=(b()-b())*2.5,E=p===0?k===l?q?.215:.11:.048+.065*b():p===1?.009+.03*b()**2:9e-4+.009*b()**3;return{near:q,x:B,phase:K,lane:N,elevation:O?I*.35+.4*Math.sin(_%7):I,radius:E,tilt:[b()*6.28,b()*6.28,b()*6.28],coat:[b(),b(),b()]}});return{mesh:a,caster:y,material:z,pieces:L}})});return{group:i,layout(S,k,h){const d=aa(e,S,k);m.copy(S.planet),w.copy(d.pole),M.crossVectors(n,Math.abs(n.y)<.9?new T(0,1,0):new T(1,0,0)).normalize(),g.crossVectors(n,M).normalize();for(const{mesh:f,pieces:z}of C){let y=0;for(const a of z){const R=a.near?d.nearAngle(a.x):a.phase,L=.45*Math.sin(3*R+e.orbit.node)+.23*Math.sin(8*R);if(d.point(R,a.lane+L,a.elevation,r.position),-r.position.z<S.gateDepth+5)continue;const D=a.radius*d.depth*S.lens,_=D+-r.position.z*Math.tan(e.solarRadius)*1.4;P.copy(r.position).cross(n).lengthSq()<_*_||(r.scale.setScalar(D),r.rotation.set(a.tilt[0],a.tilt[1],a.tilt[2]),r.updateMatrix(),f.setMatrixAt(y,r.matrix),f.geometry.getAttribute("sunExposure").setX(y,qe(P.subVectors(m,r.position),S.planetaryRadius,n,e.solarRadius)),f.setColorAt(y++,A.setRGB(a.coat[0],a.coat[1],a.coat[2])))}f.geometry.getAttribute("sunExposure").needsUpdate=!0,f.count=y,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}const p=h.getClearColor(new Ae),F=h.getClearAlpha(),V=h.getRenderTarget();try{for(const{mesh:f,caster:z}of C)z&&(f.material=z,u.add(f));h.setRenderTarget(v),h.setClearColor(16777215,1),h.render(u,new fe)}finally{for(const{mesh:f,material:z,caster:y}of C)y&&(f.material=z,i.add(f));h.setRenderTarget(V),h.setClearColor(p,F)}return d},dispose(){v.dispose();for(const S of C)S.caster?.dispose()}}}async function sa(e,t){const c=await fetch(e,{signal:t});if(!c.ok)throw Error("Cinematic asset unavailable: "+e);return c}function ie(e){const t=new Set,c=new Set,n=new Set;e.traverse(o=>{if(o instanceof Ve&&o.dispose(),o instanceof X||o instanceof it){t.add(o.geometry);for(const i of Array.isArray(o.material)?o.material:[o.material])c.add(i)}});for(const o of c){for(const i of Object.values(o))i instanceof lt&&n.add(i);o.dispose()}for(const o of t)o.dispose();for(const o of n)o.dispose(),o.source.data instanceof ImageBitmap&&o.source.data.close()}async function va(e,t,c,n,o){const i=[],u=[],x=()=>{for(;u.length;)u.pop()()},s=()=>{for(x();i.length;)i.pop()()};o.addEventListener("abort",s,{once:!0});function v(M,g,m=i){return o.aborted&&(g(M),o.throwIfAborted()),m.push(()=>g(M)),M}try{const M=new ut().setMeshoptDecoder(dt);async function g(a,R=i){const L=await sa(a,o),D=await M.parseAsync(await L.arrayBuffer(),new URL(".",a).href);return v(D.scene,ie,R)}const m=new URL(qt("assets/asteroids/belt-scans.glb"),new URL("../../",t)),[w,P,b]=await Promise.all([g(t),g(c),g(m.href,u)]);o.throwIfAborted();const r=v(new at({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),a=>{a.dispose(),a.forceContextLoss()});if(!r.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");r.shadowMap.autoUpdate=!1,r.shadowMap.type=ot,r.toneMapping=nt,r.toneMappingExposure=1.03;const A=v(new re,a=>{a.remove(w),ie(a)}),l=new rt(40,1,1,550),U=new T,C=new T,S=new st(16777215,5.1);A.add(S),S.castShadow=!0,S.shadow.autoUpdate=!1,S.target=w,Object.assign(S.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1024,1024),S.shadow.normalBias=.007,i.push(()=>S.shadow.dispose()),w.traverse(a=>{a instanceof X&&(a.castShadow=!0,a.receiveShadow=!0)});for(const a of w.children)a.visible=[n.frame,n.emitter,n.service].includes(a.userData.choice);w.rotation.set(n.pitch,n.yaw,n.roll,"ZXY"),A.add(w);const k=v(new re,ie,u),h=v(Gt(r,n),a=>{k.remove(a.group),a.dispose()},u);k.add(h.group),S.color.copy(h.starlight);const d=v(new _t,a=>{k.remove(a.group,a.dust),a.dispose()},u);d.group.rotation.y=n.orbit.node,k.add(d.group,d.dust);const p=ra(n,b,h.noise,C,h.starlight);A.add(p.group);const F=v(new ce(1,1,{type:we,samples:Math.min(2,r.capabilities.maxSamples),depthTexture:new Fe(1,1)}),a=>a.dispose(),u),V=v(new re,ie,u),f=new fe,z=Xt(F,l.near,l.far,13);V.add(new X(new pe(2,2),z)),u.push(()=>{A.remove(p.group),ie(p.group),p.dispose()});async function y({width:a,height:R,density:L}){l.aspect=a/R;const D=Nt(n,l.aspect),_=D.lens;l.fov=H.radToDeg(2*Math.atan(_)),l.updateProjectionMatrix(),w.position.copy(D.gate),w.scale.setScalar(D.gateRadius),z.uniforms.focus.value=D.gateDepth,C.copy(D.light),U.copy(C).multiplyScalar(320),S.position.copy(C).multiplyScalar(22).add(w.position),Et(w,D.planet,D.planetaryRadius,C,n.solarRadius),k.background=h.layout(D,U,l,a,R),k.backgroundIntensity=2.15;const q=p.layout(D,l.aspect,r),G=v(Qt(r,q,_,l.aspect,h.noise,D.gateDepth+5),E=>E.dispose());z.uniforms.dustColumn.value=G.texture,z.uniforms.shotLens.value.set(_*l.aspect,_),z.uniforms.sun.value.copy(C);const O=Math.min(L,2,Math.sqrt(63e5/(a*R))),B=Math.max(1,Math.round(a*O)),K=Math.max(1,Math.round(R*O));r.setSize(B,K,!1),d.update(l,-D.planet.z,O,R/(2*_),!0),F.setSize(B,K),z.uniforms.pixel.value.set(1/B,1/K),r.setClearColor(0,0);const N=[];async function I(E){const j=await createImageBitmap(e);N.push({bitmap:j,depth:E}),o.throwIfAborted()}try{let E=function(Q){const{x:ve,y:ge}=Vt(Q*1e3);Z.position.set(ve,ge,0),Z.updateMatrixWorld(),Z.projectionMatrix.copy(Oe),Z.projectionMatrix.elements[8]-=2*ve*ee/(de*a),Z.projectionMatrix.elements[9]-=2*ge*ee/(de*R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),ae.move(ve,ge),he.draw(Q,Z,R),r.render(A,Z)};r.setRenderTarget(F),r.render(k,l);const j=U.clone().project(l),J=U.length()*Math.tan(n.solarRadius),oe=J/(-2*U.z*_);z.uniforms.solarDisk.value.set(.5*j.x+.5,.5*j.y+.5,oe/l.aspect,oe);const me=U.clone().setLength(U.length()-J*1.15).project(l);z.uniforms.solarFront.value=me.z*.5+.5,r.setRenderTarget(null),r.render(V,f),await I(-D.planet.z),w.visible=!1,p.group.visible=!0;const se=v(new ce(B,K,{type:we,samples:Math.min(2,r.capabilities.maxSamples),depthTexture:new Fe(B,K)}),Q=>Q.dispose(),u);r.setRenderTarget(se),r.render(A,l);const W=$t(se,F,G.texture,l.near,l.far,C,_,l.aspect);V.children[0].material=W,z.dispose(),r.setRenderTarget(null),r.render(V,f),await I(q.depth);const ee=R/(2*_),ae=v(ta(r,F,se,h.planet,ee,a,R,_,-D.planet.z,q.depth,G.texture),Q=>Q.dispose());h.star.visible=!1,i.push(jt(r,k,w,D.gate,null,l.near,l.far)),x();const ne=Math.min(O,1.5,Math.sqrt(37e5/(a*R)));ne<O&&r.setSize(Math.round(a*ne),Math.round(R*ne),!1);const he=v(ea(h.world,h.home,n,P,D,l.aspect),Q=>{A.remove(Q.group),Q.dispose()});A.add(he.group);const Z=l.clone(),Oe=Z.projectionMatrix.clone();w.visible=!0,v(pt(w,A,Z,R),Q=>Q.dispose()),r.shadowMap.enabled=!0,r.shadowMap.needsUpdate=!0,S.shadow.needsUpdate=!0,ae.bind(he.group,Z);const Ie={width:a,height:R,focal:ee,layers:N};return E(0),{film:Ie,draw:E}}catch(E){for(const j of N)j.bitmap.close();throw E}}return y}catch(M){throw s(),M}}export{va as showShot};
