import{S as oe,A as Te,a8 as ze,c as H,a9 as Pe,aa as we,ab as qe,ac as Ue,V as k,Q as J,b as Ve,k as re,M as K,a6 as ue,s as xe,G as ge,a as ye,a2 as he,ad as be,W as ce,ae as Ce,q as _e,O as je,i as Be,F as Me,o as Fe,C as Le,Z as Ee,af as We,ag as Ie,U as Ge,$ as Se,H as Ne,ah as De,ai as Oe,aj as Qe,P as He,a3 as Xe,l as Ye,ak as $e,al as Ze,am as Je}from"./three-CHDsjhdT.js";import{aH as Ke,aI as et}from"./orbitalAssembly-CZV0lhrS.js";import{ap as tt,a9 as at,bq as rt,ba as ot,bb as nt,bc as st,bd as it,be as lt,al as ct,Q as ut,ag as dt,j as pt,X as ft,ai as mt,ad as ht,ae as vt,ab as gt,af as yt,b8 as wt,b9 as xt,b5 as bt}from"./asteroidSurface-D1UXGv17.js";import{c as ie,b as Mt,t as St}from"./game-BJj0gGBh.js";import{r as Ae}from"./modelUrl-CcpKboxD.js";import"./rules-B2Fy2iM2.js";import"./productionCosts-c5sHjHkr.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function Dt(e,l,d,r){const o=new oe({uniforms:{radius:{value:6},field:{value:l},light:{value:d},phase:{value:r%4093/71}},vertexShader:`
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
      }`,side:ze,transparent:!0,depthTest:!0,depthWrite:!1,blending:Te}),h=new H(e,o);return h.frustumCulled=!1,h.renderOrder=-2,h}function zt(e,l,d){const r=new oe({uniforms:{surface:{value:1/l},density:{value:d}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:ze,blending:Ue,blendSrc:we,blendDst:qe,blendSrcAlpha:we,blendDstAlpha:Pe}),t=new H(e,r);return t.renderOrder=0,t}const fe=40,me=2.73,Ct=new k(0,0,-1),ve=new k(0,1,0),Ft=new k(0,0,1);function At(e,l){const{semilatus:d,eccentricity:r,node:t,inclination:o,anomaly:h}=e.orbit,M=new k(Math.cos(t),0,-Math.sin(t)),p=new k(-Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)),v=new k().crossVectors(M,p),x=M.clone().multiplyScalar(Math.cos(h)).addScaledVector(p,Math.sin(h)),f=new k().crossVectors(v,x),c=fe*d/(1+r*Math.cos(h)),D=x.clone().multiplyScalar(c),s=Math.asin(fe/c),n=s+e.solarClearance,a=x.clone().multiplyScalar(-Math.cos(n)).addScaledVector(v,Math.sin(n)*Math.cos(e.solarBearing)).addScaledVector(f,Math.sin(n)*Math.sin(e.solarBearing)),w=K.clamp((1.3-l)/.7,0,1),S=Math.tan(s)/(e.radius*(1-.22*w))*Math.max(1,.52/l),R=e.planetX*(1-.63*w),C=e.planetY-.05*w,F=new k(R*l*S,C*S,-1).normalize(),q=new J().setFromRotationMatrix(new Ve().makeBasis(f,v,x)).multiply(new J().setFromAxisAngle(Ft,e.northAngle)).multiply(new J().setFromUnitVectors(F,Ct)),u=q.clone().invert(),T=D.clone().negate().applyQuaternion(u),y=a.clone().applyQuaternion(u),m=new re(-y.x/(y.z*S*l),-y.y/(y.z*S)),P=u.clone().multiply(new J().setFromAxisAngle(ve,e.rotationPhase)),V=me/(e.size*(1-.52*w)*S),U=new k(e.heroX*(1-.26*w)*l*S,(e.heroY+.4*w)*S,-1).multiplyScalar(V),g=1.36*me+V*Math.tan(e.solarRadius)+.36;if(U.clone().cross(y).lengthSq()<g*g){const z=U.x*y.x+U.z*y.z,L=1-y.y*y.y,i=U.x*U.x+U.z*U.z-z*z-g*g;U.y=(z*y.y+Math.sqrt(Math.max(0,(z*y.y)**2-L*i)))/L}return{observer:D,sunDirection:a,limbAngle:s,sensorToWorld:q,planet:T,light:y,sunNdc:m,bodyAttitude:P,gate:U,gateDepth:V,gateRadius:me,planetaryRadius:fe,lens:S}}function kt(e,l){const d=e.clone().normalize().negate(),r=new k(1,0,0).addScaledVector(d,-d.x).normalize(),t=d.clone().cross(r),o=r.multiplyScalar(Math.cos(l.ringRoll)).addScaledVector(t,Math.sin(l.ringRoll)),h=l.angle===0?1:-1,M=d.clone().cross(o).multiplyScalar(h*Math.sqrt(1-l.ringOpening**2)).addScaledVector(d,l.ringOpening);return new J().setFromUnitVectors(ve,M).multiply(new J().setFromAxisAngle(ve,l.rotationPhase))}function Rt(e,l){const d=tt("title-"+l.seed,{systemCount:4,planetsMin:5,planetsMax:7}),r=["gas","rocky","ice","gas"][l.angle],t=d.systems.flatMap(m=>m.planets.map((P,V)=>({system:m,data:P,index:V}))),o=t.filter(m=>!!m.data.appearance.rings===l.preferRings),h=o.filter(m=>m.data.kind===r),M=h.length?h:o.length?o:t,{system:p,data:v,index:x}=M[l.seed%M.length],f=new at(new rt(p)),c=ot(),D=new nt(c),s=new st(c);D.bake(e,{kind:v.kind,seed:v.appearance.seed});const n=new ue(2,2),a=new xe(1,48,32),w={value:0},S=new it(p.star,a,n,c,f.light.uStarlight.value,s.medium,void 0,w),R=Dt(a,c,S.color,l.seed);S.group.add(R),s.setStars([{data:p,frame:f,position:f.origin,star:{color:f.light.uStarlight.value,luminosity:S.luminosity}}]);const C=new ge,F=new xe(1,160,96),q={value:0};C.add(S.group);const u=lt(v,f,C,x,{sphere:F,moonSphere:F,medium:s.medium,surfaces:D,noise:c,clouds:q,activity:w,detailSwitches:{value:new ye(1,1,1,1)},fineSurfaceLight:{value:!0}});u.orbit.visible=!1;for(const m of u.moons)m.mesh.visible=!1;u.surface.material.uniforms.uSurfaceDetail.value=1,u.surface.material.transparent=!1,u.surface.material.uniforms.uSkyFill.value.setRGB(.088,.114,.15),u.clouds&&(u.clouds.visible=!0,u.clouds.material.uniforms.uOpacity.value=1);const T=u.atmosphere&&zt(F,u.atmosphere.scale.x,v.appearance.atmosphere);T&&u.atmosphere.add(T);const y=new k(0,1,0);return{group:C,world:d,home:p,planet:u,starlight:f.light.uStarlight.value,layout(m,P,V,U,g){f.origin.copy(P),S.group.position.copy(P);const z=P.length()*Math.tan(l.solarRadius);S.photograph(z,10),f.light.uStarRadius.value=z,f.light.uShadowCount.value=p.planets.length,f.light.uPlanets.value[x].set(m.planet.x,m.planet.y,m.planet.z,m.planetaryRadius);const L=u.rings?kt(m.planet,l):m.bodyAttitude;return u.rings&&(u.rings.material.uniforms.uCasterMask.value=1<<x),u.surface.material.uniforms.uRingNormal.value.copy(y).applyQuaternion(L),u.root.position.copy(m.planet),u.root.scale.setScalar(m.planetaryRadius),u.tilt.quaternion.copy(L),V.updateMatrixWorld(),s.background(e,V,!0,!0,!0,!1,{width:U,height:g})},dispose(){ct(u),T?.material.dispose(),R.material.dispose(),S.dispose(),n.dispose(),a.dispose(),F.dispose(),s.dispose(),D.dispose(),c.dispose()}}}function Tt(e,l,d,r){return new oe({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new re},solarDisk:{value:new ye},solarFront:{value:0},nearClip:{value:l},farClip:{value:d},focus:{value:r}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`})}const Pt=["Metals","Volatiles","Fissiles","Crystals"];function qt(e,l,d,r,t,o,h,M){const p=Ae(d),v=e.world.systems.filter(B=>B.id!==l.id),x=v[Math.floor(p()*v.length)],[f,c]=p()<.5?[l,x]:[x,l],D=f.planets[Math.floor(p()*f.planets.length)],s=c.planets[Math.floor(p()*c.planets.length)],n=ut(e,f.id,c.id,e.local(f.id).berth(D.id),e.local(c.id).berth(s.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),a=Pt.filter(B=>(D.resources[B]??0)>0),w=h?"kit":a.length&&p()>.14?a[Math.floor(p()*a.length)]:"empty",S=B=>new k().fromArray(pt(e,n,B)),R=n.ftlEnd-n.ftlStart,C=n.ftlStart+R*(.35+.28*p()),F=S(C),q=Math.min(R*.43,6+p()*12),u=S(C-q*.5),y=S(C+q*.5).sub(u),m=Math.max(o.gateDepth+8,23),P=[[m,m+7],[55,82],[155,249],[m+9,53],[94,141]],[V,U]=P[r],g=K.lerp(V,U,p()),z=p()<.5?-1:1,L=K.degToRad((p()<.55?M.convoyAngle:M.crossingAngle)+(p()-.5)*28),i=(.13+.62*p())*(p()<.5?-1:1),b=new k(z*Math.cos(L),z*Math.sin(L),i).normalize(),_=Math.sqrt(48*g)*o.lens*(1.25+.7*p())/Math.max(.001,y.length()),A=new J().setFromUnitVectors(y.normalize(),b),X=(p()-.5)*1.55,N=r===0?.13+.62*p():-.22+1.04*p(),E=new k(X*g*o.lens*t,N*g*o.lens,-g),O=E.clone().addScaledVector(b,o.planet.clone().sub(E).dot(b)).sub(o.planet),j=o.planetaryRadius*1.1;O.length()<j&&E.addScaledVector(O.clone().normalize(),j-O.length());const W=B=>S(B).sub(F).multiplyScalar(_).applyQuaternion(A).add(E),I=R/64;let Y=C,ne=C;for(let B=0;B<=64;B++){const $=n.ftlStart+B*I,Z=W($),te=-Z.z*o.lens;-Z.z>1&&Math.abs(Z.x)<1.35*t*te&&Math.abs(Z.y)<1.35*te&&(Y=Math.min(Y,$),ne=Math.max(ne,$))}const le=Math.max(n.start,Y-I-2),se=Math.min(n.end,ne+I+dt.trailSeconds*2);return{journey:n,position:W,centerTime:C,load:w,depth:g,entry:le,exit:se,wait:1+p()*5}}function Ut(e){let l=0,d=e(0),r=-d.centerTime,t=0;return o=>{for(o<t&&(l=0,d=e(0),r=-d.centerTime),t=o;o>=r+d.exit+d.wait;){const h=r+d.exit+d.wait;d=e(++l),r=h-d.entry}return{mission:d,at:o-r}}}const Vt=new k(0,0,1);function _t(e,l,d,r,t,o){const h=new ft(e),M=new ge,p=Ae(d.seed^118860577),v=3+Math.floor(p()*3),x=Array.from({length:v},(f,c)=>{const D=c===1&&p()<.72||c>2&&p()<.3,s=D?"builder":"freighter",n=r.children.filter(g=>g.userData.role===s);if(!n.length)throw Error("No flight model for "+s);const a=n[Math.floor(p()*n.length)].clone(!0),w=new Map;function S(g){let z=w.get(g);return z||(z=g.clone(),w.set(g,z)),z}a.traverse(g=>{g instanceof H&&(g.material=Array.isArray(g.material)?g.material.map(S):S(g.material))});let R=-1;const C=D?.91:1.1;a.scale.setScalar(C);const F=new k().fromArray(a.userData.stern),q=a.children.filter(g=>g.userData.manifest),u=new mt(16777215);M.add(a,u.root);const T=(d.seed^Math.imul(c+1,73244475))>>>0,y=Ut(g=>qt(h,l,T+Math.imul(g,2654435769)>>>0,c,o,t,D,d)),m=new k,P=new k;function V(g,z,L){const{mission:i,at:b}=y(g),{journey:_,position:A}=i;if(a.visible=u.root.visible=b>=i.entry&&b<i.exit,!a.visible)return;for(const I of q)I.visible=I.userData.manifest===i.load;a.position.copy(A(b)),P.copy(A(b+.07)).sub(A(b-.07)).normalize(),P.lengthSq()>0&&a.quaternion.setFromUnitVectors(Vt,P),m.copy(F).multiplyScalar(C).applyQuaternion(a.quaternion).add(a.position);const X=ht(_),N=b>=_.ftlStart&&b<X,E=vt(_,b,A,X),ee=-a.position.z,O=L*z.projectionMatrix.elements[5]*C/(2*Math.max(z.near,ee)),j=K.smoothstep(b,i.entry,i.entry+1.2)*(1-K.smoothstep(b,i.exit-2,i.exit));if(j!==R){for(const[I,Y]of w)Y.opacity=I.opacity*j;R=j}const W=K.clamp(.3+O*.085,.35,1)*j;u.setColor(gt[i.load]),u.update(m,E,z,L,N?yt(_,b):0,1,O,a.quaternion,b,N,a.position,W)}function U(){u.dispose();for(const g of w.values())g.dispose()}return{draw:V,dispose:U}});return{group:M,draw(f,c,D){for(const s of x)s.draw(f,c,D)},dispose(){for(const f of x)f.dispose();M.clear()}}}function jt(e,l,d,r,t,o,h,M,p,v,x){const f=new he(Math.ceil(l.width/2),Math.ceil(l.height/2),{depthBuffer:!1,minFilter:be,magFilter:be,generateMipmaps:!1}),c=new ue(2,2),D=new oe({uniforms:{body:{value:l.depthTexture},rocks:{value:d.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),s=new ce;s.add(new H(c,D));try{e.setRenderTarget(f),e.render(s,new Ce)}finally{e.setRenderTarget(null),c.dispose(),D.dispose()}const n=r.rings,a=r.data.appearance.rings,w=n?.material.uniforms.uRingMap.value.clone();w&&(w.needsUpdate=!0);const S=r.root.scale.x,R=new ye,C={filmedDepth:{value:f.texture},gateDepth:{value:v.depthTexture},gateShift:{value:new re},plateShift:{value:R},bufferSize:{value:new re},shotLens:{value:new re(M*o/h,M)},ringPos:{value:r.root.position},ringNormal:{value:new k(0,1,0).applyQuaternion(r.tilt.quaternion)},bandMap:{value:w??f.texture},band:{value:new k((a?.innerRadius??0)*S,(a?.outerRadius??0)*S,a?.opacity??0)},clipDistance:{value:new re}},F=`
    uniform sampler2D filmedDepth,bandMap,gateDepth;uniform vec2 gateShift;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${Mt};
      float z=min(unpackDepth(texture2D(filmedDepth,bodyUV).rg),unpackDepth(texture2D(filmedDepth,uv-plateShift.zw).ba));
      z=min(z,texture2D(gateDepth,uv-gateShift).r);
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
    }`;return{bind(q,u){C.clipDistance.value.set(u.near,u.far);const T=new Set;q.traverse(y=>{if(y instanceof H||y instanceof _e)for(const m of Array.isArray(y.material)?y.material:[y.material])T.add(m)});for(const y of T)y.transparent=!0,y.onBeforeCompile=m=>{Object.assign(m.uniforms,C),m.fragmentShader=F+`
`+m.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},y.needsUpdate=!0;e.getDrawingBufferSize(C.bufferSize.value)},move(q,u){const T=t*(1/ie-1/p),y=t*(1/ie-1/69),m=t*(1/ie-1/x);C.gateShift.value.set(q*m/o,u*m/h),R.set(q*T/o,u*T/h,q*y/o,u*y/h)},dispose(){w?.dispose(),f.dispose()}}}function Bt(e,l,d){const r=new ge,t=new oe({uniforms:{sun:{value:l},starlight:{value:d},planet:{value:new k}},vertexShader:`
      ${wt}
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
    }`}),o=new je,h=xt.map((M,p)=>{const v=new Be;v.setAttribute("position",new Me(M.positions,3)),v.setIndex(M.indices),v.setAttribute("normal",new Me(M.normals,3));const x=12,f=new Fe(v,t,x);f.frustumCulled=!1;const c=Array.from({length:x},(D,s)=>{const n=e.random()*2.34-1.17,a=37+e.random()*60,w=s===0?.043+e.random()*.031:s<4?.012+.018*e.random():.004+.01*e.random()**2;return f.setColorAt(s,new Le().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:n,y:.04-n*e.side*.24+(e.random()-.5)*(.4+.15*p),depth:a,size:w,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return r.add(f),{mesh:f,pieces:c}});return{group:r,layout(M,p,v,x,f,c){t.uniforms.planet.value.copy(c);for(const{mesh:D,pieces:s}of h)s.forEach((n,a)=>{const w=Math.hypot((n.x-x)*v,n.y-f)<.07+n.size;M(n.x,w?n.y-.16-n.size:n.y,n.depth,o.position),o.scale.setScalar(n.size*n.depth*p),o.rotation.set(n.rx,n.ry,n.rz),o.updateMatrix(),D.setMatrixAt(a,o.matrix)}),D.instanceMatrix.needsUpdate=!0}}}async function Lt(e,l){const d=await fetch(e,{signal:l});if(!d.ok)throw Error("Cinematic asset unavailable: "+e);return d}function Et(e){const r=new Float32Array(32768);for(let o=0;o<64;o++)for(let h=0;h<128;h++){const M=(h/128-.5)*Math.PI*2,p=(o/64-.5)*Math.PI,v=Math.cos(p)*Math.cos(M),x=Math.sin(p),f=Math.cos(p)*Math.sin(M),c=Math.max(0,v*-e*.72+x*.48-f*.5)**18,D=Math.max(0,v*e*.33-x*.41+f*.85)**4;r.set([.052+c*3.4+D*.23,.073+c*2.6+D*.34,.1+c*1.7+D*.53,1],4*(o*128+h))}const t=new Ye(r,128,64,$e,Ze);return t.mapping=Je,t.needsUpdate=!0,t}function ae(e){const l=new Set,d=new Set,r=new Set;e.traverse(t=>{if(t instanceof Fe&&t.dispose(),t instanceof H||t instanceof He){l.add(t.geometry);for(const o of Array.isArray(t.material)?t.material:[t.material])d.add(o)}});for(const t of d){for(const o of Object.values(t))o instanceof Xe&&r.add(o);t.dispose()}for(const t of l)t.dispose();for(const t of r)t.dispose(),t.source.data instanceof ImageBitmap&&t.source.data.close()}async function $t(e,l,d,r,t){const o=[],h=[],M=()=>{for(;h.length;)h.pop()()},p=()=>{for(M();o.length;)o.pop()()};t.addEventListener("abort",p,{once:!0});function v(x,f,c=o){return t.aborted&&(f(x),t.throwIfAborted()),c.push(()=>f(x)),x}try{const x=new Ke().setMeshoptDecoder(et);async function f(i,b){const _=await Lt(i,t),A=await x.parseAsync(await _.arrayBuffer(),new URL(".",i).href);return v(A.scene,ae,b)}const[c,D]=await Promise.all([f(l,h),f(d,o)]);t.throwIfAborted();const s=v(new Ee({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=>{i.dispose(),i.forceContextLoss()});if(!s.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");s.shadowMap.enabled=!0,s.shadowMap.type=We,s.toneMapping=Ie,s.toneMappingExposure=1.03;const n=v(new ce,i=>{i.remove(c),ae(i)}),a=new Ge(40,1,1,550);let w=1;const S=(i,b,_,A)=>A.set(i*_*w*a.aspect,b*_*w,-_),R=new k,C=new k,F=new Se(16765850,5.1),q=new Se(12311807,.94);n.add(F,q,new Ne(13229288,5455937,.52)),n.environment=v(Et(r.side),i=>i.dispose()),n.environmentIntensity=.74,F.castShadow=!0,F.shadow.autoUpdate=!1,F.target=c,Object.assign(F.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),F.shadow.camera.updateProjectionMatrix(),F.shadow.mapSize.set(1024,1024),F.shadow.normalBias=.007,h.push(()=>F.shadow.dispose()),c.traverse(i=>{i instanceof H&&(i.castShadow=!0,i.receiveShadow=!0)});for(const i of c.children)i.visible=[r.frame,r.emitter,r.service].includes(i.userData.choice);c.rotation.set(r.pitch,r.yaw,r.roll,"ZXY"),n.add(c);const u=v(new ce,ae,h),T=v(Rt(s,r),i=>{u.remove(i.group),i.dispose()},h);u.add(T.group),F.color.copy(T.starlight);const y=v(new bt,i=>{u.remove(i.group,i.dust),i.dispose()},h);y.group.rotation.y=r.orbit.node,u.add(y.group,y.dust);const m=Bt(r,C,T.starlight);n.add(m.group);const P=v(new he(1,1,{type:Oe,samples:Math.min(2,s.capabilities.maxSamples),depthTexture:new De(1,1)}),i=>i.dispose(),h),V=v(new ce,ae,h),U=new Ce,g=Tt(P,a.near,a.far,13);V.add(new H(new ue(2,2),g));const z=new H(new ue(2,2),new oe({uniforms:{depthMap:{value:P.depthTexture}},colorWrite:!1,depthFunc:Qe,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));z.frustumCulled=!1,z.renderOrder=-1e3,n.add(z),h.push(()=>{n.remove(c,m.group,z),ae(m.group),ae(z)});async function L({width:i,height:b,density:_}){a.aspect=i/b;const A=At(r,a.aspect);w=A.lens,a.fov=K.radToDeg(2*Math.atan(w)),a.updateProjectionMatrix(),c.position.copy(A.gate),c.scale.setScalar(A.gateRadius),g.uniforms.focus.value=A.gateDepth,C.copy(A.light),R.copy(C).multiplyScalar(320),F.position.copy(C).multiplyScalar(22).add(c.position),q.position.set(-r.side*.86,.6,1),F.shadow.needsUpdate=!0,u.background=T.layout(A,R,a,i,b),u.backgroundIntensity=2.15,m.layout(S,w,a.aspect,A.sunNdc.x,A.sunNdc.y,A.planet);const X=Math.min(_,1.5,Math.sqrt(37e5/(i*b))),N=Math.max(1,Math.round(i*X)),E=Math.max(1,Math.round(b*X));s.setSize(N,E,!1),y.update(a,-A.planet.z,X,b/(2*w),!0),P.setSize(N,E),g.uniforms.pixel.value.set(1/N,1/E),s.setClearColor(0,0);const ee=[];async function O(j){const W=await createImageBitmap(e);ee.push({bitmap:W,depth:j}),t.throwIfAborted()}try{let j=function(Q){const{x:de,y:pe}=St(Q*1e3);G.position.set(de,pe,0),G.updateMatrixWorld(),G.projectionMatrix.copy(ke),G.projectionMatrix.elements[8]-=2*de*$/(ie*i),G.projectionMatrix.elements[9]-=2*pe*$/(ie*b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),Z.move(de,pe),te.draw(Q,G,b),s.render(n,G)};s.setRenderTarget(P),s.render(u,a);const W=R.clone().project(a),I=R.length()*Math.tan(r.solarRadius),Y=I/(-2*R.z*w);g.uniforms.solarDisk.value.set(.5*W.x+.5,.5*W.y+.5,Y/a.aspect,Y);const ne=R.clone().setLength(R.length()-I*1.15).project(a);g.uniforms.solarFront.value=ne.z*.5+.5,s.setRenderTarget(null),s.render(V,U),await O(-A.planet.z),c.visible=!1,m.group.visible=!0,z.visible=!0,s.render(n,a),await O(69),z.visible=!1;const le=()=>new he(Math.ceil(N/2),Math.ceil(E/2),{depthTexture:new De(Math.ceil(N/2),Math.ceil(E/2))}),se=le(),B=v(le(),Q=>Q.dispose()),$=b/(2*w),Z=(()=>{try{return s.setRenderTarget(se),s.render(n,a),v(jt(s,P,se,T.planet,$,i,b,w,-A.planet.z,B,A.gateDepth),Q=>Q.dispose())}finally{s.setRenderTarget(null),se.dispose()}})();m.group.visible=!1,c.visible=!0,F.shadow.needsUpdate=!0,s.render(n,a),await O(A.gateDepth),s.setRenderTarget(B),s.render(n,a),s.setRenderTarget(null),c.visible=!1,M();const te=v(_t(T.world,T.home,r,D,A,a.aspect),Q=>{n.remove(Q.group),Q.dispose()});n.add(te.group);const G=a.clone(),ke=G.projectionMatrix.clone();s.shadowMap.enabled=!1,Z.bind(te.group,G);const Re={width:i,height:b,focal:$,layers:ee};return j(0),{film:Re,draw:j}}catch(j){for(const W of ee)W.bitmap.close();throw j}}return L}catch(x){throw p(),x}}export{$t as showShot};
