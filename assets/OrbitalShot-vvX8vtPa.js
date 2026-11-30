import{e as _,A as re,f as Ve,h as xe,V as w,c as ye,Q as V,l as Me,M as se,G as ne,O as _e,j as be,o as oe,w as Se,C as Ae,_ as Te,Z as X,ah as Ee,H as ze,x as Ce,d as U,a0 as qe,af as Ge,a5 as ge,a4 as Be,ai as Le,aj as je,a1 as we,U as Ne,g as We,P as Pe,ak as Ie,a8 as Oe,al as He,am as Xe,a9 as Fe,D as Qe,R as Ye,F as Ze,an as Je,S as Ke}from"./three-VLSAl7Xr.js";import{G as $e,M as et,m as tt}from"./meshopt_decoder.module-BAuw1oIz.js";import{s as at}from"./asteroidShapes-iqO-L4Lk.js";const ie=`
varying vec3 vNormal, vPosition;
varying vec2 vUv;
void main(){
  vec4 world=modelMatrix*vec4(position,1.);
  vNormal=mat3(modelMatrix)*normal; vPosition=world.xyz; vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;function nt(e,t,i,u){return new _({uniforms:{atlas:{value:e},sun:{value:u},giant:{value:Number(t)},cool:{value:Number(i)}},vertexShader:ie,fragmentShader:`
