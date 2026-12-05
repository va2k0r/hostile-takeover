import{I as Se,m as Ge,M as J,av as ht,G as Z,$ as Ae,c as pt,C as fe,O as ut,a6 as he,W as ze,aB as mt,aC as ft,t as vt,ay as Le,Y as gt,a1 as Fe,a5 as Ce,ao as We,V as I,p as T,r as se,s as qe,q as xe,aD as yt,P as Ee,S as ie,a7 as wt,A as bt,ah as xt,w as kt,aE as Mt,az as St,b as H,aa as Pe,F as Oe,ap as At,aF as $e,a4 as Q,ab as zt,ad as De,l as _e}from"./three-Bk-b_roT.js";import{G as Pt}from"./GLTFLoader-CFcm6f-R.js";import{R as Tt}from"./RoomEnvironment-J3xmj9z3.js";import{r as ve,h as de}from"./random-fbURcrJ2.js";import{b as Ft,f as Ct}from"./factions-mlnSikB9.js";const Ke={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},Ne={none:"Uncovered",open:"Open",closed:"Closed"},Dt={outfit:"native",helmet:"none"},pe={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function Vt(a){return{outfit:!!pe[a],helmet:!!pe[a]?.helmet}}function je(a,t,e){const r=pe[a];return{outfit:r&&t&&Object.hasOwn(Ke,t)?t:"native",helmet:r?.helmet&&e&&Object.hasOwn(Ne,e)?e:"none"}}function za(a,t){const e=["native","native","native","wrap","scutes"][t%5],r=["none","none","none","open","closed"][Math.floor(t/5)%5];return je(a,e,r)}function Pa(a,t){const e=(i,o)=>{const l=document.createElement("label");l.append(i+" ");const c=document.createElement("select");c.setAttribute("aria-label",i);for(const[f,y]of Object.entries(o))c.add(new Option(y,f));return l.append(c),a.append(l),{label:l,select:c}},r=e("Dress",Ke),s=e("Helmet",Ne);let n="";return r.select.onchange=s.select.onchange=()=>t(je(n,r.select.value,s.select.value)),(i,o)=>{n=i;const l=Vt(i);r.label.hidden=!l.outfit,s.label.hidden=!l.helmet,a.hidden=!l.outfit&&!l.helmet,r.select.value=o.outfit,s.select.value=o.helmet}}const ce=new Map;function Ve(a){return ce.has(a)||ce.set(a,Promise.all(["","-field"].map(async t=>{const e=new Image;return e.src="./assets/contact-relief/vestments/"+a+t+".webp",await e.decode(),e})).catch(t=>{throw ce.delete(a),t})),ce.get(a)}function Re(a,t){const e=document.createElement("canvas");return e.width=a,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function Rt(a,t){const[e,r,s]=t,n=a.outfit==="wrap",i=n?.427:.415,o=n?.22:.19,l=179,c=172,f=r-14;return(y,u)=>{for(let d=0;d<30;d++){const m=d/30,g=m*m*(3-2*m),x=s/o*(1-g)+l*g,M=c*.28/30;y.drawImage(u,0,d*M/c*u.height,u.width,M/c*u.height,e-i*x,f+d*M,x,M+.16)}y.drawImage(u,0,.28*u.height,u.width,.72*u.height,e-i*l,f+.28*c,l,.72*c)}}async function It(a,t,e){const r=pe[t];if(!r||e.outfit==="native"&&e.helmet==="none")return a;const s=e.helmet!=="none"?r.helmet:void 0,[n,i]=await Promise.all([e.outfit!=="native"?Ve(e.outfit):void 0,s?Ve(s.piece+"-"+e.helmet):void 0]),o=a.width/144,l=a.height/180,[c,f,y,u]=s?.box??[0,0,0,0],p=s?Math.floor(Math.min(0,c-1)*o):0,d=s?Math.floor(Math.min(0,f-1)*l):0,m=Math.ceil(Math.max(144,c+y+1)*o)-p,g=a.height-d,x=[a.ink,a.surface,a.finish],M=()=>new Promise(b=>setTimeout(b,0)),v=[];for(const b of x){await M();const P=Re(m,g);P.fillRect(0,0,m,g),P.drawImage(b.image,-p,-d,a.width,a.height),v.push({ctx:P,pixels:P.getImageData(0,0,m,g)})}const[w,h,S]=v.map(b=>b.pixels.data),A=(b,P)=>b.map(z=>{const k=Re(m,g);return k.setTransform(o,0,0,l,-p,-d),P(k,z),k.getImageData(0,0,m,g).data}),F=n&&A(n,Rt(e,r.throat)),C=i&&A(i,(b,P)=>{b.translate(s?.mirror?c+y:c,f),s?.mirror&&b.scale(-1,1),b.drawImage(P,0,0,y,u)}),[B,U,j]=r.throat;function X(b,P,z,k){const[Y,L]=P,$=h[b+1]/255*(1-z)+z,q=z/Math.max(1e-4,$),_=1-q;for(let W=0;W<3;W++)w[b+W]=w[b+W]*_+Y[b+W]*q;h[b]=h[b]*_+((k?138:65)+L[b]*(k?.44:.57))*q,h[b+1]=$*255,h[b+2]=h[b+2]*_+L[b+1]*q,S[b]*=_,S[b+1]=S[b+1]*_+(k?0:L[b+2])*q,S[b+2]=S[b+2]*_+(k?135:56)*q}const V=t==="carapace"||t==="segmented-copper",R=Array.from({length:m},(b,P)=>{const z=Math.max(0,Math.min(4,(P+p)/o/36)),k=Math.min(3,Math.floor(z));return r.hem[k]+(r.hem[k+1]-r.hem[k])*(z-k)}),D=[];p<0&&D.push([-p,1]),a.width-p<m&&D.push([a.width-p-1,-1]);const E=Math.ceil(a.width*.055),K=Array.from({length:E},(b,P)=>{const z=P/E;return 1-z*z*(3-2*z)});let N=performance.now();for(let b=0;b<g;b++){b%8===0&&performance.now()-N>2&&(await M(),N=performance.now());const P=(b+d)/l;for(const[z,k]of D){const Y=4*(b*m+z)+1,L=h[Y]/255;if(L)for(let $=0;$<E;$++)h[Y+4*k*$]*=1-L*K[$]}for(let z=0;z<m;z++){const k=4*(b*m+z),Y=(z+p)/o;if(F){const L=(Y-B)/(j*.5),$=Math.abs(L)<1.02,q=U-6+12*Math.sqrt(Math.max(0,1-L*L)),_=h[k+1]/255,W=F[0][k+3]/255,ye=V&&Y>91+Math.max(0,135-P)*.55;P>R[z]&&!ye&&(h[k+1]=0),W&&(P>=q||!_||!h[k+1]||!$&&P>=R[z])&&X(k,F,W,!1)}if(C){const L=C[0][k+3]/255;if(e.helmet==="open"&&h[k+1]<255){const $=C[1][k+2]/255,q=(1-h[k+1]/255)*$;if(q>.002){const _=h[k+1]/255+q,W=q/_,ye=s?.mirror?c+.22*y:c+.78*y,ct=f+u*.47+(P-f-u*.48)*.35,dt=4*(Math.max(0,Math.min(g-1,Math.round(ct*l-d)))*m+Math.max(0,Math.min(m-1,Math.round((ye+.08*(Y-c))*o-p))));for(let oe=0;oe<3;oe++)w[k+oe]=w[k+oe]*(1-W)+(8+C[0][dt+oe]*.24)*W;h[k]=h[k]*(1-W)+97*W,h[k+1]=_*255}}L&&X(k,C,L,!0)}}}const[ee,ne,te]=v.map(({ctx:b,pixels:P},z)=>{b.putImageData(P,0,0);const k=new Se(b.canvas);return k.anisotropy=a.ink.anisotropy,k.colorSpace=x[z].colorSpace,k});ee.colorSpace=Ge;const G=a.width/m,O=a.height/g,ae=-p/m,re=0,[ge,le,it,nt]=a.aperture.rect,lt=e.helmet==="closed"?[]:a.eyes.map(([b,P,z,k])=>[ae+b*G,re+P*O,z*G,k*O]);return x.forEach(b=>b.dispose()),{...a,helmeted:!!s,ink:ee,surface:ne,finish:te,width:m,height:g,eyes:lt,bodyRect:[ae,re,G,O],aperture:{...a.aperture,rect:[ae+ge*G,re+le*O,it*G,nt*O],setback:e.helmet==="closed"?0:a.aperture.setback}}}const ue=74,me=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function Bt(a){const t=T.euclideanModulo(a,ue);return me.find(e=>t>=e.start&&t<e.start+e.duration)}function Ut(a){const t=a==="bolt"?"prism":a;return me.find(e=>e.id===t)??me[0]}function Ta(a,t){if(t!==void 0)return(t>>>0)/4294967296*ue;const e=Ut(a);return e.start+e.duration*.5}function ke(a){const t=new Set,e=new Set,r=new Set;a.traverse(s=>{if(s instanceof J){t.add(s.geometry);for(const n of Array.isArray(s.material)?s.material:[s.material]){e.add(n);for(const i of Object.values(n))i instanceof ht&&!i.isRenderTargetTexture&&r.add(i)}}}),t.forEach(s=>s.dispose()),e.forEach(s=>s.dispose()),r.forEach(s=>s.dispose())}function Gt(a,t,e){const r=new Z,s=new Z,n=new Ae,i=new pt({color:16777215,toneMapped:!1});n.background=new fe(0),n.overrideMaterial=i;const o=new ut(-1,1,1,-1,.1,5);o.position.set(-.83,1.02,2.4),o.lookAt(0,0,0),o.updateMatrixWorld();const l=new he,c=new he,f=new ze(256,256,{minFilter:mt,generateMipmaps:!0,depthBuffer:!1}),y=new Tt;y.traverse(w=>{w instanceof J&&(w.material instanceof ft?(w.material.emissive.set(w.position.x<0?16763803:13491949),w.material.emissiveIntensity*=w.position.z>10?.24:.54):w.material instanceof vt&&w.material.color.set(w.material.side===Le?10988976:5265245))});const u=new gt(t),p=u.fromScene(y,.025);u.dispose(),y.dispose(),a.traverse(w=>{if(!(w instanceof J))return;const h=w.material;h.envMap=p.texture,h.envMapIntensity=.92});const d=new Fe(16770758,1.45);d.position.copy(o.position);const m=new Fe(13690879,0);m.position.set(1,.3,1.3),r.add(s,d,d.target,m,m.target);const g=new Z;n.add(g);const x=me.map(w=>{const h=a.getObjectByName(w.id);s.add(h);const S=h.clone(!0);return g.add(S),{pass:w,item:h,silhouette:S,spin:new I(...w.spin).normalize(),base:new Ce().setFromEuler(new We(...w.orientation))}}),M=new Ce;let v;return{group:r,shadowMatrix:l,texture:f.texture,restart(){v=void 0},draw(w,h,S,A,F,C){v??=w;const B=w-v+h,U=Bt(B);if(r.visible=!!U,!U)return!1;const j=(T.euclideanModulo(B,ue)-U.start)/U.duration;r.quaternion.copy(A).invert(),r.scale.setScalar(S);for(const{pass:V,item:R,silhouette:D,spin:E,base:K}of x){if(R.visible=D.visible=V===U,!R.visible)continue;R.position.set(T.lerp(V.from[0],V.to[0],j),T.lerp(V.from[1],V.to[1],j),T.lerp(V.from[2],V.to[2],j)),R.scale.setScalar(V.size),e&&(R.scale.x*=-1),M.setFromAxisAngle(E,(j-.4)*V.duration*V.rate+Math.floor(B/ue)*.61),R.quaternion.copy(M).multiply(K),R.updateMatrix(),D.matrixAutoUpdate=!1,D.matrix.copy(R.matrix),D.matrixWorldNeedsUpdate=!0;const N=(R.position.x+.16*R.position.y-F.x)/Math.max(.06,F.y);m.color.setRGB(C.x,C.y,C.z),m.intensity=2.2*F.z*Math.exp(-N*N)}l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(A));const X=t.getRenderTarget();return t.setRenderTarget(f),t.render(n,o),t.setRenderTarget(X),!0},dispose(){ke(s),i.dispose(),f.dispose(),p.dispose()}}}async function Lt(){return(await new Pt().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const Wt={air:"Air",water:"Water",spice:"Spice vapour",microgravity:"Zero gravity",cryo:"Cryogenic bath",voltaic:"Arc chamber"};function Fa(a){return a==="water"||a==="cryo"?.72:1}const Ie={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25},cryo:{"loom-colony":.66,idrostato:.2,tideglass:.19,"slate-valves":.16},voltaic:{"loom-colony":.2,"relay-loop":.38,"archive-spindle":.34,"enamel-legate":.24}};function Ye(a,t,e=4294967295){if(t==="air")return"air";let r=(e>>>0)/4294967296;for(const s of Object.keys(Ie)){const n=Ie[s][a]??0;if(t===s)return n>0?s:"air";if(!t&&r<n)return s;r-=n}return"air"}const He=`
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
`;function qt(a){const e=new ze(256,256,{wrapS:xe,wrapT:xe,minFilter:qe,magFilter:se,generateMipmaps:!0,depthBuffer:!1}),r=new Ae;r.background=new fe(0);const s=new yt,n=new Ee(1,1,112,112),i=new ie({uniforms:{habitatTime:a},depthWrite:!1,depthTest:!1,transparent:!0,blending:bt,side:wt,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
      }`}),o=new xt(n,i,3);return o.frustumCulled=!1,r.add(o),{texture:e.texture,render(l){const c=l.getRenderTarget();l.setRenderTarget(e),l.render(r,s),l.setRenderTarget(c)},dispose(){e.dispose(),n.dispose(),o.dispose(),i.dispose()}}}const Xe=`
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
`,Je=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,Te=`
  ${Je}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,Qe=`
  ${Je}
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

`;function $t(){const t=new Float32Array(262144),e=ve(19481);for(const[s,n]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const i=Float32Array.from({length:s**3},e),o=64/s,l=s-1,c=(u,p,d)=>i[((d&l)*s+(p&l))*s+(u&l)],f=Array.from({length:o},(u,p)=>{const d=p/o;return d*d*(3-2*d)});let y=0;for(let u=0;u<64;u++){const p=Math.floor(u/o),d=f[u%o];for(let m=0;m<64;m++){const g=Math.floor(m/o),x=f[m%o];for(let M=0;M<s;M++){const v=T.lerp(T.lerp(c(M,g,p),c(M,g+1,p),x),T.lerp(c(M,g,p+1),c(M,g+1,p+1),x),d),w=T.lerp(T.lerp(c(M+1,g,p),c(M+1,g+1,p),x),T.lerp(c(M+1,g,p+1),c(M+1,g+1,p+1),x),d);for(const h of f)t[y++]+=n*T.lerp(v,w,h)}}}}const r=new Mt(Uint8Array.from(t,s=>Math.round(s*255)),64,64,64);return r.format=St,r.wrapS=r.wrapT=r.wrapR=xe,r.minFilter=r.magFilter=se,r.needsUpdate=!0,r}const Ze=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,et=`
  ${Ze}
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
`;function _t(a){const t=new ie({uniforms:a,side:Le,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${Te}
      ${Ze}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${Qe}
      ${et}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),e=new J(new kt,t);e.renderOrder=-2,e.frustumCulled=!1;const r=new Z().add(e);return r.visible=!1,r}const tt=`
  uniform float immersed, habitatTime;
  ${He}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function Kt(a){const t=new Pe;return t.setAttribute("position",new Oe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("path",new At(new Float32Array(a.flat()),4)),t.instanceCount=a.length,t}function Nt(a){const t=ve(a?7229:3943),e=a?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],r=[];for(const[s,n]of e){const i=t()*6.28,o=12+Math.floor(t()*6);for(let l=0;l<o;l++){const c=l===0,f=c?.0082+t()*.0016:.0027+.0048*t()**1.25,y=(t()+t()-1)*.077,u=c?0:.1+t()*.68;r.push([s+y,n+u,f*(a?1:.82),i])}}return r}function jt(a){const t=new Ae,e=new Z;e.matrixAutoUpdate=!1,t.add(e);for(const i of[!1,!0]){const o=Kt(Nt(i)),l=new ie({uniforms:{...a,nearBubble:{value:Number(i)}},transparent:!0,depthWrite:!1,depthTest:!i,toneMapped:!1,vertexShader:`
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
        }`}),c=new J(o,l);c.renderOrder=i?2:-2,c.frustumCulled=!1,e.add(c)}const r=new ze(2,1,{depthBuffer:!1,minFilter:se,magFilter:se}),s=new H,n=new fe;return{texture:r.texture,render(i,o,l){i.getDrawingBufferSize(s);const c=Math.min(1,i.capabilities.maxTextureSize/(2*s.x));r.setSize(2*Math.max(1,Math.round(s.x*c)),Math.max(1,Math.round(s.y*c))),l.updateWorldMatrix(!0,!1),e.matrix.copy(l.matrixWorld),e.matrixWorldNeedsUpdate=!0;const f=i.getRenderTarget(),y=i.getClearAlpha();i.getClearColor(n),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,o),i.setRenderTarget(f),i.setClearColor(n,y)},dispose(){at(e),r.dispose()}}}function at(a){for(const t of a.children)t.geometry.dispose(),t.material.dispose()}function Yt(){const t=document.createElement("canvas");t.width=t.height=640;const e=t.getContext("2d"),r=ve(718301);e.strokeStyle="#dbf6ff",e.lineCap="round";function s(n,i,o,l,c){if(e.beginPath(),e.moveTo(n,i),e.lineTo(n+l*Math.cos(o),i+l*Math.sin(o)),e.lineWidth=c===2?2.2:c===1?1.45:.88,e.globalAlpha=.52+.46*r(),e.stroke(),!c)return;const f=c===2?12:5;for(let y=1;y<f;y++){const u=(y+.32*r())/f;for(const p of[-1,1]){const d=l*(.26+.18*r())*(1-.76*u);s(n+u*l*Math.cos(o),i+u*l*Math.sin(o),o+p*(.49+.26*r()),d,c-1)}}}for(const[n,i,o,l]of[[.23,.62,-.72,.17],[.24,.62,1.55,.1],[.69,.82,-1.89,.12],[.75,.79,-.67,.074],[.44,.27,2.1,.09],[.43,.28,-1.95,.046],[.18,.71,.64,.055]])s(n*640,i*640,o,l*640,2);return new Se(t)}const Ht=`
  uniform sampler2D coldGlass;
  uniform float contactMedium;
  vec3 throughColdGlass(vec3 light) {
    vec3 ray=worldPoint-cameraPosition;
    float t=(.23*sheet.y-cameraPosition.z)/ray.z;
    vec2 uv=.5+(cameraPosition.xy+t*ray.xy-anchor)/sheet;
    float crystal=texture2D(coldGlass,clamp(uv,0.,1.)).a;
    float glint=.5+.5*sin(9.*uv.x+6.*uv.y+.53*habitatTime);
    return mix(light,vec3(.62,.85,.96),crystal*(.66+.23*glint));
  }
  float arcHash(float n) { return fract(sin(n*43.91+19.81)*1725.42); }
  float arcJitter(float x,float seed) {
    float i=floor(x);
    return mix(arcHash(i+seed),arcHash(i+1.+seed),fract(x))*2.-1.;
  }
  vec3 discharge(vec2 uv,vec2 start,vec2 end,float serial) {
    vec2 delta=end-start, normal=normalize(vec2(-delta.y,delta.x));
    float t=clamp(dot(uv-start,delta)/dot(delta,delta),0.,1.);
    float time=habitatTime*.46+serial, gate=pow(.5+.5*cos(time*6.283),4.);
    float seed=floor(time+.5)*21.+serial*3.;
    float jag=.022*arcJitter(t*9.,seed)+.009*arcJitter(t*23.,seed)+.004*arcJitter(t*53.,seed);
    vec2 spine=start+delta*t+normal*(4.*t*(1.-t))*(.042+jag);
    float d=distance(uv,spine);
    float fork=distance(uv,spine+normal*.037*sin((t-.35)*9.));
    float core=max(exp(-d/.0028),smoothstep(.35,.41,t)*(1.-smoothstep(.65,.77,t))*.66*exp(-fork/.002));
    float corona=exp(-d/.016);
    return (.09+.91*gate)*(core*vec3(.71,.76,1.)+corona*vec3(.20,.11,.73));
  }
  vec3 arcLight(vec2 uv) {
    return discharge(uv,vec2(.26,.26),vec2(.63,.48),.08)
      +discharge(uv,vec2(.39,.66),vec2(.65,.59),.54);
  }
`,we=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function Ca(a,t){const e=ve(de(a)),r=(D,E)=>D+(E-D)*e(),s=new $e,n=new I,i=new I,o=new H,l=t.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[t.flight]:0,c=t.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[t.tissue]:0,f=new Q(c,0,0,0),y=new I(...t.hinge??[0,0,0]);let u=0,p=r(2,4.2);const d=new We(0,0,0,"YXZ"),m=new he,g=r(4.5,5.6)*t.pace;let x=0,M=t.firstGesture,v=.85*t.pace,w=0,h=0,S=0,A=1,F=0,C=0,B=0,U=-4,j=0;function X(){w=r(.66,1.04)*t.pace,h=r(.48,1.12)*t.pace,S=r(1.02,1.47)*t.pace,A=r(.87,1.12)}X();function V(D){return D<0?0:D<w?T.smootherstep(D,0,w):1-T.smootherstep(D-w-h,0,S)}function R(D){if(x+=D,t.tissue==="tendril"){f.y=x;return}x>v+w+h+S+.22&&(v=x+r(2.4,4.7)*t.pace,++j%2===0&&(C=F,B=B>0?-.016:.016,U=x+.55),M=(M+1+Math.floor(e()*(we.length-1)))%we.length,X());const E=x-v,K=we[M];F=T.lerp(C,B,T.smootherstep(x-U,0,1.85*t.pace));const N=V(E)*A,ee=V(E+.18)*A;o.set(K.yaw/10*ee,-K.pitch/7*ee);const ne=V(E-.18)*A,te=.5-.5*Math.cos(x*Math.PI*2/g),G=x*2*Math.PI/g;f.y=G,f.z=te,f.w=N;const O=x-p;if(u=O<0?0:O<.12?T.smootherstep(O,0,.12):1-T.smootherstep(O,.15,.34),O>=.34&&(p=x+r(3.8,8.3)*t.pace),l){const le=l===2?.018:.019;i.set(Math.sin(G*.58)*le*.55,Math.sin(G)*le,Math.sin(G*.78))}const ae=l===4?4.2*Math.sin(G*.71):0,re=l===5?7.5*Math.sin(G*.56):0,ge=l===3?3.8*Math.sin(G*.64):0;d.set(T.degToRad(K.pitch*N+ge),T.degToRad(K.yaw*N+F*130+re),T.degToRad(K.roll*N+ae)),s.setFromMatrix4(m.makeRotationFromEuler(d)),n.set(K.travel*ne+F,t.servo?0:.0029*te,(t.servo?0:.007*te)+.008*ne)}return{head:s,chest:n,gaze:o,drift:i,flight:l,pulse:f,hinge:y,get blink(){return t.servo||l>=3?0:u},advance:R}}const rt=`
  uniform vec2 neckUV;
  uniform mat3 headTurn;
  uniform vec3 chestShift,airDrift,hinge;
  uniform vec4 tissuePulse;
  uniform float flightMode;
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
    if(tissuePulse.x==6.) {
      // The free strand rises above the right shoulder and curls to the right.
      // Keep the entire root and every fibre below the shoulder rigid.
      float reach=smoothstep(.55,.86,uv.y)*smoothstep(.57,.72,uv.x);
      float bend=reach*(.58+.42*smoothstep(.70,.94,uv.x));
      float phase=tissuePulse.y*.96-1.6*bend;
      p.x+=sheet.x*bend*(.047*sin(phase)+.014*sin(phase*1.7));
      p.y+=sheet.y*bend*.017*(cos(phase)-1.);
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
  }`;async function Da(a,t){const e=await createImageBitmap(a.surface.image),r=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const s=await new Promise((o,l)=>{r.onmessage=({data:c})=>c.error?l(new Error(c.error)):o(c),r.onerror=c=>l(new Error(c.message)),r.postMessage({bitmap:e,cell:t,depthPixels:a.depthPixels},[e])}),n=new Pe;n.setAttribute("position",new Oe([0,0,0,1,0,0,1,1,0,0,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new zt(new Uint16Array(s.faces,0,s.count*6),6);return n.setAttribute("cornerA",new De(i,3,0,!1)),n.setAttribute("cornerB",new De(i,3,3,!1)),n.instanceCount=s.count,{geometry:n,midpoint:s.midpoint}}finally{r.terminate()}}const Xt=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${rt}
  ${tt}
  ${Te}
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
  }`,ot=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft",role:"Sounding Witness",form:"Sessile colony · Laminated tissue",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.63,.52],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Jt={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Qt={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},st=a=>Qt[a]??"skin",be=[[.44,.95],[.94,.39],[.8,.76]];function Zt(a,t){const e=be[(a>>>0)%be.length];return t==="gasCell"?[.86+.14*e[0],0]:t==="visor"?be[0]:e}const ea=`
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
`,ta={label:"Ciliated bell",rect:[0,0,1,1]},aa={label:"Woven cleft",rect:[.1675,.623,.645,.221]},ra={label:"Hinged visor",rect:[.08,.53,.635,.136]},oa={label:"Ciliated sensory rim",rect:[0,0,1,1]},sa={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},ia={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},na={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Unbroken fibre surface",rect:[0,0,1,1]},tideglass:ta,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:aa,carapace:ra,aerostato:oa,idrostato:sa,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:ia,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},la="./assets/contact-relief/apertures/";async function ca(a){const t=na[a];if(!t)throw new Error("Missing portrait aperture: "+a);const r=await new _e().loadAsync(la+a+".png");await r.image.decode();const s=t.rect[2]===1?0:["carapace","slate-valves"].includes(a)?.19:["valved-ivory","segmented-copper","fibroso"].includes(a)?.13:.078;return{map:r,setback:s,...t}}function da(a,t){if(!t.setback)return;const{width:e,height:r}=a.canvas,[s,n,i,o]=t.rect,l=Math.round(s*e),c=Math.round((1-n-o)*r),f=Math.round(i*e),y=Math.round(o*r),u=document.createElement("canvas");u.width=f,u.height=y;const p=u.getContext("2d");p.drawImage(t.map.image,0,0,f,y);const d=p.getImageData(0,0,f,y).data,m=a.getImageData(l,c,f,y),g=f+1,x=new Uint32Array(g*(y+1));for(let h=0;h<y;h++){let S=0;for(let A=0;A<f;A++)S+=d[4*(h*f+A)+2],x[(h+1)*g+A+1]=x[h*g+A+1]+S}function M(h,S,A){const F=Math.max(0,h-A),C=Math.max(0,S-A),B=Math.min(y,S+A+1),U=Math.min(f,h+A+1);return(x[B*g+U]-x[C*g+U]-x[B*g+F]+x[C*g+F])/(255*(2*A+1)**2)}const v=Math.max(1,Math.round(r*.002)),w=Math.max(2,Math.round(r*.008));for(let h=0;h<y;h++)for(let S=0;S<f;S++){const A=4*(h*f+S),F=.55*d[A+2]/255+.45*M(S,h,v),C=M(S,h,w),B=.52*(1-F)*C-F*(.39+.61*C);m.data[A]+=255*t.setback*B}a.putImageData(m,l,c)}const Be=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,ha=[{id:"reedbearers",name:"Reedbearers",nature:"organic",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"sillweft",name:"Sillweft",nature:"organic",contactForms:["loom-colony"],alt:"Three ivory shelves extend from one flank. Their broken edges expose crossed burgundy fibres. A single flat feeler rises from the opposite side.",glimpse:"The station changed its door chime. A week later the sill answered in the old key.",observation:"A Sillweft grows into the threshold of its berth. One free strand rests against the hull. The interpreter transmits by tapping the other side of the plate.",log:{source:"Dock carpenter’s notebook",text:"I moved the bell to the new door. The strand kept tapping the old sill until I brought that piece of metal over too."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],Me={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],"Sessile colonies":["loom-colony"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},pa=new Map(Object.entries(Me).flatMap(([a,t])=>t.map(e=>[e,a]))),ua=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],ma=new Map(ua.flatMap(a=>a.map(t=>[t,a[0]]))),Ue=new Set([...Me.Aerostats,...Me.Medusae]),fa=Object.keys(Wt),va=ha.flatMap(a=>a.contactForms.map(t=>({id:t,people:a,family:pa.get(t),material:st(t),head:"head/"+(ma.get(t)??t),media:fa.filter(e=>Ye(t,e)===e)})));function Va(a,t,e){const r=new Map,s=new Map,n=i=>s.get(i)??0;for(const i of t){const o=e.get(i),l=o?.nature??Ft(a,Ct(i)),c=o?.contactForms[de(a+"|species|"+o.id)%o.contactForms.length],f=de(a+"|habitat|"+i),y=va.filter(d=>d.people.nature===l).flatMap(d=>{const m=Ye(d.id,null,f);return d.media.map(g=>({form:d,habitat:g,pair:n(d.id+"/"+g),body:n(d.id),family:n(d.family),head:n(d.head),bells:Ue.has(d.id)?n("floating bells"):0,material:n(d.material),people:n(d.people.id),affinity:d.id===c?0:d.people===o?1:2,nativeMedium:+(g!==m),tie:de(JSON.stringify([a,i,d.id,g]))}))});y.sort((d,m)=>d.pair-m.pair||d.body-m.body||d.head-m.head||d.family-m.family||d.bells-m.bells||d.people-m.people||d.affinity-m.affinity||d.material-m.material||d.nativeMedium-m.nativeMedium||d.tie-m.tie);const{form:u,habitat:p}=y[0];for(const d of[u.id+"/"+p,u.id,u.head,u.family,u.people.id,u.material])s.set(d,n(d)+1);Ue.has(u.id)&&s.set("floating bells",n("floating bells")+1),r.set(i,{id:u.id,people:u.people,habitat:p})}return r}const ga=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],Ra=[...ot,...ga];function ya(a){a.receiver?.dispose(),a.ink.dispose(),a.surface.dispose(),a.finish.dispose(),a.aperture.map.dispose()}const wa={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function Ia(a,t,e=Dt){const r=new _e,s="./assets/contact-relief/quarter/"+a,[n,i,o,l]=await Promise.all([r.loadAsync(s+"-color.webp"),r.loadAsync(s+"-surface.png"),r.loadAsync(s+"-finish.webp"),ca(a)]);await Promise.all([n,i,o].map(p=>p.image.decode()));const c=document.createElement("canvas");c.width=i.image.width,c.height=i.image.height;const f=c.getContext("2d",{willReadFrequently:!0});f.drawImage(i.image,0,0),i.dispose(),da(f,l);const y=new Se(c);n.colorSpace=Ge;for(const p of[n,y])p.anisotropy=t,p.magFilter=se,p.minFilter=qe;const u={pigment:st(a),ink:n,surface:y,finish:o,aperture:l,eyes:wa[a]??ot.find(p=>p.id===a)?.eyes??[],width:n.image.width,height:n.image.height,depthPixels:Math.round(n.image.height*.24/24)*24};try{return await It(u,a,e)}catch(p){throw ya(u),p}}function Ba(a,t=!1){const e={tissuePulse:{value:new Q},hinge:{value:new I},eyelid:{value:0},gaze:{value:new H},eyeSlots:{value:[new Q,new Q,new Q]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new Q(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new fe},dyeStrength:{value:new H},pigmentSurface:{value:0},contextSource:{value:new I},contextColor:{value:new I},contextBand:{value:new I},sheet:{value:new H},anchor:{value:new H},neckUV:{value:new H},headTurn:{value:new $e},chestShift:{value:new I},airDrift:{value:new I},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new he},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},spiceFrameFade:{value:Number(t)},inVapour:{value:0},coldGlass:{value:null},contactMedium:{value:0},habitatTime:{value:0},texel:{value:new H},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new I},practicalPosition:{value:new I}},r=new ie({uniforms:e,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Be}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${rt}
    ${tt}
    ${Te}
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
    ${Be}
    ${ea}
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
    ${Qe}
    ${et}
    ${Ot}
    ${Ht}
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
      if (contactMedium==1.) light=throughColdGlass(light);
      if (contactMedium==2.) light+=arcLight(q);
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
    }`}),s=new J(new Ee(1,1,160,216),r),n=new ie({uniforms:e,transparent:!0,vertexShader:Xt,fragmentShader:r.fragmentShader,toneMapped:!1}),i=new Pe,o=new J(i,n);s.frustumCulled=o.frustumCulled=!1,o.visible=!1;let l,c;const f=_t(e),y=new Z().add(s,o,f);let u=0,p=!1,d=!1,m,g,x;function M(){return m??=Lt().then(v=>{if(d){ke(v);return}g=v,p&&a()}).catch(v=>{m=void 0,console.error("Could not load zero-g hardware",v)})}return{mesh:y,uniforms:e,loadTools:M,prepareMedium(v,w){p&&(g&&(x=Gt(g,v,t),g=void 0,y.add(x.group),e.toolShadow.value=x.texture,e.toolShadowMatrix.value=x.shadowMatrix),x&&(e.toolInFront.value=Number(x.draw(e.habitatTime.value,u,e.sheet.value.y,y.quaternion,e.contextBand.value,e.contextColor.value)))),e.immersed.value&&(l??=qt(e.habitatTime),e.waterFocus.value=l.texture,l.render(v),c??=jt(e),e.bubbleLayers.value=c.texture,c.render(v,w,y))},setHabitat(v,w){f.visible=v==="spice",e.contactMedium.value=v==="cryo"?1:v==="voltaic"?2:0,v==="cryo"&&(e.coldGlass.value??=Yt()),u=w,x?.restart(),p=v==="microgravity",e.toolInFront.value=0,x&&(x.group.visible=!1),p&&!x&&!g&&M(),v==="spice"&&(e.spiceField.value??=$t()),e.immersed.value=+(v==="water"||v==="cryo"),e.inVapour.value=+(v==="spice")},setFactionColor(v,w,h){if(!v){e.dyeStrength.value.set(0,0);return}e.dyeColor.value.set(v),e.pigmentSurface.value=Jt[h],e.dyeStrength.value.fromArray(Zt(w,h))},smooth(){s.visible=!0,o.visible=!1,e.cellPixels.value=0,o.geometry=i},voxel(v,w,h){e.cellPixels.value=v,e.voxelMidpoint.value=h,o.geometry=w,s.visible=!1,o.visible=!0},dispose(){d=!0,x?.dispose(),g&&ke(g),at(f),e.coldGlass.value?.dispose(),l?.dispose(),c?.dispose(),e.spiceField.value?.dispose(),s.geometry.dispose(),r.dispose(),n.dispose(),i.dispose()},set(v,w){const h=v.bodyRect??[0,0,1,1];e.neckUV.value.set(h[0]+w[0]*h[2],h[1]+w[1]*h[3]);for(const[S,A]of e.eyeSlots.value.entries())A.fromArray(v.eyes[S]??[-2,-2,.001,.001]);e.ink.value=v.ink,e.surface.value=v.surface,e.finish.value=v.finish,e.apertureMap.value=v.aperture.map,e.apertureRect.value.fromArray(v.aperture.rect),e.apertureSetback.value=v.aperture.setback,e.texel.value.set(1/v.width,1/v.height)}}}const ba={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function Ua(a){return a&&Object.hasOwn(ba,a)?a:void 0}function Ga(){const a=new I,t=new I,e=new I,r=n=>{const i=Math.max(0,Math.min(1,n));return i*i*(3-2*i)};function s(n,i){if(n==="berth"){const o=(i+.95)%6.8,l=r(o/.85)*(1-r((o-1.42)/1.35)),c=1-.28*Math.exp(-((o-1.15)**2)/.025);a.set(-.56,.38,.53),t.set(1,.49,.19),e.set(-.12,.51,(.07+1.18*l)*c)}else if(n==="sweep"){const o=Math.sin(i*.91-.8);a.set(o*.85,.35,.47),t.set(.4,.81,1),e.set(o*.53,.28,1.18)}else if(n==="traffic"){const o=(i+7.05)%8.7/.74,l=r(o/.32)*(1-r((o-.58)/.42));a.set(-1.07+Math.min(o,1)*2.22,.53,.49),t.set(.87+.13*Math.min(o,1),.87-.23*Math.min(o,1),1-.57*Math.min(o,1)),e.set(-.69+Math.min(o,1)*1.46,.27,l*1.5)}else e.z=0}return{source:a,color:t,band:e,sample:s}}class La{constructor(t,e,r=1){this.target=t,this.view=e,this.horizontalSign=r}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:t,clientY:e}){this.lastX=t,this.lastY=e}move(t,e){const{clientX:r,clientY:s}=t;if(this.lastX===void 0)this.target.copy(this.view);else{const n=this.horizontalSign*2*(r-this.lastX)/e.width,i=2*(this.lastY-s)/e.height,o=this.target.x;this.target.set(T.clamp(o+n,Math.min(-1,o),Math.max(1,o)),T.clamp(this.target.y+i,-1,1))}this.anchor(t)}}export{La as P,Ca as a,Ye as b,Ra as c,Pa as d,ba as e,je as f,ya as g,Wt as h,Fa as i,Me as j,Da as k,Ia as l,Ba as m,Ga as n,Dt as o,Ut as p,Va as q,Ua as r,ha as s,Ta as t,Vt as u,za as v};
