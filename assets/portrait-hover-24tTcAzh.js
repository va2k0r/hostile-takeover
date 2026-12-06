import{I as rt,m as it,M as J,av as Bt,G as Z,$ as Te,c as Ot,C as ue,O as Ut,a6 as ve,W as Me,aB as Et,aC as Gt,t as qt,ay as nt,Y as jt,a1 as _e,a5 as $e,ao as lt,V as W,p as F,r as oe,s as Ue,q as ye,aD as Nt,P as Ae,S as ee,a7 as _t,A as $t,ah as Kt,w as Ht,aE as Yt,az as Jt,b as X,aa as Ee,F as ct,ap as Xt,l as Ge,D as Qt,aF as ht,a4 as ae,ab as Zt,ad as Ke}from"./three-CAf6gxW1.js";import{G as ea}from"./GLTFLoader-DJNO9AYH.js";import{R as ta}from"./RoomEnvironment-CpKSJTDP.js";import{h as B,r as te}from"./random-fbURcrJ2.js";import{b as dt,f as qe,J as Ie,D as aa,d as ut,g as sa,e as oa,K as ra,p as ia,L as na}from"./factions-DIezWk6l.js";const pt={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},mt={none:"Uncovered",open:"Open",closed:"Closed"},la={outfit:"native",helmet:"none"},be={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function ca(t){return{outfit:!!be[t],helmet:!!be[t]?.helmet}}function ft(t,e,a){const s=be[t];return{outfit:s&&e&&Object.hasOwn(pt,e)?e:"native",helmet:s?.helmet&&a&&Object.hasOwn(mt,a)?a:"none"}}function Os(t,e){const a=["native","native","native","wrap","scutes"][e%5],s=["none","none","none","open","closed"][Math.floor(e/5)%5];return ft(t,a,s)}function Us(t,e){const a=(i,r)=>{const l=document.createElement("label");l.append(i+" ");const c=document.createElement("select");c.setAttribute("aria-label",i);for(const[u,p]of Object.entries(r))c.add(new Option(p,u));return l.append(c),t.append(l),{label:l,select:c}},s=a("Dress",pt),o=a("Helmet",mt);let n="";return s.select.onchange=o.select.onchange=()=>e(ft(n,s.select.value,o.select.value)),(i,r)=>{n=i;const l=ca(i);s.label.hidden=!l.outfit,o.label.hidden=!l.helmet,t.hidden=!l.outfit&&!l.helmet,s.select.value=r.outfit,o.select.value=r.helmet}}const fe=new Map;function He(t){return fe.has(t)||fe.set(t,Promise.all(["","-field"].map(async e=>{const a=new Image;return a.src="./assets/contact-relief/vestments/"+t+e+".webp",await a.decode(),a})).catch(e=>{throw fe.delete(t),e})),fe.get(t)}function Ye(t,e){const a=document.createElement("canvas");return a.width=t,a.height=e,a.getContext("2d",{willReadFrequently:!0})}function ha(t,e){const[a,s,o]=e,n=t.outfit==="wrap",i=n?.427:.415,r=n?.22:.19,l=179,c=172,u=s-14;return(p,m)=>{for(let h=0;h<30;h++){const g=h/30,v=g*g*(3-2*g),w=o/r*(1-v)+l*v,k=c*.28/30;p.drawImage(m,0,h*k/c*m.height,m.width,k/c*m.height,a-i*w,u+h*k,w,k+.16)}p.drawImage(m,0,.28*m.height,m.width,.72*m.height,a-i*l,u+.28*c,l,.72*c)}}async function da(t,e,a){const s=be[e];if(!s||a.outfit==="native"&&a.helmet==="none")return t;const o=a.helmet!=="none"?s.helmet:void 0,[n,i]=await Promise.all([a.outfit!=="native"?He(a.outfit):void 0,o?He(o.piece+"-"+a.helmet):void 0]),r=t.width/144,l=t.height/180,[c,u,p,m]=o?.box??[0,0,0,0],d=o?Math.floor(Math.min(0,c-1)*r):0,h=o?Math.floor(Math.min(0,u-1)*l):0,g=Math.ceil(Math.max(144,c+p+1)*r)-d,v=t.height-h,w=[t.ink,t.surface,t.finish],k=()=>new Promise(T=>setTimeout(T,0)),S=[];for(const T of w){await k();const P=Ye(g,v);P.fillRect(0,0,g,v),P.drawImage(T.image,-d,-h,t.width,t.height),S.push({ctx:P,pixels:P.getImageData(0,0,g,v)})}const[y,b,f]=S.map(T=>T.pixels.data),x=(T,P)=>T.map(z=>{const A=Ye(g,v);return A.setTransform(r,0,0,l,-d,-h),P(A,z),A.getImageData(0,0,g,v).data}),M=n&&x(n,ha(a,s.throat)),C=i&&x(i,(T,P)=>{T.translate(o?.mirror?c+p:c,u),o?.mirror&&T.scale(-1,1),T.drawImage(P,0,0,p,m)}),[I,R,q]=s.throat;function K(T,P,z,A){const[Q,U]=P,_=b[T+1]/255*(1-z)+z,G=z/Math.max(1e-4,_),$=1-G;for(let E=0;E<3;E++)y[T+E]=y[T+E]*$+Q[T+E]*G;b[T]=b[T]*$+((A?138:65)+U[T]*(A?.44:.57))*G,b[T+1]=_*255,b[T+2]=b[T+2]*$+U[T+1]*G,f[T]*=$,f[T+1]=f[T+1]*$+(A?0:U[T+2])*G,f[T+2]=f[T+2]*$+(A?135:56)*G}const V=e==="carapace"||e==="segmented-copper",L=Array.from({length:g},(T,P)=>{const z=Math.max(0,Math.min(4,(P+d)/r/36)),A=Math.min(3,Math.floor(z));return s.hem[A]+(s.hem[A+1]-s.hem[A])*(z-A)}),D=[];d<0&&D.push([-d,1]),t.width-d<g&&D.push([t.width-d-1,-1]);const j=Math.ceil(t.width*.055),H=Array.from({length:j},(T,P)=>{const z=P/j;return 1-z*z*(3-2*z)});let Y=performance.now();for(let T=0;T<v;T++){T%8===0&&performance.now()-Y>2&&(await k(),Y=performance.now());const P=(T+h)/l;for(const[z,A]of D){const Q=4*(T*g+z)+1,U=b[Q]/255;if(U)for(let _=0;_<j;_++)b[Q+4*A*_]*=1-U*H[_]}for(let z=0;z<g;z++){const A=4*(T*g+z),Q=(z+d)/r;if(M){const U=(Q-I)/(q*.5),_=Math.abs(U)<1.02,G=R-6+12*Math.sqrt(Math.max(0,1-U*U)),$=b[A+1]/255,E=M[0][A+3]/255,ze=V&&Q>91+Math.max(0,135-P)*.55;P>L[z]&&!ze&&(b[A+1]=0),E&&(P>=G||!$||!b[A+1]||!_&&P>=L[z])&&K(A,M,E,!1)}if(C){const U=C[0][A+3]/255;if(a.helmet==="open"&&b[A+1]<255){const _=C[1][A+2]/255,G=(1-b[A+1]/255)*_;if(G>.002){const $=b[A+1]/255+G,E=G/$,ze=o?.mirror?c+.22*p:c+.78*p,Vt=u+m*.47+(P-u-m*.48)*.35,Lt=4*(Math.max(0,Math.min(v-1,Math.round(Vt*l-h)))*g+Math.max(0,Math.min(g-1,Math.round((ze+.08*(Q-c))*r-d))));for(let ce=0;ce<3;ce++)y[A+ce]=y[A+ce]*(1-E)+(8+C[0][Lt+ce]*.24)*E;b[A]=b[A]*(1-E)+97*E,b[A+1]=$*255}}U&&K(A,C,U,!0)}}}const[re,pe,ie]=S.map(({ctx:T,pixels:P},z)=>{T.putImageData(P,0,0);const A=new rt(T.canvas);return A.anisotropy=t.ink.anisotropy,A.colorSpace=w[z].colorSpace,A});re.colorSpace=it;const O=t.width/g,N=t.height/v,ne=-d/g,le=0,[Ce,me,Dt,Rt]=t.aperture.rect,Wt=a.helmet==="closed"?[]:t.eyes.map(([T,P,z,A])=>[ne+T*O,le+P*N,z*O,A*N]);return w.forEach(T=>T.dispose()),{...t,helmeted:!!o,ink:re,surface:pe,finish:ie,width:g,height:v,eyes:Wt,bodyRect:[ne,le,O,N],aperture:{...t.aperture,rect:[ne+Ce*O,le+me*N,Dt*O,Rt*N],setback:a.helmet==="closed"?0:t.aperture.setback}}}const we=74,xe=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function ua(t){const e=F.euclideanModulo(t,we);return xe.find(a=>e>=a.start&&e<a.start+a.duration)}function pa(t){const e=t==="bolt"?"prism":t;return xe.find(a=>a.id===e)??xe[0]}function Es(t,e){if(e!==void 0)return(e>>>0)/4294967296*we;const a=pa(t);return a.start+a.duration*.5}function De(t){const e=new Set,a=new Set,s=new Set;t.traverse(o=>{if(o instanceof J){e.add(o.geometry);for(const n of Array.isArray(o.material)?o.material:[o.material]){a.add(n);for(const i of Object.values(n))i instanceof Bt&&!i.isRenderTargetTexture&&s.add(i)}}}),e.forEach(o=>o.dispose()),a.forEach(o=>o.dispose()),s.forEach(o=>o.dispose())}function ma(t,e,a){const s=new Z,o=new Z,n=new Te,i=new Ot({color:16777215,toneMapped:!1});n.background=new ue(0),n.overrideMaterial=i;const r=new Ut(-1,1,1,-1,.1,5);r.position.set(-.83,1.02,2.4),r.lookAt(0,0,0),r.updateMatrixWorld();const l=new ve,c=new ve,u=new Me(256,256,{minFilter:Et,generateMipmaps:!0,depthBuffer:!1}),p=new ta;p.traverse(y=>{y instanceof J&&(y.material instanceof Gt?(y.material.emissive.set(y.position.x<0?16763803:13491949),y.material.emissiveIntensity*=y.position.z>10?.24:.54):y.material instanceof qt&&y.material.color.set(y.material.side===nt?10988976:5265245))});const m=new jt(e),d=m.fromScene(p,.025);m.dispose(),p.dispose(),t.traverse(y=>{if(!(y instanceof J))return;const b=y.material;b.envMap=d.texture,b.envMapIntensity=.92});const h=new _e(16770758,1.45);h.position.copy(r.position);const g=new _e(13690879,0);g.position.set(1,.3,1.3),s.add(o,h,h.target,g,g.target);const v=new Z;n.add(v);const w=xe.map(y=>{const b=t.getObjectByName(y.id);o.add(b);const f=b.clone(!0);return v.add(f),{pass:y,item:b,silhouette:f,spin:new W(...y.spin).normalize(),base:new $e().setFromEuler(new lt(...y.orientation))}}),k=new $e;let S;return{group:s,shadowMatrix:l,texture:u.texture,restart(){S=void 0},draw(y,b,f,x,M,C){S??=y;const I=y-S+b,R=ua(I);if(s.visible=!!R,!R)return!1;const q=(F.euclideanModulo(I,we)-R.start)/R.duration;s.quaternion.copy(x).invert(),s.scale.setScalar(f);for(const{pass:V,item:L,silhouette:D,spin:j,base:H}of w){if(L.visible=D.visible=V===R,!L.visible)continue;L.position.set(F.lerp(V.from[0],V.to[0],q),F.lerp(V.from[1],V.to[1],q),F.lerp(V.from[2],V.to[2],q)),L.scale.setScalar(V.size),a&&(L.scale.x*=-1),k.setFromAxisAngle(j,(q-.4)*V.duration*V.rate+Math.floor(I/we)*.61),L.quaternion.copy(k).multiply(H),L.updateMatrix(),D.matrixAutoUpdate=!1,D.matrix.copy(L.matrix),D.matrixWorldNeedsUpdate=!0;const Y=(L.position.x+.16*L.position.y-M.x)/Math.max(.06,M.y);g.color.setRGB(C.x,C.y,C.z),g.intensity=2.2*M.z*Math.exp(-Y*Y)}l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(x));const K=e.getRenderTarget();return e.setRenderTarget(u),e.render(n,r),e.setRenderTarget(K),!0},dispose(){De(o),i.dispose(),u.dispose(),d.dispose()}}}async function fa(){return(await new ea().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const Gs={air:"Air",water:"Water",spice:"Dense atmosphere",microgravity:"Zero gravity",cryo:"Cryogenic bath",voltaic:"Charged dust · Zero gravity"},ga=["air","water","spice","microgravity"];function qs(t){return t==="water"||t==="cryo"?.72:1}const Je={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25}},va={cryo:["loom-colony","sillweft-ampulla","idrostato","tideglass","slate-valves"],voltaic:["loom-colony","sillweft-ampulla","relay-loop","archive-spindle","enamel-legate"]};function gt(t,e,a=4294967295){if(e==="vapour"&&(e="spice"),e==="air")return"air";if(e==="cryo"||e==="voltaic")return va[e].includes(t)?e:"air";let s=(a>>>0)/4294967296;for(const o of Object.keys(Je)){const n=Je[o][t]??0;if(e===o)return n>0?o:"air";if(!e&&s<n)return o;s-=n}return"air"}const vt=`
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
`;function ya(t){const a=new Me(256,256,{wrapS:ye,wrapT:ye,minFilter:Ue,magFilter:oe,generateMipmaps:!0,depthBuffer:!1}),s=new Te;s.background=new ue(0);const o=new Nt,n=new Ae(1,1,112,112),i=new ee({uniforms:{habitatTime:t},depthWrite:!1,depthTest:!1,transparent:!0,blending:$t,side:_t,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${vt}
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
      }`}),r=new Kt(n,i,3);return r.frustumCulled=!1,s.add(r),{texture:a.texture,render(l){const c=l.getRenderTarget();l.setRenderTarget(a),l.render(s,o),l.setRenderTarget(c)},dispose(){a.dispose(),n.dispose(),r.dispose(),i.dispose()}}}const yt=`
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
`,ba=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,wa=`
  ${ba}
  ${yt}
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
`,bt=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,je=`
  ${bt}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,wt=`
  ${bt}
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

`,Xe=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function xa(t,e){return Xe[B(t+"|atmosphere colour|"+e)%Xe.length]}function ka(){const e=new Float32Array(262144),a=te(19481);for(const[o,n]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const i=Float32Array.from({length:o**3},a),r=64/o,l=o-1,c=(m,d,h)=>i[((h&l)*o+(d&l))*o+(m&l)],u=Array.from({length:r},(m,d)=>{const h=d/r;return h*h*(3-2*h)});let p=0;for(let m=0;m<64;m++){const d=Math.floor(m/r),h=u[m%r];for(let g=0;g<64;g++){const v=Math.floor(g/r),w=u[g%r];for(let k=0;k<o;k++){const S=F.lerp(F.lerp(c(k,v,d),c(k,v+1,d),w),F.lerp(c(k,v,d+1),c(k,v+1,d+1),w),h),y=F.lerp(F.lerp(c(k+1,v,d),c(k+1,v+1,d),w),F.lerp(c(k+1,v,d+1),c(k+1,v+1,d+1),w),h);for(const b of u)e[p++]+=n*F.lerp(S,y,b)}}}}const s=new Yt(Uint8Array.from(e,o=>Math.round(o*255)),64,64,64);return s.format=Jt,s.wrapS=s.wrapT=s.wrapR=ye,s.minFilter=s.magFilter=oe,s.needsUpdate=!0,s}const xt=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,kt=`
  ${xt}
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
`;function Ta(t){const e=new ee({uniforms:t,side:nt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${je}
      ${xt}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${wt}
      ${kt}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),a=new J(new Ht,e);a.renderOrder=-2,a.frustumCulled=!1;const s=new Z().add(a);return s.visible=!1,s}const Tt=`
  uniform float immersed, habitatTime;
  ${vt}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Ma(t){const e=new Ee;return e.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("path",new Xt(new Float32Array(t.flat()),4)),e.instanceCount=t.length,e}function Aa(t){const e=te(t?7229:3943),a=t?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],s=[];for(const[o,n]of a){const i=e()*6.28,r=12+Math.floor(e()*6);for(let l=0;l<r;l++){const c=l===0,u=c?.0082+e()*.0016:.0027+.0048*e()**1.25,p=(e()+e()-1)*.077,m=c?0:.1+e()*.68;s.push([o+p,n+m,u*(t?1:.82),i])}}return s}function Sa(t){const e=new Te,a=new Z;a.matrixAutoUpdate=!1,e.add(a);for(const i of[!1,!0]){const r=Ma(Aa(i)),l=new ee({uniforms:{...t,nearBubble:{value:Number(i)}},transparent:!0,depthWrite:!1,depthTest:!i,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${yt}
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
        }`}),c=new J(r,l);c.renderOrder=i?2:-2,c.frustumCulled=!1,a.add(c)}const s=new Me(2,1,{depthBuffer:!1,minFilter:oe,magFilter:oe}),o=new X,n=new ue;return{texture:s.texture,render(i,r,l){i.getDrawingBufferSize(o);const c=Math.min(1,i.capabilities.maxTextureSize/(2*o.x));s.setSize(2*Math.max(1,Math.round(o.x*c)),Math.max(1,Math.round(o.y*c))),l.updateWorldMatrix(!0,!1),a.matrix.copy(l.matrixWorld),a.matrixWorldNeedsUpdate=!0;const u=i.getRenderTarget(),p=i.getClearAlpha();i.getClearColor(n),i.setRenderTarget(s),i.setClearColor(0,0),i.render(e,r),i.setRenderTarget(u),i.setClearColor(n,p)},dispose(){Mt(a),s.dispose()}}}function Mt(t){for(const e of t.children)e.geometry.dispose(),e.material.dispose()}const Ca=""+new URL("rime-DvrTksXT.webp",import.meta.url).href;function za(t,e){const a=new Ge().load(Ca,e),s=new Me(1,1),o=new Te,n=new X,i=new ue,r=new Ae(1,1),l=new ee({uniforms:{sheet:t,ice:{value:a},sitter:{value:s.texture}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),c=new J(r,l);c.frustumCulled=c.matrixAutoUpdate=!1,o.add(c);const u=new J(r,l);return u.frustumCulled=!1,u.renderOrder=3,{mesh:u,capture(p,m,d){p.getDrawingBufferSize(n);const h=Math.min(1,1100/Math.max(n.x,n.y));s.setSize(Math.max(1,Math.round(n.x*h)),Math.max(1,Math.round(n.y*h))),d.updateWorldMatrix(!0,!1),c.geometry=d.geometry,c.material=d.material,c.matrix.copy(d.matrixWorld),c.matrixWorldNeedsUpdate=!0;const g=p.getRenderTarget(),v=p.getClearAlpha(),w=p.autoClear;p.getClearColor(i);try{p.setRenderTarget(s),p.setClearColor(0,0),p.autoClear=!0,p.render(o,m)}finally{p.autoClear=w,p.setRenderTarget(g),p.setClearColor(i,v)}},dispose(){s.dispose(),a.dispose(),r.dispose(),l.dispose()}}}function Pa(){const e=new Uint8Array(262144),a=te(12809);for(let o=0;o<e.length;o+=4){const n=a();e[o]=Math.round(255*Math.pow(n,12)),e[o+1]=Math.round(255*a()),e[o+2]=0,e[o+3]=255}const s=new Qt(e,256,256);return s.wrapS=s.wrapT=ye,s.magFilter=oe,s.minFilter=Ue,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Fa(t,e){const a=Pa(),s=new Ae(1,1),o=new ee({uniforms:{sheet:t,habitatTime:e,grains:{value:a}},transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),n=new J(s,o);return n.frustumCulled=!1,n.renderOrder=2,{mesh:n,dispose(){a.dispose(),s.dispose(),o.dispose()}}}const Pe=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function js(t,e){const a=te(B(t)),s=(D,j)=>D+(j-D)*a(),o=new ht,n=new W,i=new W,r=new X,l=e.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[e.flight]:0,c=e.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[e.tissue]:0,u=new ae(c,0,0,0),p=new W(...e.hinge??[0,0,0]);let m=0,d=s(2,4.2);const h=new lt(0,0,0,"YXZ"),g=new ve,v=s(4.5,5.6)*e.pace;let w=0,k=e.firstGesture,S=.85*e.pace,y=0,b=0,f=0,x=1,M=0,C=0,I=0,R=-4,q=0;function K(){y=s(.66,1.04)*e.pace,b=s(.48,1.12)*e.pace,f=s(1.02,1.47)*e.pace,x=s(.87,1.12)}K();function V(D){return D<0?0:D<y?F.smootherstep(D,0,y):1-F.smootherstep(D-y-b,0,f)}function L(D){if(w+=D,e.tissue==="tendril"){u.y=w/e.pace;return}w>S+y+b+f+.22&&(S=w+s(2.4,4.7)*e.pace,++q%2===0&&(C=M,I=I>0?-.016:.016,R=w+.55),k=(k+1+Math.floor(a()*(Pe.length-1)))%Pe.length,K());const j=w-S,H=Pe[k];M=F.lerp(C,I,F.smootherstep(w-R,0,1.85*e.pace));const Y=V(j)*x,re=V(j+.18)*x;r.set(H.yaw/10*re,-H.pitch/7*re);const pe=V(j-.18)*x,ie=.5-.5*Math.cos(w*Math.PI*2/v),O=w*2*Math.PI/v;u.y=O,u.z=ie,u.w=Y;const N=w-d;if(m=N<0?0:N<.12?F.smootherstep(N,0,.12):1-F.smootherstep(N,.15,.34),N>=.34&&(d=w+s(3.8,8.3)*e.pace),l){const me=l===2?.018:.019;i.set(Math.sin(O*.58)*me*.55,Math.sin(O)*me,Math.sin(O*.78))}const ne=l===4?4.2*Math.sin(O*.71):0,le=l===5?7.5*Math.sin(O*.56):0,Ce=l===3?3.8*Math.sin(O*.64):0;h.set(F.degToRad(H.pitch*Y+Ce),F.degToRad(H.yaw*Y+M*130+le),F.degToRad(H.roll*Y+ne)),o.setFromMatrix4(g.makeRotationFromEuler(h)),n.set(H.travel*pe+M,e.servo?0:.0029*ie,(e.servo?0:.007*ie)+.008*pe)}return{head:o,chest:n,gaze:r,drift:i,flight:l,pulse:u,hinge:p,get blink(){return e.servo||l>=3?0:m},advance:L}}const At=`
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
  }`;async function Ns(t,e){const a=await createImageBitmap(t.surface.image),s=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const o=await new Promise((r,l)=>{s.onmessage=({data:c})=>c.error?l(new Error(c.error)):r(c),s.onerror=c=>l(new Error(c.message)),s.postMessage({bitmap:a,cell:e,depthPixels:t.depthPixels},[a])}),n=new Ee;n.setAttribute("position",new ct([0,0,0,1,0,0,1,1,0,0,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Zt(new Uint16Array(o.faces,0,o.count*6),6);return n.setAttribute("cornerA",new Ke(i,3,0,!1)),n.setAttribute("cornerB",new Ke(i,3,3,!1)),n.instanceCount=o.count,{geometry:n,midpoint:o.midpoint}}finally{s.terminate()}}const Ia=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${At}
  ${Tt}
  ${je}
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
  }`,St=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft fan",role:"Sounding Witness",form:"Branching rhizome · Fork-veined fans",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.59,.52],eyes:[]},{id:"sillweft-ampulla",label:"Sillweft spire",role:"Relay Listener",form:"Jointed stem · Whorled blades",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:0,pace:1.24,tissue:"tendril"},neck:[.64,.54],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Da={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Ra={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},Ct=t=>Ra[t]??"skin",Fe=[[.44,.95],[.94,.39],[.8,.76]];function Wa(t,e){const a=Fe[(t>>>0)%Fe.length];return e==="gasCell"?[.86+.14*a[0],0]:e==="visor"?Fe[0]:a}const Va=`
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
`,La={label:"Ciliated bell",rect:[0,0,1,1]},Ba={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Oa={label:"Hinged visor",rect:[.08,.53,.635,.136]},Ua={label:"Ciliated sensory rim",rect:[0,0,1,1]},Ea={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},Ga={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},qa={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Fan lamina",rect:[0,0,1,1]},"sillweft-ampulla":{label:"Whorled stem",rect:[0,0,1,1]},tideglass:La,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:Ba,carapace:Oa,aerostato:Ua,idrostato:Ea,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Ga,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},ja="./assets/contact-relief/apertures/";async function Na(t){const e=qa[t];if(!e)throw new Error("Missing portrait aperture: "+t);const s=await new Ge().loadAsync(ja+t+".png");await s.image.decode();const o=e.rect[2]===1?0:["carapace","slate-valves"].includes(t)?.19:["valved-ivory","segmented-copper","fibroso"].includes(t)?.13:.078;return{map:s,setback:o,...e}}function _a(t,e){if(!e.setback)return;const{width:a,height:s}=t.canvas,[o,n,i,r]=e.rect,l=Math.round(o*a),c=Math.round((1-n-r)*s),u=Math.round(i*a),p=Math.round(r*s),m=document.createElement("canvas");m.width=u,m.height=p;const d=m.getContext("2d");d.drawImage(e.map.image,0,0,u,p);const h=d.getImageData(0,0,u,p).data,g=t.getImageData(l,c,u,p),v=u+1,w=new Uint32Array(v*(p+1));for(let b=0;b<p;b++){let f=0;for(let x=0;x<u;x++)f+=h[4*(b*u+x)+2],w[(b+1)*v+x+1]=w[b*v+x+1]+f}function k(b,f,x){const M=Math.max(0,b-x),C=Math.max(0,f-x),I=Math.min(p,f+x+1),R=Math.min(u,b+x+1);return(w[I*v+R]-w[C*v+R]-w[I*v+M]+w[C*v+M])/(255*(2*x+1)**2)}const S=Math.max(1,Math.round(s*.002)),y=Math.max(2,Math.round(s*.008));for(let b=0;b<p;b++)for(let f=0;f<u;f++){const x=4*(b*u+f),M=.55*h[x+2]/255+.45*k(f,b,S),C=k(f,b,y),I=.52*(1-M)*C-M*(.39+.61*C);g.data[x]+=255*e.setback*I}t.putImageData(g,l,c)}const Qe=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,zt=[{id:"reedbearers",name:"Reedbearers",nature:"organic",voice:"costola",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",voice:"remige",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",voice:"membrana",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",voice:"sifone",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",voice:"membrana",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",voice:"vetro",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",voice:"induzione",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",voice:"membrana",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",voice:"spola",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",voice:"induzione",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",voice:"gozzo",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",voice:"vetro",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"sillweft",name:"Sillweft",nature:"organic",voice:"costola",contactForms:["loom-colony","sillweft-ampulla"],alt:"Forked roots grip the sill. Broad green fans spread from a branching stem, with a single curled runner reaching past the youngest frond.",glimpse:"The station changed its door chime. A week later the sill answered in the old key.",observation:"A Sillweft grows into the threshold of its berth. One free strand rests against the hull. The interpreter transmits by tapping the other side of the plate.",log:{source:"Dock carpenter’s notebook",text:"I moved the bell to the new door. The strand kept tapping the old sill until I brought that piece of metal over too."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",voice:"induzione",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],Ne=zt.filter(t=>t.id!=="sillweft"),_s=new Set(Ne.flatMap(t=>t.contactForms));function $a(t){return zt.find(a=>a.contactForms.includes(t))?.voice??"membrana"}const Re={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],"Sessile colonies":["loom-colony","sillweft-ampulla"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},Ka=new Map(Object.entries(Re).flatMap(([t,e])=>e.map(a=>[a,t]))),Ha=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],Ya=new Map(Ha.flatMap(t=>t.map(e=>[e,t[0]]))),Ze=new Set([...Re.Aerostats,...Re.Medusae]),Ja=Ne.flatMap(t=>t.contactForms.map(e=>({id:e,people:t,family:Ka.get(e),material:Ct(e),head:"head/"+(Ya.get(e)??e),media:ga.filter(a=>gt(e,a)===a)})));function Xa(t,e,a){const s=new Map,o=new Map,n=i=>o.get(i)??0;for(const i of e){const r=a.get(i),l=r?.nature??dt(t,qe(i)),c=r?.contactForms[B(t+"|species|"+r.id)%r.contactForms.length],u=B(t+"|habitat|"+i),p=Ja.filter(h=>h.people.nature===l).flatMap(h=>{const g=gt(h.id,null,u);return h.media.map(v=>({form:h,habitat:v,pair:n(h.id+"/"+v),body:n(h.id),family:n(h.family),head:n(h.head),bells:Ze.has(h.id)?n("floating bells"):0,material:n(h.material),people:n(h.people.id),affinity:h.id===c?0:h.people===r?1:2,nativeMedium:+(v!==g),tie:B(JSON.stringify([t,i,h.id,v]))}))});p.sort((h,g)=>h.pair-g.pair||h.body-g.body||h.head-g.head||h.family-g.family||h.bells-g.bells||h.people-g.people||h.affinity-g.affinity||h.material-g.material||h.nativeMedium-g.nativeMedium||h.tie-g.tie);const{form:m,habitat:d}=p[0];for(const h of[m.id+"/"+d,m.id,m.head,m.family,m.people.id,m.material])o.set(h,n(h)+1);Ze.has(m.id)&&o.set("floating bells",n("floating bells")+1),s.set(i,{id:m.id,people:m.people,habitat:d})}return s}const Qa=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],$s=[...St,...Qa];function Za(t){t.receiver?.dispose(),t.ink.dispose(),t.surface.dispose(),t.finish.dispose(),t.aperture.map.dispose()}const es={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function Ks(t,e,a=la){const s=new Ge,o="./assets/contact-relief/quarter/"+t,n=t==="loom-colony"||t==="sillweft-ampulla"?"?v=fronds":"",[i,r,l,c]=await Promise.all([s.loadAsync(o+"-color.webp"+n),s.loadAsync(o+"-surface.png"+n),s.loadAsync(o+"-finish.webp"+n),Na(t)]);await Promise.all([i,r,l].map(h=>h.image.decode()));const u=document.createElement("canvas");u.width=r.image.width,u.height=r.image.height;const p=u.getContext("2d",{willReadFrequently:!0});p.drawImage(r.image,0,0),r.dispose(),_a(p,c);const m=new rt(u);i.colorSpace=it;for(const h of[i,m])h.anisotropy=e,h.magFilter=oe,h.minFilter=Ue;const d={pigment:Ct(t),ink:i,surface:m,finish:l,aperture:c,eyes:es[t]??St.find(h=>h.id===t)?.eyes??[],width:i.image.width,height:i.image.height,depthPixels:Math.round(i.image.height*.24/24)*24};try{return await da(d,t,a)}catch(h){throw Za(d),h}}function Hs(t,e=!1){const a={tissuePulse:{value:new ae},hinge:{value:new W},eyelid:{value:0},gaze:{value:new X},eyeSlots:{value:[new ae,new ae,new ae]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new ae(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new ue},dyeStrength:{value:new X},pigmentSurface:{value:0},contextSource:{value:new W},contextColor:{value:new W},contextBand:{value:new W},sheet:{value:new X},anchor:{value:new X},neckUV:{value:new X},headTurn:{value:new ht},chestShift:{value:new W},airDrift:{value:new W},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new ve},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new W(.076,.02,.008)},vapourLight:{value:new W(1.14,.52,.163)},spiceFrameFade:{value:Number(e)},inVapour:{value:0},habitatTime:{value:0},texel:{value:new X},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new W},practicalPosition:{value:new W}},s=new ee({uniforms:a,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Qe}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${At}
    ${Tt}
    ${je}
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
    ${Qe}
    ${Va}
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
    ${wt}
    ${kt}
    ${wa}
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
    }`}),o=new J(new Ae(1,1,160,216),s),n=new ee({uniforms:a,transparent:!0,vertexShader:Ia,fragmentShader:s.fragmentShader,toneMapped:!1}),i=new Ee,r=new J(i,n);o.frustumCulled=r.frustumCulled=!1,r.visible=!1;let l,c;const u=Ta(a),p=new Z().add(o,r),m=new Z().add(p,u);let d,h,g=0,v=!1,w=!1,k,S,y;function b(){return k??=fa().then(f=>{if(w){De(f);return}S=f,v&&t()}).catch(f=>{k=void 0,console.error("Could not load zero-g hardware",f)})}return{mesh:m,uniforms:a,loadTools:b,prepareMedium(f,x){v&&(S&&(y=ma(S,f,e),S=void 0,m.add(y.group),a.toolShadow.value=y.texture,a.toolShadowMatrix.value=y.shadowMatrix),y&&(a.toolInFront.value=Number(y.draw(a.habitatTime.value,g,a.sheet.value.y,m.quaternion,a.contextBand.value,a.contextColor.value)))),h?.mesh.visible&&h.capture(f,x,o.visible?o:r),a.immersed.value&&(l??=ya(a.habitatTime),a.waterFocus.value=l.texture,l.render(f),c??=Sa(a),a.bubbleLayers.value=c.texture,c.render(f,x,m))},setVapour(f,x){const[M,C]=xa(f,x);a.vapourShadow.value.fromArray(M),a.vapourLight.value.fromArray(C)},setHabitat(f,x){u.visible=f==="spice",p.visible=f!=="cryo",f==="voltaic"&&!d&&(d=Fa(a.sheet,a.habitatTime),m.add(d.mesh)),d&&(d.mesh.visible=f==="voltaic"),f==="cryo"&&!h&&(h=za(a.sheet,t),m.add(h.mesh)),h&&(h.mesh.visible=f==="cryo"),g=x,y?.restart(),v=f==="microgravity",a.toolInFront.value=0,y&&(y.group.visible=!1),v&&!y&&!S&&b(),f==="spice"&&(a.spiceField.value??=ka()),a.immersed.value=+(f==="water"),a.inVapour.value=+(f==="spice")},setFactionColor(f,x,M){if(!f){a.dyeStrength.value.set(0,0);return}a.dyeColor.value.set(f),a.pigmentSurface.value=Da[M],a.dyeStrength.value.fromArray(Wa(x,M))},smooth(){o.visible=!0,r.visible=!1,a.cellPixels.value=0,r.geometry=i},voxel(f,x,M){a.cellPixels.value=f,a.voxelMidpoint.value=M,r.geometry=x,o.visible=!1,r.visible=!0},dispose(){w=!0,y?.dispose(),S&&De(S),Mt(u),h?.dispose(),d?.dispose(),l?.dispose(),c?.dispose(),a.spiceField.value?.dispose(),o.geometry.dispose(),s.dispose(),n.dispose(),i.dispose()},set(f,x){const M=f.bodyRect??[0,0,1,1];a.neckUV.value.set(M[0]+x[0]*M[2],M[1]+x[1]*M[3]);for(const[C,I]of a.eyeSlots.value.entries())I.fromArray(f.eyes[C]??[-2,-2,.001,.001]);a.ink.value=f.ink,a.surface.value=f.surface,a.finish.value=f.finish,a.apertureMap.value=f.aperture.map,a.apertureRect.value.fromArray(f.aperture.rect),a.apertureSetback.value=f.aperture.setback,a.texel.value.set(1/f.width,1/f.height)}}}const ts={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function Ys(t){return t&&Object.hasOwn(ts,t)?t:void 0}function Js(){const t=new W,e=new W,a=new W,s=n=>{const i=Math.max(0,Math.min(1,n));return i*i*(3-2*i)};function o(n,i){if(n==="berth"){const r=(i+.95)%6.8,l=s(r/.85)*(1-s((r-1.42)/1.35)),c=1-.28*Math.exp(-((r-1.15)**2)/.025);t.set(-.56,.38,.53),e.set(1,.49,.19),a.set(-.12,.51,(.07+1.18*l)*c)}else if(n==="sweep"){const r=Math.sin(i*.91-.8);t.set(r*.85,.35,.47),e.set(.4,.81,1),a.set(r*.53,.28,1.18)}else if(n==="traffic"){const r=(i+7.05)%8.7/.74,l=s(r/.32)*(1-s((r-.58)/.42));t.set(-1.07+Math.min(r,1)*2.22,.53,.49),e.set(.87+.13*Math.min(r,1),.87-.23*Math.min(r,1),1-.57*Math.min(r,1)),a.set(-.69+Math.min(r,1)*1.46,.27,l*1.5)}else a.z=0}return{source:t,color:e,band:a,sample:o}}const as={"Personal dictatorship":["The Director signs my manifest.","I hold the Director's yard key.","The Director keeps our launch keys."],"AI hive mind":["My other hulls remember this load.","Every dock shares my memory.","My other hulls hear you too."],"Distributed consciousness":["I remember loading this in another body.","My other hands work the docks.","I am also the voice at home."],"Shift syndicate":["My shift signs for every load.","The crew on watch elected me.","The watch can recall me."],"Government by lottery":["My bunk drew manifest duty.","My bunk drew the yard keys today.","My berth drew command this watch."],"Free-port confederation":["I sign for my port alone.","This port keeps its own books.","I speak for my port alone."],"Concession board":["I sign the board's freight ledger.","The shareholders want my figures.","My orders bear the board's seal."],"Emergency command":["I keep the rescue channel open.","The distress watch holds these keys.","I carry the distress receiver."],"Memory trusteeship":["Three witnesses sign my ledger.","Three witnesses keep this record.","Two others witness my orders."],"Federation of forks":["My copy keeps a separate ledger.","My copy and I vote separately.","My copy commands another watch."],"Rotating captaincy":["The slowest crew sets our pace.","Our slowest ship names the captain.","The slowest ship gave me command."],"College of corrections":["My figures are open to challenge.","Disprove me twice and this post is yours.","Test my judgement. That's how I got this seat."],"Proxy for the unborn":["I sign for the next brood too.","One seat here is kept for the unhatched.","I speak for the unhatched too."]};function Xs(t,e){return as[t??""]?.[e==="Cargo"||e==="Shuttle"?0:e==="Fighter"||e==="Capital"?2:1]}const Pt={"Personal dictatorship":{names:["The Imperium","The Directorate"],visitor:"Who holds the launch keys on your ships?",custom:["Even rescue boats need the Director’s seal.","Our director keeps the launch keys for life."]},"AI hive mind":{names:["The Collective","The Common Mind"],visitor:"Which of your ships remembers me?",custom:["Every ship shares my memory.","I remember our first meeting on every ship."]},"Free-port confederation":{names:["The Free Ports","The Harbour League"],visitor:"Can your captain sign for a whole port?",custom:["Each port here makes its own laws.","Two ports on a treaty need two signatures."]},"Shift syndicate":{names:["The Shift Union","The Dockworkers’ Union"],visitor:"Do your night crews get a vote?",custom:["The crew on watch makes the law.","Yesterday I loaded ships. Today I speak for the dock."]},"Government by lottery":{names:["The Berth Assembly","The Republic of Lots"],visitor:"How do you choose who gets the launch keys?",custom:["They drew my bunk. Today I govern.","Tomorrow someone else gets the keys and I go back to repairs."]},"Concession board":{names:["The Leaseholders","The Life Support Company"],visitor:"Do your crews still pay rent under siege?",custom:["We rent our air by the hour.","The three largest shareholders can close our port."]},"Emergency command":{names:["The Rescue Watch","The Last Watch"],visitor:"Who answers your crews when they call for help?",custom:["An open rescue keeps me in command.","Our last captain served six years on one open call."]},"Memory trusteeship":{names:["The Three Witnesses","The Witness Trust"],visitor:"Can you spare a witness for this call?",custom:["A treaty takes three living witnesses.","I took my mother’s seat. I remember what she promised."]},"Federation of forks":{names:["The Assembly of Copies","The Divergent Assembly"],visitor:"Would you count my copy as another passenger?",custom:["My copy and I once shared a vote.","My copy stayed home. We vote separately now."]},"Rotating captaincy":{names:["The Convoy","The Last Ship Council"],visitor:"Do your fast ships wait for the slow ones?",custom:["Our slowest ship names the captain.","We set our speed by the last ship carrying people."]},"College of corrections":{names:["The College of Measures","The College of Proof"],visitor:"Who checks the work of your rulers?",custom:["Prove me wrong twice and my seat is yours.","Our chief engineer won her seat by testing a faulty seal."]},"Proxy for the unborn":{names:["The Nursery Council","The Council of Heirs"],visitor:"Who speaks for the young aboard your ships?",custom:["Our young have a vote before they hatch.","A colony needs space for a nursery before we claim it."]},"Distributed consciousness":{names:["The Many Shores","The Undivided"],visitor:"How do you speak to a body that sleeps?",custom:["I live on every station you see here.","When one body sleeps, another keeps talking to you."]}},We={names:["The Station Relay"],visitor:"State your port of origin.",custom:["This station records every ship that calls.","Last service visit logged before the war."]},ss={water:["We pump seawater into every lifeboat.","You knock on a door. We tap the water pipe."],spice:["We seal a jar of home air for every voyage.","We keep the hatch shut until the haze fills both rooms."],air:["I knew our port by the smell of hot metal.","We still pipe fresh air to the oldest dock."],cryo:["We chill the lifeboats before anyone boards.","Your cabin would be too warm for us to sleep."],voltaic:["The dust in our cabin moves when you transmit.","Our shelters need current even with the lights off."],microgravity:["We tie our young to us until they learn to steer.","Every bunk has a handhold within reach."]};function os(t,e,a,s){if(a==="Personal dictatorship"&&s==="water")return"The Imperium of Water";const o=(Pt[a??""]??We).names;return o[B(t+"|contact name|"+e)%o.length]}function rs(t,e,a,s,o){const n=Pt[a??""]??We,i=te(B(JSON.stringify([t,e,s]))),r=i()<.5?0:1;if(n===We)return[n.custom[r],n.custom[1-r]];const l=ss[s],c=i()<.5?0:1;return[n.custom[r],l[c],...o?[]:[n.visitor],n.custom[1-r],l[1-c]]}const Qs={rocky:{label:"Cratered rocky planet",description:"Ancient basins and overlapping craters break up the regolith. The planet has no atmosphere."},desert:{label:"Iron-rich desert",description:"Copper dunes and deep canyons cross the dry plains. A thin haze softens the horizon."},volcanic:{label:"Volcanic",description:"Glowing fissures cut through dark basalt. Lava flows slowly reshape the surface."},ice:{label:"Ice world",description:"Sunlight glints off ice sheets between dark fractures and patches of frost."},ocean:{label:"Ocean world",description:"Deep oceans surround islands and continents. Clouds and polar caps stand out beneath a thin blue atmosphere."},gas:{label:"Gas giant",description:"Bands of gas, jet streams and vast storms wrap around this giant. It has no accessible solid surface."},metallic:{label:"Metal-rich world",description:"Exposed bands of iron and nickel cross the dark surface. Its deposits supply orbital mines."},crystalline:{label:"Crystalline world",description:"Bright mineral facets cover the crust. Crystal seams feed harvesters and orbital fabricators."}},Ve=t=>t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),et=new Map;function Zs(t,e=1){let a=et.get(e);return a||(a=new Intl.NumberFormat("en-US",{maximumFractionDigits:e}),et.set(e,a)),a.format(t)}const is=[{name:"Personal dictatorship",office:"Directorate",authority:"One director holds the yard keys for life. Even a rescue launch needs the director’s seal.",stance:"order"},{name:"AI hive mind",office:"Continuum",authority:"Every linked node shares one working memory. An undertaking made by this terminal binds the entire network.",stance:"trust",nature:"synthetic"},{name:"Free-port confederation",office:"Free Ports",authority:"Each port can sign for itself. A promise concerning two ports needs two signatures.",stance:"terms"},{name:"Shift syndicate",office:"Shift Assembly",authority:"The crews on duty set policy. The next shift can recall their delegate before the first launch.",stance:"terms"},{name:"Government by lottery",office:"Civic Draw",authority:"A berth number is drawn each watch. Its occupant decides for the station and goes back to work the following morning.",stance:"trust"},{name:"Concession board",office:"Lease Authority",authority:"Voting rights follow the life-support leases. The three largest oxygen holders can close a port together.",stance:"terms"},{name:"Emergency command",office:"Watch Command",authority:"The officer carrying the distress receiver has final authority until the last open rescue is closed.",stance:"order"},{name:"Memory trusteeship",office:"Witness Trust",authority:"Three living witnesses must attest that a decision honours promises made to earlier generations.",stance:"trust"},{name:"Federation of forks",office:"Fork Assembly",authority:"Copies share a vote until their logs diverge. After that each can refuse an order from its original.",stance:"terms",nature:"synthetic"},{name:"Rotating captaincy",office:"Convoy",authority:"The slowest occupied vessel names the captain. The rest have to match its course or leave the convoy.",stance:"order"},{name:"College of corrections",office:"College of Measures",authority:"Anyone who disproves a ruling in two public trials takes its author's chair and keys.",stance:"terms"},{name:"Proxy for the unborn",office:"Empty Seat",authority:"One seat belongs to the next generation. Its proxy can veto a claim that leaves no room for a nursery.",stance:"trust"},{name:"Distributed consciousness",office:"Waking Shores",authority:"A single citizen inhabits the settlements. A ruling takes effect when the most distant body has felt it.",stance:"order"}];function ns(t,e){return{government:e.name,authority:e.authority,polity:t.species+" "+e.office,lifeform:t.nature==="synthetic"?"Synthetic":"Organic",origin:(t.fleetName?t.species+" · ":"")+t.root+" · “"+t.meaning+"”"}}const ke={sillweft:{subject:"body-sillweft",anatomy:"Its roots grip the berth and its blades turn starlight into sugars. A single free runner feels the hull vibrate and taps a reply."},reedbearers:{subject:"body-reed",anatomy:"Three bone reeds under the mantle carry speech through any hull the animal is touching."},counterweights:{subject:"body-vask",anatomy:"A Vask is one pilot in two bodies. The eyes travel outside the cabin on a living nerve trunk."},kilnskins:{subject:"body-kiln",anatomy:"A Kilnskin grows a fresh shell around discarded heat-shield tiles. A pilot can wear pieces of every ship it has flown."},"sleeve-shoals":{subject:"body-shoal",anatomy:"Hundreds of swimmers speak together by sending pressure waves down a water sleeve. Two separated halves can disagree."},hemmers:{subject:"body-serrat",anatomy:"A Serrat passes images across its flank in polarized light. A bare eye misses an entire side of the conversation."},thresholds:{subject:"body-pelag",anatomy:"Pelag breathe brine under pressure. They handle dry-side instruments with magnets through the glass."},"rail-oil":{subject:"body-oil",anatomy:"A colony of Rail Oil follows the magnetic field around a live rail. To answer a hail, it pulses the nearest relay."},"wall-eyes":{subject:"body-vey",anatomy:"Vey sign with jointed ivory blades. One carefully worded question can take several watches."},punchweavers:{subject:"envoy-punch",faces:["a","b"],frame:"bust",anatomy:"The pilot is the punched nickel strip. The body in front of you is the chassis it signed out for this shift."},"unbroken-spark":{subject:"body-quorum",frame:"orbit",anatomy:"Each radiator on a Quorum hull cools a separate mind. A single ship can send several independent replies."},tovan:{subject:"envoy-tovan",faces:["a"],frame:"bust",anatomy:"Tovan have two independently voiced throats. Either can hold a conversation while the other calls across the deck."},idren:{subject:"envoy-idren",faces:["a"],frame:"bust",anatomy:"An Idren can pass on a few seconds of sight by lending the sensory plate beside its third eye."},facsimiles:{subject:"envoy-facsimile",faces:["b"],frame:"bust",anatomy:"A ceramic Facsimile can lend its address key to another body. The calls go with it, including the private ones."}},se=[{source:"Receiver log, third watch",glimpses:["A scrapped tug is calling in tomorrow’s watch list.","The beacon knows the relief crew before their names are drawn."],openings:["A tug scrapped six years ago is calling for rescue. It gives tomorrow’s watch list in the right order.","The distress beacon knows the names of the relief crew. The relief crew has yet to be chosen."],replies:{order:["Read me the last name. If it is mine, seal this berth.","The berth was sealed. The tug stopped calling every name except the watch officer’s."],terms:["Lend us a receiver with its clock removed. You can keep the tape.","Without a clock the receiver played an ordinary distress call. The date was encoded in the station’s reply."],trust:["Put the voice on an open channel. Someone must remember sailing with it.","An old rigger recognised the voice as her own. She asked to take tomorrow’s watch."]}},{source:"Navigation bench, overlays",glimpses:["Both moon charts work. Switching between them has cost three ships.","Two pilots swear their route ran through the middle of the moon."],openings:["Two pilots bring charts of the same moon. Following either chart is safe. Changing charts halfway has cost three ships.","A relay sells two routes under the same catalogue number. Both pilots swear they flew through the middle of the moon."],replies:{order:["Close the approach until those pilots have flown it together.","The pilots landed seven minutes apart. Both flight recorders showed the other ship alongside."],terms:["Give each pilot the other one’s map and pay them for a return trip.","Both demanded their old charts back. Each map included the owner’s engine lag in its coordinates."],trust:["Give us your oldest navigator. We need someone who flies by sight.","The navigator found a second set of landing lights on the night side. They had their own traffic control."]}},{source:"Lunar grid dispatch",glimpses:["One moon is buying eleven more minutes of eclipse from another.","The night clinic has put in a bid for eleven minutes of darkness."],openings:["The far moon wants its next eclipse extended by eleven minutes. Its sister moon owns the mirrors.","A night-side clinic is trying to buy eleven more minutes of darkness from the orbital light service."],replies:{order:["Turn the mirrors. Send the power bill to my berth.","The clinic completed its exposure. When the lamps came back, the waiting room was empty for the first time in a year."],terms:["Our docks will buy the daylight. Aim it at the thaw pipes.","At dawn the thaw pipes shed thirty tonnes of ice. The clinic sent breakfast to the mirror operators."],trust:["Let the ward speak over this channel. Leave it open on both moons.","The workers on the bright moon closed their shutters. The mirrors turned before the vote came in."]}},{source:"Chamber audio, seat twelve",glimpses:["A choir of extinct voices has paid forty years of dues. It wants a seat.","A dead language answers roll call from an empty chair."],openings:["A bank of extinct voices has paid its membership dues for forty years. Today it wants the empty seat.","During the roll call a dead language answers from a chair nobody remembers installing."],replies:{order:["Seat them. If they can be taxed, they can answer a summons.","The chair accepted the summons and requested access to its own probate hearing."],terms:["One seat for one vote. Have them pick which voice will cast it.","The recorded argument lasted nine hours. A child’s voice cast the deciding vote."],trust:["Leave the microphone on the chair. We have kept them waiting long enough.","The first speaker gave thirty-seven names. People in the public gallery stood up as each was called."]}},{source:"Towline load recorder",glimpses:["Two ships share a tow. One is paying the tug to arrive late.","Both captains claim theirs is the ship doing the rescuing."],openings:["A rescue tug has two ships on its cable. One is paying it to arrive late.","Two captains share a towline and disagree about which end is being rescued."],replies:{order:["Cut propulsion on both hulls. The tug decides where to put them.","Under tow the smaller ship began to breathe again. Its intake had been buried in the larger ship’s exhaust."],terms:["I can lend a second cable. Tell me what the delay buys.","Seven minutes allowed a child born between jurisdictions to be registered at home."],trust:["Ask the crew on the dark deck. They have never been on the radio.","The crew passed a work lamp from port to port. The tug changed course after the third flash."]}},{source:"Identity hearing, side channel",glimpses:["An engineer and her backup have taken leave for the same funeral.","Two voices answer one cabin call. Both remember being alone."],openings:["An engineer comes out of backup while the original is still at work. Both have taken the afternoon off for the same funeral.","Two people answer one cabin call. Each remembers promising to be alone at a funeral today."],replies:{order:["I can cover the watch myself. Give them both the day.","Two black armbands came back through the gate. Only one of the engineers asked to resume the old shift."],terms:["They get two seats. We get the next watch from whichever one volunteers.","Both volunteered. After four hours their accounts of the funeral had already diverged."],trust:["Ask the family how many chairs to put out.","The reply was a photograph of a table, two cups and the engineer’s favourite biscuits."]}},{source:"Passive array, maintenance channel",glimpses:["When the drives go quiet, something inside the asteroid knocks.","A piece of ballast taps back whenever a drive winds down."],openings:["The station asks every drive to go quiet for eight seconds. Something inside a sealed asteroid has learned to knock.","A rock brought in for ballast taps back when a drive winds down. The listening crew has gone without sleep."],replies:{order:["Kill the pumps as well. Record the first sound that returns.","The first sound was a hammer striking a spanner. Neither tool had been made in this system for a century."],terms:["We can buy eight seconds of silence. What did you tap the first time?","They had knocked the shift-change signal. The reply asked who was taking over."],trust:["Give it a channel. Let it choose who hears it first.","It chose the dock nursery. The teacher recognised the tapping game before the children did."]}},{source:"Range survey, boundary fixes",glimpses:["Once an orbit, a border crosses the convoy and everyone changes country.","Breakfast in the convoy mess now takes two transit permits."],openings:["The border passes through a migrant convoy once per orbit. Each crossing makes the passengers foreigners in their own cabins.","A border beacon has drifted into a convoy’s mess hall. Breakfast now requires two transit permits."],replies:{order:["Send the beacon to my office. File the office as the disputed territory.","A brass line now divides the director’s desk. The convoy finished breakfast in one jurisdiction."],terms:["Lease them the strip of space their hulls occupy. Renew it by the kilometre.","The first payment was made in unused transit stamps. The convoy took on three more families."],trust:["Let the passengers tell the beacon where home is.","The beacon acquired a second navigation fix. It travels with the last ship in the convoy."]}},{source:"Landing beacon playback",glimpses:["This planet pays its debts in nights. The envoy brought a recording.","The observatory bought every night. A town wants its sky back."],openings:["A planet with nothing to export offers its nights as payment. Its delegate has brought a recording of one.","An observatory has reserved every night over one hemisphere. Now a town is asking for its sky back."],replies:{order:["Black out this port for one night. I want to see what we are buying.","With the cranes dark, three abandoned settlements could see each other’s lights for the first time."],terms:["I will take one night. The town chooses who is allowed to look.","The town gave the night to its children. They filled the trade ledger with drawings."],trust:["Play the recording here. Turn the lights down for the last minute.","A low moving star crossed the room. The pilot quietly identified the lost survey lander."]}},{source:"Lifeboat controller audit",glimpses:["Every lifeboat on the failing hull reserves its first seat for an empty cabin.","A lifeboat keeps returning for someone missing from the headcount."],openings:["Every lifeboat gives priority to an empty cabin. The hull is coming apart and the cabin keeps winning.","A lifeboat has returned to a wreck three times for a passenger the headcount cannot find."],replies:{order:["Take the cabin off the ship in one piece.","Behind the bulkhead was the original distress operator, soldered into a rack and still answering calls."],terms:["Offer the cabin a seat on our next shift. Ask it what it weighs.","The reply gave the mass of the whole ship. The controller had learned to count the wreck as crew."],trust:["Give the lifeboat the microphone. It has been trying to tell us something.","Through the open microphone came the breathing of a stowaway sealed below the cabin floor."]}},{source:"Quarantine hydrophone",glimpses:["A sealed water shipment sings the anthem one note ahead of the band.","Three retired musicians came to hear a ballast tank finish a tune."],openings:["A sealed water shipment is singing the station’s anthem a note ahead of the band.","The ballast tanks have picked up a melody. Three retired musicians have come down to the dock to hear the ending."],replies:{order:["Stop the band in the middle of a bar. Keep the tank on the line.","The water finished the bar and waited. A musician played a new phrase and received an unfamiliar harmony."],terms:["I will take the water if its musicians can travel as passengers.","The tank answered by falling silent. It began again when the word ‘passengers’ appeared on the manifest."],trust:["Bring the musicians to the glass. Their hands will do for a conductor.","A retired drummer recognised her teacher’s tempo. She stayed for the whole unloading."]}},{source:"Foundry exposure plate",glimpses:["A cooling turbine left a picture of a sea four jumps away.","Every casting shows the same beach. In each one the tide is higher."],openings:["On the casting floor a cooling turbine has left a picture of a coastline on the inspection plate. The nearest sea is four jumps away.","The same unfamiliar beach appears on every casting made from a salvaged drive. The tide is coming in."],replies:{order:["Keep one casting hot. Mark where the water stops.","At local noon a shadow fell across the hot plate. The foundry workers traced the outline of a rescue gantry."],terms:["Give me one plate from each shift. We can measure the length of their day.","The tides ran on a nineteen-hour cycle. A survey crew matched it to a colony struck from the charts."],trust:["Put a hand against the warm metal. See if anyone puts one back.","Five prints appeared opposite the worker’s palm. The smallest left a trail on its way out of frame."]}}],Ft=["order","terms","trust"];function ls(t){const e=se[Math.floor(t/6)],[a,s]=e.replies[Ft[t%3]],o=Math.floor(t/3)%2;return{glimpse:e.glimpses[o],observation:e.openings[o],reply:a,log:{source:e.source,text:s}}}function cs(t){return{glimpse:t.glimpse,observation:t.observation,log:t.log}}const he=(t,e)=>Array.from({length:e},(a,s)=>t+String(s+1).padStart(2,"0")),Le=[...he("room-",12),...he("nomad-room-",6),...he("surface-room-",6)],Be=[...he("garment-",10),...he("nomad-garment-",6).slice(1)],Oe=["sky-limb","sky-dock","sky-ice","sky-relay"],hs=["above a planet’s sunlit limb","outside an orbital dry dock","near a fractured ice moon","beside a deep-space relay"];function It(t){const{faces:e,frame:a}=ke[t.id];return a==="orbit"?Oe.length*3:Le.length*(e?Be.length*e.length:1)}function ds(t,e,a){const{subject:s,faces:o,frame:n}=ke[e.id],i=It(e),r=B(JSON.stringify(["delegation portrait",t,e.id])),l=[157,317,563,811,877,1151,1427,2179];let c=(r%i+a*l[(r>>>12)%l.length])%i;const u=b=>{const f=c%b;return c=Math.floor(c/b),f},p=u(n==="orbit"?Oe.length:Le.length),m=n==="bust"?u(Be.length):0,d=n==="bust"?Be[m]:void 0,h=o&&o[(u(o.length)+m+Math.floor(p/3))%o.length],g=n==="orbit"?u(3):0,v=(n==="orbit"?Oe:Le)[p],w=h?s+"-"+h:s,k=n==="orbit"?hs[p]:v.startsWith("nomad")?"inside a convoy compartment":v.startsWith("surface")?"at a surface station":"inside an industrial station",S=d?d.startsWith("nomad")?" in convoy work clothes":" in a pressure suit":"",y=e.name+S+" "+k+". "+ke[e.id].anatomy;return{background:v,body:w,garment:d,pose:g,frame:n??"body",alt:y}}function us(t,e){function a(n,i,r=!1){const l="./assets/"+(r?"faction-portraits/":"contact-layers/")+n,c=n==="body-sillweft"?"?v=fronds":"",u=l+(r||e==="inspection"?"":"-card")+".webp"+c,p=!r&&e==="card"?' srcset="'+l+"-card.webp"+c+" 1x, "+l+".webp"+c+' 1.7x"':"";return'<img class="delegation-'+i+'" src="'+u+'"'+p+' alt="" decoding="async" draggable="false">'}const s=t.garment?'<span class="delegation-bust">'+a(t.garment,"garment",!0)+a(t.body,"head")+a(t.garment,"collar",!0)+"</span>":a(t.body,"body"),o='role="img" aria-label="'+Ve(t.alt)+'"';return'<span class="delegation-portrait" data-frame="'+t.frame+'" data-view="'+t.pose+'" data-portrait="'+[t.background,t.body,t.garment,t.pose].join("/")+'" '+o+">"+a(t.background,"back",t.frame!=="orbit")+s+"</span>"}function tt(t){const e=qe(t);return t.startsWith("subftl-")?5+2*(e-5):t.startsWith("nomad-")?6+2*(e-na):e<5?e:e*2}const ps=ia.filter(t=>!ut(t)).sort((t,e)=>tt(t)-tt(e));function de(t,e){const a=[...t],s=te(B(JSON.stringify(e)));for(let o=a.length-1;o>0;o--){const n=Math.floor(s()*(o+1));[a[o],a[n]]=[a[n],a[o]]}return a}function ms(t,e){const a=Ne.filter(r=>r.nature===e),s=de(a.filter(r=>r.plate),["contact-portraits-v1",t,e]),o=de(a.filter(r=>!r.plate),["visiting peoples",t,e]),n=B(JSON.stringify(["arrival order",t,e])),i=e==="organic"?[n%4,5+(n>>>8)%3]:[n%3===0?0:s.length];return o.forEach((r,l)=>{const c=i[l]??s.length;c<s.length&&s.push(s[c]),s[c]=r}),s}function fs(t){function e(u){return{people:ms(t,u),governments:de(is.filter(p=>!p.nature||p.nature===u),["governments",t,u]),used:0}}const a={organic:e("organic"),synthetic:e("synthetic")},s=ps.map(u=>{const p=qe(u),m=a[dt(t,p)],d=m.used++;return{owner:u,seat:p,people:m.people[d%m.people.length],government:m.governments[d%m.governments.length]}}),o=new Map(s.map(u=>[u.owner,u.people])),n=Xa(t,Ie??[],o),i=de(se.map((u,p)=>p),["first contact",t]),r=se.map((u,p)=>de([0,1,2,3,4,5],["testimonies",t,String(p)])),l=new Map,c=new Map(s.map(({owner:u,seat:p,people:m,government:d},h)=>{const g=n.get(u)?.people??m,v=l.get(g)??0;l.set(g,v+1);const w=Ft.indexOf(d.stance);let k=i[h%i.length];for(let C=0;C<i.length;C++){const I=i[(h+C)%i.length];if(r[I].some(R=>R%3===w)){k=I;break}}r[k].length||(k=i.find(C=>r[C].length)??k);const S=r[k],y=S.findIndex(C=>C%3===w),b=S.splice(Math.max(0,y),1)[0]??w,f=k*6+b,x=v===0&&B(JSON.stringify(["first visit",t,g.id]))%5===0,M=sa(t,p);return[u,{people:g,rank:v,caseIndex:f,stance:w,archive:x,registry:ns(M,d),role:ra(p),affiliation:oa(M)}]}));return{seed:t,seats:c,counts:l,appearances:n,roster:Ie}}let ge;function Se(t){return(ge?.seed!==t||ge.roster!==Ie)&&(ge=fs(t)),ge}function eo(t,e){return Se(t).seats.get(e)?.people}function to(t,e){return Se(t).seats.get(e)?.registry.government}function ao(t,e){return Se(t).appearances.get(e)}function gs(t){const e=/^base-(\d+)$/.exec(t);return e?Number(e[1]):B(t)}function so(t,e,a=ut(e),s){const o=a&&aa(t,a);if(o&&!(o.role==="garrison"&&e.startsWith("subftl-")))return{name:o.name,role:o.label,affiliation:o.provenance,observation:o.story,glimpse:o.glimpse,site:o,people:void 0};const n=Se(t),i=n.seats.get(e),{people:r,rank:l,registry:c,role:u,affiliation:p}=i,m=n.counts.get(r),d=1+Math.floor((It(r)-1-l)/m),h=s&&!a?gs(s):void 0,g=h!==void 0&&d>1?1+h%(d-1):0,v=ds(t,r,l+m*g),w=Math.floor(i.caseIndex/6),k=h===void 0?i.caseIndex:(w+1+h%(se.length-1))%se.length*6+(Math.floor(h/(se.length-1))+Math.floor(i.caseIndex/3))%2*3+i.stance,S=h===void 0&&i.archive?cs(r):ls(k);return{name:r.name,people:r,role:u,affiliation:p,registry:c,anatomy:ke[r.id].anatomy,portrait:v,site:o,...S}}function oo(t,e){return t.people?us(t.portrait,e):'<img src="'+Ve(t.site.portrait)+'" alt="'+Ve(t.site.provenance)+'" width="384" height="384">'}const vs={open:[.12,1.07],fold:[1.31,.813],roll:[2.243,1.081],seal:[3.444,.428],low:[3.992,1.379],hinge:[5.491,.781],ripple:[6.392,.952],press:[7.464,.599],double:[8.183,.749],air:[9.052,.492],release:[9.664,1.697],close:[11.481,.952]},ys={open:[.12,.87],fold:[1.11,.661],roll:[1.891,1.039],seal:[3.05,.268],low:[3.438,.983],hinge:[4.541,.635],ripple:[5.296,.774],press:[6.19,.487],double:[6.797,.609],air:[7.526,.4],release:[8.046,1.201],close:[9.367,.774]},bs={open:[.12,1.09],fold:[1.33,.828],roll:[2.278,1.101],seal:[3.499,.436],low:[4.055,1.232],hinge:[5.407,.796],ripple:[6.323,.97],press:[7.413,.61],double:[8.143,.763],air:[9.026,.611],release:[9.757,1.794],close:[11.671,.97]},ws={open:[.12,.94],fold:[1.18,.714],roll:[2.014,.949],seal:[3.083,.306],low:[3.509,1.062],hinge:[4.691,.686],ripple:[5.497,.837],press:[6.454,.461],double:[7.035,.658],air:[7.813,.432],release:[8.365,1.297],close:[9.782,.837]},xs={open:[.12,.96],fold:[1.2,.73],roll:[2.05,.97],seal:[3.14,.384],low:[3.644,1.085],hinge:[4.849,.701],ripple:[5.67,.854],press:[6.644,.538],double:[7.302,.812],air:[8.234,.442],release:[8.796,1.445],close:[10.361,.854]},ks={open:[.12,.83],fold:[1.07,.631],roll:[1.821,.838],seal:[2.779,.332],low:[3.231,.938],hinge:[4.289,.726],ripple:[5.135,.739],press:[5.994,.525],double:[6.639,.581],air:[7.34,.382],release:[7.842,1.145],close:[9.107,.739]},Ts={open:[.12,1.12],fold:[1.36,.851],roll:[2.331,1.131],seal:[3.582,.448],low:[4.15,1.496],hinge:[5.766,.818],ripple:[6.704,.997],press:[7.821,.627],double:[8.568,.784],air:[9.472,.515],release:[10.107,1.706],close:[11.933,.997]},Ms={gozzo:vs,costola:ys,sifone:bs,induzione:ws,remige:xs,spola:ks,vetro:Ts};function As(t){return t==="membrana"?["studi/lingue-aliene/provini/membrana.mp3","studi/lingue-aliene/provini/membrana-frase-ii.mp3"]:[`audio/contact/${t}.mp3`]}const Ss={open:[0,.24,1.24],fold:[0,1.25,1.91],roll:[0,2,2.97],seal:[0,2.98,3.36],low:[0,4.36,5.46],hinge:[0,5.46,6.1],ripple:[0,6.16,6.98],press:[1,.135,.665],double:[1,.805,1.445],air:[1,1.535,1.955],release:[1,1.96,3.42],close:[1,3.435,4.235]};function at(t,e){return/field|shield|breach|restart|kinetic/.test(t)?"roll":/freight|route|pickup|load|stock|deliver|supply|slips|source|registry|surface-run/.test(t)?"fold":/kit|builder|workshop|recipe|commission|building|yard/.test(t)?"press":/fighter|capital|screen|sortie|missile|pursuit|incoming|interdict|objective|raid/.test(t)?"double":/\b(shield|field)\b/i.test(e)?"roll":/\b(freight|shipment|metal|cargo|crystals)\b/i.test(e)?"fold":/\b(kit|build|slip|yard|module)\b/i.test(e)?"press":/\b(ships?|hulls?|fighter|missile|attack|capital)\b/i.test(e)?"double":/\b(brood|unhatched|child|children|young|mother)\b/i.test(e)?"low":/\b(witness|witnesses|remember|memory|copies|copy)\b/i.test(e)?"ripple":/\b(board|sign|shares?|shareholders|ledger|rent|contract)\b/i.test(e)?"hinge":/\b(watch|captain|crew|orders|command|keys)\b/i.test(e)?"press":/\b(water|seawater|pump|breathe|air|vapour|tank)\b/i.test(e)?"release":"open"}function Cs(t,e,a){return a==="withdraw"?"recall":a==="attack"?"attack":/return|recall/.test(t)?"recall":/incoming|missile-screen|breach$|pursuit|engaging|damage|scramble|interdict/.test(t)?"warning":/short|blocked|unpaired|awaiting|held-by|no-orders|builder-gate|hold-fire|shield-service/.test(t)||/\b(waiting|standby|short of|still need|field is down)\b/i.test(e)?"waiting":e.includes("?")?"question":"statement"}function zs(t,e,a="",s,o="membrana"){const n=a.split("/")[0],i=t.split(/[.!?]/,1)[0],r=at(n,i),l=Cs(n,t,s),c=te(B(e+"|"+a+"|"+t)),u=.956+B(e)%89/1e3;let p=.025;const m=[],d=(y,b=0,f=1,x=1)=>{const[M,C,I]=Ss[y],[R,q]=o==="membrana"?[C,I-C]:Ms[o][y],K=u*x*(.985+c()*.03);p+=b,m.push({gesture:y,take:o==="membrana"?M:0,offset:R,length:q,at:p,gain:f,rate:K}),p+=q/K};l==="warning"&&(d("seal",0,1.08),d("seal",.035,.88,1.035)),d(r,m.length?.044:0);const h=/\b(metals?|volatiles?|crystals?|fissiles?)\b/i.exec(i)?.[1].toLowerCase();if(h){const y=h.startsWith("metal")?"seal":h.startsWith("volatile")?"hinge":h.startsWith("crystal")?"ripple":"press";d(y,-.048,.78)}switch(l){case"attack":d("press",-.025,1.1),d("seal",.046,.94);break;case"recall":d("release",-.045,.95,.96);break;case"waiting":d("hinge",.15,.76),d("air",.095,.65);break;case"question":d("hinge",.12,.78),d("open",-.045,.88);break;case"warning":d("press",.032,.97);break;case"statement":d("close",-.045,.88);break}const g=/[.!?]\s+\S/.exec(t),v=!g&&t.length>58?t.indexOf(" ",Math.floor(t.length*.52)):-1,w=g?g.index+1:v>0?v:t.length,k=p;let S=p;if(w<t.length){d("air",.11+c()*.085,.68),S=p+.035;const y=at("",t.slice(w));d(y==="open"?r:y,.035,.83),t.length-w>35&&d("ripple",-.045,.7),d(l==="recall"?"release":l==="warning"||l==="attack"?"seal":"hinge",-.034,.74)}return{voice:o,syllables:m,duration:p,split:w,breathAt:k,resumeAt:S}}function st(t,e,a){return a<0?0:a>=t.duration?e:a<t.breathAt?Math.min(t.split,1+Math.floor(a/t.breathAt*t.split)):a<=t.resumeAt?t.split:Math.min(e,t.split+1+Math.floor((a-t.resumeAt)/(t.duration-t.resumeAt)*(e-t.split)))}function Ps(t){if(t==="water")return"water";if(t==="spice")return"vapour"}function Fs(t,e,a,s){const o=t==="water",n=e.gesture==="air"||e.gesture==="release"||e.gesture==="close",i=e.length/e.rate,r=i*(o?.23:n?.05:.42),l=(i-r)*(o?.92:.98),c=(a*1.793+e.offset*.73+e.rate*13.61)%Math.max(.001,s-l);return{delay:r,seconds:l,offset:c,level:e.gain*(o?.44:n?.41:.21),attack:Math.min(l*.36,o?.09:.14),release:Math.min(l*.42,o?.12:.18)}}const ot="ΛƎΞϟÐØƔЖҒΣŦΨИҖ",Is=24,Ds=220;class ro{constructor(e){this.radio=e,this.element.className="contact-translation",this.element.hidden=!0,this.element.lang="en",this.element.setAttribute("aria-live","off"),this.decoding.className="contact-translation-pending",this.decoding.setAttribute("aria-hidden","true"),this.speaker.className="contact-translation-speaker",this.element.append(this.speaker,this.letters,this.decoding),document.addEventListener("visibilitychange",this.resume)}radio;element=document.createElement("p");speaker=document.createElement("span");readContact;heard=new Map;letters=document.createElement("span");decoding=document.createElement("span");key="";voiceKey="";voice="membrana";medium;local=!1;firstTransmission=!0;lines=[];positions=new Map;timer;nextAllowed=0;reduced=matchMedia("(prefers-reduced-motion: reduce)");listen(e,a,s,o,n,i,r=os(e,a,s),l){const c=$a(i),u=JSON.stringify([e,a,s,o,n,c,r,l?.id,l?.scale]);if(u===this.key){this.readContact=l?.read;return}this.clear(),this.key=u,this.voiceKey=JSON.stringify([e,a]),this.local=n,this.voice=c,this.medium=Ps(o),this.firstTransmission=!0,this.readContact=l?.read,this.speaker.textContent=r+" · ",this.lines=l?[]:rs(e,a,s,o,n),this.radio.prepare(c,this.medium),this.resume()}clear(){this.key="",this.readContact=void 0,this.silence()}silence(){window.clearTimeout(this.timer),this.radio.stop(),this.element.hidden=!0,this.element.classList.remove("fading"),this.letters.textContent="",this.decoding.textContent=""}resume=()=>{if(this.silence(),!this.key||document.hidden)return;const e=this.readContact&&this.firstTransmission;this.timer=window.setTimeout(this.speak,e?3e3:Math.max(3e3,this.nextAllowed-performance.now()))};reply(e){if(!this.key||document.hidden)return;this.firstTransmission=!1,this.silence(),this.element.hidden=!1;const a=this.readContact?.(e)??[],s=this.chooseReport(a);this.play(s?.text??(e==="attack"?"Attack order received.":"Recall received."),s?.topic,e)}chooseReport(e,a=!1){const s=this.heard.get(this.key)??new Set,o=e.filter(i=>!s.has(i.topic??i.short)),n=a?o:[...o,...e.filter(i=>s.has(i.topic??i.short))];for(const i of n){const l=(i.voice?[i.line+" "+i.voice,i.short+" "+i.voice,i.line,i.short]:[i.line,i.short]).find(c=>this.fits(c));if(l)return s.add(i.topic??i.short),s.size>24&&s.delete(s.values().next().value),this.heard.set(this.key,s),this.heard.size>96&&this.heard.delete(this.heard.keys().next().value),{text:l,topic:i.topic}}}fits(e){return this.letters.textContent=e,this.element.clientWidth>0&&this.element.scrollWidth<=this.element.clientWidth+1&&this.element.scrollHeight<=this.element.clientHeight+1}speak=()=>{if(this.readContact){this.element.hidden=!1;const s=this.chooseReport(this.readContact(),!this.firstTransmission);s?(this.firstTransmission=!1,this.play(s.text,s.topic)):(this.silence(),this.timer=window.setTimeout(this.speak,15e3));return}const e=this.positions.get(this.key)??0;let a=e;for(this.element.hidden=!1;a<e+this.lines.length&&!this.fits(this.lines[a%this.lines.length]);)a++;if(a===e+this.lines.length){this.silence(),this.timer=window.setTimeout(this.speak,4e3);return}this.play(this.lines[a%this.lines.length],void 0,void 0,a)};play(e,a,s,o){const n=zs(e,this.voiceKey,a,s,this.voice),i=performance.now();this.radio.play(n,this.medium),this.letters.textContent="";const r=()=>{const l=performance.now()-i,c=st(n,e.length,l/1e3),u=this.reduced.matches?e.length:this.local?c:st(n,e.length,(l-Ds)/1e3);this.letters.textContent=e.slice(0,u);let p="";for(let m=u;m<c;m++)p+=/[a-z]/i.test(e[m])?ot[(Math.floor(l/47)+7*m+(o??0))%ot.length]:e[m];if(this.decoding.textContent=p,u<e.length){this.timer=window.setTimeout(r,Is);return}o!==void 0&&this.positions.set(this.key,o+1),this.nextAllowed=performance.now()+14e3,this.timer=window.setTimeout(()=>{this.element.classList.add("fading"),this.timer=window.setTimeout(()=>{this.silence(),this.timer=window.setTimeout(this.speak,34e3+B(this.key+e)%15e3)},700)},this.reduced.matches?Math.max(6400,n.duration*1e3):6400)};r()}dispose(){this.clear(),document.removeEventListener("visibilitychange",this.resume),this.element.remove()}}class io{context;master;banks=new Map;textures=new Map;playing;serial=0;volume=.72;ducked=!1;enabled=!0;wanted;medium;events=new AbortController;constructor(){const e={capture:!0,signal:this.events.signal};document.addEventListener("pointerdown",this.unlock,e),document.addEventListener("keydown",this.unlock,e),document.addEventListener("visibilitychange",()=>{document.hidden&&this.stop()},e),window.addEventListener("pagehide",()=>this.stop(),e)}unlock=()=>{if(!(!this.enabled||document.hidden))try{this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.gain.value=this.level,this.master.connect(this.context.destination)),this.context.state!=="running"&&this.context.resume().catch(()=>{}),this.wanted&&this.warm(this.wanted,this.medium)}catch{}};prepare(e,a){this.wanted=e,this.medium=a,navigator.userActivation?.hasBeenActive?this.unlock():this.enabled&&this.warm(e,a)}async recording(e,a){const s=await fetch("./"+a,{signal:this.events.signal});if(!s.ok)throw new Error(String(s.status));return e.decodeAudioData(await s.arrayBuffer())}warm(e,a){const s=this.context;if(s){if(!this.banks.has(e)){const o=Promise.all(As(e).map(n=>this.recording(s,n)));this.banks.set(e,o),o.catch(()=>this.banks.delete(e))}if(a&&!this.textures.has(a)){const o=this.recording(s,`audio/contact/${a}.mp3`);this.textures.set(a,o),o.catch(()=>this.textures.delete(a))}}}setEnabled(e){this.enabled=e,e?this.unlock():this.stop()}get level(){return this.volume*(this.ducked?.24:.7)}setVolume(e){this.volume=e,this.mix()}setDucked(e){e!==this.ducked&&(this.ducked=e,this.mix())}mix(){this.master&&this.master.gain.setTargetAtTime(this.level,this.master.context.currentTime,.045)}play(e,a){if(this.stop(),!this.enabled||document.hidden)return;this.prepare(e.voice,a);const s=this.context,o=this.banks.get(e.voice);if(!s||!o||s.state!=="running")return;const n=this.serial,i=s.currentTime;o.then(r=>{if(n!==this.serial||s.state!=="running"||document.hidden)return;const l=s.createGain();l.connect(this.master);const c=a==="water"?s.createBiquadFilter():void 0;c&&(c.type="lowpass",c.frequency.value=2450,c.Q.value=.58,c.connect(l));const u=new Set;this.playing={gain:l,sources:u};const p=(d,h,g,v,w,k,S,y,b)=>{const f=g+w/k,x=s.createGain(),M=s.createBufferSource();M.buffer=d,M.playbackRate.value=k,M.connect(x).connect(h),x.gain.setValueAtTime(0,g),x.gain.linearRampToValueAtTime(S,g+y),x.gain.setValueAtTime(S,f-b),x.gain.linearRampToValueAtTime(0,f),u.add(M),M.onended=()=>{M.disconnect(),x.disconnect(),u.delete(M),u.size||(c?.disconnect(),l.disconnect(),this.playing?.gain===l&&(this.playing=void 0))},M.start(g,v,w)},m=e.syllables.map(d=>i+d.at);for(const[d,h]of e.syllables.entries())s.currentTime-m[d]>.1||(m[d]=Math.max(s.currentTime,m[d]),p(r[h.take],c??l,m[d],h.offset,h.length,h.rate,h.gain,.028,.068));if(!u.size){c?.disconnect(),l.disconnect(),this.playing=void 0;return}a&&this.textures.get(a)?.then(d=>{if(!(n!==this.serial||this.playing?.gain!==l||document.hidden))for(const[h,g]of e.syllables.entries()){if(s.currentTime-m[h]>.1)continue;const v=Fs(a,g,h,d.duration);p(d,l,Math.max(s.currentTime,m[h]+v.delay),v.offset,v.seconds,1,v.level,v.attack,v.release)}}).catch(()=>{})}).catch(()=>{})}stop(){this.serial++;const e=this.playing;if(!e)return;this.playing=void 0;const a=e.gain.context.currentTime;e.gain.gain.setTargetAtTime(0,a,.012);for(const s of e.sources)s.stop(a+.06)}dispose(){this.stop(),this.events.abort(),this.banks.clear(),this.textures.clear(),this.context&&this.context.close().catch(()=>{})}}class no{constructor(e,a,s=1){this.target=e,this.view=a,this.horizontalSign=s}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:e,clientY:a}){this.lastX=e,this.lastY=a}move(e,a){const{clientX:s,clientY:o}=e;if(this.lastX===void 0)this.target.copy(this.view);else{const n=this.horizontalSign*2*(s-this.lastX)/a.width,i=2*(this.lastY-o)/a.height,r=this.target.x;this.target.set(F.clamp(r+n,Math.min(-1,r),Math.max(1,r)),F.clamp(this.target.y+i,-1,1))}this.anchor(e)}}export{ga as A,ca as B,io as C,Os as D,eo as E,Ne as F,Qs as G,so as H,oo as I,no as P,ro as a,js as b,$s as c,Us as d,_s as e,ft as f,gt as g,Gs as h,ts as i,Za as j,qs as k,Ks as l,Hs as m,Re as n,la as o,pa as p,to as q,Ys as r,os as s,Es as t,ao as u,Ns as v,Js as w,Ve as x,Zs as y,Xs as z};