uniform sampler2D atlas; uniform vec3 sun; uniform float giant, cool;
varying vec3 vNormal, vPosition; varying vec2 vUv;
void main(){
  vec3 n=normalize(vNormal), l=normalize(sun), v=normalize(cameraPosition-vPosition);
  float nl=dot(n,l), nv=max(0.,dot(n,v));
  vec3 rock=texture2D(atlas,vUv).rgb;
  vec3 pigment=mix(rock*vec3(.79,.88,1.03),rock*vec3(1.05,.85,.72),giant);
  pigment=mix(pigment,mix(vec3(.25,.48,.53),vec3(.78,.85,.82),rock.r)*dot(rock,vec3(.35,.5,.15)),cool);
  float direct=max(nl,0.);
  float regolith=direct/max(.35,nv+direct);
  vec3 c=pigment*(vec3(.105,.145,.19)+vec3(1.28,1.13,1.0)*mix(regolith,pow(direct,.78),giant));
  float twilight=smoothstep(-.36,.14,nl)*pow(1.-nv,1.9);
  c+=giant*twilight*vec3(.19,.114,.073);
  float rim=pow(1.-nv,4.6)*smoothstep(-.15,.68,nl);
  c+=rim*mix(vec3(.07,.066,.061),vec3(.64,.44,.27),giant);
  gl_FragColor=vec4(c,1.);
}`})}function ot(){return new _({transparent:!0,depthWrite:!1,blending:re,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec2 p;
void main(){
  float r=length(p), aa=fwidth(r), disk=1.-smoothstep(.047-aa,.047+aa,r);
  float edge=exp(-abs(r-.048)*130.);
  float halo=exp(-r*13.)*.85+exp(-r*4.8)*.20;
  float ray=exp(-abs(p.y)*160.)*exp(-abs(p.x)*6.5);
  float mask=1.-smoothstep(.73,1.,r);
  vec3 c=disk*vec3(11.,8.8,5.8)+edge*vec3(2.0,1.25,.55)
        +halo*vec3(1.85,1.,.52)+ray*vec3(.19,.12,.08);
  gl_FragColor=vec4(c*mask,1.);
}`})}function rt(e){return new _({side:Ve,transparent:!0,depthWrite:!1,blending:re,uniforms:{sun:{value:e}},vertexShader:ie,fragmentShader:`
uniform vec3 sun; varying vec3 vNormal,vPosition;
void main(){
  vec3 n=normalize(vNormal);
  float edge=abs(dot(n,normalize(cameraPosition-vPosition)));
  float sunlight=smoothstep(-.35,.65,dot(n,normalize(sun)));
  float density=smoothstep(.0,.15,edge);
  gl_FragColor=vec4(vec3(.78,.48,.25)*density*sunlight*.64,1.);
}`})}function st(e){return new _({side:xe,transparent:!0,depthWrite:!1,uniforms:{sun:{value:e}},vertexShader:ie,fragmentShader:`
uniform mat4 modelMatrix; uniform vec3 sun; varying vec3 vPosition;
void main(){
  vec3 center=modelMatrix[3].xyz, q=vPosition-center, l=normalize(sun);
  float scale=length(modelMatrix[0].xyz), r=length(q)/scale;
  float density=smoothstep(1.22,1.39,r)*(1.-smoothstep(1.72,1.91,r));
  density*=.72+.14*sin(r*63.)+.08*sin(r*170.)+.06*cos(r*331.);
  density*=mix(.25,1.,smoothstep(.005,.023,abs(r-1.64)));
  float along=dot(q,l);
  float lit=along>0.?1.:smoothstep(.96,1.05,length(q-along*l)/scale);
  vec3 c=mix(vec3(.045,.057,.063),vec3(.67,.57,.41),lit);
  gl_FragColor=vec4(c,density*.51);
}`})}function it(e,t,i,u){return new _({depthTest:!1,depthWrite:!1,uniforms:{plate:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new ye},solarUV:{value:new w},nearClip:{value:t},farClip:{value:i},focus:{value:u}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D plate,depth; uniform vec2 pixel; uniform vec3 solarUV; uniform float nearClip,farClip,focus;
varying vec2 vUv;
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
  vec2 lens=(vUv-solarUV.xy)*vec2(pixel.y/pixel.x,1.);
  float open=step(solarUV.z-.00001,texture2D(depth,solarUV.xy).r);
  float glare=(exp(-48.*length(lens))*.19+exp(-10.*length(lens))*.028)*open;
  c+=glare*vec3(1.8,1.10,.56);
  vec2 q=vUv*2.-1.;
  c+=vec3(.002,.003,.005);
  c*=1.-.14*smoothstep(.35,1.75,dot(q,q));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
}`})}const ee=40,te=2.73,ct=new w(0,0,-1),lt=new w(0,1,0),Ue=new w(0,0,1);function dt(e,t){const{semilatus:i,eccentricity:u,node:a,inclination:l,anomaly:h}=e.orbit,d=new w(Math.cos(a),0,-Math.sin(a)),c=new w(-Math.sin(a)*Math.cos(l),Math.sin(l),-Math.cos(a)*Math.cos(l)),m=new w().crossVectors(d,c),o=d.clone().multiplyScalar(Math.cos(h)).addScaledVector(c,Math.sin(h)),s=new w().crossVectors(m,o),f=ee*i/(1+u*Math.cos(h)),n=o.clone().multiplyScalar(f),M=Math.asin(ee/f),S=M+e.solarClearance,v=o.clone().multiplyScalar(-Math.cos(S)).addScaledVector(m,Math.sin(S)*Math.cos(e.solarBearing)).addScaledVector(s,Math.sin(S)*Math.sin(e.solarBearing)),g=se.clamp((1.3-t)/.7,0,1),p=Math.tan(M)/(e.radius*(1-.22*g))*Math.max(1,.52/t),C=e.planetX*(1-.63*g),T=e.planetY-.05*g,k=new w(C*t*p,T*p,-1).normalize(),A=new V().setFromRotationMatrix(new Me().makeBasis(s,m,o)).multiply(new V().setFromAxisAngle(Ue,e.northAngle)).multiply(new V().setFromUnitVectors(k,ct)),R=A.clone().invert(),E=n.clone().negate().applyQuaternion(R),x=v.clone().applyQuaternion(R),Q=new ye(-x.x/(x.z*p*t),-x.y/(x.z*p)),z=R.clone().multiply(new V().setFromAxisAngle(lt,e.rotationPhase)),q=te/(e.size*(1-.52*g)*p),b=new w(e.heroX*(1-.26*g)*t*p,(e.heroY+.4*g)*p,-1).multiplyScalar(q),D=1.36*te+q*Math.tan(e.solarRadius)+.36;if(b.clone().cross(x).lengthSq()<D*D){const F=b.x*x.x+b.z*x.z,G=1-x.y*x.y,B=b.x*b.x+b.z*b.z-F*F-D*D;b.y=(F*x.y+Math.sqrt(Math.max(0,(F*x.y)**2-G*B)))/G}return{observer:n,sunDirection:v,limbAngle:M,sensorToWorld:A,planet:E,light:x,sunNdc:Q,bodyAttitude:z,gate:b,gateDepth:q,gateRadius:te,planetaryRadius:ee,lens:p}}function mt(e,t,i,u,a,l,h){const d=se.degToRad(i),c=Math.cos(d),m=Math.sin(d),o=u*e,s=.64,f=(-e-s-o)/c,n=(e+s-o)/c,M=(-1-s-a)/m,S=(1+s-a)/m,v=Math.max(Math.min(f,n),Math.min(M,S)),g=Math.min(Math.max(f,n),Math.max(M,S)),p=(E,x)=>new w((o+c*E)*x*t,(a+m*E)*x*t,-x),C=p(h>0?v:g,l+14),T=p(h>0?g:v,l),k=T.clone().sub(C).normalize(),A=new w().crossVectors(Ue,k).normalize(),R=new V().setFromRotationMatrix(new Me().makeBasis(k,A,new w().crossVectors(k,A)));return{start:C,end:T,attitude:R}}function pt(e,t){const i=new ne,u=new _({uniforms:{sun:{value:t}},vertexShader:`
varying vec3 p,n,w; varying vec3 tint;
void main(){
  mat4 m=modelMatrix*instanceMatrix;
  p=position; n=mat3(m)*normal; w=(m*vec4(p,1.)).xyz; tint=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
varying vec3 p,n,w,tint; uniform vec3 sun;
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);
}
void main(){
 float relief=noise(p*7.)*.59+noise(p*19.)*.30+noise(p*49.)*.11;
 vec3 normal=normalize(n);
 float facing=max(dot(normal,normalize(cameraPosition-w)),.0);
 float light=max(dot(normal,normalize(sun)),0.);
 vec3 fill=vec3(.16,.20,.24)*(.5+facing*.5);
 vec3 c=tint*(.46+relief)*(.48+relief)*(fill+light*vec3(1.12,.86,.62));
 gl_FragColor=vec4(c,1.);
}`}),a=new _e,l=at.map((h,d)=>{const c=new be;c.setAttribute("position",new oe(h.positions,3)),c.setIndex(h.indices),c.computeVertexNormals();const m=12,o=new Se(c,u,m);o.frustumCulled=!1;const s=Array.from({length:m},(f,n)=>{const M=e.random()*2.34-1.17,S=37+e.random()*60,v=n===0?.043+e.random()*.031:n<4?.012+.018*e.random():.004+.01*e.random()**2;return o.setColorAt(n,new Ae().setRGB(.37+.26*e.random(),.37+.18*e.random(),.36+.15*e.random())),{x:M,y:.04-M*e.side*.24+(e.random()-.5)*(.4+.15*d),depth:S,size:v,rx:e.random()*6,ry:e.random()*6,rz:e.random()*6}});return i.add(o),{mesh:o,pieces:s}});return{group:i,layout(h,d,c,m,o){for(const{mesh:s,pieces:f}of l)f.forEach((n,M)=>{const S=Math.hypot((n.x-m)*c,n.y-o)<.07+n.size;h(n.x,S?n.y-.16-n.size:n.y,n.depth,a.position),a.scale.setScalar(n.size*n.depth*d),a.rotation.set(n.rx,n.ry,n.rz),a.updateMatrix(),s.setMatrixAt(M,a.matrix)}),s.instanceMatrix.needsUpdate=!0}}}function ut(){return new _({side:xe,transparent:!0,blending:re,depthWrite:!1,vertexShader:"varying vec2 t;void main(){t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec2 t;
void main(){
  float crossAxis=abs(t.y*2.-1.)/max(.15,mix(.93,.31,t.x));
  float lengthFade=smoothstep(0.,.88,t.x);
  float core=exp(-crossAxis*crossAxis*60.);
  float veil=exp(-crossAxis*crossAxis*5.);
  vec3 c=(vec3(.72,1.65,2.)*core+vec3(.085,.48,.8)*veil)*lengthFade;
  gl_FragColor=vec4(c,1.);
}`})}function vt(e){const t=new ne,i=ut(),u=new Te({color:10397100,metalness:.38,roughness:.55}),a=new X(1,1);a.translate(-.5,0,0);const l=new Ee(1),h=new ze(1,8,6),d=new Ce({color:new Ae(1.8,3.2,3.7)}),c=Array.from({length:4},(m,o)=>{const s=new ne,f=new U(l,u),n=new U(h,d);f.scale.set(.34,.071,.12),f.position.x=.29,n.scale.set(.04,.033,.035);const M=new U(a,i);return M.scale.set(3.6+e.random()*2.4,.25+.04*e.random(),1),s.add(f,n,M),t.add(s),{ship:s,depth:32+o*5.3,phase:[.53,.6,.82,.28][o]+.06*e.random(),y:[.5,.6,.37,.19][o]+.08*e.random(),speed:(o<2?.047:.032)+.004*e.random(),angle:o<2?e.convoyAngle:o===2?e.convoyAngle+5*e.side:e.crossingAngle,anchorX:[0,.06,-.35,.3][o]*e.side,start:new w,end:new w,direction:o===3?e.side:-e.side}});return{group:t,layout(m,o){for(const s of c){const f=mt(m,o,s.angle,s.anchorX,s.y,s.depth,s.direction);s.start.copy(f.start),s.end.copy(f.end),s.ship.quaternion.copy(f.attitude),s.ship.scale.setScalar(Math.min(1,m*.95))}},update(m){for(const o of c)o.ship.position.lerpVectors(o.start,o.end,(o.phase+m*o.speed)%1)}}}const ke="./assets/";async function Re(e,t){const i=await fetch(e,{signal:t});if(!i.ok)throw Error("Cinematic asset unavailable: "+e);return i}async function ft(e,t){const i=await Re(ke+e,t),u=await createImageBitmap(await i.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none"}),a=new Fe(u);return a.colorSpace=Ke,a.flipY=!1,a.needsUpdate=!0,a}function ht(e){const u=new Float32Array(32768);for(let l=0;l<64;l++)for(let h=0;h<128;h++){const d=(h/128-.5)*Math.PI*2,c=(l/64-.5)*Math.PI,m=Math.cos(c)*Math.cos(d),o=Math.sin(c),s=Math.cos(c)*Math.sin(d),f=Math.max(0,m*-e*.72+o*.48-s*.5)**18,n=Math.max(0,m*e*.33-o*.41+s*.85)**4;u.set([.052+f*3.4+n*.23,.073+f*2.6+n*.34,.1+f*1.7+n*.53,1],4*(l*128+h))}const a=new Qe(u,128,64,Ye,Ze);return a.mapping=Je,a.needsUpdate=!0,a}function ae(e){const t=new Set,i=new Set,u=new Set;e.traverse(a=>{if(a instanceof Se&&a.dispose(),a instanceof U||a instanceof Pe){t.add(a.geometry);for(const l of Array.isArray(a.material)?a.material:[a.material])i.add(l)}});for(const a of i){for(const l of Object.values(a))l instanceof Fe&&u.add(l);a.dispose()}for(const a of t)a.dispose();for(const a of u)a.dispose(),a.source.data instanceof ImageBitmap&&a.source.data.close()}async function yt(e,t,i){const u=[],a=()=>{for(;u.length;)u.pop()()};i.addEventListener("abort",a,{once:!0});function l(d,c){return i.aborted&&(c(d),i.throwIfAborted()),u.push(()=>c(d)),d}const h=async d=>l(await ft(d,i),c=>{c.dispose(),c.source.data.close()});try{let d=function(){p.position.set(Math.sin(L*.083)*.23,Math.sin(L*.067)*.1,Math.sin(L*.053)*.15),p.lookAt(0,0,-37),b.quaternion.copy(R).multiply(E.setFromAxisAngle(Q,9e-4*L)),Z.update(L),v.setRenderTarget(J),v.render(g,p),I.uniforms.solarUV.value.copy(k).project(p).multiplyScalar(.5).addScalar(.5),v.setRenderTarget(null),v.render(me,De)},c=function(r){N&&(L+=Math.min((r-N)/1e3,.08)),N=r,d(),j=requestAnimationFrame(c)},m=function(){cancelAnimationFrame(j),N=0,!(document.hidden||O)&&(pe.matches?d():j=requestAnimationFrame(c))},o=function(){const r=e.clientWidth,P=e.clientHeight;if(!r||!P)return;p.aspect=r/P;const y=dt(t,p.aspect);C=y.lens,p.fov=se.radToDeg(2*Math.atan(C)),p.updateProjectionMatrix(),n.position.copy(y.gate),n.scale.setScalar(y.gateRadius),I.uniforms.focus.value=y.gateDepth,b.position.copy(y.planet),b.scale.setScalar(y.planetaryRadius),R.copy(y.bodyAttitude),F&&(F.position.copy(y.planet),F.scale.setScalar(y.planetaryRadius),F.quaternion.copy(R).multiply(x)),D.position.copy(y.planet),D.scale.setScalar(y.planetaryRadius*1.013),A.copy(y.light),k.copy(A).multiplyScalar(320),G.position.copy(k),G.scale.setScalar(640*Math.tan(t.solarRadius)/.047),z.position.copy(A).multiplyScalar(22).add(n.position),q.position.set(-t.side*.86,.6,1),z.shadow.needsUpdate=!0;const W=2*475*C*1.035,ve=W*p.aspect,fe=S.image.width/S.image.height;B.scale.set(Math.max(ve,W*fe),Math.max(W,ve/fe),1),de.layout(T,C,p.aspect,y.sunNdc.x,y.sunNdc.y),Z.layout(p.aspect,C);const he=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(37e5/(r*P))),K=Math.max(1,Math.round(r*he)),$=Math.max(1,Math.round(P*he));v.setSize(K,$,!1),J.setSize(K,$),I.uniforms.pixel.value.set(1/K,1/$),!document.hidden&&!O&&d()};const s=new $e().setMeshoptDecoder(et),f=async()=>{const r=await Re(tt("assets/gates/gate-kit.glb"),i),P=await s.parseAsync(await r.arrayBuffer(),ke+"gates/");return l(P.scene,ae)},[n,M,S]=await Promise.all([f(),h("cinematic/"+(t.giant?"jovian":"moon")+".webp"),h("gates/"+t.dust+".webp")]);i.throwIfAborted();const v=l(new Be({alpha:!1,antialias:!1,powerPreference:"default"}),r=>{r.domElement.remove(),r.dispose(),r.forceContextLoss()});if(!v.extensions.has("EXT_color_buffer_float"))throw new Error("HDR color buffers are unavailable");v.shadowMap.enabled=!0,v.shadowMap.type=Le,v.toneMapping=je,v.toneMappingExposure=1.03;const g=l(new we,r=>{r.remove(n),ae(r)}),p=new qe(40,1,1,550);let C=1;const T=(r,P,y,W)=>W.set(r*y*C*p.aspect,P*y*C,-y),k=new w,A=new w,R=new V,E=new V,x=new V().setFromAxisAngle(new w(1,0,0),-Math.PI/2),Q=new w(0,1,0),z=new ge(16765850,5.1),q=new ge(12311807,1.25);g.add(z,q,new Ne(13229288,5455937,.64)),g.environment=l(ht(t.side),r=>r.dispose()),g.environmentIntensity=.74,z.castShadow=!0,z.shadow.autoUpdate=!1,z.target=n,Object.assign(z.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:45}),z.shadow.camera.updateProjectionMatrix(),z.shadow.mapSize.set(1024,1024),z.shadow.normalBias=.007,u.push(()=>z.shadow.dispose()),n.traverse(r=>{r instanceof U&&(r.castShadow=!0,r.receiveShadow=!0)});for(const r of n.children)r.visible=[t.frame,t.emitter,t.service].includes(r.userData.choice);n.rotation.set(t.pitch,t.yaw,t.roll,"ZXY"),g.add(n);const b=new U(new ze(1,128,80),nt(M,t.giant,t.angle===3,A)),D=new U(b.geometry,rt(A));D.visible=t.giant,g.add(b,D);const F=t.angle===3?new U(new We(1.22,1.91,224),st(A)):void 0;F&&g.add(F);const G=new U(new X(1,1),ot());g.add(G);const B=new U(new X(1,1),new Ce({map:S,color:t.giant?13222584:10192024,depthWrite:!1}));B.position.z=-475,B.renderOrder=-10,g.add(B);const ce=[],le=[];for(let r=0;r<1050;r++){ce.push((t.random()-.5)*950,(t.random()-.5)*310,-390-t.random()*50);const P=.22+.95*t.random()**3;le.push(P*(.72+.28*t.random()),P*.88,P)}const Y=new be;Y.setAttribute("position",new oe(ce,3)),Y.setAttribute("color",new oe(le,3)),g.add(new Pe(Y,new Ie({size:.39,vertexColors:!0,depthWrite:!1})));const de=pt(t,A),Z=vt(t);g.add(de.group,Z.group);const J=l(new Oe(1,1,{type:Xe,samples:Math.min(2,v.capabilities.maxSamples),depthTexture:new He(1,1)}),r=>r.dispose()),me=l(new we,ae),De=new Ge,I=it(J,p.near,p.far,13);me.add(new U(new X(2,2),I));let O=!1,L=0,j=0,N=0;const pe=matchMedia("(prefers-reduced-motion: reduce)"),ue=new ResizeObserver(o);ue.observe(e),u.push(()=>{cancelAnimationFrame(j),ue.disconnect()});const H={signal:i};document.addEventListener("visibilitychange",m,H),pe.addEventListener("change",m,H),v.domElement.addEventListener("webglcontextlost",r=>{r.preventDefault(),O=!0,cancelAnimationFrame(j),N=0,v.domElement.classList.remove("exposed")},H),v.domElement.addEventListener("webglcontextrestored",()=>{O=!1,o(),v.domElement.classList.add("exposed"),m()},H),e.append(v.domElement),o(),v.domElement.classList.add("exposed"),m()}catch(d){if(a(),!i.aborted)throw d}}export{yt as showShot};
