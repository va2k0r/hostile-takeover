import{S as re,A as qe,a8 as Fe,c as H,a9 as Ue,aa as xe,ab as Ve,ac as _e,V as k,Q as J,b as je,k as ne,M as K,a6 as ce,s as Me,G as ye,a as we,a2 as ve,ad as be,W as le,ae as Ae,q as Be,O as Le,i as Ee,F as Se,o as ke,C as We,Z as Ie,af as Ge,ag as Ne,U as Oe,$ as De,H as Qe,ah as ze,ai as He,aj as Xe,P as Ye,a3 as $e,l as Ze,ak as Je,al as Ke,am as et}from"./three-CHDsjhdT.js";import{aH as tt,aI as at}from"./orbitalAssembly-PcbXR7e6.js";import{ap as rt,a9 as ot,bt as nt,bc as st,bd as it,bu as lt,be as ct,bf as ut,bb as dt,bh as pt,al as ft,bg as mt,Q as ht,ag as vt,j as gt,X as yt,ai as wt,ad as xt,ae as Mt,ab as bt,af as St,b9 as Dt,ba as zt,b5 as Ct}from"./asteroidSurface-U1BA-uoV.js";import{a6 as Ce}from"./rules-BVknCEbC.js";import{c as ue,b as Ft,t as At}from"./game-Caes_3RK.js";import{r as Re}from"./modelUrl-CcpKboxD.js";import"./productionCosts-D3Rgogo5.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function kt(e,s,c,o){const n=new re({uniforms:{radius:{value:6},field:{value:s},light:{value:c},phase:{value:o%4093/71}},vertexShader:`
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
      }`,side:Fe,transparent:!0,depthTest:!0,depthWrite:!1,blending:qe}),h=new H(e,n);return h.frustumCulled=!1,h.renderOrder=-2,h}function Rt(e,s,c){const o=new re({uniforms:{surface:{value:1/s},density:{value:c}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Fe,blending:_e,blendSrc:xe,blendDst:Ve,blendSrcAlpha:xe,blendDstAlpha:Ue}),t=new H(e,o);return t.renderOrder=0,t}const me=40,he=2.73,Tt=new k(0,0,-1),ge=new k(0,1,0),Pt=new k(0,0,1);function qt(e,s){const{semilatus:c,eccentricity:o,node:t,inclination:n,anomaly:h}=e.orbit,S=new k(Math.cos(t),0,-Math.sin(t)),u=new k(-Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)),m=new k().crossVectors(S,u),w=S.clone().multiplyScalar(Math.cos(h)).addScaledVector(u,Math.sin(h)),p=new k().crossVectors(m,w),d=me*c/(1+o*Math.cos(h)),C=w.clone().multiplyScalar(d),l=Math.asin(me/d),r=l+e.solarClearance,i=w.clone().multiplyScalar(-Math.cos(r)).addScaledVector(m,Math.sin(r)*Math.cos(e.solarBearing)).addScaledVector(p,Math.sin(r)*Math.sin(e.solarBearing)),x=K.clamp((1.3-s)/.7,0,1),b=Math.tan(l)/(e.radius*(1-.22*x))*Math.max(1,.52/s),T=e.planetX*(1-.63*x),F=e.planetY-.05*x,D=new k(T*s*b,F*b,-1).normalize(),q=new J().setFromRotationMatrix(new je().makeBasis(p,m,w)).multiply(new J().setFromAxisAngle(Pt,e.northAngle)).multiply(new J().setFromUnitVectors(D,Tt)),y=q.clone().invert(),f=C.clone().negate().applyQuaternion(y),A=i.clone().applyQuaternion(y),U=new ne(-A.x/(A.z*b*s),-A.y/(A.z*b)),M=y.clone().multiply(new J().setFromAxisAngle(ge,e.rotationPhase)),V=he/(e.size*(1-.52*x)*b),P=new k(e.heroX*(1-.26*x)*s*b,(e.heroY+.4*x)*b,-1).multiplyScalar(V),v=1.36*he+V*Math.tan(e.solarRadius)+.36;if(P.clone().cross(A).lengthSq()<v*v){const z=P.x*A.x+P.z*A.z,L=1-A.y*A.y,a=P.x*P.x+P.z*P.z-z*z-v*v;P.y=(z*A.y+Math.sqrt(Math.max(0,(z*A.y)**2-L*a)))/L}return{observer:C,sunDirection:i,limbAngle:l,sensorToWorld:q,planet:f,light:A,sunNdc:U,bodyAttitude:M,gate:P,gateDepth:V,gateRadius:he,planetaryRadius:me,lens:b}}function Ut(e,s){const c=e.clone().normalize().negate(),o=new k(1,0,0).addScaledVector(c,-c.x).normalize(),t=c.clone().cross(o),n=o.multiplyScalar(Math.cos(s.ringRoll)).addScaledVector(t,Math.sin(s.ringRoll)),h=s.angle===0?1:-1,S=c.clone().cross(n).multiplyScalar(h*Math.sqrt(1-s.ringOpening**2)).addScaledVector(c,s.ringOpening);return new J().setFromUnitVectors(ge,S).multiply(new J().setFromAxisAngle(ge,s.rotationPhase))}function Vt(e,s){const c=rt("title-"+s.seed,{systemCount:4,planetsMin:5,planetsMax:7}),o=Ce[((s.seed>>>4)+s.angle)%Ce.length],t=c.systems.flatMap(M=>M.planets.map((V,P)=>({system:M,data:V,index:P}))),n=t.filter(M=>!!M.data.appearance.rings===s.preferRings),h=n.filter(M=>M.data.kind===o),S=h.length?h:n.length?n:t,{system:u,data:m,index:w}=S[s.seed%S.length],p=new ot(new nt(u)),d=st(),C=new it(d,void 0,Math.min(lt,e.capabilities.maxTextureSize)),l=new ct(d);C.bake(e,{kind:m.kind,seed:m.appearance.seed});const r=new ce(2,2),i=new Me(1,48,32),x={value:0},b=new ut(u.star,i,r,d,p.light.uStarlight.value,l.medium,void 0,x),T=kt(i,d,b.color,s.seed);b.group.add(T),l.setStars([{data:u,frame:p,position:p.origin,star:{color:p.light.uStarlight.value,luminosity:b.luminosity}}]);const F=new ye,D=new Me(1,128,72),q=dt(),y={value:0};F.add(b.group);const f=pt(m,p,F,w,{sphere:D,moonSphere:D,medium:l.medium,surfaces:C,noise:d,clouds:y,activity:x,detailSwitches:{value:new we(1,1,1,1)},fineSurfaceLight:{value:!0}});f.orbit.visible=!1;for(const M of f.moons)M.mesh.visible=!1;f.surface.material.uniforms.uSurfaceDetail.value=1,f.surface.material.transparent=!1,f.surface.material.uniforms.uSkyFill.value.setRGB(.105,.133,.167),f.surface.material.uniforms.uSkyDirection.value.set(-s.side*.86,.6,1).normalize(),f.clouds&&(f.clouds.visible=!0,f.clouds.material.uniforms.uOpacity.value=1);const A=f.atmosphere&&Rt(D,f.atmosphere.scale.x,m.appearance.atmosphere);A&&f.atmosphere.add(A);const U=new k(0,1,0);return{group:F,world:c,home:u,planet:f,starlight:p.light.uStarlight.value,layout(M,V,P,v,z){const L=z*P.projectionMatrix.elements[5]*M.planetaryRadius/M.planet.length();mt(f,q,L,z),p.origin.copy(V),b.group.position.copy(V);const a=V.length()*Math.tan(s.solarRadius);b.photograph(a,10),p.light.uStarRadius.value=a,p.light.uShadowCount.value=u.planets.length,p.light.uPlanets.value[w].set(M.planet.x,M.planet.y,M.planet.z,M.planetaryRadius);const g=f.rings?Ut(M.planet,s):M.bodyAttitude;return f.rings&&(f.rings.material.uniforms.uCasterMask.value=1<<w),f.surface.material.uniforms.uRingNormal.value.copy(U).applyQuaternion(g),f.root.position.copy(M.planet),f.root.scale.setScalar(M.planetaryRadius),f.tilt.quaternion.copy(g),P.updateMatrixWorld(),l.background(e,P,!0,!0,!0,!1,{width:v,height:z})},dispose(){ft(f),A?.material.dispose(),T.material.dispose(),b.dispose(),r.dispose(),i.dispose(),D.dispose(),q.dispose(),l.dispose(),C.dispose(),d.dispose()}}}function _t(e,s,c,o){return new re({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new ne},solarDisk:{value:new we},solarFront:{value:0},nearClip:{value:s},farClip:{value:c},focus:{value:o}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`})}const jt=["Metals","Volatiles","Fissiles","Crystals"];function Bt(e,s,c,o,t,n,h,S){const u=Re(c),m=e.world.systems.filter(_=>_.id!==s.id),w=m[Math.floor(u()*m.length)],[p,d]=u()<.5?[s,w]:[w,s],C=p.planets[Math.floor(u()*p.planets.length)],l=d.planets[Math.floor(u()*d.planets.length)],r=ht(e,p.id,d.id,e.local(p.id).berth(C.id),e.local(d.id).berth(l.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),i=jt.filter(_=>(C.resources[_]??0)>0),x=h?"kit":i.length&&u()>.14?i[Math.floor(u()*i.length)]:"empty",b=_=>new k().fromArray(gt(e,r,_)),T=r.ftlEnd-r.ftlStart,F=r.ftlStart+T*(.35+.28*u()),D=b(F),q=Math.min(T*.43,6+u()*12),y=b(F-q*.5),A=b(F+q*.5).sub(y),U=Math.max(n.gateDepth+8,23),M=[[U,U+7],[55,82],[155,249],[U+9,53],[94,141]],[V,P]=M[o],v=K.lerp(V,P,u()),z=u()<.5?-1:1,L=K.degToRad((u()<.55?S.convoyAngle:S.crossingAngle)+(u()-.5)*28),a=(.13+.62*u())*(u()<.5?-1:1),g=new k(z*Math.cos(L),z*Math.sin(L),a).normalize(),j=Math.sqrt(48*v)*n.lens*(1.25+.7*u())/Math.max(.001,A.length()),R=new J().setFromUnitVectors(A.normalize(),g),N=(u()-.5)*1.55,O=o===0?.13+.62*u():-.22+1.04*u(),E=new k(N*v*n.lens*t,O*v*n.lens,-v),Q=E.clone().addScaledVector(g,n.planet.clone().sub(E).dot(g)).sub(n.planet),B=n.planetaryRadius*1.1;Q.length()<B&&E.addScaledVector(Q.clone().normalize(),B-Q.length());const W=_=>b(_).sub(D).multiplyScalar(j).applyQuaternion(R).add(E),I=T/64;let X=F,oe=F;for(let _=0;_<=64;_++){const Y=r.ftlStart+_*I,$=W(Y),te=-$.z*n.lens;-$.z>1&&Math.abs($.x)<1.35*t*te&&Math.abs($.y)<1.35*te&&(X=Math.min(X,Y),oe=Math.max(oe,Y))}const se=Math.max(r.start,X-I-2),ie=Math.min(r.end,oe+I+vt.trailSeconds*2);return{journey:r,position:W,centerTime:F,load:x,depth:v,entry:se,exit:ie,wait:1+u()*5}}function Lt(e){let s=0,c=e(0),o=-c.centerTime,t=0;return n=>{for(n<t&&(s=0,c=e(0),o=-c.centerTime),t=n;n>=o+c.exit+c.wait;){const h=o+c.exit+c.wait;c=e(++s),o=h-c.entry}return{mission:c,at:n-o}}}const Et=new k(0,0,1);function Wt(e,s,c,o,t,n){const h=new yt(e),S=new ye,u=Re(c.seed^118860577),m=3+Math.floor(u()*3),w=Array.from({length:m},(p,d)=>{const C=d===1&&u()<.72||d>2&&u()<.3,l=C?"builder":"freighter",r=o.children.filter(v=>v.userData.role===l);if(!r.length)throw Error("No flight model for "+l);const i=r[Math.floor(u()*r.length)].clone(!0),x=new Map;function b(v){let z=x.get(v);return z||(z=v.clone(),x.set(v,z)),z}i.traverse(v=>{v instanceof H&&(v.material=Array.isArray(v.material)?v.material.map(b):b(v.material))});let T=-1;const F=C?.91:1.1;i.scale.setScalar(F);const D=new k().fromArray(i.userData.stern),q=i.children.filter(v=>v.userData.manifest),y=new wt(16777215);S.add(i,y.root);const f=(c.seed^Math.imul(d+1,73244475))>>>0,A=Lt(v=>Bt(h,s,f+Math.imul(v,2654435769)>>>0,d,n,t,C,c)),U=new k,M=new k;function V(v,z,L){const{mission:a,at:g}=A(v),{journey:j,position:R}=a;if(i.visible=y.root.visible=g>=a.entry&&g<a.exit,!i.visible)return;for(const I of q)I.visible=I.userData.manifest===a.load;i.position.copy(R(g)),M.copy(R(g+.07)).sub(R(g-.07)).normalize(),M.lengthSq()>0&&i.quaternion.setFromUnitVectors(Et,M),U.copy(D).multiplyScalar(F).applyQuaternion(i.quaternion).add(i.position);const N=xt(j),O=g>=j.ftlStart&&g<N,E=Mt(j,g,R,N),ee=-i.position.z,Q=L*z.projectionMatrix.elements[5]*F/(2*Math.max(z.near,ee)),B=K.smoothstep(g,a.entry,a.entry+1.2)*(1-K.smoothstep(g,a.exit-2,a.exit));if(B!==T){for(const[I,X]of x)X.opacity=I.opacity*B;T=B}const W=K.clamp(.3+Q*.085,.35,1)*B;y.setColor(bt[a.load]),y.update(U,E,z,L,O?St(j,g):0,1,Q,i.quaternion,g,O,i.position,W)}function P(){y.dispose();for(const v of x.values())v.dispose()}return{draw:V,dispose:P}});return{group:S,draw(p,d,C){for(const l of w)l.draw(p,d,C)},dispose(){for(const p of w)p.dispose();S.clear()}}}function It(e,s,c,o,t,n,h,S,u){const m=new ve(Math.ceil(s.width/2),Math.ceil(s.height/2),{depthBuffer:!1,minFilter:be,magFilter:be,generateMipmaps:!1}),w=new ce(2,2),p=new re({uniforms:{body:{value:s.depthTexture},rocks:{value:c.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),d=new le;d.add(new H(w,p));try{e.setRenderTarget(m),e.render(d,new Ae)}finally{e.setRenderTarget(null),w.dispose(),p.dispose()}const C=o.rings,l=o.data.appearance.rings,r=C?.material.uniforms.uRingMap.value.clone();r&&(r.needsUpdate=!0);const i=o.root.scale.x,x=new we,b={filmedDepth:{value:m.texture},plateShift:{value:x},bufferSize:{value:new ne},shotLens:{value:new ne(S*n/h,S)},ringPos:{value:o.root.position},ringNormal:{value:new k(0,1,0).applyQuaternion(o.tilt.quaternion)},bandMap:{value:r??m.texture},band:{value:new k((l?.innerRadius??0)*i,(l?.outerRadius??0)*i,l?.opacity??0)},clipDistance:{value:new ne}},T=`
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
      if(band.z<=0.||abs(cosAngle)<.0001)return 1.;
      float hit=dot(ringPos,ringNormal)/cosAngle;
      float shipDepth=clipDistance.x*clipDistance.y/(clipDistance.y-gl_FragCoord.z*(clipDistance.y-clipDistance.x));
      if(hit<=0.||hit>=shipDepth)return 1.;
      float u=(length(ray*hit-ringPos)-band.x)/(band.y-band.x);
      if(u<=0.||u>=1.)return 1.;
      float opticalDepth=1.55*texture2D(bandMap,vec2(u,.5)).a;
      return 1.-band.z*(1.-exp(-opticalDepth/max(.13,abs(cosAngle)/length(ray))));
    }`;return{bind(F,D){b.clipDistance.value.set(D.near,D.far);const q=new Set;F.traverse(y=>{if(y instanceof H||y instanceof Be)for(const f of Array.isArray(y.material)?y.material:[y.material])q.add(f)});for(const y of q)y.transparent=!0,y.onBeforeCompile=f=>{Object.assign(f.uniforms,b),f.fragmentShader=T+`
`+f.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},y.needsUpdate=!0;e.getDrawingBufferSize(b.bufferSize.value)},move(F,D){const q=t*(1/ue-1/u),y=t*(1/ue-1/69);x.set(F*q/n,D*q/h,F*y/n,D*y/h)},dispose(){r?.dispose(),m.dispose()}}}function Gt(e,s,c){const o=new ye,t=new re({uniforms:{sun:{value:s},starlight:{value:c},planet:{value:new k}},vertexShader:`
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
    }`}),n=new Le,h=zt.map((S,u)=>{const m=new Ee;m.setAttribute("position",new Se(S.positions,3)),m.setIndex(S.indices),m.setAttribute("normal",new Se(S.normals,3));const w=12,p=new ke(m,t,w);p.frustumCulled=!1;const d=Array.from({length:w},(C,l)=>{const r=e.random()*2.34-1.17,i=37+e.random()*60,x=l===0?.043+e.random()*.031:l<4?.012+.018*e.random():.004+.01*e.random()**2;return p.setColorAt(l,new We().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:r,y:.04-r*e.side*.24+(e.random()-.5)*(.4+.15*u),depth:i,size:x,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return o.add(p),{mesh:p,pieces:d}});return{group:o,layout(S,u,m,w,p,d){t.uniforms.planet.value.copy(d);for(const{mesh:C,pieces:l}of h)l.forEach((r,i)=>{const x=Math.hypot((r.x-w)*m,r.y-p)<.07+r.size;S(r.x,x?r.y-.16-r.size:r.y,r.depth,n.position),n.scale.setScalar(r.size*r.depth*u),n.rotation.set(r.rx,r.ry,r.rz),n.updateMatrix(),C.setMatrixAt(i,n.matrix)}),C.instanceMatrix.needsUpdate=!0}}}async function Nt(e,s){const c=await fetch(e,{signal:s});if(!c.ok)throw Error("Cinematic asset unavailable: "+e);return c}function Ot(e){const o=new Float32Array(32768);for(let n=0;n<64;n++)for(let h=0;h<128;h++){const S=(h/128-.5)*Math.PI*2,u=(n/64-.5)*Math.PI,m=Math.cos(u)*Math.cos(S),w=Math.sin(u),p=Math.cos(u)*Math.sin(S),d=Math.max(0,m*-e*.72+w*.48-p*.5)**18,C=Math.max(0,m*e*.33-w*.41+p*.85)**4;o.set([.052+d*3.4+C*.23,.073+d*2.6+C*.34,.1+d*1.7+C*.53,1],4*(n*128+h))}const t=new Ze(o,128,64,Je,Ke);return t.mapping=et,t.needsUpdate=!0,t}function ae(e){const s=new Set,c=new Set,o=new Set;e.traverse(t=>{if(t instanceof ke&&t.dispose(),t instanceof H||t instanceof Ye){s.add(t.geometry);for(const n of Array.isArray(t.material)?t.material:[t.material])c.add(n)}});for(const t of c){for(const n of Object.values(t))n instanceof $e&&o.add(n);t.dispose()}for(const t of s)t.dispose();for(const t of o)t.dispose(),t.source.data instanceof ImageBitmap&&t.source.data.close()}async function ta(e,s,c,o,t){const n=[],h=[],S=()=>{for(;h.length;)h.pop()()},u=()=>{for(S();n.length;)n.pop()()};t.addEventListener("abort",u,{once:!0});function m(w,p,d=n){return t.aborted&&(p(w),t.throwIfAborted()),d.push(()=>p(w)),w}try{const w=new tt().setMeshoptDecoder(at);async function p(a){const g=await Nt(a,t),j=await w.parseAsync(await g.arrayBuffer(),new URL(".",a).href);return m(j.scene,ae)}const[d,C]=await Promise.all([p(s),p(c)]);t.throwIfAborted();const l=m(new Ie({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),a=>{a.dispose(),a.forceContextLoss()});if(!l.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");l.shadowMap.autoUpdate=!1,l.shadowMap.type=Ge,l.toneMapping=Ne,l.toneMappingExposure=1.03;const r=m(new le,a=>{a.remove(d),ae(a)}),i=new Oe(40,1,1,550);let x=1;const b=(a,g,j,R)=>R.set(a*j*x*i.aspect,g*j*x,-j),T=new k,F=new k,D=new De(16765850,5.1),q=new De(12311807,.94);r.add(D,q,new Qe(13229288,5455937,.52)),r.environment=m(Ot(o.side),a=>a.dispose()),r.environmentIntensity=.74,D.castShadow=!0,D.shadow.autoUpdate=!1,D.target=d,Object.assign(D.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),D.shadow.camera.updateProjectionMatrix(),D.shadow.mapSize.set(1024,1024),D.shadow.normalBias=.007,n.push(()=>D.shadow.dispose()),d.traverse(a=>{a instanceof H&&(a.castShadow=!0,a.receiveShadow=!0)});for(const a of d.children)a.visible=[o.frame,o.emitter,o.service].includes(a.userData.choice);d.rotation.set(o.pitch,o.yaw,o.roll,"ZXY"),r.add(d);const y=m(new le,ae,h),f=m(Vt(l,o),a=>{y.remove(a.group),a.dispose()},h);y.add(f.group),D.color.copy(f.starlight);const A=m(new Ct,a=>{y.remove(a.group,a.dust),a.dispose()},h);A.group.rotation.y=o.orbit.node,y.add(A.group,A.dust);const U=Gt(o,F,f.starlight);r.add(U.group);const M=m(new ve(1,1,{type:He,samples:Math.min(2,l.capabilities.maxSamples),depthTexture:new ze(1,1)}),a=>a.dispose(),h),V=m(new le,ae,h),P=new Ae,v=_t(M,i.near,i.far,13);V.add(new H(new ce(2,2),v));const z=new H(new ce(2,2),new re({uniforms:{depthMap:{value:M.depthTexture}},colorWrite:!1,depthFunc:Xe,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));z.frustumCulled=!1,z.renderOrder=-1e3,r.add(z),h.push(()=>{r.remove(U.group,z),ae(U.group),ae(z)});async function L({width:a,height:g,density:j}){i.aspect=a/g;const R=qt(o,i.aspect);x=R.lens,i.fov=K.radToDeg(2*Math.atan(x)),i.updateProjectionMatrix(),d.position.copy(R.gate),d.scale.setScalar(R.gateRadius),v.uniforms.focus.value=R.gateDepth,F.copy(R.light),T.copy(F).multiplyScalar(320),D.position.copy(F).multiplyScalar(22).add(d.position),q.position.set(-o.side*.86,.6,1),y.background=f.layout(R,T,i,a,g),y.backgroundIntensity=2.15,U.layout(b,x,i.aspect,R.sunNdc.x,R.sunNdc.y,R.planet);const N=Math.min(j,2,Math.sqrt(63e5/(a*g))),O=Math.max(1,Math.round(a*N)),E=Math.max(1,Math.round(g*N));l.setSize(O,E,!1),A.update(i,-R.planet.z,N,g/(2*x),!0),M.setSize(O,E),v.uniforms.pixel.value.set(1/O,1/E),l.setClearColor(0,0);const ee=[];async function Q(B){const W=await createImageBitmap(e);ee.push({bitmap:W,depth:B}),t.throwIfAborted()}try{let B=function(Z){const{x:pe,y:fe}=At(Z*1e3);G.position.set(pe,fe,0),G.updateMatrixWorld(),G.projectionMatrix.copy(Te),G.projectionMatrix.elements[8]-=2*pe*Y/(ue*a),G.projectionMatrix.elements[9]-=2*fe*Y/(ue*g),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),$.move(pe,fe),de.draw(Z,G,g),l.render(r,G)};l.setRenderTarget(M),l.render(y,i);const W=T.clone().project(i),I=T.length()*Math.tan(o.solarRadius),X=I/(-2*T.z*x);v.uniforms.solarDisk.value.set(.5*W.x+.5,.5*W.y+.5,X/i.aspect,X);const oe=T.clone().setLength(T.length()-I*1.15).project(i);v.uniforms.solarFront.value=oe.z*.5+.5,l.setRenderTarget(null),l.render(V,P),await Q(-R.planet.z),d.visible=!1,U.group.visible=!0,z.visible=!0,l.render(r,i),await Q(69),z.visible=!1;const se=Math.ceil(O/2),ie=Math.ceil(E/2),_=new ve(se,ie,{depthTexture:new ze(se,ie)}),Y=g/(2*x),$=(()=>{try{return l.setRenderTarget(_),l.render(r,i),m(It(l,M,_,f.planet,Y,a,g,x,-R.planet.z),Z=>Z.dispose())}finally{l.setRenderTarget(null),_.dispose()}})();S();const te=Math.min(N,1.5,Math.sqrt(37e5/(a*g)));te<N&&l.setSize(Math.round(a*te),Math.round(g*te),!1);const de=m(Wt(f.world,f.home,o,C,R,i.aspect),Z=>{r.remove(Z.group),Z.dispose()});r.add(de.group);const G=i.clone(),Te=G.projectionMatrix.clone();d.visible=!0,l.shadowMap.enabled=!0,l.shadowMap.needsUpdate=!0,D.shadow.needsUpdate=!0,$.bind(de.group,G);const Pe={width:a,height:g,focal:Y,layers:ee};return B(0),{film:Pe,draw:B}}catch(B){for(const W of ee)W.bitmap.close();throw B}}return L}catch(w){throw u(),w}}export{ta as showShot};
