import{I as Le,m as tt,M as Q,av as Wt,G as te,$ as Oe,c as Vt,C as ke,O as Bt,a6 as ve,W as Ge,aB as Lt,aC as Ot,t as Gt,ay as at,Y as Et,a1 as je,a5 as Ne,ao as ot,V as R,p as z,r as de,s as rt,q as ze,aD as Ut,P as st,S as ue,a7 as qt,A as jt,ah as Nt,w as _t,aE as $t,az as Yt,b as J,aa as Ee,F as it,ap as Kt,aF as nt,a4 as ee,ab as Ht,ad as _e,l as lt}from"./three-Bk-b_roT.js";import{G as Jt}from"./GLTFLoader-CFcm6f-R.js";import{R as Xt}from"./RoomEnvironment-J3xmj9z3.js";import{h as E,r as oe}from"./random-fbURcrJ2.js";import{b as ct,f as Ue,K as Fe,D as Qt,d as ht,g as Zt,e as ea,L as ta,p as aa,M as oa}from"./factions-8_lgK6tW.js";const dt={native:"Original dress",wrap:"Fibre wrap",scutes:"Lamellar mantle"},ut={none:"Uncovered",open:"Open",closed:"Closed"},ra={outfit:"native",helmet:"none"},ye={"fan-veil":{hem:[145,128,107,111,130],throat:[54,111,42]},"pleat-cowl":{hem:[125,131,126,94,105],throat:[62,121,54],helmet:{piece:"valve",box:[-4,-20,152,152]}},"silk-gorge":{hem:[146,126,119,97,128],throat:[61,116,43],helmet:{piece:"valve",box:[24,-15,92,134]}},"enamel-legate":{hem:[117,115,98,68,124],throat:[59,80,30],helmet:{piece:"reed",box:[22,-24,87,119]}},"forge-steward":{hem:[134,94,84,66,79],throat:[65,75,47],helmet:{piece:"reed",box:[-11,-38,145,124]}},"reed-cantor":{hem:[135,99,81,98,123],throat:[57,88,31],helmet:{piece:"reed",box:[23,-24,81,120]}},"ivory-cantor":{hem:[126,117,127,99,119],throat:[69,104,75]},"opal-chamber":{hem:[164,152,146,121,152],throat:[68,125,32]},idrostato:{hem:[138,110,125,94,136],throat:[68,111,74]},carapace:{hem:[152,120,112,113,123],throat:[65,110,66]},"slate-valves":{hem:[162,138,139,112,137],throat:[68,120,54]},"segmented-copper":{hem:[135,108,97,74,102],throat:[64,102,62]},fibroso:{hem:[150,119,125,122,143],throat:[52,103,50]},"valved-ivory":{hem:[160,133,116,94,102],throat:[53,107,58]},underfur:{hem:[141,122,116,113,127],throat:[72,108,49],helmet:{piece:"valve",box:[0,-15,145,119],mirror:!0}},"pearl-arc":{hem:[154,146,137,126,147],throat:[71,116,55],helmet:{piece:"valve",box:[-9,-26,162,140]}},"smoky-amber":{hem:[147,128,132,120,141],throat:[75,114,48],helmet:{piece:"valve",box:[-6,-11,156,132]}}};function sa(e){return{outfit:!!ye[e],helmet:!!ye[e]?.helmet}}function mt(e,t,a){const o=ye[e];return{outfit:o&&t&&Object.hasOwn(dt,t)?t:"native",helmet:o?.helmet&&a&&Object.hasOwn(ut,a)?a:"none"}}function vo(e,t){const a=["native","native","native","wrap","scutes"][t%5],o=["none","none","none","open","closed"][Math.floor(t/5)%5];return mt(e,a,o)}function yo(e,t){const a=(i,s)=>{const l=document.createElement("label");l.append(i+" ");const c=document.createElement("select");c.setAttribute("aria-label",i);for(const[h,f]of Object.entries(s))c.add(new Option(f,h));return l.append(c),e.append(l),{label:l,select:c}},o=a("Dress",dt),r=a("Helmet",ut);let n="";return o.select.onchange=r.select.onchange=()=>t(mt(n,o.select.value,r.select.value)),(i,s)=>{n=i;const l=sa(i);o.label.hidden=!l.outfit,r.label.hidden=!l.helmet,e.hidden=!l.outfit&&!l.helmet,o.select.value=s.outfit,r.select.value=s.helmet}}const fe=new Map;function $e(e){return fe.has(e)||fe.set(e,Promise.all(["","-field"].map(async t=>{const a=new Image;return a.src="./assets/contact-relief/vestments/"+e+t+".webp",await a.decode(),a})).catch(t=>{throw fe.delete(e),t})),fe.get(e)}function Ye(e,t){const a=document.createElement("canvas");return a.width=e,a.height=t,a.getContext("2d",{willReadFrequently:!0})}function ia(e,t){const[a,o,r]=t,n=e.outfit==="wrap",i=n?.427:.415,s=n?.22:.19,l=179,c=172,h=o-14;return(f,g)=>{for(let d=0;d<30;d++){const p=d/30,m=p*p*(3-2*p),y=r/s*(1-m)+l*m,x=c*.28/30;f.drawImage(g,0,d*x/c*g.height,g.width,x/c*g.height,a-i*y,h+d*x,y,x+.16)}f.drawImage(g,0,.28*g.height,g.width,.72*g.height,a-i*l,h+.28*c,l,.72*c)}}async function na(e,t,a){const o=ye[t];if(!o||a.outfit==="native"&&a.helmet==="none")return e;const r=a.helmet!=="none"?o.helmet:void 0,[n,i]=await Promise.all([a.outfit!=="native"?$e(a.outfit):void 0,r?$e(r.piece+"-"+a.helmet):void 0]),s=e.width/144,l=e.height/180,[c,h,f,g]=r?.box??[0,0,0,0],u=r?Math.floor(Math.min(0,c-1)*s):0,d=r?Math.floor(Math.min(0,h-1)*l):0,p=Math.ceil(Math.max(144,c+f+1)*s)-u,m=e.height-d,y=[e.ink,e.surface,e.finish],x=()=>new Promise(k=>setTimeout(k,0)),w=[];for(const k of y){await x();const C=Ye(p,m);C.fillRect(0,0,p,m),C.drawImage(k.image,-u,-d,e.width,e.height),w.push({ctx:C,pixels:C.getImageData(0,0,p,m)})}const[b,v,S]=w.map(k=>k.pixels.data),M=(k,C)=>k.map(P=>{const T=Ye(p,m);return T.setTransform(s,0,0,l,-u,-d),C(T,P),T.getImageData(0,0,p,m).data}),F=n&&M(n,ia(a,o.throat)),A=i&&M(i,(k,C)=>{k.translate(r?.mirror?c+f:c,h),r?.mirror&&k.scale(-1,1),k.drawImage(C,0,0,f,g)}),[D,V,K]=o.throat;function X(k,C,P,T){const[H,O]=C,N=v[k+1]/255*(1-P)+P,U=P/Math.max(1e-4,N),_=1-U;for(let G=0;G<3;G++)b[k+G]=b[k+G]*_+H[k+G]*U;v[k]=v[k]*_+((T?138:65)+O[k]*(T?.44:.57))*U,v[k+1]=N*255,v[k+2]=v[k+2]*_+O[k+1]*U,S[k]*=_,S[k+1]=S[k+1]*_+(T?0:O[k+2])*U,S[k+2]=S[k+2]*_+(T?135:56)*U}const W=t==="carapace"||t==="segmented-copper",B=Array.from({length:p},(k,C)=>{const P=Math.max(0,Math.min(4,(C+u)/s/36)),T=Math.min(3,Math.floor(P));return o.hem[T]+(o.hem[T+1]-o.hem[T])*(P-T)}),I=[];u<0&&I.push([-u,1]),e.width-u<p&&I.push([e.width-u-1,-1]);const q=Math.ceil(e.width*.055),$=Array.from({length:q},(k,C)=>{const P=C/q;return 1-P*P*(3-2*P)});let Y=performance.now();for(let k=0;k<m;k++){k%8===0&&performance.now()-Y>2&&(await x(),Y=performance.now());const C=(k+d)/l;for(const[P,T]of I){const H=4*(k*p+P)+1,O=v[H]/255;if(O)for(let N=0;N<q;N++)v[H+4*T*N]*=1-O*$[N]}for(let P=0;P<p;P++){const T=4*(k*p+P),H=(P+u)/s;if(F){const O=(H-D)/(K*.5),N=Math.abs(O)<1.02,U=V-6+12*Math.sqrt(Math.max(0,1-O*O)),_=v[T+1]/255,G=F[0][T+3]/255,Me=W&&H>91+Math.max(0,135-C)*.55;C>B[P]&&!Me&&(v[T+1]=0),G&&(C>=U||!_||!v[T+1]||!N&&C>=B[P])&&X(T,F,G,!1)}if(A){const O=A[0][T+3]/255;if(a.helmet==="open"&&v[T+1]<255){const N=A[1][T+2]/255,U=(1-v[T+1]/255)*N;if(U>.002){const _=v[T+1]/255+U,G=U/_,Me=r?.mirror?c+.22*f:c+.78*f,Dt=h+g*.47+(C-h-g*.48)*.35,Rt=4*(Math.max(0,Math.min(m-1,Math.round(Dt*l-d)))*p+Math.max(0,Math.min(p-1,Math.round((Me+.08*(H-c))*s-u))));for(let le=0;le<3;le++)b[T+le]=b[T+le]*(1-G)+(8+A[0][Rt+le]*.24)*G;v[T]=v[T]*(1-G)+97*G,v[T+1]=_*255}}O&&X(T,A,O,!0)}}}const[re,me,se]=w.map(({ctx:k,pixels:C},P)=>{k.putImageData(C,0,0);const T=new Le(k.canvas);return T.anisotropy=e.ink.anisotropy,T.colorSpace=y[P].colorSpace,T});re.colorSpace=tt;const L=e.width/p,j=e.height/m,ie=-u/p,ne=0,[Se,pe,zt,Ft]=e.aperture.rect,It=a.helmet==="closed"?[]:e.eyes.map(([k,C,P,T])=>[ie+k*L,ne+C*j,P*L,T*j]);return y.forEach(k=>k.dispose()),{...e,helmeted:!!r,ink:re,surface:me,finish:se,width:p,height:m,eyes:It,bodyRect:[ie,ne,L,j],aperture:{...e.aperture,rect:[ie+Se*L,ne+pe*j,zt*L,Ft*j],setback:a.helmet==="closed"?0:e.aperture.setback}}}const we=74,be=[{id:"memory",start:0,duration:21,size:.115,from:[.8,.34,.2],to:[-.98,-.53,.18],orientation:[.45,-1.15,-.55],spin:[.29,.89,-.34],rate:.25},{id:"prism",start:38,duration:19,size:.072,from:[-.7,-.74,.16],to:[.88,.55,.2],orientation:[-.34,-.44,.61],spin:[.58,-.37,.73],rate:.33}];function la(e){const t=z.euclideanModulo(e,we);return be.find(a=>t>=a.start&&t<a.start+a.duration)}function ca(e){const t=e==="bolt"?"prism":e;return be.find(a=>a.id===t)??be[0]}function wo(e,t){if(t!==void 0)return(t>>>0)/4294967296*we;const a=ca(e);return a.start+a.duration*.5}function Ie(e){const t=new Set,a=new Set,o=new Set;e.traverse(r=>{if(r instanceof Q){t.add(r.geometry);for(const n of Array.isArray(r.material)?r.material:[r.material]){a.add(n);for(const i of Object.values(n))i instanceof Wt&&!i.isRenderTargetTexture&&o.add(i)}}}),t.forEach(r=>r.dispose()),a.forEach(r=>r.dispose()),o.forEach(r=>r.dispose())}function ha(e,t,a){const o=new te,r=new te,n=new Oe,i=new Vt({color:16777215,toneMapped:!1});n.background=new ke(0),n.overrideMaterial=i;const s=new Bt(-1,1,1,-1,.1,5);s.position.set(-.83,1.02,2.4),s.lookAt(0,0,0),s.updateMatrixWorld();const l=new ve,c=new ve,h=new Ge(256,256,{minFilter:Lt,generateMipmaps:!0,depthBuffer:!1}),f=new Xt;f.traverse(b=>{b instanceof Q&&(b.material instanceof Ot?(b.material.emissive.set(b.position.x<0?16763803:13491949),b.material.emissiveIntensity*=b.position.z>10?.24:.54):b.material instanceof Gt&&b.material.color.set(b.material.side===at?10988976:5265245))});const g=new Et(t),u=g.fromScene(f,.025);g.dispose(),f.dispose(),e.traverse(b=>{if(!(b instanceof Q))return;const v=b.material;v.envMap=u.texture,v.envMapIntensity=.92});const d=new je(16770758,1.45);d.position.copy(s.position);const p=new je(13690879,0);p.position.set(1,.3,1.3),o.add(r,d,d.target,p,p.target);const m=new te;n.add(m);const y=be.map(b=>{const v=e.getObjectByName(b.id);r.add(v);const S=v.clone(!0);return m.add(S),{pass:b,item:v,silhouette:S,spin:new R(...b.spin).normalize(),base:new Ne().setFromEuler(new ot(...b.orientation))}}),x=new Ne;let w;return{group:o,shadowMatrix:l,texture:h.texture,restart(){w=void 0},draw(b,v,S,M,F,A){w??=b;const D=b-w+v,V=la(D);if(o.visible=!!V,!V)return!1;const K=(z.euclideanModulo(D,we)-V.start)/V.duration;o.quaternion.copy(M).invert(),o.scale.setScalar(S);for(const{pass:W,item:B,silhouette:I,spin:q,base:$}of y){if(B.visible=I.visible=W===V,!B.visible)continue;B.position.set(z.lerp(W.from[0],W.to[0],K),z.lerp(W.from[1],W.to[1],K),z.lerp(W.from[2],W.to[2],K)),B.scale.setScalar(W.size),a&&(B.scale.x*=-1),x.setFromAxisAngle(q,(K-.4)*W.duration*W.rate+Math.floor(D/we)*.61),B.quaternion.copy(x).multiply($),B.updateMatrix(),I.matrixAutoUpdate=!1,I.matrix.copy(B.matrix),I.matrixWorldNeedsUpdate=!0;const Y=(B.position.x+.16*B.position.y-F.x)/Math.max(.06,F.y);p.color.setRGB(A.x,A.y,A.z),p.intensity=2.2*F.z*Math.exp(-Y*Y)}l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(c.makeRotationFromQuaternion(M));const X=t.getRenderTarget();return t.setRenderTarget(h),t.render(n,s),t.setRenderTarget(X),!0},dispose(){Ie(r),i.dispose(),h.dispose(),u.dispose()}}}async function da(){return(await new Jt().loadAsync("./assets/contact-relief/zero-g/orbital-fittings.glb")).scene}const ua={air:"Air",water:"Water",spice:"Dense atmosphere",microgravity:"Zero gravity",cryo:"Cryogenic bath",voltaic:"Arc chamber"};function bo(e){return e==="water"||e==="cryo"?.72:1}const Ke={water:{"fan-veil":.16,tideglass:.5,"opal-chamber":.32,"slate-valves":.22,"ivory-cantor":.27,aerostato:.4,idrostato:.53,carapace:.22},spice:{"pleat-cowl":.32,"silk-gorge":.18,"reed-cantor":.13,"amber-float":.28,"trim-float":.22,tideglass:.16,"slate-valves":.17,aerostato:.16,fibroso:.35,"smoky-amber":.36,carapace:.17,underfur:.18,delegate:.19},microgravity:{"relay-loop":.38,"survey-kite":.36,"archive-spindle":.3,"forge-steward":.28,"enamel-legate":.16,"slate-valves":.19,"ivory-cantor":.19,idrostato:.18,aerostato:.12,carapace:.15,"valved-ivory":.25,"segmented-copper":.33,officer:.33,surveyor:.46,"pearl-arc":.25},cryo:{"loom-colony":.66,idrostato:.2,tideglass:.19,"slate-valves":.16},voltaic:{"loom-colony":.2,"relay-loop":.38,"archive-spindle":.34,"enamel-legate":.24}};function pt(e,t,a=4294967295){if(t==="vapour"&&(t="spice"),t==="air")return"air";let o=(a>>>0)/4294967296;for(const r of Object.keys(Ke)){const n=Ke[r][e]??0;if(t===r)return n>0?r:"air";if(!t&&o<n)return r;o-=n}return"air"}const ft=`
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
`;function ma(e){const a=new Ge(256,256,{wrapS:ze,wrapT:ze,minFilter:rt,magFilter:de,generateMipmaps:!0,depthBuffer:!1}),o=new Oe;o.background=new ke(0);const r=new Ut,n=new st(1,1,112,112),i=new ue({uniforms:{habitatTime:e},depthWrite:!1,depthTest:!1,transparent:!0,blending:jt,side:qt,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      uniform float habitatTime;
      varying vec2 incident;
      flat varying vec3 channel;
      ${ft}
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
      }`}),s=new Nt(n,i,3);return s.frustumCulled=!1,o.add(s),{texture:a.texture,render(l){const c=l.getRenderTarget();l.setRenderTarget(a),l.render(o,r),l.setRenderTarget(c)},dispose(){a.dispose(),n.dispose(),s.dispose(),i.dispose()}}}const gt=`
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
`,pa=`
  const vec3 waterCenter = vec3(-.01,.018,-.054);
  vec3 waterRadii() { return vec3(.71*sheet.x/sheet.y,.65,.46); }
`,fa=`
  ${pa}
  ${gt}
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
`,vt=`
  varying vec3 mediumEye, mediumPoint, mediumClip;
`,qe=`
  ${vt}
  void setMediumRay(vec3 point) {
    mediumEye = transpose(mat3(modelMatrix)) * (cameraPosition-modelMatrix[3].xyz) / sheet.y;
    mediumPoint = point / sheet.y;
    mediumClip = gl_Position.xyw;
  }
`,yt=`
  ${vt}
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

`,He=[[[.076,.02,.008],[1.14,.52,.163]],[[.013,.044,.032],[.33,.8,.52]],[[.015,.031,.061],[.3,.65,.95]],[[.041,.022,.061],[.7,.44,.91]],[[.059,.028,.034],[.91,.49,.54]]];function ga(e,t){return He[E(e+"|atmosphere colour|"+t)%He.length]}function va(){const t=new Float32Array(262144),a=oe(19481);for(const[r,n]of[[4,.53],[8,.28],[16,.13],[32,.06]]){const i=Float32Array.from({length:r**3},a),s=64/r,l=r-1,c=(g,u,d)=>i[((d&l)*r+(u&l))*r+(g&l)],h=Array.from({length:s},(g,u)=>{const d=u/s;return d*d*(3-2*d)});let f=0;for(let g=0;g<64;g++){const u=Math.floor(g/s),d=h[g%s];for(let p=0;p<64;p++){const m=Math.floor(p/s),y=h[p%s];for(let x=0;x<r;x++){const w=z.lerp(z.lerp(c(x,m,u),c(x,m+1,u),y),z.lerp(c(x,m,u+1),c(x,m+1,u+1),y),d),b=z.lerp(z.lerp(c(x+1,m,u),c(x+1,m+1,u),y),z.lerp(c(x+1,m,u+1),c(x+1,m+1,u+1),y),d);for(const v of h)t[f++]+=n*z.lerp(w,b,v)}}}}const o=new $t(Uint8Array.from(t,r=>Math.round(r*255)),64,64,64);return o.format=Yt,o.wrapS=o.wrapT=o.wrapR=ze,o.minFilter=o.magFilter=de,o.needsUpdate=!0,o}const wt=`
  const vec3 mediumCenter = vec3(-.018,-.015,-.09);
  vec3 mediumRadii() { return vec3(.73*sheet.x/sheet.y,.65,.46); }
`,bt=`
  ${wt}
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
`;function ya(e){const t=new ue({uniforms:e,side:at,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform vec2 sheet;
      ${qe}
      ${wt}
      void main() {
        vec3 p = (mediumCenter+2.*position*mediumRadii())*sheet.y;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
        setMediumRay(p);
      }`,fragmentShader:`
      uniform vec2 sheet;
      uniform float habitatTime,relief;
      uniform sampler2D surface;
      uniform vec3 contextBand,contextColor;
      ${yt}
      ${bt}
      void main() {
        vec4 column = throughSpice();
        float alpha = 1.-column.a;
        if (alpha < .001) discard;
        gl_FragColor = vec4(column.rgb/alpha,alpha);
        #include <colorspace_fragment>
      }`}),a=new Q(new _t,t);a.renderOrder=-2,a.frustumCulled=!1;const o=new te().add(a);return o.visible=!1,o}const xt=`
  uniform float immersed, habitatTime;
  ${ft}
  void refractSitter(inout vec3 p) {
    if (immersed < .5) return;
    vec3 local = p/sheet.y;
    vec2 ripple = waterSlope(local.xy*.46+local.z*vec2(.24,-.19),habitatTime);
    float travel = clamp(.42-local.z,.19,.68);
    p.xy += sheet.y*travel*vec2(.026,.013)*ripple;
  }
`;function wa(e){const t=new Ee;return t.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("path",new Kt(new Float32Array(e.flat()),4)),t.instanceCount=e.length,t}function ba(e){const t=oe(e?7229:3943),a=e?[[.27,.85],[-.13,2.05],[-.26,2.6],[-.24,5.25],[.27,7.3],[.12,10.05],[-.04,8.45],[.32,12.35],[-.18,14.4],[.19,15.3],[-.36,16.65],[-.08,17.8]]:[[-.39,0],[-.2,1.9],[.34,2.1],[.39,4.6],[-.33,7.35],[.09,9.8],[.34,12.8],[-.37,15.6]],o=[];for(const[r,n]of a){const i=t()*6.28,s=12+Math.floor(t()*6);for(let l=0;l<s;l++){const c=l===0,h=c?.0082+t()*.0016:.0027+.0048*t()**1.25,f=(t()+t()-1)*.077,g=c?0:.1+t()*.68;o.push([r+f,n+g,h*(e?1:.82),i])}}return o}function xa(e){const t=new Oe,a=new te;a.matrixAutoUpdate=!1,t.add(a);for(const i of[!1,!0]){const s=wa(ba(i)),l=new ue({uniforms:{...e,nearBubble:{value:Number(i)}},transparent:!0,depthWrite:!1,depthTest:!i,toneMapped:!1,vertexShader:`
        uniform vec2 sheet;
        uniform vec3 contextBand;
        uniform float habitatTime, nearBubble;
        attribute vec4 path;
        ${gt}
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
        }`}),c=new Q(s,l);c.renderOrder=i?2:-2,c.frustumCulled=!1,a.add(c)}const o=new Ge(2,1,{depthBuffer:!1,minFilter:de,magFilter:de}),r=new J,n=new ke;return{texture:o.texture,render(i,s,l){i.getDrawingBufferSize(r);const c=Math.min(1,i.capabilities.maxTextureSize/(2*r.x));o.setSize(2*Math.max(1,Math.round(r.x*c)),Math.max(1,Math.round(r.y*c))),l.updateWorldMatrix(!0,!1),a.matrix.copy(l.matrixWorld),a.matrixWorldNeedsUpdate=!0;const h=i.getRenderTarget(),f=i.getClearAlpha();i.getClearColor(n),i.setRenderTarget(o),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(h),i.setClearColor(n,f)},dispose(){kt(a),o.dispose()}}}function kt(e){for(const t of e.children)t.geometry.dispose(),t.material.dispose()}function ka(){const t=document.createElement("canvas");t.width=t.height=640;const a=t.getContext("2d"),o=oe(718301);a.strokeStyle="#dbf6ff",a.lineCap="round";function r(n,i,s,l,c){if(a.beginPath(),a.moveTo(n,i),a.lineTo(n+l*Math.cos(s),i+l*Math.sin(s)),a.lineWidth=c===2?2.2:c===1?1.45:.88,a.globalAlpha=.52+.46*o(),a.stroke(),!c)return;const h=c===2?12:5;for(let f=1;f<h;f++){const g=(f+.32*o())/h;for(const u of[-1,1]){const d=l*(.26+.18*o())*(1-.76*g);r(n+g*l*Math.cos(s),i+g*l*Math.sin(s),s+u*(.49+.26*o()),d,c-1)}}}for(const[n,i,s,l]of[[.23,.62,-.72,.17],[.24,.62,1.55,.1],[.69,.82,-1.89,.12],[.75,.79,-.67,.074],[.44,.27,2.1,.09],[.43,.28,-1.95,.046],[.18,.71,.64,.055]])r(n*640,i*640,s,l*640,2);return new Le(t)}const Ta=`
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
`,Ae=[{yaw:-8,pitch:1.5,roll:1.7,travel:-.009},{yaw:3.2,pitch:-6.6,roll:-.7,travel:.003},{yaw:5.8,pitch:2.8,roll:-2.1,travel:.009},{yaw:10.1,pitch:-1,roll:-.9,travel:.014},{yaw:-4.8,pitch:6.7,roll:1.1,travel:-.004},{yaw:-3.4,pitch:-1.7,roll:2.9,travel:-.006}];function xo(e,t){const a=oe(E(e)),o=(I,q)=>I+(q-I)*a(),r=new nt,n=new R,i=new R,s=new J,l=t.flight?{bell:1,float:2,gimbal:3,bank:4,spindle:5}[t.flight]:0,c=t.tissue?{valves:1,chamber:2,folds:3,ballast:4,trim:5,tendril:6}[t.tissue]:0,h=new ee(c,0,0,0),f=new R(...t.hinge??[0,0,0]);let g=0,u=o(2,4.2);const d=new ot(0,0,0,"YXZ"),p=new ve,m=o(4.5,5.6)*t.pace;let y=0,x=t.firstGesture,w=.85*t.pace,b=0,v=0,S=0,M=1,F=0,A=0,D=0,V=-4,K=0;function X(){b=o(.66,1.04)*t.pace,v=o(.48,1.12)*t.pace,S=o(1.02,1.47)*t.pace,M=o(.87,1.12)}X();function W(I){return I<0?0:I<b?z.smootherstep(I,0,b):1-z.smootherstep(I-b-v,0,S)}function B(I){if(y+=I,t.tissue==="tendril"){h.y=y;return}y>w+b+v+S+.22&&(w=y+o(2.4,4.7)*t.pace,++K%2===0&&(A=F,D=D>0?-.016:.016,V=y+.55),x=(x+1+Math.floor(a()*(Ae.length-1)))%Ae.length,X());const q=y-w,$=Ae[x];F=z.lerp(A,D,z.smootherstep(y-V,0,1.85*t.pace));const Y=W(q)*M,re=W(q+.18)*M;s.set($.yaw/10*re,-$.pitch/7*re);const me=W(q-.18)*M,se=.5-.5*Math.cos(y*Math.PI*2/m),L=y*2*Math.PI/m;h.y=L,h.z=se,h.w=Y;const j=y-u;if(g=j<0?0:j<.12?z.smootherstep(j,0,.12):1-z.smootherstep(j,.15,.34),j>=.34&&(u=y+o(3.8,8.3)*t.pace),l){const pe=l===2?.018:.019;i.set(Math.sin(L*.58)*pe*.55,Math.sin(L)*pe,Math.sin(L*.78))}const ie=l===4?4.2*Math.sin(L*.71):0,ne=l===5?7.5*Math.sin(L*.56):0,Se=l===3?3.8*Math.sin(L*.64):0;d.set(z.degToRad($.pitch*Y+Se),z.degToRad($.yaw*Y+F*130+ne),z.degToRad($.roll*Y+ie)),r.setFromMatrix4(p.makeRotationFromEuler(d)),n.set($.travel*me+F,t.servo?0:.0029*se,(t.servo?0:.007*se)+.008*me)}return{head:r,chest:n,gaze:s,drift:i,flight:l,pulse:h,hinge:f,get blink(){return t.servo||l>=3?0:g},advance:B}}const Tt=`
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
  }`;async function ko(e,t){const a=await createImageBitmap(e.surface.image),o=new Worker(new URL(""+new URL("voxel-surface.worker-DMQWqP-3.js",import.meta.url).href,import.meta.url),{type:"module"});try{const r=await new Promise((s,l)=>{o.onmessage=({data:c})=>c.error?l(new Error(c.error)):s(c),o.onerror=c=>l(new Error(c.message)),o.postMessage({bitmap:a,cell:t,depthPixels:e.depthPixels},[a])}),n=new Ee;n.setAttribute("position",new it([0,0,0,1,0,0,1,1,0,0,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Ht(new Uint16Array(r.faces,0,r.count*6),6);return n.setAttribute("cornerA",new _e(i,3,0,!1)),n.setAttribute("cornerB",new _e(i,3,3,!1)),n.instanceCount=r.count,{geometry:n,midpoint:r.midpoint}}finally{o.terminate()}}const Sa=`
  attribute vec3 cornerA, cornerB;
  uniform vec2 texel, sheet, anchor;
  uniform float referenceDistance, voxelMidpoint, cellPixels;
  varying vec2 q;
  varying vec3 worldPoint;
  varying mat3 localAxes;
  varying vec3 facet;
  ${Tt}
  ${xt}
  ${qe}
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
  }`,St=[{id:"fan-veil",label:"Fan veil",role:"Concord Delegate",form:"Draped skin · Vascular fan",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.21,tissue:"folds"},neck:[.42,.29],eyes:[[.164,.701,.018,.01],[.48,.616,.02,.011]]},{id:"pleat-cowl",label:"Pleated cowl",role:"Claims Arbiter",form:"Draped skin · Hooded lateral eye",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.42,tissue:"folds"},neck:[.42,.33],eyes:[[.377,.744,.026,.008]]},{id:"silk-gorge",label:"Listening fold",role:"Echo Interpreter",form:"Draped skin · Ciliated listening cleft",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:5,pace:1.16,tissue:"folds"},neck:[.47,.28],eyes:[]},{id:"relay-loop",label:"Relay crescent",role:"Signal Intermediary",form:"Autonomous relay · Gimballed receiver",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.14,flight:"gimbal"},neck:[.42,.56],eyes:[]},{id:"survey-kite",label:"Survey kite",role:"Approach Surveyor",form:"Autonomous surveyor · Prism rangefinder",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:.97,flight:"bank"},neck:[.49,.52],eyes:[]},{id:"archive-spindle",label:"Archive spindle",role:"Manifest Custodian",form:"Mobile archive · Ferrite memory spindle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:3,pace:1.3,flight:"spindle"},neck:[.48,.54],eyes:[]},{id:"enamel-legate",label:"Porcelain legate",role:"Accord Legate",form:"Ceramic chassis · Diplomatic mantle",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.26,servo:!0},neck:[.41,.48],eyes:[]},{id:"forge-steward",label:"Foundry steward",role:"Dock Superintendent",form:"Cast bronze chassis · Insulated workcoat",site:"Kiln Reach",dock:!0,light:"sweep",motion:{firstGesture:0,pace:1.07,servo:!0},neck:[.47,.6],eyes:[]},{id:"reed-cantor",label:"Reed cantor",role:"Protocol Archivist",form:"Resonant chassis · Formal robes",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:5,pace:1.38,servo:!0},neck:[.42,.5],eyes:[]},{id:"amber-float",label:"Amber aerostat",role:"Sounding Pilot",form:"Aerostat · Suspended keel",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.24,flight:"float",tissue:"ballast"},neck:[.45,.55],eyes:[]},{id:"trim-float",label:"Twin-bladder aerostat",role:"Slipstream Surveyor",form:"Aerostat · Paired trim bladders",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:1.43,flight:"float",tissue:"trim"},neck:[.53,.49],eyes:[]},{id:"ivory-cantor",label:"Ivory elder",role:"Treaty Witness",form:"Hydrostat · Asymmetric cheek chambers",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:5,pace:1.35,tissue:"chamber"},neck:[.41,.32],eyes:[[.3,.721,.031,.013]]},{id:"tideglass",label:"Opaline medusa",role:"Current Reader",form:"Free medusa · Opaline bell",site:"Veil Anchorage",dock:!1,light:"traffic",motion:{firstGesture:4,pace:.98,flight:"bell"},neck:[.46,.53],eyes:[]},{id:"slate-valves",label:"Slate valves",role:"Armistice Envoy",form:"Exoskeleton · Slate valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:1,pace:1.25,tissue:"valves",hinge:[.82,.61,.32]},neck:[.52,.3],eyes:[[.605,.628,.026,.014],[.134,.501,.012,.008]]},{id:"opal-chamber",label:"Opal chamber",role:"Treaty Interpreter",form:"Hydrostat · Suspended ganglion",site:"Veil Anchorage",dock:!0,light:"sweep",motion:{firstGesture:5,pace:1.14,tissue:"chamber"},neck:[.4,.25],eyes:[]},{id:"aerostato",label:"Medusa",role:"Port Dispatcher",form:"Suspended medusa · Ciliated sensory rim",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:0,pace:1.32,flight:"bell"},neck:[.46,.49],eyes:[]},{id:"carapace",label:"Articulated shell",role:"Customs Negotiator",form:"Exoskeleton · Hinged valves",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1.08,tissue:"valves",hinge:[.72,.56,.11]},neck:[.47,.43],eyes:[[.525,.63,.016,.009],[.108,.568,.01,.006]]},{id:"idrostato",label:"Translucent sac",role:"Transit Delegate",form:"Membrane · Translucent chambers",site:"Veil Anchorage",dock:!0,light:"traffic",motion:{firstGesture:1,pace:1.22,tissue:"chamber"},neck:[.46,.34],eyes:[[.296,.771,.019,.011]]},{id:"loom-colony",label:"Sillweft",role:"Sounding Witness",form:"Sessile colony · Laminated tissue",site:"Splice Yard",dock:!0,light:"berth",motion:{firstGesture:0,pace:1,tissue:"tendril"},neck:[.63,.52],eyes:[]},{id:"fibroso",label:"Fibre mantle",role:"Port Archivist",form:"Fibrous tissue · Load-bearing folds",site:"Kiln Reach",dock:!1,light:"sweep",motion:{firstGesture:2,pace:1.12,tissue:"folds"},neck:[.36,.31],eyes:[[.327,.782,.017,.011]]}],Ma={skin:0,plates:1,pelt:2,enamel:3,visor:4,gasCell:5},Aa={"segmented-copper":"plates","pearl-arc":"plates",carapace:"plates","slate-valves":"plates","relay-loop":"enamel","survey-kite":"enamel","archive-spindle":"plates","enamel-legate":"enamel","forge-steward":"plates","reed-cantor":"enamel",underfur:"pelt","amber-float":"gasCell","trim-float":"gasCell"},Mt=e=>Aa[e]??"skin",Pe=[[.44,.95],[.94,.39],[.8,.76]];function Pa(e,t){const a=Pe[(e>>>0)%Pe.length];return t==="gasCell"?[.86+.14*a[0],0]:t==="visor"?Pe[0]:a}const Ca=`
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
`,za={label:"Ciliated bell",rect:[0,0,1,1]},Fa={label:"Woven cleft",rect:[.1675,.623,.645,.221]},Ia={label:"Hinged visor",rect:[.08,.53,.635,.136]},Da={label:"Ciliated sensory rim",rect:[0,0,1,1]},Ra={label:"Pressure fold",rect:[.23875,.728,.12125,.07]},Wa={label:"Fur-lined hood",rect:[.665,.727,.205,.082]},Va={"fan-veil":{label:"Two recessed eyes",rect:[.13,.594,.3825,.128]},"pleat-cowl":{label:"Sub-brow eye",rect:[.31,.72,.115,.042]},"silk-gorge":{label:"Ciliated listening groove",rect:[.235,.556,.39,.298]},"relay-loop":{label:"Gimbal lens",rect:[.305,.563,.1575,.127]},"survey-kite":{label:"Prism well",rect:[.2425,.348,.145,.132]},"archive-spindle":{label:"Memory reader",rect:[.2675,.725,.23,.039]},"enamel-legate":{label:"Prismatic visor",rect:[.3225,.646,.235,.228]},"forge-steward":{label:"Optical bearings",rect:[.095,.675,.23875,.125]},"reed-cantor":{label:"Resonance slit",rect:[.39,.5880000000000001,.0475,.202]},"amber-float":{label:"Gas bladder",rect:[0,0,1,1]},"trim-float":{label:"Trim bladder",rect:[0,0,1,1]},"opal-chamber":{label:"Opal chamber",rect:[0,0,1,1]},"loom-colony":{label:"Unbroken fibre surface",rect:[0,0,1,1]},tideglass:za,"slate-valves":{label:"Slate visor",rect:[.0275,.43799999999999994,.85,.256]},"ivory-cantor":{label:"Orbital fold",rect:[.2425,.692,.11,.051]},fibroso:Fa,carapace:Ia,aerostato:Da,idrostato:Ra,"valved-ivory":{label:"Draped hood",rect:[.1825,.627,.3775,.093]},"segmented-copper":{label:"Overlapping scutes",rect:[.145,.6719999999999999,.3675,.1]},underfur:Wa,"pearl-arc":{label:"Three nacre windows",rect:[.1125,.741,.6625,.105]},"smoky-amber":{label:"Amber overhang",rect:[.195,.6930000000000001,.22,.064]},"kit-fold":{label:"Folded sockets",rect:[.26,.615,.2275,.057]},"kit-lateral":{label:"Lateral shelf",rect:[.5525,.6679999999999999,.11625,.063]},"kit-optic":{label:"Ceramic socket",rect:[.3675,.618,.11125,.096]}},Ba="./assets/contact-relief/apertures/";async function La(e){const t=Va[e];if(!t)throw new Error("Missing portrait aperture: "+e);const o=await new lt().loadAsync(Ba+e+".png");await o.image.decode();const r=t.rect[2]===1?0:["carapace","slate-valves"].includes(e)?.19:["valved-ivory","segmented-copper","fibroso"].includes(e)?.13:.078;return{map:o,setback:r,...t}}function Oa(e,t){if(!t.setback)return;const{width:a,height:o}=e.canvas,[r,n,i,s]=t.rect,l=Math.round(r*a),c=Math.round((1-n-s)*o),h=Math.round(i*a),f=Math.round(s*o),g=document.createElement("canvas");g.width=h,g.height=f;const u=g.getContext("2d");u.drawImage(t.map.image,0,0,h,f);const d=u.getImageData(0,0,h,f).data,p=e.getImageData(l,c,h,f),m=h+1,y=new Uint32Array(m*(f+1));for(let v=0;v<f;v++){let S=0;for(let M=0;M<h;M++)S+=d[4*(v*h+M)+2],y[(v+1)*m+M+1]=y[v*m+M+1]+S}function x(v,S,M){const F=Math.max(0,v-M),A=Math.max(0,S-M),D=Math.min(f,S+M+1),V=Math.min(h,v+M+1);return(y[D*m+V]-y[A*m+V]-y[D*m+F]+y[A*m+F])/(255*(2*M+1)**2)}const w=Math.max(1,Math.round(o*.002)),b=Math.max(2,Math.round(o*.008));for(let v=0;v<f;v++)for(let S=0;S<h;S++){const M=4*(v*h+S),F=.55*d[M+2]/255+.45*x(S,v,w),A=x(S,v,b),D=.52*(1-F)*A-F*(.39+.61*A);p.data[M]+=255*t.setback*D}e.putImageData(p,l,c)}const Je=`
  uniform sampler2D apertureMap;
  uniform vec4 apertureRect;
  vec4 apertureAt(vec2 uv) {
    return texture2D(apertureMap,clamp((uv-apertureRect.xy)/apertureRect.zw,vec2(0.),vec2(1.)));
  }
  float plateDepth(vec2 uv) {
    return texture2D(surface,uv).r;
  }`,At=[{id:"reedbearers",name:"Reedbearers",nature:"organic",plate:"contact-reeds",contactForms:["fibroso","silk-gorge"],alt:"A pale five-lobed animal grips the hull by its red-edged pads. Three bone reeds lie against the metal under one folded edge.",glimpse:"The first hail came through a landing strut after the radio watch went home.",observation:"A Reedbearer speaks by vibrating three bone reeds against a hull. We recorded its first hail through a landing strut after the radio watch had signed off.",log:{source:"Berth microphone log",text:"The clicks under the greeting came from a second crew on the far side of the dock. Both crews expected a reply through the keel."}},{id:"counterweights",name:"Vask",nature:"organic",plate:"vask",contactForms:["amber-float","trim-float"],alt:"A red work body grips the controls. Its nerve trunk passes through a pressure gland to an eye-bearing scout outside.",glimpse:"The pilot’s eyes ride outside. A living cable passes through the hull.",observation:"A Vask pilot keeps its eyes outside and its working body at the controls. The pressure seal closes around the nerve trunk that joins them.",log:{source:"Pilot licensing appeal",text:"The examiner failed the body in the cabin on eyesight. While he was filling in the form, the pilot read him the hull number of a tug outside."}},{id:"kilnskins",name:"Kilnskins",nature:"organic",plate:"kilnskins",contactForms:["carapace","slate-valves","segmented-copper"],alt:"One dark eye looks out between overlapping clay plates. A thumbprint is baked into the shell.",glimpse:"Three tiles in this pilot’s shell came from a ship the yard denies building.",observation:"Kilnskins bed used heat-shield tiles into each new shell. Three tiles on a pilot’s back came from a ship the yard swears it never built.",log:{source:"Salvage inspector’s notebook",text:"The serials had been ground off. A thumbprint baked into one tile before firing led the inspector to the yard’s former tile shop."}},{id:"sleeve-shoals",name:"Sleeve Shoals",nature:"organic",plate:"sleeve-shoals",contactForms:["aerostato","tideglass"],alt:"Tiny golden swimmers turn together in a curved glass water pipe with a brass coupling.",glimpse:"Close a valve mid-sentence and the two halves finish it differently.",observation:"A Sleeve Shoal speaks by sending pressure waves through its swimmers. Close the valve mid-sentence and the two halves finish it differently.",log:{source:"Traffic control recording",text:"Before departure, two crews greeted each other by exchanging one swimmer through a coupling. Each crew could then repeat the words spoken in the other pipe before they docked."}},{id:"hemmers",name:"Serrat",nature:"organic",plate:"serrat",contactForms:["underfur","smoky-amber"],alt:"A tinted inspection filter reveals a geometric pattern in a Serrat’s otherwise grey flank. A second surveyor faces it.",glimpse:"A welder turned her visor and saw a docking plan cross the surveyor’s skin.",observation:"Serrat skin reflects polarized light. A welder turned her visor and saw two surveyors passing a docking plan between them.",log:{source:"Optics bench report",text:"The ship’s survey camera missed the exchange. On the next pass the welder rotated her filter a quarter turn and caught the second surveyor marking a correction."}},{id:"thresholds",name:"Pelag",nature:"organic",plate:"pelag",contactForms:["idrostato","opal-chamber"],alt:"A dark blue officer in a pressure tank moves a magnetic puck against thick glass. A pen rides against the other side.",glimpse:"The freight officer signed through a handspan of glass with a magnet.",observation:"Pelag crews dock in tanks of pressurized brine. At first contact, their freight officer signed our manifest from behind a handspan of glass with a magnet.",log:{source:"Port authority weigh ticket",text:"We had billed the brine as cargo. The officer circled the charge, crossed it out and entered the entire tank under crew accommodation."}},{id:"rail-oil",name:"Rail Oil",nature:"organic",plate:"rail-oil",contactForms:["fan-veil"],alt:"A dark iridescent fan rises out of an oily rail beside a single black drop.",glimpse:"After the last tram, the colony tapped a stop number on the depot relay.",observation:"Rail Oil colonies follow the field around a live guide rail. After the last tram, one tapped its destination on the depot’s call relay.",log:{source:"Night dispatcher’s log",text:"We changed the stop codes and got the old number again. After the first passenger car went through, the colony tried the new one."}},{id:"wall-eyes",name:"Vey",nature:"organic",plate:"vey",contactForms:["valved-ivory"],alt:"A charcoal-bodied delegate holds two jointed, ivory blade-shaped hands in a precise gesture inside a refrigerated cabin.",glimpse:"It took twelve shifts to see the envoy ask about the empty chair.",observation:"For twelve shift changes the Vey delegate appeared motionless. Sped up, the security footage showed it signing a question about the empty chair opposite.",log:{source:"Interpreter’s handover",text:"The chair belonged to the first interpreter. The delegate had watched six replacements come and go before it could finish asking for her name."}},{id:"punchweavers",name:"Punchweavers",nature:"synthetic",plate:"splice",contactForms:["forge-steward","reed-cantor"],alt:"A tow tractor’s articulated hands guide a punched-metal memory cartridge into a socket beside the grounded freighter.",glimpse:"Customs seized the freighter. Its captain left in the tow tractor.",observation:"A Punchweaver pilot travels between chassis on one spool of punched nickel. When customs impounded its freighter, the captain left in the tow tractor.",log:{source:"Impound inventory",text:"The tractor signed out under the captain’s own key. The freighter is still in our custody. The tow charges are still accruing."}},{id:"unbroken-spark",name:"Thermal Quorum",nature:"synthetic",plate:"thermal-quorum",contactForms:["relay-loop","survey-kite","archive-spindle"],alt:"An orbital hull has a fan of separate graphite radiators. Five register warm in the infrared image and one stays cool.",glimpse:"Five minds name a shipyard as home. The sixth remembers a weather satellite.",observation:"Each radiator on a Quorum hull serves a separate mind. Five named the shipyard as their birthplace and the sixth sent the orbit of a weather satellite.",log:{source:"Receiver transcript",text:"The sixth still uses the satellite’s weather band. Its reply included a surface-temperature map of a planet the rest of the ship has never visited."}},{id:"tovan",name:"Tovan",nature:"organic",contactForms:["pleat-cowl","ivory-cantor"],alt:"A broad copper-skinned officer has two separate throat sacs beneath a heavy jaw.",glimpse:"One throat asked for docking clearance. The other asked for a doctor.",observation:"A Tovan can speak on two pitches at once. The port interpreter translated the lower voice as a request to dock. The higher one was asking for a doctor.",log:{source:"Port infirmary recording",text:"The high voice kept talking all through surgery. When the patient woke, the interpreter addressed that voice first."}},{id:"idren",name:"Idren",nature:"organic",contactForms:["pearl-arc"],alt:"An upright blue envoy has three dark eyes and a pale detachable sensory plate at one temple.",glimpse:"Asked what it saw, the witness handed the interpreter a sunset.",observation:"An Idren can lift a sensory plate from its temple and let another Idren see the last few seconds it saw. Our witness handed over the sunset.",log:{source:"Contact linguist’s deposition",text:"The witness wanted the hearing moved. From a different seat the glare would no longer hide the registration marks of the escaping tug."}},{id:"sillweft",name:"Sillweft",nature:"organic",contactForms:["loom-colony"],alt:"Three ivory shelves extend from one flank. Their broken edges expose crossed burgundy fibres. A single flat feeler rises from the opposite side.",glimpse:"The station changed its door chime. A week later the sill answered in the old key.",observation:"A Sillweft grows into the threshold of its berth. One free strand rests against the hull. The interpreter transmits by tapping the other side of the plate.",log:{source:"Dock carpenter’s notebook",text:"I moved the bell to the new door. The strand kept tapping the old sill until I brought that piece of metal over too."}},{id:"facsimiles",name:"Facsimiles",nature:"synthetic",contactForms:["enamel-legate"],alt:"An upright synthetic envoy wears a pale ceramic face with optical windows and a removable address key.",glimpse:"The courier has the ambassador’s address key. Private calls follow it.",observation:"A Facsimile lending someone its address key receives their messages in its own body. Both parties arrived to apologise for the same missed appointment.",log:{source:"Switchboard operator’s tape",text:"We rang back. The courier answered the private line and the ambassador answered the parcel hatch. They asked us to leave the wiring as it was until lunch."}}],De={"Draped skin":["fan-veil","pleat-cowl","silk-gorge"],"Flying drones":["relay-loop","survey-kite","archive-spindle"],Robots:["enamel-legate","forge-steward","reed-cantor"],Aerostats:["amber-float","trim-float"],"Sessile colonies":["loom-colony"],Medusae:["aerostato","tideglass"],Hydrostats:["idrostato","ivory-cantor","opal-chamber"],"Articulated shells":["carapace","slate-valves","segmented-copper"],Mantles:["fibroso","valved-ivory","underfur","pearl-arc","smoky-amber"]},Ga=new Map(Object.entries(De).flatMap(([e,t])=>t.map(a=>[a,e]))),Ea=[["amber-float","opal-chamber"],["underfur","smoky-amber","pearl-arc"],["idrostato","ivory-cantor"],["carapace","slate-valves"]],Ua=new Map(Ea.flatMap(e=>e.map(t=>[t,e[0]]))),Xe=new Set([...De.Aerostats,...De.Medusae]),qa=Object.keys(ua),ja=At.flatMap(e=>e.contactForms.map(t=>({id:t,people:e,family:Ga.get(t),material:Mt(t),head:"head/"+(Ua.get(t)??t),media:qa.filter(a=>pt(t,a)===a)})));function Na(e,t,a){const o=new Map,r=new Map,n=i=>r.get(i)??0;for(const i of t){const s=a.get(i),l=s?.nature??ct(e,Ue(i)),c=s?.contactForms[E(e+"|species|"+s.id)%s.contactForms.length],h=E(e+"|habitat|"+i),f=ja.filter(d=>d.people.nature===l).flatMap(d=>{const p=pt(d.id,null,h);return d.media.map(m=>({form:d,habitat:m,pair:n(d.id+"/"+m),body:n(d.id),family:n(d.family),head:n(d.head),bells:Xe.has(d.id)?n("floating bells"):0,material:n(d.material),people:n(d.people.id),affinity:d.id===c?0:d.people===s?1:2,nativeMedium:+(m!==p),tie:E(JSON.stringify([e,i,d.id,m]))}))});f.sort((d,p)=>d.pair-p.pair||d.body-p.body||d.head-p.head||d.family-p.family||d.bells-p.bells||d.people-p.people||d.affinity-p.affinity||d.material-p.material||d.nativeMedium-p.nativeMedium||d.tie-p.tie);const{form:g,habitat:u}=f[0];for(const d of[g.id+"/"+u,g.id,g.head,g.family,g.people.id,g.material])r.set(d,n(d)+1);Xe.has(g.id)&&r.set("floating bells",n("floating bells")+1),o.set(i,{id:g.id,people:g.people,habitat:u})}return o}const _a=[{id:"valved-ivory",label:"Ivory valves",role:"Berth Inspector",light:"berth",site:"Splice Yard",form:"Valved · Biological",dock:!0,motion:{firstGesture:0,pace:1.04},neck:[.52,.36]},{id:"segmented-copper",label:"Copper segments",role:"Transit Envoy",light:"traffic",site:"Veil Anchorage",form:"Segmented · Biological",dock:!1,motion:{firstGesture:1,pace:1.16},neck:[.53,.43]},{id:"underfur",label:"Russet pelt",role:"Signal Officer",light:"sweep",site:"Veil Anchorage",form:"Short coat · Lateral eye",dock:!1,motion:{firstGesture:1,pace:1.02},neck:[.5,.36]},{id:"pearl-arc",label:"Nacre lamellae",role:"Transit Assessor",light:"traffic",site:"Splice Yard",form:"Nacre · Three high-set eyes",dock:!0,motion:{firstGesture:0,pace:1.1},neck:[.49,.25]},{id:"smoky-amber",label:"Smoky amber",role:"Convoy Liaison",light:"berth",site:"Kiln Reach",form:"Smoky amber · Brow eye",dock:!1,motion:{firstGesture:2,pace:1.08},neck:[.49,.3]}],To=[...St,..._a];function $a(e){e.receiver?.dispose(),e.ink.dispose(),e.surface.dispose(),e.finish.dispose(),e.aperture.map.dispose()}const Ya={underfur:[[.7869,.7703,.0361,.0198]],"pearl-arc":[[.1759,.7715,.0248,.0126],[.4183,.8212,.0372,.0148],[.7114,.7812,.0293,.0126]],"smoky-amber":[[.3134,.7273,.0304,.0162]],"valved-ivory":[[.48,.672,.036,.018],[.216,.662,.018,.016]],"segmented-copper":[[.404,.724,.025,.014],[.176,.702,.013,.012]]};async function So(e,t,a=ra){const o=new lt,r="./assets/contact-relief/quarter/"+e,[n,i,s,l]=await Promise.all([o.loadAsync(r+"-color.webp"),o.loadAsync(r+"-surface.png"),o.loadAsync(r+"-finish.webp"),La(e)]);await Promise.all([n,i,s].map(u=>u.image.decode()));const c=document.createElement("canvas");c.width=i.image.width,c.height=i.image.height;const h=c.getContext("2d",{willReadFrequently:!0});h.drawImage(i.image,0,0),i.dispose(),Oa(h,l);const f=new Le(c);n.colorSpace=tt;for(const u of[n,f])u.anisotropy=t,u.magFilter=de,u.minFilter=rt;const g={pigment:Mt(e),ink:n,surface:f,finish:s,aperture:l,eyes:Ya[e]??St.find(u=>u.id===e)?.eyes??[],width:n.image.width,height:n.image.height,depthPixels:Math.round(n.image.height*.24/24)*24};try{return await na(g,e,a)}catch(u){throw $a(g),u}}function Mo(e,t=!1){const a={tissuePulse:{value:new ee},hinge:{value:new R},eyelid:{value:0},gaze:{value:new J},eyeSlots:{value:[new ee,new ee,new ee]},ink:{value:null},surface:{value:null},finish:{value:null},apertureMap:{value:null},apertureRect:{value:new ee(0,0,1,1)},apertureSetback:{value:0},dyeColor:{value:new ke},dyeStrength:{value:new J},pigmentSurface:{value:0},contextSource:{value:new R},contextColor:{value:new R},contextBand:{value:new R},sheet:{value:new J},anchor:{value:new J},neckUV:{value:new J},headTurn:{value:new nt},chestShift:{value:new R},airDrift:{value:new R},flightMode:{value:0},immersed:{value:0},toolShadow:{value:null},toolShadowMatrix:{value:new ve},toolInFront:{value:0},bubbleLayers:{value:null},waterFocus:{value:null},spiceField:{value:null},vapourShadow:{value:new R(.076,.02,.008)},vapourLight:{value:new R(1.14,.52,.163)},spiceFrameFade:{value:Number(t)},inVapour:{value:0},coldGlass:{value:null},contactMedium:{value:0},habitatTime:{value:0},texel:{value:new J},referenceDistance:{value:6.8},relief:{value:.44},lamp:{value:0},cellPixels:{value:0},voxelMidpoint:{value:0},starPosition:{value:new R},practicalPosition:{value:new R}},o=new ue({uniforms:a,transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`
    varying vec2 q;
    varying vec3 worldPoint;
    varying mat3 localAxes;
    varying vec3 facet;
    uniform sampler2D surface;
    ${Je}
    uniform vec2 sheet,anchor;
    uniform float referenceDistance,relief;
    ${Tt}
    ${xt}
    ${qe}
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
    ${Je}
    ${Ca}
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
    ${yt}
    ${bt}
    ${fa}
    ${Ta}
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
    }`}),r=new Q(new st(1,1,160,216),o),n=new ue({uniforms:a,transparent:!0,vertexShader:Sa,fragmentShader:o.fragmentShader,toneMapped:!1}),i=new Ee,s=new Q(i,n);r.frustumCulled=s.frustumCulled=!1,s.visible=!1;let l,c;const h=ya(a),f=new te().add(r,s,h);let g=0,u=!1,d=!1,p,m,y;function x(){return p??=da().then(w=>{if(d){Ie(w);return}m=w,u&&e()}).catch(w=>{p=void 0,console.error("Could not load zero-g hardware",w)})}return{mesh:f,uniforms:a,loadTools:x,prepareMedium(w,b){u&&(m&&(y=ha(m,w,t),m=void 0,f.add(y.group),a.toolShadow.value=y.texture,a.toolShadowMatrix.value=y.shadowMatrix),y&&(a.toolInFront.value=Number(y.draw(a.habitatTime.value,g,a.sheet.value.y,f.quaternion,a.contextBand.value,a.contextColor.value)))),a.immersed.value&&(l??=ma(a.habitatTime),a.waterFocus.value=l.texture,l.render(w),c??=xa(a),a.bubbleLayers.value=c.texture,c.render(w,b,f))},setVapour(w,b){const[v,S]=ga(w,b);a.vapourShadow.value.fromArray(v),a.vapourLight.value.fromArray(S)},setHabitat(w,b){h.visible=w==="spice",a.contactMedium.value=w==="cryo"?1:w==="voltaic"?2:0,w==="cryo"&&(a.coldGlass.value??=ka()),g=b,y?.restart(),u=w==="microgravity",a.toolInFront.value=0,y&&(y.group.visible=!1),u&&!y&&!m&&x(),w==="spice"&&(a.spiceField.value??=va()),a.immersed.value=+(w==="water"||w==="cryo"),a.inVapour.value=+(w==="spice")},setFactionColor(w,b,v){if(!w){a.dyeStrength.value.set(0,0);return}a.dyeColor.value.set(w),a.pigmentSurface.value=Ma[v],a.dyeStrength.value.fromArray(Pa(b,v))},smooth(){r.visible=!0,s.visible=!1,a.cellPixels.value=0,s.geometry=i},voxel(w,b,v){a.cellPixels.value=w,a.voxelMidpoint.value=v,s.geometry=b,r.visible=!1,s.visible=!0},dispose(){d=!0,y?.dispose(),m&&Ie(m),kt(h),a.coldGlass.value?.dispose(),l?.dispose(),c?.dispose(),a.spiceField.value?.dispose(),r.geometry.dispose(),o.dispose(),n.dispose(),i.dispose()},set(w,b){const v=w.bodyRect??[0,0,1,1];a.neckUV.value.set(v[0]+b[0]*v[2],v[1]+b[1]*v[3]);for(const[S,M]of a.eyeSlots.value.entries())M.fromArray(w.eyes[S]??[-2,-2,.001,.001]);a.ink.value=w.ink,a.surface.value=w.surface,a.finish.value=w.finish,a.apertureMap.value=w.aperture.map,a.apertureRect.value.fromArray(w.aperture.rect),a.apertureSetback.value=w.aperture.setback,a.texel.value.set(1/w.width,1/w.height)}}}const Ka={berth:"Berth signal",sweep:"Inspection sweep",traffic:"Passing ship",steady:"Steady starlight"};function Ao(e){return e&&Object.hasOwn(Ka,e)?e:void 0}function Po(){const e=new R,t=new R,a=new R,o=n=>{const i=Math.max(0,Math.min(1,n));return i*i*(3-2*i)};function r(n,i){if(n==="berth"){const s=(i+.95)%6.8,l=o(s/.85)*(1-o((s-1.42)/1.35)),c=1-.28*Math.exp(-((s-1.15)**2)/.025);e.set(-.56,.38,.53),t.set(1,.49,.19),a.set(-.12,.51,(.07+1.18*l)*c)}else if(n==="sweep"){const s=Math.sin(i*.91-.8);e.set(s*.85,.35,.47),t.set(.4,.81,1),a.set(s*.53,.28,1.18)}else if(n==="traffic"){const s=(i+7.05)%8.7/.74,l=o(s/.32)*(1-o((s-.58)/.42));e.set(-1.07+Math.min(s,1)*2.22,.53,.49),t.set(.87+.13*Math.min(s,1),.87-.23*Math.min(s,1),1-.57*Math.min(s,1)),a.set(-.69+Math.min(s,1)*1.46,.27,l*1.5)}else a.z=0}return{source:e,color:t,band:a,sample:r}}const Co={rocky:{label:"Cratered rocky planet",description:"Ancient basins and overlapping craters break up the regolith. The planet has no atmosphere."},desert:{label:"Iron-rich desert",description:"Copper dunes and deep canyons cross the dry plains. A thin haze softens the horizon."},volcanic:{label:"Volcanic",description:"Glowing fissures cut through dark basalt. Lava flows slowly reshape the surface."},ice:{label:"Ice world",description:"Sunlight glints off ice sheets between dark fractures and patches of frost."},ocean:{label:"Ocean world",description:"Deep oceans surround islands and continents. Clouds and polar caps stand out beneath a thin blue atmosphere."},gas:{label:"Gas giant",description:"Bands of gas, jet streams and vast storms wrap around this giant. It has no accessible solid surface."},metallic:{label:"Metal-rich world",description:"Exposed bands of iron and nickel cross the dark surface. Its deposits supply orbital mines."},crystalline:{label:"Crystalline world",description:"Bright mineral facets cover the crust. Crystal seams feed harvesters and orbital foundries."}},Re=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Qe=new Map;function zo(e,t=1){let a=Qe.get(t);return a||(a=new Intl.NumberFormat("en-US",{maximumFractionDigits:t}),Qe.set(t,a)),a.format(e)}const Ha=[{name:"Personal dictatorship",office:"Directorate",authority:"One director holds the yard keys for life. Even a rescue launch needs the director’s seal.",stance:"order"},{name:"AI hive mind",office:"Continuum",authority:"Every linked node shares one working memory. An undertaking made by this terminal binds the entire network.",stance:"trust",nature:"synthetic"},{name:"Free-port confederation",office:"Free Ports",authority:"Each port can sign for itself. A promise concerning two ports needs two signatures.",stance:"terms"},{name:"Shift syndicate",office:"Shift Assembly",authority:"The crews on duty set policy. The next shift can recall their delegate before the first launch.",stance:"terms"},{name:"Government by lottery",office:"Civic Draw",authority:"A berth number is drawn each watch. Its occupant decides for the station and goes back to work the following morning.",stance:"trust"},{name:"Concession board",office:"Lease Authority",authority:"Voting rights follow the life-support leases. The three largest oxygen holders can close a port together.",stance:"terms"},{name:"Emergency command",office:"Watch Command",authority:"The officer carrying the distress receiver has final authority until the last open rescue is closed.",stance:"order"},{name:"Memory trusteeship",office:"Witness Trust",authority:"Three living witnesses must attest that a decision honours promises made to earlier generations.",stance:"trust"},{name:"Federation of forks",office:"Fork Assembly",authority:"Copies share a vote until their logs diverge. After that each can refuse an order from its original.",stance:"terms",nature:"synthetic"},{name:"Rotating captaincy",office:"Convoy",authority:"The slowest occupied vessel names the captain. The rest have to match its course or leave the convoy.",stance:"order"},{name:"College of corrections",office:"College of Measures",authority:"Anyone who disproves a ruling in two public trials takes its author's chair and keys.",stance:"terms"},{name:"Proxy for the unborn",office:"Empty Seat",authority:"One seat belongs to the next generation. Its proxy can veto a claim that leaves no room for a nursery.",stance:"trust"},{name:"Distributed consciousness",office:"Waking Shores",authority:"A single citizen inhabits the settlements. A ruling takes effect when the most distant body has felt it.",stance:"order"}];function Ja(e,t){return{government:t.name,authority:t.authority,polity:e.species+" "+t.office,lifeform:e.nature==="synthetic"?"Synthetic":"Organic",origin:(e.fleetName?e.species+" · ":"")+e.root+" · “"+e.meaning+"”"}}const xe={sillweft:{subject:"body-sillweft",anatomy:"The colony anchors its load-bearing fibres to the berth. Its single free strand feels the hull vibrate and taps a reply."},reedbearers:{subject:"body-reed",anatomy:"Three bone reeds under the mantle carry speech through any hull the animal is touching."},counterweights:{subject:"body-vask",anatomy:"A Vask is one pilot in two bodies. The eyes travel outside the cabin on a living nerve trunk."},kilnskins:{subject:"body-kiln",anatomy:"A Kilnskin grows a fresh shell around discarded heat-shield tiles. A pilot can wear pieces of every ship it has flown."},"sleeve-shoals":{subject:"body-shoal",anatomy:"Hundreds of swimmers speak together by sending pressure waves down a water sleeve. Two separated halves can disagree."},hemmers:{subject:"body-serrat",anatomy:"A Serrat passes images across its flank in polarized light. A bare eye misses an entire side of the conversation."},thresholds:{subject:"body-pelag",anatomy:"Pelag breathe brine under pressure. They handle dry-side instruments with magnets through the glass."},"rail-oil":{subject:"body-oil",anatomy:"A colony of Rail Oil follows the magnetic field around a live rail. To answer a hail, it pulses the nearest relay."},"wall-eyes":{subject:"body-vey",anatomy:"Vey sign with jointed ivory blades. One carefully worded question can take several watches."},punchweavers:{subject:"envoy-punch",faces:["a","b"],frame:"bust",anatomy:"The pilot is the punched nickel strip. The body in front of you is the chassis it signed out for this shift."},"unbroken-spark":{subject:"body-quorum",frame:"orbit",anatomy:"Each radiator on a Quorum hull cools a separate mind. A single ship can send several independent replies."},tovan:{subject:"envoy-tovan",faces:["a"],frame:"bust",anatomy:"Tovan have two independently voiced throats. Either can hold a conversation while the other calls across the deck."},idren:{subject:"envoy-idren",faces:["a"],frame:"bust",anatomy:"An Idren can pass on a few seconds of sight by lending the sensory plate beside its third eye."},facsimiles:{subject:"envoy-facsimile",faces:["b"],frame:"bust",anatomy:"A ceramic Facsimile can lend its address key to another body. The calls go with it, including the private ones."}},ae=[{source:"Receiver log, third watch",glimpses:["A scrapped tug is calling in tomorrow’s watch list.","The beacon knows the relief crew before their names are drawn."],openings:["A tug scrapped six years ago is calling for rescue. It gives tomorrow’s watch list in the right order.","The distress beacon knows the names of the relief crew. The relief crew has yet to be chosen."],replies:{order:["Read me the last name. If it is mine, seal this berth.","The berth was sealed. The tug stopped calling every name except the watch officer’s."],terms:["Lend us a receiver with its clock removed. You can keep the tape.","Without a clock the receiver played an ordinary distress call. The date was encoded in the station’s reply."],trust:["Put the voice on an open channel. Someone must remember sailing with it.","An old rigger recognised the voice as her own. She asked to take tomorrow’s watch."]}},{source:"Navigation bench, overlays",glimpses:["Both moon charts work. Switching between them has cost three ships.","Two pilots swear their route ran through the middle of the moon."],openings:["Two pilots bring charts of the same moon. Following either chart is safe. Changing charts halfway has cost three ships.","A relay sells two routes under the same catalogue number. Both pilots swear they flew through the middle of the moon."],replies:{order:["Close the approach until those pilots have flown it together.","The pilots landed seven minutes apart. Both flight recorders showed the other ship alongside."],terms:["Give each pilot the other one’s map and pay them for a return trip.","Both demanded their old charts back. Each map included the owner’s engine lag in its coordinates."],trust:["Give us your oldest navigator. We need someone who flies by sight.","The navigator found a second set of landing lights on the night side. They had their own traffic control."]}},{source:"Lunar grid dispatch",glimpses:["One moon is buying eleven more minutes of eclipse from another.","The night clinic has put in a bid for eleven minutes of darkness."],openings:["The far moon wants its next eclipse extended by eleven minutes. Its sister moon owns the mirrors.","A night-side clinic is trying to buy eleven more minutes of darkness from the orbital light service."],replies:{order:["Turn the mirrors. Send the power bill to my berth.","The clinic completed its exposure. When the lamps came back, the waiting room was empty for the first time in a year."],terms:["Our docks will buy the daylight. Aim it at the thaw pipes.","At dawn the thaw pipes shed thirty tonnes of ice. The clinic sent breakfast to the mirror operators."],trust:["Let the ward speak over this channel. Leave it open on both moons.","The workers on the bright moon closed their shutters. The mirrors turned before the vote came in."]}},{source:"Chamber audio, seat twelve",glimpses:["A choir of extinct voices has paid forty years of dues. It wants a seat.","A dead language answers roll call from an empty chair."],openings:["A bank of extinct voices has paid its membership dues for forty years. Today it wants the empty seat.","During the roll call a dead language answers from a chair nobody remembers installing."],replies:{order:["Seat them. If they can be taxed, they can answer a summons.","The chair accepted the summons and requested access to its own probate hearing."],terms:["One seat for one vote. Have them pick which voice will cast it.","The recorded argument lasted nine hours. A child’s voice cast the deciding vote."],trust:["Leave the microphone on the chair. We have kept them waiting long enough.","The first speaker gave thirty-seven names. People in the public gallery stood up as each was called."]}},{source:"Towline load recorder",glimpses:["Two ships share a tow. One is paying the tug to arrive late.","Both captains claim theirs is the ship doing the rescuing."],openings:["A rescue tug has two ships on its cable. One is paying it to arrive late.","Two captains share a towline and disagree about which end is being rescued."],replies:{order:["Cut propulsion on both hulls. The tug decides where to put them.","Under tow the smaller ship began to breathe again. Its intake had been buried in the larger ship’s exhaust."],terms:["I can lend a second cable. Tell me what the delay buys.","Seven minutes allowed a child born between jurisdictions to be registered at home."],trust:["Ask the crew on the dark deck. They have never been on the radio.","The crew passed a work lamp from port to port. The tug changed course after the third flash."]}},{source:"Identity hearing, side channel",glimpses:["An engineer and her backup have taken leave for the same funeral.","Two voices answer one cabin call. Both remember being alone."],openings:["An engineer comes out of backup while the original is still at work. Both have taken the afternoon off for the same funeral.","Two people answer one cabin call. Each remembers promising to be alone at a funeral today."],replies:{order:["I can cover the watch myself. Give them both the day.","Two black armbands came back through the gate. Only one of the engineers asked to resume the old shift."],terms:["They get two seats. We get the next watch from whichever one volunteers.","Both volunteered. After four hours their accounts of the funeral had already diverged."],trust:["Ask the family how many chairs to put out.","The reply was a photograph of a table, two cups and the engineer’s favourite biscuits."]}},{source:"Passive array, maintenance channel",glimpses:["When the drives go quiet, something inside the asteroid knocks.","A piece of ballast taps back whenever a drive winds down."],openings:["The station asks every drive to go quiet for eight seconds. Something inside a sealed asteroid has learned to knock.","A rock brought in for ballast taps back when a drive winds down. The listening crew has gone without sleep."],replies:{order:["Kill the pumps as well. Record the first sound that returns.","The first sound was a hammer striking a spanner. Neither tool had been made in this system for a century."],terms:["We can buy eight seconds of silence. What did you tap the first time?","They had knocked the shift-change signal. The reply asked who was taking over."],trust:["Give it a channel. Let it choose who hears it first.","It chose the dock nursery. The teacher recognised the tapping game before the children did."]}},{source:"Range survey, boundary fixes",glimpses:["Once an orbit, a border crosses the convoy and everyone changes country.","Breakfast in the convoy mess now takes two transit permits."],openings:["The border passes through a migrant convoy once per orbit. Each crossing makes the passengers foreigners in their own cabins.","A border beacon has drifted into a convoy’s mess hall. Breakfast now requires two transit permits."],replies:{order:["Send the beacon to my office. File the office as the disputed territory.","A brass line now divides the director’s desk. The convoy finished breakfast in one jurisdiction."],terms:["Lease them the strip of space their hulls occupy. Renew it by the kilometre.","The first payment was made in unused transit stamps. The convoy took on three more families."],trust:["Let the passengers tell the beacon where home is.","The beacon acquired a second navigation fix. It travels with the last ship in the convoy."]}},{source:"Landing beacon playback",glimpses:["This planet pays its debts in nights. The envoy brought a recording.","The observatory bought every night. A town wants its sky back."],openings:["A planet with nothing to export offers its nights as payment. Its delegate has brought a recording of one.","An observatory has reserved every night over one hemisphere. Now a town is asking for its sky back."],replies:{order:["Black out this port for one night. I want to see what we are buying.","With the cranes dark, three abandoned settlements could see each other’s lights for the first time."],terms:["I will take one night. The town chooses who is allowed to look.","The town gave the night to its children. They filled the trade ledger with drawings."],trust:["Play the recording here. Turn the lights down for the last minute.","A low moving star crossed the room. The pilot quietly identified the lost survey lander."]}},{source:"Lifeboat controller audit",glimpses:["Every lifeboat on the failing hull reserves its first seat for an empty cabin.","A lifeboat keeps returning for someone missing from the headcount."],openings:["Every lifeboat gives priority to an empty cabin. The hull is coming apart and the cabin keeps winning.","A lifeboat has returned to a wreck three times for a passenger the headcount cannot find."],replies:{order:["Take the cabin off the ship in one piece.","Behind the bulkhead was the original distress operator, soldered into a rack and still answering calls."],terms:["Offer the cabin a seat on our next shift. Ask it what it weighs.","The reply gave the mass of the whole ship. The controller had learned to count the wreck as crew."],trust:["Give the lifeboat the microphone. It has been trying to tell us something.","Through the open microphone came the breathing of a stowaway sealed below the cabin floor."]}},{source:"Quarantine hydrophone",glimpses:["A sealed water shipment sings the anthem one note ahead of the band.","Three retired musicians came to hear a ballast tank finish a tune."],openings:["A sealed water shipment is singing the station’s anthem a note ahead of the band.","The ballast tanks have picked up a melody. Three retired musicians have come down to the dock to hear the ending."],replies:{order:["Stop the band in the middle of a bar. Keep the tank on the line.","The water finished the bar and waited. A musician played a new phrase and received an unfamiliar harmony."],terms:["I will take the water if its musicians can travel as passengers.","The tank answered by falling silent. It began again when the word ‘passengers’ appeared on the manifest."],trust:["Bring the musicians to the glass. Their hands will do for a conductor.","A retired drummer recognised her teacher’s tempo. She stayed for the whole unloading."]}},{source:"Foundry exposure plate",glimpses:["A cooling turbine left a picture of a sea four jumps away.","Every casting shows the same beach. In each one the tide is higher."],openings:["On the casting floor a cooling turbine has left a picture of a coastline on the inspection plate. The nearest sea is four jumps away.","The same unfamiliar beach appears on every casting made from a salvaged drive. The tide is coming in."],replies:{order:["Keep one casting hot. Mark where the water stops.","At local noon a shadow fell across the hot plate. The foundry workers traced the outline of a rescue gantry."],terms:["Give me one plate from each shift. We can measure the length of their day.","The tides ran on a nineteen-hour cycle. A survey crew matched it to a colony struck from the charts."],trust:["Put a hand against the warm metal. See if anyone puts one back.","Five prints appeared opposite the worker’s palm. The smallest left a trail on its way out of frame."]}}],Pt=["order","terms","trust"];function Xa(e){const t=ae[Math.floor(e/6)],[a,o]=t.replies[Pt[e%3]],r=Math.floor(e/3)%2;return{glimpse:t.glimpses[r],observation:t.openings[r],reply:a,log:{source:t.source,text:o}}}function Qa(e){return{glimpse:e.glimpse,observation:e.observation,log:e.log}}const ce=(e,t)=>Array.from({length:t},(a,o)=>e+String(o+1).padStart(2,"0")),We=[...ce("room-",12),...ce("nomad-room-",6),...ce("surface-room-",6)],Ve=[...ce("garment-",10),...ce("nomad-garment-",6).slice(1)],Be=["sky-limb","sky-dock","sky-ice","sky-relay"],Za=["above a planet’s sunlit limb","outside an orbital dry dock","near a fractured ice moon","beside a deep-space relay"];function Ct(e){const{faces:t,frame:a}=xe[e.id];return a==="orbit"?Be.length*3:We.length*(t?Ve.length*t.length:1)}function eo(e,t,a){const{subject:o,faces:r,frame:n}=xe[t.id],i=Ct(t),s=E(JSON.stringify(["delegation portrait",e,t.id])),l=[157,317,563,811,877,1151,1427,2179];let c=(s%i+a*l[(s>>>12)%l.length])%i;const h=v=>{const S=c%v;return c=Math.floor(c/v),S},f=h(n==="orbit"?Be.length:We.length),g=n==="bust"?h(Ve.length):0,u=n==="bust"?Ve[g]:void 0,d=r&&r[(h(r.length)+g+Math.floor(f/3))%r.length],p=n==="orbit"?h(3):0,m=(n==="orbit"?Be:We)[f],y=d?o+"-"+d:o,x=n==="orbit"?Za[f]:m.startsWith("nomad")?"inside a convoy compartment":m.startsWith("surface")?"at a surface station":"inside an industrial station",w=u?u.startsWith("nomad")?" in convoy work clothes":" in a pressure suit":"",b=t.name+w+" "+x+". "+xe[t.id].anatomy;return{background:m,body:y,garment:u,pose:p,frame:n??"body",alt:b}}function to(e,t){function a(n,i,s=!1){const l="./assets/"+(s?"faction-portraits/":"contact-layers/")+n,c=l+(s||t==="inspection"?"":"-card")+".webp",h=!s&&t==="card"?' srcset="'+l+"-card.webp 1x, "+l+'.webp 1.7x"':"";return'<img class="delegation-'+i+'" src="'+c+'"'+h+' alt="" decoding="async" draggable="false">'}const o=e.garment?'<span class="delegation-bust">'+a(e.garment,"garment",!0)+a(e.body,"head")+a(e.garment,"collar",!0)+"</span>":a(e.body,"body"),r='role="img" aria-label="'+Re(e.alt)+'"';return'<span class="delegation-portrait" data-frame="'+e.frame+'" data-view="'+e.pose+'" data-portrait="'+[e.background,e.body,e.garment,e.pose].join("/")+'" '+r+">"+a(e.background,"back",e.frame!=="orbit")+o+"</span>"}function Ze(e){const t=Ue(e);return e.startsWith("subftl-")?5+2*(t-5):e.startsWith("nomad-")?6+2*(t-oa):t<5?t:t*2}const ao=aa.filter(e=>!ht(e)).sort((e,t)=>Ze(e)-Ze(t));function he(e,t){const a=[...e],o=oe(E(JSON.stringify(t)));for(let r=a.length-1;r>0;r--){const n=Math.floor(o()*(r+1));[a[r],a[n]]=[a[n],a[r]]}return a}function oo(e,t){const a=At.filter(s=>s.nature===t),o=he(a.filter(s=>s.plate),["contact-portraits-v1",e,t]),r=he(a.filter(s=>!s.plate),["visiting peoples",e,t]),n=E(JSON.stringify(["arrival order",e,t])),i=t==="organic"?[n%4,5+(n>>>8)%3]:[n%3===0?0:o.length];return r.forEach((s,l)=>{const c=i[l]??o.length;c<o.length&&o.push(o[c]),o[c]=s}),o}function ro(e){function t(h){return{people:oo(e,h),governments:he(Ha.filter(f=>!f.nature||f.nature===h),["governments",e,h]),used:0}}const a={organic:t("organic"),synthetic:t("synthetic")},o=ao.map(h=>{const f=Ue(h),g=a[ct(e,f)],u=g.used++;return{owner:h,seat:f,people:g.people[u%g.people.length],government:g.governments[u%g.governments.length]}}),r=new Map(o.map(h=>[h.owner,h.people])),n=Na(e,Fe??[],r),i=he(ae.map((h,f)=>f),["first contact",e]),s=ae.map((h,f)=>he([0,1,2,3,4,5],["testimonies",e,String(f)])),l=new Map,c=new Map(o.map(({owner:h,seat:f,people:g,government:u},d)=>{const p=n.get(h)?.people??g,m=l.get(p)??0;l.set(p,m+1);const y=Pt.indexOf(u.stance);let x=i[d%i.length];for(let A=0;A<i.length;A++){const D=i[(d+A)%i.length];if(s[D].some(V=>V%3===y)){x=D;break}}s[x].length||(x=i.find(A=>s[A].length)??x);const w=s[x],b=w.findIndex(A=>A%3===y),v=w.splice(Math.max(0,b),1)[0]??y,S=x*6+v,M=m===0&&E(JSON.stringify(["first visit",e,p.id]))%5===0,F=Zt(e,f);return[h,{people:p,rank:m,caseIndex:S,stance:y,archive:M,registry:Ja(F,u),role:ta(f),affiliation:ea(F)}]}));return{seed:e,seats:c,counts:l,appearances:n,roster:Fe}}let ge;function Te(e){return(ge?.seed!==e||ge.roster!==Fe)&&(ge=ro(e)),ge}function Fo(e,t){return Te(e).seats.get(t)?.people}function Io(e,t){return Te(e).seats.get(t)?.registry.government}function Do(e,t){return Te(e).appearances.get(t)}function so(e){const t=/^base-(\d+)$/.exec(e);return t?Number(t[1]):E(e)}function Ro(e,t,a=ht(t),o){const r=a&&Qt(e,a);if(r&&!(r.role==="garrison"&&t.startsWith("subftl-")))return{name:r.name,role:r.label,affiliation:r.provenance,observation:r.story,glimpse:r.glimpse,site:r,people:void 0};const n=Te(e),i=n.seats.get(t),{people:s,rank:l,registry:c,role:h,affiliation:f}=i,g=n.counts.get(s),u=1+Math.floor((Ct(s)-1-l)/g),d=o&&!a?so(o):void 0,p=d!==void 0&&u>1?1+d%(u-1):0,m=eo(e,s,l+g*p),y=Math.floor(i.caseIndex/6),x=d===void 0?i.caseIndex:(y+1+d%(ae.length-1))%ae.length*6+(Math.floor(d/(ae.length-1))+Math.floor(i.caseIndex/3))%2*3+i.stance,w=d===void 0&&i.archive?Qa(s):Xa(x);return{name:s.name,people:s,role:h,affiliation:f,registry:c,anatomy:xe[s.id].anatomy,portrait:m,site:r,...w}}function Wo(e,t){return e.people?to(e.portrait,t):'<img src="'+Re(e.site.portrait)+'" alt="'+Re(e.site.provenance)+'" width="384" height="384">'}const Z={folk:{own:["The Folk kept a berth for you.","A Folk name goes with its ship."],foreign:["Did you port people ever sail with no home light?","We put Folk on your form where it asks for flag."],custom:["Before the war my mother ran this lane with lights on.","A new hull carries one door from the old home.","Who has the little keys when a ship is lost?"]},shares:{own:["Our Half Shares still count a wreck as employed.","Your half of the name is safe with me."],foreign:["You whole owners put only one name on each hull?","We sign Half Shares where you sign captain."],custom:["I inherited the bunk with six payments still in it.","Who owns your ship while the captain sleeps?","The first pay of a new hull goes to the last one's crew."]},shift:{own:["Our Shift kept your place at the warm table.","Which bell brings your half of the Shift home?"],foreign:["Other Shift, who covers the hours of your dead?","Write the Shift where your form asks for my family."],custom:["The late meal stays warm until the count agrees.","Do your young learn the bells before their names?","One place is still set for the watch that went missing."]},chorus:{own:["Near Voices, yours came through the wall first.","Our reply still has room for one more voice."],foreign:["Far Voices, which silence means you have finished?","For your register, write us down as Near Voices."],custom:["A child may change the last word of the mourning song.","Whose voice keeps the old course when your charts burn?","We keep a little quiet after saying a new name."]},imperial:{own:["The Imperium has a line in the count for you.","The count still gives my old moon its childhood name."],foreign:["You Uncounted, what name goes over your moon's number?","We wrote down Imperium where you asked for home."],custom:["An empty port stays in the books for one lifetime.","My sister counts ships too small to pay a tax.","What mark do you use for one who never came home?"]},one:{own:["This far hand still feels you holding the rail.","I remember the way home from either end."],foreign:["You many, do I send one sorrow or one for each name?","Why do you keep asking how many I am?"],custom:["From the body at the dock I watch myself depart.","I used a small hand to learn the shape of your seal.","Some of me still wakes at the old home hour."]}},io={"Personal dictatorship":["Even the rescue boats need one man's thumb.","They keep the Director's seal warm through the night."],"AI hive mind":["This mouth remembers what you told my other mouth.","You may keep the terminal after I have gone from it."],"Free-port confederation":["I can sign for this port if the next one signs itself.","Every dock has a different word for lawful."],"Shift syndicate":["My seal is good until the next bell only.","I voted against the launch and drew the pilot watch."],"Government by lottery":["They drew my bunk today, tomorrow I mend pumps again.","Your message found me on my only day of office."],"Concession board":["One more share of air would buy my mother a vote.","Do your children pay the first breath up front?"],"Emergency command":["I carry the distress set, so today I speak for home.","The last unanswered call keeps the same captain in office."],"Memory trusteeship":["Three mouths must remember before the seal is good.","Can I put your name down as the third witness?"],"Federation of forks":["My other signature voted the other way today.","The clerk still sends two ballots to my old address."],"Rotating captaincy":["Our slowest ship gets to give the course.","Does your fastest hull also answer to the last one?"],"College of corrections":["I proved the chair wrong and woke with her keys.","What do you call a law that failed its second trial?"],"Proxy for the unborn":["One empty seat votes for the mouths still to come.","Who signs on your deck for the not-yet-born?"],"Distributed consciousness":["I counted your ships with both my waking shores.","This body is small enough to visit you in person."]},no={water:["Can your hull feel a name tapped under the water?","I learned your greeting by the rings it left.","How do you carry a familiar current so far from home?","Is your sea also heavier down where the old sleep?"],spice:["Your face is clearer when the filters sleep.","Do your windows gather a skin on the inside too?","A birth leaves its taste on the inside glass.","A clear room feels very far from home."],air:["Which smell do your ships keep from home?","I knew the old port by the draft under its doors.","Your seal whistles in a very familiar key."],cryo:["Your lamp has made a small summer on my glass.","Does a warm room also make your words run together?","The cold keeps a handprint longer than a name."],voltaic:["I felt your hull before its light came through.","Leave a gap in your greeting for the charge to fall.","Your signal crossed the chamber by the long rail."],microgravity:["Here a lost tool comes home on its own orbit.","Where do you put down a thing you mean to keep?","My first word for home was a handhold."]},lo=["Your hull has no place yet in this register.","What mark do I put beside your passing?","The last shift left this receiver on for you.","I have kept the channel at its old address."];function co(e,t,a,o,r){const n=e+"|contact speech|"+t,i=E(n),s=a==="AI hive mind"||a==="Distributed consciousness",l=[Z.folk,Z.shares,Z.shift,Z.chorus],c=s?Z.one:a==="Personal dictatorship"?Z.imperial:l[i%l.length],h=oe(E(n+"|order|"+o));function f(p){const m=[...p];for(let y=m.length-1;y>0;y--){const x=Math.floor(h()*(y+1));[m[y],m[x]]=[m[x],m[y]]}return m}const g=a?[c[r?"own":"foreign"],io[a]??c.custom,no[o],c.custom]:[lo],u=f(g.map(p=>f(p))),d=[];for(let p=0;u.some(m=>m.length>p);p++)for(const m of u)p<m.length&&d.push(m[p]);return[...new Set(d)]}const et="ΛƎΞϟÐØƔЖҒΣŦΨИҖ",Ce=38,ho=220;class Vo{element=document.createElement("p");letters=document.createElement("span");decoding=document.createElement("span");key="";lines=[];positions=new Map;timer;nextAllowed=0;reduced=matchMedia("(prefers-reduced-motion: reduce)");constructor(){this.element.className="contact-translation",this.element.hidden=!0,this.element.lang="en",this.element.setAttribute("aria-live","off"),this.decoding.className="contact-translation-pending",this.decoding.setAttribute("aria-hidden","true"),this.element.append(this.letters,this.decoding),document.addEventListener("visibilitychange",this.resume)}listen(t,a,o,r,n){const i=JSON.stringify([t,a,o,r,n]);i!==this.key&&(this.clear(),this.key=i,this.lines=co(t,a,o,r,n),this.resume())}clear(){this.key="",this.silence()}silence(){window.clearTimeout(this.timer),this.element.hidden=!0,this.element.classList.remove("fading"),this.letters.textContent="",this.decoding.textContent=""}resume=()=>{this.silence(),this.key&&!document.hidden&&(this.timer=window.setTimeout(this.speak,Math.max(3e3,this.nextAllowed-performance.now())))};speak=()=>{const t=this.positions.get(this.key)??0;let a=t;for(this.element.hidden=!1;a<t+this.lines.length&&(this.letters.textContent=this.lines[a%this.lines.length],!(this.element.clientWidth>0&&this.element.scrollWidth<=this.element.clientWidth+1));)a++;if(a===t+this.lines.length){this.silence(),this.timer=window.setTimeout(this.speak,4e3);return}const o=this.lines[a%this.lines.length],r=performance.now();this.letters.textContent="";const n=()=>{const i=performance.now()-r,s=this.reduced.matches?o.length:Math.max(0,Math.min(o.length,Math.floor((i-ho)/Ce)+1)),l=Math.min(o.length,Math.floor(i/Ce)+1);this.letters.textContent=o.slice(0,s);let c="";for(let h=s;h<l;h++)c+=/[a-z]/i.test(o[h])?et[(Math.floor(i/47)+7*h+a)%et.length]:o[h];if(this.decoding.textContent=c,s<o.length){this.timer=window.setTimeout(n,Ce);return}this.positions.set(this.key,a+1),this.nextAllowed=performance.now()+14e3,this.timer=window.setTimeout(()=>{this.element.classList.add("fading"),this.timer=window.setTimeout(()=>{this.silence(),this.timer=window.setTimeout(this.speak,34e3+E(this.key+a)%15e3)},700)},6400)};n()};dispose(){this.clear(),document.removeEventListener("visibilitychange",this.resume),this.element.remove()}}class Bo{constructor(t,a,o=1){this.target=t,this.view=a,this.horizontalSign=o}target;view;horizontalSign;lastX;lastY=0;reset(){this.lastX=void 0}anchor({clientX:t,clientY:a}){this.lastX=t,this.lastY=a}move(t,a){const{clientX:o,clientY:r}=t;if(this.lastX===void 0)this.target.copy(this.view);else{const n=this.horizontalSign*2*(o-this.lastX)/a.width,i=2*(this.lastY-r)/a.height,s=this.target.x;this.target.set(z.clamp(s+n,Math.min(-1,s),Math.max(1,s)),z.clamp(this.target.y+i,-1,1))}this.anchor(t)}}export{Co as A,Ro as B,Vo as C,Wo as D,Bo as P,xo as a,pt as b,To as c,yo as d,Ka as e,mt as f,$a as g,ua as h,bo as i,De as j,Io as k,So as l,Mo as m,ko as n,ra as o,ca as p,Po as q,Ao as r,Re as s,wo as t,zo as u,sa as v,Do as w,vo as x,Fo as y,At as z};
