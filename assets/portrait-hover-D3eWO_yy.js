import{I as Ue,m as Le,M as Q,av as ht,G as J,$ as Me,c as pt,C as fe,O as mt,a6 as he,W as Se,aB as ut,aC as ft,t as vt,ay as qe,Y as gt,a1 as Te,a5 as Fe,ao as We,V as I,p as T,r as ie,s as Ge,q as be,aD as yt,P as Ee,S as se,a7 as wt,A as bt,ah as xt,w as kt,aE as Mt,az as St,b as H,aa as Ae,F as Oe,ap as At,aF as $e,a4 as Z,ab as Pt,ad as Ce,l as _e}from"./three-Bk-b_roT.js";import{G as zt}from"./GLTFLoader-CFcm6f-R.js";import{R as Tt}from"./RoomEnvironment-J3xmj9z3.js";import{r as Pe,h as de}from"./random-fbURcrJ2.js";import{b as Ft,f as Ct}from"./factions-mlnSikB9.js";const Ke={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},Ne={none:"Uncovered",open:"Open",closed:"Closed"},Dt={outfit:"native",helmet:"none"},pe={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function Vt(t){return{outfit:!!pe[t],helmet:!!pe[t]?.helmet}}function Ye(t,a,e){const r=pe[t];return{outfit:r&&a&&Object.hasOwn(Ke,a)?a:"native",helmet:r?.helmet&&e&&Object.hasOwn(Ne,e)?e:"none"}}function Sa(t,a){const e=["native","native","native","wrap","scutes"][a%5],r=["none","none","none","open","closed"][Math.floor(a/5)%5];return Ye(t,e,r)}function Aa(t,a){const e=(s,i)=>{const l=document.createElement("label");l.append(s+" ");const c=document.createElement("select");c.setAttribute("aria-label",s);for(const[v,x]of Object.entries(i))c.add(new Option(x,v));return l.append(c),t.append(l),{label:l,select:c}},r=e("Dress",Ke),o=e("Helmet",Ne);let n="";return r.select.onchange=o.select.onchange=()=>a(Ye(n,r.select.value,o.select.value)),(s,i)=>{n=s;const l=Vt(s);r.label.hidden=!l.outfit,o.label.hidden=!l.helmet,t.hidden=!l.outfit&&!l.helmet,r.select.value=i.outfit,o.select.value=i.helmet}}const ce=new Map;function De(t){return ce.has(t)||ce.set(t,Promise.all(["","-field"].map(async a=>{const e=new Image;return e.src="./assets/contact-relief/vestments/"+t+a+".webp",await e.decode(),e})).catch(a=>{throw ce.delete(t),a})),ce.get(t)}function Ve(t,a){const e=document.createElement("canvas");return e.width=t,e.height=a,e.getContext("2d",{willReadFrequently:!0})}function Rt(t,a){const[e,r,o]=a,n=t.outfit==="wrap",s=n?.427:.415,i=n?.22:.19,l=179,c=172,v=r-14;return(x,u)=>{for(let d=0;d<30;d++){const m=d/30,f=m*m*(3-2*m),b=o/i*(1-f)+l*f,M=c*.28/30;x.drawImage(u,0,d*M/c*u.height,u.width,M/c*u.height,e-s*b,v+d*M,b,M+.16)}x.drawImage(u,0,.28*u.height,u.width,.72*u.height,e-s*l,v+.28*c,l,.72*c)}}async function It(t,a,e){const r=pe[a];if(!r||e.outfit==="native"&&e.helmet==="none")return t;const o=e.helmet!=="none"?r.helmet:void 0,[n,s]=await Promise.all([e.outfit!=="native"?De(e.outfit):void 0,o?De(o.piece+"-"+e.helmet):void 0]),i=t.width/144,l=t.height/180,[c,v,x,u]=o?.box??[0,0,0,0],p=o?Math.floor(Math.min(0,c-1)*i):0,d=o?Math.floor(Math.min(0,v-1)*l):0,m=Math.ceil(Math.max(144,c+x+1)*i)-p,f=t.height-d,b=[t.ink,t.surface,t.finish],M=()=>new Promise(w=>setTimeout(w,0)),g=[];for(const w of b){await M();const z=Ve(m,f);z.fillRect(0,0,m,f),z.drawImage(w.image,-p,-d,t.width,t.height),g.push({ctx:z,pixels:z.getImageData(0,0,m,f)})}const[y,h,S]=g.map(w=>w.pixels.data),A=(w,z)=>w.map(P=>{const k=Ve(m,f);return k.setTransform(i,0,0,l,-p,-d),z(k,P),k.getImageData(0,0,m,f).data}),F=n&&A(n,Rt(e,r.throat)),C=s&&A(s,(w,z)=>{w.translate(o?.mirror?c+x:c,v),o?.mirror&&w.scale(-1,1),w.drawImage(z,0,0,x,u)}),[B,U,Y]=r.throat;function X(w,z,P,k){const[j,q]=z,$=h[w+1]/255*(1-P)+P,G=P/Math.max(1e-4,$),_=1-G;for(let W=0;W<3;W++)y[w+W]=y[w+W]*_+j[w+W]*G;h[w]=h[w]*_+((k?138:65)+q[w]*(k?.44:.57))*G,h[w+1]=$*255,h[w+2]=h[w+2]*_+q[w+1]*G,S[w]*=_,S[w+1]=S[w+1]*_+(k?0:q[w+2])*G,S[w+2]=S[w+2]*_+(k?135:56)*G}const V=a==="carapace"||a==="segmented-copper",R=Array.from({length:m},(w,z)=>{const P=Math.max(0,Math.min(4,(z+p)/i/36)),k=Math.min(3,Math.floor(P));return r.hem[k]+(r.hem[k+1]-r.hem[k])*(P-k)}),D=[];p<0&&D.push([-p,1]),t.width-p<m&&D.push([t.width-p-1,-1]);const E=Math.ceil(t.width*.055),K=Array.from({length:E},(w,z)=>{const P=z/E;return 1-P*P*(3-2*P)});let N=performance.now();for(let w=0;w<f;w++){w%8===0&&performance.now()-N>2&&(await M(),N=performance.now());const z=(w+d)/l;for(const[P,k]of D){const j=4*(w*m+P)+1,q=h[j]/255;if(q)for(let $=0;$<E;$++)h[j+4*k*$]*=1-q*K[$]}for(let P=0;P<m;P++){const k=4*(w*m+P),j=(P+p)/i;if(F){const q=(j-B)/(Y*.5),$=Math.abs(q)<1.02,G=U-6+12*Math.sqrt(Math.max(0,1-q*q)),_=h[k+1]/255,W=F[0][k+3]/255,ge=V&&j>91+Math.max(0,135-z)*.55;z>R[P]&&!ge&&(h[k+1]=0),W&&(z>=G||!_||!h[k+1]||!$&&z>=R[P])&&X(k,F,W,!1)}if(C){const q=C[0][k+3]/255;if(e.helmet==="open"&&h[k+1]<255){const $=C[1][k+2]/255,G=(1-h[k+1]/255)*$;if(G>.002){const _=h[k+1]/255+G,W=G/_,ge=o?.mirror?c+.22*x:c+.78*x,ct=v+u*.47+(z-v-u*.48)*.35,dt=4*(Math.max(0,Math.min(f-1,Math.round(ct*l-d)))*m+Math.max(0,Math.min(m-1,Math.round((ge+.08*(j-c))*i-p))));for(let oe=0;oe<3;oe++)y[k+oe]=y[k+oe]*(1-W)+(8+C[0][dt+oe]*.24)*W;h[k]=h[k]*(1-W)+97*W,h[k+1]=_*255}}q&&X(k,C,q,!0)}}}const[ee,ne,te]=g.map(({ctx:w,pixels:z},P)=>{w.putImageData(z,0,0);const k=new Ue(w.canvas);return k.anisotropy=t.ink.anisotropy,k.colorSpace=b[P].colorSpace,k});ee.colorSpace=Le;const L=t.width/m,O=t.height/f,ae=-p/m,re=0,[ve,le,st,nt]=t.aperture.rect,lt=e.helmet==="closed"?[]:t.eyes.map(([w,z,P,k])=>[ae+w*L,re+z*O,P*L,k*O]);return b.forEach(w=>w.dispose()),{...t,helmeted:!!o,ink:ee,surface:ne,finish:te,width:m,height:f,eyes:lt,bodyRect:[ae,re,L,O],aperture:{...t.aperture,rect:[ae+ve*L,re+le*O,st*L,nt*O],setback:e.helmet==="closed"?0:t.aperture.setback}}}const me=74,ue=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function Bt(t){const a=T.euclideanModulo(t,me);return ue.find(e=>a>=e.start&&a<e.start+e.duration)}function Ut(t){const a=t==="bolt"?"prism":t;return ue.find(e=>e.id===a)??ue[0]}function Pa(t,a){if(a!==void 0)return(a>>>0)/4294967296*me;const e=Ut(t);return e.start+e.duration*.5}function xe(t){const a=new Set,e=new Set,r=new Set;t.traverse(o=>{if(o instanceof Q){a.add(o.geometry);for(const n of Array.isArray(o.material)?o.material:[o.material]){e.add(n);for(const s of Object.values(n))s instanceof ht&&!s.isRenderTargetTexture&&r.add(s)}}}),a.forEach(o=>o.dispose()),e.forEach(o=>o.dispose()),r.forEach(o=>o.dispose())}function Lt(t,a,e){const r=new J,o=new J,n=new Me,s=new pt({color:16777215,toneMapped:!1});n.background=new fe(0),n.overrideMaterial=s;const i=new mt(-1,1,1,-1,.1,5);i.position.set(-.83,1.02,2.4),i.lookAt(0,0,0),i.updateMatrixWorld();const l=new he,c=new he,v=new Se(256,256,{minFilter:ut,generateMipmaps:!0,depthBuffer:!1}),x=new Tt;x.traverse(y=>{y instanceof Q&&(y.material instanceof ft?(y.material.emissive.set(y.position.x<0?16763803:13491949),y.material.emissiveIntensity*=y.position.z>10?.24:.54):y.material instanceof vt&&y.material.color.set(y.material.side===qe?10988976:5265245))});const u=new gt(a),p=u.fromScene(x,.025);u.dispose(),x.dispose(),t.traverse(y=>{if(!(y instanceof Q))return;const h=y.material;h.envMap=p.texture,h.envMapIntensity=.92});const d=new Te(16770758,1.45);d.position.copy(i.position);const m=new Te(13690879,0);m.position.set(1,.3,1.3),r.add(o,d,d.target,m,m.target);const f=new J;n.add(f);const b=ue.map(y=>{const h=t.getObjectByName(y.id);o.add(h);const S=h.clone(!0);return f.add(S),{pass:y,item:h,silhouette:S,spin:new I(...y.spin).normalize(),base:new Fe().setFromEuler(new We(...y.orientation))}}),M=new Fe;let g;return{group:r,shadowMatrix:l,texture:v.texture,restart(){g=void 0},draw(y,h,S,A,F,C){g??=y;const B=y-g+h,U=Bt(B);if(r.visible=!!U,!U)return!1;const Y=(T.euclideanModulo(B,me)-U.start)/U.duration;r.quaternion.copy(A).invert(),r.scale.setScalar(S);for(const{pass:V,item:R,silhouette:D,spin:E,base:K}of b){if(R.visible=D.visible=V===U,!R.visible)continue;R.position.set(T.lerp(V.from[0],V.to[0],Y),T.lerp(V.from[1],V.to[1],Y),T.lerp(V.from[2],V.to[2],Y)),R.scale.setScalar(V.size),e&&(R.scale.x*=-1),M.setFromAxisAngle(E,(Y-.4)*V.duration*V.rate+Math.floor(B/me)*.61),R.quaternion.copy(M).multiply(K),R.updateMatrix(),D.matrixAutoUpdate=!1,D.matrix.copy(R.matrix),D.matrixWorldNeedsUpdate=!0;const N=(R.position.x+.16*R.position.y-F.x)/Math.max(.06,F.y);m.color.setRGB(C.x,C.y,C.z),m.intensity=2.2*F.z*Math.exp(-N*N)}l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(A));const X=a.getRenderTarget();return a.setRenderTarget(v),a.render(n,i),a.setRenderTarget(X),!0},dispose(){xe(o),s.dispose(),v.dispose(),p.dispose()}}}async function qt(){return(await new zt().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const Wt={air:"Air",water:"Water",spice:"Spice vapour",microgravity:"Zero gravity"};function za(t){return t==="water"?.72:1}const Re={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25}};function je(t,a,e=4294967295){if(a==="air")return"air";let r=(e>>>0)/4294967296;for(const o of Object.keys(Re)){const n=Re[o][t]??0;if(a===o)return n>0?o:"air";if(!a&&r<n)return o;r-=n}return"air"}const He=`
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
`;function Gt(t){const e=new Se(256,256,{wrapS:be,wrapT:be,minFilter:Ge,magFilter:ie,generateMipmaps:!0,depthBuffer:!1}),r=new Me;r.background=new fe(0);const o=new yt,n=new Ee(1,1,112,112),s=new se({uniforms:{habitatTime:t},depthWrite:!1,depthTest:!1,transparent:!0,blending:bt,side:wt,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${He}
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
      }`}),i=new xt(n,s,3);return i.frustumCulled=!1,r.add(i),{texture:e.texture,render(l){const c=l.getRenderTarget();l.setRenderTarget(e),l.render(r,o),l.setRenderTarget(c)},dispose(){e.dispose(),n.dispose(),i.dispose(),s.dispose()}}}const Xe=`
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
`,Et=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,Ot=`
  ${Et}
  ${Xe}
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
`,Qe=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,ze=`
  ${Qe}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,Ze=`
  ${Qe}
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

`;function $t(){const a=new Float32Array(262144),e=Pe(19481);for(const[o,n]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const s=Float32Array.from({length:o**3},e),i=64/o,l=o-1,c=(u,p,d)=>s[((d&l)*o+(p&l))*o+(u&l)],v=Array.from({length:i},(u,p)=>{const d=p/i;return d*d*(3-2*d)});let x=0;for(let u=0;u<64;u++){const p=Math.floor(u/i),d=v[u%i];for(let m=0;m<64;m++){const f=Math.floor(m/i),b=v[m%i];for(let M=0;M<o;M++){const g=T.lerp(T.lerp(c(M,f,p),c(M,f+1,p),b),T.lerp(c(M,f,p+1),c(M,f+1,p+1),b),d),y=T.lerp(T.lerp(c(M+1,f,p),c(M+1,f+1,p),b),T.lerp(c(M+1,f,p+1),c(M+1,f+1,p+1),b),d);for(const h of v)a[x++]+=n*T.lerp(g,y,h)}}}}const r=new Mt(Uint8Array.from(a,o=>Math.round(o*255)),64,64,64);return r.format=St,r.wrapS=r.wrapT=r.wrapR=be,r.minFilter=r.magFilter=ie,r.needsUpdate=!0,r}const Je=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,et=`
  ${Je}
  uniform highp sampler3D spiceField;
  uniform float spiceFrameFade;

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
`;function _t(t){const a=new se({uniforms:t,side:qe,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${ze}
      ${Je}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${Ze}
      ${et}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),e=new Q(new kt,a);e.renderOrder=-2,e.frustumCulled=!1;const r=new J().add(e);return r.visible=!1,r}const tt=`
  uniform float immersed, habitatTime;
  ${He}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Kt(t){const a=new Ae;return a.setAttribute("position",new Oe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("path",new At(new Float32Array(t.flat()),4)),a.instanceCount=t.length,a}function Nt(t){const a=Pe(t?7229:3943),e=t?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],r=[];for(const[o,n]of e){const s=a()*6.28,i=12+Math.floor(a()*6);for(let l=0;l<i;l++){const c=l===0,v=c?.0082+a()*.0016:.0027+.0048*a()**1.25,x=(a()+a()-1)*.077,u=c?0:.1+a()*.68;r.push([o+x,n+u,v*(t?1:.82),s])}}return r}function Yt(t){const a=new Me,e=new J;e.matrixAutoUpdate=!1,a.add(e);for(const s of[!1,!0]){const i=Kt(Nt(s)),l=new se({uniforms:{...t,nearBubble:{value:Number(s)}},transparent:!0,depthWrite:!1,depthTest:!s,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${Xe}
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
        }`}),c=new Q(i,l);c.renderOrder=s?2:-2,c.frustumCulled=!1,e.add(c)}const r=new Se(2,1,{depthBuffer:!1,minFilter:ie,magFilter:ie}),o=new H,n=new fe;return{texture:r.texture,render(s,i,l){s.getDrawingBufferSize(o);const c=Math.min(1,s.capabilities.maxTextureSize/(2*o.x));r.setSize(2*Math.max(1,Math.round(o.x*c)),Math.max(1,Math.round(o.y*c))),l.updateWorldMatrix(!0,!1),e.matrix.copy(l.matrixWorld),e.matrixWorldNeedsUpdate=!0;const v=s.getRenderTarget(),x=s.getClearAlpha();s.getClearColor(n),s.setRenderTarget(r),s.setClearColor(0,0),s.render(a,i),s.setRenderTarget(v),s.setClearColor(n,x)},dispose(){at(e),r.dispose()}}}function at(t){for(const a of t.children)a.geometry.dispose(),a.material.dispose()}const ye=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function Ta(t,a){const e=Pe(de(t)),r=(D,E)=>D+(E-D)*e(),o=new $e,n=new I,s=new I,i=new H,l=a.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[a.flight]:0,c=a.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5}[a.tissue]:0,v=new Z(c,0,0,0),x=new I(...a.hinge??[0,0,0]);let u=0,p=r(2,4.2);const d=new We(0,0,0,"YXZ"),m=new he,f=r(4.5,5.6)*a.pace;let b=0,M=a.firstGesture,g=.85*a.pace,y=0,h=0,S=0,A=1,F=0,C=0,B=0,U=-4,Y=0;function X(){y=r(.66,1.04)*a.pace,h=r(.48,1.12)*a.pace,S=r(1.02,1.47)*a.pace,A=r(.87,1.12)}X();function V(D){return D<0?0:D<y?T.smootherstep(D,0,y):1-T.smootherstep(D-y-h,0,S)}function R(D){b+=D,b>g+y+h+S+.22&&(g=b+r(2.4,4.7)*a.pace,++Y%2===0&&(C=F,B=B>0?-.016:.016,U=b+.55),M=(M+1+Math.floor(e()*(ye.length-1)))%ye.length,X());const E=b-g,K=ye[M];F=T.lerp(C,B,T.smootherstep(b-U,0,1.85*a.pace));const N=V(E)*A,ee=V(E+.18)*A;i.set(K.yaw/10*ee,-K.pitch/7*ee);const ne=V(E-.18)*A,te=.5-.5*Math.cos(b*Math.PI*2/f),L=b*2*Math.PI/f;v.y=L,v.z=te,v.w=N;const O=b-p;if(u=O<0?0:O<.12?T.smootherstep(O,0,.12):1-T.smootherstep(O,.15,.34),O>=.34&&(p=b+r(3.8,8.3)*a.pace),l){const le=l===2?.018:.019;s.set(Math.sin(L*.58)*le*.55,Math.sin(L)*le,Math.sin(L*.78))}const ae=l===4?4.2*Math.sin(L*.71):0,re=l===5?7.5*Math.sin(L*.56):0,ve=l===3?3.8*Math.sin(L*.64):0;d.set(T.degToRad(K.pitch*N+ve),T.degToRad(K.yaw*N+F*130+re),T.degToRad(K.roll*N+ae)),o.setFromMatrix4(m.makeRotationFromEuler(d)),n.set(K.travel*ne+F,a.servo?0:.0029*te,(a.servo?0:.007*te)+.008*ne)}return{head:o,chest:n,gaze:i,drift:s,flight:l,pulse:v,hinge:x,get blink(){return a.servo||l>=3?0:u},advance:R}}const rt=`
  uniform vec2 neckUV;
  uniform mat3 headTurn;
  uniform vec3 chestShift,airDrift,hinge;
  uniform vec4 tissuePulse;
  uniform float flightMode;
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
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
  }`;async function Fa(t,a){const e=await createImageBitmap(t.surface.image),r=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const o=await new Promise((i,l)=>{r.onmessage=({data:c})=>c.error?l(new Error(c.error)):i(c),r.onerror=c=>l(new Error(c.message)),r.postMessage({bitmap:e,cell:a,depthPixels:t.depthPixels},[e])}),n=new Ae;n.setAttribute("position",new Oe([0,0,0,1,0,0,1,1,0,0,1,0],3)),n.setIndex([0,1,2,0,2,3]);const s=new Pt(new Uint16Array(o.faces,0,o.count*6),6);return n.setAttribute("cornerA",new Ce(s,3,0,!1)),n.setAttribute("cornerB",new Ce(s,3,3,!1)),n.instanceCount=o.count,{geometry:n,midpoint:o.midpoint}}finally{r.terminate()}}const jt=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${rt}
  ${tt}
  ${ze}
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
  }`,ot=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Ht={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Xt={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},it=t=>Xt[t]??"skin",we=[[.44,.95],[.94,.39],[.8,.76]];function Qt(t,a){const e=we[(t>>>0)%we.length];return a==="gasCell"?[.86+.14*e[0],0]:a==="visor"?we[0]:e}const Zt=`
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
`,Jt={label:"Ciliated bell",rect:[0,0,1,1]},ea={label:"Woven cleft",rect:[.1675,.623,.645,.221]},ta={label:"Hinged visor",rect:[.08,.53,.635,.136]},aa={label:"Ciliated sensory rim",rect:[0,0,1,1]},ra={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},oa={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},ia={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},tideglass:Jt,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:ea,carapace:ta,aerostato:aa,idrostato:ra,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:oa,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},sa="./assets/contact-relief/apertures/";async function na(t){const a=ia[t];if(!a)throw new Error("Missing portrait aperture: "+t);const r=await new _e().loadAsync(sa+t+".png");await r.image.decode();const o=a.rect[2]===1?0:["carapace","slate-valves"].includes(t)?.19:["valved-ivory","segmented-copper","fibroso"].includes(t)?.13:.078;return{map:r,setback:o,...a}}function la(t,a){if(!a.setback)return;const{width:e,height:r}=t.canvas,[o,n,s,i]=a.rect,l=Math.round(o*e),c=Math.round((1-n-i)*r),v=Math.round(s*e),x=Math.round(i*r),u=document.createElement("canvas");u.width=v,u.height=x;const p=u.getContext("2d");p.drawImage(a.map.image,0,0,v,x);const d=p.getImageData(0,0,v,x).data,m=t.getImageData(l,c,v,x),f=v+1,b=new Uint32Array(f*(x+1));for(let h=0;h<x;h++){let S=0;for(let A=0;A<v;A++)S+=d[4*(h*v+A)+2],b[(h+1)*f+A+1]=b[h*f+A+1]+S}function M(h,S,A){const F=Math.max(0,h-A),C=Math.max(0,S-A),B=Math.min(x,S+A+1),U=Math.min(v,h+A+1);return(b[B*f+U]-b[C*f+U]-b[B*f+F]+b[C*f+F])/(255*(2*A+1)**2)}const g=Math.max(1,Math.round(r*.002)),y=Math.max(2,Math.round(r*.008));for(let h=0;h<x;h++)for(let S=0;S<v;S++){const A=4*(h*v+S),F=.55*d[A+2]/255+.45*M(S,h,g),C=M(S,h,y),B=.52*(1-F)*C-F*(.39+.61*C);m.data[A]+=255*a.setback*B}t.putImageData(m,l,c)}const Ie=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,ca=[{id:"reedbearers",name:"Reedbearers",nature:"organic",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],ke={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},da=new Map(Object.entries(ke).flatMap(([t,a])=>a.map(e=>[e,t]))),ha=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],pa=new Map(ha.flatMap(t=>t.map(a=>[a,t[0]]))),Be=new Set([...ke.Aerostats,...ke.Medusae]),ma=Object.keys(Wt),ua=ca.flatMap(t=>t.contactForms.map(a=>({id:a,people:t,family:da.get(a),material:it(a),head:"head/"+(pa.get(a)??a),media:ma.filter(e=>je(a,e)===e)})));function Ca(t,a,e){const r=new Map,o=new Map,n=s=>o.get(s)??0;for(const s of a){const i=e.get(s),l=i?.nature??Ft(t,Ct(s)),c=i?.contactForms[de(t+"|species|"+i.id)%i.contactForms.length],v=de(t+"|habitat|"+s),x=ua.filter(d=>d.people.nature===l).flatMap(d=>{const m=je(d.id,null,v);return d.media.map(f=>({form:d,habitat:f,pair:n(d.id+"/"+f),body:n(d.id),family:n(d.family),head:n(d.head),bells:Be.has(d.id)?n("floating bells"):0,material:n(d.material),people:n(d.people.id),affinity:d.id===c?0:d.people===i?1:2,nativeMedium:+(f!==m),tie:de(JSON.stringify([t,s,d.id,f]))}))});x.sort((d,m)=>d.pair-m.pair||d.body-m.body||d.head-m.head||d.family-m.family||d.bells-m.bells||d.people-m.people||d.affinity-m.affinity||d.material-m.material||d.nativeMedium-m.nativeMedium||d.tie-m.tie);const{form:u,habitat:p}=x[0];for(const d of[u.id+"/"+p,u.id,u.head,u.family,u.people.id,u.material])o.set(d,n(d)+1);Be.has(u.id)&&o.set("floating bells",n("floating bells")+1),r.set(s,{id:u.id,people:u.people,habitat:p})}return r}const fa=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],Da=[...ot,...fa];function va(t){t.receiver?.dispose(),t.ink.dispose(),t.surface.dispose(),t.finish.dispose(),t.aperture.map.dispose()}const ga={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function Va(t,a,e=Dt){const r=new _e,o="./assets/contact-relief/quarter/"+t,[n,s,i,l]=await Promise.all([r.loadAsync(o+"-color.webp"),r.loadAsync(o+"-surface.png"),r.loadAsync(o+"-finish.webp"),na(t)]);await Promise.all([n,s,i].map(p=>p.image.decode()));const c=document.createElement("canvas");c.width=s.image.width,c.height=s.image.height;const v=c.getContext("2d",{willReadFrequently:!0});v.drawImage(s.image,0,0),s.dispose(),la(v,l);const x=new Ue(c);n.colorSpace=Le;for(const p of[n,x])p.anisotropy=a,p.magFilter=ie,p.minFilter=Ge;const u={pigment:it(t),ink:n,surface:x,finish:i,aperture:l,eyes:ga[t]??ot.find(p=>p.id===t)?.eyes??[],width:n.image.width,height:n.image.height,depthPixels:Math.round(n.image.height*.24/24)*24};try{return await It(u,t,e)}catch(p){throw va(u),p}}function Ra(t,a=!1){const e={tissuePulse:{value:new Z},hinge:{value:new I},eyelid:{value:0},gaze:{value:new H},eyeSlots:{value:[new Z,new Z,new Z]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new Z(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new fe},dyeStrength:{value:new H},pigmentSurface:{value:0},contextSource:{value:new I},contextColor:{value:new I},contextBand:{value:new I},sheet:{value:new H},anchor:{value:new H},neckUV:{value:new H},headTurn:{value:new $e},chestShift:{value:new I},airDrift:{value:new I},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new he},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},spiceFrameFade:{value:Number(a)},inVapour:{value:0},habitatTime:{value:0},texel:{value:new H},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new I},practicalPosition:{value:new I}},r=new se({uniforms:e,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Ie}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${rt}
    ${tt}
    ${ze}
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
    ${Ie}
    ${Zt}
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
    ${Ze}
    ${et}
    ${Ot}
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
    }`}),o=new Q(new Ee(1,1,160,216),r),n=new se({uniforms:e,transparent:!0,vertexShader:jt,fragmentShader:r.fragmentShader,toneMapped:!1}),s=new Ae,i=new Q(s,n);o.frustumCulled=i.frustumCulled=!1,i.visible=!1;let l,c;const v=_t(e),x=new J().add(o,i,v);let u=0,p=!1,d=!1,m,f,b;function M(){return m??=qt().then(g=>{if(d){xe(g);return}f=g,p&&t()}).catch(g=>{m=void 0,console.error("Could not load zero-g hardware",g)})}return{mesh:x,uniforms:e,loadTools:M,prepareMedium(g,y){p&&(f&&(b=Lt(f,g,a),f=void 0,x.add(b.group),e.toolShadow.value=b.texture,e.toolShadowMatrix.value=b.shadowMatrix),b&&(e.toolInFront.value=Number(b.draw(e.habitatTime.value,u,e.sheet.value.y,x.quaternion,e.contextBand.value,e.contextColor.value)))),e.immersed.value&&(l??=Gt(e.habitatTime),e.waterFocus.value=l.texture,l.render(g),c??=Yt(e),e.bubbleLayers.value=c.texture,c.render(g,y,x))},setHabitat(g,y){v.visible=g==="spice",u=y,b?.restart(),p=g==="microgravity",e.toolInFront.value=0,b&&(b.group.visible=!1),p&&!b&&!f&&M(),g==="spice"&&(e.spiceField.value??=$t()),e.immersed.value=+(g==="water"),e.inVapour.value=+(g==="spice")},setFactionColor(g,y,h){if(!g){e.dyeStrength.value.set(0,0);return}e.dyeColor.value.set(g),e.pigmentSurface.value=Ht[h],e.dyeStrength.value.fromArray(Qt(y,h))},smooth(){o.visible=!0,i.visible=!1,e.cellPixels.value=0,i.geometry=s},voxel(g,y,h){e.cellPixels.value=g,e.voxelMidpoint.value=h,i.geometry=y,o.visible=!1,i.visible=!0},dispose(){d=!0,b?.dispose(),f&&xe(f),at(v),l?.dispose(),c?.dispose(),e.spiceField.value?.dispose(),o.geometry.dispose(),r.dispose(),n.dispose(),s.dispose()},set(g,y){const h=g.bodyRect??[0,0,1,1];e.neckUV.value.set(h[0]+y[0]*h[2],h[1]+y[1]*h[3]);for(const[S,A]of e.eyeSlots.value.entries())A.fromArray(g.eyes[S]??[-2,-2,.001,.001]);e.ink.value=g.ink,e.surface.value=g.surface,e.finish.value=g.finish,e.apertureMap.value=g.aperture.map,e.apertureRect.value.fromArray(g.aperture.rect),e.apertureSetback.value=g.aperture.setback,e.texel.value.set(1/g.width,1/g.height)}}}const ya={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function Ia(t){return t&&Object.hasOwn(ya,t)?t:void 0}function Ba(){const t=new I,a=new I,e=new I,r=n=>{const s=Math.max(0,Math.min(1,n));return s*s*(3-2*s)};function o(n,s){if(n==="berth"){const i=(s+.95)%6.8,l=r(i/.85)*(1-r((i-1.42)/1.35)),c=1-.28*Math.exp(-((i-1.15)**2)/.025);t.set(-.56,.38,.53),a.set(1,.49,.19),e.set(-.12,.51,(.07+1.18*l)*c)}else if(n==="sweep"){const i=Math.sin(s*.91-.8);t.set(i*.85,.35,.47),a.set(.4,.81,1),e.set(i*.53,.28,1.18)}else if(n==="traffic"){const i=(s+7.05)%8.7/.74,l=r(i/.32)*(1-r((i-.58)/.42));t.set(-1.07+Math.min(i,1)*2.22,.53,.49),a.set(.87+.13*Math.min(i,1),.87-.23*Math.min(i,1),1-.57*Math.min(i,1)),e.set(-.69+Math.min(i,1)*1.46,.27,l*1.5)}else e.z=0}return{source:t,color:a,band:e,sample:o}}class Ua{constructor(a,e,r=1){this.target=a,this.view=e,this.horizontalSign=r}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:a,clientY:e}){this.lastX=a,this.lastY=e}move(a,e){const{clientX:r,clientY:o}=a;if(this.lastX===void 0)this.target.copy(this.view);else{const n=this.horizontalSign*2*(r-this.lastX)/e.width,s=2*(this.lastY-o)/e.height,i=this.target.x;this.target.set(T.clamp(i+n,Math.min(-1,i),Math.max(1,i)),T.clamp(this.target.y+s,-1,1))}this.anchor(a)}}export{Ua as P,Ta as a,je as b,Da as c,Aa as d,ya as e,Ye as f,va as g,Wt as h,za as i,ke as j,Fa as k,Va as l,Ra as m,Ba as n,Dt as o,Ut as p,Ca as q,Ia as r,ca as s,Pa as t,Vt as u,Sa as v};
