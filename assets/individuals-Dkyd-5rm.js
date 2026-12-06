import{b as ce}from"./fieldGuide-CU2OtKFo.js";import{I as ke,M as B,aw as Ke,G as E,$ as ee,c as Ye,C as Y,O as Ne,a8 as j,W as te,aC as He,aD as je,t as Qe,az as Se,Y as Xe,a1 as ge,a7 as ye,ap as Me,V as F,p as A,r as O,s as de,q as Q,aE as Je,P as ae,S as $,a9 as Ze,A as et,ai as tt,w as at,aF as rt,aA as ot,b as I,ab as ue,F as ze,aq as it,l as pe,D as st,aG as Pe,a6 as _,ac as nt,ae as xe,m as lt}from"./three-yVuF7QFE.js";import{G as ct}from"./GLTFLoader-GNa6uJpq.js";import{R as dt}from"./RoomEnvironment-BGwkIJ6B.js";import{h as Ae,r as re}from"./random-fbURcrJ2.js";import"./portraitFamilies-hvDLwKiZ.js";const ut={wrap:[0,103.5,144,76.5],scutes:[0,103.5,144,76.5]},pt={wrap:[9,98.5,135,81.5],scutes:[9,98.5,135,81.5]},ft={wrap:[0,112.75,144,67.25],scutes:[0,112.75,144,67.25]},mt={wrap:[0,112.25,144,67.75],scutes:[0,112.25,144,67.75],open:[7,-1,131.25,111],closed:[7,-1,131.25,111]},ht={"fan-veil":{wrap:[1.25,105.5,142,74.5],scutes:[1.25,105.5,142,74.5]},"pleat-cowl":{wrap:[.75,99.5,143,80.5],scutes:[.75,99.5,143,80.5],open:[2,1,140,128],closed:[2,1,140,128]},"silk-gorge":{wrap:[2.5,102.25,138.5,77.75],scutes:[2.5,102.25,138.5,77.75],open:[30,-4,75,148],closed:[30,-4,75,148]},"enamel-legate":{wrap:[0,73.25,144,106.75],scutes:[0,73.25,144,106.75],open:[27,-6,68,95],closed:[27,-6,68,95]},"forge-steward":{wrap:[0,75,144,105],scutes:[0,75,144,105],open:[0,0,125.25,88],closed:[0,0,125.25,88]},"reed-cantor":{wrap:[3,103.75,136.75,76.25],scutes:[3,103.75,136.75,76.25],open:[23,-4,67,111],closed:[23,-4,67,111]},"ivory-cantor":{wrap:[1.5,106.25,141,72.75],scutes:[1.5,106.25,141,72.75]},"opal-chamber":{wrap:[13.25,137.25,114.75,42.75],scutes:[13.25,137.25,114.75,42.75]},idrostato:ut,carapace:pt,"slate-valves":{wrap:[2,112.25,142,67.75],scutes:[2,112.25,142,67.75]},"segmented-copper":{wrap:[0,84,144,96],scutes:[0,84,144,96]},fibroso:ft,"valved-ivory":{wrap:[0,105.25,144,74.75],scutes:[0,105.25,144,74.75]},underfur:mt,"pearl-arc":{wrap:[0,128.25,144,51.75],scutes:[0,128.25,144,51.75],open:[1,2,141,124],closed:[1,2,141,124]},"smoky-amber":{wrap:[0,119.5,144,60.5],scutes:[0,119.5,144,60.5],open:[5,-2,137,122],closed:[5,-2,137,122]}},Ce={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},De={none:"Uncovered",open:"Open",closed:"Closed"},Te={outfit:"native",helmet:"none"},X=ht;function vt(t){return{outfit:!!X[t],helmet:!!X[t]?.open}}function Fe(t,a,e){const r=X[t];return{outfit:r&&a&&Object.hasOwn(Ce,a)?a:"native",helmet:r?.open&&e&&Object.hasOwn(De,e)?e:"none"}}function ca(t,a){const e=["native","native","native","wrap","scutes"][a%5],r=ce.get(t);return r?.find(o=>o.outfit===e&&o.helmet==="none")??r?.[a%r.length]??Te}function da(t,a,e=!1){const r=(c,n)=>{const i=document.createElement("label");i.append(c+" ");const p=document.createElement("select");p.setAttribute("aria-label",c);for(const[d,m]of Object.entries(n))p.add(new Option(m,d));return i.append(p),t.append(i),{label:i,select:p}},o=r("Dress",Ce),s=r("Helmet",De);let u="";return o.select.onchange=s.select.onchange=()=>a(Fe(u,o.select.value,s.select.value)),(c,n)=>{u=c;const i=vt(c),p=e?ce.get(c):void 0;for(const d of o.select.options)d.hidden=d.disabled=!!p&&!p.some(m=>m.outfit===d.value&&m.helmet===n.helmet);for(const d of s.select.options)d.hidden=d.disabled=!!p&&!p.some(m=>m.helmet===d.value&&m.outfit===n.outfit);return o.label.hidden=!i.outfit||Array.from(o.select.options).filter(d=>!d.disabled).length<2,s.label.hidden=!i.helmet||Array.from(s.select.options).filter(d=>!d.disabled).length<2,t.hidden=o.label.hidden&&s.label.hidden,o.select.value=n.outfit,s.select.value=n.helmet,!t.hidden}}async function gt(t,a,e){const r=Fe(a,e.outfit,e.helmet),o=[];if(r.outfit!=="native"&&o.push(r.outfit),r.helmet!=="none"&&o.push(r.helmet),!o.length)return t;const s=await Promise.all(o.map(async v=>{const M=new Image;return M.src="./assets/contact-relief/tailored/"+a+"-"+v+".webp",await M.decode(),{image:M,rect:X[a][v]}})),u=t.width/144,c=t.height/180,n=Math.floor(Math.min(0,...s.map(({rect:v})=>v[0]*u))),i=Math.floor(Math.min(0,...s.map(({rect:v})=>v[1]*c))),p=Math.ceil(Math.max(t.width,...s.map(({rect:v})=>(v[0]+v[2])*u)))-n,d=t.height-i,m=[t.ink,t.surface,t.finish],[g,b,S]=m.map((v,M)=>{const P=document.createElement("canvas");P.width=p,P.height=d;const C=P.getContext("2d");C.fillRect(0,0,p,d),C.drawImage(v.image,-n,-i,t.width,t.height);for(const{image:G,rect:[D,T,W,V]}of s){const U=G.height/3;C.drawImage(G,0,M*U,G.width,U,D*u-n,T*c-i,W*u,V*c)}const R=new ke(P);return R.colorSpace=v.colorSpace,R.anisotropy=v.anisotropy,R}),f=t.width/p,x=t.height/d,k=-n/p,z=r.helmet==="closed"?[]:t.eyes.map(([v,M,P,C])=>[k+v*f,M*x,P*f,C*x]),[h,w,l,y]=t.aperture.rect;return m.forEach(v=>v.dispose()),{...t,ink:g,surface:b,finish:S,eyes:z,width:p,height:d,helmeted:r.helmet!=="none",bodyRect:[k,0,f,x],aperture:{...t.aperture,rect:[k+h*f,w*x,l*f,y*x],setback:r.helmet==="closed"?0:t.aperture.setback}}}const J=74,Z=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function yt(t){const a=A.euclideanModulo(t,J);return Z.find(e=>a>=e.start&&a<e.start+e.duration)}function xt(t){const a=t==="bolt"?"prism":t;return Z.find(e=>e.id===a)??Z[0]}function ua(t,a){if(a!==void 0)return(a>>>0)/4294967296*J;const e=xt(t);return e.start+e.duration*.5}function ne(t){const a=new Set,e=new Set,r=new Set;t.traverse(o=>{if(o instanceof B){a.add(o.geometry);for(const s of Array.isArray(o.material)?o.material:[o.material]){e.add(s);for(const u of Object.values(s))u instanceof Ke&&!u.isRenderTargetTexture&&r.add(u)}}}),a.forEach(o=>o.dispose()),e.forEach(o=>o.dispose()),r.forEach(o=>o.dispose())}function bt(t,a,e){const r=new E,o=new E,s=new ee,u=new Ye({color:16777215,toneMapped:!1});s.background=new Y(0),s.overrideMaterial=u;const c=new Ne(-1,1,1,-1,.1,5);c.position.set(-.83,1.02,2.4),c.lookAt(0,0,0),c.updateMatrixWorld();const n=new j,i=new j,p=new te(256,256,{minFilter:He,generateMipmaps:!0,depthBuffer:!1}),d=new dt;d.traverse(h=>{h instanceof B&&(h.material instanceof je?(h.material.emissive.set(h.position.x<0?16763803:13491949),h.material.emissiveIntensity*=h.position.z>10?.24:.54):h.material instanceof Qe&&h.material.color.set(h.material.side===Se?10988976:5265245))});const m=new Xe(a),g=m.fromScene(d,.025);m.dispose(),d.dispose(),t.traverse(h=>{if(!(h instanceof B))return;const w=h.material;w.envMap=g.texture,w.envMapIntensity=.92});const b=new ge(16770758,1.45);b.position.copy(c.position);const S=new ge(13690879,0);S.position.set(1,.3,1.3),r.add(o,b,b.target,S,S.target);const f=new E;s.add(f);const x=Z.map(h=>{const w=t.getObjectByName(h.id);o.add(w);const l=w.clone(!0);return f.add(l),{pass:h,item:w,silhouette:l,spin:new F(...h.spin).normalize(),base:new ye().setFromEuler(new Me(...h.orientation))}}),k=new ye;let z;return{group:r,shadowMatrix:n,texture:p.texture,restart(){z=void 0},draw(h,w,l,y,v,M){z??=h;const P=h-z+w,C=yt(P);if(r.visible=!!C,!C)return!1;const R=(A.euclideanModulo(P,J)-C.start)/C.duration;r.quaternion.copy(y).invert(),r.scale.setScalar(l);for(const{pass:D,item:T,silhouette:W,spin:V,base:U}of x){if(T.visible=W.visible=D===C,!T.visible)continue;T.position.set(A.lerp(D.from[0],D.to[0],R),A.lerp(D.from[1],D.to[1],R),A.lerp(D.from[2],D.to[2],R)),T.scale.setScalar(D.size),e&&(T.scale.x*=-1),k.setFromAxisAngle(V,(R-.4)*D.duration*D.rate+Math.floor(P/J)*.61),T.quaternion.copy(k).multiply(U),T.updateMatrix(),W.matrixAutoUpdate=!1,W.matrix.copy(T.matrix),W.matrixWorldNeedsUpdate=!0;const L=(T.position.x+.16*T.position.y-v.x)/Math.max(.06,v.y);S.color.setRGB(M.x,M.y,M.z),S.intensity=2.2*v.z*Math.exp(-L*L)}n.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.makeRotationFromQuaternion(y));const G=a.getRenderTarget();return a.setRenderTarget(p),a.render(s,c),a.setRenderTarget(G),!0},dispose(){ne(o),u.dispose(),p.dispose(),g.dispose()}}}async function wt(){return(await new ct().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const Ve=`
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
`;function kt(t){const e=new te(256,256,{wrapS:Q,wrapT:Q,minFilter:de,magFilter:O,generateMipmaps:!0,depthBuffer:!1}),r=new ee;r.background=new Y(0);const o=new Je,s=new ae(1,1,112,112),u=new $({uniforms:{habitatTime:t},depthWrite:!1,depthTest:!1,transparent:!0,blending:et,side:Ze,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${Ve}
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
      }`}),c=new tt(s,u,3);return c.frustumCulled=!1,r.add(c),{texture:e.texture,render(n){const i=n.getRenderTarget();n.setRenderTarget(e),n.render(r,o),n.setRenderTarget(i)},dispose(){e.dispose(),s.dispose(),c.dispose(),u.dispose()}}}const Re=`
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
`,St=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,Mt=`
  ${St}
  ${Re}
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
`,Ue=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,fe=`
  ${Ue}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,Be=`
  ${Ue}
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

`,be=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function zt(t,a){return be[Ae(t+"|atmosphere colour|"+a)%be.length]}function Pt(){const a=new Float32Array(262144),e=re(19481);for(const[o,s]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const u=Float32Array.from({length:o**3},e),c=64/o,n=o-1,i=(m,g,b)=>u[((b&n)*o+(g&n))*o+(m&n)],p=Array.from({length:c},(m,g)=>{const b=g/c;return b*b*(3-2*b)});let d=0;for(let m=0;m<64;m++){const g=Math.floor(m/c),b=p[m%c];for(let S=0;S<64;S++){const f=Math.floor(S/c),x=p[S%c];for(let k=0;k<o;k++){const z=A.lerp(A.lerp(i(k,f,g),i(k,f+1,g),x),A.lerp(i(k,f,g+1),i(k,f+1,g+1),x),b),h=A.lerp(A.lerp(i(k+1,f,g),i(k+1,f+1,g),x),A.lerp(i(k+1,f,g+1),i(k+1,f+1,g+1),x),b);for(const w of p)a[d++]+=s*A.lerp(z,h,w)}}}}const r=new rt(Uint8Array.from(a,o=>Math.round(o*255)),64,64,64);return r.format=ot,r.wrapS=r.wrapT=r.wrapR=Q,r.minFilter=r.magFilter=O,r.needsUpdate=!0,r}const Le=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,Ie=`
  ${Le}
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
`;function At(t){const a=new $({uniforms:t,side:Se,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${fe}
      ${Le}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${Be}
      ${Ie}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),e=new B(new at,a);e.renderOrder=-2,e.frustumCulled=!1;const r=new E().add(e);return r.visible=!1,r}const Ge=`
  uniform float immersed, habitatTime;
  ${Ve}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Ct(t){const a=new ue;return a.setAttribute("position",new ze([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("path",new it(new Float32Array(t.flat()),4)),a.instanceCount=t.length,a}function Dt(t){const a=re(t?7229:3943),e=t?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],r=[];for(const[o,s]of e){const u=a()*6.28,c=12+Math.floor(a()*6);for(let n=0;n<c;n++){const i=n===0,p=i?.0082+a()*.0016:.0027+.0048*a()**1.25,d=(a()+a()-1)*.077,m=i?0:.1+a()*.68;r.push([o+d,s+m,p*(t?1:.82),u])}}return r}function Tt(t){const a=new ee,e=new E;e.matrixAutoUpdate=!1,a.add(e);for(const u of[!1,!0]){const c=Ct(Dt(u)),n=new $({uniforms:{...t,nearBubble:{value:Number(u)}},transparent:!0,depthWrite:!1,depthTest:!u,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${Re}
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
        }`}),i=new B(c,n);i.renderOrder=u?2:-2,i.frustumCulled=!1,e.add(i)}const r=new te(2,1,{depthBuffer:!1,minFilter:O,magFilter:O}),o=new I,s=new Y;return{texture:r.texture,render(u,c,n){u.getDrawingBufferSize(o);const i=Math.min(1,u.capabilities.maxTextureSize/(2*o.x));r.setSize(2*Math.max(1,Math.round(o.x*i)),Math.max(1,Math.round(o.y*i))),n.updateWorldMatrix(!0,!1),e.matrix.copy(n.matrixWorld),e.matrixWorldNeedsUpdate=!0;const p=u.getRenderTarget(),d=u.getClearAlpha();u.getClearColor(s),u.setRenderTarget(r),u.setClearColor(0,0),u.render(a,c),u.setRenderTarget(p),u.setClearColor(s,d)},dispose(){We(e),r.dispose()}}}function We(t){for(const a of t.children)a.geometry.dispose(),a.material.dispose()}const Ft=""+new URL("rime-DvrTksXT.webp",import.meta.url).href;function Vt(t,a){const e=new pe().load(Ft,a),r=new te(1,1),o=new ee,s=new I,u=new Y,c=new ae(1,1),n=new $({uniforms:{sheet:t,ice:{value:e},sitter:{value:r.texture}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),i=new B(c,n);i.frustumCulled=i.matrixAutoUpdate=!1,o.add(i);const p=new B(c,n);return p.frustumCulled=!1,p.renderOrder=3,{mesh:p,capture(d,m,g){d.getDrawingBufferSize(s);const b=Math.min(1,1100/Math.max(s.x,s.y));r.setSize(Math.max(1,Math.round(s.x*b)),Math.max(1,Math.round(s.y*b))),g.updateWorldMatrix(!0,!1),i.geometry=g.geometry,i.material=g.material,i.matrix.copy(g.matrixWorld),i.matrixWorldNeedsUpdate=!0;const S=d.getRenderTarget(),f=d.getClearAlpha(),x=d.autoClear;d.getClearColor(u);try{d.setRenderTarget(r),d.setClearColor(0,0),d.autoClear=!0,d.render(o,m)}finally{d.autoClear=x,d.setRenderTarget(S),d.setClearColor(u,f)}},dispose(){r.dispose(),e.dispose(),c.dispose(),n.dispose()}}}function Rt(){const a=new Uint8Array(262144),e=re(12809);for(let o=0;o<a.length;o+=4){const s=e();a[o]=Math.round(255*Math.pow(s,12)),a[o+1]=Math.round(255*e()),a[o+2]=0,a[o+3]=255}const r=new st(a,256,256);return r.wrapS=r.wrapT=Q,r.magFilter=O,r.minFilter=de,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Ut(t,a){const e=Rt(),r=new ae(1,1),o=new $({uniforms:{sheet:t,habitatTime:a,grains:{value:e}},transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),s=new B(r,o);return s.frustumCulled=!1,s.renderOrder=2,{mesh:s,dispose(){e.dispose(),r.dispose(),o.dispose()}}}const ie=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function pa(t,a){const e=re(Ae(t)),r=(V,U)=>V+(U-V)*e(),o=new Pe,s=new F,u=new F,c=new I,n=a.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[a.flight]:0,i=a.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6,braid:7}[a.tissue]:0,p=new _(i,0,0,0),d=new F(...a.hinge??[0,0,0]);let m=0,g=r(2,4.2);const b=new Me(0,0,0,"YXZ"),S=new j,f=r(4.5,5.6)*a.pace;let x=0,k=a.firstGesture,z=.85*a.pace,h=0,w=0,l=0,y=1,v=0,M=0,P=0,C=-4,R=0;function G(){h=r(.66,1.04)*a.pace,w=r(.48,1.12)*a.pace,l=r(1.02,1.47)*a.pace,y=r(.87,1.12)}G();function D(V){return V<0?0:V<h?A.smootherstep(V,0,h):1-A.smootherstep(V-h-w,0,l)}function T(V){if(x+=V,i>=6){p.y=x/a.pace;return}x>z+h+w+l+.22&&(z=x+r(2.4,4.7)*a.pace,++R%2===0&&(M=v,P=P>0?-.016:.016,C=x+.55),k=(k+1+Math.floor(e()*(ie.length-1)))%ie.length,G());const U=x-z,L=ie[k];v=A.lerp(M,P,A.smootherstep(x-C,0,1.85*a.pace));const N=D(U)*y,me=D(U+.18)*y;c.set(L.yaw/10*me,-L.pitch/7*me);const he=D(U-.18)*y,oe=.5-.5*Math.cos(x*Math.PI*2/f),q=x*2*Math.PI/f;p.y=q,p.z=oe,p.w=N;const K=x-g;if(m=K<0?0:K<.12?A.smootherstep(K,0,.12):1-A.smootherstep(K,.15,.34),K>=.34&&(g=x+r(3.8,8.3)*a.pace),n){const ve=n===2?.018:.019;u.set(Math.sin(q*.58)*ve*.55,Math.sin(q)*ve,Math.sin(q*.78))}const $e=n===4?4.2*Math.sin(q*.71):0,_e=n===5?7.5*Math.sin(q*.56):0,Oe=n===3?3.8*Math.sin(q*.64):0;b.set(A.degToRad(L.pitch*N+Oe),A.degToRad(L.yaw*N+v*130+_e),A.degToRad(L.roll*N+$e)),o.setFromMatrix4(S.makeRotationFromEuler(b)),s.set(L.travel*he+v,a.servo?0:.0029*oe,(a.servo?0:.007*oe)+.008*he)}const W=a.tissue==="braid"?{yaw:.0768,pitch:.0256}:void 0;return{head:o,chest:s,gaze:c,drift:u,flight:n,pulse:p,hinge:d,hoverAngles:W,get blink(){return a.servo||n>=3?0:m},advance:T}}const qe=`
  uniform vec2 neckUV;
  uniform mat3 headTurn;
  uniform vec3 chestShift,airDrift,hinge;
  uniform vec4 tissuePulse;
  uniform float flightMode;
  vec2 turnInPlane(vec2 offset, float angle) {
    float c=cos(angle), s=sin(angle);
    return vec2(c*offset.x-s*offset.y,s*offset.x+c*offset.y);
  }
  vec2 freeBraidTip(vec2 uv, vec2 root, vec2 tip, float angle) {
    vec2 offset=(uv-root)*sheet;
    vec2 span=(tip-root)*sheet;
    float along=dot(offset,span)/dot(span,span);
    float side=length(offset-span*along)/sheet.y;
    float weight=smoothstep(.04,.84,along)*(1.-smoothstep(.043,.092,side));
    return turnInPlane(offset,angle*weight)-offset;
  }
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
    if(tissuePulse.x==7.) {
      float t=tissuePulse.y;
      float onset=smoothstep(0.,1.4,t);
      // The three free ends start at different crossings. Below them all weights are zero.
      p.xy+=freeBraidTip(uv,vec2(.45,.69),vec2(.34,.92),onset*.074*sin(.69*t));
      p.xy+=freeBraidTip(uv,vec2(.55,.63),vec2(.80,.75),onset*.093*sin(.84*t+.87));
      p.xy+=freeBraidTip(uv,vec2(.35,.38),vec2(.17,.50),onset*.096*sin(.59*t+2.6));
      axes=mat3(modelMatrix);
      return;
    }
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
  }`;async function fa(t,a){const e=await createImageBitmap(t.surface.image),r=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const o=await new Promise((c,n)=>{r.onmessage=({data:i})=>i.error?n(new Error(i.error)):c(i),r.onerror=i=>n(new Error(i.message)),r.postMessage({bitmap:e,cell:a,depthPixels:t.depthPixels},[e])}),s=new ue;s.setAttribute("position",new ze([0,0,0,1,0,0,1,1,0,0,1,0],3)),s.setIndex([0,1,2,0,2,3]);const u=new nt(new Uint16Array(o.faces,0,o.count*6),6);return s.setAttribute("cornerA",new xe(u,3,0,!1)),s.setAttribute("cornerB",new xe(u,3,3,!1)),s.instanceCount=o.count,{geometry:s,midpoint:o.midpoint}}finally{r.terminate()}}const Bt=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${qe}
  ${Ge}
  ${fe}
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
  }`,Ee=[{id:"forked-rostrum",label:"Forked rostrum",role:"Port Liaison",form:"Leathery skin · Paired rostral lobes",site:"Veil Anchorage",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.18},neck:[.49,.29],eyes:[]},{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft fan",role:"Sounding Witness",form:"Branching rhizome · Fork-veined fans",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.59,.52],eyes:[]},{id:"sillweft-ampulla",label:"Sillweft spire",role:"Relay Listener",form:"Jointed stem · Whorled blades",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:0,pace:1.24,tissue:"tendril"},neck:[.64,.54],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Lt={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},It={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},Gt=t=>It[t]??"skin",se=[[.44,.95],[.94,.39],[.8,.76]];function Wt(t,a){const e=se[(t>>>0)%se.length];return a==="gasCell"?[.86+.14*e[0],0]:a==="visor"?se[0]:e}const qt=`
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
`,Et={label:"Ciliated bell",rect:[0,0,1,1]},$t={label:"Woven cleft",rect:[.1675,.623,.645,.221]},_t={label:"Hinged visor",rect:[.08,.53,.635,.136]},Ot={label:"Ciliated sensory rim",rect:[0,0,1,1]},Kt={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},Yt={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},Nt={"whole-portrait":{label:"Native tissue",rect:[0,0,1,1]},"forked-rostrum":{label:"Native tissue",rect:[0,0,1,1]},"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Fan lamina",rect:[0,0,1,1]},"sillweft-ampulla":{label:"Whorled stem",rect:[0,0,1,1]},"vaulted-orbit":{label:"Recesses behind the orbital arches",rect:[.115,.596,.4075,.081]},"cantilever-cheek":{label:"Eye below the near ridge",rect:[.3725,.6990000000000001,.08875,.047]},"sensory-arch":{label:"Amber eye row",rect:[0,0,1,1]},"tide-comb":{label:"Pale sensory fringe",rect:[0,0,1,1]},"braided-colony":{label:"Three fluted openings",rect:[0,0,1,1]},"folding-relay":{label:"Paired optical slits",rect:[0,0,1,1]},tideglass:Et,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:$t,carapace:_t,aerostato:Ot,idrostato:Kt,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Yt,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},Ht="./assets/contact-relief/apertures/";async function jt(t){const a=Nt[t];if(!a)throw new Error("Missing portrait aperture: "+t);const r=await new pe().loadAsync(Ht+t+".png");await r.image.decode();const o=a.rect[2]===1?0:["carapace","slate-valves"].includes(t)?.19:["valved-ivory","segmented-copper","fibroso"].includes(t)?.13:.078;return{map:r,setback:o,...a}}function Qt(t,a){if(!a.setback)return;const{width:e,height:r}=t.canvas,[o,s,u,c]=a.rect,n=Math.round(o*e),i=Math.round((1-s-c)*r),p=Math.round(u*e),d=Math.round(c*r),m=document.createElement("canvas");m.width=p,m.height=d;const g=m.getContext("2d");g.drawImage(a.map.image,0,0,p,d);const b=g.getImageData(0,0,p,d).data,S=t.getImageData(n,i,p,d),f=p+1,x=new Uint32Array(f*(d+1));for(let w=0;w<d;w++){let l=0;for(let y=0;y<p;y++)l+=b[4*(w*p+y)+2],x[(w+1)*f+y+1]=x[w*f+y+1]+l}function k(w,l,y){const v=Math.max(0,w-y),M=Math.max(0,l-y),P=Math.min(d,l+y+1),C=Math.min(p,w+y+1);return(x[P*f+C]-x[M*f+C]-x[P*f+v]+x[M*f+v])/(255*(2*y+1)**2)}const z=Math.max(1,Math.round(r*.002)),h=Math.max(2,Math.round(r*.008));for(let w=0;w<d;w++)for(let l=0;l<p;l++){const y=4*(w*p+l),v=.55*b[y+2]/255+.45*k(l,w,z),M=k(l,w,h),P=.52*(1-v)*M-v*(.39+.61*M);S.data[y]+=255*a.setback*P}t.putImageData(S,n,i)}const we=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,H={"sensory-arch":{id:"sensory-arch",label:"Sensory arch",role:"Signal Observer",light:"berth",site:"Splice Yard",form:"Living arch · Amber eye row",dock:!0,motion:{firstGesture:0,pace:.71},neck:[.71,.3]},"braided-colony-r2":{id:"braided-colony-r2",plateId:"braided-colony",label:"Braided colony",role:"Hull Listener",light:"berth",site:"Splice Yard",form:"Sessile colony · Three sensory openings",dock:!0,motion:{firstGesture:0,pace:1,tissue:"braid"},neck:[.5,.22]},"cantilever-cheek":{id:"cantilever-cheek",label:"Cantilever cheek",role:"Yard Inspector",light:"traffic",site:"Veil Anchorage",form:"Horn ridges · Recessed eye",dock:!1,motion:{firstGesture:0,pace:1.28},neck:[.5,.29]},"vaulted-orbit":{id:"vaulted-orbit",label:"Vaulted orbit",role:"Transit Observer",light:"berth",site:"Splice Yard",form:"Orbital arches · Recessed eyes",dock:!0,motion:{firstGesture:2,pace:1.38},neck:[.51,.3]}},Xt=[H["sensory-arch"],{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]},H["braided-colony-r2"],H["cantilever-cheek"],H["vaulted-orbit"]],Jt=[...Ee,...Xt];function Zt(t){t.receiver?.dispose(),t.ink.dispose(),t.surface.dispose(),t.finish.dispose(),t.aperture.map.dispose()}const ea={"cantilever-cheek":[[.429,.722,.032,.011]],"vaulted-orbit":[[.461,.65,.037,.016],[.143,.616,.012,.013]],underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function ma({id:t,plateId:a=t,speciesId:e},r,o=Te){const s=new pe,u="./assets/contact-relief/quarter/"+a,c=t==="loom-colony"||t==="sillweft-ampulla"?"?v=fronds":"",[n,i,p,d]=await Promise.all([s.loadAsync(u+"-color.webp"+c),s.loadAsync(u+"-surface.png"+c),s.loadAsync(u+"-finish.webp"+c),jt(e?"whole-portrait":a)]);await Promise.all([n,i,p].map(f=>f.image.decode()));const m=document.createElement("canvas");m.width=i.image.width,m.height=i.image.height;const g=m.getContext("2d",{willReadFrequently:!0});g.drawImage(i.image,0,0),i.dispose(),Qt(g,d);const b=new ke(m);n.colorSpace=lt;for(const f of[n,b])f.anisotropy=r,f.magFilter=O,f.minFilter=de;const S={pigment:Gt(e??t),ink:n,surface:b,finish:p,aperture:d,eyes:e?[]:ea[t]??Ee.find(f=>f.id===t)?.eyes??[],width:n.image.width,height:n.image.height,depthPixels:Math.round(n.image.height*.24/24)*24};try{return await gt(S,t,o)}catch(f){throw Zt(S),f}}function ha(t,a=!1){const e={tissuePulse:{value:new _},hinge:{value:new F},eyelid:{value:0},gaze:{value:new I},eyeSlots:{value:[new _,new _,new _]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new _(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new Y},dyeStrength:{value:new I},pigmentSurface:{value:0},contextSource:{value:new F},contextColor:{value:new F},contextBand:{value:new F},sheet:{value:new I},anchor:{value:new I},neckUV:{value:new I},headTurn:{value:new Pe},chestShift:{value:new F},airDrift:{value:new F},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new j},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new F(.076,.02,.008)},vapourLight:{value:new F(1.14,.52,.163)},spiceFrameFade:{value:Number(a)},inVapour:{value:0},habitatTime:{value:0},texel:{value:new I},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new F},practicalPosition:{value:new F}},r=new $({uniforms:e,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${we}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${qe}
    ${Ge}
    ${fe}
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
    ${we}
    ${qt}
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
    ${Be}
    ${Ie}
    ${Mt}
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
    }`}),o=new B(new ae(1,1,160,216),r),s=new $({uniforms:e,transparent:!0,vertexShader:Bt,fragmentShader:r.fragmentShader,toneMapped:!1}),u=new ue,c=new B(u,s);o.frustumCulled=c.frustumCulled=!1,c.visible=!1;let n,i;const p=At(e),d=new E().add(o,c),m=new E().add(d,p);let g,b,S=0,f=!1,x=!1,k,z,h;function w(){return k??=wt().then(l=>{if(x){ne(l);return}z=l,f&&t()}).catch(l=>{k=void 0,console.error("Could not load zero-g hardware",l)})}return{mesh:m,uniforms:e,loadTools:w,prepareMedium(l,y){f&&(z&&(h=bt(z,l,a),z=void 0,m.add(h.group),e.toolShadow.value=h.texture,e.toolShadowMatrix.value=h.shadowMatrix),h&&(e.toolInFront.value=Number(h.draw(e.habitatTime.value,S,e.sheet.value.y,m.quaternion,e.contextBand.value,e.contextColor.value)))),b?.mesh.visible&&b.capture(l,y,o.visible?o:c),e.immersed.value&&(n??=kt(e.habitatTime),e.waterFocus.value=n.texture,n.render(l),i??=Tt(e),e.bubbleLayers.value=i.texture,i.render(l,y,m))},setVapour(l,y){const[v,M]=zt(l,y);e.vapourShadow.value.fromArray(v),e.vapourLight.value.fromArray(M)},setHabitat(l,y){p.visible=l==="spice",d.visible=l!=="cryo",l==="voltaic"&&!g&&(g=Ut(e.sheet,e.habitatTime),m.add(g.mesh)),g&&(g.mesh.visible=l==="voltaic"),l==="cryo"&&!b&&(b=Vt(e.sheet,t),m.add(b.mesh)),b&&(b.mesh.visible=l==="cryo"),S=y,h?.restart(),f=l==="microgravity",e.toolInFront.value=0,h&&(h.group.visible=!1),f&&!h&&!z&&w(),l==="spice"&&(e.spiceField.value??=Pt()),e.immersed.value=+(l==="water"),e.inVapour.value=+(l==="spice")},setFactionColor(l,y,v){if(!l){e.dyeStrength.value.set(0,0);return}e.dyeColor.value.set(l),e.pigmentSurface.value=Lt[v],e.dyeStrength.value.fromArray(Wt(y,v))},smooth(){o.visible=!0,c.visible=!1,e.cellPixels.value=0,c.geometry=u},voxel(l,y,v){e.cellPixels.value=l,e.voxelMidpoint.value=v,c.geometry=y,o.visible=!1,c.visible=!0},dispose(){x=!0,h?.dispose(),z&&ne(z),We(p),b?.dispose(),g?.dispose(),n?.dispose(),i?.dispose(),e.spiceField.value?.dispose(),o.geometry.dispose(),r.dispose(),s.dispose(),u.dispose()},set(l,y){const v=l.bodyRect??[0,0,1,1];e.neckUV.value.set(v[0]+y[0]*v[2],v[1]+y[1]*v[3]);for(const[M,P]of e.eyeSlots.value.entries())P.fromArray(l.eyes[M]??[-2,-2,.001,.001]);e.ink.value=l.ink,e.surface.value=l.surface,e.finish.value=l.finish,e.apertureMap.value=l.aperture.map,e.apertureRect.value.fromArray(l.aperture.rect),e.apertureSetback.value=l.aperture.setback,e.texel.value.set(1/l.width,1/l.height)}}}const ta={aerostato:[4,27],"amber-float":[19,32],"archive-spindle":[11],"cantilever-cheek":[2,3],carapace:[26],"enamel-legate":[36],"fan-veil":[6,21,29,34,39,41,47],fibroso:[40,44,49],"forge-steward":[16],"forked-rostrum":[5,17],"ivory-cantor":[18],"opal-chamber":[20],"pleat-cowl":[13,31,33,38,43,45],"reed-cantor":[25],"relay-loop":[23],"segmented-copper":[14],"sensory-arch":[24],"silk-gorge":[10,30,35,37,42,46],"slate-valves":[9],"survey-kite":[8],tideglass:[15,48],underfur:[1,22],"valved-ivory":[7,28],"vaulted-orbit":[12]},aa=Jt.flatMap(t=>(ta[t.id]??[]).map(a=>{const e=String(a).padStart(2,"0"),{tissue:r,hinge:o,...s}=t.motion;return{...t,id:e+"-"+t.id,plateId:void 0,speciesId:t.id,label:t.label+" · "+e,motion:s}})).sort((t,a)=>t.id.localeCompare(a.id)),le=new Map;for(const t of aa){if(!ce.has(t.id))continue;const a=le.get(t.speciesId)??[];a.push(t),le.set(t.speciesId,a)}function va(t,a){const e=le.get(t.id)??[],r=a%(e.length+1);return r===0?t:e[r-1]}export{pa as a,Ce as b,Jt as c,Zt as d,da as e,Fe as f,fa as g,De as h,aa as i,va as j,ca as k,ma as l,ha as m,Gt as n,Te as o,xt as p,H as r,ua as t};
