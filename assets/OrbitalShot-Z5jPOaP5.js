import{a8 as qe,a9 as ke,aa as Ve,c as O,K as _e,S as re,A as je,ab as Ae,ac as Le,ad as xe,ae as Be,af as We,V as R,Q as J,b as Ee,k as oe,M as K,a6 as ce,s as Me,G as ye,a as we,a2 as ve,ag as be,W as le,ah as Fe,q as Ie,O as Ge,i as Ne,F as Se,o as Re,C as Oe,Z as Qe,ai as He,aj as Xe,U as Ye,$ as De,H as $e,ak as ze,al as Ze,P as Je,a3 as Ke,l as et,am as tt,an as at,ao as rt}from"./three-BOy_Xd8l.js";import{b5 as nt,b6 as ot,i as st}from"./orbitalAssembly-DJ3xl2Tq.js";import{ap as it,a9 as lt,bt as ct,bc as ut,bd as dt,bu as pt,be as ft,bf as mt,bb as ht,bh as vt,al as gt,bg as yt,Q as wt,ag as xt,j as Mt,X as bt,ai as St,ad as Dt,ae as zt,ab as Ct,af as kt,b9 as At,ba as Ft,b5 as Rt}from"./asteroidSurface-D1tcblSk.js";import{a6 as Ce}from"./rules-BVknCEbC.js";import{c as ue,b as Tt,t as Pt}from"./game-DZ_YiOs7.js";import{r as Te}from"./modelUrl-CNKPxCoY.js";import"./productionCosts-D3Rgogo5.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function Ut(e,a,d,o,r,s,h){const x=new qe(64,{type:ke}),u=new Ve(s,h,x),f=a.background,y=a.backgroundIntensity,p=new Map;try{a.background=r,a.backgroundIntensity=.8,u.position.copy(o),u.update(e,a),d.traverse(t=>{if(t instanceof O)for(const M of Array.isArray(t.material)?t.material:[t.material])M instanceof _e&&p.set(M,M.envMap)});for(const t of p.keys())t.envMap=x.texture,t.needsUpdate=!0}catch(t){throw x.dispose(),t}finally{a.background=f,a.backgroundIntensity=y}return()=>{for(const[t,M]of p)t.envMap=M,t.needsUpdate=!0;x.dispose()}}function qt(e,a,d,o){const s=new re({uniforms:{radius:{value:6},field:{value:a},light:{value:d},phase:{value:o%4093/71}},vertexShader:`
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
      }`,side:Ae,transparent:!0,depthTest:!0,depthWrite:!1,blending:je}),h=new O(e,s);return h.frustumCulled=!1,h.renderOrder=-2,h}function Vt(e,a,d){const o=new re({uniforms:{surface:{value:1/a},density:{value:d}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Ae,blending:We,blendSrc:xe,blendDst:Be,blendSrcAlpha:xe,blendDstAlpha:Le}),r=new O(e,o);return r.renderOrder=0,r}const me=40,he=2.73,_t=new R(0,0,-1),ge=new R(0,1,0),jt=new R(0,0,1);function Lt(e,a){const{semilatus:d,eccentricity:o,node:r,inclination:s,anomaly:h}=e.orbit,x=new R(Math.cos(r),0,-Math.sin(r)),u=new R(-Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s)),f=new R().crossVectors(x,u),y=x.clone().multiplyScalar(Math.cos(h)).addScaledVector(u,Math.sin(h)),p=new R().crossVectors(f,y),t=me*d/(1+o*Math.cos(h)),M=y.clone().multiplyScalar(t),c=Math.asin(me/t),n=c+e.solarClearance,l=y.clone().multiplyScalar(-Math.cos(n)).addScaledVector(f,Math.sin(n)*Math.cos(e.solarBearing)).addScaledVector(p,Math.sin(n)*Math.sin(e.solarBearing)),b=K.clamp((1.3-a)/.7,0,1),D=Math.tan(c)/(e.radius*(1-.22*b))*Math.max(1,.52/a),T=e.planetX*(1-.63*b),k=e.planetY-.05*b,z=new R(T*a*D,k*D,-1).normalize(),U=new J().setFromRotationMatrix(new Ee().makeBasis(p,f,y)).multiply(new J().setFromAxisAngle(jt,e.northAngle)).multiply(new J().setFromUnitVectors(z,_t)),w=U.clone().invert(),m=M.clone().negate().applyQuaternion(w),A=l.clone().applyQuaternion(w),q=new oe(-A.x/(A.z*D*a),-A.y/(A.z*D)),S=w.clone().multiply(new J().setFromAxisAngle(ge,e.rotationPhase)),V=he/(e.size*(1-.52*b)*D),P=new R(e.heroX*(1-.26*b)*a*D,(e.heroY+.4*b)*D,-1).multiplyScalar(V),v=1.36*he+V*Math.tan(e.solarRadius)+.36;if(P.clone().cross(A).lengthSq()<v*v){const C=P.x*A.x+P.z*A.z,B=1-A.y*A.y,i=P.x*P.x+P.z*P.z-C*C-v*v;P.y=(C*A.y+Math.sqrt(Math.max(0,(C*A.y)**2-B*i)))/B}return{observer:M,sunDirection:l,limbAngle:c,sensorToWorld:U,planet:m,light:A,sunNdc:q,bodyAttitude:S,gate:P,gateDepth:V,gateRadius:he,planetaryRadius:me,lens:D}}function Bt(e,a){const d=e.clone().normalize().negate(),o=new R(1,0,0).addScaledVector(d,-d.x).normalize(),r=d.clone().cross(o),s=o.multiplyScalar(Math.cos(a.ringRoll)).addScaledVector(r,Math.sin(a.ringRoll)),h=a.angle===0?1:-1,x=d.clone().cross(s).multiplyScalar(h*Math.sqrt(1-a.ringOpening**2)).addScaledVector(d,a.ringOpening);return new J().setFromUnitVectors(ge,x).multiply(new J().setFromAxisAngle(ge,a.rotationPhase))}function Wt(e,a){const d=it("title-"+a.seed,{systemCount:4,planetsMin:5,planetsMax:7}),o=Ce[((a.seed>>>4)+a.angle)%Ce.length],r=d.systems.flatMap(S=>S.planets.map((V,P)=>({system:S,data:V,index:P}))),s=r.filter(S=>!!S.data.appearance.rings===a.preferRings),h=s.filter(S=>S.data.kind===o),x=h.length?h:s.length?s:r,{system:u,data:f,index:y}=x[a.seed%x.length],p=new lt(new ct(u)),t=ut(),M=new dt(t,void 0,Math.min(pt,e.capabilities.maxTextureSize)),c=new ft(t);M.bake(e,{kind:f.kind,seed:f.appearance.seed});const n=new ce(2,2),l=new Me(1,48,32),b={value:0},D=new mt(u.star,l,n,t,p.light.uStarlight.value,c.medium,void 0,b),T=qt(l,t,D.color,a.seed);D.group.add(T),c.setStars([{data:u,frame:p,position:p.origin,star:{color:p.light.uStarlight.value,luminosity:D.luminosity}}]);const k=new ye,z=new Me(1,128,72),U=ht(),w={value:0};k.add(D.group);const m=vt(f,p,k,y,{sphere:z,moonSphere:z,medium:c.medium,surfaces:M,noise:t,clouds:w,activity:b,detailSwitches:{value:new we(1,1,1,1)},fineSurfaceLight:{value:!0}});m.orbit.visible=!1;for(const S of m.moons)S.mesh.visible=!1;m.surface.material.uniforms.uSurfaceDetail.value=1,m.surface.material.transparent=!1,m.surface.material.uniforms.uSkyFill.value.setRGB(.105,.133,.167),m.surface.material.uniforms.uSkyDirection.value.set(-a.side*.86,.6,1).normalize(),m.clouds&&(m.clouds.visible=!0,m.clouds.material.uniforms.uOpacity.value=1);const A=m.atmosphere&&Vt(z,m.atmosphere.scale.x,f.appearance.atmosphere);A&&m.atmosphere.add(A);const q=new R(0,1,0);return{group:k,world:d,home:u,planet:m,starlight:p.light.uStarlight.value,layout(S,V,P,v,C){const B=C*P.projectionMatrix.elements[5]*S.planetaryRadius/S.planet.length();yt(m,U,B,C),p.origin.copy(V),D.group.position.copy(V);const i=V.length()*Math.tan(a.solarRadius);D.photograph(i,10),p.light.uStarRadius.value=i,p.light.uShadowCount.value=u.planets.length,p.light.uPlanets.value[y].set(S.planet.x,S.planet.y,S.planet.z,S.planetaryRadius);const g=m.rings?Bt(S.planet,a):S.bodyAttitude;return m.rings&&(m.rings.material.uniforms.uCasterMask.value=1<<y),m.surface.material.uniforms.uRingNormal.value.copy(q).applyQuaternion(g),m.root.position.copy(S.planet),m.root.scale.setScalar(S.planetaryRadius),m.tilt.quaternion.copy(g),P.updateMatrixWorld(),c.background(e,P,!0,!0,!0,!1,{width:v,height:C})},dispose(){gt(m),A?.material.dispose(),T.material.dispose(),D.dispose(),n.dispose(),l.dispose(),z.dispose(),U.dispose(),c.dispose(),M.dispose(),t.dispose()}}}function Et(e,a,d,o){return new re({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new oe},solarDisk:{value:new we},solarFront:{value:0},nearClip:{value:a},farClip:{value:d},focus:{value:o}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`})}const It=["Metals","Volatiles","Fissiles","Crystals"];function Gt(e,a,d,o,r,s,h,x){const u=Te(d),f=e.world.systems.filter(_=>_.id!==a.id),y=f[Math.floor(u()*f.length)],[p,t]=u()<.5?[a,y]:[y,a],M=p.planets[Math.floor(u()*p.planets.length)],c=t.planets[Math.floor(u()*t.planets.length)],n=wt(e,p.id,t.id,e.local(p.id).berth(M.id),e.local(t.id).berth(c.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),l=It.filter(_=>(M.resources[_]??0)>0),b=h?"kit":l.length&&u()>.14?l[Math.floor(u()*l.length)]:"empty",D=_=>new R().fromArray(Mt(e,n,_)),T=n.ftlEnd-n.ftlStart,k=n.ftlStart+T*(.35+.28*u()),z=D(k),U=Math.min(T*.43,6+u()*12),w=D(k-U*.5),A=D(k+U*.5).sub(w),q=Math.max(s.gateDepth+8,23),S=[[q,q+7],[55,82],[155,249],[q+9,53],[94,141]],[V,P]=S[o],v=K.lerp(V,P,u()),C=u()<.5?-1:1,B=K.degToRad((u()<.55?x.convoyAngle:x.crossingAngle)+(u()-.5)*28),i=(.13+.62*u())*(u()<.5?-1:1),g=new R(C*Math.cos(B),C*Math.sin(B),i).normalize(),j=Math.sqrt(48*v)*s.lens*(1.25+.7*u())/Math.max(.001,A.length()),F=new J().setFromUnitVectors(A.normalize(),g),N=(u()-.5)*1.55,Q=o===0?.13+.62*u():-.22+1.04*u(),E=new R(N*v*s.lens*r,Q*v*s.lens,-v),H=E.clone().addScaledVector(g,s.planet.clone().sub(E).dot(g)).sub(s.planet),L=s.planetaryRadius*1.1;H.length()<L&&E.addScaledVector(H.clone().normalize(),L-H.length());const I=_=>D(_).sub(z).multiplyScalar(j).applyQuaternion(F).add(E),G=T/64;let Y=k,ne=k;for(let _=0;_<=64;_++){const $=n.ftlStart+_*G,Z=I($),te=-Z.z*s.lens;-Z.z>1&&Math.abs(Z.x)<1.35*r*te&&Math.abs(Z.y)<1.35*te&&(Y=Math.min(Y,$),ne=Math.max(ne,$))}const se=Math.max(n.start,Y-G-2),ie=Math.min(n.end,ne+G+xt.trailSeconds*2);return{journey:n,position:I,centerTime:k,load:b,depth:v,entry:se,exit:ie,wait:1+u()*5}}function Nt(e){let a=0,d=e(0),o=-d.centerTime,r=0;return s=>{for(s<r&&(a=0,d=e(0),o=-d.centerTime),r=s;s>=o+d.exit+d.wait;){const h=o+d.exit+d.wait;d=e(++a),o=h-d.entry}return{mission:d,at:s-o}}}const Ot=new R(0,0,1);function Qt(e,a,d,o,r,s){const h=new bt(e),x=new ye,u=Te(d.seed^118860577),f=3+Math.floor(u()*3),y=Array.from({length:f},(p,t)=>{const M=t===1&&u()<.72||t>2&&u()<.3,c=M?"builder":"freighter",n=o.children.filter(v=>v.userData.role===c);if(!n.length)throw Error("No flight model for "+c);const l=n[Math.floor(u()*n.length)].clone(!0),b=new Map;function D(v){let C=b.get(v);return C||(C=v.clone(),b.set(v,C)),C}l.traverse(v=>{v instanceof O&&(v.material=Array.isArray(v.material)?v.material.map(D):D(v.material))});let T=-1;const k=M?.91:1.1;l.scale.setScalar(k);const z=new R().fromArray(l.userData.stern),U=l.children.filter(v=>v.userData.manifest),w=new St(16777215);x.add(l,w.root);const m=(d.seed^Math.imul(t+1,73244475))>>>0,A=Nt(v=>Gt(h,a,m+Math.imul(v,2654435769)>>>0,t,s,r,M,d)),q=new R,S=new R;function V(v,C,B){const{mission:i,at:g}=A(v),{journey:j,position:F}=i;if(l.visible=w.root.visible=g>=i.entry&&g<i.exit,!l.visible)return;for(const G of U)G.visible=G.userData.manifest===i.load;l.position.copy(F(g)),S.copy(F(g+.07)).sub(F(g-.07)).normalize(),S.lengthSq()>0&&l.quaternion.setFromUnitVectors(Ot,S),q.copy(z).multiplyScalar(k).applyQuaternion(l.quaternion).add(l.position);const N=Dt(j),Q=g>=j.ftlStart&&g<N,E=zt(j,g,F,N),ee=-l.position.z,H=B*C.projectionMatrix.elements[5]*k/(2*Math.max(C.near,ee)),L=K.smoothstep(g,i.entry,i.entry+1.2)*(1-K.smoothstep(g,i.exit-2,i.exit));if(L!==T){for(const[G,Y]of b)Y.opacity=G.opacity*L;T=L}const I=K.clamp(.3+H*.085,.35,1)*L;w.setColor(Ct[i.load]),w.update(q,E,C,B,Q?kt(j,g):0,1,H,l.quaternion,g,Q,l.position,I)}function P(){w.dispose();for(const v of b.values())v.dispose()}return{draw:V,dispose:P}});return{group:x,draw(p,t,M){for(const c of y)c.draw(p,t,M)},dispose(){for(const p of y)p.dispose();x.clear()}}}function Ht(e,a,d,o,r,s,h,x,u){const f=new ve(Math.ceil(a.width/2),Math.ceil(a.height/2),{depthBuffer:!1,minFilter:be,magFilter:be,generateMipmaps:!1}),y=new ce(2,2),p=new re({uniforms:{body:{value:a.depthTexture},rocks:{value:d.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),t=new le;t.add(new O(y,p));try{e.setRenderTarget(f),e.render(t,new Fe)}finally{e.setRenderTarget(null),y.dispose(),p.dispose()}const M=o.rings,c=o.data.appearance.rings,n=M?.material.uniforms.uRingMap.value.clone();n&&(n.needsUpdate=!0);const l=o.root.scale.x,b=new we,D={filmedDepth:{value:f.texture},plateShift:{value:b},bufferSize:{value:new oe},shotLens:{value:new oe(x*s/h,x)},ringPos:{value:o.root.position},ringNormal:{value:new R(0,1,0).applyQuaternion(o.tilt.quaternion)},bandMap:{value:n??f.texture},band:{value:new R((c?.innerRadius??0)*l,(c?.outerRadius??0)*l,c?.opacity??0)},clipDistance:{value:new oe}},T=`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${Tt};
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
    }`;return{bind(k,z){D.clipDistance.value.set(z.near,z.far);const U=new Set;k.traverse(w=>{if(w instanceof O||w instanceof Ie)for(const m of Array.isArray(w.material)?w.material:[w.material])U.add(m)});for(const w of U)w.transparent=!0,w.onBeforeCompile=m=>{Object.assign(m.uniforms,D),m.fragmentShader=T+`
`+m.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},w.needsUpdate=!0;e.getDrawingBufferSize(D.bufferSize.value)},move(k,z){const U=r*(1/ue-1/u),w=r*(1/ue-1/69);b.set(k*U/s,z*U/h,k*w/s,z*w/h)},dispose(){n?.dispose(),f.dispose()}}}function Xt(e,a,d){const o=new ye,r=new re({uniforms:{sun:{value:a},starlight:{value:d},planet:{value:new R}},vertexShader:`
      ${At}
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
    }`}),s=new Ge,h=Ft.map((x,u)=>{const f=new Ne;f.setAttribute("position",new Se(x.positions,3)),f.setIndex(x.indices),f.setAttribute("normal",new Se(x.normals,3));const y=12,p=new Re(f,r,y);p.frustumCulled=!1;const t=Array.from({length:y},(M,c)=>{const n=e.random()*2.34-1.17,l=37+e.random()*60,b=c===0?.043+e.random()*.031:c<4?.012+.018*e.random():.004+.01*e.random()**2;return p.setColorAt(c,new Oe().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:n,y:.04-n*e.side*.24+(e.random()-.5)*(.4+.15*u),depth:l,size:b,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return o.add(p),{mesh:p,pieces:t}});return{group:o,layout(x,u,f,y,p,t){r.uniforms.planet.value.copy(t);for(const{mesh:M,pieces:c}of h)c.forEach((n,l)=>{const b=Math.hypot((n.x-y)*f,n.y-p)<.07+n.size;x(n.x,b?n.y-.16-n.size:n.y,n.depth,s.position),s.scale.setScalar(n.size*n.depth*u),s.rotation.set(n.rx,n.ry,n.rz),s.updateMatrix(),M.setMatrixAt(l,s.matrix)}),M.instanceMatrix.needsUpdate=!0}}}async function Yt(e,a){const d=await fetch(e,{signal:a});if(!d.ok)throw Error("Cinematic asset unavailable: "+e);return d}function $t(e){const o=new Float32Array(32768);for(let s=0;s<64;s++)for(let h=0;h<128;h++){const x=(h/128-.5)*Math.PI*2,u=(s/64-.5)*Math.PI,f=Math.cos(u)*Math.cos(x),y=Math.sin(u),p=Math.cos(u)*Math.sin(x),t=Math.max(0,f*-e*.72+y*.48-p*.5)**18,M=Math.max(0,f*e*.33-y*.41+p*.85)**4;o.set([.052+t*3.4+M*.23,.073+t*2.6+M*.34,.1+t*1.7+M*.53,1],4*(s*128+h))}const r=new et(o,128,64,tt,at);return r.mapping=rt,r.needsUpdate=!0,r}function ae(e){const a=new Set,d=new Set,o=new Set;e.traverse(r=>{if(r instanceof Re&&r.dispose(),r instanceof O||r instanceof Je){a.add(r.geometry);for(const s of Array.isArray(r.material)?r.material:[r.material])d.add(s)}});for(const r of d){for(const s of Object.values(r))s instanceof Ke&&o.add(s);r.dispose()}for(const r of a)r.dispose();for(const r of o)r.dispose(),r.source.data instanceof ImageBitmap&&r.source.data.close()}async function sa(e,a,d,o,r){const s=[],h=[],x=()=>{for(;h.length;)h.pop()()},u=()=>{for(x();s.length;)s.pop()()};r.addEventListener("abort",u,{once:!0});function f(y,p,t=s){return r.aborted&&(p(y),r.throwIfAborted()),t.push(()=>p(y)),y}try{const y=new nt().setMeshoptDecoder(ot);async function p(i){const g=await Yt(i,r),j=await y.parseAsync(await g.arrayBuffer(),new URL(".",i).href);return f(j.scene,ae)}const[t,M]=await Promise.all([p(a),p(d)]);r.throwIfAborted();const c=f(new Qe({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=>{i.dispose(),i.forceContextLoss()});if(!c.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");c.shadowMap.autoUpdate=!1,c.shadowMap.type=He,c.toneMapping=Xe,c.toneMappingExposure=1.03;const n=f(new le,i=>{i.remove(t),ae(i)}),l=new Ye(40,1,1,550);let b=1;const D=(i,g,j,F)=>F.set(i*j*b*l.aspect,g*j*b,-j),T=new R,k=new R,z=new De(16765850,5.1),U=new De(12311807,.94);n.add(z,U,new $e(13229288,5455937,.52)),n.environment=f($t(o.side),i=>i.dispose()),n.environmentIntensity=.74,z.castShadow=!0,z.shadow.autoUpdate=!1,z.target=t,Object.assign(z.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),z.shadow.camera.updateProjectionMatrix(),z.shadow.mapSize.set(1024,1024),z.shadow.normalBias=.007,s.push(()=>z.shadow.dispose()),t.traverse(i=>{i instanceof O&&(i.castShadow=!0,i.receiveShadow=!0)});for(const i of t.children)i.visible=[o.frame,o.emitter,o.service].includes(i.userData.choice);t.rotation.set(o.pitch,o.yaw,o.roll,"ZXY"),n.add(t);const w=f(new le,ae,h),m=f(Wt(c,o),i=>{w.remove(i.group),i.dispose()},h);w.add(m.group),z.color.copy(m.starlight);const A=f(new Rt,i=>{w.remove(i.group,i.dust),i.dispose()},h);A.group.rotation.y=o.orbit.node,w.add(A.group,A.dust);const q=Xt(o,k,m.starlight);n.add(q.group);const S=f(new ve(1,1,{type:ke,samples:Math.min(2,c.capabilities.maxSamples),depthTexture:new ze(1,1)}),i=>i.dispose(),h),V=f(new le,ae,h),P=new Fe,v=Et(S,l.near,l.far,13);V.add(new O(new ce(2,2),v));const C=new O(new ce(2,2),new re({uniforms:{depthMap:{value:S.depthTexture}},colorWrite:!1,depthFunc:Ze,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));C.frustumCulled=!1,C.renderOrder=-1e3,n.add(C),h.push(()=>{n.remove(q.group,C),ae(q.group),ae(C)});async function B({width:i,height:g,density:j}){l.aspect=i/g;const F=Lt(o,l.aspect);b=F.lens,l.fov=K.radToDeg(2*Math.atan(b)),l.updateProjectionMatrix(),t.position.copy(F.gate),t.scale.setScalar(F.gateRadius),v.uniforms.focus.value=F.gateDepth,k.copy(F.light),T.copy(k).multiplyScalar(320),z.position.copy(k).multiplyScalar(22).add(t.position),U.position.set(-o.side*.86,.6,1),w.background=m.layout(F,T,l,i,g),w.backgroundIntensity=2.15,q.layout(D,b,l.aspect,F.sunNdc.x,F.sunNdc.y,F.planet);const N=Math.min(j,2,Math.sqrt(63e5/(i*g))),Q=Math.max(1,Math.round(i*N)),E=Math.max(1,Math.round(g*N));c.setSize(Q,E,!1),A.update(l,-F.planet.z,N,g/(2*b),!0),S.setSize(Q,E),v.uniforms.pixel.value.set(1/Q,1/E),c.setClearColor(0,0);const ee=[];async function H(L){const I=await createImageBitmap(e);ee.push({bitmap:I,depth:L}),r.throwIfAborted()}try{let L=function(X){const{x:pe,y:fe}=Pt(X*1e3);W.position.set(pe,fe,0),W.updateMatrixWorld(),W.projectionMatrix.copy(Pe),W.projectionMatrix.elements[8]-=2*pe*$/(ue*i),W.projectionMatrix.elements[9]-=2*fe*$/(ue*g),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),Z.move(pe,fe),de.draw(X,W,g),c.render(n,W)};c.setRenderTarget(S),c.render(w,l);const I=T.clone().project(l),G=T.length()*Math.tan(o.solarRadius),Y=G/(-2*T.z*b);v.uniforms.solarDisk.value.set(.5*I.x+.5,.5*I.y+.5,Y/l.aspect,Y);const ne=T.clone().setLength(T.length()-G*1.15).project(l);v.uniforms.solarFront.value=ne.z*.5+.5,c.setRenderTarget(null),c.render(V,P),await H(-F.planet.z),t.visible=!1,q.group.visible=!0,C.visible=!0,c.render(n,l),await H(69),C.visible=!1;const se=Math.ceil(Q/2),ie=Math.ceil(E/2),_=new ve(se,ie,{depthTexture:new ze(se,ie)}),$=g/(2*b),Z=(()=>{try{return c.setRenderTarget(_),c.render(n,l),f(Ht(c,S,_,m.planet,$,i,g,b,-F.planet.z),X=>X.dispose())}finally{c.setRenderTarget(null),_.dispose()}})();s.push(Ut(c,w,t,F.gate,n.environment,l.near,l.far)),x();const te=Math.min(N,1.5,Math.sqrt(37e5/(i*g)));te<N&&c.setSize(Math.round(i*te),Math.round(g*te),!1);const de=f(Qt(m.world,m.home,o,M,F,l.aspect),X=>{n.remove(X.group),X.dispose()});n.add(de.group);const W=l.clone(),Pe=W.projectionMatrix.clone();t.visible=!0,f(st(t,n,W,g),X=>X.dispose()),c.shadowMap.enabled=!0,c.shadowMap.needsUpdate=!0,z.shadow.needsUpdate=!0,Z.bind(de.group,W);const Ue={width:i,height:g,focal:$,layers:ee};return L(0),{film:Ue,draw:L}}catch(L){for(const I of ee)I.bitmap.close();throw L}}return B}catch(y){throw u(),y}}export{sa as showShot};
