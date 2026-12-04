import{W as Pe,r as ae,s as Ae,q as le,$ as De,C as de,aB as Qe,P as Ce,S as N,a7 as Ie,A as Ze,ah as Je,ay as et,M as H,w as tt,G as re,p as W,aC as at,az as ot,a as rt,F as ee,b as G,aa as he,ap as it,aD as Te,a6 as nt,V as q,ao as st,ab as ct,ad as xe,l as pe,m as ie,a4 as Z,I as te}from"./three-Bp1qk1QN.js";import{r as ue,h as lt}from"./random-fbURcrJ2.js";const Xt={air:"Air",water:"Water",spice:"Spice vapour",microgravity:"Microgravity"},we={water:{aerostato:.4,idrostato:.53,nastro:.32,carapace:.22,"valved-patina":.2},spice:{aerostato:.16,nastro:.19,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{drone:.62,aerostato:.12,carapace:.15,nastro:.16,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25,"valved-patina":.2}};function Qt(e,t,a=4294967295){if(t==="air")return"air";let o=(a>>>0)/4294967296;for(const i of Object.keys(we)){const r=we[i][e]??0;if(t===i)return r>0?i:"air";if(!t&&o<r)return i;o-=r}return"air"}const Be=`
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
`;function dt(e){const a=new Pe(256,256,{wrapS:le,wrapT:le,minFilter:Ae,magFilter:ae,generateMipmaps:!0,depthBuffer:!1}),o=new De;o.background=new de(0);const i=new Qe,r=new Ce(1,1,112,112),s=new N({uniforms:{habitatTime:e},depthWrite:!1,depthTest:!1,transparent:!0,blending:Ze,side:Ie,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${Be}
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
      }`}),n=new Je(r,s,3);return n.frustumCulled=!1,o.add(n),{texture:a.texture,render(l){const d=l.getRenderTarget();l.setRenderTarget(a),l.render(o,i),l.setRenderTarget(d)},dispose(){a.dispose(),r.dispose(),n.dispose(),s.dispose()}}}const Fe=`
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
    vec3 layers = 8.*textureLod(waterFocus,surfaceFootprint(p),lod).rgb;
    float depth = clamp((.81-p.y-.32)/.39,0.,2.);
    return mix(mix(layers.r,layers.g,min(depth,1.)),layers.b,max(depth-1.,0.));
  }
`,ht=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,pt=`
  ${ht}
  ${Fe}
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
`,Ve=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,fe=`
  ${Ve}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,Re=`
  ${Ve}
  vec2 mediumInterval(vec3 center, vec3 radii, vec3 ray) {
    vec3 eye = (mediumEye-center)/radii, dir = ray/radii;
    float a = dot(dir,dir), b = dot(eye,dir);
    float disc = b*b-a*(dot(eye,eye)-1.);
    if (disc <= 0.) return vec2(0.);
    float entry = max(0.,(-b-sqrt(disc))/a);
    float exitAt = min(length(mediumPoint-mediumEye),(-b+sqrt(disc))/a);
    return vec2(entry,exitAt);
  }
  float mediumEdge() {
    vec2 edge = 1.-smoothstep(vec2(.73,.82),vec2(.995),abs(mediumClip.xy/mediumClip.z));
    return edge.x*edge.y;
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

`;function ut(){const t=new Float32Array(262144),a=ue(19481);for(const[i,r]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const s=Float32Array.from({length:i**3},a),n=64/i,l=i-1,d=(h,g,b)=>s[((b&l)*i+(g&l))*i+(h&l)],c=Array.from({length:n},(h,g)=>{const b=g/n;return b*b*(3-2*b)});let p=0;for(let h=0;h<64;h++){const g=Math.floor(h/n),b=c[h%n];for(let k=0;k<64;k++){const y=Math.floor(k/n),u=c[k%n];for(let x=0;x<i;x++){const S=W.lerp(W.lerp(d(x,y,g),d(x,y+1,g),u),W.lerp(d(x,y,g+1),d(x,y+1,g+1),u),b),z=W.lerp(W.lerp(d(x+1,y,g),d(x+1,y+1,g),u),W.lerp(d(x+1,y,g+1),d(x+1,y+1,g+1),u),b);for(const w of c)t[p++]+=r*W.lerp(S,z,w)}}}}const o=new at(Uint8Array.from(t,i=>Math.round(i*255)),64,64,64);return o.format=ot,o.wrapS=o.wrapT=o.wrapR=le,o.minFilter=o.magFilter=ae,o.needsUpdate=!0,o}const Le=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,We=`
  ${Le}
  uniform highp sampler3D spiceField;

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
    float wall = 1.-smoothstep(.38,1.,dot(r,r));
    float bank = clouds(p,drift);
    // Broad silhouette coverage keeps the banks close to fins and shoulders.
    // Erode thin wisps first as the suspension spreads outwards.
    vec2 uv = p.xy*vec2(sheet.y/sheet.x,1.)+.5;
    float mip = log2(.16*float(textureSize(surface,0).y));
    float cover = textureLod(surface,uv,mip).g;
    vec2 outside = max(abs(uv-.5)-.5,0.);
    cover *= 1.-smoothstep(0.,.16,max(outside.x,outside.y));
    float fringe = (1.-smoothstep(0.,.55,cover))
                 * mix(.24,1.,smoothstep(.14,.91,dot(r.xy,r.xy)));
    bank = max(0.,bank-.078*fringe);
    // Air is clearer at the viewing port. Deep banks remain visible between
    // tentacles and through translucent tissue, with a shallower near veil.
    float depth = mix(1.,.26,smoothstep(-.19,.22,p.z));
    return wall*depth*(.18*(1.-.28*fringe)+11.*bank*bank);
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
    float pathStep = ds*mediumEdge();
    vec3 p = mediumEye + (entry+.5*ds)*ray;
    vec3 drift = habitatTime*vec3(.011,-.004,.008);
    const vec3 key = vec3(-.69,.55,-.47);
    float transmittance = 1.;
    vec3 scatter = vec3(0.);
    for (int stepIndex=0; stepIndex<20; stepIndex++,p+=ds*ray) {
      float sigma = spiceDensity(p,radii,drift);
      float transmission = exp(-sigma*pathStep);
      // Follow the rear key through the same density field. Thin rims catch
      // gold and dense cores fall into rust-coloured shadow.
      vec3 toPort = p-vec3(-.30,.26,-.28);
      vec3 offAxis = toPort - key*dot(toPort,key);
      float port = exp(-10.*dot(offAxis,offAxis));
      float lightDepth = .15*spiceDensity(p+.082*key,radii,drift)
                       + .30*spiceDensity(p+.27*key,radii,drift);
      float direct = port*exp(-1.3*lightDepth)*(1.-.84*reliefShadow(p,key));
      float across = (p.x+.16*p.y-contextBand.x)/max(.06,contextBand.y);
      float passing = contextBand.z*exp(-across*across);
      vec3 source = vec3(.076,.020,.008) + vec3(1.14,.52,.163)*direct
                  + contextColor*(.16*passing);
      scatter += transmittance*(1.-transmission)*source;
      transmittance *= transmission;
    }
    return vec4(scatter,transmittance);
  }
`;function ft(e){const t=new N({uniforms:e,side:et,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      ${Re}
      ${We}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),a=new H(new tt,t);a.renderOrder=-2,a.frustumCulled=!1;const o=new re().add(a);return o.visible=!1,o}const mt=[[-.33,.16,.038,1.3,"curl"],[.22,-.23,.035,3.8,"paint"],[.34,.22,.025,6.7,"paint"],[-.17,-.37,.024,11.3,"curl"]],vt=[[.33,.07,.04,2.4,"curl"],[-.3,-.24,.037,5.5,"paint"],[-.36,.31,.033,9.1,"paint"],[.17,-.36,.027,13.2,"curl"]];function gt(e,t,a,o){const i=[],r=[],s=[];for(const[c,p,h,g,b]of e?mt:vt){let k=function(y,u,x){i.push(...y,...u,...x);for(let S=0;S<3;S++)r.push(c,p,h,g),s.push(b==="curl"?0:1)};if(b==="curl"){let y=function(u,x){const S=u*9.1+g,z=.2+.8*Math.sin(u*Math.PI)**.45;return[(u-.5)*2.8+x*.2*z,.47*Math.cos(S)+x*.09*z,.45*Math.sin(S)]};for(let u=0;u<24;u++){const x=y(u/24,-1),S=y(u/24,1),z=y((u+1)/24,1),w=y((u+1)/24,-1);k(x,S,z),k(x,z,w)}}else{const y=[[-.99,-.29,-.19],[-.6,-.6,-.03],[.16,-.37,.12],[.85,-.54,-.05],[.98,.19,-.16],[.27,.33,.13],[-.24,.65,.08],[-.81,.49,-.19]];for(let u=0;u<y.length;u++)k([.07,.08,.28],y[u],y[(u+1)%y.length])}}const n=new rt;n.setAttribute("position",new ee(i,3)),n.setAttribute("path",new ee(r,4)),n.setAttribute("stock",new ee(s,1)),n.computeVertexNormals();const l=new N({uniforms:{sheet:t,habitatTime:a,contextBand:o,nearLayer:{value:Number(e)}},side:Ie,forceSinglePass:!0,transparent:!0,depthWrite:!1,depthTest:!e,toneMapped:!1,vertexShader:`
      attribute vec4 path; attribute float stock;
      uniform vec2 sheet;
      uniform float habitatTime,nearLayer;
      varying vec3 n;
      varying float alloy,fade,across;
      mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      void main(){
        float k=path.w;
        float age=mod(habitatTime+k,14.4),t=age/14.4;
        vec2 v=vec2(cos(k*1.6),sin(k*1.6)),side=vec2(-v.y,v.x);
        vec2 center=path.xy + .35*(t-.5)*v
          + side*(.082*sin(t*6.7+k)+.057*log(1.+exp(7.*(t-.55))));
        vec3 p=position;
        n=normal;
        mat2 yaw=spin(k+.76*habitatTime),roll=spin(-.54*k+habitatTime*(.32+.22*sin(k)));
        p.xz=yaw*p.xz;n.xz=yaw*n.xz;p.xy=roll*p.xy;n.xy=roll*n.xy;
        vec3 pos=vec3(center*sheet,mix(-.24,.21,nearLayer)*sheet.y)+p*sheet.y*path.z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
        across=center.x*sheet.x/sheet.y;
        alloy=stock;fade=smoothstep(.00,.09,t)*(1.-smoothstep(.88,1.,t));
      }`,fragmentShader:`
      uniform vec3 contextBand;
      varying vec3 n;
      varying float alloy,fade,across;
      void main(){
        vec3 normal=normalize(gl_FrontFacing?n:-n);
        vec3 key=normalize(vec3(-.69,.67,.47));
        float highlight=pow(max(0.,dot(normal,normalize(key+vec3(0.,0.,1.)))),12.);
        float diffuse=.33+.67*max(0.,dot(normal,key));
        vec3 base=alloy<.5?vec3(.39,.46,.48):(gl_FrontFacing?vec3(.79,.32,.068):vec3(.47,.52,.52));
        float beam=contextBand.z*exp(-pow(abs(across-contextBand.x)/max(.06,contextBand.y),2.));
        vec3 color=base*diffuse+vec3(.84,.79,.64)*(highlight*(1.+beam)+beam*.11);
        gl_FragColor=vec4(color,fade);
        #include <colorspace_fragment>
      }`}),d=new H(n,l);return d.renderOrder=e?3:-3,d.frustumCulled=!1,d}const Oe=`
  uniform float immersed, habitatTime;
  ${Be}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Ue(e){const t=new he;return t.setAttribute("position",new ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("path",new it(new Float32Array(e.flat()),4)),t.instanceCount=e.length,t}function yt(e){const t=ue(e?7229:3943),a=e?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],o=[];for(const[i,r]of a){const s=t()*6.28,n=12+Math.floor(t()*6);for(let l=0;l<n;l++){const d=l===0,c=d?.0082+t()*.0016:.0027+.0048*t()**1.25,p=(t()+t()-1)*.077,h=d?0:.1+t()*.68;o.push([i+p,r+h,c*(e?1:.82),s])}}return o}function xt(e){const t=new De,a=new re;a.matrixAutoUpdate=!1,t.add(a);for(const s of[!1,!0]){const n=Ue(yt(s)),l=new N({uniforms:{...e,nearBubble:{value:Number(s)}},transparent:!0,depthWrite:!1,depthTest:!s,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${Fe}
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
        }`}),d=new H(n,l);d.renderOrder=s?2:-2,d.frustumCulled=!1,a.add(d)}const o=new Pe(2,1,{depthBuffer:!1,minFilter:ae,magFilter:ae}),i=new G,r=new de;return{texture:o.texture,render(s,n,l){s.getDrawingBufferSize(i);const d=Math.min(1,s.capabilities.maxTextureSize/(2*i.x));o.setSize(2*Math.max(1,Math.round(i.x*d)),Math.max(1,Math.round(i.y*d))),l.updateWorldMatrix(!0,!1),a.matrix.copy(l.matrixWorld),a.matrixWorldNeedsUpdate=!0;const c=s.getRenderTarget(),p=s.getClearAlpha();s.getClearColor(r),s.setRenderTarget(o),s.setClearColor(0,0),s.render(t,n),s.setRenderTarget(c),s.setClearColor(r,p)},dispose(){_e(a),o.dispose()}}}const wt=`
  void main(){
    float k=path.w;
    float life=13.+mod(k,4.)*2.;
    float t=fract((habitatTime+1.7*k)/life);
    float a=2.4*k;
    vec2 travel=vec2(cos(a),sin(a));
    vec2 side=vec2(-travel.y,travel.x);
    // Inertial drift with a local deflection. Velocity stays continuous.
    vec2 center=path.xy + travel*(t-.5)*.49
      + side*(.054*sin(t*5.2+k)+.048*log(1.+exp(8.*(t-.55))));
    beamPosition=center.x*sheet.x/sheet.y;
    float spin=k*1.87+habitatTime*(.42+.09*mod(k,4.));
    float facet=cos(k+habitatTime*(.64+.047*k));
    disc=position.xy;
    phase=facet;
    visibility=smoothstep(.00,.09,t)*(1.-smoothstep(.88,1.,t));
    vec2 chip=disc*vec2(.45+.55*abs(facet),.40+.25*fract(k*.61))*path.z;
    vec4 view=modelViewMatrix*vec4(center*sheet, mix(-.23,.20,nearLayer)*sheet.y,1.);
    view.xy+=sheet.y*mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*chip;
    gl_Position=projectionMatrix*view;
  }`,bt=`
  void main(){
    float edge=max(max(abs(disc.y+.16*disc.x),disc.x-.24*disc.y),-disc.x-.28*disc.y);
    float feather=1.-smoothstep(.67,1.,edge);
    if(feather*visibility<.004) discard;
    float turn=smoothstep(.64,.99,phase);
    vec3 base=mix(vec3(.11,.15,.17),vec3(.64,.58,.40),turn);
    vec3 color=mix(base,vec3(.86,.87,.80),step(.12,disc.y)*turn*.72);
    float beam=contextBand.z*exp(-pow(abs(beamPosition-contextBand.x)/max(.06,contextBand.y),2.));
    color+=vec3(.30,.26,.18)*beam*(.17+.83*turn);
    gl_FragColor=vec4(color,feather*visibility*mix(.70,.96,nearLayer));
    #include <colorspace_fragment>
  }`;function kt(e,t,a){const o=new re;for(const i of[!1,!0]){const r=Array.from({length:i?7:10},(c,p)=>{const h=p+(i?10:0);return[.327*Math.sin(h*2.39),.37*Math.cos(h*1.81),(.0056+.005*Math.abs(Math.sin(h*1.6)))*(i?1:.73),h]}),s=Ue(r),n="varying vec2 disc; varying float phase,visibility,beamPosition; uniform float nearLayer; uniform vec3 contextBand;",l=new N({uniforms:{sheet:e,habitatTime:t,contextBand:a,nearLayer:{value:Number(i)}},transparent:!0,depthWrite:!1,depthTest:!i,toneMapped:!1,vertexShader:`uniform float habitatTime; uniform vec2 sheet; attribute vec4 path; ${n}
        ${wt}`,fragmentShader:n+bt}),d=new H(s,l);d.renderOrder=i?2:-2,d.frustumCulled=!1,o.add(d),o.add(gt(i,e,t,a))}return o.visible=!1,o}function _e(e){for(const t of e.children)t.geometry.dispose(),t.material.dispose()}const ne=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function Zt(e,t){const a=ue(lt(e)),o=(m,L)=>m+(L-m)*a(),i=new Te,r=new q,s=new q,n=new G,l=t.flight?{bell:1,rotor:2,sail:3}[t.flight]:0,d=new st(0,0,0,"YXZ"),c=new nt,p=o(4.5,5.6)*t.pace;let h=0,g=t.firstGesture,b=.85*t.pace,k=0,y=0,u=0,x=1,S=0,z=0,w=0,C=-4,M=0;function F(){k=o(.66,1.04)*t.pace,y=o(.48,1.12)*t.pace,u=o(1.02,1.47)*t.pace,x=o(.87,1.12)}F();function I(m){return m<0?0:m<k?W.smootherstep(m,0,k):1-W.smootherstep(m-k-y,0,u)}function v(m){h+=m,h>b+k+y+u+.22&&(b=h+o(2.4,4.7)*t.pace,++M%2===0&&(z=S,w=w>0?-.016:.016,C=h+.55),g=(g+1+Math.floor(a()*(ne.length-1)))%ne.length,F());const L=h-b,P=ne[g];S=W.lerp(z,w,W.smootherstep(h-C,0,1.85*t.pace));const f=I(L)*x,A=I(L+.18)*x;n.set(P.yaw/10*A,-P.pitch/7*A);const V=I(L-.18)*x,O=.5-.5*Math.cos(h*Math.PI*2/p);if(l){const U=h*2*Math.PI/p,T=l===2?.0055:.014;s.set(Math.sin(U*.58)*T*.55,Math.sin(U)*T,Math.sin(U*.78))}d.set(W.degToRad(P.pitch*f),W.degToRad(P.yaw*f+S*130),W.degToRad(P.roll*f)),i.setFromMatrix4(c.makeRotationFromEuler(d)),r.set(P.travel*V+S,.0029*O,.007*O+.008*V)}return{head:i,chest:r,gaze:n,drift:s,flight:l,advance:v}}const qe=`
  uniform vec2 neckUV;
  uniform vec4 bodyRect;
  uniform mat3 headTurn;
  uniform vec3 chestShift;
  uniform vec3 airDrift;
  uniform float flightMode;
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
    float collar=neckUV.y+.065*abs(uv.x-neckUV.x);
    float headWeight=smoothstep(collar-.09,collar+.09,uv.y);
    float bodyWeight=smoothstep(.04,collar+.04,uv.y);
    if(flightMode==2.) {
      // The forward ceramic head swivels above the independent open yoke.
      vec2 original=(uv-bodyRect.xy)/bodyRect.zw;
      float edge=.44+max(0.,original.y-.60)*1.10;
      headWeight=(1.-smoothstep(edge-.025,edge+.04,original.x))*smoothstep(.565,.605,original.y);
      bodyWeight=0.;
    }
    vec3 pivot=vec3((neckUV-.5)*sheet,-.05*sheet.y);
    vec3 turned=headTurn*(p-pivot)+pivot;
    p=mix(p,turned,headWeight)+chestShift*sheet.y*bodyWeight;
    p.xy+=airDrift.xy*sheet.y;
    if(flightMode==1.) {
      float loose=1.-smoothstep(.10,.43,uv.y);
      p.x+=airDrift.z*.018*loose*sheet.y;
      p.x+=(uv.x-.5)*airDrift.y*.32*smoothstep(.58,.88,uv.y)*sheet.x;
    } else if(flightMode==3.) {
      float trailing=1.-smoothstep(.12,.79,uv.y);
      p.z+=airDrift.z*.024*trailing*sheet.y;
      p.x+=airDrift.z*.010*trailing*sheet.y;
    }
    axes=mat3(modelMatrix)*(mat3(1.)+(headTurn-mat3(1.))*headWeight);
  }`;async function Jt(e,t){const a=await createImageBitmap(e.surface.image),o=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const i=await new Promise((n,l)=>{o.onmessage=({data:d})=>d.error?l(new Error(d.error)):n(d),o.onerror=d=>l(new Error(d.message)),o.postMessage({bitmap:a,cell:t,depthPixels:e.depthPixels},[a])}),r=new he;r.setAttribute("position",new ee([0,0,0,1,0,0,1,1,0,0,1,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new ct(new Uint16Array(i.faces,0,i.count*6),6);return r.setAttribute("cornerA",new xe(s,3,0,!1)),r.setAttribute("cornerB",new xe(s,3,3,!1)),r.instanceCount=i.count,{geometry:r,midpoint:i.midpoint}}finally{o.terminate()}}const Mt=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${qe}
  ${Oe}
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
  }`,St=[{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Translucent bell",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[[.598,.581,.024,.012],[.317,.542,.014,.009]]},{id:"drone",label:"Free-flying drone",role:"Dock Inspector",form:"Synthetic · Ceramic visor",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:.98,flight:"rotor"},neck:[.296,.58],eyes:[[.253,.69,.012,.007],[.377,.712,.012,.007]]},{id:"nastro",label:"Ribbon glider",role:"Transit Courier",form:"Ribbon body · Lifting surface",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.22,flight:"sail"},neck:[.46,.76],eyes:[[.3,.851,.013,.008]]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Hydrostat",role:"Transit Delegate",form:"Hydrostat · Paired pressure chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"fibroso",label:"Fibre bundles",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],zt={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Pt={label:"Hinged visor",rect:[.08,.53,.635,.136]},At={label:"Twin mantle folds",rect:[.2675,.525,.4125,.101]},Dt={label:"Ceramic sightline",rect:[.1525,.634,.4675,.144]},Ct={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},It={label:"Rolled leading edge",rect:[.2275,.823,.1525,.054]},Tt={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},Bt={fibroso:zt,carapace:Pt,aerostato:At,drone:Dt,idrostato:Ct,nastro:It,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"valved-patina":{label:"Split cowl",rect:[.21,.594,.365,.071]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Tt,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},je=["single","twinned","tympanum"],$e=["weave","scutes","pile"],ea={bare:"Open cavity",weave:"Woven skin",scutes:"Overlapping scutes",pile:"Short pelt"};function ta(e){return e==="bare"?e:$e.find(t=>t===e)}const aa={single:"Living eye",twinned:"Twin optics",tympanum:"Furred hearing fan",native:"Original tissue"};function oa(e){return e==="native"?e:je.find(t=>t===e)}const Ee="./assets/contact-relief/apertures/",se=new Map;function be(e){let t=se.get(e);return t||(t=new pe().loadAsync(Ee+e+"-atlas.webp").then(a=>(a.colorSpace=ie,a)).catch(a=>{throw se.delete(e),a}),se.set(e,t)),t}async function Ge(e){const t=Bt[e];if(!t)throw new Error("Missing portrait aperture: "+e);const a=new pe,[o,i,r]=await Promise.all([a.loadAsync(Ee+e+".png"),be("inner"),be("lining")]),s=e==="carapace"?.19:["valved-ivory","valved-patina","segmented-copper","fibroso"].includes(e)?.13:.078;return{map:o,atlas:i,liningAtlas:r,setback:s,...t}}function Ke(e,t){const{width:a,height:o}=e.canvas,[i,r,s,n]=t.rect,l=Math.round(i*a),d=Math.round((1-r-n)*o),c=Math.round(s*a),p=Math.round(n*o),h=document.createElement("canvas");h.width=c,h.height=p;const g=h.getContext("2d");g.drawImage(t.map.image,0,0,c,p);const b=g.getImageData(0,0,c,p).data,k=e.getImageData(l,d,c,p),y=c+1,u=new Uint32Array(y*(p+1));for(let w=0;w<p;w++){let C=0;for(let M=0;M<c;M++)C+=b[4*(w*c+M)+2],u[(w+1)*y+M+1]=u[w*y+M+1]+C}function x(w,C,M){const F=Math.max(0,w-M),I=Math.max(0,C-M),v=Math.min(p,C+M+1),m=Math.min(c,w+M+1);return(u[v*y+m]-u[I*y+m]-u[v*y+F]+u[I*y+F])/(255*(2*M+1)**2)}const S=Math.max(1,Math.round(o*.002)),z=Math.max(2,Math.round(o*.008));for(let w=0;w<p;w++)for(let C=0;C<c;C++){const M=4*(w*c+C),F=.55*b[M+2]/255+.45*x(C,w,S),I=x(C,w,z),v=.52*(1-F)*I-F*(.39+.61*I);k.data[M]+=255*t.setback*v}e.putImageData(k,l,d)}const ke=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  uniform float coreIndex;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,ra=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"valved-patina",label:"Patinated valves",role:"Salvage Pilot",light:"sweep",site:"Kiln Reach",form:"Valved · Biological",dock:!1,motion:{firstGesture:2,pace:.9},neck:[.54,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}];function ia(e){e.ink.dispose(),e.surface.dispose(),e.finish.dispose(),e.aperture.map.dispose()}const Ft={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"valved-patina":[[.492,.628,.034,.016],[.252,.622,.017,.013]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function na(e,t){const a=new pe,o="./assets/contact-relief/quarter/"+e,[i,r,s,n]=await Promise.all([a.loadAsync(o+"-color.webp"),a.loadAsync(o+"-surface.png"),a.loadAsync(o+"-finish.webp"),Ge(e)]),l=document.createElement("canvas");l.width=r.image.width,l.height=r.image.height;const d=l.getContext("2d",{willReadFrequently:!0});d.drawImage(r.image,0,0),r.dispose(),Ke(d,n);const c=new te(l);i.colorSpace=ie;for(const p of[i,c])p.anisotropy=t,p.magFilter=ae,p.minFilter=Ae;return{ink:i,surface:c,finish:s,aperture:n,eyes:Ft[e]??St.find(p=>p.id===e)?.eyes??[],width:i.image.width,height:i.image.height,depthPixels:Math.round(i.image.height*.24/24)*24}}function sa(){const e={gaze:{value:new G},eyeSlots:{value:[new Z,new Z,new Z]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new Z(0,0,1,1)},coreAtlas:{value:null},liningAtlas:{value:null},liningIndex:{value:-1},coreIndex:{value:-1},apertureSetback:{value:0},dyeColor:{value:new de},dyeStrength:{value:new G},contextSource:{value:new q},contextColor:{value:new q},contextBand:{value:new q},sheet:{value:new G},anchor:{value:new G},neckUV:{value:new G},bodyRect:{value:new Z(0,0,1,1)},headTurn:{value:new Te},chestShift:{value:new q},airDrift:{value:new q},flightMode:{value:0},immersed:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},inVapour:{value:0},habitatTime:{value:0},texel:{value:new G},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new q},practicalPosition:{value:new q}},t=new N({uniforms:e,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${ke}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${qe}
    ${Oe}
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
    uniform sampler2D coreAtlas,liningAtlas;
    uniform float liningIndex,apertureSetback;
    ${ke}
    uniform vec3 dyeColor;
    uniform vec2 dyeStrength;
    uniform vec2 gaze;
    uniform vec4 eyeSlots[3];
    uniform vec3 contextSource,contextColor,contextBand;
    uniform vec2 sheet,texel,anchor;
    uniform float relief,lamp,cellPixels,immersed,inVapour,habitatTime,referenceDistance;
    uniform vec3 starPosition,practicalPosition;
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    ${Re}
    ${We}
    ${pt}
    void main(){
      vec3 data=texture2D(surface,q).rgb;
      float opacity=data.g;
      if (cellPixels>0.) opacity=1.; // The voxel mesh itself defines coverage and depth.
      if(opacity<.004)discard;
      vec2 lookUV=q;
      float dyeCoverage=1.;
      for(int eye=0;eye<3;eye++){
        vec4 slot=eyeSlots[eye];
        vec2 d=(q-slot.xy)/max(slot.zw,vec2(.0001));
        float weight=1.-smoothstep(.07,1.,dot(d,d));
        dyeCoverage=min(dyeCoverage,smoothstep(1.,3.,dot(d,d)));
        if(coreIndex<0.) lookUV-=gaze*slot.zw*.25*weight;
      }
      vec4 opening=apertureAt(q);
      vec2 parallax=vec2(0.);
      if(opening.b>.001 && facet.z>.5) {
        vec3 observer=normalize(cameraPosition-worldPoint);
        vec2 tangent=vec2(dot(observer,localAxes[0]),dot(observer,localAxes[1]))
                    /max(.45,dot(observer,localAxes[2]));
        vec2 reference=-(anchor+(q-.5)*sheet)/referenceDistance;
        parallax=reference-tangent;
        if(coreIndex<0.) {
          // The photographed receiver continues behind the rim. Use its own
          // pigment only while the lookup still lies inside this opening.
          vec2 shift=parallax*(.52*apertureSetback*relief)/sheet;
          float guard=apertureAt(lookUV+1.35*shift).b;
          lookUV+=shift*opening.b*smoothstep(.35,.99,guard);
        }
      }
      vec3 pigment=texture2D(ink,lookUV).rgb;
      if (cellPixels>1.) {
        vec2 cellUV=texel*cellPixels;
        vec2 centre=(floor(lookUV/cellUV)+.5)*cellUV;
        pigment=mix(pigment,textureLod(ink,centre,log2(cellPixels)*.8).rgb,.50);
      }
      vec3 material=texture2D(finish,q).rgb;
      if(coreIndex>=0.) {
        if(opening.b>.001) {
          vec2 offset=parallax*.12;
          vec2 receiver=opening.rg;
          if(liningIndex>=0.) receiver=(receiver-.5)*1.23+.5;
          if(coreIndex<1.5) receiver+=gaze*(coreIndex<.5?.020:.012);
          vec2 behind=clamp(receiver+offset,vec2(.01),vec2(.99));
          behind.y=(2.-coreIndex+behind.y)/3.;
          vec3 inner=texture2D(coreAtlas,behind).rgb;
          float tissueDye=0.;
          float finishValue=coreIndex<.5?.68:(coreIndex<1.5?.86:.22);
          if(liningIndex>=0.) {
            vec2 middle=(opening.rg-.5)*vec2(1.13,1.8)+.5+offset*.38;
            vec2 rim=clamp(middle,vec2(.008),vec2(.992));
            vec2 shadow=clamp(middle+vec2(-.008,.044),vec2(.008),vec2(.992));
            rim.y=(2.-liningIndex+rim.y)/3.;
            shadow.y=(2.-liningIndex+shadow.y)/3.;
            vec4 lining=texture2D(liningAtlas,rim);
            inner*=1.-.45*texture2D(liningAtlas,shadow).a;
            inner=mix(inner,lining.rgb,lining.a);
            float liningFinish=liningIndex<.5?.33:(liningIndex<1.5?.69:.20);
            finishValue=mix(finishValue,liningFinish,lining.a);
            tissueDye=.24*lining.a;
          }
          pigment=mix(pigment,inner*opening.a,opening.b);
          material=mix(material,vec3(tissueDye,0.,finishValue),opening.b);
        }
      }
      if(opening.b>.001) {
        // The overhanging lip shelters the inner tissue. Probe the actual
        // height toward the upper key so the narrow and wide ends shade independently.
        vec2 keyStep=vec2(-.008*sheet.y/sheet.x,.011);
        float wall=plateDepth(q+keyStep)-data.r;
        pigment*=1.-.23*opening.b*smoothstep(.04,.18,wall);
      }
      const vec3 luma=vec3(.2126,.7152,.0722);
      float value=dot(pigment,luma);
      vec3 chroma=dyeColor/max(dot(dyeColor,luma),.012);
      float amount=dot(material.rg,dyeStrength)*dyeCoverage*(1.-.85*smoothstep(.35,.85,value));
      pigment=mix(pigment,value*mix(vec3(1.),chroma,.62),clamp(amount,0.,1.));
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
        float sunlight=focusedSun(mediumPoint,.95);
        float incidence=clamp(.24+.87*dot(n,waterKey),.09,1.);
        float focus=min(4.7,max(0.,sunlight-.67))
                   *(.55+.65*overheadLight(surfaceFootprint(mediumPoint)));
        float depthBelowSurface=clamp(.70-mediumPoint.y,0.,1.3);
        light*=exp(-depthBelowSurface*vec3(.63,.39,.29))*(.81+.16*incidence);
        float glint=focus/(1.+.64*focus);
        light+=waterWeight*glint*incidence*(pigment*vec3(.62,.73,.75)
                 +vec3(.017,.036,.040)*(.22+.78*finishMask));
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
      gl_FragColor=vec4(light,opacity);
      #include <colorspace_fragment>
    }`}),a=new H(new Ce(1,1,160,216),t),o=new N({uniforms:e,vertexShader:Mt,fragmentShader:t.fragmentShader,toneMapped:!1}),i=new he,r=new H(i,o);a.frustumCulled=r.frustumCulled=!1,r.visible=!1;let s,n;const l={spice:ft(e),microgravity:kt(e.sheet,e.habitatTime,e.contextBand)},d=new re().add(a,r,...Object.values(l));return{mesh:d,uniforms:e,prepareWater(c,p){e.immersed.value&&(s??=dt(e.habitatTime),e.waterFocus.value=s.texture,s.render(c),n??=xt(e),e.bubbleLayers.value=n.texture,n.render(c,p,d))},setHabitat(c){for(const[p,h]of Object.entries(l))h.visible=p===c;c==="spice"&&(e.spiceField.value??=ut()),e.immersed.value=+(c==="water"),e.inVapour.value=+(c==="spice")},setInner(c,p){e.coreIndex.value=c==="native"?-1:je.indexOf(c),e.liningIndex.value=p==="bare"?-1:$e.indexOf(p)},setFactionColor(c,p){if(!c){e.dyeStrength.value.set(0,0);return}e.dyeColor.value.set(c);const h=p%101/100;e.dyeStrength.value.set(.055+.27*h,.83-.4*h)},smooth(){a.visible=!0,r.visible=!1,e.cellPixels.value=0,r.geometry=i},voxel(c,p,h){e.cellPixels.value=c,e.voxelMidpoint.value=h,r.geometry=p,a.visible=!1,r.visible=!0},dispose(){for(const c of Object.values(l))_e(c);s?.dispose(),n?.dispose(),e.spiceField.value?.dispose(),a.geometry.dispose(),t.dispose(),o.dispose(),i.dispose()},set(c,p){const h=c.bodyRect??[0,0,1,1];e.bodyRect.value.fromArray(h),e.neckUV.value.set(h[0]+p[0]*h[2],h[1]+p[1]*h[3]);for(const[g,b]of e.eyeSlots.value.entries())b.fromArray(c.eyes[g]??[-2,-2,.001,.001]);e.ink.value=c.ink,e.surface.value=c.surface,e.finish.value=c.finish,e.apertureMap.value=c.aperture.map,e.apertureRect.value.fromArray(c.aperture.rect),e.apertureSetback.value=c.aperture.setback,e.coreAtlas.value=c.aperture.atlas,e.liningAtlas.value=c.aperture.liningAtlas,e.texel.value.set(1/c.width,1/c.height)}}}const Vt={exposed:{eyes:[[184,366,21,14],[37,382,13,11]],throat:[120,293,666]},vault:{eyes:[[185,398,20,13],[35,414,13,11]],throat:[132,306,698]},sealed:{eyes:[[230,370,20,13],[80,386,13,11]],throat:[163,351,708]}},Rt={exposed:{eyes:[[353,150,16,15]],throat:[138,281,444]},vault:{eyes:[[350,203,16,15]],throat:[130,274,498]},sealed:{eyes:[[359,221,15,14]],throat:[189,345,536]}},Lt={exposed:{eyes:[[161,268,34,33]],throat:[157,269,641]},vault:{eyes:[[179,357,34,33]],throat:[175,301,732]},sealed:{eyes:[[203,342,33,32]],throat:[186,316,719]}},Wt={fold:Vt,lateral:Rt,optic:Lt},Ne={none:"Uncovered",horns:"Socketed horns",plates:"Crown plates"},He={none:"Original neckline",torc:"Articulated torc",cowl:"Woven collar"},Ye={fibroso:{horns:[14,-71,199,119,10],plates:[18,-15,213,101,12],cowl:[22,262,203,86,8],torc:[28,258,188,77,8]},carapace:{horns:[59,20,222,127,-6],plates:[57,80,224,95,-6],cowl:[52,247,205,83,-16]},drone:{horns:[30,-10,206,125,-20],plates:[48,42,196,85,-19],torc:[82,196,80,32,1]},underfur:{horns:[46,-63,211,129,-11],cowl:[89,291,215,68,-7]}},Ot=[[{shell:"sealed",coat:"civil"},"The civilian wrap has no pressure seal"],[{outer:"drone",collar:"cowl"},"The cloth crosses the swivel"],[{outer:"carapace",crown:"plates"},"The crown obscures the contour of the hinged shell"],[{outer:"carapace",collar:"torc"},"A rigid torc crowds the mandibular hinge"]];function K(e){for(const[t,a]of Ot)if(Object.entries(t).every(([o,i])=>e[o]===i))return a;if(e.outer){for(const t of[e.crown,e.collar])if(t&&t!=="none"&&!Ye[e.outer]?.[t])return"No fitted attachment point"}}function ca(e,t){return{crown:e&&Object.hasOwn(Ne,e)?e:"none",collar:t&&Object.hasOwn(He,t)?t:"none"}}function la(e,t,a={}){const o=K({...a,outer:e,crown:t.crown})?"none":t.crown,i=K({...a,outer:e,crown:o,collar:t.collar})?"none":t.collar;return{crown:o,collar:i}}function da(e,t={}){const a=[];for(const o of Object.keys(Ne))for(const i of Object.keys(He))K({...t,outer:e,crown:o,collar:i})||a.push({crown:o,collar:i});return a}const $={head:{fold:"Draped · frontal pair",lateral:"Blind brow · lateral eyes",optic:"Ceramic · recessed optic"},shell:{exposed:"Exposed",vault:"Cranial vault",sealed:"Pressure hood"},coat:{civil:"Civilian wrap",service:"Watch uniform",pressure:"Pressure suit"}};function ha(e){const t=e?.split("-");if(!t||t.length!==3)return;const[a,o,i]=t;if(Object.hasOwn($.head,a)&&Object.hasOwn($.shell,o)&&Object.hasOwn($.coat,i)){const r={head:a,shell:o,coat:i};if(!K(r))return r}}const J=[{head:"fold",shell:"exposed",coat:"civil"},{head:"lateral",shell:"vault",coat:"service"},{head:"optic",shell:"sealed",coat:"pressure"}],Ut=[{name:"Iri Venn",label:"Civil delegate",site:"Splice Yard",dock:!0,light:"berth"},{name:"Sava Tel",label:"Watch officer",site:"Veil Anchorage",dock:!1,light:"traffic"},{name:"Oru Six",label:"Hull surveyor",site:"Kiln Reach",dock:!1,light:"sweep"}],_t={civil:"Transit delegate",service:"Watch officer",pressure:"Hull surveyor"};function pa(e,t){const a=Ut[e],{throatX:o,throatY:i}=Xe(t);return{id:["delegate","officer","surveyor"][e],label:a.label,role:a.name,form:$.head[t.head]+" · "+_t[t.coat],site:a.site,dock:a.dock,light:a.light,neck:[o/B,1-i/R],motion:{firstGesture:[0,2,1][e],pace:[1.04,.94,1.14][e]}}}function ua(e,t,a){const o=J[t%J.length].head,i=J[e].coat,r=J.map(s=>s.shell).filter(s=>!K({head:o,shell:s,coat:i}));return{head:o,shell:r[a%r.length],coat:i}}function fa(e){const t=Object.keys($.head),a=Object.keys($.shell),o=Object.keys($.coat),i=t.flatMap(r=>a.flatMap(s=>o.map(n=>({head:r,shell:s,coat:n})))).filter(r=>!K(r)&&(r.head!==e.head||r.shell!==e.shell||r.coat!==e.coat));return i[Math.floor(Math.random()*i.length)]}function ma(e,t){const a={head:"Anatomy",shell:"Head covering",coat:"Suit / dress"};let o=J[0];const i=new Map;for(const r of Object.keys($)){const s=document.createElement("label");s.textContent=a[r];const n=document.createElement("select");n.id="kit-"+r;for(const[l,d]of Object.entries($[r]))n.add(new Option(d,l));n.onchange=()=>{o={...o,[r]:n.value},t(o)},s.append(n),e.append(s),i.set(r,n)}return r=>{o=r;for(const[s,n]of i){n.value=r[s];for(const l of n.options){const d=K({...r,[s]:l.value});l.disabled=!!d,l.title=d??""}}}}const B=896,R=1120,oe=new Map;function Me(e){const t=new Image;return t.src=e,t.decode().then(()=>t)}function Se(e){const t="./assets/contact-relief/atelier/"+e;return oe.has(e)||oe.set(e,Promise.all([Me(t+".webp"),Me(t+"-field.webp")]).then(([a,o])=>({ink:a,field:o})).catch(a=>{throw oe.delete(e),a})),oe.get(e)}function E(e=B,t=R){const a=document.createElement("canvas");return a.width=e,a.height=t,a.getContext("2d",{willReadFrequently:!0})}const qt={civil:{aperture:.181,centre:.5,rim:.017,curve:.014,shoulders:990},service:{aperture:.193,centre:.498,rim:.015,curve:.019,shoulders:1035},pressure:{aperture:.237,centre:.501,rim:.016,curve:.017,shoulders:1080}},jt={fold:{near:[397,395],scale:.94},lateral:{near:[552,336],scale:1.16},optic:{near:[378,373],scale:.94}};function Xe(e){const t=jt[e.head],{eyes:a,throat:[o,i,r]}=Wt[e.head][e.shell],s=t.near[0]-a[0][0]*t.scale,n=t.near[1]-a[0][1]*t.scale,l=s+(o+i)*.5*t.scale,d=n+r*t.scale,c=(i-o)*t.scale*.995;return{fit:t,anchors:a,x:s,y:n,throatX:l,throatY:d,throatWidth:c}}function $t(e,t,a,o,i){const r=E(),s=t.shoulders,n=s*e.height/e.width,l=Math.round(o-(t.rim+t.curve)*n),d=i/t.aperture,c=Math.round(n*.24);for(let h=0;h<c;h++){const g=Math.max(0,(h/n-.04)/.2),b=g*g*(3-2*g),k=d+(s-d)*b;r.drawImage(e,0,h/n*e.height,e.width,e.height/n,a-k*t.centre,l+h,k,1)}const p=c/n*e.height;return r.drawImage(e,0,p,e.width,e.height-p,a-s*t.centre,l+c,s,n-c),r.canvas}function Et(e,t,a,o,i){const r=a-i;e.beginPath(),e.moveTo(0,r),e.lineTo(t-o/2,r),e.ellipse(t,r,o/2,i,0,Math.PI,0,!0),e.lineTo(B,r),e.lineTo(B,R),e.lineTo(0,R),e.closePath(),e.clip()}async function va(e,t){const[a,o,i]=await Promise.all([Se(e.head+"-"+e.shell),Se("tailored-"+e.coat),Ge("kit-"+e.head)]),r=qt[e.coat],{fit:s,anchors:n,x:l,y:d,throatX:c,throatY:p,throatWidth:h}=Xe(e),g=[l,d,a.ink.width*s.scale,a.ink.height*s.scale],b=E(),k=E(),y=E();y.drawImage(a.field,...g);for(const[f,A]of[[b,"ink"],[k,"field"]]){const V=$t(o[A],r,c,p,h),O=E();Et(O,c,p,h,r.curve*r.shoulders*o[A].height/o[A].width),O.drawImage(V,0,0),A==="field"&&(y.globalCompositeOperation="destination-out",y.drawImage(O.canvas,0,0)),f.drawImage(V,0,0),f.drawImage(a[A],...g),f.save(),A==="ink"&&(f.shadowColor="rgba(23,16,13,.48)",f.shadowBlur=7,f.shadowOffsetY=-2),f.drawImage(O.canvas,0,0),f.restore()}const u=E(Math.ceil(B/8),Math.ceil(R/8));u.drawImage(k.canvas,0,0,u.canvas.width,u.canvas.height);const x=E();x.drawImage(u.canvas,0,0,B,R);const S=x.getImageData(0,0,B,R).data,z=k.getImageData(0,0,B,R),w=z.data,C=y.getImageData(0,0,B,R).data,M=b.getImageData(0,0,B,R).data,F=E(),I=F.createImageData(B,R);for(let f=0;f<w.length;f+=4){if(I.data[f]=w[f+3]?44+.7*(.85*S[f]+.15*w[f]):S[f],I.data[f+1]=w[f+3],I.data[f+2]=w[f+1],I.data[f+3]=255,!w[f+3])continue;const A=C[f+3]/255,V=f/4%B,O=Math.floor(f/(4*B)),U=Math.max(0,Math.min(1,(V-l)/g[2])),T=(V-c)/r.shoulders,j=(O-p)/r.shoulders;let D;e.coat==="service"?D=(M[f]-M[f+1])*.085-(M[f+1]-M[f+2])*.13:e.coat==="civil"?D=1-Math.abs(T+.65*j-.065)/.145:D=1-Math.abs(Math.abs(T)-.135-j*.45)/.065;const Y=Math.min(1,Math.max(0,(M[f+1]-M[f+2]-8)/22));w[f]=255*A*(.12+U*.83)*(e.shell==="sealed"?.13:1),w[f+1]=255*(1-A)*Math.max(0,Math.min(1,D))*(1-Y)}F.putImageData(I,0,0),Ke(F,i),k.putImageData(z,0,0);const v=new te(b.canvas),m=new te(F.canvas),L=new te(k.canvas);v.colorSpace=ie,v.anisotropy=m.anisotropy=L.anisotropy=t;const P=n.map(([f,A,V,O])=>[(l+f*s.scale)/B,1-(d+A*s.scale)/R,V*s.scale/B,O*s.scale/R]);return{ink:v,surface:m,finish:L,aperture:i,eyes:P,width:B,height:R,depthPixels:Math.round(R*.24/24)*24}}function ze(e,t){const a=document.createElement("canvas");return a.width=e,a.height=t,a.getContext("2d",{willReadFrequently:!0})}const ce=new Map;function Gt(e){let t=ce.get(e);return t||(t=Promise.all(["","-field"].map(async a=>{const o=new Image;return o.src="./assets/contact-relief/fittings/"+e+a+".webp",await o.decode(),o})).catch(a=>{throw ce.delete(e),a}),ce.set(e,t)),t}function Kt(e,t,a){const o=e[2]*t/400,i=e[3]*a/500,r=e[4]*Math.PI/180,s=e[0]*t/400+o/2,n=e[1]*a/500+i/2,l=(Math.abs(Math.cos(r))*o+Math.abs(Math.sin(r))*i)/2,d=(Math.abs(Math.cos(r))*i+Math.abs(Math.sin(r))*o)/2;return{cx:s,cy:n,width:o,height:i,angle:r,left:Math.floor(s-l)-5,top:Math.floor(n-d)-5,right:Math.ceil(s+l)+5,bottom:Math.ceil(n+d)+5}}async function ga(e,t,a){const o=[a.collar,a.crown].filter(v=>v!=="none");if(!o.length)return e;if(K({outer:t,...a}))throw new Error("Unregistered portrait fitting");const i=await Promise.all(o.map(async v=>({id:v,box:Kt(Ye[t][v],e.width,e.height),images:await Gt(v)}))),r=Math.min(0,...i.map(v=>v.box.left)),s=Math.min(0,...i.map(v=>v.box.top)),n=Math.max(e.width,...i.map(v=>v.box.right))-r,l=Math.max(e.height,...i.map(v=>v.box.bottom))-s,d=[e.ink,e.surface,e.finish],c=d.map(v=>{const m=ze(n,l);return m.fillStyle="#000",m.fillRect(0,0,n,l),m.drawImage(v.image,-r,-s,e.width,e.height),{ctx:m,rgba:m.getImageData(0,0,n,l)}}),[p,h,g]=c.map(v=>v.rgba.data);for(const{id:v,box:m,images:L}of i){const P=m.right-m.left,f=m.bottom-m.top,[A,V]=L.map(U=>{const T=ze(P,f);return T.translate(m.cx-m.left,m.cy-m.top),T.rotate(m.angle),T.drawImage(U,-m.width/2,-m.height/2,m.width,m.height),T.getImageData(0,0,P,f).data}),O=v==="torc"||v==="cowl"?163:180;for(let U=0;U<f;U++)for(let T=0;T<P;T++){const j=4*(U*P+T),D=4*((U+m.top-s)*n+T+m.left-r),Y=h[D+1]/255,me=V[j+2]/255,X=A[j+3]/255*(me+(1-me)*(1-Y)),ve=4*(Math.max(0,U-3)*P+Math.max(0,T-1)),ge=(1-X)*Y*A[ve+3]/255*V[ve+2]/255*.24;if(X<=.001&&ge<=.001)continue;const ye=Y*(1-X)+X,_=X/Math.max(1e-4,ye);for(let Q=0;Q<3;Q++)p[D+Q]=p[D+Q]*(1-ge)*(1-_)+A[j+Q]*_;h[D]=h[D]*(1-_)+(O+(V[j]-128)*.32)*_,h[D+1]=255*ye,h[D+2]=h[D+2]*(1-_)+(65+A[j]*.32)*_,g[D]=g[D]*(1-_)+(v==="plates"?67:0)*_,g[D+1]=g[D+1]*(1-_)+(v==="cowl"?130:0)*_,g[D+2]=g[D+2]*(1-_)+V[j+1]*_}}const[b,k,y]=c.map(({ctx:v,rgba:m},L)=>{v.putImageData(m,0,0);const P=new te(v.canvas);return P.anisotropy=d[L].anisotropy,P});b.colorSpace=ie;const u=e.width/n,x=e.height/l,S=-r/n,z=1-(e.height-s)/l,[w,C,M,F]=e.aperture.rect,I=e.eyes.map(([v,m,L,P])=>[S+v*u,z+m*x,L*u,P*x]);for(const v of d)v.dispose();return{...e,ink:b,surface:k,finish:y,width:n,height:l,eyes:I,bodyRect:[S,z,u,x],aperture:{...e.aperture,rect:[S+w*u,z+C*x,M*u,F*x]}}}const Nt={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function ya(e){return e&&Object.hasOwn(Nt,e)?e:void 0}function xa(){const e=new q,t=new q,a=new q,o=r=>{const s=Math.max(0,Math.min(1,r));return s*s*(3-2*s)};function i(r,s){if(r==="berth"){const n=(s+.95)%6.8,l=o(n/.85)*(1-o((n-1.42)/1.35)),d=1-.28*Math.exp(-((n-1.15)**2)/.025);e.set(-.56,.38,.53),t.set(1,.49,.19),a.set(-.12,.51,(.07+1.18*l)*d)}else if(r==="sweep"){const n=Math.sin(s*.91-.8);e.set(n*.85,.35,.47),t.set(.4,.81,1),a.set(n*.53,.28,1.18)}else if(r==="traffic"){const n=(s+7.05)%8.7/.74,l=o(n/.32)*(1-o((n-.58)/.42));e.set(-1.07+Math.min(n,1)*2.22,.53,.49),t.set(.87+.13*Math.min(n,1),.87-.23*Math.min(n,1),1-.57*Math.min(n,1)),a.set(-.69+Math.min(n,1)*1.46,.27,l*1.5)}else a.z=0}return{source:e,color:t,band:a,sample:i}}export{ga as A,Jt as B,K as C,xa as D,je as E,ua as F,pa as a,St as b,ca as c,Zt as d,Ne as e,la as f,He as g,ta as h,aa as i,oa as j,J as k,ea as l,sa as m,Xt as n,Qt as o,Nt as p,ya as q,ha as r,ra as s,ia as t,$e as u,da as v,fa as w,ma as x,va as y,na as z};
