import{I as rt,m as st,M as K,av as Lt,G as te,$ as Oe,c as Bt,C as ke,O as Ot,a6 as ge,W as Ue,aB as Ut,aC as Et,t as Gt,ay as it,Y as qt,a1 as Ye,a5 as $e,ao as nt,V as W,p as F,r as de,s as lt,q as Fe,aD as jt,P as Ee,S as Z,a7 as Nt,A as _t,ah as Yt,w as $t,aE as Kt,az as Ht,b as J,aa as Te,F as Ge,ap as ct,l as qe,aF as ht,a4 as ee,ab as Xt,ad as Ke}from"./three-Bk-b_roT.js";import{G as Jt}from"./GLTFLoader-CFcm6f-R.js";import{R as Qt}from"./RoomEnvironment-J3xmj9z3.js";import{h as E,r as oe}from"./random-fbURcrJ2.js";import{b as dt,f as je,K as Ie,D as Zt,d as ut,g as ea,e as ta,L as aa,p as oa,M as ra}from"./factions-8_lgK6tW.js";const mt={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},pt={none:"Uncovered",open:"Open",closed:"Closed"},sa={outfit:"native",helmet:"none"},ve={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function ia(e){return{outfit:!!ve[e],helmet:!!ve[e]?.helmet}}function ft(e,t,a){const o=ve[e];return{outfit:o&&t&&Object.hasOwn(mt,t)?t:"native",helmet:o?.helmet&&a&&Object.hasOwn(pt,a)?a:"none"}}function bo(e,t){const a=["native","native","native","wrap","scutes"][t%5],o=["none","none","none","open","closed"][Math.floor(t/5)%5];return ft(e,a,o)}function xo(e,t){const a=(n,s)=>{const l=document.createElement("label");l.append(n+" ");const c=document.createElement("select");c.setAttribute("aria-label",n);for(const[u,f]of Object.entries(s))c.add(new Option(f,u));return l.append(c),e.append(l),{label:l,select:c}},o=a("Dress",mt),r=a("Helmet",pt);let i="";return o.select.onchange=r.select.onchange=()=>t(ft(i,o.select.value,r.select.value)),(n,s)=>{i=n;const l=ia(n);o.label.hidden=!l.outfit,r.label.hidden=!l.helmet,e.hidden=!l.outfit&&!l.helmet,o.select.value=s.outfit,r.select.value=s.helmet}}const pe=new Map;function He(e){return pe.has(e)||pe.set(e,Promise.all(["","-field"].map(async t=>{const a=new Image;return a.src="./assets/contact-relief/vestments/"+e+t+".webp",await a.decode(),a})).catch(t=>{throw pe.delete(e),t})),pe.get(e)}function Xe(e,t){const a=document.createElement("canvas");return a.width=e,a.height=t,a.getContext("2d",{willReadFrequently:!0})}function na(e,t){const[a,o,r]=t,i=e.outfit==="wrap",n=i?.427:.415,s=i?.22:.19,l=179,c=172,u=o-14;return(f,p)=>{for(let d=0;d<30;d++){const g=d/30,v=g*g*(3-2*g),b=r/s*(1-v)+l*v,y=c*.28/30;f.drawImage(p,0,d*y/c*p.height,p.width,y/c*p.height,a-n*b,u+d*y,b,y+.16)}f.drawImage(p,0,.28*p.height,p.width,.72*p.height,a-n*l,u+.28*c,l,.72*c)}}async function la(e,t,a){const o=ve[t];if(!o||a.outfit==="native"&&a.helmet==="none")return e;const r=a.helmet!=="none"?o.helmet:void 0,[i,n]=await Promise.all([a.outfit!=="native"?He(a.outfit):void 0,r?He(r.piece+"-"+a.helmet):void 0]),s=e.width/144,l=e.height/180,[c,u,f,p]=r?.box??[0,0,0,0],m=r?Math.floor(Math.min(0,c-1)*s):0,d=r?Math.floor(Math.min(0,u-1)*l):0,g=Math.ceil(Math.max(144,c+f+1)*s)-m,v=e.height-d,b=[e.ink,e.surface,e.finish],y=()=>new Promise(w=>setTimeout(w,0)),M=[];for(const w of b){await y();const z=Xe(g,v);z.fillRect(0,0,g,v),z.drawImage(w.image,-m,-d,e.width,e.height),M.push({ctx:z,pixels:z.getImageData(0,0,g,v)})}const[k,h,x]=M.map(w=>w.pixels.data),T=(w,z)=>w.map(P=>{const S=Xe(g,v);return S.setTransform(s,0,0,l,-m,-d),z(S,P),S.getImageData(0,0,g,v).data}),C=i&&T(i,na(a,o.throat)),A=n&&T(n,(w,z)=>{w.translate(r?.mirror?c+f:c,u),r?.mirror&&w.scale(-1,1),w.drawImage(z,0,0,f,p)}),[D,R,H]=o.throat;function Q(w,z,P,S){const[X,O]=z,N=h[w+1]/255*(1-P)+P,G=P/Math.max(1e-4,N),_=1-G;for(let U=0;U<3;U++)k[w+U]=k[w+U]*_+X[w+U]*G;h[w]=h[w]*_+((S?138:65)+O[w]*(S?.44:.57))*G,h[w+1]=N*255,h[w+2]=h[w+2]*_+O[w+1]*G,x[w]*=_,x[w+1]=x[w+1]*_+(S?0:O[w+2])*G,x[w+2]=x[w+2]*_+(S?135:56)*G}const V=t==="carapace"||t==="segmented-copper",L=Array.from({length:g},(w,z)=>{const P=Math.max(0,Math.min(4,(z+m)/s/36)),S=Math.min(3,Math.floor(P));return o.hem[S]+(o.hem[S+1]-o.hem[S])*(P-S)}),I=[];m<0&&I.push([-m,1]),e.width-m<g&&I.push([e.width-m-1,-1]);const q=Math.ceil(e.width*.055),Y=Array.from({length:q},(w,z)=>{const P=z/q;return 1-P*P*(3-2*P)});let $=performance.now();for(let w=0;w<v;w++){w%8===0&&performance.now()-$>2&&(await y(),$=performance.now());const z=(w+d)/l;for(const[P,S]of I){const X=4*(w*g+P)+1,O=h[X]/255;if(O)for(let N=0;N<q;N++)h[X+4*S*N]*=1-O*Y[N]}for(let P=0;P<g;P++){const S=4*(w*g+P),X=(P+m)/s;if(C){const O=(X-D)/(H*.5),N=Math.abs(O)<1.02,G=R-6+12*Math.sqrt(Math.max(0,1-O*O)),_=h[S+1]/255,U=C[0][S+3]/255,Ae=V&&X>91+Math.max(0,135-z)*.55;z>L[P]&&!Ae&&(h[S+1]=0),U&&(z>=G||!_||!h[S+1]||!N&&z>=L[P])&&Q(S,C,U,!1)}if(A){const O=A[0][S+3]/255;if(a.helmet==="open"&&h[S+1]<255){const N=A[1][S+2]/255,G=(1-h[S+1]/255)*N;if(G>.002){const _=h[S+1]/255+G,U=G/_,Ae=r?.mirror?c+.22*f:c+.78*f,Vt=u+p*.47+(z-u-p*.48)*.35,Rt=4*(Math.max(0,Math.min(v-1,Math.round(Vt*l-d)))*g+Math.max(0,Math.min(g-1,Math.round((Ae+.08*(X-c))*s-m))));for(let le=0;le<3;le++)k[S+le]=k[S+le]*(1-U)+(8+A[0][Rt+le]*.24)*U;h[S]=h[S]*(1-U)+97*U,h[S+1]=_*255}}O&&Q(S,A,O,!0)}}}const[re,ue,se]=M.map(({ctx:w,pixels:z},P)=>{w.putImageData(z,0,0);const S=new rt(w.canvas);return S.anisotropy=e.ink.anisotropy,S.colorSpace=b[P].colorSpace,S});re.colorSpace=st;const B=e.width/g,j=e.height/v,ie=-m/g,ne=0,[Me,me,It,Dt]=e.aperture.rect,Wt=a.helmet==="closed"?[]:e.eyes.map(([w,z,P,S])=>[ie+w*B,ne+z*j,P*B,S*j]);return b.forEach(w=>w.dispose()),{...e,helmeted:!!r,ink:re,surface:ue,finish:se,width:g,height:v,eyes:Wt,bodyRect:[ie,ne,B,j],aperture:{...e.aperture,rect:[ie+Me*B,ne+me*j,It*B,Dt*j],setback:a.helmet==="closed"?0:e.aperture.setback}}}const ye=74,we=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function ca(e){const t=F.euclideanModulo(e,ye);return we.find(a=>t>=a.start&&t<a.start+a.duration)}function ha(e){const t=e==="bolt"?"prism":e;return we.find(a=>a.id===t)??we[0]}function ko(e,t){if(t!==void 0)return(t>>>0)/4294967296*ye;const a=ha(e);return a.start+a.duration*.5}function De(e){const t=new Set,a=new Set,o=new Set;e.traverse(r=>{if(r instanceof K){t.add(r.geometry);for(const i of Array.isArray(r.material)?r.material:[r.material]){a.add(i);for(const n of Object.values(i))n instanceof Lt&&!n.isRenderTargetTexture&&o.add(n)}}}),t.forEach(r=>r.dispose()),a.forEach(r=>r.dispose()),o.forEach(r=>r.dispose())}function da(e,t,a){const o=new te,r=new te,i=new Oe,n=new Bt({color:16777215,toneMapped:!1});i.background=new ke(0),i.overrideMaterial=n;const s=new Ot(-1,1,1,-1,.1,5);s.position.set(-.83,1.02,2.4),s.lookAt(0,0,0),s.updateMatrixWorld();const l=new ge,c=new ge,u=new Ue(256,256,{minFilter:Ut,generateMipmaps:!0,depthBuffer:!1}),f=new Qt;f.traverse(k=>{k instanceof K&&(k.material instanceof Et?(k.material.emissive.set(k.position.x<0?16763803:13491949),k.material.emissiveIntensity*=k.position.z>10?.24:.54):k.material instanceof Gt&&k.material.color.set(k.material.side===it?10988976:5265245))});const p=new qt(t),m=p.fromScene(f,.025);p.dispose(),f.dispose(),e.traverse(k=>{if(!(k instanceof K))return;const h=k.material;h.envMap=m.texture,h.envMapIntensity=.92});const d=new Ye(16770758,1.45);d.position.copy(s.position);const g=new Ye(13690879,0);g.position.set(1,.3,1.3),o.add(r,d,d.target,g,g.target);const v=new te;i.add(v);const b=we.map(k=>{const h=e.getObjectByName(k.id);r.add(h);const x=h.clone(!0);return v.add(x),{pass:k,item:h,silhouette:x,spin:new W(...k.spin).normalize(),base:new $e().setFromEuler(new nt(...k.orientation))}}),y=new $e;let M;return{group:o,shadowMatrix:l,texture:u.texture,restart(){M=void 0},draw(k,h,x,T,C,A){M??=k;const D=k-M+h,R=ca(D);if(o.visible=!!R,!R)return!1;const H=(F.euclideanModulo(D,ye)-R.start)/R.duration;o.quaternion.copy(T).invert(),o.scale.setScalar(x);for(const{pass:V,item:L,silhouette:I,spin:q,base:Y}of b){if(L.visible=I.visible=V===R,!L.visible)continue;L.position.set(F.lerp(V.from[0],V.to[0],H),F.lerp(V.from[1],V.to[1],H),F.lerp(V.from[2],V.to[2],H)),L.scale.setScalar(V.size),a&&(L.scale.x*=-1),y.setFromAxisAngle(q,(H-.4)*V.duration*V.rate+Math.floor(D/ye)*.61),L.quaternion.copy(y).multiply(Y),L.updateMatrix(),I.matrixAutoUpdate=!1,I.matrix.copy(L.matrix),I.matrixWorldNeedsUpdate=!0;const $=(L.position.x+.16*L.position.y-C.x)/Math.max(.06,C.y);g.color.setRGB(A.x,A.y,A.z),g.intensity=2.2*C.z*Math.exp(-$*$)}l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(T));const Q=t.getRenderTarget();return t.setRenderTarget(u),t.render(i,s),t.setRenderTarget(Q),!0},dispose(){De(r),n.dispose(),u.dispose(),m.dispose()}}}async function ua(){return(await new Jt().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const ma={air:"Air",water:"Water",spice:"Dense atmosphere",microgravity:"Zero gravity",cryo:"Cryogenic bath",voltaic:"Charged dust · Zero gravity"};function To(e){return e==="water"||e==="cryo"?.72:1}const Je={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25},cryo:{"loom-colony":.66,"sillweft-ampulla":.25,idrostato:.2,tideglass:.19,"slate-valves":.16},voltaic:{"loom-colony":.2,"sillweft-ampulla":.58,"relay-loop":.38,"archive-spindle":.34,"enamel-legate":.24}};function gt(e,t,a=4294967295){if(t==="vapour"&&(t="spice"),t==="air")return"air";let o=(a>>>0)/4294967296;for(const r of Object.keys(Je)){const i=Je[r][e]??0;if(t===r)return i>0?r:"air";if(!t&&o<i)return r;o-=i}return"air"}const vt=`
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
`;function pa(e){const a=new Ue(256,256,{wrapS:Fe,wrapT:Fe,minFilter:lt,magFilter:de,generateMipmaps:!0,depthBuffer:!1}),o=new Oe;o.background=new ke(0);const r=new jt,i=new Ee(1,1,112,112),n=new Z({uniforms:{habitatTime:e},depthWrite:!1,depthTest:!1,transparent:!0,blending:_t,side:Nt,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
      }`}),s=new Yt(i,n,3);return s.frustumCulled=!1,o.add(s),{texture:a.texture,render(l){const c=l.getRenderTarget();l.setRenderTarget(a),l.render(o,r),l.setRenderTarget(c)},dispose(){a.dispose(),i.dispose(),s.dispose(),n.dispose()}}}const yt=`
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
`,fa=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,ga=`
  ${fa}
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
`,wt=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,Ne=`
  ${wt}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,bt=`
  ${wt}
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

`,Qe=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function va(e,t){return Qe[E(e+"|atmosphere colour|"+t)%Qe.length]}function ya(){const t=new Float32Array(262144),a=oe(19481);for(const[r,i]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const n=Float32Array.from({length:r**3},a),s=64/r,l=r-1,c=(p,m,d)=>n[((d&l)*r+(m&l))*r+(p&l)],u=Array.from({length:s},(p,m)=>{const d=m/s;return d*d*(3-2*d)});let f=0;for(let p=0;p<64;p++){const m=Math.floor(p/s),d=u[p%s];for(let g=0;g<64;g++){const v=Math.floor(g/s),b=u[g%s];for(let y=0;y<r;y++){const M=F.lerp(F.lerp(c(y,v,m),c(y,v+1,m),b),F.lerp(c(y,v,m+1),c(y,v+1,m+1),b),d),k=F.lerp(F.lerp(c(y+1,v,m),c(y+1,v+1,m),b),F.lerp(c(y+1,v,m+1),c(y+1,v+1,m+1),b),d);for(const h of u)t[f++]+=i*F.lerp(M,k,h)}}}}const o=new Kt(Uint8Array.from(t,r=>Math.round(r*255)),64,64,64);return o.format=Ht,o.wrapS=o.wrapT=o.wrapR=Fe,o.minFilter=o.magFilter=de,o.needsUpdate=!0,o}const xt=`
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
`;function wa(e){const t=new Z({uniforms:e,side:it,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${Ne}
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
      ${bt}
      ${kt}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),a=new K(new $t,t);a.renderOrder=-2,a.frustumCulled=!1;const o=new te().add(a);return o.visible=!1,o}const Tt=`
  uniform float immersed, habitatTime;
  ${vt}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function ba(e){const t=new Te;return t.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("path",new ct(new Float32Array(e.flat()),4)),t.instanceCount=e.length,t}function xa(e){const t=oe(e?7229:3943),a=e?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],o=[];for(const[r,i]of a){const n=t()*6.28,s=12+Math.floor(t()*6);for(let l=0;l<s;l++){const c=l===0,u=c?.0082+t()*.0016:.0027+.0048*t()**1.25,f=(t()+t()-1)*.077,p=c?0:.1+t()*.68;o.push([r+f,i+p,u*(e?1:.82),n])}}return o}function ka(e){const t=new Oe,a=new te;a.matrixAutoUpdate=!1,t.add(a);for(const n of[!1,!0]){const s=ba(xa(n)),l=new Z({uniforms:{...e,nearBubble:{value:Number(n)}},transparent:!0,depthWrite:!1,depthTest:!n,toneMapped:!1,vertexShader:`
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
        }`}),c=new K(s,l);c.renderOrder=n?2:-2,c.frustumCulled=!1,a.add(c)}const o=new Ue(2,1,{depthBuffer:!1,minFilter:de,magFilter:de}),r=new J,i=new ke;return{texture:o.texture,render(n,s,l){n.getDrawingBufferSize(r);const c=Math.min(1,n.capabilities.maxTextureSize/(2*r.x));o.setSize(2*Math.max(1,Math.round(r.x*c)),Math.max(1,Math.round(r.y*c))),l.updateWorldMatrix(!0,!1),a.matrix.copy(l.matrixWorld),a.matrixWorldNeedsUpdate=!0;const u=n.getRenderTarget(),f=n.getClearAlpha();n.getClearColor(i),n.setRenderTarget(o),n.setClearColor(0,0),n.render(t,s),n.setRenderTarget(u),n.setClearColor(i,f)},dispose(){St(a),o.dispose()}}}function St(e){for(const t of e.children)t.geometry.dispose(),t.material.dispose()}const Ta=""+new URL("rime-DvrTksXT.webp",import.meta.url).href;function Sa(e,t,a,o){const r=new qe().load(Ta,o),i=new Ee(1,1),n=new Z({uniforms:{sheet:e,surface:t,habitatTime:a,ice:{value:r}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      varying vec2 pane,tissue;
      void main() {
        pane=uv;
        vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
        vec4 front=centre;
        front.z+=.24*sheet.y;
        front.xy=(centre.xy+position.xy*sheet*1.12)*(front.z/centre.z);
        gl_Position=projectionMatrix*front;
        // Intersect this sightline with the rigid portrait plane. That soft
        // footprint follows the turning body; the foreground ice stays still.
        mat3 toLocal=transpose(mat3(modelViewMatrix));
        vec3 eye=toLocal*(-centre.xyz);
        vec3 ray=toLocal*front.xyz;
        tissue=.5+(eye.xy-ray.xy*eye.z/ray.z)/sheet;
      }`,fragmentShader:`
      uniform sampler2D ice,surface;
      uniform float habitatTime;
      varying vec2 pane,tissue;
      void main() {
        float margin=min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y));
        vec2 uv=clamp(tissue,0.,1.);
        float lod=log2(max(4.,float(textureSize(surface,0).y)*.055));
        float nearby=textureLod(surface,uv,lod).g
          *(1.-smoothstep(0.,.065,length(tissue-uv)));
        float footprint=smoothstep(.075,.73,nearby)*smoothstep(0.,.09,margin);
        if(footprint<.004) discard;
        vec3 frost=texture2D(ice,pane).rgb;
        float density=max(0.,frost.b-.022);
        float highlight=frost.r*(.81+.19*sin(9.*pane.x+5.*pane.y+.43*habitatTime));
        float alpha=footprint*min(.94,1.52*density);
        if(alpha<.005) discard;
        gl_FragColor=vec4(mix(vec3(.48,.65,.77),vec3(.94,.98,1.),min(1.,highlight*1.6)),alpha);
      }`}),s=new K(i,n);return s.frustumCulled=!1,s.renderOrder=3,{mesh:s,dispose(){r.dispose(),i.dispose(),n.dispose()}}}const Ma=`

  uniform float coldBath;
  uniform vec4 tissuePulse;

  vec2 paneUV() {
    vec3 ray=worldPoint-cameraPosition;
    float t=(.23*sheet.y-cameraPosition.z)/ray.z;
    return .5+(cameraPosition.xy+t*ray.xy-anchor)/sheet;
  }
  vec2 coldCurrent(vec2 p) {
    // Broad bands of changing density settle through the coolant.
    float band=6.*p.x+8.*p.y+.30*habitatTime+1.9*sin(p.x*7.-habitatTime*.17);
    return vec2(sin(band),.65*cos(band*.92))*.0045;
  }
  float iceGrains(vec2 uv) {
    vec2 grid=uv*vec2(13.,12.);
    vec2 id=floor(grid);
    float h=fract(sin(dot(id,vec2(37.1,81.7)))*16542.6);
    vec2 offset=vec2(.2+.58*h,.23+.5*fract(h*37.));
    vec2 d=fract(grid)-offset;
    float angle=h*6.28+.18*habitatTime;
    d=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*d;
    float crystal=abs(d.x)*1.8+abs(d.y)*.65;
    float facet=mix(.40,1.,smoothstep(-.012,.012,d.x));
    return step(.59,h)*facet*(1.-smoothstep(.049,.103,crystal));
  }
  vec3 throughCoolant(vec3 light) {
    vec2 uv=paneUV(), current=coldCurrent(uv);

    float depth=clamp(.65-mediumPoint.z,0.,1.);
    float grains=iceGrains(uv+current+vec2(-.009,.030)*habitatTime);

    vec3 fluid=light*mix(vec3(1.),vec3(.78,.89,.98),depth)
      +depth*(.024+3.*abs(current.y))*vec3(.37,.65,.92);
    return mix(fluid,vec3(.64,.83,1.),.61*grains);
  }
`;function Aa(e,t){const a=oe(12809),o=[[.24,.71],[.74,.64],[.43,.89],[.82,.38],[.2,.4],[.62,.24],[.48,.63]],r=[];for(const[l,c]of o)r.push(l-.5,c-.5,1,a());for(let l=0;l<56;l++){const c=2*Math.PI*a(),u=Math.sqrt(a());r.push(.49*u*Math.cos(c),.47*u*Math.sin(c),0,a())}const i=new Te;i.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("cluster",new ct(new Float32Array(r),4)),i.instanceCount=r.length/4;const n=new Z({uniforms:{sheet:e,habitatTime:t},transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec4 cluster;
      uniform vec2 sheet;
      uniform float habitatTime;
      varying vec2 p;
      varying float linked,seed;
      void main() {
        linked=cluster.z; seed=cluster.w;
        float t=habitatTime*(.14+.09*seed), a=seed*43.;
        vec2 drift=.032*vec2(sin(t+a)+.5*sin(t*.71-a),cos(t*.83-a));
        p=position.xy*mix(.019,.151,linked);
        // Keep the entire cloud behind the contact even when the player turns it.
        vec4 centre=modelViewMatrix*vec4((cluster.xy+drift)*sheet,0.,1.);
        float z=centre.z-(.83+.24*seed)*sheet.y;
        centre.xy=(centre.xy+p*sheet.y)*(z/centre.z); centre.z=z;
        gl_Position=projectionMatrix*centre;
      }`,fragmentShader:`
      uniform float habitatTime;
      varying vec2 p;
      varying float linked,seed;
      float hash(float n){return fract(sin(n*43.91+19.81)*1725.42);}
      float jitter(float n,float key) {
        float i=floor(n);
        return mix(hash(i+key),hash(i+1.+key),fract(n))*2.-1.;
      }
      vec4 grain(vec2 d,float r,float a) {
        d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;
        float edge=(1.15*abs(d.x)+abs(d.y)*.86)/r;
        float facet=step(.16*r,d.y+.32*d.x);
        float coverage=1.-smoothstep(.72,1.26+min(.9,fwidth(edge)),edge);
        vec3 mineral=mix(vec3(.29,.34,.45),vec3(.76,.88,1.),facet);
        return vec4(mineral*coverage,coverage);
      }
      void main() {
        float t=habitatTime, a=seed*38.+t*(.13+.14*seed);
        vec4 dust;
        vec3 spark=vec3(0.);
        if(linked>.5) {
          vec2 axis=vec2(cos(a),sin(a)), n=vec2(-axis.y,axis.x);
          float gap=.064+.020*sin(t*.73+seed*22.);
          vec2 v=vec2(dot(p,axis),dot(p,n));
          vec2 left=vec2(-gap,.009*sin(t*.64+a)),right=vec2(gap,.008*cos(a+t*.87));
          dust=max(grain(v-left,.0082,a),grain(v-right,.0066,-a));
          float u=clamp((v.x+gap)/(2.*gap),0.,1.), ends=4.*u*(1.-u);
          float clock=t*(.44+seed*.12)+seed*14., key=floor(clock)*31.+seed*251.;
          float pulse=smoothstep(.03,.13,fract(clock))*(1.-smoothstep(.35,.52,fract(clock)));
          float bend=jitter(u*7.,key)*.012+jitter(u*19.,key)*.006+jitter(u*42.,key)*.0025;
          vec2 spine=mix(left,right,u)+vec2(0.,ends*(.01+bend));
          float d=distance(v,spine);
          float fork=distance(v,spine+vec2(0.,.012*sin(clamp((u-.24)/.45,0.,1.)*3.14159)));
          float core=max(exp(-d/.0016),.42*exp(-fork/.0012));
          float corona=exp(-d/.008);
          vec3 strike=core*vec3(.92,.9,1.)+corona*vec3(.28,.17,.89);
          spark=pulse*strike;
        } else {
          dust=grain(p,.0023+.0038*seed,a);
        }
        vec3 premul=dust.rgb+spark;
        float alpha=clamp(dust.a+max(max(spark.r,spark.g),spark.b),0.,1.);
        if(alpha<.006) discard;
        gl_FragColor=vec4(clamp(premul/alpha,0.,1.),alpha);
      }`}),s=new K(i,n);return s.frustumCulled=!1,s.renderOrder=2,{mesh:s,dispose(){i.dispose(),n.dispose()}}}const Ce=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function So(e,t){const a=oe(E(e)),o=(I,q)=>I+(q-I)*a(),r=new ht,i=new W,n=new W,s=new J,l=t.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[t.flight]:0,c=t.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[t.tissue]:0,u=new ee(c,0,0,0),f=new W(...t.hinge??[0,0,0]);let p=0,m=o(2,4.2);const d=new nt(0,0,0,"YXZ"),g=new ge,v=o(4.5,5.6)*t.pace;let b=0,y=t.firstGesture,M=.85*t.pace,k=0,h=0,x=0,T=1,C=0,A=0,D=0,R=-4,H=0;function Q(){k=o(.66,1.04)*t.pace,h=o(.48,1.12)*t.pace,x=o(1.02,1.47)*t.pace,T=o(.87,1.12)}Q();function V(I){return I<0?0:I<k?F.smootherstep(I,0,k):1-F.smootherstep(I-k-h,0,x)}function L(I){if(b+=I,t.tissue==="tendril"){u.y=b/t.pace;return}b>M+k+h+x+.22&&(M=b+o(2.4,4.7)*t.pace,++H%2===0&&(A=C,D=D>0?-.016:.016,R=b+.55),y=(y+1+Math.floor(a()*(Ce.length-1)))%Ce.length,Q());const q=b-M,Y=Ce[y];C=F.lerp(A,D,F.smootherstep(b-R,0,1.85*t.pace));const $=V(q)*T,re=V(q+.18)*T;s.set(Y.yaw/10*re,-Y.pitch/7*re);const ue=V(q-.18)*T,se=.5-.5*Math.cos(b*Math.PI*2/v),B=b*2*Math.PI/v;u.y=B,u.z=se,u.w=$;const j=b-m;if(p=j<0?0:j<.12?F.smootherstep(j,0,.12):1-F.smootherstep(j,.15,.34),j>=.34&&(m=b+o(3.8,8.3)*t.pace),l){const me=l===2?.018:.019;n.set(Math.sin(B*.58)*me*.55,Math.sin(B)*me,Math.sin(B*.78))}const ie=l===4?4.2*Math.sin(B*.71):0,ne=l===5?7.5*Math.sin(B*.56):0,Me=l===3?3.8*Math.sin(B*.64):0;d.set(F.degToRad(Y.pitch*$+Me),F.degToRad(Y.yaw*$+C*130+ne),F.degToRad(Y.roll*$+ie)),r.setFromMatrix4(g.makeRotationFromEuler(d)),i.set(Y.travel*ue+C,t.servo?0:.0029*se,(t.servo?0:.007*se)+.008*ue)}return{head:r,chest:i,gaze:s,drift:n,flight:l,pulse:u,hinge:f,get blink(){return t.servo||l>=3?0:p},advance:L}}const Mt=`
  uniform vec2 neckUV;
  uniform mat3 headTurn;
  uniform vec3 chestShift,airDrift,hinge;
  uniform vec4 tissuePulse;
  uniform float flightMode;
  void poseSitter(inout vec3 p, vec2 uv, out mat3 axes) {
    if(tissuePulse.x==6.) {
      // The free strand rises above the right shoulder and curls to the right.
      // Keep the entire root and every fibre below the shoulder rigid.
      vec2 reachUV=uv-neckUV;
      float bend=smoothstep(0.,.33,reachUV.x)*smoothstep(-.018,.12,reachUV.y);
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
  }`;async function Mo(e,t){const a=await createImageBitmap(e.surface.image),o=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const r=await new Promise((s,l)=>{o.onmessage=({data:c})=>c.error?l(new Error(c.error)):s(c),o.onerror=c=>l(new Error(c.message)),o.postMessage({bitmap:a,cell:t,depthPixels:e.depthPixels},[a])}),i=new Te;i.setAttribute("position",new Ge([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setIndex([0,1,2,0,2,3]);const n=new Xt(new Uint16Array(r.faces,0,r.count*6),6);return i.setAttribute("cornerA",new Ke(n,3,0,!1)),i.setAttribute("cornerB",new Ke(n,3,3,!1)),i.instanceCount=r.count,{geometry:i,midpoint:r.midpoint}}finally{o.terminate()}}const Ca=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${Mt}
  ${Tt}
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
  }`,At=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft mantle",role:"Sounding Witness",form:"Sessile mantle · Sensory paddle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.63,.49],eyes:[]},{id:"sillweft-ampulla",label:"Sillweft ampulla",role:"Relay Listener",form:"Sessile hydrostat · Vascular reservoir",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:0,pace:1.24,tissue:"tendril"},neck:[.53,.58],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Pa={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},za={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},Ct=e=>za[e]??"skin",Pe=[[.44,.95],[.94,.39],[.8,.76]];function Fa(e,t){const a=Pe[(e>>>0)%Pe.length];return t==="gasCell"?[.86+.14*a[0],0]:t==="visor"?Pe[0]:a}const Ia=`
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
`,Da={label:"Ciliated bell",rect:[0,0,1,1]},Wa={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Va={label:"Hinged visor",rect:[.08,.53,.635,.136]},Ra={label:"Ciliated sensory rim",rect:[0,0,1,1]},La={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},Ba={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},Oa={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Sensory mantle",rect:[0,0,1,1]},"sillweft-ampulla":{label:"Vascular membrane",rect:[0,0,1,1]},tideglass:Da,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:Wa,carapace:Va,aerostato:Ra,idrostato:La,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Ba,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},Ua="./assets/contact-relief/apertures/";async function Ea(e){const t=Oa[e];if(!t)throw new Error("Missing portrait aperture: "+e);const o=await new qe().loadAsync(Ua+e+".png");await o.image.decode();const r=t.rect[2]===1?0:["carapace","slate-valves"].includes(e)?.19:["valved-ivory","segmented-copper","fibroso"].includes(e)?.13:.078;return{map:o,setback:r,...t}}function Ga(e,t){if(!t.setback)return;const{width:a,height:o}=e.canvas,[r,i,n,s]=t.rect,l=Math.round(r*a),c=Math.round((1-i-s)*o),u=Math.round(n*a),f=Math.round(s*o),p=document.createElement("canvas");p.width=u,p.height=f;const m=p.getContext("2d");m.drawImage(t.map.image,0,0,u,f);const d=m.getImageData(0,0,u,f).data,g=e.getImageData(l,c,u,f),v=u+1,b=new Uint32Array(v*(f+1));for(let h=0;h<f;h++){let x=0;for(let T=0;T<u;T++)x+=d[4*(h*u+T)+2],b[(h+1)*v+T+1]=b[h*v+T+1]+x}function y(h,x,T){const C=Math.max(0,h-T),A=Math.max(0,x-T),D=Math.min(f,x+T+1),R=Math.min(u,h+T+1);return(b[D*v+R]-b[A*v+R]-b[D*v+C]+b[A*v+C])/(255*(2*T+1)**2)}const M=Math.max(1,Math.round(o*.002)),k=Math.max(2,Math.round(o*.008));for(let h=0;h<f;h++)for(let x=0;x<u;x++){const T=4*(h*u+x),C=.55*d[T+2]/255+.45*y(x,h,M),A=y(x,h,k),D=.52*(1-C)*A-C*(.39+.61*A);g.data[T]+=255*t.setback*D}e.putImageData(g,l,c)}const Ze=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,Pt=[{id:"reedbearers",name:"Reedbearers",nature:"organic",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"sillweft",name:"Sillweft",nature:"organic",contactForms:["loom-colony","sillweft-ampulla"],alt:"A broad foot anchors the soft body. Amber fibres and fine vessels show through its membrane. One raised feeler ends in a sensitive paddle.",glimpse:"The station changed its door chime. A week later the sill answered in the old key.",observation:"A Sillweft grows into the threshold of its berth. One free strand rests against the hull. The interpreter transmits by tapping the other side of the plate.",log:{source:"Dock carpenter’s notebook",text:"I moved the bell to the new door. The strand kept tapping the old sill until I brought that piece of metal over too."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],We={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],"Sessile colonies":["loom-colony","sillweft-ampulla"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},qa=new Map(Object.entries(We).flatMap(([e,t])=>t.map(a=>[a,e]))),ja=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],Na=new Map(ja.flatMap(e=>e.map(t=>[t,e[0]]))),et=new Set([...We.Aerostats,...We.Medusae]),_a=Object.keys(ma),Ya=Pt.flatMap(e=>e.contactForms.map(t=>({id:t,people:e,family:qa.get(t),material:Ct(t),head:"head/"+(Na.get(t)??t),media:_a.filter(a=>gt(t,a)===a)})));function $a(e,t,a){const o=new Map,r=new Map,i=n=>r.get(n)??0;for(const n of t){const s=a.get(n),l=s?.nature??dt(e,je(n)),c=s?.contactForms[E(e+"|species|"+s.id)%s.contactForms.length],u=E(e+"|habitat|"+n),f=Ya.filter(d=>d.people.nature===l).flatMap(d=>{const g=gt(d.id,null,u);return d.media.map(v=>({form:d,habitat:v,pair:i(d.id+"/"+v),body:i(d.id),family:i(d.family),head:i(d.head),bells:et.has(d.id)?i("floating bells"):0,material:i(d.material),people:i(d.people.id),affinity:d.id===c?0:d.people===s?1:2,nativeMedium:+(v!==g),tie:E(JSON.stringify([e,n,d.id,v]))}))});f.sort((d,g)=>d.pair-g.pair||d.body-g.body||d.head-g.head||d.family-g.family||d.bells-g.bells||d.people-g.people||d.affinity-g.affinity||d.material-g.material||d.nativeMedium-g.nativeMedium||d.tie-g.tie);const{form:p,habitat:m}=f[0];for(const d of[p.id+"/"+m,p.id,p.head,p.family,p.people.id,p.material])r.set(d,i(d)+1);et.has(p.id)&&r.set("floating bells",i("floating bells")+1),o.set(n,{id:p.id,people:p.people,habitat:m})}return o}const Ka=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],Ao=[...At,...Ka];function Ha(e){e.receiver?.dispose(),e.ink.dispose(),e.surface.dispose(),e.finish.dispose(),e.aperture.map.dispose()}const Xa={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function Co(e,t,a=sa){const o=new qe,r="./assets/contact-relief/quarter/"+e,[i,n,s,l]=await Promise.all([o.loadAsync(r+"-color.webp"),o.loadAsync(r+"-surface.png"),o.loadAsync(r+"-finish.webp"),Ea(e)]);await Promise.all([i,n,s].map(m=>m.image.decode()));const c=document.createElement("canvas");c.width=n.image.width,c.height=n.image.height;const u=c.getContext("2d",{willReadFrequently:!0});u.drawImage(n.image,0,0),n.dispose(),Ga(u,l);const f=new rt(c);i.colorSpace=st;for(const m of[i,f])m.anisotropy=t,m.magFilter=de,m.minFilter=lt;const p={pigment:Ct(e),ink:i,surface:f,finish:s,aperture:l,eyes:Xa[e]??At.find(m=>m.id===e)?.eyes??[],width:i.image.width,height:i.image.height,depthPixels:Math.round(i.image.height*.24/24)*24};try{return await la(p,e,a)}catch(m){throw Ha(p),m}}function Po(e,t=!1){const a={tissuePulse:{value:new ee},hinge:{value:new W},eyelid:{value:0},gaze:{value:new J},eyeSlots:{value:[new ee,new ee,new ee]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new ee(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new ke},dyeStrength:{value:new J},pigmentSurface:{value:0},contextSource:{value:new W},contextColor:{value:new W},contextBand:{value:new W},sheet:{value:new J},anchor:{value:new J},neckUV:{value:new J},headTurn:{value:new ht},chestShift:{value:new W},airDrift:{value:new W},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new ge},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new W(.076,.02,.008)},vapourLight:{value:new W(1.14,.52,.163)},spiceFrameFade:{value:Number(t)},inVapour:{value:0},coldBath:{value:0},habitatTime:{value:0},texel:{value:new J},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new W},practicalPosition:{value:new W}},o=new Z({uniforms:a,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Ze}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${Mt}
    ${Tt}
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
    ${Ia}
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
    ${bt}
    ${kt}
    ${ga}
    ${Ma}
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
      if(coldBath>.5) {
        vec2 shift=coldCurrent(paneUV());
        lookUV+=shift*smoothstep(.35,.91,texture2D(surface,lookUV+shift).g);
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
      // A slow flush travels under the membrane while the foot stays fixed.
      if(tissuePulse.x==6.) {
        float warmth=smoothstep(.015,.16,pigment.r-pigment.b);
        float phase=fract(.17*tissuePulse.y-.66*q.x-.46*q.y);
        float wave=smoothstep(.05,.20,phase)*(1.-smoothstep(.20,.43,phase));
        light+=pigment*vec3(.20,.10,.045)*warmth*wave;
      }
      if(coldBath>.5) light=throughCoolant(light);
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
    }`}),r=new K(new Ee(1,1,160,216),o),i=new Z({uniforms:a,transparent:!0,vertexShader:Ca,fragmentShader:o.fragmentShader,toneMapped:!1}),n=new Te,s=new K(n,i);r.frustumCulled=s.frustumCulled=!1,s.visible=!1;let l,c;const u=wa(a),f=new te().add(r,s,u);let p,m,d=0,g=!1,v=!1,b,y,M;function k(){return b??=ua().then(h=>{if(v){De(h);return}y=h,g&&e()}).catch(h=>{b=void 0,console.error("Could not load zero-g hardware",h)})}return{mesh:f,uniforms:a,loadTools:k,prepareMedium(h,x){g&&(y&&(M=da(y,h,t),y=void 0,f.add(M.group),a.toolShadow.value=M.texture,a.toolShadowMatrix.value=M.shadowMatrix),M&&(a.toolInFront.value=Number(M.draw(a.habitatTime.value,d,a.sheet.value.y,f.quaternion,a.contextBand.value,a.contextColor.value)))),a.immersed.value&&(l??=pa(a.habitatTime),a.waterFocus.value=l.texture,l.render(h),c??=ka(a),a.bubbleLayers.value=c.texture,c.render(h,x,f))},setVapour(h,x){const[T,C]=va(h,x);a.vapourShadow.value.fromArray(T),a.vapourLight.value.fromArray(C)},setHabitat(h,x){u.visible=h==="spice",a.coldBath.value=+(h==="cryo"),h==="voltaic"&&!p&&(p=Aa(a.sheet,a.habitatTime),f.add(p.mesh)),p&&(p.mesh.visible=h==="voltaic"),h==="cryo"&&!m&&(m=Sa(a.sheet,a.surface,a.habitatTime,e),f.add(m.mesh)),m&&(m.mesh.visible=h==="cryo"),d=x,M?.restart(),g=h==="microgravity",a.toolInFront.value=0,M&&(M.group.visible=!1),g&&!M&&!y&&k(),h==="spice"&&(a.spiceField.value??=ya()),a.immersed.value=+(h==="water"),a.inVapour.value=+(h==="spice")},setFactionColor(h,x,T){if(!h){a.dyeStrength.value.set(0,0);return}a.dyeColor.value.set(h),a.pigmentSurface.value=Pa[T],a.dyeStrength.value.fromArray(Fa(x,T))},smooth(){r.visible=!0,s.visible=!1,a.cellPixels.value=0,s.geometry=n},voxel(h,x,T){a.cellPixels.value=h,a.voxelMidpoint.value=T,s.geometry=x,r.visible=!1,s.visible=!0},dispose(){v=!0,M?.dispose(),y&&De(y),St(u),m?.dispose(),p?.dispose(),l?.dispose(),c?.dispose(),a.spiceField.value?.dispose(),r.geometry.dispose(),o.dispose(),i.dispose(),n.dispose()},set(h,x){const T=h.bodyRect??[0,0,1,1];a.neckUV.value.set(T[0]+x[0]*T[2],T[1]+x[1]*T[3]);for(const[C,A]of a.eyeSlots.value.entries())A.fromArray(h.eyes[C]??[-2,-2,.001,.001]);a.ink.value=h.ink,a.surface.value=h.surface,a.finish.value=h.finish,a.apertureMap.value=h.aperture.map,a.apertureRect.value.fromArray(h.aperture.rect),a.apertureSetback.value=h.aperture.setback,a.texel.value.set(1/h.width,1/h.height)}}}const Ja={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function zo(e){return e&&Object.hasOwn(Ja,e)?e:void 0}function Fo(){const e=new W,t=new W,a=new W,o=i=>{const n=Math.max(0,Math.min(1,i));return n*n*(3-2*n)};function r(i,n){if(i==="berth"){const s=(n+.95)%6.8,l=o(s/.85)*(1-o((s-1.42)/1.35)),c=1-.28*Math.exp(-((s-1.15)**2)/.025);e.set(-.56,.38,.53),t.set(1,.49,.19),a.set(-.12,.51,(.07+1.18*l)*c)}else if(i==="sweep"){const s=Math.sin(n*.91-.8);e.set(s*.85,.35,.47),t.set(.4,.81,1),a.set(s*.53,.28,1.18)}else if(i==="traffic"){const s=(n+7.05)%8.7/.74,l=o(s/.32)*(1-o((s-.58)/.42));e.set(-1.07+Math.min(s,1)*2.22,.53,.49),t.set(.87+.13*Math.min(s,1),.87-.23*Math.min(s,1),1-.57*Math.min(s,1)),a.set(-.69+Math.min(s,1)*1.46,.27,l*1.5)}else a.z=0}return{source:e,color:t,band:a,sample:r}}const _e={"Personal dictatorship":{names:["The Imperium","The Directorate"],visitor:"Who holds the launch keys on your ships?",custom:["Even rescue boats need the Director’s seal.","Our director keeps the launch keys for life."],attack:"Your attack is on record. Only the Director can order us out.",withdraw:"You called them back. I can put the rescue boats away."},"AI hive mind":{names:["The Collective","The Common Mind"],visitor:"Which of your ships remembers me?",custom:["Every ship shares my memory.","I remember our first meeting on every ship."],attack:"I heard your attack order on every hull at once.",withdraw:"I heard the recall. One reply speaks for all my ships."},"Free-port confederation":{names:["The Free Ports","The Harbour League"],visitor:"Can your captain sign for a whole port?",custom:["Each port here makes its own laws.","Two ports on a treaty need two signatures."],attack:"I can close my port to your fleet. The next port decides for itself.",withdraw:"You called off the attack. My harbour can open again."},"Shift syndicate":{names:["The Shift Union","The Dockworkers’ Union"],visitor:"Do your night crews get a vote?",custom:["The crew on watch makes the law.","Yesterday I loaded ships. Today I speak for the dock."],attack:"Your attack came on my watch. I have to wake the next crew.",withdraw:"You called it off. I can send the night crew home."},"Government by lottery":{names:["The Berth Assembly","The Republic of Lots"],visitor:"How do you choose who gets the launch keys?",custom:["They drew my bunk. Today I govern.","Tomorrow someone else gets the keys and I go back to repairs."],attack:"Of all the days to draw my bunk, you attack today.",withdraw:"You called them back. My first watch may be a quiet one."},"Concession board":{names:["The Leaseholders","The Life Support Company"],visitor:"Do your crews still pay rent under siege?",custom:["We rent our air by the hour.","The three largest shareholders can close our port."],attack:"Your attack order just raised the price of shelter air.",withdraw:"You called them back. We still owe for the shelter air."},"Emergency command":{names:["The Rescue Watch","The Last Watch"],visitor:"Who answers your crews when they call for help?",custom:["An open rescue keeps me in command.","Our last captain served six years on one open call."],attack:"I have your attack order. Keep the rescue channel clear.",withdraw:"We heard your recall. Rescue crews, report in."},"Memory trusteeship":{names:["The Three Witnesses","The Witness Trust"],visitor:"Can you spare a witness for this call?",custom:["A treaty takes three living witnesses.","I took my mother’s seat. I remember what she promised."],attack:"Three of us heard your attack order. It goes in the record.",withdraw:"Say the recall again, please. Our third witness is here."},"Federation of forks":{names:["The Assembly of Copies","The Divergent Assembly"],visitor:"Would you count my copy as another passenger?",custom:["My copy and I once shared a vote.","My copy stayed home. We vote separately now."],attack:"My copy heard your order too. She has the shelter keys.",withdraw:"I heard your recall. I’ll tell the copy still on watch."},"Rotating captaincy":{names:["The Convoy","The Last Ship Council"],visitor:"Do your fast ships wait for the slow ones?",custom:["Our slowest ship names the captain.","We set our speed by the last ship carrying people."],attack:"Tell your fleet the last ship in our line carries families.",withdraw:"We heard the recall. The slow ships can keep their course."},"College of corrections":{names:["The College of Measures","The College of Proof"],visitor:"Who checks the work of your rulers?",custom:["Prove me wrong twice and my seat is yours.","Our chief engineer won her seat by testing a faulty seal."],attack:"Your fleet has given our shelter design its first real test.",withdraw:"You called it off. We have time to test the seals."},"Proxy for the unborn":{names:["The Nursery Council","The Council of Heirs"],visitor:"Who speaks for the young aboard your ships?",custom:["Our young have a vote before they hatch.","A colony needs space for a nursery before we claim it."],attack:"Tell your fleet there are hatchlings on this dock.",withdraw:"You called them back. I’ll tell the nursery first."},"Distributed consciousness":{names:["The Many Shores","The Undivided"],visitor:"How do you speak to a body that sleeps?",custom:["I live on every station you see here.","When one body sleeps, another keeps talking to you."],attack:"The station you are targeting is one of my bodies.",withdraw:"I heard your recall here. My farthest body will hear it last."}},be={names:["The Station Relay"],visitor:"State your port of origin.",custom:["This station records every ship that calls.","Last service visit logged before the war."],attack:"Attack order received. Distress beacon active.",withdraw:"Recall received. Ending the distress signal."},Qa={water:["We pump seawater into every lifeboat.","You knock on a door. We tap the water pipe."],spice:["We seal a jar of home air for every voyage.","We keep the hatch shut until the haze fills both rooms."],air:["I knew our port by the smell of hot metal.","We still pipe fresh air to the oldest dock."],cryo:["We chill the lifeboats before anyone boards.","Your cabin would be too warm for us to sleep."],voltaic:["The dust in our cabin moves when you transmit.","Our shelters need current even with the lights off."],microgravity:["We tie our young to us until they learn to steer.","Every bunk has a handhold within reach."]};function Za(e,t,a,o){if(a==="Personal dictatorship"&&o==="water")return"The Imperium of Water";const r=(_e[a??""]??be).names;return r[E(e+"|contact name|"+t)%r.length]}function eo(e,t){return(_e[e??""]??be)[t]}function to(e,t,a,o,r){const i=_e[a??""]??be,n=oe(E(JSON.stringify([e,t,o]))),s=n()<.5?0:1;if(i===be)return[i.custom[s],i.custom[1-s]];const l=Qa[o],c=n()<.5?0:1;return[i.custom[s],l[c],...r?[]:[i.visitor],i.custom[1-s],l[1-c]]}const Io={rocky:{label:"Cratered rocky planet",description:"Ancient basins and overlapping craters break up the regolith. The planet has no atmosphere."},desert:{label:"Iron-rich desert",description:"Copper dunes and deep canyons cross the dry plains. A thin haze softens the horizon."},volcanic:{label:"Volcanic",description:"Glowing fissures cut through dark basalt. Lava flows slowly reshape the surface."},ice:{label:"Ice world",description:"Sunlight glints off ice sheets between dark fractures and patches of frost."},ocean:{label:"Ocean world",description:"Deep oceans surround islands and continents. Clouds and polar caps stand out beneath a thin blue atmosphere."},gas:{label:"Gas giant",description:"Bands of gas, jet streams and vast storms wrap around this giant. It has no accessible solid surface."},metallic:{label:"Metal-rich world",description:"Exposed bands of iron and nickel cross the dark surface. Its deposits supply orbital mines."},crystalline:{label:"Crystalline world",description:"Bright mineral facets cover the crust. Crystal seams feed harvesters and orbital foundries."}},Ve=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),tt=new Map;function Do(e,t=1){let a=tt.get(t);return a||(a=new Intl.NumberFormat("en-US",{maximumFractionDigits:t}),tt.set(t,a)),a.format(e)}const ao=[{name:"Personal dictatorship",office:"Directorate",authority:"One director holds the yard keys for life. Even a rescue launch needs the director’s seal.",stance:"order"},{name:"AI hive mind",office:"Continuum",authority:"Every linked node shares one working memory. An undertaking made by this terminal binds the entire network.",stance:"trust",nature:"synthetic"},{name:"Free-port confederation",office:"Free Ports",authority:"Each port can sign for itself. A promise concerning two ports needs two signatures.",stance:"terms"},{name:"Shift syndicate",office:"Shift Assembly",authority:"The crews on duty set policy. The next shift can recall their delegate before the first launch.",stance:"terms"},{name:"Government by lottery",office:"Civic Draw",authority:"A berth number is drawn each watch. Its occupant decides for the station and goes back to work the following morning.",stance:"trust"},{name:"Concession board",office:"Lease Authority",authority:"Voting rights follow the life-support leases. The three largest oxygen holders can close a port together.",stance:"terms"},{name:"Emergency command",office:"Watch Command",authority:"The officer carrying the distress receiver has final authority until the last open rescue is closed.",stance:"order"},{name:"Memory trusteeship",office:"Witness Trust",authority:"Three living witnesses must attest that a decision honours promises made to earlier generations.",stance:"trust"},{name:"Federation of forks",office:"Fork Assembly",authority:"Copies share a vote until their logs diverge. After that each can refuse an order from its original.",stance:"terms",nature:"synthetic"},{name:"Rotating captaincy",office:"Convoy",authority:"The slowest occupied vessel names the captain. The rest have to match its course or leave the convoy.",stance:"order"},{name:"College of corrections",office:"College of Measures",authority:"Anyone who disproves a ruling in two public trials takes its author's chair and keys.",stance:"terms"},{name:"Proxy for the unborn",office:"Empty Seat",authority:"One seat belongs to the next generation. Its proxy can veto a claim that leaves no room for a nursery.",stance:"trust"},{name:"Distributed consciousness",office:"Waking Shores",authority:"A single citizen inhabits the settlements. A ruling takes effect when the most distant body has felt it.",stance:"order"}];function oo(e,t){return{government:t.name,authority:t.authority,polity:e.species+" "+t.office,lifeform:e.nature==="synthetic"?"Synthetic":"Organic",origin:(e.fleetName?e.species+" · ":"")+e.root+" · “"+e.meaning+"”"}}const xe={sillweft:{subject:"body-sillweft",anatomy:"The colony anchors its load-bearing fibres to the berth. Its single free strand feels the hull vibrate and taps a reply."},reedbearers:{subject:"body-reed",anatomy:"Three bone reeds under the mantle carry speech through any hull the animal is touching."},counterweights:{subject:"body-vask",anatomy:"A Vask is one pilot in two bodies. The eyes travel outside the cabin on a living nerve trunk."},kilnskins:{subject:"body-kiln",anatomy:"A Kilnskin grows a fresh shell around discarded heat-shield tiles. A pilot can wear pieces of every ship it has flown."},"sleeve-shoals":{subject:"body-shoal",anatomy:"Hundreds of swimmers speak together by sending pressure waves down a water sleeve. Two separated halves can disagree."},hemmers:{subject:"body-serrat",anatomy:"A Serrat passes images across its flank in polarized light. A bare eye misses an entire side of the conversation."},thresholds:{subject:"body-pelag",anatomy:"Pelag breathe brine under pressure. They handle dry-side instruments with magnets through the glass."},"rail-oil":{subject:"body-oil",anatomy:"A colony of Rail Oil follows the magnetic field around a live rail. To answer a hail, it pulses the nearest relay."},"wall-eyes":{subject:"body-vey",anatomy:"Vey sign with jointed ivory blades. One carefully worded question can take several watches."},punchweavers:{subject:"envoy-punch",faces:["a","b"],frame:"bust",anatomy:"The pilot is the punched nickel strip. The body in front of you is the chassis it signed out for this shift."},"unbroken-spark":{subject:"body-quorum",frame:"orbit",anatomy:"Each radiator on a Quorum hull cools a separate mind. A single ship can send several independent replies."},tovan:{subject:"envoy-tovan",faces:["a"],frame:"bust",anatomy:"Tovan have two independently voiced throats. Either can hold a conversation while the other calls across the deck."},idren:{subject:"envoy-idren",faces:["a"],frame:"bust",anatomy:"An Idren can pass on a few seconds of sight by lending the sensory plate beside its third eye."},facsimiles:{subject:"envoy-facsimile",faces:["b"],frame:"bust",anatomy:"A ceramic Facsimile can lend its address key to another body. The calls go with it, including the private ones."}},ae=[{source:"Receiver log, third watch",glimpses:["A scrapped tug is calling in tomorrow’s watch list.","The beacon knows the relief crew before their names are drawn."],openings:["A tug scrapped six years ago is calling for rescue. It gives tomorrow’s watch list in the right order.","The distress beacon knows the names of the relief crew. The relief crew has yet to be chosen."],replies:{order:["Read me the last name. If it is mine, seal this berth.","The berth was sealed. The tug stopped calling every name except the watch officer’s."],terms:["Lend us a receiver with its clock removed. You can keep the tape.","Without a clock the receiver played an ordinary distress call. The date was encoded in the station’s reply."],trust:["Put the voice on an open channel. Someone must remember sailing with it.","An old rigger recognised the voice as her own. She asked to take tomorrow’s watch."]}},{source:"Navigation bench, overlays",glimpses:["Both moon charts work. Switching between them has cost three ships.","Two pilots swear their route ran through the middle of the moon."],openings:["Two pilots bring charts of the same moon. Following either chart is safe. Changing charts halfway has cost three ships.","A relay sells two routes under the same catalogue number. Both pilots swear they flew through the middle of the moon."],replies:{order:["Close the approach until those pilots have flown it together.","The pilots landed seven minutes apart. Both flight recorders showed the other ship alongside."],terms:["Give each pilot the other one’s map and pay them for a return trip.","Both demanded their old charts back. Each map included the owner’s engine lag in its coordinates."],trust:["Give us your oldest navigator. We need someone who flies by sight.","The navigator found a second set of landing lights on the night side. They had their own traffic control."]}},{source:"Lunar grid dispatch",glimpses:["One moon is buying eleven more minutes of eclipse from another.","The night clinic has put in a bid for eleven minutes of darkness."],openings:["The far moon wants its next eclipse extended by eleven minutes. Its sister moon owns the mirrors.","A night-side clinic is trying to buy eleven more minutes of darkness from the orbital light service."],replies:{order:["Turn the mirrors. Send the power bill to my berth.","The clinic completed its exposure. When the lamps came back, the waiting room was empty for the first time in a year."],terms:["Our docks will buy the daylight. Aim it at the thaw pipes.","At dawn the thaw pipes shed thirty tonnes of ice. The clinic sent breakfast to the mirror operators."],trust:["Let the ward speak over this channel. Leave it open on both moons.","The workers on the bright moon closed their shutters. The mirrors turned before the vote came in."]}},{source:"Chamber audio, seat twelve",glimpses:["A choir of extinct voices has paid forty years of dues. It wants a seat.","A dead language answers roll call from an empty chair."],openings:["A bank of extinct voices has paid its membership dues for forty years. Today it wants the empty seat.","During the roll call a dead language answers from a chair nobody remembers installing."],replies:{order:["Seat them. If they can be taxed, they can answer a summons.","The chair accepted the summons and requested access to its own probate hearing."],terms:["One seat for one vote. Have them pick which voice will cast it.","The recorded argument lasted nine hours. A child’s voice cast the deciding vote."],trust:["Leave the microphone on the chair. We have kept them waiting long enough.","The first speaker gave thirty-seven names. People in the public gallery stood up as each was called."]}},{source:"Towline load recorder",glimpses:["Two ships share a tow. One is paying the tug to arrive late.","Both captains claim theirs is the ship doing the rescuing."],openings:["A rescue tug has two ships on its cable. One is paying it to arrive late.","Two captains share a towline and disagree about which end is being rescued."],replies:{order:["Cut propulsion on both hulls. The tug decides where to put them.","Under tow the smaller ship began to breathe again. Its intake had been buried in the larger ship’s exhaust."],terms:["I can lend a second cable. Tell me what the delay buys.","Seven minutes allowed a child born between jurisdictions to be registered at home."],trust:["Ask the crew on the dark deck. They have never been on the radio.","The crew passed a work lamp from port to port. The tug changed course after the third flash."]}},{source:"Identity hearing, side channel",glimpses:["An engineer and her backup have taken leave for the same funeral.","Two voices answer one cabin call. Both remember being alone."],openings:["An engineer comes out of backup while the original is still at work. Both have taken the afternoon off for the same funeral.","Two people answer one cabin call. Each remembers promising to be alone at a funeral today."],replies:{order:["I can cover the watch myself. Give them both the day.","Two black armbands came back through the gate. Only one of the engineers asked to resume the old shift."],terms:["They get two seats. We get the next watch from whichever one volunteers.","Both volunteered. After four hours their accounts of the funeral had already diverged."],trust:["Ask the family how many chairs to put out.","The reply was a photograph of a table, two cups and the engineer’s favourite biscuits."]}},{source:"Passive array, maintenance channel",glimpses:["When the drives go quiet, something inside the asteroid knocks.","A piece of ballast taps back whenever a drive winds down."],openings:["The station asks every drive to go quiet for eight seconds. Something inside a sealed asteroid has learned to knock.","A rock brought in for ballast taps back when a drive winds down. The listening crew has gone without sleep."],replies:{order:["Kill the pumps as well. Record the first sound that returns.","The first sound was a hammer striking a spanner. Neither tool had been made in this system for a century."],terms:["We can buy eight seconds of silence. What did you tap the first time?","They had knocked the shift-change signal. The reply asked who was taking over."],trust:["Give it a channel. Let it choose who hears it first.","It chose the dock nursery. The teacher recognised the tapping game before the children did."]}},{source:"Range survey, boundary fixes",glimpses:["Once an orbit, a border crosses the convoy and everyone changes country.","Breakfast in the convoy mess now takes two transit permits."],openings:["The border passes through a migrant convoy once per orbit. Each crossing makes the passengers foreigners in their own cabins.","A border beacon has drifted into a convoy’s mess hall. Breakfast now requires two transit permits."],replies:{order:["Send the beacon to my office. File the office as the disputed territory.","A brass line now divides the director’s desk. The convoy finished breakfast in one jurisdiction."],terms:["Lease them the strip of space their hulls occupy. Renew it by the kilometre.","The first payment was made in unused transit stamps. The convoy took on three more families."],trust:["Let the passengers tell the beacon where home is.","The beacon acquired a second navigation fix. It travels with the last ship in the convoy."]}},{source:"Landing beacon playback",glimpses:["This planet pays its debts in nights. The envoy brought a recording.","The observatory bought every night. A town wants its sky back."],openings:["A planet with nothing to export offers its nights as payment. Its delegate has brought a recording of one.","An observatory has reserved every night over one hemisphere. Now a town is asking for its sky back."],replies:{order:["Black out this port for one night. I want to see what we are buying.","With the cranes dark, three abandoned settlements could see each other’s lights for the first time."],terms:["I will take one night. The town chooses who is allowed to look.","The town gave the night to its children. They filled the trade ledger with drawings."],trust:["Play the recording here. Turn the lights down for the last minute.","A low moving star crossed the room. The pilot quietly identified the lost survey lander."]}},{source:"Lifeboat controller audit",glimpses:["Every lifeboat on the failing hull reserves its first seat for an empty cabin.","A lifeboat keeps returning for someone missing from the headcount."],openings:["Every lifeboat gives priority to an empty cabin. The hull is coming apart and the cabin keeps winning.","A lifeboat has returned to a wreck three times for a passenger the headcount cannot find."],replies:{order:["Take the cabin off the ship in one piece.","Behind the bulkhead was the original distress operator, soldered into a rack and still answering calls."],terms:["Offer the cabin a seat on our next shift. Ask it what it weighs.","The reply gave the mass of the whole ship. The controller had learned to count the wreck as crew."],trust:["Give the lifeboat the microphone. It has been trying to tell us something.","Through the open microphone came the breathing of a stowaway sealed below the cabin floor."]}},{source:"Quarantine hydrophone",glimpses:["A sealed water shipment sings the anthem one note ahead of the band.","Three retired musicians came to hear a ballast tank finish a tune."],openings:["A sealed water shipment is singing the station’s anthem a note ahead of the band.","The ballast tanks have picked up a melody. Three retired musicians have come down to the dock to hear the ending."],replies:{order:["Stop the band in the middle of a bar. Keep the tank on the line.","The water finished the bar and waited. A musician played a new phrase and received an unfamiliar harmony."],terms:["I will take the water if its musicians can travel as passengers.","The tank answered by falling silent. It began again when the word ‘passengers’ appeared on the manifest."],trust:["Bring the musicians to the glass. Their hands will do for a conductor.","A retired drummer recognised her teacher’s tempo. She stayed for the whole unloading."]}},{source:"Foundry exposure plate",glimpses:["A cooling turbine left a picture of a sea four jumps away.","Every casting shows the same beach. In each one the tide is higher."],openings:["On the casting floor a cooling turbine has left a picture of a coastline on the inspection plate. The nearest sea is four jumps away.","The same unfamiliar beach appears on every casting made from a salvaged drive. The tide is coming in."],replies:{order:["Keep one casting hot. Mark where the water stops.","At local noon a shadow fell across the hot plate. The foundry workers traced the outline of a rescue gantry."],terms:["Give me one plate from each shift. We can measure the length of their day.","The tides ran on a nineteen-hour cycle. A survey crew matched it to a colony struck from the charts."],trust:["Put a hand against the warm metal. See if anyone puts one back.","Five prints appeared opposite the worker’s palm. The smallest left a trail on its way out of frame."]}}],zt=["order","terms","trust"];function ro(e){const t=ae[Math.floor(e/6)],[a,o]=t.replies[zt[e%3]],r=Math.floor(e/3)%2;return{glimpse:t.glimpses[r],observation:t.openings[r],reply:a,log:{source:t.source,text:o}}}function so(e){return{glimpse:e.glimpse,observation:e.observation,log:e.log}}const ce=(e,t)=>Array.from({length:t},(a,o)=>e+String(o+1).padStart(2,"0")),Re=[...ce("room-",12),...ce("nomad-room-",6),...ce("surface-room-",6)],Le=[...ce("garment-",10),...ce("nomad-garment-",6).slice(1)],Be=["sky-limb","sky-dock","sky-ice","sky-relay"],io=["above a planet’s sunlit limb","outside an orbital dry dock","near a fractured ice moon","beside a deep-space relay"];function Ft(e){const{faces:t,frame:a}=xe[e.id];return a==="orbit"?Be.length*3:Re.length*(t?Le.length*t.length:1)}function no(e,t,a){const{subject:o,faces:r,frame:i}=xe[t.id],n=Ft(t),s=E(JSON.stringify(["delegation portrait",e,t.id])),l=[157,317,563,811,877,1151,1427,2179];let c=(s%n+a*l[(s>>>12)%l.length])%n;const u=h=>{const x=c%h;return c=Math.floor(c/h),x},f=u(i==="orbit"?Be.length:Re.length),p=i==="bust"?u(Le.length):0,m=i==="bust"?Le[p]:void 0,d=r&&r[(u(r.length)+p+Math.floor(f/3))%r.length],g=i==="orbit"?u(3):0,v=(i==="orbit"?Be:Re)[f],b=d?o+"-"+d:o,y=i==="orbit"?io[f]:v.startsWith("nomad")?"inside a convoy compartment":v.startsWith("surface")?"at a surface station":"inside an industrial station",M=m?m.startsWith("nomad")?" in convoy work clothes":" in a pressure suit":"",k=t.name+M+" "+y+". "+xe[t.id].anatomy;return{background:v,body:b,garment:m,pose:g,frame:i??"body",alt:k}}function lo(e,t){function a(i,n,s=!1){const l="./assets/"+(s?"faction-portraits/":"contact-layers/")+i,c=l+(s||t==="inspection"?"":"-card")+".webp",u=!s&&t==="card"?' srcset="'+l+"-card.webp 1x, "+l+'.webp 1.7x"':"";return'<img class="delegation-'+n+'" src="'+c+'"'+u+' alt="" decoding="async" draggable="false">'}const o=e.garment?'<span class="delegation-bust">'+a(e.garment,"garment",!0)+a(e.body,"head")+a(e.garment,"collar",!0)+"</span>":a(e.body,"body"),r='role="img" aria-label="'+Ve(e.alt)+'"';return'<span class="delegation-portrait" data-frame="'+e.frame+'" data-view="'+e.pose+'" data-portrait="'+[e.background,e.body,e.garment,e.pose].join("/")+'" '+r+">"+a(e.background,"back",e.frame!=="orbit")+o+"</span>"}function at(e){const t=je(e);return e.startsWith("subftl-")?5+2*(t-5):e.startsWith("nomad-")?6+2*(t-ra):t<5?t:t*2}const co=oa.filter(e=>!ut(e)).sort((e,t)=>at(e)-at(t));function he(e,t){const a=[...e],o=oe(E(JSON.stringify(t)));for(let r=a.length-1;r>0;r--){const i=Math.floor(o()*(r+1));[a[r],a[i]]=[a[i],a[r]]}return a}function ho(e,t){const a=Pt.filter(s=>s.nature===t),o=he(a.filter(s=>s.plate),["contact-portraits-v1",e,t]),r=he(a.filter(s=>!s.plate),["visiting peoples",e,t]),i=E(JSON.stringify(["arrival order",e,t])),n=t==="organic"?[i%4,5+(i>>>8)%3]:[i%3===0?0:o.length];return r.forEach((s,l)=>{const c=n[l]??o.length;c<o.length&&o.push(o[c]),o[c]=s}),o}function uo(e){function t(u){return{people:ho(e,u),governments:he(ao.filter(f=>!f.nature||f.nature===u),["governments",e,u]),used:0}}const a={organic:t("organic"),synthetic:t("synthetic")},o=co.map(u=>{const f=je(u),p=a[dt(e,f)],m=p.used++;return{owner:u,seat:f,people:p.people[m%p.people.length],government:p.governments[m%p.governments.length]}}),r=new Map(o.map(u=>[u.owner,u.people])),i=$a(e,Ie??[],r),n=he(ae.map((u,f)=>f),["first contact",e]),s=ae.map((u,f)=>he([0,1,2,3,4,5],["testimonies",e,String(f)])),l=new Map,c=new Map(o.map(({owner:u,seat:f,people:p,government:m},d)=>{const g=i.get(u)?.people??p,v=l.get(g)??0;l.set(g,v+1);const b=zt.indexOf(m.stance);let y=n[d%n.length];for(let A=0;A<n.length;A++){const D=n[(d+A)%n.length];if(s[D].some(R=>R%3===b)){y=D;break}}s[y].length||(y=n.find(A=>s[A].length)??y);const M=s[y],k=M.findIndex(A=>A%3===b),h=M.splice(Math.max(0,k),1)[0]??b,x=y*6+h,T=v===0&&E(JSON.stringify(["first visit",e,g.id]))%5===0,C=ea(e,f);return[u,{people:g,rank:v,caseIndex:x,stance:b,archive:T,registry:oo(C,m),role:aa(f),affiliation:ta(C)}]}));return{seed:e,seats:c,counts:l,appearances:i,roster:Ie}}let fe;function Se(e){return(fe?.seed!==e||fe.roster!==Ie)&&(fe=uo(e)),fe}function Wo(e,t){return Se(e).seats.get(t)?.people}function Vo(e,t){return Se(e).seats.get(t)?.registry.government}function Ro(e,t){return Se(e).appearances.get(t)}function mo(e){const t=/^base-(\d+)$/.exec(e);return t?Number(t[1]):E(e)}function Lo(e,t,a=ut(t),o){const r=a&&Zt(e,a);if(r&&!(r.role==="garrison"&&t.startsWith("subftl-")))return{name:r.name,role:r.label,affiliation:r.provenance,observation:r.story,glimpse:r.glimpse,site:r,people:void 0};const i=Se(e),n=i.seats.get(t),{people:s,rank:l,registry:c,role:u,affiliation:f}=n,p=i.counts.get(s),m=1+Math.floor((Ft(s)-1-l)/p),d=o&&!a?mo(o):void 0,g=d!==void 0&&m>1?1+d%(m-1):0,v=no(e,s,l+p*g),b=Math.floor(n.caseIndex/6),y=d===void 0?n.caseIndex:(b+1+d%(ae.length-1))%ae.length*6+(Math.floor(d/(ae.length-1))+Math.floor(n.caseIndex/3))%2*3+n.stance,M=d===void 0&&n.archive?so(s):ro(y);return{name:s.name,people:s,role:u,affiliation:f,registry:c,anatomy:xe[s.id].anatomy,portrait:v,site:r,...M}}function Bo(e,t){return e.people?lo(e.portrait,t):'<img src="'+Ve(e.site.portrait)+'" alt="'+Ve(e.site.provenance)+'" width="384" height="384">'}const ot="ΛƎΞϟÐØƔЖҒΣŦΨИҖ",ze=38,po=220;class Oo{element=document.createElement("p");speaker=document.createElement("span");government;letters=document.createElement("span");decoding=document.createElement("span");key="";lines=[];positions=new Map;timer;nextAllowed=0;reduced=matchMedia("(prefers-reduced-motion: reduce)");constructor(){this.element.className="contact-translation",this.element.hidden=!0,this.element.lang="en",this.element.setAttribute("aria-live","off"),this.decoding.className="contact-translation-pending",this.decoding.setAttribute("aria-hidden","true"),this.speaker.className="contact-translation-speaker",this.element.append(this.speaker,this.letters,this.decoding),document.addEventListener("visibilitychange",this.resume)}listen(t,a,o,r,i,n=Za(t,a,o)){const s=JSON.stringify([t,a,o,r,i,n]);s!==this.key&&(this.clear(),this.key=s,this.government=o,this.speaker.textContent=n+" · ",this.lines=to(t,a,o,r,i),this.resume())}clear(){this.key="",this.silence()}silence(){window.clearTimeout(this.timer),this.element.hidden=!0,this.element.classList.remove("fading"),this.letters.textContent="",this.decoding.textContent=""}resume=()=>{this.silence(),this.key&&!document.hidden&&(this.timer=window.setTimeout(this.speak,Math.max(3e3,this.nextAllowed-performance.now())))};reply(t){if(!this.key||document.hidden)return;this.silence();const a=t==="attack"?"We heard your attack order.":"We heard the recall.";this.element.hidden=!1;const o=eo(this.government,t);this.play(this.fits(o)?o:a)}fits(t){return this.letters.textContent=t,this.element.clientWidth>0&&this.element.scrollWidth<=this.element.clientWidth+1}speak=()=>{const t=this.positions.get(this.key)??0;let a=t;for(this.element.hidden=!1;a<t+this.lines.length&&!this.fits(this.lines[a%this.lines.length]);)a++;if(a===t+this.lines.length){this.silence(),this.timer=window.setTimeout(this.speak,4e3);return}this.play(this.lines[a%this.lines.length],a)};play(t,a){const o=performance.now();this.letters.textContent="";const r=()=>{const i=performance.now()-o,n=this.reduced.matches?t.length:Math.max(0,Math.min(t.length,Math.floor((i-po)/ze)+1)),s=Math.min(t.length,Math.floor(i/ze)+1);this.letters.textContent=t.slice(0,n);let l="";for(let c=n;c<s;c++)l+=/[a-z]/i.test(t[c])?ot[(Math.floor(i/47)+7*c+(a??0))%ot.length]:t[c];if(this.decoding.textContent=l,n<t.length){this.timer=window.setTimeout(r,ze);return}a!==void 0&&this.positions.set(this.key,a+1),this.nextAllowed=performance.now()+14e3,this.timer=window.setTimeout(()=>{this.element.classList.add("fading"),this.timer=window.setTimeout(()=>{this.silence(),this.timer=window.setTimeout(this.speak,34e3+E(this.key+t)%15e3)},700)},6400)};r()}dispose(){this.clear(),document.removeEventListener("visibilitychange",this.resume),this.element.remove()}}class Uo{constructor(t,a,o=1){this.target=t,this.view=a,this.horizontalSign=o}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:t,clientY:a}){this.lastX=t,this.lastY=a}move(t,a){const{clientX:o,clientY:r}=t;if(this.lastX===void 0)this.target.copy(this.view);else{const i=this.horizontalSign*2*(o-this.lastX)/a.width,n=2*(this.lastY-r)/a.height,s=this.target.x;this.target.set(F.clamp(s+i,Math.min(-1,s),Math.max(1,s)),F.clamp(this.target.y+n,-1,1))}this.anchor(t)}}export{Pt as A,Io as B,Oo as C,Lo as D,Bo as E,Uo as P,So as a,gt as b,Ao as c,xo as d,Ja as e,ft as f,Ha as g,ma as h,To as i,We as j,Vo as k,Co as l,Po as m,Za as n,sa as o,ha as p,Ro as q,zo as r,Mo as s,ko as t,Fo as u,Ve as v,Do as w,ia as x,bo as y,Wo as z};
