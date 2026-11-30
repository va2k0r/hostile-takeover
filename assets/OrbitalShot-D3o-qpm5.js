import{S as Q,A as ve,a8 as ie,c as G,a9 as ge,aa as re,ab as ye,ac as we,V as S,Q as I,b as le,k as ce,M as ae,a6 as ee,s as oe,G as N,a as de,O as xe,i as Me,F as ne,o as ue,C as pe,B as be,Z as Se,ad as Ce,ae as Ae,W as Y,U as ze,$ as se,H as De,a2 as Fe,af as Re,ag as ke,ah as Pe,ai as qe,P as Ve,a3 as Te,l as Ue,aj as _e,ak as Be,al as Le}from"./three-EPBx1CcN.js";import{ac as Ie,ad as je}from"./orbitalAssembly-D1ojn6hd.js";import{U as We,S as Oe,L as Ge,a4 as Ee,a5 as Ne,a6 as Qe,a7 as Xe,a8 as He,P as Ze,a2 as $e,a3 as Ye,I as Je,$ as Ke}from"./ftlPlume-BdWK1b4A.js";import"./rules-B_unPnC5.js";import"./modelUrl-8IqIUNni.js";import"./productionCosts-DSvKANwH.js";function et(e,o,f,n){const c=new Q({uniforms:{radius:{value:6},field:{value:o},light:{value:f},phase:{value:n%4093/71}},vertexShader:`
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
      }`,side:ie,transparent:!0,depthTest:!0,depthWrite:!1,blending:ve}),v=new G(e,c);return v.frustumCulled=!1,v.renderOrder=-2,v}function tt(e,o,f){const n=new Q({uniforms:{surface:{value:1/o},density:{value:f}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:ie,blending:we,blendSrc:re,blendDst:ye,blendSrcAlpha:re,blendDstAlpha:ge}),t=new G(e,n);return t.renderOrder=0,t}const J=40,K=2.73,at=new S(0,0,-1),te=new S(0,1,0),me=new S(0,0,1);function rt(e,o){const{semilatus:f,eccentricity:n,node:t,inclination:c,anomaly:v}=e.orbit,m=new S(Math.cos(t),0,-Math.sin(t)),l=new S(-Math.sin(t)*Math.cos(c),Math.sin(c),-Math.cos(t)*Math.cos(c)),r=new S().crossVectors(m,l),i=m.clone().multiplyScalar(Math.cos(v)).addScaledVector(l,Math.sin(v)),p=new S().crossVectors(r,i),a=J*f/(1+n*Math.cos(v)),g=i.clone().multiplyScalar(a),d=Math.asin(J/a),u=d+e.solarClearance,z=i.clone().multiplyScalar(-Math.cos(u)).addScaledVector(r,Math.sin(u)*Math.cos(e.solarBearing)).addScaledVector(p,Math.sin(u)*Math.sin(e.solarBearing)),w=ae.clamp((1.3-o)/.7,0,1),x=Math.tan(d)/(e.radius*(1-.22*w))*Math.max(1,.52/o),b=e.planetX*(1-.63*w),V=e.planetY-.05*w,C=new S(b*o*x,V*x,-1).normalize(),P=new I().setFromRotationMatrix(new le().makeBasis(p,r,i)).multiply(new I().setFromAxisAngle(me,e.northAngle)).multiply(new I().setFromUnitVectors(C,at)),h=P.clone().invert(),F=g.clone().negate().applyQuaternion(h),y=z.clone().applyQuaternion(h),M=new ce(-y.x/(y.z*x*o),-y.y/(y.z*x)),T=h.clone().multiply(new I().setFromAxisAngle(te,e.rotationPhase)),U=K/(e.size*(1-.52*w)*x),A=new S(e.heroX*(1-.26*w)*o*x,(e.heroY+.4*w)*x,-1).multiplyScalar(U),q=1.36*K+U*Math.tan(e.solarRadius)+.36;if(A.clone().cross(y).lengthSq()<q*q){const B=A.x*y.x+A.z*y.z,s=1-y.y*y.y,R=A.x*A.x+A.z*A.z-B*B-q*q;A.y=(B*y.y+Math.sqrt(Math.max(0,(B*y.y)**2-s*R)))/s}return{observer:g,sunDirection:z,limbAngle:d,sensorToWorld:P,planet:F,light:y,sunNdc:M,bodyAttitude:T,gate:A,gateDepth:U,gateRadius:K,planetaryRadius:J,lens:x}}function ot(e,o){const f=e.clone().normalize().negate(),n=new S(1,0,0).addScaledVector(f,-f.x).normalize(),t=f.clone().cross(n),c=n.multiplyScalar(Math.cos(o.ringRoll)).addScaledVector(t,Math.sin(o.ringRoll)),v=o.angle===0?1:-1,m=f.clone().cross(c).multiplyScalar(v*Math.sqrt(1-o.ringOpening**2)).addScaledVector(f,o.ringOpening);return new I().setFromUnitVectors(te,m).multiply(new I().setFromAxisAngle(te,o.rotationPhase))}function nt(e,o,f,n,t,c,v){const m=ae.degToRad(f),l=Math.cos(m),r=Math.sin(m),i=n*e,p=.64,a=(-e-p-i)/l,g=(e+p-i)/l,d=(-1-p-t)/r,u=(1+p-t)/r,z=Math.max(Math.min(a,g),Math.min(d,u)),w=Math.min(Math.max(a,g),Math.max(d,u)),x=(F,y)=>new S((i+l*F)*y*o,(t+r*F)*y*o,-y),b=x(v>0?z:w,c+14),V=x(v>0?w:z,c),C=V.clone().sub(b).normalize(),P=new S().crossVectors(me,C).normalize(),h=new I().setFromRotationMatrix(new le().makeBasis(C,P,new S().crossVectors(C,P)));return{start:b,end:V,attitude:h}}function st(e,o){const f=We("title-"+o.seed,{systemCount:4,planetsMin:5,planetsMax:7}),n=["gas","rocky","ice","gas"][o.angle],t=f.systems.flatMap(M=>M.planets.map((T,U)=>({system:M,data:T,index:U}))),c=t.filter(M=>!!M.data.appearance.rings===o.preferRings),v=c.filter(M=>M.data.kind===n),m=v.length?v:c.length?c:t,{system:l,data:r,index:i}=m[o.seed%m.length],p=new Oe(new Ge(l)),a=Ee(),g=new Ne(a),d=new Qe(a);g.bake(e,{kind:r.kind,seed:r.appearance.seed});const u=new ee(2,2),z=new oe(1,48,32),w={value:0},x=new Xe(l.star,z,u,a,p.light.uStarlight.value,d.medium,void 0,w),b=et(z,a,x.color,o.seed);x.group.add(b),d.setStars([{data:l,frame:p,position:p.origin,star:{color:p.light.uStarlight.value,luminosity:x.luminosity}}]);const V=new N,C=new oe(1,160,96),P={value:0};V.add(x.group);const h=He(r,p,V,i,{sphere:C,moonSphere:C,medium:d.medium,surfaces:g,noise:a,clouds:P,activity:w,detailSwitches:{value:new de(1,1,1,1)},fineSurfaceLight:{value:!0}});h.orbit.visible=!1;for(const M of h.moons)M.mesh.visible=!1;h.surface.material.uniforms.uSurfaceDetail.value=1,h.surface.material.transparent=!1,h.surface.material.uniforms.uSkyFill.value.setRGB(.088,.114,.15),h.clouds&&(h.clouds.visible=!0,h.clouds.material.uniforms.uOpacity.value=1);const F=h.atmosphere&&tt(C,h.atmosphere.scale.x,r.appearance.atmosphere);F&&h.atmosphere.add(F);const y=new S(0,1,0);return{group:V,starlight:p.light.uStarlight.value,layout(M,T,U,A,q){p.origin.copy(T),x.group.position.copy(T);const B=T.length()*Math.tan(o.solarRadius);x.photograph(B,10),p.light.uStarRadius.value=B,p.light.uShadowCount.value=l.planets.length,p.light.uPlanets.value[i].set(M.planet.x,M.planet.y,M.planet.z,M.planetaryRadius);const s=h.rings?ot(M.planet,o):M.bodyAttitude;return h.rings&&(h.rings.material.uniforms.uCasterMask.value=1<<i),h.surface.material.uniforms.uRingNormal.value.copy(y).applyQuaternion(s),h.root.position.copy(M.planet),h.root.scale.setScalar(M.planetaryRadius),h.tilt.quaternion.copy(s),U.updateMatrixWorld(),d.background(e,U,!0,!0,!0,!1,{width:A,height:q})},dispose(){Ze(h),F?.material.dispose(),b.material.dispose(),x.dispose(),u.dispose(),z.dispose(),C.dispose(),d.dispose(),g.dispose(),a.dispose()}}}function it(e,o,f,n){return new Q({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new ce},solarDisk:{value:new de},solarFront:{value:0},nearClip:{value:o},farClip:{value:f},focus:{value:n}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  float coc=clamp(abs(1.-focus/z)-.18,0.,1.)*.00076;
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
}`})}function lt(e,o,f){const n=new N,t=new Q({uniforms:{sun:{value:o},starlight:{value:f},planet:{value:new S}},vertexShader:`
      ${$e}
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
    }`}),c=new xe,v=Ye.map((m,l)=>{const r=new Me;r.setAttribute("position",new ne(m.positions,3)),r.setIndex(m.indices),r.setAttribute("normal",new ne(m.normals,3));const i=12,p=new ue(r,t,i);p.frustumCulled=!1;const a=Array.from({length:i},(g,d)=>{const u=e.random()*2.34-1.17,z=37+e.random()*60,w=d===0?.043+e.random()*.031:d<4?.012+.018*e.random():.004+.01*e.random()**2;return p.setColorAt(d,new pe().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:u,y:.04-u*e.side*.24+(e.random()-.5)*(.4+.15*l),depth:z,size:w,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return n.add(p),{mesh:p,pieces:a}});return{group:n,layout(m,l,r,i,p,a){t.uniforms.planet.value.copy(a);for(const{mesh:g,pieces:d}of v)d.forEach((u,z)=>{const w=Math.hypot((u.x-i)*r,u.y-p)<.07+u.size;m(u.x,w?u.y-.16-u.size:u.y,u.depth,c.position),c.scale.setScalar(u.size*u.depth*l),c.rotation.set(u.rx,u.ry,u.rz),c.updateMatrix(),g.setMatrixAt(z,c.matrix)}),g.instanceMatrix.needsUpdate=!0}}}function ct(e,o){const f=new N,n=new be().setFromObject(o),t=n.getSize(new S),c=n.getCenter(new S),v=Array.from({length:4},(m,l)=>{const r=new N,i=o.clone(!0),p=new N;i.position.sub(c),p.add(i),p.scale.setScalar(.72/Math.max(t.x,t.y,t.z)),p.rotation.y=Math.PI/2,p.position.x=.32;const a=Je(new pe(6606847));return a.visible=!0,a.scale.setScalar(1.5+.35*e.random()),a.rotation.y=Math.PI/2,a.material.uniforms.power.value=1,a.material.uniforms.phase.value=l*1.7,r.add(p,a),f.add(r),{ship:r,plume:a,depth:32+l*5.3,phase:[.53,.6,.82,.28][l]+.06*e.random(),y:[.5,.6,.37,.19][l]+.08*e.random(),speed:(l<2?.047:.032)+.004*e.random(),angle:l<2?e.convoyAngle:l===2?e.convoyAngle+5*e.side:e.crossingAngle,anchorX:[0,.06,-.35,.3][l]*e.side,start:new S,end:new S,direction:l===3?e.side:-e.side}});return{group:f,ships:v,layout(m,l){for(const r of v){const i=nt(m,l,r.angle,r.anchorX,r.y,r.depth,r.direction);r.start.copy(i.start),r.end.copy(i.end),r.ship.quaternion.copy(i.attitude),r.plume.material.uniforms.wakeDirection.value.set(-1,0,0).applyQuaternion(i.attitude),r.ship.scale.setScalar(Math.min(1,m*.95))}}}}async function dt(e,o){const f=await fetch(e,{signal:o});if(!f.ok)throw Error("Cinematic asset unavailable: "+e);return f}function ut(e){const n=new Float32Array(32768);for(let c=0;c<64;c++)for(let v=0;v<128;v++){const m=(v/128-.5)*Math.PI*2,l=(c/64-.5)*Math.PI,r=Math.cos(l)*Math.cos(m),i=Math.sin(l),p=Math.cos(l)*Math.sin(m),a=Math.max(0,r*-e*.72+i*.48-p*.5)**18,g=Math.max(0,r*e*.33-i*.41+p*.85)**4;n.set([.052+a*3.4+g*.23,.073+a*2.6+g*.34,.1+a*1.7+g*.53,1],4*(c*128+v))}const t=new Ue(n,128,64,_e,Be);return t.mapping=Le,t.needsUpdate=!0,t}function Z(e){const o=new Set,f=new Set,n=new Set;e.traverse(t=>{if(t instanceof ue&&t.dispose(),t instanceof G||t instanceof Ve){o.add(t.geometry);for(const c of Array.isArray(t.material)?t.material:[t.material])f.add(c)}});for(const t of f){for(const c of Object.values(t))c instanceof Te&&n.add(c);t.dispose()}for(const t of o)t.dispose();for(const t of n)t.dispose(),t.source.data instanceof ImageBitmap&&t.source.data.close()}async function yt(e,o,f,n,t){const c=[],v=()=>{for(;c.length;)c.pop()()};t.addEventListener("abort",v,{once:!0});function m(l,r){return t.aborted&&(r(l),t.throwIfAborted()),c.push(()=>r(l)),l}try{const l=new Ie().setMeshoptDecoder(je);async function r(s){const R=await dt(s,t),L=await l.parseAsync(await R.arrayBuffer(),new URL(".",s).href);return m(L.scene,Z)}const[i,p]=await Promise.all([r(o),r(f)]);t.throwIfAborted();const a=m(new Se({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),s=>{s.dispose(),s.forceContextLoss()});if(!a.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");a.shadowMap.enabled=!0,a.shadowMap.type=Ce,a.toneMapping=Ae,a.toneMappingExposure=1.03;const g=m(new Y,s=>{s.remove(i),Z(s)}),d=new ze(40,1,1,550);let u=1;const z=(s,R,L,D)=>D.set(s*L*u*d.aspect,R*L*u,-L),w=new S,x=new S,b=new se(16765850,5.1),V=new se(12311807,.94);g.add(b,V,new De(13229288,5455937,.52)),g.environment=m(ut(n.side),s=>s.dispose()),g.environmentIntensity=.74,b.castShadow=!0,b.shadow.autoUpdate=!1,b.target=i,Object.assign(b.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),b.shadow.camera.updateProjectionMatrix(),b.shadow.mapSize.set(1024,1024),b.shadow.normalBias=.007,c.push(()=>b.shadow.dispose()),i.traverse(s=>{s instanceof G&&(s.castShadow=!0,s.receiveShadow=!0)});for(const s of i.children)s.visible=[n.frame,n.emitter,n.service].includes(s.userData.choice);i.rotation.set(n.pitch,n.yaw,n.roll,"ZXY"),g.add(i);const C=m(new Y,Z),P=m(st(a,n),s=>{C.remove(s.group),s.dispose()});C.add(P.group),b.color.copy(P.starlight);const h=m(new Ke,s=>{C.remove(s.group,s.dust),s.dispose()});h.group.rotation.y=n.orbit.node,C.add(h.group,h.dust);const F=lt(n,x,P.starlight),y=ct(n,p);g.add(F.group,y.group);const M=m(new Fe(1,1,{type:ke,samples:Math.min(2,a.capabilities.maxSamples),depthTexture:new Re(1,1)}),s=>s.dispose()),T=m(new Y,Z),U=new Pe,A=it(M,d.near,d.far,13);T.add(new G(new ee(2,2),A));const q=new G(new ee(2,2),new Q({uniforms:{depthMap:{value:M.depthTexture}},colorWrite:!1,depthFunc:qe,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));q.frustumCulled=!1,q.renderOrder=-1e3,g.add(q);async function B({width:s,height:R,density:L}){d.aspect=s/R;const D=rt(n,d.aspect);u=D.lens,d.fov=ae.radToDeg(2*Math.atan(u)),d.updateProjectionMatrix(),i.position.copy(D.gate),i.scale.setScalar(D.gateRadius),A.uniforms.focus.value=D.gateDepth,x.copy(D.light),w.copy(x).multiplyScalar(320),b.position.copy(x).multiplyScalar(22).add(i.position),V.position.set(-n.side*.86,.6,1),b.shadow.needsUpdate=!0,C.background=P.layout(D,w,d,s,R),C.backgroundIntensity=2.15,F.layout(z,u,d.aspect,D.sunNdc.x,D.sunNdc.y,D.planet),y.layout(d.aspect,u);const $=Math.min(L,1.5,Math.sqrt(37e5/(s*R))),j=Math.max(1,Math.round(s*$)),W=Math.max(1,Math.round(R*$));a.setSize(j,W,!1),h.update(d,-D.planet.z,$,R/(2*u),!0),M.setSize(j,W),A.uniforms.pixel.value.set(1/j,1/W),a.setClearColor(0,0);const E=[];async function X(O,_){const H=_?await createImageBitmap(e,Math.floor((j-_)/2),Math.floor((W-_)/2),_,_):await createImageBitmap(e);E.push({bitmap:H,depth:O}),t.throwIfAborted()}try{a.setRenderTarget(M),a.render(C,d);const O=w.clone().project(d),_=w.length()*Math.tan(n.solarRadius),H=_/(-2*w.z*u);A.uniforms.solarDisk.value.set(.5*O.x+.5,.5*O.y+.5,H/d.aspect,H);const fe=w.clone().setLength(w.length()-_*1.15).project(d);A.uniforms.solarFront.value=fe.z*.5+.5,a.setRenderTarget(null),a.render(T,U),await X(-D.planet.z),i.visible=!1,y.group.visible=!1,F.group.visible=!0,q.visible=!0,a.render(g,d),await X(69),F.group.visible=!1,q.visible=!1,y.group.visible=!0;for(const k of y.ships)k.ship.visible=!1;for(const k of y.ships){k.ship.visible=!0,k.ship.position.set(0,0,-k.depth),a.render(g,d);const he=Math.min(j,W,Math.ceil(2*(W/(2*u))*5.7*k.ship.scale.x/k.depth)+8);await X(k.depth,he),E[E.length-1].lane={from:k.start.toArray(),to:k.end.toArray(),phase:k.phase,speed:k.speed},k.ship.visible=!1}return y.group.visible=!1,i.visible=!0,b.shadow.needsUpdate=!0,a.render(g,d),await X(D.gateDepth),{width:s,height:R,density:j/s,focal:R/(2*u),layers:E}}catch(O){for(const _ of E)_.bitmap.close();throw O}}return B}catch(l){throw v(),l}}export{yt as showShot};
