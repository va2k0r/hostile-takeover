import{r as H,c as N,a as pe,b as me,d as he,g as ge}from"./worksCatalog-4YNQnZ0C.js";import{G as W,M as X,ay as ae,m as ve,o as we,ak as ne,ai as xe,V as g,a5 as ye,t as be,p as Z,S as se,a9 as Me,$ as Se,W as Ce,aO as J,ag as ze,C as ee,a as Ae,F as te,aq as Re,aG as De,a7 as O,a8 as Fe,b as Pe}from"./three-M05U7Aku.js";import{r as Ve}from"./random-fbURcrJ2.js";import{bk as Le,bl as oe}from"./ftlCargo-Dg8goFgy.js";import{a6 as Ue,a1 as ke}from"./stellarLight-CD_SVHv_.js";import{G as Ee}from"./GLTFLoader-DcFCR6Gh.js";async function Xe(e,o,s){const u=new Map;async function t(a){const n=await fetch(new URL(N.maps[a],e),{signal:o});if(!n.ok)throw Error(n.status+" "+a);const p=await createImageBitmap(await n.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}),w=new ae(p);w.flipY=!1,w.colorSpace=a==="ship"?ve:we,w.anisotropy=4,w.needsUpdate=!0,u.set(a,w)}const i=new W,c=[];let f;try{const a=await Promise.allSettled([H(new URL(N.scouts.freighter,e).href,o),H(new URL(N.scouts.builder,e).href,o),Promise.allSettled(["ship","shipNormal","shipOrm"].map(t)).then(n=>{for(const p of n)if(p.status==="rejected")throw p.reason})]);for(const n of a)if(n.status==="rejected")throw n.reason;o.throwIfAborted(),f=pe("ship",n=>u.get(n));for(const n of[a[0],a[1]]){if(n.status!=="fulfilled")throw n.reason;const p=new Map;for(const[w,C]of me(n.value)){const[M,S]=w.split("."),[,P,V]=M.split("-");if(s&&V!==s)continue;let r=p.get(M);if(!r){const D=N.models[M];if(!("engine"in D))throw Error("No engine mount on "+M);r=new W,r.name=M,r.userData={role:P,owner:V,engines:D.engine,stern:D.engine[0]},p.set(M,r),i.add(r)}const l=he(C);c.push(l);const R=new X(l,f);R.name=S,R.userData.payload=S.startsWith("load"),r.add(R)}}return i}catch(a){for(const n of c)n.dispose();f?.dispose();for(const n of u.values())n.dispose(),n.image.close();throw a}}async function Oe(e,o){const s=await fetch(e,{signal:o});if(!s.ok)throw Error("Cinematic asset unavailable: "+e);return s}function re(e){const o=new Set,s=new Set,u=new Set;e.traverse(t=>{if(t instanceof ne&&t.dispose(),t instanceof X||t instanceof xe){o.add(t.geometry);for(const i of Array.isArray(t.material)?t.material:[t.material])s.add(i)}});for(const t of s){for(const i of Object.values(t))i instanceof ae&&u.add(i);t.dispose()}for(const t of o)t.dispose();for(const t of u)t.dispose(),typeof ImageBitmap<"u"&&t.source.data instanceof ImageBitmap&&t.source.data.close()}async function Ye(e,o){const s=await Oe(e,o),u=new Ee().setMeshoptDecoder(Ue),{scene:t}=await u.parseAsync(await s.arrayBuffer(),new URL(".",e).href);return o.aborted&&(re(t),o.throwIfAborted()),t}function ie(e,o,s,u){const t=e.dot(s);if(t<=0)return 1;const i=e.lengthSq(),c=Math.asin(Math.min(1,o/Math.sqrt(i))),f=Math.sqrt(Math.max(0,i-t*t));return ke(u,c,Math.atan2(f,t))}function $e(e,o,s,u,t){e.updateWorldMatrix(!0,!0);const i=new g,c=new Set;e.traverseVisible(f=>{if(!(f instanceof X))return;const a=f.geometry.getAttribute("position"),n=new Uint8Array(a.count);for(let p=0;p<n.length;p++)i.fromBufferAttribute(a,p).applyMatrix4(f.matrixWorld),i.subVectors(o,i),n[p]=Math.round(255*ie(i,s,u,t));f.geometry.setAttribute("solarExposure",new ye(n,1,!0));for(const p of Array.isArray(f.material)?f.material:[f.material])p instanceof be&&c.add(p)});for(const f of c)f.onBeforeCompile=a=>{a.vertexShader=`attribute float solarExposure; varying float vSolarExposure;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSolarExposure = solarExposure;`),a.fragmentShader=`varying float vSolarExposure;
`+a.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSolarExposure;
        reflectedLight.directSpecular *= vSolarExposure;`)},f.needsUpdate=!0}function Te(e,o,s){const{planet:u,lens:t}=o,i=Math.max(o.gateDepth+24,52),c=.49+.095*Math.sin(e.orbit.node),a=new g(0,c*t*i,-i).clone().sub(u),n=a.length(),p=-e.side*(.18+.095*Math.sin(e.orbit.anomaly)),w=-(a.x+p*a.y)/(a.z-c*t*a.y),C=new g(1,p-c*t*w,w).normalize();a.normalize();const M=a.clone().cross(C).normalize(),S=n*.07,P=n*.022;function V(l,R,D,E){const z=n+R*S;return E.copy(u).addScaledVector(a,z*Math.cos(l)).addScaledVector(C,z*Math.sin(l)).addScaledVector(M,D*P)}function r(l){const R=l*t*s,D=n*(a.x+R*a.z),E=n*(C.x+R*C.z),z=Math.atan2(E,D),h=Math.acos(Z.clamp(-(u.x+R*u.z)/Math.hypot(D,E),-1,1)),k=y=>Math.atan2(Math.sin(y),Math.cos(y)),d=k(z-h),x=k(z+h);return Math.abs(d)<Math.abs(x)?d:x}return{center:u,radius:n,radial:a,tangent:C,pole:M,width:S,thickness:P,depth:i,point:V,nearAngle:r}}const le=`
uniform vec3 sun, solarRight, solarUp;
uniform float cells, firstTile;
varying vec2 shadowUv;
varying float receiverZ;
void shadowCoordinate(vec3 localOffset) {
  vec2 cell=vec2(mod(firstTile+float(gl_InstanceID),cells),floor((firstTile+float(gl_InstanceID))/cells));
  shadowUv=(cell+.5+.46*vec2(dot(localOffset,solarRight),dot(localOffset,solarUp)))/cells;
  receiverZ=.5-.46*dot(localOffset,sun);
}`;function _e(e){return new se({uniforms:e,toneMapped:!1,side:Me,vertexShader:le+`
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
          sky=mix(.62,1.,color.a);
          shadowCoordinate(original*position);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      ${ge}
      ${Le}
      uniform sampler2D rockShadow;
      uniform vec3 starlight;
      uniform float shadowPixel;
      varying vec3 surface,localNormal,lightLocal,coat,viewLocal;
      varying vec2 shadowUv;
      varying float receiverZ,sky,occultation;
      varying vec3 shineDir,dustDir;
      float depthTest(vec2 uv,float depth){return step(depth,texture2D(rockShadow,uv).r);}
      #ifdef RESOLVED_ROCK
      vec4 mineralCorners(vec4 seed){
        seed=fract(seed*.1031);
        return fract(seed*(seed+33.33)*(seed+seed));
      }
      float mineralPatch(vec3 p){
        vec3 cell=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        vec4 corners=dot(cell,vec3(1.,57.,113.))+vec4(0.,1.,57.,58.);
        vec4 xy=mix(mineralCorners(corners),mineralCorners(corners+113.),f.z);
        return mix(mix(xy.x,xy.y,f.x),mix(xy.z,xy.w,f.x),f.y);
      }
      #endif
      void main(){
        vec3 n=stoneNormal(surface,localNormal), l=normalize(lightLocal);
        vec3 albedo=stoneAlbedo(coat.r);
        float visibility=1.;
        #ifdef RESOLVED_ROCK
          // Broad mineral beds show through the fracture planes, with soft edges at a distance.
          vec3 mineralPos=surface*14.+coat*17.;
          float footprint=length(fwidth(mineralPos));
          float mottling=(mineralPatch(mineralPos)-.5)*(1.-smoothstep(.25,1.,footprint));
          float flecks=(mineralPatch(mineralPos*2.7+coat.bgr)-.5)*(1.-smoothstep(.25,1.,2.7*footprint));
          float relief=.006*mottling+.002*flecks;
          vec3 dx=dFdx(surface),dy=dFdy(surface),rx=cross(dy,n),ry=cross(n,dx);
          float det=dot(dx,rx);
          n=normalize(n-sign(det)*(dFdx(relief)*rx+dFdy(relief)*ry)/max(abs(det),1.e-12));
          float layer=dot(surface,vec3(1.9,3.8,-1.2))+.42*sin(4.3*surface.x+coat.b*4.)+coat.g*5.+.8*mottling;
          float bedding=cos(layer+.25*sin(2.7*surface.z+layer));
          float width=max(.10,fwidth(bedding));
          float seam=smoothstep(.79-width,.79+width,bedding);
          albedo*=mix(.90,1.05,smoothstep(-.8,.4,bedding))*(1.+.24*mottling+.17*flecks);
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
      }`})}function Be(e,o,s,u,t="landscape"){const i=t==="drifting",c={value:0},f=new W,a=new Se,n=10,p=1024,w=new Ce(p,p,{minFilter:J,magFilter:J}),C=new g,M=new g,S=new g,P=new g,V=new g,r=Ve(e.seed^12240659),l=new ze,R=new ee,D=(Math.floor(e.seed/4)+3)%oe.length;let E=0;const z=oe.flatMap((h,k)=>{const d=new Ae;return d.setAttribute("position",new te(h.positions,3)),d.setAttribute("normal",new te(h.normals,3)),d.setIndex(h.indices),[2,18,510].map((x,y)=>{const L=y<2,A=L?o.getObjectByName(h.name+(y===0?"-near":"-middle")).geometry:d,m=L?A.clone():A,b={flightSeconds:c,sun:{value:s},starlight:{value:u},planet:{value:S},beltPole:{value:P},rockShadow:{value:w.texture},firstTile:{value:E},cells:{value:n},solarRight:{value:C},solarUp:{value:M},shadowPixel:{value:1/p}};L&&(E+=x);const F=Ie(b,L,i),U=L?_e(b):null,v=new ne(m,F,x),_=new Re(new Float32Array(x),1);m.setAttribute("sunExposure",_),v.frustumCulled=!1,f.add(v);const G=Array.from({length:x},(I,T)=>{const B=y===0?T===0:r()<.59,q=k===D&&y===0?-e.side*(.6+.13*r()):y===0?-.94+(k+.18+.52*r())*.38:(r()*2-1)*1.38,Y=y===2&&T%4===0,ce=Y?Math.sin(T%7*4.17+e.orbit.node)*1.2+.14*q:q,de=r()*2*Math.PI,fe=(r()-r())*2,$=(r()-r())*2.5,ue=y===0?k===D?B?.215:.11:.048+.065*r():y===1?.009+.03*r()**2:9e-4+.009*r()**3;return{near:B,x:ce,phase:de,lane:fe,elevation:Y?$*.35+.4*Math.sin(T%7):$,radius:ue,tilt:[r()*6.28,r()*6.28,r()*6.28],coat:[r(),r(),r()]}});return{mesh:v,caster:U,material:F,pieces:G,tier:y}})});return{group:f,clock:c,layout(h,k,d){const x=Te(e,h,k);S.copy(h.planet),P.copy(x.pole),C.crossVectors(s,Math.abs(s.y)<.9?new g(0,1,0):new g(1,0,0)).normalize(),M.crossVectors(s,C).normalize();for(const{mesh:m,pieces:b,tier:F}of z){if(i&&F===2){m.visible=!1,m.count=0;continue}let U=0;for(const v of b){const _=v.near?x.nearAngle(v.x):v.phase,G=.45*Math.sin(3*_+e.orbit.node)+.23*Math.sin(8*_);if(x.point(_,v.lane+G,v.elevation,l.position),-l.position.z<h.gateDepth+5)continue;const I=v.radius*x.depth*h.lens,T=I+-l.position.z*Math.tan(e.solarRadius)*1.4;if(V.copy(l.position).cross(s).lengthSq()<T*T)continue;const B=l.position.lengthSq()<l.position.dot(S)&&l.position.distanceTo(S)>h.planetaryRadius+I+.04*x.radius;(v.near&&(F===0||F===1&&v.radius>.024)&&B)===i&&(l.scale.setScalar(I),l.rotation.set(v.tilt[0],v.tilt[1],v.tilt[2]),l.updateMatrix(),m.setMatrixAt(U,l.matrix),m.geometry.getAttribute("sunExposure").setX(U,ie(V.subVectors(S,l.position),h.planetaryRadius,s,e.solarRadius)),m.setColorAt(U++,R.setRGB(v.coat[0],v.coat[1],v.coat[2])))}m.geometry.getAttribute("sunExposure").needsUpdate=!0,m.count=U,m.visible=U>0,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}const y=d.getClearColor(new ee),L=d.getClearAlpha(),A=d.getRenderTarget();try{for(const{mesh:m,caster:b}of z)b&&(m.material=b,a.add(m));d.setRenderTarget(w),d.setClearColor(16777215,1),d.render(a,new De)}finally{for(const{mesh:m,material:b,caster:F}of z)F&&(m.material=b,f.add(m));d.setRenderTarget(A),d.setClearColor(y,L)}return x},dispose(){w.dispose();for(const h of z)h.caster?.dispose()}}}function He(e,o,s,u,t,i){const c=Be(o,t,s.light,i,"drifting");c.layout(s,u,e),c.group.name="Resolved orbital rocks";const f=c.group.children.reduce((a,n)=>a+n.count,0);return{group:c.group,count:f,clock:c.clock,dispose(){c.group.removeFromParent(),re(c.group),c.dispose()}}}const j=40,K=2.73,Ne=new g(0,0,-1),Q=new g(0,1,0),Ge=new g(0,0,1);function Je(e,o){const{semilatus:s,eccentricity:u,node:t,inclination:i,anomaly:c}=e.orbit,f=new g(Math.cos(t),0,-Math.sin(t)),a=new g(-Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i)),n=new g().crossVectors(f,a),p=f.clone().multiplyScalar(Math.cos(c)).addScaledVector(a,Math.sin(c)),w=new g().crossVectors(n,p),C=j*s/(1+u*Math.cos(c)),M=p.clone().multiplyScalar(C),S=Math.asin(j/C),P=S+e.solarClearance,V=p.clone().multiplyScalar(-Math.cos(P)).addScaledVector(n,Math.sin(P)*Math.cos(e.solarBearing)).addScaledVector(w,Math.sin(P)*Math.sin(e.solarBearing)),r=Z.clamp((1.3-o)/.7,0,1),l=Math.tan(S)/(e.radius*(1-.22*r))*Math.max(1,.52/o),R=e.planetX*(1-.63*r),D=e.planetY-.05*r,E=new g(R*o*l,D*l,-1).normalize(),z=new O().setFromRotationMatrix(new Fe().makeBasis(w,n,p)).multiply(new O().setFromAxisAngle(Ge,e.northAngle)).multiply(new O().setFromUnitVectors(E,Ne)),h=z.clone().invert();if(e.angle===2){const b=Z.smoothstep(o,.95,1.55),F=new g((.536+.07*Math.sin(t))*o*l,(.204+.06*Math.sin(c+t))*l,-1).normalize(),U=V.clone().applyQuaternion(h),v=new O().setFromUnitVectors(U,F);h.premultiply(new O().identity().slerp(v,b)),z.copy(h).invert()}const k=M.clone().negate().applyQuaternion(h),d=V.clone().applyQuaternion(h),x=new Pe(-d.x/(d.z*l*o),-d.y/(d.z*l)),y=h.clone().multiply(new O().setFromAxisAngle(Q,e.rotationPhase)),L=K/(e.size*(1-.52*r)*l),A=new g(e.heroX*(1-.26*r)*o*l,(e.heroY+.4*r)*l,-1).multiplyScalar(L),m=1.36*K+L*Math.tan(e.solarRadius)+.36;if(A.clone().cross(d).lengthSq()<m*m){const b=A.x*d.x+A.z*d.z,F=1-d.y*d.y,U=A.x*A.x+A.z*A.z-b*b-m*m;A.y=(b*d.y+Math.sqrt(Math.max(0,(b*d.y)**2-F*U)))/F}return{observer:M,sunDirection:V,limbAngle:S,sensorToWorld:z,planet:k,light:d,sunNdc:x,bodyAttitude:y,gate:A,gateDepth:L,gateRadius:K,planetaryRadius:j,lens:l}}function et(e,o){const s=e.clone().normalize().negate(),u=new g(1,0,0).addScaledVector(s,-s.x).normalize(),t=s.clone().cross(u),i=u.multiplyScalar(Math.cos(o.ringRoll)).addScaledVector(t,Math.sin(o.ringRoll)),c=o.angle===0?1:-1,f=s.clone().cross(i).multiplyScalar(c*Math.sqrt(1-o.ringOpening**2)).addScaledVector(s,o.ringOpening);return new O().setFromUnitVectors(Q,f).multiply(new O().setFromAxisAngle(Q,o.rotationPhase))}export{Ye as a,Xe as b,Be as c,re as d,$e as e,He as f,Je as o,et as r,ie as v};
