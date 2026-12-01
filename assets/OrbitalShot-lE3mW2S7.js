import{c as X,V as A,d as Ee,K as Ue,a8 as Be,a9 as ye,aa as Oe,S as ee,A as Ie,ab as _e,ac as We,ad as ze,ae as Ne,af as Ze,Q as H,b as Ge,M as Y,k as $,a6 as pe,s as Ce,G as be,a as Me,a2 as ie,W as oe,ag as fe,ah as ue,q as Qe,D as $e,O as Xe,C as ke,i as Ke,F as Re,o as Pe,y as Ye,Z as He,ai as Je,aj as et,U as tt,$ as at,ak as Te,P as ot,a3 as nt}from"./three-X63nEl5A.js";import{aL as rt,b4 as st,b5 as it,i as lt}from"./visualScale-EVH-rz_9.js";import{aq as ct,a9 as ut,by as dt,bj as pt,bk as ft,bz as mt,bl as ht,bm as vt,bi as gt,bo as yt,al as xt,bn as wt,Q as bt,ag as Mt,j as St,X as Dt,ai as zt,ad as Ct,ae as kt,ab as Rt,af as Tt,bh as Ae,bc as At}from"./asteroidSurface-xaFN6qo-.js";import{ac as Fe}from"./rules-DOMk8S_D.js";import{c as de,b as Ft,t as Ut}from"./game-B20973fN.js";import{r as Se,m as _t}from"./modelUrl-ByX4n6W_.js";import"./productionCosts-DdItrR9x.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function Le(e,t,l,o){const a=e.dot(l);if(a<=0)return 1;const i=e.lengthSq(),u=Math.asin(Math.min(1,t/Math.sqrt(i))),v=Math.sqrt(Math.max(0,i-a*a));return rt(o,u,Math.atan2(v,a))}function Pt(e,t,l,o,a){e.updateWorldMatrix(!0,!0);const i=new A,u=new Set;e.traverseVisible(v=>{if(!(v instanceof X))return;const r=v.geometry.getAttribute("position"),g=new Uint8Array(r.count);for(let M=0;M<g.length;M++)i.fromBufferAttribute(r,M).applyMatrix4(v.matrixWorld),i.subVectors(t,i),g[M]=Math.round(255*Le(i,l,o,a));v.geometry.setAttribute("solarExposure",new Ee(g,1,!0));for(const M of Array.isArray(v.material)?v.material:[v.material])M instanceof Ue&&u.add(M)});for(const v of u)v.onBeforeCompile=r=>{r.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),r.fragmentShader=`varying float vSolarExposure;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},v.needsUpdate=!0}function Lt(e,t,l,o,a,i,u){const v=new Be(64,{type:ye}),r=new Oe(i,u,v),g=t.background,M=t.backgroundIntensity,y=new Map;try{t.background=a,t.backgroundIntensity=.8,r.position.copy(o),r.update(e,t),l.traverse(m=>{if(m instanceof X)for(const w of Array.isArray(m.material)?m.material:[m.material])w instanceof Ue&&y.set(w,w.envMap)});for(const m of y.keys())m.envMap=v.texture,m.needsUpdate=!0}catch(m){throw v.dispose(),m}finally{t.background=g,t.backgroundIntensity=M}return()=>{for(const[m,w]of y)m.envMap=w,m.needsUpdate=!0;v.dispose()}}function Vt(e,t,l,o){const i=new ee({uniforms:{radius:{value:6},field:{value:t},light:{value:l},phase:{value:o%4093/71}},vertexShader:`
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
      }`,side:_e,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ie}),u=new X(e,i);return u.frustumCulled=!1,u.renderOrder=-2,u}function qt(e,t,l){const o=new ee({uniforms:{surface:{value:1/t},density:{value:l}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:_e,blending:Ze,blendSrc:ze,blendDst:Ne,blendSrcAlpha:ze,blendDstAlpha:We}),a=new X(e,o);return a.renderOrder=0,a}const ve=40,ge=2.73,jt=new A(0,0,-1),xe=new A(0,1,0),Et=new A(0,0,1);function Bt(e,t){const{semilatus:l,eccentricity:o,node:a,inclination:i,anomaly:u}=e.orbit,v=new A(Math.cos(a),0,-Math.sin(a)),r=new A(-Math.sin(a)*Math.cos(i),Math.sin(i),-Math.cos(a)*Math.cos(i)),g=new A().crossVectors(v,r),M=v.clone().multiplyScalar(Math.cos(u)).addScaledVector(r,Math.sin(u)),y=new A().crossVectors(g,M),m=ve*l/(1+o*Math.cos(u)),w=M.clone().multiplyScalar(m),U=Math.asin(ve/m),b=U+e.solarClearance,s=M.clone().multiplyScalar(-Math.cos(b)).addScaledVector(g,Math.sin(b)*Math.cos(e.solarBearing)).addScaledVector(y,Math.sin(b)*Math.sin(e.solarBearing)),R=Y.clamp((1.3-t)/.7,0,1),c=Math.tan(U)/(e.radius*(1-.22*R))*Math.max(1,.52/t),_=e.planetX*(1-.63*R),z=e.planetY-.05*R,S=new A(_*t*c,z*c,-1).normalize(),k=new H().setFromRotationMatrix(new Ge().makeBasis(y,g,M)).multiply(new H().setFromAxisAngle(Et,e.northAngle)).multiply(new H().setFromUnitVectors(S,jt)),h=k.clone().invert();if(e.angle===2){const n=Y.smoothstep(t,.95,1.55),T=new A((.536+.07*Math.sin(a))*t*c,(.204+.06*Math.sin(u+a))*c,-1).normalize(),L=s.clone().applyQuaternion(h),D=new H().setFromUnitVectors(L,T);h.premultiply(new H().identity().slerp(D,n)),k.copy(h).invert()}const d=w.clone().negate().applyQuaternion(h),p=s.clone().applyQuaternion(h),F=new $(-p.x/(p.z*c*t),-p.y/(p.z*c)),V=h.clone().multiply(new H().setFromAxisAngle(xe,e.rotationPhase)),f=ge/(e.size*(1-.52*R)*c),C=new A(e.heroX*(1-.26*R)*t*c,(e.heroY+.4*R)*c,-1).multiplyScalar(f),x=1.36*ge+f*Math.tan(e.solarRadius)+.36;if(C.clone().cross(p).lengthSq()<x*x){const n=C.x*p.x+C.z*p.z,T=1-p.y*p.y,L=C.x*C.x+C.z*C.z-n*n-x*x;C.y=(n*p.y+Math.sqrt(Math.max(0,(n*p.y)**2-T*L)))/T}return{observer:w,sunDirection:s,limbAngle:U,sensorToWorld:k,planet:d,light:p,sunNdc:F,bodyAttitude:V,gate:C,gateDepth:f,gateRadius:ge,planetaryRadius:ve,lens:c}}function Ot(e,t){const l=e.clone().normalize().negate(),o=new A(1,0,0).addScaledVector(l,-l.x).normalize(),a=l.clone().cross(o),i=o.multiplyScalar(Math.cos(t.ringRoll)).addScaledVector(a,Math.sin(t.ringRoll)),u=t.angle===0?1:-1,v=l.clone().cross(i).multiplyScalar(u*Math.sqrt(1-t.ringOpening**2)).addScaledVector(l,t.ringOpening);return new H().setFromUnitVectors(xe,v).multiply(new H().setFromAxisAngle(xe,t.rotationPhase))}function It(e,t){const l=ct("title-"+t.seed,{systemCount:4,planetsMin:5,planetsMax:7}),o=Fe[((t.seed>>>4)+t.angle)%Fe.length],a=l.systems.flatMap(f=>f.planets.map((C,x)=>({system:f,data:C,index:x}))),i=a.filter(f=>!!f.data.appearance.rings===t.preferRings),u=i.filter(f=>f.data.kind===o),v=u.length?u:i.length?i:a,{system:r,data:g,index:M}=v[t.seed%v.length],y=new ut(new dt(r)),m=pt(),w=new ft(m,void 0,Math.min(mt,e.capabilities.maxTextureSize)),U=new ht(m);w.bake(e,{kind:g.kind,seed:g.appearance.seed});const b=new pe(2,2),s=new Ce(1,48,32),R={value:0},c=new vt(r.star,s,b,m,y.light.uStarlight.value,U.medium,void 0,R),_=Vt(s,m,c.color,t.seed);c.group.add(_),U.setStars([{data:r,frame:y,position:y.origin,star:{color:y.light.uStarlight.value,luminosity:c.luminosity}}]);const z=new be,S=new Ce(1,128,72),k=gt(),h={value:0};z.add(c.group);const d=yt(g,y,z,M,{sphere:S,moonSphere:S,medium:U.medium,surfaces:w,noise:m,clouds:h,activity:R,detailSwitches:{value:new Me(1,1,1,1)},fineSurfaceLight:{value:!0}}),p={uStar:{value:new A},uStarRadius:{value:0}};for(const f of[d.surface,d.clouds,d.atmosphere,d.rings])f&&Object.assign(f.material.uniforms,p);d.surface.material.defines={...d.surface.material.defines,ORBITAL_EXPOSURE:1},d.orbit.visible=!1;for(const f of d.moons)f.mesh.visible=!1;d.surface.material.uniforms.uSurfaceDetail.value=1,d.surface.material.transparent=!1,d.clouds&&(d.clouds.visible=!0,d.clouds.material.uniforms.uOpacity.value=1);const F=d.atmosphere&&qt(S,d.atmosphere.scale.x,g.appearance.atmosphere);F&&d.atmosphere.add(F);const V=new A(0,1,0);return{group:z,world:l,noise:m,home:r,planet:d,star:c.group,starlight:y.light.uStarlight.value,layout(f,C,x,n,T){const L=T*x.projectionMatrix.elements[5]*f.planetaryRadius/f.planet.length();wt(d,k,L,T),y.origin.copy(C),c.group.position.copy(C);const D=C.length()*Math.tan(t.solarRadius);c.photograph(D,10),y.light.uStarRadius.value=D;const P=1e5*f.planetaryRadius;p.uStar.value.copy(f.light).multiplyScalar(P),p.uStarRadius.value=P*Math.sin(t.solarRadius),y.light.uShadowCount.value=r.planets.length,y.light.uPlanets.value[M].set(f.planet.x,f.planet.y,f.planet.z,f.planetaryRadius);const q=d.rings?Ot(f.planet,t):f.bodyAttitude;return d.rings&&(d.rings.material.uniforms.uCasterMask.value=1<<M),d.surface.material.uniforms.uRingNormal.value.copy(V).applyQuaternion(q),d.root.position.copy(f.planet),d.root.scale.setScalar(f.planetaryRadius),d.tilt.quaternion.copy(q),x.updateMatrixWorld(),U.background(e,x,!0,!0,!0,!1,{width:n,height:T})},dispose(){xt(d),F?.material.dispose(),_.material.dispose(),c.dispose(),b.dispose(),s.dispose(),S.dispose(),k.dispose(),U.dispose(),w.dispose(),m.dispose()}}}const we=14,se=120,Ve="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",De=`
