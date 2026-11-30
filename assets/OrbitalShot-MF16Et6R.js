import{S as re,A as Pe,a8 as ze,c as Q,a9 as Te,aa as we,ab as qe,ac as Ue,V as A,Q as J,b as Ve,k as ne,M as K,a6 as ce,s as xe,G as ge,a as ye,a2 as he,ad as Me,W as le,ae as Ce,q as _e,O as je,i as Be,F as be,o as Fe,C as Le,Z as Ee,af as We,ag as Ie,U as Ge,$ as Se,H as Ne,ah as De,ai as Oe,aj as Qe,P as He,a3 as Xe,l as Ye,ak as $e,al as Ze,am as Je}from"./three-CHDsjhdT.js";import{aH as Ke,aI as et}from"./orbitalAssembly-CZV0lhrS.js";import{ap as tt,a9 as at,bq as rt,ba as ot,bb as nt,bc as st,bd as it,be as lt,al as ct,Q as dt,ag as ut,j as pt,X as ft,ai as mt,ad as ht,ae as vt,ab as gt,af as yt,b8 as wt,b9 as xt,b5 as Mt}from"./asteroidSurface-D1UXGv17.js";import{c as de,b as bt,t as St}from"./game-DXhOCjZB.js";import{r as Ae}from"./modelUrl-CcpKboxD.js";import"./rules-B2Fy2iM2.js";import"./productionCosts-c5sHjHkr.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";function Dt(e,l,d,r){const n=new re({uniforms:{radius:{value:6},field:{value:l},light:{value:d},phase:{value:r%4093/71}},vertexShader:`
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
      }`,side:ze,transparent:!0,depthTest:!0,depthWrite:!1,blending:Pe}),h=new Q(e,n);return h.frustumCulled=!1,h.renderOrder=-2,h}function zt(e,l,d){const r=new re({uniforms:{surface:{value:1/l},density:{value:d}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:ze,blending:Ue,blendSrc:we,blendDst:qe,blendSrcAlpha:we,blendDstAlpha:Te}),t=new Q(e,r);return t.renderOrder=0,t}const fe=40,me=2.73,Ct=new A(0,0,-1),ve=new A(0,1,0),Ft=new A(0,0,1);function At(e,l){const{semilatus:d,eccentricity:r,node:t,inclination:n,anomaly:h}=e.orbit,b=new A(Math.cos(t),0,-Math.sin(t)),u=new A(-Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)),m=new A().crossVectors(b,u),g=b.clone().multiplyScalar(Math.cos(h)).addScaledVector(u,Math.sin(h)),f=new A().crossVectors(m,g),p=fe*d/(1+r*Math.cos(h)),D=g.clone().multiplyScalar(p),c=Math.asin(fe/p),a=c+e.solarClearance,s=g.clone().multiplyScalar(-Math.cos(a)).addScaledVector(m,Math.sin(a)*Math.cos(e.solarBearing)).addScaledVector(f,Math.sin(a)*Math.sin(e.solarBearing)),y=K.clamp((1.3-l)/.7,0,1),M=Math.tan(c)/(e.radius*(1-.22*y))*Math.max(1,.52/l),P=e.planetX*(1-.63*y),C=e.planetY-.05*y,S=new A(P*l*M,C*M,-1).normalize(),q=new J().setFromRotationMatrix(new Ve().makeBasis(f,m,g)).multiply(new J().setFromAxisAngle(Ft,e.northAngle)).multiply(new J().setFromUnitVectors(S,Ct)),o=q.clone().invert(),k=D.clone().negate().applyQuaternion(o),F=s.clone().applyQuaternion(o),w=new ne(-F.x/(F.z*M*l),-F.y/(F.z*M)),T=o.clone().multiply(new J().setFromAxisAngle(ve,e.rotationPhase)),V=me/(e.size*(1-.52*y)*M),U=new A(e.heroX*(1-.26*y)*l*M,(e.heroY+.4*y)*M,-1).multiplyScalar(V),v=1.36*me+V*Math.tan(e.solarRadius)+.36;if(U.clone().cross(F).lengthSq()<v*v){const z=U.x*F.x+U.z*F.z,L=1-F.y*F.y,i=U.x*U.x+U.z*U.z-z*z-v*v;U.y=(z*F.y+Math.sqrt(Math.max(0,(z*F.y)**2-L*i)))/L}return{observer:D,sunDirection:s,limbAngle:c,sensorToWorld:q,planet:k,light:F,sunNdc:w,bodyAttitude:T,gate:U,gateDepth:V,gateRadius:me,planetaryRadius:fe,lens:M}}function kt(e,l){const d=e.clone().normalize().negate(),r=new A(1,0,0).addScaledVector(d,-d.x).normalize(),t=d.clone().cross(r),n=r.multiplyScalar(Math.cos(l.ringRoll)).addScaledVector(t,Math.sin(l.ringRoll)),h=l.angle===0?1:-1,b=d.clone().cross(n).multiplyScalar(h*Math.sqrt(1-l.ringOpening**2)).addScaledVector(d,l.ringOpening);return new J().setFromUnitVectors(ve,b).multiply(new J().setFromAxisAngle(ve,l.rotationPhase))}function Rt(e,l){const d=tt("title-"+l.seed,{systemCount:4,planetsMin:5,planetsMax:7}),r=["gas","rocky","ice","gas"][l.angle],t=d.systems.flatMap(w=>w.planets.map((T,V)=>({system:w,data:T,index:V}))),n=t.filter(w=>!!w.data.appearance.rings===l.preferRings),h=n.filter(w=>w.data.kind===r),b=h.length?h:n.length?n:t,{system:u,data:m,index:g}=b[l.seed%b.length],f=new at(new rt(u)),p=ot(),D=new nt(p),c=new st(p);D.bake(e,{kind:m.kind,seed:m.appearance.seed});const a=new ce(2,2),s=new xe(1,48,32),y={value:0},M=new it(u.star,s,a,p,f.light.uStarlight.value,c.medium,void 0,y),P=Dt(s,p,M.color,l.seed);M.group.add(P),c.setStars([{data:u,frame:f,position:f.origin,star:{color:f.light.uStarlight.value,luminosity:M.luminosity}}]);const C=new ge,S=new xe(1,160,96),q={value:0};C.add(M.group);const o=lt(m,f,C,g,{sphere:S,moonSphere:S,medium:c.medium,surfaces:D,noise:p,clouds:q,activity:y,detailSwitches:{value:new ye(1,1,1,1)},fineSurfaceLight:{value:!0}});o.orbit.visible=!1;for(const w of o.moons)w.mesh.visible=!1;o.surface.material.uniforms.uSurfaceDetail.value=1,o.surface.material.transparent=!1,o.surface.material.uniforms.uSkyFill.value.setRGB(.088,.114,.15),o.clouds&&(o.clouds.visible=!0,o.clouds.material.uniforms.uOpacity.value=1);const k=o.atmosphere&&zt(S,o.atmosphere.scale.x,m.appearance.atmosphere);k&&o.atmosphere.add(k);const F=new A(0,1,0);return{group:C,world:d,home:u,planet:o,starlight:f.light.uStarlight.value,layout(w,T,V,U,v){f.origin.copy(T),M.group.position.copy(T);const z=T.length()*Math.tan(l.solarRadius);M.photograph(z,10),f.light.uStarRadius.value=z,f.light.uShadowCount.value=u.planets.length,f.light.uPlanets.value[g].set(w.planet.x,w.planet.y,w.planet.z,w.planetaryRadius);const L=o.rings?kt(w.planet,l):w.bodyAttitude;return o.rings&&(o.rings.material.uniforms.uCasterMask.value=1<<g),o.surface.material.uniforms.uRingNormal.value.copy(F).applyQuaternion(L),o.root.position.copy(w.planet),o.root.scale.setScalar(w.planetaryRadius),o.tilt.quaternion.copy(L),V.updateMatrixWorld(),c.background(e,V,!0,!0,!0,!1,{width:U,height:v})},dispose(){ct(o),k?.material.dispose(),P.material.dispose(),M.dispose(),a.dispose(),s.dispose(),S.dispose(),c.dispose(),D.dispose(),p.dispose()}}}function Pt(e,l,d,r){return new re({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new ne},solarDisk:{value:new ye},solarFront:{value:0},nearClip:{value:l},farClip:{value:d},focus:{value:r}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`})}const Tt=["Metals","Volatiles","Fissiles","Crystals"];function qt(e,l,d,r,t,n,h,b){const u=Ae(d),m=e.world.systems.filter(_=>_.id!==l.id),g=m[Math.floor(u()*m.length)],[f,p]=u()<.5?[l,g]:[g,l],D=f.planets[Math.floor(u()*f.planets.length)],c=p.planets[Math.floor(u()*p.planets.length)],a=dt(e,f.id,p.id,e.local(f.id).berth(D.id),e.local(p.id).berth(c.id),0,e.rulebook.economy.ftl,void 0,{directFtl:!0}),s=Tt.filter(_=>(D.resources[_]??0)>0),y=h?"kit":s.length&&u()>.14?s[Math.floor(u()*s.length)]:"empty",M=_=>new A().fromArray(pt(e,a,_)),P=a.ftlEnd-a.ftlStart,C=a.ftlStart+P*(.35+.28*u()),S=M(C),q=Math.min(P*.43,6+u()*12),o=M(C-q*.5),F=M(C+q*.5).sub(o),w=Math.max(n.gateDepth+8,23),T=[[w,w+7],[55,82],[155,249],[w+9,53],[94,141]],[V,U]=T[r],v=K.lerp(V,U,u()),z=u()<.5?-1:1,L=K.degToRad((u()<.55?b.convoyAngle:b.crossingAngle)+(u()-.5)*28),i=(.13+.62*u())*(u()<.5?-1:1),x=new A(z*Math.cos(L),z*Math.sin(L),i).normalize(),j=Math.sqrt(48*v)*n.lens*(1.25+.7*u())/Math.max(.001,F.length()),R=new J().setFromUnitVectors(F.normalize(),x),H=(u()-.5)*1.55,N=r===0?.13+.62*u():-.22+1.04*u(),E=new A(H*v*n.lens*t,N*v*n.lens,-v),O=E.clone().addScaledVector(x,n.planet.clone().sub(E).dot(x)).sub(n.planet),B=n.planetaryRadius*1.1;O.length()<B&&E.addScaledVector(O.clone().normalize(),B-O.length());const W=_=>M(_).sub(S).multiplyScalar(j).applyQuaternion(R).add(E),I=P/64;let X=C,oe=C;for(let _=0;_<=64;_++){const Y=a.ftlStart+_*I,$=W(Y),te=-$.z*n.lens;-$.z>1&&Math.abs($.x)<1.35*t*te&&Math.abs($.y)<1.35*te&&(X=Math.min(X,Y),oe=Math.max(oe,Y))}const se=Math.max(a.start,X-I-2),ie=Math.min(a.end,oe+I+ut.trailSeconds*2);return{journey:a,position:W,centerTime:C,load:y,depth:v,entry:se,exit:ie,wait:1+u()*5}}function Ut(e){let l=0,d=e(0),r=-d.centerTime,t=0;return n=>{for(n<t&&(l=0,d=e(0),r=-d.centerTime),t=n;n>=r+d.exit+d.wait;){const h=r+d.exit+d.wait;d=e(++l),r=h-d.entry}return{mission:d,at:n-r}}}const Vt=new A(0,0,1);function _t(e,l,d,r,t,n){const h=new ft(e),b=new ge,u=Ae(d.seed^118860577),m=3+Math.floor(u()*3),g=Array.from({length:m},(f,p)=>{const D=p===1&&u()<.72||p>2&&u()<.3,c=D?"builder":"freighter",a=r.children.filter(v=>v.userData.role===c);if(!a.length)throw Error("No flight model for "+c);const s=a[Math.floor(u()*a.length)].clone(!0),y=new Map;function M(v){let z=y.get(v);return z||(z=v.clone(),y.set(v,z)),z}s.traverse(v=>{v instanceof Q&&(v.material=Array.isArray(v.material)?v.material.map(M):M(v.material))});let P=-1;const C=D?.91:1.1;s.scale.setScalar(C);const S=new A().fromArray(s.userData.stern),q=s.children.filter(v=>v.userData.manifest),o=new mt(16777215);b.add(s,o.root);const k=(d.seed^Math.imul(p+1,73244475))>>>0,F=Ut(v=>qt(h,l,k+Math.imul(v,2654435769)>>>0,p,n,t,D,d)),w=new A,T=new A;function V(v,z,L){const{mission:i,at:x}=F(v),{journey:j,position:R}=i;if(s.visible=o.root.visible=x>=i.entry&&x<i.exit,!s.visible)return;for(const I of q)I.visible=I.userData.manifest===i.load;s.position.copy(R(x)),T.copy(R(x+.07)).sub(R(x-.07)).normalize(),T.lengthSq()>0&&s.quaternion.setFromUnitVectors(Vt,T),w.copy(S).multiplyScalar(C).applyQuaternion(s.quaternion).add(s.position);const H=ht(j),N=x>=j.ftlStart&&x<H,E=vt(j,x,R,H),ee=-s.position.z,O=L*z.projectionMatrix.elements[5]*C/(2*Math.max(z.near,ee)),B=K.smoothstep(x,i.entry,i.entry+1.2)*(1-K.smoothstep(x,i.exit-2,i.exit));if(B!==P){for(const[I,X]of y)X.opacity=I.opacity*B;P=B}const W=K.clamp(.3+O*.085,.35,1)*B;o.setColor(gt[i.load]),o.update(w,E,z,L,N?yt(j,x):0,1,O,s.quaternion,x,N,s.position,W)}function U(){o.dispose();for(const v of y.values())v.dispose()}return{draw:V,dispose:U}});return{group:b,draw(f,p,D){for(const c of g)c.draw(f,p,D)},dispose(){for(const f of g)f.dispose();b.clear()}}}function jt(e,l,d,r,t,n,h,b,u){const m=new he(Math.ceil(l.width/2),Math.ceil(l.height/2),{depthBuffer:!1,minFilter:Me,magFilter:Me,generateMipmaps:!1}),g=new ce(2,2),f=new re({uniforms:{body:{value:l.depthTexture},rocks:{value:d.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D body,rocks;
      vec2 packDepth(float z){float w=floor(z*65535.+.5);return vec2(floor(w/256.),mod(w,256.))/255.;}
      void main(){gl_FragColor=vec4(packDepth(texture2D(body,vUv).r),packDepth(texture2D(rocks,vUv).r));}`}),p=new le;p.add(new Q(g,f));try{e.setRenderTarget(m),e.render(p,new Ce)}finally{e.setRenderTarget(null),g.dispose(),f.dispose()}const D=r.rings,c=r.data.appearance.rings,a=D?.material.uniforms.uRingMap.value.clone();a&&(a.needsUpdate=!0);const s=r.root.scale.x,y=new ye,M={filmedDepth:{value:m.texture},plateShift:{value:y},bufferSize:{value:new ne},shotLens:{value:new ne(b*n/h,b)},ringPos:{value:r.root.position},ringNormal:{value:new A(0,1,0).applyQuaternion(r.tilt.quaternion)},bandMap:{value:a??m.texture},band:{value:new A((c?.innerRadius??0)*s,(c?.outerRadius??0)*s,c?.opacity??0)},clipDistance:{value:new ne}},P=`
    uniform sampler2D filmedDepth,bandMap;
    uniform vec4 plateShift;uniform vec2 bufferSize,shotLens,clipDistance;
    uniform vec3 ringPos,ringNormal,band;
    float unpackDepth(vec2 d){return dot(d,vec2(65280.,255.))/65535.;}
    float foregroundTransmission(){
      vec2 uv=gl_FragCoord.xy/bufferSize;
      vec2 bodyUV=.5+(uv-.5-plateShift.xy)/${bt};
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
    }`;return{bind(C,S){M.clipDistance.value.set(S.near,S.far);const q=new Set;C.traverse(o=>{if(o instanceof Q||o instanceof _e)for(const k of Array.isArray(o.material)?o.material:[o.material])q.add(k)});for(const o of q)o.transparent=!0,o.onBeforeCompile=k=>{Object.assign(k.uniforms,M),k.fragmentShader=P+`
`+k.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,"void main(){float transmissionThroughRings=foregroundTransmission();").replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a *= transmissionThroughRings;`)},o.needsUpdate=!0;e.getDrawingBufferSize(M.bufferSize.value)},move(C,S){const q=t*(1/de-1/u),o=t*(1/de-1/69);y.set(C*q/n,S*q/h,C*o/n,S*o/h)},dispose(){a?.dispose(),m.dispose()}}}function Bt(e,l,d){const r=new ge,t=new re({uniforms:{sun:{value:l},starlight:{value:d},planet:{value:new A}},vertexShader:`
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
    }`}),n=new je,h=xt.map((b,u)=>{const m=new Be;m.setAttribute("position",new be(b.positions,3)),m.setIndex(b.indices),m.setAttribute("normal",new be(b.normals,3));const g=12,f=new Fe(m,t,g);f.frustumCulled=!1;const p=Array.from({length:g},(D,c)=>{const a=e.random()*2.34-1.17,s=37+e.random()*60,y=c===0?.043+e.random()*.031:c<4?.012+.018*e.random():.004+.01*e.random()**2;return f.setColorAt(c,new Le().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:a,y:.04-a*e.side*.24+(e.random()-.5)*(.4+.15*u),depth:s,size:y,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return r.add(f),{mesh:f,pieces:p}});return{group:r,layout(b,u,m,g,f,p){t.uniforms.planet.value.copy(p);for(const{mesh:D,pieces:c}of h)c.forEach((a,s)=>{const y=Math.hypot((a.x-g)*m,a.y-f)<.07+a.size;b(a.x,y?a.y-.16-a.size:a.y,a.depth,n.position),n.scale.setScalar(a.size*a.depth*u),n.rotation.set(a.rx,a.ry,a.rz),n.updateMatrix(),D.setMatrixAt(s,n.matrix)}),D.instanceMatrix.needsUpdate=!0}}}async function Lt(e,l){const d=await fetch(e,{signal:l});if(!d.ok)throw Error("Cinematic asset unavailable: "+e);return d}function Et(e){const r=new Float32Array(32768);for(let n=0;n<64;n++)for(let h=0;h<128;h++){const b=(h/128-.5)*Math.PI*2,u=(n/64-.5)*Math.PI,m=Math.cos(u)*Math.cos(b),g=Math.sin(u),f=Math.cos(u)*Math.sin(b),p=Math.max(0,m*-e*.72+g*.48-f*.5)**18,D=Math.max(0,m*e*.33-g*.41+f*.85)**4;r.set([.052+p*3.4+D*.23,.073+p*2.6+D*.34,.1+p*1.7+D*.53,1],4*(n*128+h))}const t=new Ye(r,128,64,$e,Ze);return t.mapping=Je,t.needsUpdate=!0,t}function ae(e){const l=new Set,d=new Set,r=new Set;e.traverse(t=>{if(t instanceof Fe&&t.dispose(),t instanceof Q||t instanceof He){l.add(t.geometry);for(const n of Array.isArray(t.material)?t.material:[t.material])d.add(n)}});for(const t of d){for(const n of Object.values(t))n instanceof Xe&&r.add(n);t.dispose()}for(const t of l)t.dispose();for(const t of r)t.dispose(),t.source.data instanceof ImageBitmap&&t.source.data.close()}async function $t(e,l,d,r,t){const n=[],h=[],b=()=>{for(;h.length;)h.pop()()},u=()=>{for(b();n.length;)n.pop()()};t.addEventListener("abort",u,{once:!0});function m(g,f,p=n){return t.aborted&&(f(g),t.throwIfAborted()),p.push(()=>f(g)),g}try{const g=new Ke().setMeshoptDecoder(et);async function f(i){const x=await Lt(i,t),j=await g.parseAsync(await x.arrayBuffer(),new URL(".",i).href);return m(j.scene,ae)}const[p,D]=await Promise.all([f(l),f(d)]);t.throwIfAborted();const c=m(new Ee({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=>{i.dispose(),i.forceContextLoss()});if(!c.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");c.shadowMap.autoUpdate=!1,c.shadowMap.type=We,c.toneMapping=Ie,c.toneMappingExposure=1.03;const a=m(new le,i=>{i.remove(p),ae(i)}),s=new Ge(40,1,1,550);let y=1;const M=(i,x,j,R)=>R.set(i*j*y*s.aspect,x*j*y,-j),P=new A,C=new A,S=new Se(16765850,5.1),q=new Se(12311807,.94);a.add(S,q,new Ne(13229288,5455937,.52)),a.environment=m(Et(r.side),i=>i.dispose()),a.environmentIntensity=.74,S.castShadow=!0,S.shadow.autoUpdate=!1,S.target=p,Object.assign(S.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1024,1024),S.shadow.normalBias=.007,n.push(()=>S.shadow.dispose()),p.traverse(i=>{i instanceof Q&&(i.castShadow=!0,i.receiveShadow=!0)});for(const i of p.children)i.visible=[r.frame,r.emitter,r.service].includes(i.userData.choice);p.rotation.set(r.pitch,r.yaw,r.roll,"ZXY"),a.add(p);const o=m(new le,ae,h),k=m(Rt(c,r),i=>{o.remove(i.group),i.dispose()},h);o.add(k.group),S.color.copy(k.starlight);const F=m(new Mt,i=>{o.remove(i.group,i.dust),i.dispose()},h);F.group.rotation.y=r.orbit.node,o.add(F.group,F.dust);const w=Bt(r,C,k.starlight);a.add(w.group);const T=m(new he(1,1,{type:Oe,samples:Math.min(2,c.capabilities.maxSamples),depthTexture:new De(1,1)}),i=>i.dispose(),h),V=m(new le,ae,h),U=new Ce,v=Pt(T,s.near,s.far,13);V.add(new Q(new ce(2,2),v));const z=new Q(new ce(2,2),new re({uniforms:{depthMap:{value:T.depthTexture}},colorWrite:!1,depthFunc:Qe,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D depthMap;varying vec2 p;void main(){gl_FragDepth=texture2D(depthMap,p).r;gl_FragColor=vec4(0.);}"}));z.frustumCulled=!1,z.renderOrder=-1e3,a.add(z),h.push(()=>{a.remove(w.group,z),ae(w.group),ae(z)});async function L({width:i,height:x,density:j}){s.aspect=i/x;const R=At(r,s.aspect);y=R.lens,s.fov=K.radToDeg(2*Math.atan(y)),s.updateProjectionMatrix(),p.position.copy(R.gate),p.scale.setScalar(R.gateRadius),v.uniforms.focus.value=R.gateDepth,C.copy(R.light),P.copy(C).multiplyScalar(320),S.position.copy(C).multiplyScalar(22).add(p.position),q.position.set(-r.side*.86,.6,1),o.background=k.layout(R,P,s,i,x),o.backgroundIntensity=2.15,w.layout(M,y,s.aspect,R.sunNdc.x,R.sunNdc.y,R.planet);const H=Math.min(j,1.5,Math.sqrt(37e5/(i*x))),N=Math.max(1,Math.round(i*H)),E=Math.max(1,Math.round(x*H));c.setSize(N,E,!1),F.update(s,-R.planet.z,H,x/(2*y),!0),T.setSize(N,E),v.uniforms.pixel.value.set(1/N,1/E),c.setClearColor(0,0);const ee=[];async function O(B){const W=await createImageBitmap(e);ee.push({bitmap:W,depth:B}),t.throwIfAborted()}try{let B=function(Z){const{x:ue,y:pe}=St(Z*1e3);G.position.set(ue,pe,0),G.updateMatrixWorld(),G.projectionMatrix.copy(ke),G.projectionMatrix.elements[8]-=2*ue*Y/(de*i),G.projectionMatrix.elements[9]-=2*pe*Y/(de*x),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),$.move(ue,pe),te.draw(Z,G,x),c.render(a,G)};c.setRenderTarget(T),c.render(o,s);const W=P.clone().project(s),I=P.length()*Math.tan(r.solarRadius),X=I/(-2*P.z*y);v.uniforms.solarDisk.value.set(.5*W.x+.5,.5*W.y+.5,X/s.aspect,X);const oe=P.clone().setLength(P.length()-I*1.15).project(s);v.uniforms.solarFront.value=oe.z*.5+.5,c.setRenderTarget(null),c.render(V,U),await O(-R.planet.z),p.visible=!1,w.group.visible=!0,z.visible=!0,c.render(a,s),await O(69),z.visible=!1;const se=Math.ceil(N/2),ie=Math.ceil(E/2),_=new he(se,ie,{depthTexture:new De(se,ie)}),Y=x/(2*y),$=(()=>{try{return c.setRenderTarget(_),c.render(a,s),m(jt(c,T,_,k.planet,Y,i,x,y,-R.planet.z),Z=>Z.dispose())}finally{c.setRenderTarget(null),_.dispose()}})();b();const te=m(_t(k.world,k.home,r,D,R,s.aspect),Z=>{a.remove(Z.group),Z.dispose()});a.add(te.group);const G=s.clone(),ke=G.projectionMatrix.clone();p.visible=!0,c.shadowMap.enabled=!0,c.shadowMap.needsUpdate=!0,S.shadow.needsUpdate=!0,$.bind(te.group,G);const Re={width:i,height:x,focal:Y,layers:ee};return B(0),{film:Re,draw:B}}catch(B){for(const W of ee)W.bitmap.close();throw B}}return L}catch(g){throw u(),g}}export{$t as showShot};
