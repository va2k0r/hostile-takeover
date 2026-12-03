import{aC as H,aD as N,aE as pe,aF as he,aG as me,aH as ge,aI as ve,ao as we,an as ye}from"./stellarLight-B_A6ReBt.js";import{G as Z,c as X,a3 as ae,Z as xe,at as Me,o as ne,P as be,V as g,d as Se,J as Ae,M as Q,S as se,D as Ce,U as ze,a2 as Re,ah as J,O as De,C as ee,i as Ve,F as te,x as Fe,ag as Ue,Q as O,b as Le,k as Ee}from"./three-DspnuJWd.js";import{r as Pe}from"./modelUrl-CHE4DCIB.js";import{a$ as Te,b0 as oe}from"./ftlCargo-vKeJ0oSc.js";async function Qe(e,o,s){const f=new Map;async function t(a){const n=await fetch(new URL(N.maps[a],e),{signal:o});if(!n.ok)throw Error(n.status+" "+a);const p=await createImageBitmap(await n.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}),w=new ae(p);w.flipY=!1,w.colorSpace=a==="ship"?xe:Me,w.anisotropy=4,w.needsUpdate=!0,f.set(a,w)}const i=new Z,c=[];let u;try{const a=await Promise.allSettled([H(new URL(N.scouts.freighter,e).href,o),H(new URL(N.scouts.builder,e).href,o),Promise.allSettled(["ship","shipNormal","shipOrm"].map(t)).then(n=>{for(const p of n)if(p.status==="rejected")throw p.reason})]);for(const n of a)if(n.status==="rejected")throw n.reason;o.throwIfAborted(),u=pe("ship",n=>f.get(n));for(const n of[a[0],a[1]]){if(n.status!=="fulfilled")throw n.reason;const p=new Map;for(const[w,A]of he(n.value)){const[b,S]=w.split("."),[,F,U]=b.split("-");if(s&&U!==s)continue;let r=p.get(b);if(!r){const D=N.models[b];if(!("engine"in D))throw Error("No engine mount on "+b);r=new Z,r.name=b,r.userData={role:F,owner:U,engines:D.engine,stern:D.engine[0]},p.set(b,r),i.add(r)}const l=me(A);c.push(l);const R=new X(l,u);R.name=S,R.userData.payload=S.startsWith("load"),r.add(R)}}return i}catch(a){for(const n of c)n.dispose();u?.dispose();for(const n of f.values())n.dispose(),n.image.close();throw a}}async function Oe(e,o){const s=await fetch(e,{signal:o});if(!s.ok)throw Error("Cinematic asset unavailable: "+e);return s}function re(e){const o=new Set,s=new Set,f=new Set;e.traverse(t=>{if(t instanceof ne&&t.dispose(),t instanceof X||t instanceof be){o.add(t.geometry);for(const i of Array.isArray(t.material)?t.material:[t.material])s.add(i)}});for(const t of s){for(const i of Object.values(t))i instanceof ae&&f.add(i);t.dispose()}for(const t of o)t.dispose();for(const t of f)t.dispose(),typeof ImageBitmap<"u"&&t.source.data instanceof ImageBitmap&&t.source.data.close()}async function We(e,o){const s=await Oe(e,o),f=new ge().setMeshoptDecoder(ve),{scene:t}=await f.parseAsync(await s.arrayBuffer(),new URL(".",e).href);return o.aborted&&(re(t),o.throwIfAborted()),t}function ie(e,o,s,f){const t=e.dot(s);if(t<=0)return 1;const i=e.lengthSq(),c=Math.asin(Math.min(1,o/Math.sqrt(i))),u=Math.sqrt(Math.max(0,i-t*t));return we(f,c,Math.atan2(u,t))}function Xe(e,o,s,f,t){e.updateWorldMatrix(!0,!0);const i=new g,c=new Set;e.traverseVisible(u=>{if(!(u instanceof X))return;const a=u.geometry.getAttribute("position"),n=new Uint8Array(a.count);for(let p=0;p<n.length;p++)i.fromBufferAttribute(a,p).applyMatrix4(u.matrixWorld),i.subVectors(o,i),n[p]=Math.round(255*ie(i,s,f,t));u.geometry.setAttribute("solarExposure",new Se(n,1,!0));for(const p of Array.isArray(u.material)?u.material:[u.material])p instanceof Ae&&c.add(p)});for(const u of c)u.onBeforeCompile=a=>{a.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),a.fragmentShader=`varying float vSolarExposure;
`+a.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},u.needsUpdate=!0}function _e(e,o,s){const{planet:f,lens:t}=o,i=Math.max(o.gateDepth+24,52),c=.49+.095*Math.sin(e.orbit.node),a=new g(0,c*t*i,-i).clone().sub(f),n=a.length(),p=-e.side*(.18+.095*Math.sin(e.orbit.anomaly)),w=-(a.x+p*a.y)/(a.z-c*t*a.y),A=new g(1,p-c*t*w,w).normalize();a.normalize();const b=a.clone().cross(A).normalize(),S=n*.07,F=n*.022;function U(l,R,D,T){const C=n+R*S;return T.copy(f).addScaledVector(a,C*Math.cos(l)).addScaledVector(A,C*Math.sin(l)).addScaledVector(b,D*F)}function r(l){const R=l*t*s,D=n*(a.x+R*a.z),T=n*(A.x+R*A.z),C=Math.atan2(T,D),m=Math.acos(Q.clamp(-(f.x+R*f.z)/Math.hypot(D,T),-1,1)),P=x=>Math.atan2(Math.sin(x),Math.cos(x)),d=P(C-m),y=P(C+m);return Math.abs(d)<Math.abs(y)?d:y}return{center:f,radius:n,radial:a,tangent:A,pole:b,width:S,thickness:F,depth:i,point:U,nearAngle:r}}const le=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function ke(e){return new se({uniforms:e,toneMapped:!1,side:Ce,vertexShader:le+`
      void main(){vec3 p=mat3(instanceMatrix)*position/length(instanceMatrix[0].xyz);
        shadowCoordinate(p);gl_Position=vec4(2.*shadowUv-1.,2.*receiverZ-1.,1.);}`,fragmentShader:"void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}"})}function Ie(e,o,s){return new se({uniforms:e,vertexColors:o,defines:{...o&&{RESOLVED_ROCK:1},...s&&{DRIFTING_ROCK:1}},vertexShader:le+`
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
          sky=mix(.76,1.,color.a);
          shadowCoordinate(original*position);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      ${ye}
      ${Te}
      uniform sampler2D rockShadow;
      uniform vec3 starlight;
      uniform float shadowPixel;
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying vec2 shadowUv;
      varying float receiverZ,sky,occultation;
      varying vec3 shineDir,dustDir;
      float depthTest(vec2 uv,float depth){return step(depth,texture2D(rockShadow,uv).r);}
      void main(){
        vec3 n=stoneNormal(surface,localNormal), l=normalize(lightLocal);
        vec3 albedo=stoneAlbedo(coat.r);
        float visibility=1.;
        #ifdef RESOLVED_ROCK
          // Broad mineral beds show through the fracture planes, with soft edges at a distance.
          float layer=dot(surface,vec3(1.9,3.8,-1.2))+.42*sin(4.3*surface.x+coat.b*4.)+coat.g*5.;
          float bedding=cos(layer+.25*sin(2.7*surface.z+layer));
          float width=max(.10,fwidth(bedding));
          float seam=smoothstep(.79-width,.79+width,bedding);
          albedo*=mix(.90,1.05,smoothstep(-.8,.4,bedding));
          albedo=mix(albedo,albedo*vec3(1.22,1.16,1.08),seam);
          float depth=receiverZ-max(.0028,.010*(1.-max(0.,dot(normalize(localNormal),l))));
          vec2 px=vec2(shadowPixel*.75,0.);
          visibility=.25*(depthTest(shadowUv+px.xy,depth)+depthTest(shadowUv-px.xy,depth)+
                          depthTest(shadowUv+px.yx,depth)+depthTest(shadowUv-px.yx,depth));
        #endif
        float incident=max(0.,dot(n,l))*visibility*occultation;
        float sheet=max(0.,dot(n,normalize(dustDir))+.12)/1.12;
        float planetLight=max(0.,dot(n,normalize(shineDir)));
        vec2 rim=orbitalGrazing(n,normalize(viewLocal),l);
        vec3 bounce=vec3(.050,.061,.079)+vec3(.20,.18,.16)*sheet+vec3(.11,.14,.18)*planetLight;
        bounce+=vec3(.31,.41,.53)*rim.y*(.38+.62*occultation);
        vec3 halfV=normalize(l+normalize(viewLocal));
        float sheen=.023*pow(max(dot(n,halfV),0.),10.)*incident;
        gl_FragColor=vec4(albedo*(bounce*sky+starlight*incident*2.6)
          +starlight*(sheen+rim.x*visibility*occultation*(.09+.09*coat.g)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Be(e,o,s,f,t="landscape"){const i=t==="drifting",c={value:0},u=new Z,a=new ze,n=10,p=1024,w=new Re(p,p,{minFilter:J,magFilter:J}),A=new g,b=new g,S=new g,F=new g,U=new g,r=Pe(e.seed^12240659),l=new De,R=new ee,D=(Math.floor(e.seed/4)+3)%oe.length;let T=0;const C=oe.flatMap((m,P)=>{const d=new Ve;return d.setAttribute("position",new te(m.positions,3)),d.setAttribute("normal",new te(m.normals,3)),d.setIndex(m.indices),[2,18,510].map((y,x)=>{const L=x<2,z=L?o.getObjectByName(m.name+(x===0?"-near":"-middle")).geometry:d,h=L?z.clone():z,M={flightSeconds:c,sun:{value:s},starlight:{value:f},planet:{value:S},beltPole:{value:F},rockShadow:{value:w.texture},firstTile:{value:T},cells:{value:n},solarRight:{value:A},solarUp:{value:b},shadowPixel:{value:1/p}};L&&(T+=y);const V=Ie(M,L,i),E=L?ke(M):null,v=new ne(h,V,y),k=new Fe(new Float32Array(y),1);h.setAttribute("sunExposure",k),v.frustumCulled=!1,u.add(v);const G=Array.from({length:y},(I,_)=>{const B=x===0?_===0:r()<.59,q=P===D&&x===0?-e.side*(.6+.13*r()):x===0?-.94+(P+.18+.52*r())*.38:(r()*2-1)*1.38,Y=x===2&&_%4===0,ce=Y?Math.sin(_%7*4.17+e.orbit.node)*1.2+.14*q:q,de=r()*2*Math.PI,ue=(r()-r())*2,$=(r()-r())*2.5,fe=x===0?P===D?B?.215:.11:.048+.065*r():x===1?.009+.03*r()**2:9e-4+.009*r()**3;return{near:B,x:ce,phase:de,lane:ue,elevation:Y?$*.35+.4*Math.sin(_%7):$,radius:fe,tilt:[r()*6.28,r()*6.28,r()*6.28],coat:[r(),r(),r()]}});return{mesh:v,caster:E,material:V,pieces:G,tier:x}})});return{group:u,clock:c,layout(m,P,d){const y=_e(e,m,P);S.copy(m.planet),F.copy(y.pole),A.crossVectors(s,Math.abs(s.y)<.9?new g(0,1,0):new g(1,0,0)).normalize(),b.crossVectors(s,A).normalize();for(const{mesh:h,pieces:M,tier:V}of C){if(i&&V===2){h.visible=!1,h.count=0;continue}let E=0;for(const v of M){const k=v.near?y.nearAngle(v.x):v.phase,G=.45*Math.sin(3*k+e.orbit.node)+.23*Math.sin(8*k);if(y.point(k,v.lane+G,v.elevation,l.position),-l.position.z<m.gateDepth+5)continue;const I=v.radius*y.depth*m.lens,_=I+-l.position.z*Math.tan(e.solarRadius)*1.4;if(U.copy(l.position).cross(s).lengthSq()<_*_)continue;const B=l.position.lengthSq()<l.position.dot(S)&&l.position.distanceTo(S)>m.planetaryRadius+I+.04*y.radius;(v.near&&(V===0||V===1&&v.radius>.024)&&B)===i&&(l.scale.setScalar(I),l.rotation.set(v.tilt[0],v.tilt[1],v.tilt[2]),l.updateMatrix(),h.setMatrixAt(E,l.matrix),h.geometry.getAttribute("sunExposure").setX(E,ie(U.subVectors(S,l.position),m.planetaryRadius,s,e.solarRadius)),h.setColorAt(E++,R.setRGB(v.coat[0],v.coat[1],v.coat[2])))}h.geometry.getAttribute("sunExposure").needsUpdate=!0,h.count=E,h.visible=E>0,h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)}const x=d.getClearColor(new ee),L=d.getClearAlpha(),z=d.getRenderTarget();try{for(const{mesh:h,caster:M}of C)M&&(h.material=M,a.add(h));d.setRenderTarget(w),d.setClearColor(16777215,1),d.render(a,new Ue)}finally{for(const{mesh:h,material:M,caster:V}of C)V&&(h.material=M,u.add(h));d.setRenderTarget(z),d.setClearColor(x,L)}return y},dispose(){w.dispose();for(const m of C)m.caster?.dispose()}}}function Ye(e,o,s,f,t,i){const c=Be(o,t,s.light,i,"drifting");c.layout(s,f,e),c.group.name="Resolved orbital rocks";const u=c.group.children.reduce((a,n)=>a+n.count,0);return{group:c.group,count:u,clock:c.clock,dispose(){c.group.removeFromParent(),re(c.group),c.dispose()}}}const j=40,K=2.73,Ne=new g(0,0,-1),W=new g(0,1,0),Ge=new g(0,0,1);function $e(e,o){const{semilatus:s,eccentricity:f,node:t,inclination:i,anomaly:c}=e.orbit,u=new g(Math.cos(t),0,-Math.sin(t)),a=new g(-Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i)),n=new g().crossVectors(u,a),p=u.clone().multiplyScalar(Math.cos(c)).addScaledVector(a,Math.sin(c)),w=new g().crossVectors(n,p),A=j*s/(1+f*Math.cos(c)),b=p.clone().multiplyScalar(A),S=Math.asin(j/A),F=S+e.solarClearance,U=p.clone().multiplyScalar(-Math.cos(F)).addScaledVector(n,Math.sin(F)*Math.cos(e.solarBearing)).addScaledVector(w,Math.sin(F)*Math.sin(e.solarBearing)),r=Q.clamp((1.3-o)/.7,0,1),l=Math.tan(S)/(e.radius*(1-.22*r))*Math.max(1,.52/o),R=e.planetX*(1-.63*r),D=e.planetY-.05*r,T=new g(R*o*l,D*l,-1).normalize(),C=new O().setFromRotationMatrix(new Le().makeBasis(w,n,p)).multiply(new O().setFromAxisAngle(Ge,e.northAngle)).multiply(new O().setFromUnitVectors(T,Ne)),m=C.clone().invert();if(e.angle===2){const M=Q.smoothstep(o,.95,1.55),V=new g((.536+.07*Math.sin(t))*o*l,(.204+.06*Math.sin(c+t))*l,-1).normalize(),E=U.clone().applyQuaternion(m),v=new O().setFromUnitVectors(E,V);m.premultiply(new O().identity().slerp(v,M)),C.copy(m).invert()}const P=b.clone().negate().applyQuaternion(m),d=U.clone().applyQuaternion(m),y=new Ee(-d.x/(d.z*l*o),-d.y/(d.z*l)),x=m.clone().multiply(new O().setFromAxisAngle(W,e.rotationPhase)),L=K/(e.size*(1-.52*r)*l),z=new g(e.heroX*(1-.26*r)*o*l,(e.heroY+.4*r)*l,-1).multiplyScalar(L),h=1.36*K+L*Math.tan(e.solarRadius)+.36;if(z.clone().cross(d).lengthSq()<h*h){const M=z.x*d.x+z.z*d.z,V=1-d.y*d.y,E=z.x*z.x+z.z*z.z-M*M-h*h;z.y=(M*d.y+Math.sqrt(Math.max(0,(M*d.y)**2-V*E)))/V}return{observer:b,sunDirection:U,limbAngle:S,sensorToWorld:C,planet:P,light:d,sunNdc:y,bodyAttitude:x,gate:z,gateDepth:L,gateRadius:K,planetaryRadius:j,lens:l}}function He(e,o){const s=e.clone().normalize().negate(),f=new g(1,0,0).addScaledVector(s,-s.x).normalize(),t=s.clone().cross(f),i=f.multiplyScalar(Math.cos(o.ringRoll)).addScaledVector(t,Math.sin(o.ringRoll)),c=o.angle===0?1:-1,u=s.clone().cross(i).multiplyScalar(c*Math.sqrt(1-o.ringOpening**2)).addScaledVector(s,o.ringOpening);return new O().setFromUnitVectors(W,u).multiply(new O().setFromAxisAngle(W,o.rotationPhase))}export{We as a,Qe as b,Be as c,re as d,Xe as e,Ye as f,$e as o,He as r,ie as v};