uniform sampler2D dustColumn;
float beltBin(vec2 uv,float i){
  if(i<0.)return 1.;
  vec2 p=vec2(clamp(uv.x,0.,1.),(floor(i/4.)+clamp(uv.y,.5/${se}.,1.-.5/${se}.))/4.);
  return texture2D(dustColumn,p)[int(mod(i,4.))];
}
float beltTransmission(vec2 uv,float depth){
  float bin=clamp(depth/${we}.-1.,-1.,15.);
  float i=floor(bin);return mix(beltBin(uv,i),beltBin(uv,min(15.,i+1.)),fract(bin));
}`,qe=`
vec3 dustLight(vec3 ray,vec3 sun){
  float scattering=.23+.77*pow(max(0.,dot(ray,sun)),23.);
  return vec3(.104,.083,.066)*scattering;
}`;function Wt(e,t,l,o,a,i){const u=new ie(Math.max(96,Math.min(320,Math.round(se*o))),4*se,{depthBuffer:!1}),v=new pe(2,2),r=new ee({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{grain:{value:a},center:{value:t.center},pole:{value:t.pole},radius:{value:t.radius},tube:{value:new $(t.width,t.thickness)},lens:{value:new $(l*o,l)},minimumDepth:{value:i},panelSize:{value:new $(u.width,se)}},vertexShader:Ve,fragmentShader:`precision highp sampler3D;
    uniform sampler3D grain;uniform vec3 center,pole;uniform vec2 tube,lens,panelSize;uniform float radius,minimumDepth;
    varying vec2 uv0;
    void main(){
      float panel=floor(gl_FragCoord.y/panelSize.y);
      vec2 uv=vec2(gl_FragCoord.x,mod(gl_FragCoord.y,panelSize.y))/panelSize;
      vec3 ray=vec3((uv*2.-1.)*lens,-1.);
      vec4 channels=vec4(1.);float column=0.;
      for(int i=0;i<96;i++){
        float z=(float(i)+.5)*(${we}./6.);
        vec3 point=z*ray-center;
        float h=dot(point,pole),dr=length(point-h*pole)-radius;
        if(abs(dr)<3.9*tube.x&&abs(h)<5.*tube.y&&z>minimumDepth){
          vec2 cloud=textureLod(grain,point*.022,0.).rg;
          vec2 filaments=textureLod(grain,point*.076,0.).rg;
          vec2 coord=vec2(dr/(1.15*tube.x),(h+(cloud.r-.5)*tube.y*2.5)/(1.22*tube.y));
          float filon=.44+1.25*smoothstep(.31,.76,.6*cloud.r+.4*filaments.r);
          float density=exp(-.5*dot(coord,coord))*filon*smoothstep(.24,.76,.67*cloud.r+.33*filaments.g);
          column+=density*length(ray)*(${we}./6.)*.060*smoothstep(minimumDepth,minimumDepth+5.,z);
        }
        if(i%6==5){int j=i/6; if(j/4==int(panel))channels[j%4]=exp(-column);
          if(j==int(panel)*4+3)break;}
      }
      gl_FragColor=channels;
    }`}),g=new oe;g.add(new X(v,r));const M=e.getRenderTarget();try{return e.setRenderTarget(u),e.render(g,new fe),u}catch(y){throw u.dispose(),y}finally{e.setRenderTarget(M),v.dispose(),r.dispose()}}function Nt(e,t,l,o,a,i,u,v){return new ee({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{rockImage:{value:e.texture},rockZ:{value:e.depthTexture},worldZ:{value:t.depthTexture},dustColumn:{value:l},clip:{value:new $(o,a)},sun:{value:i},lens:{value:new $(v*u,u)}},vertexShader:Ve,fragmentShader:De+qe+`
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
    }`})}function Zt(e,t,l,o){return new ee({depthTest:!1,depthWrite:!1,uniforms:{dustColumn:{value:null},shotLens:{value:new $},sun:{value:new A},plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new $},solarDisk:{value:new Me},solarFront:{value:0},nearClip:{value:t},farClip:{value:l},focus:{value:o}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
${De}
${qe}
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
}`})}function Gt(e,t,l,o){const a=Math.tan(Y.degToRad(t.fov)/2),i=l.clone().project(t),u=l.length()*Math.tan(o),v=u/(-2*l.z*a);e.uniforms.solarDisk.value.set(.5*i.x+.5,.5*i.y+.5,v/t.aspect,v);const r=l.clone().setLength(l.length()-u*1.15).project(t);e.uniforms.solarFront.value=r.z*.5+.5}const Qt=["Metals","Volatiles","Fissiles","Crystals"];function $t(e,t,l,o,a,i,u,v){const r=Se(l),g=e.world.systems.filter(B=>B.id!==t.id),M=g[Math.floor(r()*g.length)],[y,m]=r()<.5?[t,M]:[M,t],w=y.planets[Math.floor(r()*y.planets.length)],U=m.planets[Math.floor(r()*m.planets.length)],b=bt(e,y.id,m.id,e.local(y.id).berth(w.id),e.local(m.id).berth(U.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),s=Qt.filter(B=>(w.resources[B]??0)>0),R=u?"kit":s.length&&r()>.14?s[Math.floor(r()*s.length)]:"empty",c=B=>new A().fromArray(St(e,b,B)),_=b.ftlEnd-b.ftlStart,z=b.ftlStart+_*(.35+.28*r()),S=c(z),k=Math.min(_*.43,6+r()*12),h=c(z-k*.5),p=c(z+k*.5).sub(h),F=Math.max(i.gateDepth+8,23),V=[[F,F+7],[55,82],[155,249],[F+9,53],[94,141]],[f,C]=V[o],x=Y.lerp(f,C,r()),n=r()<.5?-1:1,T=Y.degToRad((r()<.55?v.convoyAngle:v.crossingAngle)+(r()-.5)*28),L=(.13+.62*r())*(r()<.5?-1:1),D=new A(n*Math.cos(T),n*Math.sin(T),L).normalize(),P=Math.sqrt(48*x)*i.lens*(1.25+.7*r())/Math.max(.001,p.length()),q=new H().setFromUnitVectors(p.normalize(),D),G=(r()-.5)*1.55,W=o===0?.13+.62*r():-.22+1.04*r(),I=new A(G*x*i.lens*a,W*x*i.lens,-x),Z=I.clone().addScaledVector(D,i.planet.clone().sub(I).dot(D)).sub(i.planet),N=i.planetaryRadius*1.1;Z.length()<N&&I.addScaledVector(Z.clone().normalize(),N-Z.length());const E=B=>c(B).sub(S).multiplyScalar(P).applyQuaternion(q).add(I),j=_/64;let te=z,J=z;for(let B=0;B<=64;B++){const O=b.ftlStart+B*j,ae=E(O),ce=-ae.z*i.lens;-ae.z>1&&Math.abs(ae.x)<1.35*a*ce&&Math.abs(ae.y)<1.35*ce&&(te=Math.min(te,O),J=Math.max(J,O))}const le=Math.max(b.start,te-j-2),ne=Math.min(b.end,J+j+Mt.trailSeconds*2);return{journey:b,position:E,centerTime:z,load:R,depth:x,entry:le,exit:ne,wait:1+r()*5}}function Xt(e){let t=0,l=e(0),o=-l.centerTime,a=0;return i=>{for(i<a&&(t=0,l=e(0),o=-l.centerTime),a=i;i>=o+l.exit+l.wait;){const u=o+l.exit+l.wait;l=e(++t),o=u-l.entry}return{mission:l,at:i-o}}}const Kt=new A(0,0,1);function Yt(e,t,l,o,a,i){const u=new Dt(e),v=new be,r=Se(l.seed^118860577),g=3+Math.floor(r()*3),M=Array.from({length:g},(y,m)=>{const w=m===1&&r()<.72||m>2&&r()<.3,U=w?"builder":"freighter",b=o.children.filter(x=>x.userData.role===U);if(!b.length)throw Error("No flight model for "+U);const s=b[Math.floor(r()*b.length)].clone(!0),R=new Map;function c(x){let n=R.get(x);return n||(n=x.clone(),R.set(x,n)),n}s.traverse(x=>{x instanceof X&&(x.material=Array.isArray(x.material)?x.material.map(c):c(x.material))});let _=-1;const z=w?.91:1.1;s.scale.setScalar(z);const S=new A().fromArray(s.userData.stern),k=s.children.filter(x=>x.userData.manifest),h=new zt(16777215);v.add(s,h.root);const d=(l.seed^Math.imul(m+1,73244475))>>>0,p=Xt(x=>$t(u,t,d+Math.imul(x,2654435769)>>>0,m,i,a,w,l)),F=new A,V=new A;function f(x,n,T){const{mission:L,at:D}=p(x),{journey:P,position:q}=L;if(s.visible=h.root.visible=D>=L.entry&&D<L.exit,!s.visible)return;for(const j of k)j.visible=j.userData.manifest===L.load;s.position.copy(q(D)),V.copy(q(D+.07)).sub(q(D-.07)).normalize(),V.lengthSq()>0&&s.quaternion.setFromUnitVectors(Kt,V),F.copy(S).multiplyScalar(z).applyQuaternion(s.quaternion).add(s.position);const G=Ct(P),W=D>=P.ftlStart&&D<G,I=kt(P,D,q,G),K=-s.position.z,Z=T*n.projectionMatrix.elements[5]*z/(2*Math.max(n.near,K)),N=Y.smoothstep(D,L.entry,L.entry+1.2)*(1-Y.smoothstep(D,L.exit-2,L.exit));if(N!==_){for(const[j,te]of R)te.opacity=j.opacity*N;_=N}const E=Y.clamp(.3+Z*.085,.35,1)*N;h.setColor(Rt[L.load]),h.update(F,I,n,T,W?Tt(P,D):0,1,Z,s.quaternion,D,W,s.position,E)}function C(){h.dispose();for(const x of R.values())x.dispose()}return{draw:f,dispose:C}});return{group:v,draw(y,m,w){for(const U of M)U.draw(y,m,w)},dispose(){for(const y of M)y.dispose();v.clear()}}}function Ht(e,t,l,o,a,i,u,v,r,g,M){const y=new ie(Math.ceil(t.width/2),Math.ceil(t.height/2),{depthBuffer:!1,minFilter:ue,magFilter:ue,generateMipmaps:!1}),m=new pe(2,2),w=new ee({uniforms:{body:{value:t.depthTexture},rocks:{value:l.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),U=new oe;U.add(new X(m,w));try{e.setRenderTarget(y),e.render(U,new fe)}finally{e.setRenderTarget(null),m.dispose(),w.dispose()}const b=o.rings,s=o.data.appearance.rings,R=b?.material.uniforms.uRingMap.value.clone();R&&(R.needsUpdate=!0);const c=o.root.scale.x,_=new Me,z={dustColumn:{value:M},filmedDepth:{value:y.texture},plateShift:{value:_},bufferSize:{value:new $},shotLens:{value:new $(v*i/u,v)},ringPos:{value:o.root.position},ringNormal:{value:new A(0,1,0).applyQuaternion(o.tilt.quaternion)},bandMap:{value:R??y.texture},band:{value:new A((s?.innerRadius??0)*c,(s?.outerRadius??0)*c,s?.opacity??0)},clipDistance:{value:new $}},S=De+`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${Ft};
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
    }`;return{bind(k,h){z.clipDistance.value.set(h.near,h.far);const d=new Set;k.traverse(p=>{if(p instanceof X||p instanceof Qe)for(const F of Array.isArray(p.material)?p.material:[p.material])d.add(F)});for(const p of d)p.transparent=!0,p.onBeforeCompile=F=>{Object.assign(F.uniforms,z),F.fragmentShader=S+`
`+F.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},p.needsUpdate=!0;e.getDrawingBufferSize(z.bufferSize.value)},move(k,h){const d=a*(1/de-1/r),p=a*(1/de-1/g);_.set(k*d/i,h*d/u,k*p/i,h*p/u)},dispose(){R?.dispose(),y.dispose()}}}function Jt(e,t,l){const{planet:o,lens:a}=t,i=Math.max(t.gateDepth+24,52),u=.49+.095*Math.sin(e.orbit.node),r=new A(0,u*a*i,-i).clone().sub(o),g=r.length(),M=-e.side*(.18+.095*Math.sin(e.orbit.anomaly)),y=-(r.x+M*r.y)/(r.z-u*a*r.y),m=new A(1,M-u*a*y,y).normalize();r.normalize();const w=r.clone().cross(m).normalize(),U=g*.07,b=g*.022;function s(c,_,z,S){const k=g+_*U;return S.copy(o).addScaledVector(r,k*Math.cos(c)).addScaledVector(m,k*Math.sin(c)).addScaledVector(w,z*b)}function R(c){const _=c*a*l,z=g*(r.x+_*r.z),S=g*(m.x+_*m.z),k=Math.atan2(S,z),h=Math.acos(Y.clamp(-(o.x+_*o.z)/Math.hypot(z,S),-1,1)),d=V=>Math.atan2(Math.sin(V),Math.cos(V)),p=d(k-h),F=d(k+h);return Math.abs(p)<Math.abs(F)?p:F}return{center:o,radius:g,radial:r,tangent:m,pole:w,width:U,thickness:b,depth:i,point:s,nearAngle:R}}const je=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function ea(e){return new ee({uniforms:e,toneMapped:!1,side:$e,vertexShader:je+`
      void main(){vec3 p=mat3(instanceMatrix)*position/length(instanceMatrix[0].xyz);
        shadowCoordinate(p);gl_Position=vec4(2.*shadowUv-1.,2.*receiverZ-1.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}"})}function ta(e,t){return new ee({uniforms:e,vertexColors:t,defines:t?{RESOLVED_ROCK:1}:{},vertexShader:je+`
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
      }`})}function aa(e,t,l,o,a){const i=new be,u=new oe,v=10,r=1024,g=new ie(r,r,{minFilter:ue,magFilter:ue}),M=new A,y=new A,m=new A,w=new A,U=new A,b=Se(e.seed^12240659),s=new Xe,R=new ke,c=(Math.floor(e.seed/4)+3)%Ae.length;let _=0;const z=Ae.flatMap((S,k)=>{const h=new Ke;return h.setAttribute("position",new Re(S.positions,3)),h.setAttribute("normal",new Re(S.normals,3)),h.setIndex(S.indices),[2,18,510].map((d,p)=>{const F=p<2,V=F?t.getObjectByName(S.name+(p===0?"-near":"-middle")).geometry:h,f={sun:{value:o},starlight:{value:a},grain:{value:l},planet:{value:m},beltPole:{value:w},rockShadow:{value:g.texture},firstTile:{value:_},cells:{value:v},solarRight:{value:M},solarUp:{value:y},shadowPixel:{value:1/r}};F&&(_+=d);const C=ta(f,F),x=F?ea(f):null,n=new Pe(V,C,d),T=new Ye(new Float32Array(d),1);V.setAttribute("sunExposure",T),n.frustumCulled=!1,i.add(n);const L=Array.from({length:d},(D,P)=>{const q=p===0?P===0:b()<.59,G=k===c&&p===0?-e.side*(.6+.13*b()):p===0?-.94+(k+.18+.52*b())*.38:(b()*2-1)*1.38,W=p===2&&P%4===0,I=W?Math.sin(P%7*4.17+e.orbit.node)*1.2+.14*G:G,K=b()*2*Math.PI,Z=(b()-b())*2,N=(b()-b())*2.5,E=p===0?k===c?q?.215:.11:.048+.065*b():p===1?.009+.03*b()**2:9e-4+.009*b()**3;return{near:q,x:I,phase:K,lane:Z,elevation:W?N*.35+.4*Math.sin(P%7):N,radius:E,tilt:[b()*6.28,b()*6.28,b()*6.28],coat:[b(),b(),b()]}});return{mesh:n,caster:x,material:C,pieces:L}})});return{group:i,layout(S,k,h){const d=Jt(e,S,k);m.copy(S.planet),w.copy(d.pole),M.crossVectors(o,Math.abs(o.y)<.9?new A(0,1,0):new A(1,0,0)).normalize(),y.crossVectors(o,M).normalize();for(const{mesh:f,pieces:C}of z){let x=0;for(const n of C){const T=n.near?d.nearAngle(n.x):n.phase,L=.45*Math.sin(3*T+e.orbit.node)+.23*Math.sin(8*T);if(d.point(T,n.lane+L,n.elevation,s.position),-s.position.z<S.gateDepth+5)continue;const D=n.radius*d.depth*S.lens,P=D+-s.position.z*Math.tan(e.solarRadius)*1.4;U.copy(s.position).cross(o).lengthSq()<P*P||(s.scale.setScalar(D),s.rotation.set(n.tilt[0],n.tilt[1],n.tilt[2]),s.updateMatrix(),f.setMatrixAt(x,s.matrix),f.geometry.getAttribute("sunExposure").setX(x,Le(U.subVectors(m,s.position),S.planetaryRadius,o,e.solarRadius)),f.setColorAt(x++,R.setRGB(n.coat[0],n.coat[1],n.coat[2])))}f.geometry.getAttribute("sunExposure").needsUpdate=!0,f.count=x,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}const p=h.getClearColor(new ke),F=h.getClearAlpha(),V=h.getRenderTarget();try{for(const{mesh:f,caster:C}of z)C&&(f.material=C,u.add(f));h.setRenderTarget(g),h.setClearColor(16777215,1),h.render(u,new fe)}finally{for(const{mesh:f,material:C,caster:x}of z)x&&(f.material=C,i.add(f));h.setRenderTarget(V),h.setClearColor(p,F)}return d},dispose(){g.dispose();for(const S of z)S.caster?.dispose()}}}async function oa(e,t){const l=await fetch(e,{signal:t});if(!l.ok)throw Error("Cinematic asset unavailable: "+e);return l}function re(e){const t=new Set,l=new Set,o=new Set;e.traverse(a=>{if(a instanceof Pe&&a.dispose(),a instanceof X||a instanceof ot){t.add(a.geometry);for(const i of Array.isArray(a.material)?a.material:[a.material])l.add(i)}});for(const a of l){for(const i of Object.values(a))i instanceof nt&&o.add(i);a.dispose()}for(const a of t)a.dispose();for(const a of o)a.dispose(),a.source.data instanceof ImageBitmap&&a.source.data.close()}async function fa(e,t,l,o,a){const i=[],u=[],v=()=>{for(;u.length;)u.pop()()},r=()=>{for(v();i.length;)i.pop()()};a.addEventListener("abort",r,{once:!0});function g(M,y,m=i){return a.aborted&&(y(M),a.throwIfAborted()),m.push(()=>y(M)),M}try{const M=new st().setMeshoptDecoder(it);async function y(n,T=i){const L=await oa(n,a),D=await M.parseAsync(await L.arrayBuffer(),new URL(".",n).href);return g(D.scene,re,T)}const m=new URL(_t("assets/asteroids/belt-scans.glb"),new URL("../../",t)),[w,U,b]=await Promise.all([y(t),y(l),y(m.href,u)]);a.throwIfAborted();const s=g(new He({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),n=>{n.dispose(),n.forceContextLoss()});if(!s.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");s.shadowMap.autoUpdate=!1,s.shadowMap.type=Je,s.toneMapping=et,s.toneMappingExposure=1.03;const R=g(new oe,n=>{n.remove(w),re(n)}),c=new tt(40,1,1,550),_=new A,z=new A,S=new at(16777215,5.1);R.add(S),S.castShadow=!0,S.shadow.autoUpdate=!1,S.target=w,Object.assign(S.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1024,1024),S.shadow.normalBias=.007,i.push(()=>S.shadow.dispose()),w.traverse(n=>{n instanceof X&&(n.castShadow=!0,n.receiveShadow=!0)});for(const n of w.children)n.visible=[o.frame,o.emitter,o.service].includes(n.userData.choice);w.rotation.set(o.pitch,o.yaw,o.roll,"ZXY"),R.add(w);const k=g(new oe,re,u),h=g(It(s,o),n=>{k.remove(n.group),n.dispose()},u);k.add(h.group),S.color.copy(h.starlight);const d=g(new At,n=>{k.remove(n.group,n.dust),n.dispose()},u);d.group.rotation.y=o.orbit.node,k.add(d.group,d.dust);const p=aa(o,b,h.noise,z,h.starlight);R.add(p.group);const F=g(new ie(1,1,{type:ye,samples:Math.min(2,s.capabilities.maxSamples),depthTexture:new Te(1,1)}),n=>n.dispose(),u),V=g(new oe,re,u),f=new fe,C=Zt(F,c.near,c.far,13);V.add(new X(new pe(2,2),C)),u.push(()=>{R.remove(p.group),re(p.group),p.dispose()});async function x({width:n,height:T,density:L}){c.aspect=n/T;const D=Bt(o,c.aspect),P=D.lens;c.fov=Y.radToDeg(2*Math.atan(P)),c.updateProjectionMatrix(),w.position.copy(D.gate),w.scale.setScalar(D.gateRadius),C.uniforms.focus.value=D.gateDepth,z.copy(D.light),_.copy(z).multiplyScalar(320),S.position.copy(z).multiplyScalar(22).add(w.position),Pt(w,D.planet,D.planetaryRadius,z,o.solarRadius),k.background=h.layout(D,_,c,n,T),k.backgroundIntensity=2.15;const q=p.layout(D,c.aspect,s),G=g(Wt(s,q,P,c.aspect,h.noise,D.gateDepth+5),E=>E.dispose());C.uniforms.dustColumn.value=G.texture,C.uniforms.shotLens.value.set(P*c.aspect,P),C.uniforms.sun.value.copy(z);const W=Math.min(L,2,Math.sqrt(63e5/(n*T))),I=Math.max(1,Math.round(n*W)),K=Math.max(1,Math.round(T*W));s.setSize(I,K,!1),d.update(c,-D.planet.z,W,T/(2*P),!0),F.setSize(I,K),C.uniforms.pixel.value.set(1/I,1/K),s.setClearColor(0,0);const Z=[];async function N(E){const j=await createImageBitmap(e);Z.push({bitmap:j,depth:E}),a.throwIfAborted()}try{let E=function(Q){const{x:me,y:he}=Ut(Q*1e3);O.position.set(me,he,0),O.updateMatrixWorld(),O.projectionMatrix.copy(ae),O.projectionMatrix.elements[8]-=2*me*J/(de*n),O.projectionMatrix.elements[9]-=2*he*J/(de*T),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),le.move(me,he),B.draw(Q,O,T),s.render(R,O)};s.setRenderTarget(F),s.render(k,c),Gt(C,c,_,o.solarRadius),s.setRenderTarget(null),s.render(V,f),await N(-D.planet.z),w.visible=!1,p.group.visible=!0;const j=g(new ie(I,K,{type:ye,samples:Math.min(2,s.capabilities.maxSamples),depthTexture:new Te(I,K)}),Q=>Q.dispose(),u);s.setRenderTarget(j),s.render(R,c);const te=Nt(j,F,G.texture,c.near,c.far,z,P,c.aspect);V.children[0].material=te,C.dispose(),s.setRenderTarget(null),s.render(V,f),await N(q.depth);const J=T/(2*P),le=g(Ht(s,F,j,h.planet,J,n,T,P,-D.planet.z,q.depth,G.texture),Q=>Q.dispose());h.star.visible=!1,i.push(Lt(s,k,w,D.gate,null,c.near,c.far)),v();const ne=Math.min(W,1.5,Math.sqrt(37e5/(n*T)));ne<W&&s.setSize(Math.round(n*ne),Math.round(T*ne),!1);const B=g(Yt(h.world,h.home,o,U,D,c.aspect),Q=>{R.remove(Q.group),Q.dispose()});R.add(B.group);const O=c.clone(),ae=O.projectionMatrix.clone();w.visible=!0,g(lt(w,R),Q=>Q.dispose()),s.shadowMap.enabled=!0,s.shadowMap.needsUpdate=!0,S.shadow.needsUpdate=!0,le.bind(B.group,O);const ce={width:n,height:T,focal:J,layers:Z};return E(0),{film:ce,draw:E}}catch(E){for(const j of Z)j.bitmap.close();throw E}}return x}catch(M){throw r(),M}}export{fa as showShot};
