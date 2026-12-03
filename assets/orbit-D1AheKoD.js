import{aC as $,aD as G,aE as me,aF as he,aG as ge,aH as ve,aI as we,an as xe,ax as ye}from"./stellarLight-BRapG5jQ.js";import{G as Q,c as Y,a3 as ne,Z as be,as as Me,o as se,P as Se,V as h,d as ze,J as Ce,M as W,S as re,D as Ae,U as Re,a2 as De,ah as ee,O as Fe,C as te,i as Ve,F as oe,x as Ue,ag as Le,Q as _,b as Te,k as Ee}from"./three-BZC_FXkH.js";import{r as Pe}from"./modelUrl-CO1mQgoA.js";import{b0 as ae}from"./ftlCargo-CF3xbXC4.js";async function Qe(e,o,l){const i=new Map;async function t(a){const n=await fetch(new URL(G.maps[a],e),{signal:o});if(!n.ok)throw Error(n.status+" "+a);const d=await createImageBitmap(await n.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}),y=new ne(d);y.flipY=!1,y.colorSpace=a==="ship"?be:Me,y.anisotropy=4,y.needsUpdate=!0,i.set(a,y)}const c=new Q,u=[];let r;try{const a=await Promise.allSettled([$(new URL(G.scouts.freighter,e).href,o),$(new URL(G.scouts.builder,e).href,o),Promise.allSettled(["ship","shipNormal","shipOrm"].map(t)).then(n=>{for(const d of n)if(d.status==="rejected")throw d.reason})]);for(const n of a)if(n.status==="rejected")throw n.reason;o.throwIfAborted(),r=me("ship",n=>i.get(n));for(const n of[a[0],a[1]]){if(n.status!=="fulfilled")throw n.reason;const d=new Map;for(const[y,C]of he(n.value)){const[M,F]=y.split("."),[,A,T]=M.split("-");if(l&&T!==l)continue;let g=d.get(M);if(!g){const V=G.models[M];if(!("engine"in V))throw Error("No engine mount on "+M);g=new Q,g.name=M,g.userData={role:A,owner:T,engines:V.engine,stern:V.engine[0]},d.set(M,g),c.add(g)}const s=ge(C);u.push(s);const f=new Y(s,r);f.name=F,f.userData.payload=F.startsWith("load"),g.add(f)}}return c}catch(a){for(const n of u)n.dispose();r?.dispose();for(const n of i.values())n.dispose(),n.image.close();throw a}}async function Oe(e,o){const l=await fetch(e,{signal:o});if(!l.ok)throw Error("Cinematic asset unavailable: "+e);return l}function ie(e){const o=new Set,l=new Set,i=new Set;e.traverse(t=>{if(t instanceof se&&t.dispose(),t instanceof Y||t instanceof Se){o.add(t.geometry);for(const c of Array.isArray(t.material)?t.material:[t.material])l.add(c)}});for(const t of l){for(const c of Object.values(t))c instanceof ne&&i.add(c);t.dispose()}for(const t of o)t.dispose();for(const t of i)t.dispose(),typeof ImageBitmap<"u"&&t.source.data instanceof ImageBitmap&&t.source.data.close()}async function We(e,o){const l=await Oe(e,o),i=new ve().setMeshoptDecoder(we),{scene:t}=await i.parseAsync(await l.arrayBuffer(),new URL(".",e).href);return o.aborted&&(ie(t),o.throwIfAborted()),t}function le(e,o,l,i){const t=e.dot(l);if(t<=0)return 1;const c=e.lengthSq(),u=Math.asin(Math.min(1,o/Math.sqrt(c))),r=Math.sqrt(Math.max(0,c-t*t));return xe(i,u,Math.atan2(r,t))}function Xe(e,o,l,i,t){e.updateWorldMatrix(!0,!0);const c=new h,u=new Set;e.traverseVisible(r=>{if(!(r instanceof Y))return;const a=r.geometry.getAttribute("position"),n=new Uint8Array(a.count);for(let d=0;d<n.length;d++)c.fromBufferAttribute(a,d).applyMatrix4(r.matrixWorld),c.subVectors(o,c),n[d]=Math.round(255*le(c,l,i,t));r.geometry.setAttribute("solarExposure",new ze(n,1,!0));for(const d of Array.isArray(r.material)?r.material:[r.material])d instanceof Ce&&u.add(d)});for(const r of u)r.onBeforeCompile=a=>{a.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),a.fragmentShader=`varying float vSolarExposure;
`+a.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},r.needsUpdate=!0}function _e(e,o,l){const{planet:i,lens:t}=o,c=Math.max(o.gateDepth+24,52),u=.49+.095*Math.sin(e.orbit.node),a=new h(0,u*t*c,-c).clone().sub(i),n=a.length(),d=-e.side*(.18+.095*Math.sin(e.orbit.anomaly)),y=-(a.x+d*a.y)/(a.z-u*t*a.y),C=new h(1,d-u*t*y,y).normalize();a.normalize();const M=a.clone().cross(C).normalize(),F=n*.07,A=n*.022;function T(s,f,V,E){const U=n+f*F;return E.copy(i).addScaledVector(a,U*Math.cos(s)).addScaledVector(C,U*Math.sin(s)).addScaledVector(M,V*A)}function g(s){const f=s*t*l,V=n*(a.x+f*a.z),E=n*(C.x+f*C.z),U=Math.atan2(E,V),R=Math.acos(W.clamp(-(i.x+f*i.z)/Math.hypot(V,E),-1,1)),v=S=>Math.atan2(Math.sin(S),Math.cos(S)),m=v(U-R),w=v(U+R);return Math.abs(m)<Math.abs(w)?m:w}return{center:i,radius:n,radial:a,tangent:C,pole:M,width:F,thickness:A,depth:c,point:T,nearAngle:g}}const ce=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function ke(e){return new re({uniforms:e,toneMapped:!1,side:Ae,vertexShader:ce+`
      void main(){vec3 p=mat3(instanceMatrix)*position/length(instanceMatrix[0].xyz);
        shadowCoordinate(p);gl_Position=vec4(2.*shadowUv-1.,2.*receiverZ-1.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}"})}function Ie(e,o,l){return new re({uniforms:e,vertexColors:o,defines:{...o&&{RESOLVED_ROCK:1},...l&&{DRIFTING_ROCK:1}},vertexShader:ce+`
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying float sky,occultation;
      varying vec3 shineDir, dustDir;
      attribute float sunExposure;
      uniform vec3 planet,beltPole;
      #ifdef DRIFTING_ROCK
        uniform float flightSeconds;
        vec3 turn(vec3 p,vec3 axis,float angle){
          float s=sin(angle),c=cos(angle);
          return c*p+s*cross(axis,p)+(1.-c)*axis*dot(axis,p);
        }
      #endif
      void main(){
        mat3 rotation=mat3(instanceMatrix)/length(instanceMatrix[0].xyz);
        vec3 world=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 original=rotation;
        #ifdef DRIFTING_ROCK
          // A slow rotation about the incident star ray keeps the cached topographic shadow exact.
          float spin=flightSeconds*(.0028+.0036*instanceColor.g)*(instanceColor.r>.5?1.:-1.);
          vec3 center=instanceMatrix[3].xyz;
          float a=.021*(sin(flightSeconds*(.009+.004*instanceColor.b)+instanceColor.r*6.28)-sin(instanceColor.r*6.28));
          world=planet+turn(center-planet,beltPole,a)+turn(world-center,sun,spin);
          rotation=mat3(turn(rotation[0],sun,spin),turn(rotation[1],sun,spin),turn(rotation[2],sun,spin));
        #endif
        surface=position;localNormal=normal;coat=instanceColor;
        lightLocal=transpose(rotation)*sun;viewLocal=transpose(rotation)*(cameraPosition-world);
        shineDir=transpose(rotation)*normalize(planet-world);
        vec3 sheet=dot(instanceMatrix[3].xyz-planet,beltPole)>0.?-beltPole:beltPole;
        dustDir=transpose(rotation)*normalize(sheet+.22*sun);
        occultation=sunExposure;sky=1.;
        #ifdef RESOLVED_ROCK
          sky=color.a;
          localNormal=normalize(mix(normal,color.rgb*2.-1.,.32));
          shadowCoordinate(original*position);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      ${ye}
      uniform sampler3D grain;
      uniform sampler2D rockShadow;
      uniform vec3 starlight;
      uniform float shadowPixel;
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying vec2 shadowUv;
      varying float receiverZ,sky,occultation;
      varying vec3 shineDir,dustDir;
      float depthTest(vec2 uv,float depth){return step(depth,texture2D(rockShadow,uv).r);}
      void main(){
        vec3 n=normalize(localNormal), l=normalize(lightLocal);
        vec3 albedo=mix(vec3(.115,.098,.087),vec3(.52,.47,.39),coat.r);
        albedo=mix(albedo,vec3(.25,.275,.286),coat.g*.55);
        float ao=1.,visibility=1.;
        #ifdef RESOLVED_ROCK
          vec3 p=surface+coat.b*7.3;
          vec2 bed=texture(grain,p*.71).rg;
          vec2 chips=texture(grain,p*3.8+bed.r*.24).rg;
          vec2 grit=texture(grain,p*19.).rg;
          // Folded mineral seams are broken by impact fractures. The same
          // object-space height field supplies the pits, raised lips and normals.
          float seam=abs(sin(9.*dot(p,vec3(.83,-.36,.42))+6.*bed.r+2.2*chips.r));
          float fissure=1.-smoothstep(.035,.18,seam);
          float ridge=1.-smoothstep(.03,.20,abs(seam-.23));
          float pits=smoothstep(.48,.76,chips.g)*smoothstep(.38,.65,grit.r);
          float h=.048*bed.r+.014*chips.g+.0024*grit.r+.004*ridge-.005*fissure-.004*pits;
          vec3 dx=dFdx(surface),dy=dFdy(surface),rx=cross(dy,n),ry=cross(n,dx);
          float det=dot(dx,rx);
          n=normalize(abs(det)*n-sign(det)*(dFdx(h)*rx+dFdy(h)*ry));
          ao=clamp(.94+.13*bed.g-.17*fissure-.25*pits,.50,1.);
          albedo*=.33+.95*bed.r+.36*grit.r+.13*ridge-.12*fissure;
          float depth=receiverZ-max(.0028,.010*(1.-max(0.,dot(normalize(localNormal),l))));
          vec2 px=vec2(shadowPixel*.75,0.);
          visibility=.25*(depthTest(shadowUv+px.xy,depth)+depthTest(shadowUv-px.xy,depth)+
                          depthTest(shadowUv+px.yx,depth)+depthTest(shadowUv-px.yx,depth));
        #endif
        float incident=max(0.,dot(n,l))*visibility*occultation;
        float sheet=max(0.,dot(n,normalize(dustDir))+.12)/1.12;
        float planetLight=max(0.,dot(n,normalize(shineDir)));
        vec2 rim=orbitalGrazing(n,normalize(viewLocal),l);
        vec3 bounce=vec3(.034,.046,.065)+vec3(.22,.19,.16)*sheet+vec3(.10,.14,.19)*planetLight;
        bounce+=vec3(.31,.41,.53)*rim.y*(.38+.62*occultation);
        vec3 halfV=normalize(l+normalize(viewLocal));
        float sheen=.055*pow(max(dot(n,halfV),0.),18.)*incident;
        gl_FragColor=vec4(albedo*(bounce*ao*sky+starlight*incident*2.85)
          +starlight*(sheen+rim.x*visibility*occultation*(.11+.18*coat.g))*ao,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Be(e,o,l,i,t,c="landscape"){const u=c==="drifting",r={value:0},a=new Q,n=new Re,d=10,y=1024,C=new De(y,y,{minFilter:ee,magFilter:ee}),M=new h,F=new h,A=new h,T=new h,g=new h,s=Pe(e.seed^12240659),f=new Fe,V=new te,E=(Math.floor(e.seed/4)+3)%ae.length;let U=0;const R=ae.flatMap((v,m)=>{const w=new Ve;return w.setAttribute("position",new oe(v.positions,3)),w.setAttribute("normal",new oe(v.normals,3)),w.setIndex(v.indices),[2,18,510].map((S,z)=>{const b=z<2,P=b?o.getObjectByName(v.name+(z===0?"-near":"-middle")).geometry:w,p=b?P.clone():P,D={flightSeconds:r,sun:{value:i},starlight:{value:t},grain:{value:l},planet:{value:A},beltPole:{value:T},rockShadow:{value:C.texture},firstTile:{value:U},cells:{value:d},solarRight:{value:M},solarUp:{value:F},shadowPixel:{value:1/y}};b&&(U+=S);const L=Ie(D,b,u),O=b?ke(D):null,x=new se(p,L,S),I=new Ue(new Float32Array(S),1);p.setAttribute("sunExposure",I),x.frustumCulled=!1,a.add(x);const q=Array.from({length:S},(B,k)=>{const N=z===0?k===0:s()<.59,j=m===E&&z===0?-e.side*(.6+.13*s()):z===0?-.94+(m+.18+.52*s())*.38:(s()*2-1)*1.38,H=z===2&&k%4===0,de=H?Math.sin(k%7*4.17+e.orbit.node)*1.2+.14*j:j,pe=s()*2*Math.PI,ue=(s()-s())*2,J=(s()-s())*2.5,fe=z===0?m===E?N?.215:.11:.048+.065*s():z===1?.009+.03*s()**2:9e-4+.009*s()**3;return{near:N,x:de,phase:pe,lane:ue,elevation:H?J*.35+.4*Math.sin(k%7):J,radius:fe,tilt:[s()*6.28,s()*6.28,s()*6.28],coat:[s(),s(),s()]}});return{mesh:x,caster:O,material:L,pieces:q,tier:z}})});return{group:a,clock:r,layout(v,m,w){const S=_e(e,v,m);A.copy(v.planet),T.copy(S.pole),M.crossVectors(i,Math.abs(i.y)<.9?new h(0,1,0):new h(1,0,0)).normalize(),F.crossVectors(i,M).normalize();for(const{mesh:p,pieces:D,tier:L}of R){if(u&&L===2){p.visible=!1,p.count=0;continue}let O=0;for(const x of D){const I=x.near?S.nearAngle(x.x):x.phase,q=.45*Math.sin(3*I+e.orbit.node)+.23*Math.sin(8*I);if(S.point(I,x.lane+q,x.elevation,f.position),-f.position.z<v.gateDepth+5)continue;const B=x.radius*S.depth*v.lens,k=B+-f.position.z*Math.tan(e.solarRadius)*1.4;if(g.copy(f.position).cross(i).lengthSq()<k*k)continue;const N=f.position.lengthSq()<f.position.dot(A)&&f.position.distanceTo(A)>v.planetaryRadius+B+.04*S.radius;(x.near&&(L===0||L===1&&x.radius>.024)&&N)===u&&(f.scale.setScalar(B),f.rotation.set(x.tilt[0],x.tilt[1],x.tilt[2]),f.updateMatrix(),p.setMatrixAt(O,f.matrix),p.geometry.getAttribute("sunExposure").setX(O,le(g.subVectors(A,f.position),v.planetaryRadius,i,e.solarRadius)),p.setColorAt(O++,V.setRGB(x.coat[0],x.coat[1],x.coat[2])))}p.geometry.getAttribute("sunExposure").needsUpdate=!0,p.count=O,p.visible=O>0,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}const z=w.getClearColor(new te),b=w.getClearAlpha(),P=w.getRenderTarget();try{for(const{mesh:p,caster:D}of R)D&&(p.material=D,n.add(p));w.setRenderTarget(C),w.setClearColor(16777215,1),w.render(n,new Le)}finally{for(const{mesh:p,material:D,caster:L}of R)L&&(p.material=D,a.add(p));w.setRenderTarget(P),w.setClearColor(z,b)}return S},dispose(){C.dispose();for(const v of R)v.caster?.dispose()}}}function Ye(e,o,l,i,t,c,u){const r=Be(o,t,c,l.light,u,"drifting");r.layout(l,i,e),r.group.name="Resolved orbital rocks";const a=r.group.children.reduce((n,d)=>n+d.count,0);return{group:r.group,count:a,clock:r.clock,dispose(){r.group.removeFromParent(),ie(r.group),r.dispose(),c.dispose()}}}const K=40,Z=2.73,Ne=new h(0,0,-1),X=new h(0,1,0),Ge=new h(0,0,1);function He(e,o){const{semilatus:l,eccentricity:i,node:t,inclination:c,anomaly:u}=e.orbit,r=new h(Math.cos(t),0,-Math.sin(t)),a=new h(-Math.sin(t)*Math.cos(c),Math.sin(c),-Math.cos(t)*Math.cos(c)),n=new h().crossVectors(r,a),d=r.clone().multiplyScalar(Math.cos(u)).addScaledVector(a,Math.sin(u)),y=new h().crossVectors(n,d),C=K*l/(1+i*Math.cos(u)),M=d.clone().multiplyScalar(C),F=Math.asin(K/C),A=F+e.solarClearance,T=d.clone().multiplyScalar(-Math.cos(A)).addScaledVector(n,Math.sin(A)*Math.cos(e.solarBearing)).addScaledVector(y,Math.sin(A)*Math.sin(e.solarBearing)),g=W.clamp((1.3-o)/.7,0,1),s=Math.tan(F)/(e.radius*(1-.22*g))*Math.max(1,.52/o),f=e.planetX*(1-.63*g),V=e.planetY-.05*g,E=new h(f*o*s,V*s,-1).normalize(),U=new _().setFromRotationMatrix(new Te().makeBasis(y,n,d)).multiply(new _().setFromAxisAngle(Ge,e.northAngle)).multiply(new _().setFromUnitVectors(E,Ne)),R=U.clone().invert();if(e.angle===2){const p=W.smoothstep(o,.95,1.55),D=new h((.536+.07*Math.sin(t))*o*s,(.204+.06*Math.sin(u+t))*s,-1).normalize(),L=T.clone().applyQuaternion(R),O=new _().setFromUnitVectors(L,D);R.premultiply(new _().identity().slerp(O,p)),U.copy(R).invert()}const v=M.clone().negate().applyQuaternion(R),m=T.clone().applyQuaternion(R),w=new Ee(-m.x/(m.z*s*o),-m.y/(m.z*s)),S=R.clone().multiply(new _().setFromAxisAngle(X,e.rotationPhase)),z=Z/(e.size*(1-.52*g)*s),b=new h(e.heroX*(1-.26*g)*o*s,(e.heroY+.4*g)*s,-1).multiplyScalar(z),P=1.36*Z+z*Math.tan(e.solarRadius)+.36;if(b.clone().cross(m).lengthSq()<P*P){const p=b.x*m.x+b.z*m.z,D=1-m.y*m.y,L=b.x*b.x+b.z*b.z-p*p-P*P;b.y=(p*m.y+Math.sqrt(Math.max(0,(p*m.y)**2-D*L)))/D}return{observer:M,sunDirection:T,limbAngle:F,sensorToWorld:U,planet:v,light:m,sunNdc:w,bodyAttitude:S,gate:b,gateDepth:z,gateRadius:Z,planetaryRadius:K,lens:s}}function Je(e,o){const l=e.clone().normalize().negate(),i=new h(1,0,0).addScaledVector(l,-l.x).normalize(),t=l.clone().cross(i),c=i.multiplyScalar(Math.cos(o.ringRoll)).addScaledVector(t,Math.sin(o.ringRoll)),u=o.angle===0?1:-1,r=l.clone().cross(c).multiplyScalar(u*Math.sqrt(1-o.ringOpening**2)).addScaledVector(l,o.ringOpening);return new _().setFromUnitVectors(X,r).multiply(new _().setFromAxisAngle(X,o.rotationPhase))}export{We as a,Qe as b,Be as c,ie as d,Xe as e,Ye as f,He as o,Je as r,le as v};
