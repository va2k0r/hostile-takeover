import{I as rt,m as st,M as K,av as Vt,G as Z,$ as Me,c as Lt,C as ue,O as Bt,a6 as ve,W as Se,aB as Ot,aC as Ut,t as Et,ay as it,Y as Gt,a1 as Ye,a5 as $e,ao as nt,V as W,p as F,r as oe,s as Ee,q as ye,aD as qt,P as Ae,S as ee,a7 as jt,A as Nt,ah as _t,w as Yt,aE as $t,az as Kt,b as H,aa as Ge,F as lt,ap as Ht,l as qe,D as Xt,aF as ct,a4 as te,ab as Jt,ad as Ke}from"./three-Bk-b_roT.js";import{G as Qt}from"./GLTFLoader-CFcm6f-R.js";import{R as Zt}from"./RoomEnvironment-J3xmj9z3.js";import{h as E,r as re}from"./random-fbURcrJ2.js";import{b as ht,f as je,K as We,D as ea,d as dt,g as ta,e as aa,L as oa,p as ra,M as sa}from"./factions-8_lgK6tW.js";const ut={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},pt={none:"Uncovered",open:"Open",closed:"Closed"},ia={outfit:"native",helmet:"none"},we={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function na(t){return{outfit:!!we[t],helmet:!!we[t]?.helmet}}function mt(t,e,a){const o=we[t];return{outfit:o&&e&&Object.hasOwn(ut,e)?e:"native",helmet:o?.helmet&&a&&Object.hasOwn(pt,a)?a:"none"}}function xo(t,e){const a=["native","native","native","wrap","scutes"][e%5],o=["none","none","none","open","closed"][Math.floor(e/5)%5];return mt(t,a,o)}function ko(t,e){const a=(n,s)=>{const h=document.createElement("label");h.append(n+" ");const l=document.createElement("select");l.setAttribute("aria-label",n);for(const[d,u]of Object.entries(s))l.add(new Option(u,d));return h.append(l),t.append(h),{label:h,select:l}},o=a("Dress",ut),r=a("Helmet",pt);let i="";return o.select.onchange=r.select.onchange=()=>e(mt(i,o.select.value,r.select.value)),(n,s)=>{i=n;const h=na(n);o.label.hidden=!h.outfit,r.label.hidden=!h.helmet,t.hidden=!h.outfit&&!h.helmet,o.select.value=s.outfit,r.select.value=s.helmet}}const fe=new Map;function He(t){return fe.has(t)||fe.set(t,Promise.all(["","-field"].map(async e=>{const a=new Image;return a.src="./assets/contact-relief/vestments/"+t+e+".webp",await a.decode(),a})).catch(e=>{throw fe.delete(t),e})),fe.get(t)}function Xe(t,e){const a=document.createElement("canvas");return a.width=t,a.height=e,a.getContext("2d",{willReadFrequently:!0})}function la(t,e){const[a,o,r]=e,i=t.outfit==="wrap",n=i?.427:.415,s=i?.22:.19,h=179,l=172,d=o-14;return(u,m)=>{for(let c=0;c<30;c++){const g=c/30,v=g*g*(3-2*g),b=r/s*(1-v)+h*v,k=l*.28/30;u.drawImage(m,0,c*k/l*m.height,m.width,k/l*m.height,a-n*b,d+c*k,b,k+.16)}u.drawImage(m,0,.28*m.height,m.width,.72*m.height,a-n*h,d+.28*l,h,.72*l)}}async function ca(t,e,a){const o=we[e];if(!o||a.outfit==="native"&&a.helmet==="none")return t;const r=a.helmet!=="none"?o.helmet:void 0,[i,n]=await Promise.all([a.outfit!=="native"?He(a.outfit):void 0,r?He(r.piece+"-"+a.helmet):void 0]),s=t.width/144,h=t.height/180,[l,d,u,m]=r?.box??[0,0,0,0],f=r?Math.floor(Math.min(0,l-1)*s):0,c=r?Math.floor(Math.min(0,d-1)*h):0,g=Math.ceil(Math.max(144,l+u+1)*s)-f,v=t.height-c,b=[t.ink,t.surface,t.finish],k=()=>new Promise(x=>setTimeout(x,0)),A=[];for(const x of b){await k();const z=Xe(g,v);z.fillRect(0,0,g,v),z.drawImage(x.image,-f,-c,t.width,t.height),A.push({ctx:z,pixels:z.getImageData(0,0,g,v)})}const[w,y,p]=A.map(x=>x.pixels.data),T=(x,z)=>x.map(P=>{const M=Xe(g,v);return M.setTransform(s,0,0,h,-f,-c),z(M,P),M.getImageData(0,0,g,v).data}),S=i&&T(i,la(a,o.throat)),C=n&&T(n,(x,z)=>{x.translate(r?.mirror?l+u:l,d),r?.mirror&&x.scale(-1,1),x.drawImage(z,0,0,u,m)}),[I,V,X]=o.throat;function Q(x,z,P,M){const[J,O]=z,N=y[x+1]/255*(1-P)+P,G=P/Math.max(1e-4,N),_=1-G;for(let U=0;U<3;U++)w[x+U]=w[x+U]*_+J[x+U]*G;y[x]=y[x]*_+((M?138:65)+O[x]*(M?.44:.57))*G,y[x+1]=N*255,y[x+2]=y[x+2]*_+O[x+1]*G,p[x]*=_,p[x+1]=p[x+1]*_+(M?0:O[x+2])*G,p[x+2]=p[x+2]*_+(M?135:56)*G}const R=e==="carapace"||e==="segmented-copper",L=Array.from({length:g},(x,z)=>{const P=Math.max(0,Math.min(4,(z+f)/s/36)),M=Math.min(3,Math.floor(P));return o.hem[M]+(o.hem[M+1]-o.hem[M])*(P-M)}),D=[];f<0&&D.push([-f,1]),t.width-f<g&&D.push([t.width-f-1,-1]);const q=Math.ceil(t.width*.055),Y=Array.from({length:q},(x,z)=>{const P=z/q;return 1-P*P*(3-2*P)});let $=performance.now();for(let x=0;x<v;x++){x%8===0&&performance.now()-$>2&&(await k(),$=performance.now());const z=(x+c)/h;for(const[P,M]of D){const J=4*(x*g+P)+1,O=y[J]/255;if(O)for(let N=0;N<q;N++)y[J+4*M*N]*=1-O*Y[N]}for(let P=0;P<g;P++){const M=4*(x*g+P),J=(P+f)/s;if(S){const O=(J-I)/(X*.5),N=Math.abs(O)<1.02,G=V-6+12*Math.sqrt(Math.max(0,1-O*O)),_=y[M+1]/255,U=S[0][M+3]/255,ze=R&&J>91+Math.max(0,135-z)*.55;z>L[P]&&!ze&&(y[M+1]=0),U&&(z>=G||!_||!y[M+1]||!N&&z>=L[P])&&Q(M,S,U,!1)}if(C){const O=C[0][M+3]/255;if(a.helmet==="open"&&y[M+1]<255){const N=C[1][M+2]/255,G=(1-y[M+1]/255)*N;if(G>.002){const _=y[M+1]/255+G,U=G/_,ze=r?.mirror?l+.22*u:l+.78*u,Wt=d+m*.47+(z-d-m*.48)*.35,Rt=4*(Math.max(0,Math.min(v-1,Math.round(Wt*h-c)))*g+Math.max(0,Math.min(g-1,Math.round((ze+.08*(J-l))*s-f))));for(let ce=0;ce<3;ce++)w[M+ce]=w[M+ce]*(1-U)+(8+C[0][Rt+ce]*.24)*U;y[M]=y[M]*(1-U)+97*U,y[M+1]=_*255}}O&&Q(M,C,O,!0)}}}const[se,pe,ie]=A.map(({ctx:x,pixels:z},P)=>{x.putImageData(z,0,0);const M=new rt(x.canvas);return M.anisotropy=t.ink.anisotropy,M.colorSpace=b[P].colorSpace,M});se.colorSpace=st;const B=t.width/g,j=t.height/v,ne=-f/g,le=0,[Pe,me,Ft,It]=t.aperture.rect,Dt=a.helmet==="closed"?[]:t.eyes.map(([x,z,P,M])=>[ne+x*B,le+z*j,P*B,M*j]);return b.forEach(x=>x.dispose()),{...t,helmeted:!!r,ink:se,surface:pe,finish:ie,width:g,height:v,eyes:Dt,bodyRect:[ne,le,B,j],aperture:{...t.aperture,rect:[ne+Pe*B,le+me*j,Ft*B,It*j],setback:a.helmet==="closed"?0:t.aperture.setback}}}const be=74,xe=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function ha(t){const e=F.euclideanModulo(t,be);return xe.find(a=>e>=a.start&&e<a.start+a.duration)}function da(t){const e=t==="bolt"?"prism":t;return xe.find(a=>a.id===e)??xe[0]}function To(t,e){if(e!==void 0)return(e>>>0)/4294967296*be;const a=da(t);return a.start+a.duration*.5}function Re(t){const e=new Set,a=new Set,o=new Set;t.traverse(r=>{if(r instanceof K){e.add(r.geometry);for(const i of Array.isArray(r.material)?r.material:[r.material]){a.add(i);for(const n of Object.values(i))n instanceof Vt&&!n.isRenderTargetTexture&&o.add(n)}}}),e.forEach(r=>r.dispose()),a.forEach(r=>r.dispose()),o.forEach(r=>r.dispose())}function ua(t,e,a){const o=new Z,r=new Z,i=new Me,n=new Lt({color:16777215,toneMapped:!1});i.background=new ue(0),i.overrideMaterial=n;const s=new Bt(-1,1,1,-1,.1,5);s.position.set(-.83,1.02,2.4),s.lookAt(0,0,0),s.updateMatrixWorld();const h=new ve,l=new ve,d=new Se(256,256,{minFilter:Ot,generateMipmaps:!0,depthBuffer:!1}),u=new Zt;u.traverse(w=>{w instanceof K&&(w.material instanceof Ut?(w.material.emissive.set(w.position.x<0?16763803:13491949),w.material.emissiveIntensity*=w.position.z>10?.24:.54):w.material instanceof Et&&w.material.color.set(w.material.side===it?10988976:5265245))});const m=new Gt(e),f=m.fromScene(u,.025);m.dispose(),u.dispose(),t.traverse(w=>{if(!(w instanceof K))return;const y=w.material;y.envMap=f.texture,y.envMapIntensity=.92});const c=new Ye(16770758,1.45);c.position.copy(s.position);const g=new Ye(13690879,0);g.position.set(1,.3,1.3),o.add(r,c,c.target,g,g.target);const v=new Z;i.add(v);const b=xe.map(w=>{const y=t.getObjectByName(w.id);r.add(y);const p=y.clone(!0);return v.add(p),{pass:w,item:y,silhouette:p,spin:new W(...w.spin).normalize(),base:new $e().setFromEuler(new nt(...w.orientation))}}),k=new $e;let A;return{group:o,shadowMatrix:h,texture:d.texture,restart(){A=void 0},draw(w,y,p,T,S,C){A??=w;const I=w-A+y,V=ha(I);if(o.visible=!!V,!V)return!1;const X=(F.euclideanModulo(I,be)-V.start)/V.duration;o.quaternion.copy(T).invert(),o.scale.setScalar(p);for(const{pass:R,item:L,silhouette:D,spin:q,base:Y}of b){if(L.visible=D.visible=R===V,!L.visible)continue;L.position.set(F.lerp(R.from[0],R.to[0],X),F.lerp(R.from[1],R.to[1],X),F.lerp(R.from[2],R.to[2],X)),L.scale.setScalar(R.size),a&&(L.scale.x*=-1),k.setFromAxisAngle(q,(X-.4)*R.duration*R.rate+Math.floor(I/be)*.61),L.quaternion.copy(k).multiply(Y),L.updateMatrix(),D.matrixAutoUpdate=!1,D.matrix.copy(L.matrix),D.matrixWorldNeedsUpdate=!0;const $=(L.position.x+.16*L.position.y-S.x)/Math.max(.06,S.y);g.color.setRGB(C.x,C.y,C.z),g.intensity=2.2*S.z*Math.exp(-$*$)}h.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(l.makeRotationFromQuaternion(T));const Q=e.getRenderTarget();return e.setRenderTarget(d),e.render(i,s),e.setRenderTarget(Q),!0},dispose(){Re(r),n.dispose(),d.dispose(),f.dispose()}}}async function pa(){return(await new Qt().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const ma={air:"Air",water:"Water",spice:"Dense atmosphere",microgravity:"Zero gravity",cryo:"Cryogenic bath",voltaic:"Charged dust · Zero gravity"};function Mo(t){return t==="water"||t==="cryo"?.72:1}const Je={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25},cryo:{"loom-colony":.66,"sillweft-ampulla":.25,idrostato:.2,tideglass:.19,"slate-valves":.16},voltaic:{"loom-colony":.2,"sillweft-ampulla":.58,"relay-loop":.38,"archive-spindle":.34,"enamel-legate":.24}};function ft(t,e,a=4294967295){if(e==="vapour"&&(e="spice"),e==="air")return"air";let o=(a>>>0)/4294967296;for(const r of Object.keys(Je)){const i=Je[r][t]??0;if(e===r)return i>0?r:"air";if(!e&&o<i)return r;o-=i}return"air"}const gt=`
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
`;function fa(t){const a=new Se(256,256,{wrapS:ye,wrapT:ye,minFilter:Ee,magFilter:oe,generateMipmaps:!0,depthBuffer:!1}),o=new Me;o.background=new ue(0);const r=new qt,i=new Ae(1,1,112,112),n=new ee({uniforms:{habitatTime:t},depthWrite:!1,depthTest:!1,transparent:!0,blending:Nt,side:jt,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${gt}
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
      }`}),s=new _t(i,n,3);return s.frustumCulled=!1,o.add(s),{texture:a.texture,render(h){const l=h.getRenderTarget();h.setRenderTarget(a),h.render(o,r),h.setRenderTarget(l)},dispose(){a.dispose(),i.dispose(),s.dispose(),n.dispose()}}}const vt=`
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
`,ga=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,va=`
  ${ga}
  ${vt}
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
`,yt=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,Ne=`
  ${yt}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,wt=`
  ${yt}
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

`,Qe=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function ya(t,e){return Qe[E(t+"|atmosphere colour|"+e)%Qe.length]}function wa(){const e=new Float32Array(262144),a=re(19481);for(const[r,i]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const n=Float32Array.from({length:r**3},a),s=64/r,h=r-1,l=(m,f,c)=>n[((c&h)*r+(f&h))*r+(m&h)],d=Array.from({length:s},(m,f)=>{const c=f/s;return c*c*(3-2*c)});let u=0;for(let m=0;m<64;m++){const f=Math.floor(m/s),c=d[m%s];for(let g=0;g<64;g++){const v=Math.floor(g/s),b=d[g%s];for(let k=0;k<r;k++){const A=F.lerp(F.lerp(l(k,v,f),l(k,v+1,f),b),F.lerp(l(k,v,f+1),l(k,v+1,f+1),b),c),w=F.lerp(F.lerp(l(k+1,v,f),l(k+1,v+1,f),b),F.lerp(l(k+1,v,f+1),l(k+1,v+1,f+1),b),c);for(const y of d)e[u++]+=i*F.lerp(A,w,y)}}}}const o=new $t(Uint8Array.from(e,r=>Math.round(r*255)),64,64,64);return o.format=Kt,o.wrapS=o.wrapT=o.wrapR=ye,o.minFilter=o.magFilter=oe,o.needsUpdate=!0,o}const bt=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,xt=`
  ${bt}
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
`;function ba(t){const e=new ee({uniforms:t,side:it,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${Ne}
      ${bt}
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
      ${xt}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),a=new K(new Yt,e);a.renderOrder=-2,a.frustumCulled=!1;const o=new Z().add(a);return o.visible=!1,o}const kt=`
  uniform float immersed, habitatTime;
  ${gt}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function xa(t){const e=new Ge;return e.setAttribute("position",new lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("path",new Ht(new Float32Array(t.flat()),4)),e.instanceCount=t.length,e}function ka(t){const e=re(t?7229:3943),a=t?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],o=[];for(const[r,i]of a){const n=e()*6.28,s=12+Math.floor(e()*6);for(let h=0;h<s;h++){const l=h===0,d=l?.0082+e()*.0016:.0027+.0048*e()**1.25,u=(e()+e()-1)*.077,m=l?0:.1+e()*.68;o.push([r+u,i+m,d*(t?1:.82),n])}}return o}function Ta(t){const e=new Me,a=new Z;a.matrixAutoUpdate=!1,e.add(a);for(const n of[!1,!0]){const s=xa(ka(n)),h=new ee({uniforms:{...t,nearBubble:{value:Number(n)}},transparent:!0,depthWrite:!1,depthTest:!n,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${vt}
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
        }`}),l=new K(s,h);l.renderOrder=n?2:-2,l.frustumCulled=!1,a.add(l)}const o=new Se(2,1,{depthBuffer:!1,minFilter:oe,magFilter:oe}),r=new H,i=new ue;return{texture:o.texture,render(n,s,h){n.getDrawingBufferSize(r);const l=Math.min(1,n.capabilities.maxTextureSize/(2*r.x));o.setSize(2*Math.max(1,Math.round(r.x*l)),Math.max(1,Math.round(r.y*l))),h.updateWorldMatrix(!0,!1),a.matrix.copy(h.matrixWorld),a.matrixWorldNeedsUpdate=!0;const d=n.getRenderTarget(),u=n.getClearAlpha();n.getClearColor(i),n.setRenderTarget(o),n.setClearColor(0,0),n.render(e,s),n.setRenderTarget(d),n.setClearColor(i,u)},dispose(){Tt(a),o.dispose()}}}function Tt(t){for(const e of t.children)e.geometry.dispose(),e.material.dispose()}const Ma=""+new URL("rime-DvrTksXT.webp",import.meta.url).href;function Sa(t,e){const a=new qe().load(Ma,e),o=new Se(1,1),r=new Me,i=new H,n=new ue,s=new Ae(1,1),h=new ee({uniforms:{sheet:t,ice:{value:a},sitter:{value:o.texture}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),l=new K(s,h);l.frustumCulled=l.matrixAutoUpdate=!1,r.add(l);const d=new K(s,h);return d.frustumCulled=!1,d.renderOrder=3,{mesh:d,capture(u,m,f){u.getDrawingBufferSize(i);const c=Math.min(1,1100/Math.max(i.x,i.y));o.setSize(Math.max(1,Math.round(i.x*c)),Math.max(1,Math.round(i.y*c))),f.updateWorldMatrix(!0,!1),l.geometry=f.geometry,l.material=f.material,l.matrix.copy(f.matrixWorld),l.matrixWorldNeedsUpdate=!0;const g=u.getRenderTarget(),v=u.getClearAlpha(),b=u.autoClear;u.getClearColor(n);try{u.setRenderTarget(o),u.setClearColor(0,0),u.autoClear=!0,u.render(r,m)}finally{u.autoClear=b,u.setRenderTarget(g),u.setClearColor(n,v)}},dispose(){o.dispose(),a.dispose(),s.dispose(),h.dispose()}}}function Aa(){const e=new Uint8Array(262144),a=re(12809);for(let r=0;r<e.length;r+=4){const i=a();e[r]=Math.round(255*Math.pow(i,12)),e[r+1]=Math.round(255*a()),e[r+2]=0,e[r+3]=255}const o=new Xt(e,256,256);return o.wrapS=o.wrapT=ye,o.magFilter=oe,o.minFilter=Ee,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Ca(t,e){const a=Aa(),o=new Ae(1,1),r=new ee({uniforms:{sheet:t,habitatTime:e,grains:{value:a}},transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),i=new K(o,r);return i.frustumCulled=!1,i.renderOrder=2,{mesh:i,dispose(){a.dispose(),o.dispose(),r.dispose()}}}const Fe=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function So(t,e){const a=re(E(t)),o=(D,q)=>D+(q-D)*a(),r=new ct,i=new W,n=new W,s=new H,h=e.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[e.flight]:0,l=e.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[e.tissue]:0,d=new te(l,0,0,0),u=new W(...e.hinge??[0,0,0]);let m=0,f=o(2,4.2);const c=new nt(0,0,0,"YXZ"),g=new ve,v=o(4.5,5.6)*e.pace;let b=0,k=e.firstGesture,A=.85*e.pace,w=0,y=0,p=0,T=1,S=0,C=0,I=0,V=-4,X=0;function Q(){w=o(.66,1.04)*e.pace,y=o(.48,1.12)*e.pace,p=o(1.02,1.47)*e.pace,T=o(.87,1.12)}Q();function R(D){return D<0?0:D<w?F.smootherstep(D,0,w):1-F.smootherstep(D-w-y,0,p)}function L(D){if(b+=D,e.tissue==="tendril"){d.y=b/e.pace;return}b>A+w+y+p+.22&&(A=b+o(2.4,4.7)*e.pace,++X%2===0&&(C=S,I=I>0?-.016:.016,V=b+.55),k=(k+1+Math.floor(a()*(Fe.length-1)))%Fe.length,Q());const q=b-A,Y=Fe[k];S=F.lerp(C,I,F.smootherstep(b-V,0,1.85*e.pace));const $=R(q)*T,se=R(q+.18)*T;s.set(Y.yaw/10*se,-Y.pitch/7*se);const pe=R(q-.18)*T,ie=.5-.5*Math.cos(b*Math.PI*2/v),B=b*2*Math.PI/v;d.y=B,d.z=ie,d.w=$;const j=b-f;if(m=j<0?0:j<.12?F.smootherstep(j,0,.12):1-F.smootherstep(j,.15,.34),j>=.34&&(f=b+o(3.8,8.3)*e.pace),h){const me=h===2?.018:.019;n.set(Math.sin(B*.58)*me*.55,Math.sin(B)*me,Math.sin(B*.78))}const ne=h===4?4.2*Math.sin(B*.71):0,le=h===5?7.5*Math.sin(B*.56):0,Pe=h===3?3.8*Math.sin(B*.64):0;c.set(F.degToRad(Y.pitch*$+Pe),F.degToRad(Y.yaw*$+S*130+le),F.degToRad(Y.roll*$+ne)),r.setFromMatrix4(g.makeRotationFromEuler(c)),i.set(Y.travel*pe+S,e.servo?0:.0029*ie,(e.servo?0:.007*ie)+.008*pe)}return{head:r,chest:i,gaze:s,drift:n,flight:h,pulse:d,hinge:u,get blink(){return e.servo||h>=3?0:m},advance:L}}const Mt=`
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
  }`;async function Ao(t,e){const a=await createImageBitmap(t.surface.image),o=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const r=await new Promise((s,h)=>{o.onmessage=({data:l})=>l.error?h(new Error(l.error)):s(l),o.onerror=l=>h(new Error(l.message)),o.postMessage({bitmap:a,cell:e,depthPixels:t.depthPixels},[a])}),i=new Ge;i.setAttribute("position",new lt([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]);const n=new Jt(new Uint16Array(r.faces,0,r.count*6),6);return i.setAttribute("cornerA",new Ke(n,3,0,!1)),i.setAttribute("cornerB",new Ke(n,3,3,!1)),i.instanceCount=r.count,{geometry:i,midpoint:r.midpoint}}finally{o.terminate()}}const Pa=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${Mt}
  ${kt}
  ${Ne}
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
  }`,St=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft fan",role:"Sounding Witness",form:"Branching rhizome · Fork-veined fans",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.59,.52],eyes:[]},{id:"sillweft-ampulla",label:"Sillweft spire",role:"Relay Listener",form:"Jointed stem · Whorled blades",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:0,pace:1.24,tissue:"tendril"},neck:[.64,.54],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],za={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Fa={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},At=t=>Fa[t]??"skin",Ie=[[.44,.95],[.94,.39],[.8,.76]];function Ia(t,e){const a=Ie[(t>>>0)%Ie.length];return e==="gasCell"?[.86+.14*a[0],0]:e==="visor"?Ie[0]:a}const Da=`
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
`,Wa={label:"Ciliated bell",rect:[0,0,1,1]},Ra={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Va={label:"Hinged visor",rect:[.08,.53,.635,.136]},La={label:"Ciliated sensory rim",rect:[0,0,1,1]},Ba={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},Oa={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},Ua={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Fan lamina",rect:[0,0,1,1]},"sillweft-ampulla":{label:"Whorled stem",rect:[0,0,1,1]},tideglass:Wa,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:Ra,carapace:Va,aerostato:La,idrostato:Ba,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Oa,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},Ea="./assets/contact-relief/apertures/";async function Ga(t){const e=Ua[t];if(!e)throw new Error("Missing portrait aperture: "+t);const o=await new qe().loadAsync(Ea+t+".png");await o.image.decode();const r=e.rect[2]===1?0:["carapace","slate-valves"].includes(t)?.19:["valved-ivory","segmented-copper","fibroso"].includes(t)?.13:.078;return{map:o,setback:r,...e}}function qa(t,e){if(!e.setback)return;const{width:a,height:o}=t.canvas,[r,i,n,s]=e.rect,h=Math.round(r*a),l=Math.round((1-i-s)*o),d=Math.round(n*a),u=Math.round(s*o),m=document.createElement("canvas");m.width=d,m.height=u;const f=m.getContext("2d");f.drawImage(e.map.image,0,0,d,u);const c=f.getImageData(0,0,d,u).data,g=t.getImageData(h,l,d,u),v=d+1,b=new Uint32Array(v*(u+1));for(let y=0;y<u;y++){let p=0;for(let T=0;T<d;T++)p+=c[4*(y*d+T)+2],b[(y+1)*v+T+1]=b[y*v+T+1]+p}function k(y,p,T){const S=Math.max(0,y-T),C=Math.max(0,p-T),I=Math.min(u,p+T+1),V=Math.min(d,y+T+1);return(b[I*v+V]-b[C*v+V]-b[I*v+S]+b[C*v+S])/(255*(2*T+1)**2)}const A=Math.max(1,Math.round(o*.002)),w=Math.max(2,Math.round(o*.008));for(let y=0;y<u;y++)for(let p=0;p<d;p++){const T=4*(y*d+p),S=.55*c[T+2]/255+.45*k(p,y,A),C=k(p,y,w),I=.52*(1-S)*C-S*(.39+.61*C);g.data[T]+=255*e.setback*I}t.putImageData(g,h,l)}const Ze=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,Ct=[{id:"reedbearers",name:"Reedbearers",nature:"organic",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"sillweft",name:"Sillweft",nature:"organic",contactForms:["loom-colony","sillweft-ampulla"],alt:"Forked roots grip the sill. Broad green fans spread from a branching stem, with a single curled runner reaching past the youngest frond.",glimpse:"The station changed its door chime. A week later the sill answered in the old key.",observation:"A Sillweft grows into the threshold of its berth. One free strand rests against the hull. The interpreter transmits by tapping the other side of the plate.",log:{source:"Dock carpenter’s notebook",text:"I moved the bell to the new door. The strand kept tapping the old sill until I brought that piece of metal over too."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],Ve={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],"Sessile colonies":["loom-colony","sillweft-ampulla"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},ja=new Map(Object.entries(Ve).flatMap(([t,e])=>e.map(a=>[a,t]))),Na=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],_a=new Map(Na.flatMap(t=>t.map(e=>[e,t[0]]))),et=new Set([...Ve.Aerostats,...Ve.Medusae]),Ya=Object.keys(ma),$a=Ct.flatMap(t=>t.contactForms.map(e=>({id:e,people:t,family:ja.get(e),material:At(e),head:"head/"+(_a.get(e)??e),media:Ya.filter(a=>ft(e,a)===a)})));function Ka(t,e,a){const o=new Map,r=new Map,i=n=>r.get(n)??0;for(const n of e){const s=a.get(n),h=s?.nature??ht(t,je(n)),l=s?.contactForms[E(t+"|species|"+s.id)%s.contactForms.length],d=E(t+"|habitat|"+n),u=$a.filter(c=>c.people.nature===h).flatMap(c=>{const g=ft(c.id,null,d);return c.media.map(v=>({form:c,habitat:v,pair:i(c.id+"/"+v),body:i(c.id),family:i(c.family),head:i(c.head),bells:et.has(c.id)?i("floating bells"):0,material:i(c.material),people:i(c.people.id),affinity:c.id===l?0:c.people===s?1:2,nativeMedium:+(v!==g),tie:E(JSON.stringify([t,n,c.id,v]))}))});u.sort((c,g)=>c.pair-g.pair||c.body-g.body||c.head-g.head||c.family-g.family||c.bells-g.bells||c.people-g.people||c.affinity-g.affinity||c.material-g.material||c.nativeMedium-g.nativeMedium||c.tie-g.tie);const{form:m,habitat:f}=u[0];for(const c of[m.id+"/"+f,m.id,m.head,m.family,m.people.id,m.material])r.set(c,i(c)+1);et.has(m.id)&&r.set("floating bells",i("floating bells")+1),o.set(n,{id:m.id,people:m.people,habitat:f})}return o}const Ha=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],Co=[...St,...Ha];function Xa(t){t.receiver?.dispose(),t.ink.dispose(),t.surface.dispose(),t.finish.dispose(),t.aperture.map.dispose()}const Ja={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function Po(t,e,a=ia){const o=new qe,r="./assets/contact-relief/quarter/"+t,i=t==="loom-colony"||t==="sillweft-ampulla"?"?v=fronds":"",[n,s,h,l]=await Promise.all([o.loadAsync(r+"-color.webp"+i),o.loadAsync(r+"-surface.png"+i),o.loadAsync(r+"-finish.webp"+i),Ga(t)]);await Promise.all([n,s,h].map(c=>c.image.decode()));const d=document.createElement("canvas");d.width=s.image.width,d.height=s.image.height;const u=d.getContext("2d",{willReadFrequently:!0});u.drawImage(s.image,0,0),s.dispose(),qa(u,l);const m=new rt(d);n.colorSpace=st;for(const c of[n,m])c.anisotropy=e,c.magFilter=oe,c.minFilter=Ee;const f={pigment:At(t),ink:n,surface:m,finish:h,aperture:l,eyes:Ja[t]??St.find(c=>c.id===t)?.eyes??[],width:n.image.width,height:n.image.height,depthPixels:Math.round(n.image.height*.24/24)*24};try{return await ca(f,t,a)}catch(c){throw Xa(f),c}}function zo(t,e=!1){const a={tissuePulse:{value:new te},hinge:{value:new W},eyelid:{value:0},gaze:{value:new H},eyeSlots:{value:[new te,new te,new te]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new te(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new ue},dyeStrength:{value:new H},pigmentSurface:{value:0},contextSource:{value:new W},contextColor:{value:new W},contextBand:{value:new W},sheet:{value:new H},anchor:{value:new H},neckUV:{value:new H},headTurn:{value:new ct},chestShift:{value:new W},airDrift:{value:new W},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new ve},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new W(.076,.02,.008)},vapourLight:{value:new W(1.14,.52,.163)},spiceFrameFade:{value:Number(e)},inVapour:{value:0},habitatTime:{value:0},texel:{value:new H},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new W},practicalPosition:{value:new W}},o=new ee({uniforms:a,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Ze}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${Mt}
    ${kt}
    ${Ne}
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
    ${Ze}
    ${Da}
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
    ${xt}
    ${va}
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
    }`}),r=new K(new Ae(1,1,160,216),o),i=new ee({uniforms:a,transparent:!0,vertexShader:Pa,fragmentShader:o.fragmentShader,toneMapped:!1}),n=new Ge,s=new K(n,i);r.frustumCulled=s.frustumCulled=!1,s.visible=!1;let h,l;const d=ba(a),u=new Z().add(r,s),m=new Z().add(u,d);let f,c,g=0,v=!1,b=!1,k,A,w;function y(){return k??=pa().then(p=>{if(b){Re(p);return}A=p,v&&t()}).catch(p=>{k=void 0,console.error("Could not load zero-g hardware",p)})}return{mesh:m,uniforms:a,loadTools:y,prepareMedium(p,T){v&&(A&&(w=ua(A,p,e),A=void 0,m.add(w.group),a.toolShadow.value=w.texture,a.toolShadowMatrix.value=w.shadowMatrix),w&&(a.toolInFront.value=Number(w.draw(a.habitatTime.value,g,a.sheet.value.y,m.quaternion,a.contextBand.value,a.contextColor.value)))),c?.mesh.visible&&c.capture(p,T,r.visible?r:s),a.immersed.value&&(h??=fa(a.habitatTime),a.waterFocus.value=h.texture,h.render(p),l??=Ta(a),a.bubbleLayers.value=l.texture,l.render(p,T,m))},setVapour(p,T){const[S,C]=ya(p,T);a.vapourShadow.value.fromArray(S),a.vapourLight.value.fromArray(C)},setHabitat(p,T){d.visible=p==="spice",u.visible=p!=="cryo",p==="voltaic"&&!f&&(f=Ca(a.sheet,a.habitatTime),m.add(f.mesh)),f&&(f.mesh.visible=p==="voltaic"),p==="cryo"&&!c&&(c=Sa(a.sheet,t),m.add(c.mesh)),c&&(c.mesh.visible=p==="cryo"),g=T,w?.restart(),v=p==="microgravity",a.toolInFront.value=0,w&&(w.group.visible=!1),v&&!w&&!A&&y(),p==="spice"&&(a.spiceField.value??=wa()),a.immersed.value=+(p==="water"),a.inVapour.value=+(p==="spice")},setFactionColor(p,T,S){if(!p){a.dyeStrength.value.set(0,0);return}a.dyeColor.value.set(p),a.pigmentSurface.value=za[S],a.dyeStrength.value.fromArray(Ia(T,S))},smooth(){r.visible=!0,s.visible=!1,a.cellPixels.value=0,s.geometry=n},voxel(p,T,S){a.cellPixels.value=p,a.voxelMidpoint.value=S,s.geometry=T,r.visible=!1,s.visible=!0},dispose(){b=!0,w?.dispose(),A&&Re(A),Tt(d),c?.dispose(),f?.dispose(),h?.dispose(),l?.dispose(),a.spiceField.value?.dispose(),r.geometry.dispose(),o.dispose(),i.dispose(),n.dispose()},set(p,T){const S=p.bodyRect??[0,0,1,1];a.neckUV.value.set(S[0]+T[0]*S[2],S[1]+T[1]*S[3]);for(const[C,I]of a.eyeSlots.value.entries())I.fromArray(p.eyes[C]??[-2,-2,.001,.001]);a.ink.value=p.ink,a.surface.value=p.surface,a.finish.value=p.finish,a.apertureMap.value=p.aperture.map,a.apertureRect.value.fromArray(p.aperture.rect),a.apertureSetback.value=p.aperture.setback,a.texel.value.set(1/p.width,1/p.height)}}}const Qa={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function Fo(t){return t&&Object.hasOwn(Qa,t)?t:void 0}function Io(){const t=new W,e=new W,a=new W,o=i=>{const n=Math.max(0,Math.min(1,i));return n*n*(3-2*n)};function r(i,n){if(i==="berth"){const s=(n+.95)%6.8,h=o(s/.85)*(1-o((s-1.42)/1.35)),l=1-.28*Math.exp(-((s-1.15)**2)/.025);t.set(-.56,.38,.53),e.set(1,.49,.19),a.set(-.12,.51,(.07+1.18*h)*l)}else if(i==="sweep"){const s=Math.sin(n*.91-.8);t.set(s*.85,.35,.47),e.set(.4,.81,1),a.set(s*.53,.28,1.18)}else if(i==="traffic"){const s=(n+7.05)%8.7/.74,h=o(s/.32)*(1-o((s-.58)/.42));t.set(-1.07+Math.min(s,1)*2.22,.53,.49),e.set(.87+.13*Math.min(s,1),.87-.23*Math.min(s,1),1-.57*Math.min(s,1)),a.set(-.69+Math.min(s,1)*1.46,.27,h*1.5)}else a.z=0}return{source:t,color:e,band:a,sample:r}}const _e={"Personal dictatorship":{names:["The Imperium","The Directorate"],visitor:"Who holds the launch keys on your ships?",custom:["Even rescue boats need the Director’s seal.","Our director keeps the launch keys for life."],attack:"Your attack is on record. Only the Director can order us out.",withdraw:"You called them back. I can put the rescue boats away."},"AI hive mind":{names:["The Collective","The Common Mind"],visitor:"Which of your ships remembers me?",custom:["Every ship shares my memory.","I remember our first meeting on every ship."],attack:"I heard your attack order on every hull at once.",withdraw:"I heard the recall. One reply speaks for all my ships."},"Free-port confederation":{names:["The Free Ports","The Harbour League"],visitor:"Can your captain sign for a whole port?",custom:["Each port here makes its own laws.","Two ports on a treaty need two signatures."],attack:"I can close my port to your fleet. The next port decides for itself.",withdraw:"You called off the attack. My harbour can open again."},"Shift syndicate":{names:["The Shift Union","The Dockworkers’ Union"],visitor:"Do your night crews get a vote?",custom:["The crew on watch makes the law.","Yesterday I loaded ships. Today I speak for the dock."],attack:"Your attack came on my watch. I have to wake the next crew.",withdraw:"You called it off. I can send the night crew home."},"Government by lottery":{names:["The Berth Assembly","The Republic of Lots"],visitor:"How do you choose who gets the launch keys?",custom:["They drew my bunk. Today I govern.","Tomorrow someone else gets the keys and I go back to repairs."],attack:"Of all the days to draw my bunk, you attack today.",withdraw:"You called them back. My first watch may be a quiet one."},"Concession board":{names:["The Leaseholders","The Life Support Company"],visitor:"Do your crews still pay rent under siege?",custom:["We rent our air by the hour.","The three largest shareholders can close our port."],attack:"Your attack order just raised the price of shelter air.",withdraw:"You called them back. We still owe for the shelter air."},"Emergency command":{names:["The Rescue Watch","The Last Watch"],visitor:"Who answers your crews when they call for help?",custom:["An open rescue keeps me in command.","Our last captain served six years on one open call."],attack:"I have your attack order. Keep the rescue channel clear.",withdraw:"We heard your recall. Rescue crews, report in."},"Memory trusteeship":{names:["The Three Witnesses","The Witness Trust"],visitor:"Can you spare a witness for this call?",custom:["A treaty takes three living witnesses.","I took my mother’s seat. I remember what she promised."],attack:"Three of us heard your attack order. It goes in the record.",withdraw:"Say the recall again, please. Our third witness is here."},"Federation of forks":{names:["The Assembly of Copies","The Divergent Assembly"],visitor:"Would you count my copy as another passenger?",custom:["My copy and I once shared a vote.","My copy stayed home. We vote separately now."],attack:"My copy heard your order too. She has the shelter keys.",withdraw:"I heard your recall. I’ll tell the copy still on watch."},"Rotating captaincy":{names:["The Convoy","The Last Ship Council"],visitor:"Do your fast ships wait for the slow ones?",custom:["Our slowest ship names the captain.","We set our speed by the last ship carrying people."],attack:"Tell your fleet the last ship in our line carries families.",withdraw:"We heard the recall. The slow ships can keep their course."},"College of corrections":{names:["The College of Measures","The College of Proof"],visitor:"Who checks the work of your rulers?",custom:["Prove me wrong twice and my seat is yours.","Our chief engineer won her seat by testing a faulty seal."],attack:"Your fleet has given our shelter design its first real test.",withdraw:"You called it off. We have time to test the seals."},"Proxy for the unborn":{names:["The Nursery Council","The Council of Heirs"],visitor:"Who speaks for the young aboard your ships?",custom:["Our young have a vote before they hatch.","A colony needs space for a nursery before we claim it."],attack:"Tell your fleet there are hatchlings on this dock.",withdraw:"You called them back. I’ll tell the nursery first."},"Distributed consciousness":{names:["The Many Shores","The Undivided"],visitor:"How do you speak to a body that sleeps?",custom:["I live on every station you see here.","When one body sleeps, another keeps talking to you."],attack:"The station you are targeting is one of my bodies.",withdraw:"I heard your recall here. My farthest body will hear it last."}},ke={names:["The Station Relay"],visitor:"State your port of origin.",custom:["This station records every ship that calls.","Last service visit logged before the war."],attack:"Attack order received. Distress beacon active.",withdraw:"Recall received. Ending the distress signal."},Za={water:["We pump seawater into every lifeboat.","You knock on a door. We tap the water pipe."],spice:["We seal a jar of home air for every voyage.","We keep the hatch shut until the haze fills both rooms."],air:["I knew our port by the smell of hot metal.","We still pipe fresh air to the oldest dock."],cryo:["We chill the lifeboats before anyone boards.","Your cabin would be too warm for us to sleep."],voltaic:["The dust in our cabin moves when you transmit.","Our shelters need current even with the lights off."],microgravity:["We tie our young to us until they learn to steer.","Every bunk has a handhold within reach."]};function eo(t,e,a,o){if(a==="Personal dictatorship"&&o==="water")return"The Imperium of Water";const r=(_e[a??""]??ke).names;return r[E(t+"|contact name|"+e)%r.length]}function to(t,e){return(_e[t??""]??ke)[e]}function ao(t,e,a,o,r){const i=_e[a??""]??ke,n=re(E(JSON.stringify([t,e,o]))),s=n()<.5?0:1;if(i===ke)return[i.custom[s],i.custom[1-s]];const h=Za[o],l=n()<.5?0:1;return[i.custom[s],h[l],...r?[]:[i.visitor],i.custom[1-s],h[1-l]]}const Do={rocky:{label:"Cratered rocky planet",description:"Ancient basins and overlapping craters break up the regolith. The planet has no atmosphere."},desert:{label:"Iron-rich desert",description:"Copper dunes and deep canyons cross the dry plains. A thin haze softens the horizon."},volcanic:{label:"Volcanic",description:"Glowing fissures cut through dark basalt. Lava flows slowly reshape the surface."},ice:{label:"Ice world",description:"Sunlight glints off ice sheets between dark fractures and patches of frost."},ocean:{label:"Ocean world",description:"Deep oceans surround islands and continents. Clouds and polar caps stand out beneath a thin blue atmosphere."},gas:{label:"Gas giant",description:"Bands of gas, jet streams and vast storms wrap around this giant. It has no accessible solid surface."},metallic:{label:"Metal-rich world",description:"Exposed bands of iron and nickel cross the dark surface. Its deposits supply orbital mines."},crystalline:{label:"Crystalline world",description:"Bright mineral facets cover the crust. Crystal seams feed harvesters and orbital foundries."}},Le=t=>t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),tt=new Map;function Wo(t,e=1){let a=tt.get(e);return a||(a=new Intl.NumberFormat("en-US",{maximumFractionDigits:e}),tt.set(e,a)),a.format(t)}const oo=[{name:"Personal dictatorship",office:"Directorate",authority:"One director holds the yard keys for life. Even a rescue launch needs the director’s seal.",stance:"order"},{name:"AI hive mind",office:"Continuum",authority:"Every linked node shares one working memory. An undertaking made by this terminal binds the entire network.",stance:"trust",nature:"synthetic"},{name:"Free-port confederation",office:"Free Ports",authority:"Each port can sign for itself. A promise concerning two ports needs two signatures.",stance:"terms"},{name:"Shift syndicate",office:"Shift Assembly",authority:"The crews on duty set policy. The next shift can recall their delegate before the first launch.",stance:"terms"},{name:"Government by lottery",office:"Civic Draw",authority:"A berth number is drawn each watch. Its occupant decides for the station and goes back to work the following morning.",stance:"trust"},{name:"Concession board",office:"Lease Authority",authority:"Voting rights follow the life-support leases. The three largest oxygen holders can close a port together.",stance:"terms"},{name:"Emergency command",office:"Watch Command",authority:"The officer carrying the distress receiver has final authority until the last open rescue is closed.",stance:"order"},{name:"Memory trusteeship",office:"Witness Trust",authority:"Three living witnesses must attest that a decision honours promises made to earlier generations.",stance:"trust"},{name:"Federation of forks",office:"Fork Assembly",authority:"Copies share a vote until their logs diverge. After that each can refuse an order from its original.",stance:"terms",nature:"synthetic"},{name:"Rotating captaincy",office:"Convoy",authority:"The slowest occupied vessel names the captain. The rest have to match its course or leave the convoy.",stance:"order"},{name:"College of corrections",office:"College of Measures",authority:"Anyone who disproves a ruling in two public trials takes its author's chair and keys.",stance:"terms"},{name:"Proxy for the unborn",office:"Empty Seat",authority:"One seat belongs to the next generation. Its proxy can veto a claim that leaves no room for a nursery.",stance:"trust"},{name:"Distributed consciousness",office:"Waking Shores",authority:"A single citizen inhabits the settlements. A ruling takes effect when the most distant body has felt it.",stance:"order"}];function ro(t,e){return{government:e.name,authority:e.authority,polity:t.species+" "+e.office,lifeform:t.nature==="synthetic"?"Synthetic":"Organic",origin:(t.fleetName?t.species+" · ":"")+t.root+" · “"+t.meaning+"”"}}const Te={sillweft:{subject:"body-sillweft",anatomy:"Its roots grip the berth and its blades turn starlight into sugars. A single free runner feels the hull vibrate and taps a reply."},reedbearers:{subject:"body-reed",anatomy:"Three bone reeds under the mantle carry speech through any hull the animal is touching."},counterweights:{subject:"body-vask",anatomy:"A Vask is one pilot in two bodies. The eyes travel outside the cabin on a living nerve trunk."},kilnskins:{subject:"body-kiln",anatomy:"A Kilnskin grows a fresh shell around discarded heat-shield tiles. A pilot can wear pieces of every ship it has flown."},"sleeve-shoals":{subject:"body-shoal",anatomy:"Hundreds of swimmers speak together by sending pressure waves down a water sleeve. Two separated halves can disagree."},hemmers:{subject:"body-serrat",anatomy:"A Serrat passes images across its flank in polarized light. A bare eye misses an entire side of the conversation."},thresholds:{subject:"body-pelag",anatomy:"Pelag breathe brine under pressure. They handle dry-side instruments with magnets through the glass."},"rail-oil":{subject:"body-oil",anatomy:"A colony of Rail Oil follows the magnetic field around a live rail. To answer a hail, it pulses the nearest relay."},"wall-eyes":{subject:"body-vey",anatomy:"Vey sign with jointed ivory blades. One carefully worded question can take several watches."},punchweavers:{subject:"envoy-punch",faces:["a","b"],frame:"bust",anatomy:"The pilot is the punched nickel strip. The body in front of you is the chassis it signed out for this shift."},"unbroken-spark":{subject:"body-quorum",frame:"orbit",anatomy:"Each radiator on a Quorum hull cools a separate mind. A single ship can send several independent replies."},tovan:{subject:"envoy-tovan",faces:["a"],frame:"bust",anatomy:"Tovan have two independently voiced throats. Either can hold a conversation while the other calls across the deck."},idren:{subject:"envoy-idren",faces:["a"],frame:"bust",anatomy:"An Idren can pass on a few seconds of sight by lending the sensory plate beside its third eye."},facsimiles:{subject:"envoy-facsimile",faces:["b"],frame:"bust",anatomy:"A ceramic Facsimile can lend its address key to another body. The calls go with it, including the private ones."}},ae=[{source:"Receiver log, third watch",glimpses:["A scrapped tug is calling in tomorrow’s watch list.","The beacon knows the relief crew before their names are drawn."],openings:["A tug scrapped six years ago is calling for rescue. It gives tomorrow’s watch list in the right order.","The distress beacon knows the names of the relief crew. The relief crew has yet to be chosen."],replies:{order:["Read me the last name. If it is mine, seal this berth.","The berth was sealed. The tug stopped calling every name except the watch officer’s."],terms:["Lend us a receiver with its clock removed. You can keep the tape.","Without a clock the receiver played an ordinary distress call. The date was encoded in the station’s reply."],trust:["Put the voice on an open channel. Someone must remember sailing with it.","An old rigger recognised the voice as her own. She asked to take tomorrow’s watch."]}},{source:"Navigation bench, overlays",glimpses:["Both moon charts work. Switching between them has cost three ships.","Two pilots swear their route ran through the middle of the moon."],openings:["Two pilots bring charts of the same moon. Following either chart is safe. Changing charts halfway has cost three ships.","A relay sells two routes under the same catalogue number. Both pilots swear they flew through the middle of the moon."],replies:{order:["Close the approach until those pilots have flown it together.","The pilots landed seven minutes apart. Both flight recorders showed the other ship alongside."],terms:["Give each pilot the other one’s map and pay them for a return trip.","Both demanded their old charts back. Each map included the owner’s engine lag in its coordinates."],trust:["Give us your oldest navigator. We need someone who flies by sight.","The navigator found a second set of landing lights on the night side. They had their own traffic control."]}},{source:"Lunar grid dispatch",glimpses:["One moon is buying eleven more minutes of eclipse from another.","The night clinic has put in a bid for eleven minutes of darkness."],openings:["The far moon wants its next eclipse extended by eleven minutes. Its sister moon owns the mirrors.","A night-side clinic is trying to buy eleven more minutes of darkness from the orbital light service."],replies:{order:["Turn the mirrors. Send the power bill to my berth.","The clinic completed its exposure. When the lamps came back, the waiting room was empty for the first time in a year."],terms:["Our docks will buy the daylight. Aim it at the thaw pipes.","At dawn the thaw pipes shed thirty tonnes of ice. The clinic sent breakfast to the mirror operators."],trust:["Let the ward speak over this channel. Leave it open on both moons.","The workers on the bright moon closed their shutters. The mirrors turned before the vote came in."]}},{source:"Chamber audio, seat twelve",glimpses:["A choir of extinct voices has paid forty years of dues. It wants a seat.","A dead language answers roll call from an empty chair."],openings:["A bank of extinct voices has paid its membership dues for forty years. Today it wants the empty seat.","During the roll call a dead language answers from a chair nobody remembers installing."],replies:{order:["Seat them. If they can be taxed, they can answer a summons.","The chair accepted the summons and requested access to its own probate hearing."],terms:["One seat for one vote. Have them pick which voice will cast it.","The recorded argument lasted nine hours. A child’s voice cast the deciding vote."],trust:["Leave the microphone on the chair. We have kept them waiting long enough.","The first speaker gave thirty-seven names. People in the public gallery stood up as each was called."]}},{source:"Towline load recorder",glimpses:["Two ships share a tow. One is paying the tug to arrive late.","Both captains claim theirs is the ship doing the rescuing."],openings:["A rescue tug has two ships on its cable. One is paying it to arrive late.","Two captains share a towline and disagree about which end is being rescued."],replies:{order:["Cut propulsion on both hulls. The tug decides where to put them.","Under tow the smaller ship began to breathe again. Its intake had been buried in the larger ship’s exhaust."],terms:["I can lend a second cable. Tell me what the delay buys.","Seven minutes allowed a child born between jurisdictions to be registered at home."],trust:["Ask the crew on the dark deck. They have never been on the radio.","The crew passed a work lamp from port to port. The tug changed course after the third flash."]}},{source:"Identity hearing, side channel",glimpses:["An engineer and her backup have taken leave for the same funeral.","Two voices answer one cabin call. Both remember being alone."],openings:["An engineer comes out of backup while the original is still at work. Both have taken the afternoon off for the same funeral.","Two people answer one cabin call. Each remembers promising to be alone at a funeral today."],replies:{order:["I can cover the watch myself. Give them both the day.","Two black armbands came back through the gate. Only one of the engineers asked to resume the old shift."],terms:["They get two seats. We get the next watch from whichever one volunteers.","Both volunteered. After four hours their accounts of the funeral had already diverged."],trust:["Ask the family how many chairs to put out.","The reply was a photograph of a table, two cups and the engineer’s favourite biscuits."]}},{source:"Passive array, maintenance channel",glimpses:["When the drives go quiet, something inside the asteroid knocks.","A piece of ballast taps back whenever a drive winds down."],openings:["The station asks every drive to go quiet for eight seconds. Something inside a sealed asteroid has learned to knock.","A rock brought in for ballast taps back when a drive winds down. The listening crew has gone without sleep."],replies:{order:["Kill the pumps as well. Record the first sound that returns.","The first sound was a hammer striking a spanner. Neither tool had been made in this system for a century."],terms:["We can buy eight seconds of silence. What did you tap the first time?","They had knocked the shift-change signal. The reply asked who was taking over."],trust:["Give it a channel. Let it choose who hears it first.","It chose the dock nursery. The teacher recognised the tapping game before the children did."]}},{source:"Range survey, boundary fixes",glimpses:["Once an orbit, a border crosses the convoy and everyone changes country.","Breakfast in the convoy mess now takes two transit permits."],openings:["The border passes through a migrant convoy once per orbit. Each crossing makes the passengers foreigners in their own cabins.","A border beacon has drifted into a convoy’s mess hall. Breakfast now requires two transit permits."],replies:{order:["Send the beacon to my office. File the office as the disputed territory.","A brass line now divides the director’s desk. The convoy finished breakfast in one jurisdiction."],terms:["Lease them the strip of space their hulls occupy. Renew it by the kilometre.","The first payment was made in unused transit stamps. The convoy took on three more families."],trust:["Let the passengers tell the beacon where home is.","The beacon acquired a second navigation fix. It travels with the last ship in the convoy."]}},{source:"Landing beacon playback",glimpses:["This planet pays its debts in nights. The envoy brought a recording.","The observatory bought every night. A town wants its sky back."],openings:["A planet with nothing to export offers its nights as payment. Its delegate has brought a recording of one.","An observatory has reserved every night over one hemisphere. Now a town is asking for its sky back."],replies:{order:["Black out this port for one night. I want to see what we are buying.","With the cranes dark, three abandoned settlements could see each other’s lights for the first time."],terms:["I will take one night. The town chooses who is allowed to look.","The town gave the night to its children. They filled the trade ledger with drawings."],trust:["Play the recording here. Turn the lights down for the last minute.","A low moving star crossed the room. The pilot quietly identified the lost survey lander."]}},{source:"Lifeboat controller audit",glimpses:["Every lifeboat on the failing hull reserves its first seat for an empty cabin.","A lifeboat keeps returning for someone missing from the headcount."],openings:["Every lifeboat gives priority to an empty cabin. The hull is coming apart and the cabin keeps winning.","A lifeboat has returned to a wreck three times for a passenger the headcount cannot find."],replies:{order:["Take the cabin off the ship in one piece.","Behind the bulkhead was the original distress operator, soldered into a rack and still answering calls."],terms:["Offer the cabin a seat on our next shift. Ask it what it weighs.","The reply gave the mass of the whole ship. The controller had learned to count the wreck as crew."],trust:["Give the lifeboat the microphone. It has been trying to tell us something.","Through the open microphone came the breathing of a stowaway sealed below the cabin floor."]}},{source:"Quarantine hydrophone",glimpses:["A sealed water shipment sings the anthem one note ahead of the band.","Three retired musicians came to hear a ballast tank finish a tune."],openings:["A sealed water shipment is singing the station’s anthem a note ahead of the band.","The ballast tanks have picked up a melody. Three retired musicians have come down to the dock to hear the ending."],replies:{order:["Stop the band in the middle of a bar. Keep the tank on the line.","The water finished the bar and waited. A musician played a new phrase and received an unfamiliar harmony."],terms:["I will take the water if its musicians can travel as passengers.","The tank answered by falling silent. It began again when the word ‘passengers’ appeared on the manifest."],trust:["Bring the musicians to the glass. Their hands will do for a conductor.","A retired drummer recognised her teacher’s tempo. She stayed for the whole unloading."]}},{source:"Foundry exposure plate",glimpses:["A cooling turbine left a picture of a sea four jumps away.","Every casting shows the same beach. In each one the tide is higher."],openings:["On the casting floor a cooling turbine has left a picture of a coastline on the inspection plate. The nearest sea is four jumps away.","The same unfamiliar beach appears on every casting made from a salvaged drive. The tide is coming in."],replies:{order:["Keep one casting hot. Mark where the water stops.","At local noon a shadow fell across the hot plate. The foundry workers traced the outline of a rescue gantry."],terms:["Give me one plate from each shift. We can measure the length of their day.","The tides ran on a nineteen-hour cycle. A survey crew matched it to a colony struck from the charts."],trust:["Put a hand against the warm metal. See if anyone puts one back.","Five prints appeared opposite the worker’s palm. The smallest left a trail on its way out of frame."]}}],Pt=["order","terms","trust"];function so(t){const e=ae[Math.floor(t/6)],[a,o]=e.replies[Pt[t%3]],r=Math.floor(t/3)%2;return{glimpse:e.glimpses[r],observation:e.openings[r],reply:a,log:{source:e.source,text:o}}}function io(t){return{glimpse:t.glimpse,observation:t.observation,log:t.log}}const he=(t,e)=>Array.from({length:e},(a,o)=>t+String(o+1).padStart(2,"0")),Be=[...he("room-",12),...he("nomad-room-",6),...he("surface-room-",6)],Oe=[...he("garment-",10),...he("nomad-garment-",6).slice(1)],Ue=["sky-limb","sky-dock","sky-ice","sky-relay"],no=["above a planet’s sunlit limb","outside an orbital dry dock","near a fractured ice moon","beside a deep-space relay"];function zt(t){const{faces:e,frame:a}=Te[t.id];return a==="orbit"?Ue.length*3:Be.length*(e?Oe.length*e.length:1)}function lo(t,e,a){const{subject:o,faces:r,frame:i}=Te[e.id],n=zt(e),s=E(JSON.stringify(["delegation portrait",t,e.id])),h=[157,317,563,811,877,1151,1427,2179];let l=(s%n+a*h[(s>>>12)%h.length])%n;const d=y=>{const p=l%y;return l=Math.floor(l/y),p},u=d(i==="orbit"?Ue.length:Be.length),m=i==="bust"?d(Oe.length):0,f=i==="bust"?Oe[m]:void 0,c=r&&r[(d(r.length)+m+Math.floor(u/3))%r.length],g=i==="orbit"?d(3):0,v=(i==="orbit"?Ue:Be)[u],b=c?o+"-"+c:o,k=i==="orbit"?no[u]:v.startsWith("nomad")?"inside a convoy compartment":v.startsWith("surface")?"at a surface station":"inside an industrial station",A=f?f.startsWith("nomad")?" in convoy work clothes":" in a pressure suit":"",w=e.name+A+" "+k+". "+Te[e.id].anatomy;return{background:v,body:b,garment:f,pose:g,frame:i??"body",alt:w}}function co(t,e){function a(i,n,s=!1){const h="./assets/"+(s?"faction-portraits/":"contact-layers/")+i,l=i==="body-sillweft"?"?v=fronds":"",d=h+(s||e==="inspection"?"":"-card")+".webp"+l,u=!s&&e==="card"?' srcset="'+h+"-card.webp"+l+" 1x, "+h+".webp"+l+' 1.7x"':"";return'<img class="delegation-'+n+'" src="'+d+'"'+u+' alt="" decoding="async" draggable="false">'}const o=t.garment?'<span class="delegation-bust">'+a(t.garment,"garment",!0)+a(t.body,"head")+a(t.garment,"collar",!0)+"</span>":a(t.body,"body"),r='role="img" aria-label="'+Le(t.alt)+'"';return'<span class="delegation-portrait" data-frame="'+t.frame+'" data-view="'+t.pose+'" data-portrait="'+[t.background,t.body,t.garment,t.pose].join("/")+'" '+r+">"+a(t.background,"back",t.frame!=="orbit")+o+"</span>"}function at(t){const e=je(t);return t.startsWith("subftl-")?5+2*(e-5):t.startsWith("nomad-")?6+2*(e-sa):e<5?e:e*2}const ho=ra.filter(t=>!dt(t)).sort((t,e)=>at(t)-at(e));function de(t,e){const a=[...t],o=re(E(JSON.stringify(e)));for(let r=a.length-1;r>0;r--){const i=Math.floor(o()*(r+1));[a[r],a[i]]=[a[i],a[r]]}return a}function uo(t,e){const a=Ct.filter(s=>s.nature===e),o=de(a.filter(s=>s.plate),["contact-portraits-v1",t,e]),r=de(a.filter(s=>!s.plate),["visiting peoples",t,e]),i=E(JSON.stringify(["arrival order",t,e])),n=e==="organic"?[i%4,5+(i>>>8)%3]:[i%3===0?0:o.length];return r.forEach((s,h)=>{const l=n[h]??o.length;l<o.length&&o.push(o[l]),o[l]=s}),o}function po(t){function e(d){return{people:uo(t,d),governments:de(oo.filter(u=>!u.nature||u.nature===d),["governments",t,d]),used:0}}const a={organic:e("organic"),synthetic:e("synthetic")},o=ho.map(d=>{const u=je(d),m=a[ht(t,u)],f=m.used++;return{owner:d,seat:u,people:m.people[f%m.people.length],government:m.governments[f%m.governments.length]}}),r=new Map(o.map(d=>[d.owner,d.people])),i=Ka(t,We??[],r),n=de(ae.map((d,u)=>u),["first contact",t]),s=ae.map((d,u)=>de([0,1,2,3,4,5],["testimonies",t,String(u)])),h=new Map,l=new Map(o.map(({owner:d,seat:u,people:m,government:f},c)=>{const g=i.get(d)?.people??m,v=h.get(g)??0;h.set(g,v+1);const b=Pt.indexOf(f.stance);let k=n[c%n.length];for(let C=0;C<n.length;C++){const I=n[(c+C)%n.length];if(s[I].some(V=>V%3===b)){k=I;break}}s[k].length||(k=n.find(C=>s[C].length)??k);const A=s[k],w=A.findIndex(C=>C%3===b),y=A.splice(Math.max(0,w),1)[0]??b,p=k*6+y,T=v===0&&E(JSON.stringify(["first visit",t,g.id]))%5===0,S=ta(t,u);return[d,{people:g,rank:v,caseIndex:p,stance:b,archive:T,registry:ro(S,f),role:oa(u),affiliation:aa(S)}]}));return{seed:t,seats:l,counts:h,appearances:i,roster:We}}let ge;function Ce(t){return(ge?.seed!==t||ge.roster!==We)&&(ge=po(t)),ge}function Ro(t,e){return Ce(t).seats.get(e)?.people}function Vo(t,e){return Ce(t).seats.get(e)?.registry.government}function Lo(t,e){return Ce(t).appearances.get(e)}function mo(t){const e=/^base-(\d+)$/.exec(t);return e?Number(e[1]):E(t)}function Bo(t,e,a=dt(e),o){const r=a&&ea(t,a);if(r&&!(r.role==="garrison"&&e.startsWith("subftl-")))return{name:r.name,role:r.label,affiliation:r.provenance,observation:r.story,glimpse:r.glimpse,site:r,people:void 0};const i=Ce(t),n=i.seats.get(e),{people:s,rank:h,registry:l,role:d,affiliation:u}=n,m=i.counts.get(s),f=1+Math.floor((zt(s)-1-h)/m),c=o&&!a?mo(o):void 0,g=c!==void 0&&f>1?1+c%(f-1):0,v=lo(t,s,h+m*g),b=Math.floor(n.caseIndex/6),k=c===void 0?n.caseIndex:(b+1+c%(ae.length-1))%ae.length*6+(Math.floor(c/(ae.length-1))+Math.floor(n.caseIndex/3))%2*3+n.stance,A=c===void 0&&n.archive?io(s):so(k);return{name:s.name,people:s,role:d,affiliation:u,registry:l,anatomy:Te[s.id].anatomy,portrait:v,site:r,...A}}function Oo(t,e){return t.people?co(t.portrait,e):'<img src="'+Le(t.site.portrait)+'" alt="'+Le(t.site.provenance)+'" width="384" height="384">'}const ot="ΛƎΞϟÐØƔЖҒΣŦΨИҖ",De=38,fo=220;class Uo{element=document.createElement("p");speaker=document.createElement("span");government;letters=document.createElement("span");decoding=document.createElement("span");key="";lines=[];positions=new Map;timer;nextAllowed=0;reduced=matchMedia("(prefers-reduced-motion: reduce)");constructor(){this.element.className="contact-translation",this.element.hidden=!0,this.element.lang="en",this.element.setAttribute("aria-live","off"),this.decoding.className="contact-translation-pending",this.decoding.setAttribute("aria-hidden","true"),this.speaker.className="contact-translation-speaker",this.element.append(this.speaker,this.letters,this.decoding),document.addEventListener("visibilitychange",this.resume)}listen(e,a,o,r,i,n=eo(e,a,o)){const s=JSON.stringify([e,a,o,r,i,n]);s!==this.key&&(this.clear(),this.key=s,this.government=o,this.speaker.textContent=n+" · ",this.lines=ao(e,a,o,r,i),this.resume())}clear(){this.key="",this.silence()}silence(){window.clearTimeout(this.timer),this.element.hidden=!0,this.element.classList.remove("fading"),this.letters.textContent="",this.decoding.textContent=""}resume=()=>{this.silence(),this.key&&!document.hidden&&(this.timer=window.setTimeout(this.speak,Math.max(3e3,this.nextAllowed-performance.now())))};reply(e){if(!this.key||document.hidden)return;this.silence();const a=e==="attack"?"We heard your attack order.":"We heard the recall.";this.element.hidden=!1;const o=to(this.government,e);this.play(this.fits(o)?o:a)}fits(e){return this.letters.textContent=e,this.element.clientWidth>0&&this.element.scrollWidth<=this.element.clientWidth+1}speak=()=>{const e=this.positions.get(this.key)??0;let a=e;for(this.element.hidden=!1;a<e+this.lines.length&&!this.fits(this.lines[a%this.lines.length]);)a++;if(a===e+this.lines.length){this.silence(),this.timer=window.setTimeout(this.speak,4e3);return}this.play(this.lines[a%this.lines.length],a)};play(e,a){const o=performance.now();this.letters.textContent="";const r=()=>{const i=performance.now()-o,n=this.reduced.matches?e.length:Math.max(0,Math.min(e.length,Math.floor((i-fo)/De)+1)),s=Math.min(e.length,Math.floor(i/De)+1);this.letters.textContent=e.slice(0,n);let h="";for(let l=n;l<s;l++)h+=/[a-z]/i.test(e[l])?ot[(Math.floor(i/47)+7*l+(a??0))%ot.length]:e[l];if(this.decoding.textContent=h,n<e.length){this.timer=window.setTimeout(r,De);return}a!==void 0&&this.positions.set(this.key,a+1),this.nextAllowed=performance.now()+14e3,this.timer=window.setTimeout(()=>{this.element.classList.add("fading"),this.timer=window.setTimeout(()=>{this.silence(),this.timer=window.setTimeout(this.speak,34e3+E(this.key+e)%15e3)},700)},6400)};r()}dispose(){this.clear(),document.removeEventListener("visibilitychange",this.resume),this.element.remove()}}class Eo{constructor(e,a,o=1){this.target=e,this.view=a,this.horizontalSign=o}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:e,clientY:a}){this.lastX=e,this.lastY=a}move(e,a){const{clientX:o,clientY:r}=e;if(this.lastX===void 0)this.target.copy(this.view);else{const i=this.horizontalSign*2*(o-this.lastX)/a.width,n=2*(this.lastY-r)/a.height,s=this.target.x;this.target.set(F.clamp(s+i,Math.min(-1,s),Math.max(1,s)),F.clamp(this.target.y+n,-1,1))}this.anchor(e)}}export{Ct as A,Do as B,Uo as C,Bo as D,Oo as E,Eo as P,So as a,ft as b,Co as c,ko as d,Qa as e,mt as f,Xa as g,ma as h,Mo as i,Ve as j,Vo as k,Po as l,zo as m,eo as n,ia as o,da as p,Lo as q,Fo as r,Ao as s,To as t,Io as u,Le as v,Wo as w,na as x,xo as y,Ro as z};
