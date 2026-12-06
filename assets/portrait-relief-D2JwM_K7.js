import{I as xe,M as B,av as qe,G as E,$ as J,c as Ee,C as N,O as $e,a6 as Y,W as Z,aB as _e,aC as Oe,t as Ke,ay as we,Y as Ne,a1 as fe,a5 as he,ao as be,V,p as C,r as O,s as se,q as j,aD as Ye,P as ee,S as $,a7 as je,A as He,ah as Qe,w as Xe,aE as Je,az as Ze,b as I,aa as ne,F as ke,ap as et,l as le,D as tt,aF as Se,a4 as _,ab as at,ad as ve,m as rt}from"./three-CAf6gxW1.js";import{G as ot}from"./GLTFLoader-DJNO9AYH.js";import{R as it}from"./RoomEnvironment-CpKSJTDP.js";import{h as Me,r as te}from"./random-fbURcrJ2.js";import"./portraitFamilies-pYce2Ogf.js";const st={wrap:[0,103.5,144,76.5],scutes:[0,103.5,144,76.5]},nt={wrap:[9,98.5,135,81.5],scutes:[9,98.5,135,81.5]},lt={wrap:[0,112.75,144,67.25],scutes:[0,112.75,144,67.25]},ct={wrap:[0,112.25,144,67.75],scutes:[0,112.25,144,67.75],open:[7,-1,131.25,111],closed:[7,-1,131.25,111]},dt={"fan-veil":{wrap:[1.25,105.5,142,74.5],scutes:[1.25,105.5,142,74.5]},"pleat-cowl":{wrap:[.75,99.5,143,80.5],scutes:[.75,99.5,143,80.5],open:[2,1,140,128],closed:[2,1,140,128]},"silk-gorge":{wrap:[2.5,102.25,138.5,77.75],scutes:[2.5,102.25,138.5,77.75],open:[30,-4,75,148],closed:[30,-4,75,148]},"enamel-legate":{wrap:[0,73.25,144,106.75],scutes:[0,73.25,144,106.75],open:[27,-6,68,95],closed:[27,-6,68,95]},"forge-steward":{wrap:[0,75,144,105],scutes:[0,75,144,105],open:[0,0,125.25,88],closed:[0,0,125.25,88]},"reed-cantor":{wrap:[3,103.75,136.75,76.25],scutes:[3,103.75,136.75,76.25],open:[23,-4,67,111],closed:[23,-4,67,111]},"ivory-cantor":{wrap:[1.5,106.25,141,72.75],scutes:[1.5,106.25,141,72.75]},"opal-chamber":{wrap:[13.25,137.25,114.75,42.75],scutes:[13.25,137.25,114.75,42.75]},idrostato:st,carapace:nt,"slate-valves":{wrap:[2,112.25,142,67.75],scutes:[2,112.25,142,67.75]},"segmented-copper":{wrap:[0,84,144,96],scutes:[0,84,144,96]},fibroso:lt,"valved-ivory":{wrap:[0,105.25,144,74.75],scutes:[0,105.25,144,74.75]},underfur:ct,"pearl-arc":{wrap:[0,128.25,144,51.75],scutes:[0,128.25,144,51.75],open:[1,2,141,124],closed:[1,2,141,124]},"smoky-amber":{wrap:[0,119.5,144,60.5],scutes:[0,119.5,144,60.5],open:[5,-2,137,122],closed:[5,-2,137,122]}},ze={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},Pe={none:"Uncovered",open:"Open",closed:"Closed"},pt={outfit:"native",helmet:"none"},H=dt;function ut(a){return{outfit:!!H[a],helmet:!!H[a]?.open}}function ce(a,t,e){const r=H[a];return{outfit:r&&t&&Object.hasOwn(ze,t)?t:"native",helmet:r?.open&&e&&Object.hasOwn(Pe,e)?e:"none"}}function ta(a,t){const e=["native","native","native","wrap","scutes"][t%5],r=["none","none","none","open","closed"][Math.floor(t/5)%5];return ce(a,e,r)}function aa(a,t){const e=(i,l)=>{const s=document.createElement("label");s.append(i+" ");const c=document.createElement("select");c.setAttribute("aria-label",i);for(const[p,u]of Object.entries(l))c.add(new Option(u,p));return s.append(c),a.append(s),{label:s,select:c}},r=e("Dress",ze),o=e("Helmet",Pe);let d="";return r.select.onchange=o.select.onchange=()=>t(ce(d,r.select.value,o.select.value)),(i,l)=>{d=i;const s=ut(i);r.label.hidden=!s.outfit,o.label.hidden=!s.helmet,a.hidden=!s.outfit&&!s.helmet,r.select.value=l.outfit,o.select.value=l.helmet}}async function mt(a,t,e){const r=ce(t,e.outfit,e.helmet),o=[];if(r.outfit!=="native"&&o.push(r.outfit),r.helmet!=="none"&&o.push(r.helmet),!o.length)return a;const d=await Promise.all(o.map(async f=>{const S=new Image;return S.src="./assets/contact-relief/tailored/"+t+"-"+f+".webp",await S.decode(),{image:S,rect:H[t][f]}})),i=a.width/144,l=a.height/180,s=Math.floor(Math.min(0,...d.map(({rect:f})=>f[0]*i))),c=Math.floor(Math.min(0,...d.map(({rect:f})=>f[1]*l))),p=Math.ceil(Math.max(a.width,...d.map(({rect:f})=>(f[0]+f[2])*i)))-s,u=a.height-c,w=[a.ink,a.surface,a.finish],[v,h,M]=w.map((f,S)=>{const P=document.createElement("canvas");P.width=p,P.height=u;const A=P.getContext("2d");A.fillRect(0,0,p,u),A.drawImage(f.image,-s,-c,a.width,a.height);for(const{image:G,rect:[D,F,T,L]}of d){const R=G.height/3;A.drawImage(G,0,S*R,G.width,R,D*i-s,F*l-c,T*i,L*l)}const U=new xe(P);return U.colorSpace=f.colorSpace,U.anisotropy=f.anisotropy,U}),x=a.width/p,y=a.height/u,k=-s/p,z=r.helmet==="closed"?[]:a.eyes.map(([f,S,P,A])=>[k+f*x,S*y,P*x,A*y]),[m,b,n,g]=a.aperture.rect;return w.forEach(f=>f.dispose()),{...a,ink:v,surface:h,finish:M,eyes:z,width:p,height:u,helmeted:r.helmet!=="none",bodyRect:[k,0,x,y],aperture:{...a.aperture,rect:[k+m*x,b*y,n*x,g*y],setback:r.helmet==="closed"?0:a.aperture.setback}}}const Q=74,X=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function ft(a){const t=C.euclideanModulo(a,Q);return X.find(e=>t>=e.start&&t<e.start+e.duration)}function ht(a){const t=a==="bolt"?"prism":a;return X.find(e=>e.id===t)??X[0]}function ra(a,t){if(t!==void 0)return(t>>>0)/4294967296*Q;const e=ht(a);return e.start+e.duration*.5}function ie(a){const t=new Set,e=new Set,r=new Set;a.traverse(o=>{if(o instanceof B){t.add(o.geometry);for(const d of Array.isArray(o.material)?o.material:[o.material]){e.add(d);for(const i of Object.values(d))i instanceof qe&&!i.isRenderTargetTexture&&r.add(i)}}}),t.forEach(o=>o.dispose()),e.forEach(o=>o.dispose()),r.forEach(o=>o.dispose())}function vt(a,t,e){const r=new E,o=new E,d=new J,i=new Ee({color:16777215,toneMapped:!1});d.background=new N(0),d.overrideMaterial=i;const l=new $e(-1,1,1,-1,.1,5);l.position.set(-.83,1.02,2.4),l.lookAt(0,0,0),l.updateMatrixWorld();const s=new Y,c=new Y,p=new Z(256,256,{minFilter:_e,generateMipmaps:!0,depthBuffer:!1}),u=new it;u.traverse(m=>{m instanceof B&&(m.material instanceof Oe?(m.material.emissive.set(m.position.x<0?16763803:13491949),m.material.emissiveIntensity*=m.position.z>10?.24:.54):m.material instanceof Ke&&m.material.color.set(m.material.side===we?10988976:5265245))});const w=new Ne(t),v=w.fromScene(u,.025);w.dispose(),u.dispose(),a.traverse(m=>{if(!(m instanceof B))return;const b=m.material;b.envMap=v.texture,b.envMapIntensity=.92});const h=new fe(16770758,1.45);h.position.copy(l.position);const M=new fe(13690879,0);M.position.set(1,.3,1.3),r.add(o,h,h.target,M,M.target);const x=new E;d.add(x);const y=X.map(m=>{const b=a.getObjectByName(m.id);o.add(b);const n=b.clone(!0);return x.add(n),{pass:m,item:b,silhouette:n,spin:new V(...m.spin).normalize(),base:new he().setFromEuler(new be(...m.orientation))}}),k=new he;let z;return{group:r,shadowMatrix:s,texture:p.texture,restart(){z=void 0},draw(m,b,n,g,f,S){z??=m;const P=m-z+b,A=ft(P);if(r.visible=!!A,!A)return!1;const U=(C.euclideanModulo(P,Q)-A.start)/A.duration;r.quaternion.copy(g).invert(),r.scale.setScalar(n);for(const{pass:D,item:F,silhouette:T,spin:L,base:R}of y){if(F.visible=T.visible=D===A,!F.visible)continue;F.position.set(C.lerp(D.from[0],D.to[0],U),C.lerp(D.from[1],D.to[1],U),C.lerp(D.from[2],D.to[2],U)),F.scale.setScalar(D.size),e&&(F.scale.x*=-1),k.setFromAxisAngle(L,(U-.4)*D.duration*D.rate+Math.floor(P/Q)*.61),F.quaternion.copy(k).multiply(R),F.updateMatrix(),T.matrixAutoUpdate=!1,T.matrix.copy(F.matrix),T.matrixWorldNeedsUpdate=!0;const W=(F.position.x+.16*F.position.y-f.x)/Math.max(.06,f.y);M.color.setRGB(S.x,S.y,S.z),M.intensity=2.2*f.z*Math.exp(-W*W)}s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(g));const G=t.getRenderTarget();return t.setRenderTarget(p),t.render(d,l),t.setRenderTarget(G),!0},dispose(){ie(o),i.dispose(),p.dispose(),v.dispose()}}}async function gt(){return(await new ot().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const Ce=`
  vec2 swell(vec2 p, vec2 k, float slope, float phase) {
    return normalize(k)*slope*cos(6.2831853*dot(p,k)+phase);
  }
  vec2 waterSlope(vec2 uv, float t) {
    vec2 p = uv + .029*vec2(sin(6.2831853*uv.y+.24*t),
                       cos(6.2831853*uv.x-.18*t));
    return swell(p,vec2(2.,1.), .25, .48*t)
          + swell(p,vec2(-1.,2.),.21,-.37*t+.6)
          + swell(p,vec2(3.,-2.),.14, .53*t+1.9)
          + swell(p,vec2(1.,4.), .10,-.62*t+3.1)
          + swell(p,vec2(-4.,3.),.072,.72*t+.2);
  }
`;function yt(a){const e=new Z(256,256,{wrapS:j,wrapT:j,minFilter:se,magFilter:O,generateMipmaps:!0,depthBuffer:!1}),r=new J;r.background=new N(0);const o=new Ye,d=new ee(1,1,112,112),i=new $({uniforms:{habitatTime:a},depthWrite:!1,depthTest:!1,transparent:!0,blending:He,side:je,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${Ce}
      void main() {
        // Extend beyond one period so folds leaving an edge re-enter the tile.
        incident = position.xy*1.48+.5;
        vec2 tilt = waterSlope(incident,habitatTime);
        vec3 ray = refract(vec3(0.,0.,-1.),normalize(vec3(-tilt,1.)),1./1.333);
        float depth = .32+.39*float(gl_InstanceID);
        vec2 receiver = incident+depth*ray.xy/(-ray.z);
        channel = vec3(gl_InstanceID==0, gl_InstanceID==1, gl_InstanceID==2);
        gl_Position = vec4(receiver*2.-1.,0.,1.);
      }`,fragmentShader:`
      varying vec2 incident;
      flat varying vec3 channel;
      void main() {
        vec2 dx = dFdx(incident), dy = dFdy(incident);
        float concentration = abs(dx.x*dy.y-dx.y*dy.x)*${256*256}.;
        gl_FragColor = vec4(channel*min(concentration,7.)/8.,1.);
      }`}),l=new Qe(d,i,3);return l.frustumCulled=!1,r.add(l),{texture:e.texture,render(s){const c=s.getRenderTarget();s.setRenderTarget(e),s.render(r,o),s.setRenderTarget(c)},dispose(){e.dispose(),d.dispose(),l.dispose(),i.dispose()}}}const Ae=`
  uniform sampler2D waterFocus;
  const vec3 waterKey = vec3(-.406,.825,.393);
  vec2 surfaceFootprint(vec3 p) {
    return (p.xz-waterKey.xz*p.y/waterKey.y)*1.48+vec2(.36,.22);
  }
  // The grazing key enters through a broad overhead opening. Project its
  // uneven transmission along the same refracted rays that reach the sitter.
  float overheadLight(vec2 footprint) {
    vec2 d = footprint-vec2(.37,.14);
    float opening = exp(-2.8*dot(d,d));
    float u = d.x+.28*d.y+.055*sin(7.*d.y);
    float wide = exp(-34.*(u+.16)*(u+.16));
    float narrow = exp(-120.*(u-.21)*(u-.21));
    return opening*(.18+.82*wide+.63*narrow);
  }
  float focusedSun(vec3 p, float lod) {
    vec2 waveUV=(surfaceFootprint(p)-vec2(.36,.22))*1.55+vec2(.36,.22);
    vec3 layers = 8.*textureLod(waterFocus,waveUV,lod).rgb;
    float depth = clamp((.81-p.y-.32)/.39,0.,2.);
    return mix(mix(layers.r,layers.g,min(depth,1.)),layers.b,max(depth-1.,0.));
  }
`,xt=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,wt=`
  ${xt}
  ${Ae}
  struct WaterColumn {
    vec3 light;
    vec3 transmission;
  };
  WaterColumn throughWater() {
    vec3 ray = normalize(mediumPoint-mediumEye);
    vec3 radii = waterRadii();
    vec2 hit = mediumInterval(waterCenter,radii,ray);
    float ds = (hit.y-hit.x)/20.;
    WaterColumn column = WaterColumn(vec3(0.),vec3(1.));
    if(ds<=0.) return column;
    vec3 p = mediumEye+(hit.x+.5*ds)*ray;
    for(int i=0;i<20;i++, p+=ray*ds) {
      vec3 r = (p-waterCenter)/radii;
      float edge = 1.-smoothstep(.42,1.,dot(r,r));
      // The clear foreground contributes less backscatter than the long
      // water paths to recessed parts of the relief.
      float particles = mix(1.09,.40,smoothstep(-.23,.20,p.z));
      vec3 transmission = exp(-vec3(1.84,1.18,.95)*ds*edge);
      float window = overheadLight(surfaceFootprint(p));
      float sunlight = focusedSun(p,2.45);
      float shadow = reliefShadow(p,waterKey);
      float shaft = window*(.038+1.12*min(4.5,pow(sunlight,2.7)))*(1.-.93*shadow);
      float across = (p.x+.16*p.y-contextBand.x)/max(.06,contextBand.y);
      vec3 practical = contextColor*(.12*contextBand.z*exp(-across*across));
      vec3 source = particles*(vec3(.006,.019,.032) + vec3(.039,.16,.20)*shaft + .63*practical);
      column.light += column.transmission*(1.-transmission)*source;
      column.transmission *= transmission;
    }
    return column;
  }
`,De=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,de=`
  ${De}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,Te=`
  ${De}
  vec2 mediumInterval(vec3 center, vec3 radii, vec3 ray) {
    vec3 eye = (mediumEye-center)/radii, dir = ray/radii;
    float a = dot(dir,dir), b = dot(eye,dir);
    float disc = b*b-a*(dot(eye,eye)-1.);
    if (disc <= 0.) return vec2(0.);
    float entry = max(0.,(-b-sqrt(disc))/a);
    float exitAt = min(length(mediumPoint-mediumEye),(-b+sqrt(disc))/a);
    return vec2(entry,exitAt);
  }
  float reliefShadow(vec3 p, vec3 toKey) {
    // Reproject the light ray onto the relief, then refine at the sampled
    // depth. A wide mip gives the rear port a soft penumbra in the medium.
    vec2 scale = vec2(sheet.y/sheet.x,1.);
    vec2 uv = (p.xy-toKey.xy*p.z/toKey.z)*scale+.5;
    float depth = (textureLod(surface,clamp(uv,0.,1.),4.).r-.5)*relief/sheet.y;
    float distanceToSitter = (depth-p.z)/toKey.z;
    uv = (p.xy+distanceToSitter*toKey.xy)*scale+.5;
    vec2 margin = smoothstep(vec2(0.),vec2(.05),min(uv,1.-uv));
    return textureLod(surface,clamp(uv,0.,1.),3.8+3.*clamp(distanceToSitter,0.,1.)).g
         * margin.x*margin.y*smoothstep(-.015,.095,distanceToSitter);
  }

`,ge=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function bt(a,t){return ge[Me(a+"|atmosphere colour|"+t)%ge.length]}function kt(){const t=new Float32Array(262144),e=te(19481);for(const[o,d]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const i=Float32Array.from({length:o**3},e),l=64/o,s=o-1,c=(w,v,h)=>i[((h&s)*o+(v&s))*o+(w&s)],p=Array.from({length:l},(w,v)=>{const h=v/l;return h*h*(3-2*h)});let u=0;for(let w=0;w<64;w++){const v=Math.floor(w/l),h=p[w%l];for(let M=0;M<64;M++){const x=Math.floor(M/l),y=p[M%l];for(let k=0;k<o;k++){const z=C.lerp(C.lerp(c(k,x,v),c(k,x+1,v),y),C.lerp(c(k,x,v+1),c(k,x+1,v+1),y),h),m=C.lerp(C.lerp(c(k+1,x,v),c(k+1,x+1,v),y),C.lerp(c(k+1,x,v+1),c(k+1,x+1,v+1),y),h);for(const b of p)t[u++]+=d*C.lerp(z,m,b)}}}}const r=new Je(Uint8Array.from(t,o=>Math.round(o*255)),64,64,64);return r.format=Ze,r.wrapS=r.wrapT=r.wrapR=j,r.minFilter=r.magFilter=O,r.needsUpdate=!0,r}const Fe=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,Ve=`
  ${Fe}
  uniform highp sampler3D spiceField;
  uniform float spiceFrameFade;
  uniform vec3 vapourShadow, vapourLight;

  float clouds(vec3 p, vec3 drift) {
    // Broad banks shear against a finer, slower-moving suspension.
    vec3 uvw = p * vec3(1.38,1.56,1.18) + vec3(.17,.43,.69);
    vec2 eddy = vec2(texture(spiceField, uvw*.82+drift.zxy).r,
                     texture(spiceField, uvw.yzx*.95-drift*.53+.32).r)-.5;
    vec3 folded = uvw + vec3(eddy.y,-eddy.x,eddy.x+eddy.y)*.87 + drift;
    float base = texture(spiceField, folded).r;
    float detail = texture(spiceField, folded.zxy*2.35 - drift.yzx).r;
    return smoothstep(.34,.71,base+.30*(detail-.5));
  }
  float spiceDensity(vec3 p, vec3 radii, vec3 drift) {
    vec3 r = (p-mediumCenter)/radii;
    float bank = clouds(p,drift);
    // At this mip the coverage extends past the fins and shoulders. Use it to
    // keep the dense suspension close, with only detached wisps farther out.
    vec2 uv = p.xy*vec2(sheet.y/sheet.x,1.)+.5;
    float mip = log2(.16*float(textureSize(surface,0).y));
    vec2 clampedUV = clamp(uv,0.,1.);
    float cover = textureLod(surface,clampedUV,mip).g
                * (1.-smoothstep(0.,.20,length(uv-clampedUV)));
    float fringe = 1.-smoothstep(.025,.55,cover);
    float rim = length(r) + fringe*(.22-.30*bank);
    float wall = 1.-smoothstep(mix(.58,.29,fringe),1.,rim);
    bank = max(0.,bank-fringe*.15);
    // Air is clearer at the viewing port. Deep banks remain visible between
    // tentacles and through translucent tissue, with a shallower near veil.
    float depth = mix(1.,.26,smoothstep(-.19,.22,p.z));
    return wall*depth*(.18*(1.-fringe)+11.*bank*bank);
  }
  // Premultiplied in-scattered radiance and remaining transmittance.
  // Stop at the posed fragment, or at the far wall when looking past the sitter.
  vec4 throughSpice() {
    vec3 ray = normalize(mediumPoint-mediumEye);
    vec3 radii = mediumRadii();
    vec2 hit = mediumInterval(mediumCenter,radii,ray);
    float entry = hit.x, exitAt = hit.y;
    float ds = (exitAt-entry)/20.;
    if (ds <= 0.) return vec4(0.,0.,0.,1.);
    // Only the floating overlay ends at an internal canvas edge. Extinguish
    // scatter along a rounded area before it can touch that edge.
    float screenRadius = length(mediumClip.xy/mediumClip.z);
    float pathStep = ds*(1.-spiceFrameFade*smoothstep(.57,.98,screenRadius));
    if (pathStep <= 0.) return vec4(0.,0.,0.,1.);
    vec3 p = mediumEye + (entry+.5*ds)*ray;
    vec3 drift = habitatTime*vec3(.011,-.004,.008);
    const vec3 key = vec3(-.69,.55,-.47);
    float transmittance = 1.;
    vec3 scatter = vec3(0.);
    for (int stepIndex=0; stepIndex<20; stepIndex++,p+=ds*ray) {
      float sigma = spiceDensity(p,radii,drift);
      float transmission = exp(-sigma*pathStep);
      // Follow the rear key through the same density field. Thin rims catch
      // more of the light, and dense cores retain the dark local tint.
      vec3 toPort = p-vec3(-.30,.26,-.28);
      vec3 offAxis = toPort - key*dot(toPort,key);
      float port = exp(-10.*dot(offAxis,offAxis));
      float lightDepth = .15*spiceDensity(p+.082*key,radii,drift)
                       + .30*spiceDensity(p+.27*key,radii,drift);
      float direct = port*exp(-1.3*lightDepth)*(1.-.84*reliefShadow(p,key));
      float across = (p.x+.16*p.y-contextBand.x)/max(.06,contextBand.y);
      float passing = contextBand.z*exp(-across*across);
      vec3 source = vapourShadow + vapourLight*direct
                  + contextColor*(.16*passing);
      scatter += transmittance*(1.-transmission)*source;
      transmittance *= transmission;
    }
    return vec4(scatter,transmittance);
  }
`;function St(a){const t=new $({uniforms:a,side:we,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${de}
      ${Fe}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${Te}
      ${Ve}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),e=new B(new Xe,t);e.renderOrder=-2,e.frustumCulled=!1;const r=new E().add(e);return r.visible=!1,r}const Re=`
  uniform float immersed, habitatTime;
  ${Ce}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Mt(a){const t=new ne;return t.setAttribute("position",new ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("path",new et(new Float32Array(a.flat()),4)),t.instanceCount=a.length,t}function zt(a){const t=te(a?7229:3943),e=a?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],r=[];for(const[o,d]of e){const i=t()*6.28,l=12+Math.floor(t()*6);for(let s=0;s<l;s++){const c=s===0,p=c?.0082+t()*.0016:.0027+.0048*t()**1.25,u=(t()+t()-1)*.077,w=c?0:.1+t()*.68;r.push([o+u,d+w,p*(a?1:.82),i])}}return r}function Pt(a){const t=new J,e=new E;e.matrixAutoUpdate=!1,t.add(e);for(const i of[!1,!0]){const l=Mt(zt(i)),s=new $({uniforms:{...a,nearBubble:{value:Number(i)}},transparent:!0,depthWrite:!1,depthTest:!i,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${Ae}
        varying vec2 disc;
        varying float fade, passingLight, sun, lensScale;
        varying vec2 behindUV;
        void main(){
          float age=mod(habitatTime+18.0-path.y,18.0);
          float life=8.05 - 69.*path.z + .16*sin(path.w);
          float rise=clamp(age/life,0.,1.);
          fade=smoothstep(.00,.12,rise)*(1.-smoothstep(.85,1.,rise));
          float slip=sin(path.x*153.+path.y*31.);
          float x=path.x + .032*sin(5.2*rise+path.w) + rise*.019*slip
                 + .0038*sin(age*1.64 + path.w + slip);
          float y=mix(-.43,.49,rise);
          float across=(x*sheet.x/sheet.y+.16*y-contextBand.x)/max(.06,contextBand.y);
          passingLight=contextBand.z*exp(-across*across);
          float depth=mix(-.22,.19,nearBubble)+.065*sin(path.w+rise*3.1)+slip*.028;
          vec3 center=vec3(x*sheet.x,y*sheet.y,depth*sheet.y);
          vec3 eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
          vec3 sight=center-eye;
          behindUV=(center.xy-sight.xy*center.z/sight.z)/sheet+.5;
          lensScale=path.z*2.7;
          sun=clamp(focusedSun(center/sheet.y,1.8),.16,3.8);
          vec4 view=modelViewMatrix*vec4(center,1.);
          disc=position.xy;
          float flatten=smoothstep(.004,.01,path.z)*(.048+.025*sin(age*2.1+slip));
          view.xy+=disc*sheet.y*path.z*vec2(1.+flatten,1.-flatten);
          gl_Position=projectionMatrix*view;
          vec2 boundary=1.-smoothstep(vec2(.85,.89),vec2(.992),abs(gl_Position.xy/gl_Position.w));
          fade*=boundary.x*boundary.y;
          // Pack both depths into one target with one draw per bubble school.
          gl_Position.x=.5*gl_Position.x+(nearBubble-.5)*gl_Position.w;
        }`,fragmentShader:`
        varying vec2 disc;
        varying float fade, passingLight, sun, lensScale;
        varying vec2 behindUV;
        uniform float nearBubble;
        uniform sampler2D ink,surface;
        void main(){
          float r=length(disc);
          if(r>=1. || fade<.001) discard;
          float aa=clamp(fwidth(r),.025,.65);
          float coverage=1.-smoothstep(1.-.72*aa,1.+.25*aa,r);
          vec3 normal=vec3(disc,sqrt(max(0.,1.-r*r)));
          // Total internal reflection beyond the critical angle of a water-air
          // boundary. The clear centre transmits a small, bent image of the sitter.
          vec3 bent=refract(vec3(0.,0.,-1.),normal,1.333);
          float mirror=smoothstep(.75-.38*aa,.75+.38*aa,r);
          vec2 uv=clamp(behindUV+bent.xy*lensScale,0.,1.);
          float sitter=nearBubble*texture2D(surface,uv).g;
          vec3 lens=mix(vec3(.021,.12,.17),texture2D(ink,uv).rgb,sitter);
          vec3 reflected=reflect(vec3(0.,0.,-1.),normal);
          float ceiling=smoothstep(-.05,.82,reflected.y-.24*reflected.x);
          vec3 shell=mix(vec3(.005,.023,.040),vec3(.39,.66,.68),ceiling);
          float key=exp(-dot(disc-vec2(-.34,.53),disc-vec2(-.34,.53))/(.024+.060*aa));
          float bounce=exp(-dot(disc-vec2(.22,-.67),disc-vec2(.22,-.67))/(.014+.040*aa));
          float crescent=mirror*ceiling;
          vec3 tint=mix(lens,shell,mirror)
                   +(key+.36*bounce+.28*crescent)*vec3(.81,1.02,1.03)*(.72+.42*sun)
                   + passingLight*(key+.24*bounce)*vec3(.9,.72,.51);
          float opacity=.093+.63*mirror+.90*key+.49*bounce;
          gl_FragColor=vec4(tint,clamp(opacity,0.,1.)*coverage*fade*mix(.68,.97,nearBubble));
          #include <colorspace_fragment>
        }`}),c=new B(l,s);c.renderOrder=i?2:-2,c.frustumCulled=!1,e.add(c)}const r=new Z(2,1,{depthBuffer:!1,minFilter:O,magFilter:O}),o=new I,d=new N;return{texture:r.texture,render(i,l,s){i.getDrawingBufferSize(o);const c=Math.min(1,i.capabilities.maxTextureSize/(2*o.x));r.setSize(2*Math.max(1,Math.round(o.x*c)),Math.max(1,Math.round(o.y*c))),s.updateWorldMatrix(!0,!1),e.matrix.copy(s.matrixWorld),e.matrixWorldNeedsUpdate=!0;const p=i.getRenderTarget(),u=i.getClearAlpha();i.getClearColor(d),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,l),i.setRenderTarget(p),i.setClearColor(d,u)},dispose(){Ue(e),r.dispose()}}}function Ue(a){for(const t of a.children)t.geometry.dispose(),t.material.dispose()}const Ct=""+new URL("rime-DvrTksXT.webp",import.meta.url).href;function At(a,t){const e=new le().load(Ct,t),r=new Z(1,1),o=new J,d=new I,i=new N,l=new ee(1,1),s=new $({uniforms:{sheet:a,ice:{value:e},sitter:{value:r.texture}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      varying vec2 pane, screen;
      void main() {
        vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
        centre.xy+=position.xy*sheet*1.35;
        gl_Position=projectionMatrix*centre;
        screen=.5+.5*gl_Position.xy/gl_Position.w;
        pane=uv;
      }`,fragmentShader:`
      uniform sampler2D ice,sitter;
      varying vec2 pane,screen;
      float hash(vec2 p){return fract(sin(dot(p,vec2(71.37,29.53)))*1345.71);}
      // The beads stay on the near face. Their glints and refracted images sit
      // on opposing sides, including where a droplet crosses a leaf outline.
      vec4 bead(vec2 uv,vec2 grid) {
        vec2 cell=floor(uv*grid), q=fract(uv*grid)-.5;
        float seed=hash(cell);
        q-=(vec2(seed,hash(cell+33.))-.5)*.51;
        vec2 d=q/vec2(.07+.14*seed,.10+.16*seed);
        float radius=dot(d,d);
        float cover=(1.-smoothstep(.72,1.15,radius))*smoothstep(.22,.62,seed);
        float glint=exp(-19.*dot(d-vec2(-.37,.46),d-vec2(-.37,.46)));
        return vec4(d*cover,cover,glint*cover);
      }
      void main() {
        vec2 centered=pane-.5;
        float falloff=1.-smoothstep(.33,.51,length(centered*vec2(1.,.96)));
        vec3 crystal=texture2D(ice,pane*.99+.005).rgb;
        float rime=clamp((crystal.b-.021)*2.1,0.,.94)*falloff;
        float bank=exp(-dot((pane-vec2(.26,.35))*vec2(4.,2.8),(pane-vec2(.26,.35))*vec2(4.,2.8)))
                  +.86*exp(-dot((pane-vec2(.76,.64))*vec2(5.,3.7),(pane-vec2(.76,.64))*vec2(5.,3.7)));
        vec4 drops=bead(pane,vec2(24.,20.))+.57*bead(pane+vec2(.27,.34),vec2(51.,43.));
        drops*=falloff*smoothstep(.22,.84,bank);
        // Screen-space derivatives convert a pane offset to a viewport offset
        // at any aspect ratio, in both the studio and the transparent HUD.
        vec2 scale=vec2(dFdx(screen.x)/max(.000001,dFdx(pane.x)),
                        dFdy(screen.y)/max(.000001,dFdy(pane.y)));
        float haze=bank*.18*falloff;
        vec2 bend=(centered*.009*falloff+drops.xy*.014)*scale;
        vec2 uv=screen+bend, spread=(.0007+.004*rime+.004*haze)*scale;
        vec4 body=texture2D(sitter,uv)*.56;
        body+=.11*(texture2D(sitter,uv+vec2(spread.x,0.))+texture2D(sitter,uv-vec2(spread.x,0.))
                  +texture2D(sitter,uv+vec2(0.,spread.y))+texture2D(sitter,uv-vec2(0.,spread.y)));
        // A faint image from the rear glass/medium interface gives the pane depth.
        float ghost=.052*falloff;
        body=mix(body,texture2D(sitter,uv+scale*vec2(.012,-.006)),ghost);
        float rear=texture2D(ice,pane+vec2(.009,-.006)).b*falloff;
        float film=clamp(rime+.23*rear+haze+.19*drops.z+.68*drops.w,0.,.94);
        vec3 reflected=mix(vec3(.32,.44,.49),vec3(.87,.96,1.),clamp(.19+crystal.r+drops.w,0.,1.));
        float alpha=body.a*(1.-film)+film;
        if(alpha<.003) discard;
        gl_FragColor=vec4((body.rgb*(1.-film)+reflected*film)/alpha,alpha);
        #include <colorspace_fragment>
      }`}),c=new B(l,s);c.frustumCulled=c.matrixAutoUpdate=!1,o.add(c);const p=new B(l,s);return p.frustumCulled=!1,p.renderOrder=3,{mesh:p,capture(u,w,v){u.getDrawingBufferSize(d);const h=Math.min(1,1100/Math.max(d.x,d.y));r.setSize(Math.max(1,Math.round(d.x*h)),Math.max(1,Math.round(d.y*h))),v.updateWorldMatrix(!0,!1),c.geometry=v.geometry,c.material=v.material,c.matrix.copy(v.matrixWorld),c.matrixWorldNeedsUpdate=!0;const M=u.getRenderTarget(),x=u.getClearAlpha(),y=u.autoClear;u.getClearColor(i);try{u.setRenderTarget(r),u.setClearColor(0,0),u.autoClear=!0,u.render(o,w)}finally{u.autoClear=y,u.setRenderTarget(M),u.setClearColor(i,x)}},dispose(){r.dispose(),e.dispose(),l.dispose(),s.dispose()}}}function Dt(){const t=new Uint8Array(262144),e=te(12809);for(let o=0;o<t.length;o+=4){const d=e();t[o]=Math.round(255*Math.pow(d,12)),t[o+1]=Math.round(255*e()),t[o+2]=0,t[o+3]=255}const r=new tt(t,256,256);return r.wrapS=r.wrapT=j,r.magFilter=O,r.minFilter=se,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Tt(a,t){const e=Dt(),r=new ee(1,1),o=new $({uniforms:{sheet:a,habitatTime:t,grains:{value:e}},transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      varying vec2 p;
      void main() {
        p=position.xy*1.25;
        vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
        centre.xy+=p*sheet;
        // Put both the powder and every discharge behind the posed geometry.
        float z=centre.z-sheet.y*1.25;
        centre.xy*=z/centre.z; centre.z=z;
        gl_Position=projectionMatrix*centre;
      }`,fragmentShader:`
      uniform float habitatTime;
      uniform sampler2D grains;
      varying vec2 p;
      float hash(float h){return fract(sin(29.79*h+2.86)*3159.73);}
      float jitter(float u,float key){
        float n=floor(u);
        return mix(hash(n+key),hash(n+1.+key),fract(u))-.5;
      }
      float radius(float a,float t){
        return .43+.036*sin(3.*a+.087*t)+.021*cos(5.*a-.074*t);
      }
      vec2 orbit(float a,float r){
        return vec2(r*cos(a),.77*r*sin(a)+.11*r*cos(a));
      }
      float lobe(float a,float centre,float width){
        return exp((cos(a-centre)-1.)/width);
      }
      void main() {
        float t=habitatTime;
        vec2 ring=vec2(p.x,(p.y-.11*p.x)/.77);
        float a=atan(ring.y,ring.x), radial=length(ring)-radius(a,t);
        float drift=.12*sin(t*.09);
        float first=lobe(a,2.52+drift,.15), second=lobe(a,.31+drift,.085), third=lobe(a,-1.23+drift,.11);
        float clumps=first+.89*second+.65*third;
        float fine=texture2D(grains,p*1.32+vec2(-.008,.004)*t).r;
        float grit=texture2D(grains,p*2.35+vec2(.004,.002)*t).r;
        float eddy=texture2D(grains,p*.11+vec2(.0009*t,0.)).g-.5;
        float ribbon=radial-.024*sin(7.*a+.2*t)-.028*eddy;
        float seam=radial+.021*cos(6.*a-.12*t)-.016*eddy;
        float width=.022+.032*first+.024*second;
        float cloud=clumps*(.68*exp(-ribbon*ribbon/(width*width))
                     +.43*exp(-seam*seam/.00016)+.20*exp(-radial*radial/.009));
        cloud*=.72+.50*eddy;
        float dust=cloud*(.055+.94*fine+.42*grit);
        vec3 emission=dust*vec3(.62,.67,.85);
        // Only one pair of charge pockets may discharge in this orbit.
        float event=floor(t/7.8), age=mod(t,7.8)-4.5;
        if(age>0. && age<.87) {
          float sector=mod(event,3.);
          float origin=(sector<.5?2.52:sector<1.5?.31:-1.23)+drift;
          vec2 left=orbit(origin-.22,radius(origin-.22,t)), right=orbit(origin+.24,radius(origin+.24,t));
          vec2 axis=right-left;
          float u=clamp(dot(p-left,axis)/dot(axis,axis),0.,1.);
          vec2 normal=normalize(vec2(-axis.y,axis.x));
          float arch=4.*u*(1.-u), key=event*47.+floor(min(age,.22)*14.);
          float bend=arch*(.019+.026*jitter(u*8.,key)+.011*jitter(u*21.,key));
          vec2 spine=mix(left,right,u)+normal*bend;
          float d=distance(p,spine);
          float ramp=sin(3.14159*clamp((u-.24)/.54,0.,1.));
          float fork=distance(p,spine+.022*normal*ramp);
          float hot=smoothstep(0.,.025,age)*exp(-9.*max(0.,age-.07));
          float scatter=smoothstep(0.,.04,age)*exp(-5.*max(0.,age-.14));
          float core=max(exp(-d/.0027),.53*exp(-fork/.0016));
          emission+=hot*(core*vec3(2.6,2.75,3.)+exp(-d/.010)*vec3(.41,.44,1.15));
          emission+=scatter*exp(-distance(p,mix(left,right,.52))*10.)*cloud*
                    (.43+2.5*fine+1.6*grit)*vec3(.70,.65,1.3);
        }
        float alpha=clamp(max(max(emission.r,emission.g),emission.b),0.,1.);
        if(alpha<.005) discard;
        gl_FragColor=vec4(clamp(emission/alpha,0.,1.),alpha);
      }`}),d=new B(r,o);return d.frustumCulled=!1,d.renderOrder=2,{mesh:d,dispose(){e.dispose(),r.dispose(),o.dispose()}}}const re=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function oa(a,t){const e=te(Me(a)),r=(T,L)=>T+(L-T)*e(),o=new Se,d=new V,i=new V,l=new I,s=t.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[t.flight]:0,c=t.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[t.tissue]:0,p=new _(c,0,0,0),u=new V(...t.hinge??[0,0,0]);let w=0,v=r(2,4.2);const h=new be(0,0,0,"YXZ"),M=new Y,x=r(4.5,5.6)*t.pace;let y=0,k=t.firstGesture,z=.85*t.pace,m=0,b=0,n=0,g=1,f=0,S=0,P=0,A=-4,U=0;function G(){m=r(.66,1.04)*t.pace,b=r(.48,1.12)*t.pace,n=r(1.02,1.47)*t.pace,g=r(.87,1.12)}G();function D(T){return T<0?0:T<m?C.smootherstep(T,0,m):1-C.smootherstep(T-m-b,0,n)}function F(T){if(y+=T,t.tissue==="tendril"){p.y=y/t.pace;return}y>z+m+b+n+.22&&(z=y+r(2.4,4.7)*t.pace,++U%2===0&&(S=f,P=P>0?-.016:.016,A=y+.55),k=(k+1+Math.floor(e()*(re.length-1)))%re.length,G());const L=y-z,R=re[k];f=C.lerp(S,P,C.smootherstep(y-A,0,1.85*t.pace));const W=D(L)*g,pe=D(L+.18)*g;l.set(R.yaw/10*pe,-R.pitch/7*pe);const ue=D(L-.18)*g,ae=.5-.5*Math.cos(y*Math.PI*2/x),q=y*2*Math.PI/x;p.y=q,p.z=ae,p.w=W;const K=y-v;if(w=K<0?0:K<.12?C.smootherstep(K,0,.12):1-C.smootherstep(K,.15,.34),K>=.34&&(v=y+r(3.8,8.3)*t.pace),s){const me=s===2?.018:.019;i.set(Math.sin(q*.58)*me*.55,Math.sin(q)*me,Math.sin(q*.78))}const Ie=s===4?4.2*Math.sin(q*.71):0,Ge=s===5?7.5*Math.sin(q*.56):0,We=s===3?3.8*Math.sin(q*.64):0;h.set(C.degToRad(R.pitch*W+We),C.degToRad(R.yaw*W+f*130+Ge),C.degToRad(R.roll*W+Ie)),o.setFromMatrix4(M.makeRotationFromEuler(h)),d.set(R.travel*ue+f,t.servo?0:.0029*ae,(t.servo?0:.007*ae)+.008*ue)}return{head:o,chest:d,gaze:l,drift:i,flight:s,pulse:p,hinge:u,get blink(){return t.servo||s>=3?0:w},advance:F}}const Be=`
  uniform vec2 neckUV;
  uniform mat3 headTurn;
  uniform vec3 chestShift,airDrift,hinge;
  uniform vec4 tissuePulse;
  uniform float flightMode;
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
    if(tissuePulse.x==6.) {
      // Both plants carry one free runner diagonally above the rooted canopy.
      vec2 reachUV=uv-neckUV;
      float runner=smoothstep(0.,.043,reachUV.x-.54*max(0.,reachUV.y));
      float bend=runner*smoothstep(0.,.28,reachUV.x)*smoothstep(.006,.11,reachUV.y);
      float phase=tissuePulse.y*.96-1.6*bend;
      p.x+=sheet.x*bend*(.047*sin(phase)+.014*sin(phase*1.7));
      p.y+=sheet.y*bend*.034*(cos(phase)-1.);
      p.z+=sheet.y*bend*.031*sin(phase*.78);
      axes=mat3(modelMatrix);
      return;
    }
    float collar=neckUV.y+.065*abs(uv.x-neckUV.x);
    float headWeight=flightMode>0. ? (flightMode>=3. ? 1. : .62) : smoothstep(collar-.09,collar+.09,uv.y);
    float bodyWeight=flightMode>0. ? 0. : smoothstep(.04,collar+.04,uv.y);
    float kind=tissuePulse.x, phase=tissuePulse.y, breath=tissuePulse.z;
    vec2 d=uv-neckUV;
    if(flightMode==1.) {
      // The bell draws in quickly and refills slowly. The impulse travels down its skirt.
      float stroke=pow(.5-.5*cos(phase),2.6);
      float rim=exp(-19.*(uv.y-neckUV.y)*(uv.y-neckUV.y));
      float skirt=1.-smoothstep(.06,neckUV.y+.06,uv.y);
      p.x-=d.x*.15*stroke*rim*sheet.x;
      p.y+=(.023*stroke*headWeight+.009*sin(phase-5.*skirt)*skirt)*sheet.y;
      p.x+=.028*sin(phase-3.1*skirt+2.*d.x)*skirt*sheet.x;
      p.z+=.021*stroke*rim*sheet.y;
    } else if(kind==4. || kind==5.) {
      // A hanging keel and a lateral trim bladder correct attitude on different axes.
      float trim=kind==5. ? smoothstep(.42,.89,uv.x) : 1.-smoothstep(.13,.46,uv.y);
      float lag=sin(phase-1.1*trim);
      p.x+=(.029*lag*trim+d.x*.034*breath)*sheet.x;
      p.y+=(.022*lag*trim+(.5-trim)*.012*breath)*sheet.y;
      p.z+=(.034*breath*(1.-trim)-.017*lag*trim)*sheet.y;
    } else if(kind==1.) {
      float line=hinge.y+(uv.x-hinge.x)*hinge.z;
      float jaw=smoothstep(line-.24,line-.11,uv.y)*(1.-smoothstep(line-.035,line+.035,uv.y));
      float lever=max(0.,hinge.x-uv.x)*jaw;
      p.y-=lever*(.026*breath+.014*tissuePulse.w)*sheet.y;
      p.z+=lever*.021*breath*sheet.y;
    } else if(kind==2.) {
      float chamber=smoothstep(collar,collar+.18,uv.y);
      float side=smoothstep(-.19,.32,d.x);
      float pressure=mix(breath,.5-.5*cos(phase-.76),side);
      p.x+=d.x*.065*pressure*chamber*sheet.x;
      p.y+=.009*pressure*side*chamber*sheet.y;
      p.z+=.031*pressure*chamber*sheet.y;
    } else if(kind==3.) {
      float mantle=smoothstep(collar+.06,collar+.27,uv.y);
      p.y+=.010*mantle*sin(phase+uv.x*4.)*sheet.y;
      p.z+=.017*mantle*breath*sheet.y;
    }
    vec3 pivot=vec3((neckUV-.5)*sheet,-.05*sheet.y);
    vec3 turned=headTurn*(p-pivot)+pivot;
    p=mix(p,turned,headWeight)+chestShift*sheet.y*bodyWeight;
    p.xy+=airDrift.xy*sheet.y;
    axes=mat3(modelMatrix)*(mat3(1.)+(headTurn-mat3(1.))*headWeight);
  }`;async function ia(a,t){const e=await createImageBitmap(a.surface.image),r=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const o=await new Promise((l,s)=>{r.onmessage=({data:c})=>c.error?s(new Error(c.error)):l(c),r.onerror=c=>s(new Error(c.message)),r.postMessage({bitmap:e,cell:t,depthPixels:a.depthPixels},[e])}),d=new ne;d.setAttribute("position",new ke([0,0,0,1,0,0,1,1,0,0,1,0],3)),d.setIndex([0,1,2,0,2,3]);const i=new at(new Uint16Array(o.faces,0,o.count*6),6);return d.setAttribute("cornerA",new ve(i,3,0,!1)),d.setAttribute("cornerB",new ve(i,3,3,!1)),d.instanceCount=o.count,{geometry:d,midpoint:o.midpoint}}finally{r.terminate()}}const Ft=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${Be}
  ${Re}
  ${de}
  void main() {
    vec3 span=cornerB-cornerA;
    vec2 t=position.xy;
    vec3 point;
    if (span.z==0.) {
      point=cornerA+vec3(span.xy*t,0.);
      facet=vec3(0.,0.,1.);
    } else if (span.x==0.) {
      point=cornerA+vec3(0.,span.y*t.x,span.z*t.y);
      facet=vec3(sign(span.z),0.,0.);
    } else {
      point=cornerA+vec3(span.x*t.y,0.,span.z*t.x);
      facet=vec3(0.,sign(span.z),0.);
    }
    vec2 uv=point.xy*texel;
    // Give each riser the pigment of the higher cell, including the cut edge.
    q=uv-facet.xy*texel*cellPixels*.5;
    float z=(point.z-voxelMidpoint)*sheet.y*texel.y;
    vec2 p=(uv-.5)*sheet;
    p-=(anchor+p)*z/referenceDistance;
    vec3 posed=vec3(p,z); poseSitter(posed,uv,localAxes); refractSitter(posed);
    vec4 world=modelMatrix*vec4(posed,1.);
    worldPoint=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
    setMediumRay(posed);
  }`,Le=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft fan",role:"Sounding Witness",form:"Branching rhizome · Fork-veined fans",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.59,.52],eyes:[]},{id:"sillweft-ampulla",label:"Sillweft spire",role:"Relay Listener",form:"Jointed stem · Whorled blades",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:0,pace:1.24,tissue:"tendril"},neck:[.64,.54],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Vt={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Rt={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},Ut=a=>Rt[a]??"skin",oe=[[.44,.95],[.94,.39],[.8,.76]];function Bt(a,t){const e=oe[(a>>>0)%oe.length];return t==="gasCell"?[.86+.14*e[0],0]:t==="visor"?oe[0]:e}const Lt=`
  uniform vec3 dyeColor;
  uniform vec2 dyeStrength;
  uniform float pigmentSurface;
  vec3 applyFactionPigment(vec3 ink, vec3 finish, float eyeGuard) {
    const vec3 luma = vec3(.2126,.7152,.0722);
    float value = dot(ink,luma);
    float body = finish.r * dyeStrength.x;
    float cloth = finish.g * dyeStrength.y;
    if (pigmentSurface == 1.) {
      // The oxide takes pigment; polished copper and chipped edges show through.
      float copper = (ink.r-ink.b)/max(.015,ink.r);
      body *= mix(1.,.72,smoothstep(.35,.82,copper));
    } else if (pigmentSurface == 2.) {
      body *= .55 + .45*smoothstep(.008,.060,value);
    }
    float coverage = min(1.,body + cloth) * eyeGuard;
    vec3 hue = dyeColor/max(.002,dot(dyeColor,luma));
    float chroma = mix(.74,.87,cloth/max(.001,body+cloth));
    vec3 dyed = value*mix(vec3(1.),hue,chroma);
    return mix(ink,dyed,coverage*(1.-.84*smoothstep(.28,.80,value)));
  }
`,It={label:"Ciliated bell",rect:[0,0,1,1]},Gt={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Wt={label:"Hinged visor",rect:[.08,.53,.635,.136]},qt={label:"Ciliated sensory rim",rect:[0,0,1,1]},Et={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},$t={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},_t={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Fan lamina",rect:[0,0,1,1]},"sillweft-ampulla":{label:"Whorled stem",rect:[0,0,1,1]},"sensory-arch":{label:"Amber eye row",rect:[0,0,1,1]},"tide-comb":{label:"Pale sensory fringe",rect:[0,0,1,1]},"braided-colony":{label:"Three fluted openings",rect:[0,0,1,1]},"folding-relay":{label:"Paired optical slits",rect:[0,0,1,1]},tideglass:It,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:Gt,carapace:Wt,aerostato:qt,idrostato:Et,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:$t,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},Ot="./assets/contact-relief/apertures/";async function Kt(a){const t=_t[a];if(!t)throw new Error("Missing portrait aperture: "+a);const r=await new le().loadAsync(Ot+a+".png");await r.image.decode();const o=t.rect[2]===1?0:["carapace","slate-valves"].includes(a)?.19:["valved-ivory","segmented-copper","fibroso"].includes(a)?.13:.078;return{map:r,setback:o,...t}}function Nt(a,t){if(!t.setback)return;const{width:e,height:r}=a.canvas,[o,d,i,l]=t.rect,s=Math.round(o*e),c=Math.round((1-d-l)*r),p=Math.round(i*e),u=Math.round(l*r),w=document.createElement("canvas");w.width=p,w.height=u;const v=w.getContext("2d");v.drawImage(t.map.image,0,0,p,u);const h=v.getImageData(0,0,p,u).data,M=a.getImageData(s,c,p,u),x=p+1,y=new Uint32Array(x*(u+1));for(let b=0;b<u;b++){let n=0;for(let g=0;g<p;g++)n+=h[4*(b*p+g)+2],y[(b+1)*x+g+1]=y[b*x+g+1]+n}function k(b,n,g){const f=Math.max(0,b-g),S=Math.max(0,n-g),P=Math.min(u,n+g+1),A=Math.min(p,b+g+1);return(y[P*x+A]-y[S*x+A]-y[P*x+f]+y[S*x+f])/(255*(2*g+1)**2)}const z=Math.max(1,Math.round(r*.002)),m=Math.max(2,Math.round(r*.008));for(let b=0;b<u;b++)for(let n=0;n<p;n++){const g=4*(b*p+n),f=.55*h[g+2]/255+.45*k(n,b,z),S=k(n,b,m),P=.52*(1-f)*S-f*(.39+.61*S);M.data[g]+=255*t.setback*P}a.putImageData(M,s,c)}const ye=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,Yt=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],sa=[...Le,...Yt];function jt(a){a.receiver?.dispose(),a.ink.dispose(),a.surface.dispose(),a.finish.dispose(),a.aperture.map.dispose()}const Ht={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function na(a,t,e=pt){const r=new le,o="./assets/contact-relief/quarter/"+a,d=a==="loom-colony"||a==="sillweft-ampulla"?"?v=fronds":"",[i,l,s,c]=await Promise.all([r.loadAsync(o+"-color.webp"+d),r.loadAsync(o+"-surface.png"+d),r.loadAsync(o+"-finish.webp"+d),Kt(a)]);await Promise.all([i,l,s].map(h=>h.image.decode()));const p=document.createElement("canvas");p.width=l.image.width,p.height=l.image.height;const u=p.getContext("2d",{willReadFrequently:!0});u.drawImage(l.image,0,0),l.dispose(),Nt(u,c);const w=new xe(p);i.colorSpace=rt;for(const h of[i,w])h.anisotropy=t,h.magFilter=O,h.minFilter=se;const v={pigment:Ut(a),ink:i,surface:w,finish:s,aperture:c,eyes:Ht[a]??Le.find(h=>h.id===a)?.eyes??[],width:i.image.width,height:i.image.height,depthPixels:Math.round(i.image.height*.24/24)*24};try{return await mt(v,a,e)}catch(h){throw jt(v),h}}function la(a,t=!1){const e={tissuePulse:{value:new _},hinge:{value:new V},eyelid:{value:0},gaze:{value:new I},eyeSlots:{value:[new _,new _,new _]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new _(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new N},dyeStrength:{value:new I},pigmentSurface:{value:0},contextSource:{value:new V},contextColor:{value:new V},contextBand:{value:new V},sheet:{value:new I},anchor:{value:new I},neckUV:{value:new I},headTurn:{value:new Se},chestShift:{value:new V},airDrift:{value:new V},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new Y},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new V(.076,.02,.008)},vapourLight:{value:new V(1.14,.52,.163)},spiceFrameFade:{value:Number(t)},inVapour:{value:0},habitatTime:{value:0},texel:{value:new I},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new V},practicalPosition:{value:new V}},r=new $({uniforms:e,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${ye}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${Be}
    ${Re}
    ${de}
    void main() {
      // Keep the original sampling density across the body and spend the
      // additional rows and columns on both sides of the actual opening.
      const vec2 extra=vec2(16./160.,40./216.);
      vec2 start=apertureRect.xy*(1.-extra);
      vec2 span=apertureRect.zw*(1.-extra)+extra;
      q=(min(uv,start)+max(uv-start-span,0.))/(1.-extra)
        +clamp((uv-start)/span,0.,1.)*apertureRect.zw;
      facet=vec3(0.,0.,1.);
      float z=(plateDepth(q)-.50)*relief;
      vec2 p=(q-.5)*sheet;
      // Preserve the photographed proportions from the reference viewpoint.
      p-=(anchor+p)*z/referenceDistance;
      vec3 posed=vec3(p,z); poseSitter(posed,q,localAxes); refractSitter(posed);
      vec4 world=modelMatrix*vec4(posed,1.);
      worldPoint=world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
      setMediumRay(posed);
    }`,fragmentShader:`
    uniform sampler2D ink,surface,finish,bubbleLayers;
    uniform float apertureSetback;
    ${ye}
    ${Lt}
    uniform vec2 gaze;
    uniform float eyelid;
    uniform vec4 eyeSlots[3];
    uniform vec3 contextSource,contextColor,contextBand;
    uniform vec2 sheet,texel,anchor;
    uniform float relief,lamp,cellPixels,immersed,inVapour,habitatTime,referenceDistance;
    uniform vec3 starPosition,practicalPosition;
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    ${Te}
    ${Ve}
    ${wt}
    uniform vec4 tissuePulse;
    uniform sampler2D toolShadow;
    uniform mat4 toolShadowMatrix;
    uniform float toolInFront;
    void main(){
      vec3 data=texture2D(surface,q).rgb;
      float opacity=data.g;
      if (cellPixels>0.) opacity=1.; // The voxel mesh itself defines coverage and depth.
      if(opacity<.004)discard;
      vec2 lookUV=q;
      float dyeCoverage=1., lidCoverage=0.;
      vec2 lidUV=q;
      for(int eye=0;eye<3;eye++){
        vec4 slot=eyeSlots[eye];
        vec2 d=(q-slot.xy)/max(slot.zw,vec2(.0001));
        float weight=1.-smoothstep(.07,1.,dot(d,d));
        dyeCoverage=min(dyeCoverage,smoothstep(.72,1.4,dot(d,d)));
        lookUV-=gaze*slot.zw*.25*weight;
        if(slot.z>0. && eyelid>.001) {
          float radius=sqrt(max(0.,1.-d.x*d.x));
          float edge=radius*(1.-2.*eyelid);
          float lid=(1.-smoothstep(.86,1.08,dot(d,d)))*smoothstep(edge-.10,edge+.08,d.y);
          if(lid>lidCoverage) {
            lidCoverage=lid;
            lidUV=vec2(q.x,slot.y+slot.w*(radius+.28+.23*(d.y-edge)));
          }
        }
      }
      vec4 opening=apertureSetback>0. ? apertureAt(q) : vec4(0.);
      vec2 parallax=vec2(0.);
      if(opening.b>.001 && facet.z>.5) {
        vec3 observer=normalize(cameraPosition-worldPoint);
        vec2 tangent=vec2(dot(observer,localAxes[0]),dot(observer,localAxes[1]))
                    /max(.45,dot(observer,localAxes[2]));
        vec2 reference=-(anchor+(q-.5)*sheet)/referenceDistance;
        parallax=reference-tangent;

        // The photographed receiver continues behind the rim. Use its own
        // pigment only while the lookup still lies inside this opening.
        vec2 shift=parallax*(.52*apertureSetback*relief)/sheet;
        float guard=apertureAt(lookUV+1.35*shift).b;
        lookUV+=shift*opening.b*smoothstep(.35,.99,guard);
      }
      vec3 pigment=texture2D(ink,lookUV).rgb;
      if (cellPixels>1.) {
        vec2 cellUV=texel*cellPixels;
        vec2 centre=(floor(lookUV/cellUV)+.5)*cellUV;
        pigment=mix(pigment,textureLod(ink,centre,log2(cellPixels)*.8).rgb,.50);
      }
      if(lidCoverage>0.) pigment=mix(pigment,texture2D(ink,lidUV).rgb,lidCoverage);
      vec3 material=texture2D(finish,q).rgb;
      if(opening.b>.001) {
        // The overhanging lip shelters the inner tissue. Probe the actual
        // height toward the upper key so the narrow and wide ends shade independently.
        vec2 keyStep=vec2(-.008*sheet.y/sheet.x,.011);
        float wall=plateDepth(q+keyStep)-data.r;
        pigment*=1.-.23*opening.b*smoothstep(.04,.18,wall);
      }
      pigment=applyFactionPigment(pigment,material,dyeCoverage);
      vec2 stepUV=texel*max(5.,cellPixels);
      float right=plateDepth(q+vec2(stepUV.x,0.));
      float left=plateDepth(q-vec2(stepUV.x,0.));
      float up=plateDepth(q+vec2(0.,stepUV.y));
      float down=plateDepth(q-vec2(0.,stepUV.y));
      vec2 slope=relief*vec2(right-left,up-down)/(2.*stepUV*sheet);
      vec3 n=normalize(localAxes*vec3(-clamp(slope,vec2(-2.2),vec2(2.2)),1.));
      if(cellPixels>0.) {
        float weight=facet.z>.5 ? .10 : mix(.47,.67,cellPixels/8.);
        n=normalize(mix(n,normalize(localAxes*facet),weight));
      }
      vec3 viewDir=normalize(cameraPosition-worldPoint);
      vec3 stellar=normalize(starPosition-worldPoint), fixture=normalize(practicalPosition-worldPoint);
      float facing=max(.0,dot(n,viewDir)), dockDiffuse=max(0.,dot(n,fixture));
      float fresnel=pow(1.-facing,2.7), rim=max(.0,dot(stellar,n));
      vec3 balance=vec3(.85,.89,.95)+vec3(.18,.115,.045)*max(0.,dot(n,normalize(vec3(-.72,.44,.55))));
      float spec=pow(max(0.,dot(n,normalize(fixture+viewDir))),mix(19.,69.,data.b));
      float edge=max(0.,opacity-texture2D(surface,q+texel*vec2(-2.4,1.3)).g);
      vec3 light=pigment*balance + pigment*vec3(.26,.17,.08)*(rim+edge*.65)
        + vec3(.16,.095,.044)*(fresnel*rim+.23*edge);
      light+=lamp*(pigment*vec3(.18,.40,.62)*(.11+.93*dockDiffuse)
        +vec3(.22,.37,.45)*data.b*spec);
      if(cellPixels>0. && facet.z<.5) light*=mix(.89,.73,cellPixels/8.);
      // A moving off-camera practical. Its beam falls locally across the relief.
      vec3 local=(worldPoint-vec3(anchor,0.))/sheet.y;
      vec3 toSource=contextSource-local;
      vec3 emitter=normalize(toSource);
      float across=(local.x*.99+local.y*.16)-contextBand.x;
      float beam=exp(-across*across/(contextBand.y*contextBand.y+.0001));
      float exposure=contextBand.z*beam/(.7+dot(toSource,toSource));
      float finishMask=material.b;
      float hard=smoothstep(.15,.83,finishMask);
      vec3 halfVector=normalize(emitter+viewDir);
      float nh=max(0.,dot(n,halfVector));
      float highlight=pow(nh,mix(9.,80.,hard))*mix(.008,.44,hard)
        +pow(nh,mix(37.,230.,hard))*hard*data.b*.54;
      float wrap=max(0.,(dot(n,emitter)+.14)/1.14);
      light+=contextColor*exposure*(pigment*(.08+.55*wrap)+highlight);
      if (immersed>.5) {
        // Filter coverage, not the silhouette itself. Thin extremities receive
        // less scattered light and keep the contrast of the underlying material.
        float coverage=textureLod(surface,q,4.5).g;
        float waterWeight=mix(.18,1.,smoothstep(.42,.93,coverage));
        float sunlight=focusedSun(mediumPoint,.45);
        float neighbourhood=focusedSun(mediumPoint,3.8);
        float crest=max(0.,sunlight-.68*neighbourhood-.22);
        float incidence=clamp(.24+.87*dot(n,waterKey),.09,1.);
        float window=overheadLight(surfaceFootprint(mediumPoint));
        float depthBelowSurface=clamp(.70-mediumPoint.y,0.,1.3);
        light*=exp(-depthBelowSurface*vec3(.63,.39,.29))*(.81+.16*incidence);
        // Concentrate the extra exposure on the caustic ridges. Recessed
        // tissue sits in the shade of its shell while exposed plates catch the key.
        float glint=crest/(1.+.23*crest);
        float receiver=incidence*(.63+.69*window)*(1.-.76*opening.b);
        vec3 sunResponse=pigment*vec3(1.18,1.42,1.44)
          +vec3(.078,.135,.15)*(.53+.47*finishMask);
        light+=waterWeight*glint*receiver*sunResponse;
        WaterColumn water=throughWater();
        light=light*water.transmission+waterWeight*water.light;
        // Apply both optical layers inside the original portrait coverage.
        // Deep bubbles can show through translucent tissue, near bubbles catch the key.
        vec2 screen=.5+.5*mediumClip.xy/mediumClip.z;
        vec2 atlasUV=vec2(.5*screen.x,screen.y);
        float bubbleLight=.76*mix(.45,1.,waterWeight);
        vec4 back=bubbleLight*texture2D(bubbleLayers,atlasUV);
        vec4 front=bubbleLight*texture2D(bubbleLayers,atlasUV+vec2(.5,0.));
        float transmission=1.-opacity;
        light=light*(1.-back.a*transmission)+back.rgb*transmission;
        light=light*(1.-front.a)+front.rgb;
      }
      if (inVapour>.5) {
        vec4 gas=throughSpice();
        light=light*gas.a+gas.rgb;
      }
      if(toolInFront>.5) {
        vec2 shadowUV=(toolShadowMatrix*vec4(mediumPoint,1.)).xy*.5+.5;
        float obstruction=textureLod(toolShadow,shadowUV,2.15).r;
        light*=1.-obstruction*vec3(.37,.32,.28);
      }
      // Some busts were photographed with a shoulder crossing the plate edge.
      // Feather only rows cut by the original frame, leaving complete outlines crisp.
      float margin=min(q.x,1.-q.x);
      if (margin<.055) {
        float edgeInk=textureLod(surface,vec2(step(.5,q.x),q.y),3.).g;
        opacity*=mix(1.,smoothstep(0.,.055,margin),smoothstep(.025,.55,edgeInk));
        if (opacity<.004) discard;
      }
      gl_FragColor=vec4(light,opacity);
      #include <colorspace_fragment>
    }`}),o=new B(new ee(1,1,160,216),r),d=new $({uniforms:e,transparent:!0,vertexShader:Ft,fragmentShader:r.fragmentShader,toneMapped:!1}),i=new ne,l=new B(i,d);o.frustumCulled=l.frustumCulled=!1,l.visible=!1;let s,c;const p=St(e),u=new E().add(o,l),w=new E().add(u,p);let v,h,M=0,x=!1,y=!1,k,z,m;function b(){return k??=gt().then(n=>{if(y){ie(n);return}z=n,x&&a()}).catch(n=>{k=void 0,console.error("Could not load zero-g hardware",n)})}return{mesh:w,uniforms:e,loadTools:b,prepareMedium(n,g){x&&(z&&(m=vt(z,n,t),z=void 0,w.add(m.group),e.toolShadow.value=m.texture,e.toolShadowMatrix.value=m.shadowMatrix),m&&(e.toolInFront.value=Number(m.draw(e.habitatTime.value,M,e.sheet.value.y,w.quaternion,e.contextBand.value,e.contextColor.value)))),h?.mesh.visible&&h.capture(n,g,o.visible?o:l),e.immersed.value&&(s??=yt(e.habitatTime),e.waterFocus.value=s.texture,s.render(n),c??=Pt(e),e.bubbleLayers.value=c.texture,c.render(n,g,w))},setVapour(n,g){const[f,S]=bt(n,g);e.vapourShadow.value.fromArray(f),e.vapourLight.value.fromArray(S)},setHabitat(n,g){p.visible=n==="spice",u.visible=n!=="cryo",n==="voltaic"&&!v&&(v=Tt(e.sheet,e.habitatTime),w.add(v.mesh)),v&&(v.mesh.visible=n==="voltaic"),n==="cryo"&&!h&&(h=At(e.sheet,a),w.add(h.mesh)),h&&(h.mesh.visible=n==="cryo"),M=g,m?.restart(),x=n==="microgravity",e.toolInFront.value=0,m&&(m.group.visible=!1),x&&!m&&!z&&b(),n==="spice"&&(e.spiceField.value??=kt()),e.immersed.value=+(n==="water"),e.inVapour.value=+(n==="spice")},setFactionColor(n,g,f){if(!n){e.dyeStrength.value.set(0,0);return}e.dyeColor.value.set(n),e.pigmentSurface.value=Vt[f],e.dyeStrength.value.fromArray(Bt(g,f))},smooth(){o.visible=!0,l.visible=!1,e.cellPixels.value=0,l.geometry=i},voxel(n,g,f){e.cellPixels.value=n,e.voxelMidpoint.value=f,l.geometry=g,o.visible=!1,l.visible=!0},dispose(){y=!0,m?.dispose(),z&&ie(z),Ue(p),h?.dispose(),v?.dispose(),s?.dispose(),c?.dispose(),e.spiceField.value?.dispose(),o.geometry.dispose(),r.dispose(),d.dispose(),i.dispose()},set(n,g){const f=n.bodyRect??[0,0,1,1];e.neckUV.value.set(f[0]+g[0]*f[2],f[1]+g[1]*f[3]);for(const[S,P]of e.eyeSlots.value.entries())P.fromArray(n.eyes[S]??[-2,-2,.001,.001]);e.ink.value=n.ink,e.surface.value=n.surface,e.finish.value=n.finish,e.apertureMap.value=n.aperture.map,e.apertureRect.value.fromArray(n.aperture.rect),e.apertureSetback.value=n.aperture.setback,e.texel.value.set(1/n.width,1/n.height)}}}export{oa as a,ze as b,sa as c,jt as d,aa as e,ce as f,ia as g,Pe as h,ut as i,ta as j,Ut as k,na as l,la as m,pt as o,ht as p,ra as t};
