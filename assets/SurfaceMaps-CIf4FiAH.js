import{r as F,h as N}from"./modelUrl-CO1mQgoA.js";import{l as Ze,al as Ft,am as kt,k as fe,V as L,M as I,G as Oe,Q as Y,C as W,i as me,F as Q,S as B,P as je,A as Ie,c as U,D as Ot,Z as It,an as Wt,L as We,w as ta,ao as aa,ap as sa,z as ia,v as oa,b as Ae,U as Bt,a2 as Et,a as ra,s as na,a6 as la,ag as ca,aq as ua,ar as ha}from"./three-BZC_FXkH.js";import{ax as da,S as G,ay as Vt,T as Z,W as qt,az as fa,G as mt,_ as pt,aA as ma,X as pa,aB as va}from"./stellarLight-BRapG5jQ.js";import{ad as ce,a3 as q,q as ga,z as ya,v as xa,C as Ye,k as ba,ac as _e}from"./rules-CM4Xi6h6.js";import{J as wa,K as Ma,L as Ee,M as Sa,o as H,N as Nt,O as vt,u as Ra,P as Ta,S as Gt,C as Pa,v as gt,Q as za,z as De,l as Ca,R as yt,i as La,T as Aa,U as Da,W as Fa}from"./visualScale-BOiDHuP3.js";import"./productionCosts-BmkE2F2Q.js";import{p as ka,b7 as Oa}from"./ftlCargo-DeubMLjJ.js";const J=48,ue=24,ee=8,$e=J*ue,pe=256,ve=$e*ee/4,jt=2048,xt=Math.ceil((ve+2*jt)/pe),Ia=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${pe},i/${pe}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${J}.,${ue}.)),ivec2(0),ivec2(${J-1},${ue-1}));
  return (cell.y*${J}+cell.x)*${ee/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${ee};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${ve}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Wa=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${ee};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${ve}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${ce},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Ba=`
float diffuseConeLoss(int host,vec3 ray,float reach,vec4 star,vec4 layer) {
  if(!uCastVolumeShadows || !uHasLocalCones || shadowTexel(firstShadowTexel()).x==0.) return 0.;
  vec3 eye=-star.xyz/star.w, axes=vec3(layer.y,max(4.*layer.z,.015*layer.y),layer.y);
  vec3 q=eye/axes,v=ray/axes;
  float vv=dot(v,v),mid=-dot(q,v)/vv;
  vec3 side=q+mid*v;
  float depth=1.-dot(side,side);if(depth<=0.)return 0.;
  float h=sqrt(depth/vv),lo=max(0.,mid-h),hi=min(reach,mid+h);if(hi<=lo)return 0.;
  float total=h*(columnPrimitive((hi-mid)/h)-columnPrimitive((lo-mid)/h));
  float lost=localConeLoss(host,layer,eye+lo*ray,ray,hi-lo,mid-lo,h,.25*(hi+lo)*uDustTexelAngle,true);
  return layer.w*clamp(lost/max(.0001,total),0.,1.);
}`;class Ea{data=new Float32Array(pe*xt*4);next=new Float32Array(this.data.length);scores=new Float32Array($e*ee);texture=new Ze(this.data,pe,xt,Ft,kt);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new fe(1,1)}};a=new L;b=new L;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,t,s,a,i,r,l){const c=this.uniforms.uHasLocalCones.value;if(!i)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const n=l?3:ee;let u=r||this.lastLimit!==n;this.lastLimit=n;for(let m=0;m<s.length;m++){const x=s[m].frame.light.secondary.value;(this.stamps[m]!==x.revision||this.counts[m]!==x.count)&&(u=!0),this.stamps[m]=x.revision,this.counts[m]=x.count}if(!u)return!1;this.count=0,this.next.fill(0,0,$e*ee),this.scores.fill(0);const h=e.projectionMatrix.elements,d=e.matrixWorldInverse,p=.5*h[5]*t,S=.5*J*h[0],y=.5*ue*h[5],f=.5*J*(1-h[8]),g=.5*ue*(1-h[9]);for(let m=0;m<s.length;m++){if(a[m*4+3]<=0)continue;const{frame:x,position:w}=s[m],T=x.light.secondary.value,M=T.sunRadius,C=a[m*4+1];for(let A=0;A<T.count&&this.count<jt;A++){const P=T.bodies[A],E=Math.sqrt(P.range2);this.a.set(P.x+w.x,P.y+w.y,P.z+w.z).applyMatrix4(d);const V=p*P.r/Math.max(e.near,this.a.length()-P.r),$=I.smoothstep(V,l?.65:.33,l?1.6:1.15);if(!$)continue;const D=Math.min(E+C,P.r*E/Math.max(.001,.28*M-P.r)),ae=(M+P.r)/E,se=(P.r+ae*D)/Math.sqrt(Math.max(.002,1-ae*ae)),k=1+D/E;this.b.set(w.x+P.x*k,w.y+P.y*k,w.z+P.z*k).applyMatrix4(d);const z=-this.a.z,_=-this.b.z;if(Math.max(z+P.r,_+se)<e.near)continue;const O=this.a.x/Math.max(e.near,z),ye=this.a.y/Math.max(e.near,z),xe=this.b.x/Math.max(e.near,_),be=this.b.y/Math.max(e.near,_),we=P.r/Math.max(.001,z-P.r),Me=se/Math.max(.001,_-se),ie=f+O*S,le=g+ye*y,oe=f+xe*S,X=g+be*y,he=S*we*(1+Math.abs(O)),Ve=y*we*(1+Math.abs(ye)),qe=S*Me*(1+Math.abs(xe)),Ne=y*Me*(1+Math.abs(be)),tt=Math.max(0,Math.floor(Math.min(ie-he,oe-qe)-.15)),at=Math.min(J-1,Math.floor(Math.max(ie+he,oe+qe)+.15)),st=Math.max(0,Math.floor(Math.min(le-Ve,X-Ne)-.15)),it=Math.min(ue-1,Math.floor(Math.max(le+Ve,X+Ne)+.15));if(tt>at||st>it)continue;const ot=this.count+1,Se=oe-ie,Re=X-le,Yt=Math.max(.001,Se*Se+Re*Re),rt=Math.max(he,Ve),Jt=Math.max(qe,Ne)-rt,ea=$*Math.min(64,V);let Ge=!1;for(let Te=st;Te<=it;Te++)for(let Pe=tt;Pe<=at;Pe++){const nt=Pe+.5-ie,lt=Te+.5-le,ze=I.clamp((nt*Se+lt*Re)/Yt,0,1),ct=nt-ze*Se,ut=lt-ze*Re,ht=ct*ct+ut*ut,dt=rt+ze*Jt+.95;if(ht>dt*dt)continue;const Ce=ea/(1+2*ze+Math.max(0,Math.sqrt(ht)-.7)),de=(Te*J+Pe)*ee,ft=de+n-1;if(!this.next[de]){this.scores[de]=Ce,this.next[de]=ot,Ge=!0;continue}if(Ce<=this.scores[ft])continue;let K=ft;for(;K>de&&Ce>this.scores[K-1];)this.scores[K]=this.scores[K-1],this.next[K]=this.next[K-1],K--;this.scores[K]=Ce,this.next[K]=ot,Ge=!0}if(!Ge)continue;const re=4*(ve+2*this.count++);this.next[re]=P.x,this.next[re+1]=P.y,this.next[re+2]=P.z,this.next[re+3]=P.r,this.next[re+4]=m,this.next[re+5]=$,this.next[re+6]=D}}const v=this.count>0;if(this.uniforms.uHasLocalCones.value=v,!v)return c;const b=4*(ve+2*this.count);let R=b!==this.used||!c;for(let m=0;!R&&m<b;m++)R=this.next[m]!==this.data[m];return R&&(this.data.set(this.next.subarray(0,b)),this.texture.needsUpdate=!0,this.used=b),R}dispose(){this.texture.dispose()}}const Be=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,_t=`
precision highp sampler3D;
${wa}
#ifdef FILTER_ORBITAL_SHADOWS
${Ia}
#endif
${Ma}
#ifdef FILTER_ORBITAL_SHADOWS
${Wa}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${q}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${q}]; // RGB scattered light and a system-stable density seed
${Be}

// Exact optical column of a broad world-space density wave with exponential distance weighting.
float ambientColumn(vec3 ray, float reach) {
  vec3 k = vec3(.00023,-.00017,.00012);
  float u = min(reach/7800.,16.);
  float decay = exp(-u);
  float phase = dot(cameraPosition,k)+.8;
  float b = dot(ray,k)*7800.;
  float end = phase+b*u;
  float wave = (cos(phase)-b*sin(phase)-decay*(cos(end)-b*sin(end)))/(1.+b*b);
  return clamp(.36*(1.-decay+.17*wave),0.,.42);
}

// Integrate the softened inverse-square light field through a smooth, finite cloud.
// t is measured from closest approach in units of its radius. Clipping both ends
// lets a camera or opaque receiver sit inside the illuminated gas.
float starlitColumn(vec3 ray, float reach, vec4 star, float seed, float along, vec3 side, float b2) {
  float h = sqrt(1.-b2);
  float lo = max(-h,-along), hi = min(h,reach*star.w-along);
  if (hi<=lo) return 0.;
  float a = .25+b2, root = sqrt(a), span = hi-lo;
  float angle = atan(span*root,a+lo*hi);
  // Integral of (1-r²)² / ((.25+r²)*1.25²). Both value and slope vanish at the edge.
  float cubicMean = (lo*lo+lo*hi+hi*hi)/3.;
  float column = max(0.,angle/root-span*(.8+.64*(1.-b2-cubicMean)))/1.9753;
  vec3 chord = ray*clamp(0.,lo,hi)-side;
  float density = textureLod(uMediumNoise,vec3(9.7,17.5,23.1)*seed+chord*.37,2.).r;
  float foreground = max(0.,along+.5*(hi+lo))/star.w;
  return column*(.72+.56*density)*(1.-gasExtinction(foreground));
}

uniform vec4 uOrbitLayer[${q}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${q}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${Ba}
#endif

vec2 orbitalColumn(int host,vec3 ray,float reach,vec4 star) {
  vec4 layer=uOrbitLayer[host];
  vec3 eye=-star.xyz/star.w, axes=vec3(layer.y,layer.z,layer.y);
  vec3 q=eye/axes, v=ray/axes;
  float speed2=dot(v,v), mid=-dot(q,v)/speed2;
  vec3 impact=q+v*mid;
  float depth=1.-dot(impact,impact);
  if(depth<=0.) return vec2(0.,1.);
  float halfChord=sqrt(depth/speed2);
  float lo=max(0.,mid-halfChord), hi=min(reach,mid+halfChord);
  if(hi<=lo) return vec2(0.,1.);
  float total=halfChord*(columnPrimitive((hi-mid)/halfChord)-columnPrimitive((lo-mid)/halfChord));
  // Integrate the dust density up to the foreground surface, or to the edge of the disc.
  float density=total*depth*depth/layer.z;
  float column=layer.w*(1.-exp(-1.45*density));
  float visibility=1.;
  if(uCastVolumeShadows) {
    vec3 start=eye+ray*lo;
    float lost=0., halfTexel=0.;
    #ifdef FILTER_ORBITAL_SHADOWS
      halfTexel=.25*(hi+lo)*uDustTexelAngle;
    #endif
    for(int p=0;p<${ce};p++) {
      lost+=blockedColumn(start,ray,hi-lo,mid-lo,halfChord,host,p,layer.x,halfTexel,gasPlanet(host,p),0.,0,0);
    }
    #ifdef FILTER_ORBITAL_SHADOWS
    if(uHasLocalCones) lost+=localConeLoss(host,layer,start,ray,hi-lo,mid-lo,halfChord,halfTexel,false);
    #endif
    visibility=1.-clamp(lost/max(total,.0001),0.,1.);
  }
  return vec2(column,visibility);
}

vec4 gasPath(vec3 ray, float reach, out float cloudDepth) {
  cloudDepth = 0.;
  float opacity = ambientColumn(ray,reach);
  vec3 scatter = opacity*vec3(.00355,.0027,.0059);
  for (int i=0; i<${q}; i++) {
    if (i>=uGasStarCount) break;
    vec4 light = uGasRadiance[i];
    vec4 star=uGasStars[i], layer=uOrbitLayer[i];
    float along=dot(star.xyz,ray);
    vec3 side=star.xyz-along*ray;
    float b2=dot(side,side);
    float beyond=along-clamp(along,0.,reach*star.w);
    float segment2=b2+beyond*beyond;
    // The surface-to-eye segment cannot receive either component from a system
    // entirely outside these spheres. Test once before integrating any casters.
    float orbitRadius=layer.y*star.w;
    bool inDisc=layer.w>0. && segment2<orbitRadius*orbitRadius;
    if(segment2>=1. && !inDisc) continue;
    float column=segment2<1. ? starlitColumn(ray,reach,star,light.w,along,side,b2) : 0.;
    vec3 hostLight=light.rgb*column;
    if(inDisc) {
      vec2 plane=orbitalColumn(i,ray,reach,star);
      float peak=max(max(light.r,light.g),light.b);
      vec3 dust=.0095*plane.x*mix(light.rgb,vec3(peak),.14)/max(.0048,peak);
      float fill=uOrbitFill[i];
      // Apportion a fraction of this star's diffuse light to the same dusty column.
      // Across a fully lit system that fraction has already been counted once.
      vec3 sharedLight=(1.-fill)*min(hostLight,dust);
      hostLight+=fill*dust*plane.y-sharedLight*(1.-plane.y);
      #ifdef FILTER_ORBITAL_SHADOWS
        hostLight*=1.-.88*diffuseConeLoss(i,ray,reach,star,layer);
      #endif
    }
    scatter+=hostLight;
    cloudDepth += column*min(1.,480.*max(light.r,max(light.g,light.b)));
  }
  return vec4(scatter,1.-opacity);
}
vec4 gasPath(vec3 ray, float reach) {
  float unusedDepth;
  return gasPath(ray,reach,unusedDepth);
}`,ge=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class zs{group=new Oe;dust;material;haze={value:!0};nearPan=new Y;farPan=new Y;orbitalTransmission=new fe(1,1);constructor(){const e=F(619),t=[],s=[],a=[],i=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:F(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:F(3109)}],r=new Y().setFromAxisAngle(new L(0,0,1),.42),l=new L,c=new W;for(const{count:S,isotropic:y,radius:f,depth:g,sample:v}of i)for(let b=0;b<S;b++){const R=v()*Math.PI*2,m=b<y?v()*2-1:(v()+v()+v()-1.5)*.33,x=Math.sqrt(1-m*m);l.set(Math.cos(R)*x,m,Math.sin(R)*x).multiplyScalar(f+v()*g).applyQuaternion(r),t.push(l.x,l.y,l.z);const w=v();c.setHSL(w<.12?.055+w*.35:.55+w*.15,.09+v()*.23,.62+v()*.3),s.push(c.r,c.g,c.b),a.push(1+v()**3*2.4)}const n=new me;n.setAttribute("position",new Q(t,3)),n.setAttribute("color",new Q(s,3)),n.setAttribute("aSize",new Q(a,1)),this.material=new B({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Be}
        attribute float aSize; uniform float uPixelRatio; uniform bool uHaze; uniform vec2 uOrbitalSky; varying vec4 vColor;
        uniform vec4 uNearPan, uFarPan;
        void main(){
          float shellRadius=length(position);
          vec4 pan=shellRadius<12000. ? uNearPan : uFarPan;
          vec3 star=position+2.*cross(pan.xyz,cross(pan.xyz,position)+pan.w*position);
          vec3 skyRay=star+(modelMatrix[3].xyz-cameraPosition);
          float distanceToEye=length(skyRay);
          float elevation=skyRay.y/distanceToEye;
          float sky=mix(uOrbitalSky.x,uOrbitalSky.y,smoothstep(-.18,.18,elevation));
          // Some of the inner shell lies in front of the local orbital haze.
          float foreground=1.-smoothstep(9500.,12000.,shellRadius);
          sky=mix(sky,1.,.82*foreground);
          vColor=vec4(color*(uHaze ? 1.-gasExtinction(distanceToEye) : 1.),sky);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(star,1.);
          // Optical shell depth changes the apparent angle. Game bodies always occlude the sky.
          gl_Position.z=gl_Position.w;
          gl_PointSize=aSize*uPixelRatio;
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new je(n,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const h=[],d=[];for(let S=0;S<5600;S++){const y=e()*Math.PI*2,f=300+Math.pow(e(),.65)*10800,g=(e()+e()+e()-1.5)*3300;h.push(f*Math.cos(y),g+f*.19*Math.sin(y*2),f*Math.sin(y)),d.push(.45+e()**4*3.8)}const p=new me;p.setAttribute("position",new Q(h,3)),p.setAttribute("aSize",new Q(d,1)),this.dust=new je(p,new B({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Be}
        attribute float aSize; uniform float uFocal, uPixelRatio; uniform bool uHaze;
        varying float vLight;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          float px=aSize*uFocal/max(1.,-mv.z);
          gl_PointSize=clamp(px,.85*uPixelRatio,3.4*uPixelRatio);
          vLight=clamp(px/uPixelRatio,.07,.8)*smoothstep(8.,85.,-mv.z);
          if(uHaze) vLight*=1.-gasExtinction(length(mv.xyz));
          gl_Position=projectionMatrix*mv;
          // Dust keeps its parallax while resolved celestial surfaces occlude it.
          gl_Position.z=gl_Position.w*.9999999;
        }`,fragmentShader:`varying float vLight;
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,t){const s=e.getWorldDirection(new L).cross(t),a=s.length();if(a<1e-10)return;s.divideScalar(a);const i=new Y;this.nearPan.premultiply(i.setFromAxisAngle(s,a*.06)).normalize(),this.farPan.premultiply(i.setFromAxisAngle(s,a*.022)).normalize()}update(e,t,s,a,i){const r=4800*Math.tanh(Math.log(Math.max(1,t)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-r).add(e.position),this.haze.value=i,this.material.uniforms.uDensity.value=.72+Math.min(1,t/2500)*.23,this.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uFocal.value=a*s}dispose(){this.group.traverse(e=>{e instanceof je&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Va=`
uniform float uMeshSegments;
varying vec3 vLocalStarlight;
float terrainDaylight(vec3 radial,float receiver,float solar,float disc,float amplitude) {
  float coreRatio=min(1.,(1.-amplitude)/receiver);
  float horizon=-sqrt(max(0.,1.-coreRatio*coreRatio));
  float cosElevation=sqrt(max(0.,1.-solar*solar));
  float center=solar*sqrt(1.-disc*disc), halfWidth=disc*cosElevation;
  float upperLimb=solar>0. && cosElevation<disc ? 1. : center+halfWidth;
  float lowerLimb=solar<0. && cosElevation<disc ? -1. : center-halfWidth;
  if(upperLimb<=horizon) return 0.;
  if(solar>.99999) return 1.;
  vec3 light=normalize(vLocalStarlight);
  vec3 tangent=normalize(light-dot(light,radial)*radial);
  float level=max(0.,log2(float(textureSize(uTerrain,0).x)/uMeshSegments)-.6);
  float q=max(.016,3.141593/uMeshSegments);
  for(int i=0;i<16;i++) {
    // q is tan(arc distance). Project each candidate onto the tangent plane
    // at the receiver, accounting for curvature on both sides of the terminator.
    float radialFactor=sqrt(1.+q*q);
    float upper=(1.-receiver*radialFactor/(1.+amplitude))/q;
    if(upper*inversesqrt(1.+upper*upper)<lowerLimb) break;
    vec3 dir=(radial+q*tangent)/radialFactor;
    vec2 uv=vec2(atan(dir.z,-dir.x)*.159154943,.5+asin(clamp(dir.y,-1.,1.))*.318309886);
    float height=textureLod(uTerrain,terrainUV(uv),level).r;
    float radius=1.+amplitude*(2.*height-1.);
    float slope=(1.-receiver*radialFactor/radius)/q;
    horizon=max(horizon,slope*inversesqrt(1.+slope*slope));
    if(horizon>=upperLimb) return 0.;
    q*=1.35;
  }
  if(horizon<=lowerLimb) return 1.;
  // Fraction of a circular photosphere above a locally straight skyline.
  float d=clamp((solar*sqrt(max(0.,1.-horizon*horizon))-horizon*cosElevation)/disc,-1.,1.);
  return .5+(asin(d)+d*sqrt(max(0.,1.-d*d)))*.318309886;
}`,Ut=`
${_t}
uniform bool uMediumEnabled;
varying vec4 vGasPath;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying float vRadius;
void projectBody(vec3 vertex) {
  vLocal=position;
  vCenter=modelMatrix[3].xyz;
  vRadius=length(modelMatrix[0].xyz);
  vNormal=normalize(mat3(modelMatrix)*normal);
  vWorld=(modelMatrix*vec4(vertex,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  vec3 sight=vWorld-cameraPosition;
  float dist=length(sight);
  vGasPath=uMediumEnabled ? gasPath(sight/max(dist,.001),dist) : vec4(0.,0.,0.,1.);
}`,Ke=`${Ut}
void main(){projectBody(position);}`,Je=`
uniform sampler2D uTerrain;
uniform float uWeatherTime;
#ifdef HEIGHT_PASS
uniform float uMeshSegments;
vec4 deckSample(vec2 uv) {
  float level=max(0.,log2(float(textureSize(uTerrain,0).x)/uMeshSegments)-.6);
  return textureLod(uTerrain,uv,level);
}
#else
vec4 deckSample(vec2 uv) { return texture(uTerrain,uv); }
#endif
vec4 gasDeck(vec2 uv, float altitude) {
  float latitude=(uv.y-.5)*3.14159265;
  float jet=sin(12.*latitude+.90*sin(4.*latitude)+altitude*.67);
  vec2 wind=vec2((.061+.049*altitude)*jet*cos(latitude),
                 .0055*sin(5.*latitude+altitude)*cos(latitude));
  float phase=fract(uWeatherTime*.031+.23*altitude);
  uv.x+=uWeatherTime*(.00115-.00225*altitude);
  vec4 a=deckSample(uv+wind*(phase-.5));
  vec4 b=deckSample(uv+wind*(fract(phase+.5)-.5));
  return mix(a,b,abs(2.*phase-1.));
}`,$t=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,Kt=`
#define HEIGHT_PASS
${Ut}
${Je}
${$t}
uniform float uRelief,uReliefScale,uSurfaceDetail;
uniform int uKind;
uniform vec4 uDetailSwitches;
varying vec2 vTerrainUv;
vec3 reliefVertex(float altitude) {
  vTerrainUv=terrainUV(uv);
  vec3 local=position;
  if(uKind==5) local.y*=.955;
  if(uDetailSwitches.z<.5) return local;
  float height;
  if(uKind==5 && uSurfaceDetail*uDetailSwitches.x>0.) {
    vec2 windUV=altitude>0. ? vec2(vTerrainUv.x+.217,.5+(vTerrainUv.y-.5)*.93) : vTerrainUv;
    height=gasDeck(windUV,altitude).r;
  } else height=deckSample(vTerrainUv).r;
  return local*(1.+uRelief*uReliefScale*(2.*height-1.));
}`,qa=`${Kt}
void main() { projectBody(reliefVertex(1.)); }`,bt=`${Kt}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,Ht=`
uniform sampler2D uRingMap;
uniform vec2 uRingBounds;
uniform vec3 uRingNormal;
uniform float uRingOpacity;
uniform bool uFineSurfaceLight;
float ringTransmission(vec3 p,vec3 l,float starDistance,float sunAngle) {
  if(uShadowCount==0 || uRingBounds.y<=0.) return 1.;
  float cosine=dot(uRingNormal,l);
  if(abs(cosine)<.002) return 1.;
  float t=-dot(p,uRingNormal)/cosine;
  if(t<=0. || t>=starDistance) return 1.;
  float r=length(p+t*l), span=uRingBounds.y-uRingBounds.x;
  float u=(r-uRingBounds.x)/span;
  float penumbra=sunAngle*t/(span*max(abs(cosine),.07));
  if(u< -penumbra || u>1.+penumbra) return 1.;
  float w=max(fwidth(u),.52*penumbra);
  float level=max(0.,log2(max(.001,w)*1024.));
  vec2 uv=vec2(u,.5);
  float a=textureLod(uRingMap,uv,level).a;
  // One mip-filtered optical depth resolves the broad penumbra on a tight budget.
  float tau=-1.55/max(abs(cosine),.13);
  if(!uFineSurfaceLight || penumbra<.001) return mix(1.,exp(tau*a),uRingOpacity);
  float b=textureLod(uRingMap,uv+vec2(.68*penumbra,0.),level).a;
  float c=textureLod(uRingMap,uv-vec2(.68*penumbra,0.),level).a;
  vec3 clear=exp(tau*vec3(a,b,c));
  return mix(1.,dot(clear,vec3(.5,.25,.25)),uRingOpacity);
}`,Na=`
${ge}
#define RECEIVER_CULLING
${Ee}
${Ht}
${Je}
uniform vec3 uBase,uAccent,uStar,uStarlight;
uniform float uOpacity,uCloudShell;
varying vec3 vWorld,vNormal,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;
void main() {
  vec2 uv=vec2(vTerrainUv.x+.217,.5+(vTerrainUv.y-.5)*.93);
  vec4 cloud=gasDeck(uv,1.);
  float wisps=smoothstep(.49,.76,.66*cloud.a+.34*cloud.g);
  float opticalDepth=.58*wisps*(.43+.57*cloud.g)+.13*cloud.b;
  vec3 n=normalize(vNormal), l=normalize(uStar-vWorld), v=normalize(cameraPosition-vWorld);
  float mu=max(dot(n,v),0.), solar=dot(n,l);
  float alpha=1.-exp(-opticalDepth/max(mu,.16));
  if(alpha<.006) discard;
  // The dilute upper clouds reveal the deeper deck between streaks.
  vec3 tint=mix(mix(uBase,uAccent,.63),vec3(.91,.91,.86),.42+.33*wisps);
  float day=smoothstep(-.06,.12,solar)*sqrt(max(solar,0.));
  float radius=vRadius/uCloudShell, distanceToStar=distance(uStar,vWorld);
  float light=day*sunlight(vWorld,uStar)*ringTransmission(
    (vWorld-vCenter)/radius,l,distanceToStar/radius,uStarRadius/distanceToStar);
  gl_FragColor=vec4(throughGas(tint*(.008+light*uStarlight*1.17),vGasPath),uOpacity*alpha);
  #include <colorspace_fragment>
}`,wt=`
precision highp sampler3D;
${da}
${ge}
#define RECEIVER_CULLING
${Ee}
${Ht}
${Je}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${Sa}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${$t}
${Va}
uniform sampler2D uTerrainSlope;
void main() {
  vec3 p=normalize(vLocal),n=normalize(vNormal);
  vec4 terrain;
  if(uKind==5 && uSurfaceDetail*uDetailSwitches.x>0.) {
    terrain=gasDeck(vTerrainUv,0.);
    if(uSurfaceDetail<1.) terrain=mix(texture(uTerrain,vTerrainUv),terrain,uSurfaceDetail);
  } else terrain=texture(uTerrain,vTerrainUv);
  // Pigment, relief and weather are always present. Add sub-texel grain only
  // when measured cadence permits its trilinear 3D fetch.
  vec2 grain=uFineSurfaceLight ? texture(uGrain,p*6.9+vec3(.13,.29,.57)).rg
                              : vec2(.38+.24*terrain.a,.42+.16*terrain.g);
  float pigment=terrain.g,feature=terrain.b,aux=terrain.a;
  vec3 col;
  float liquid=0.,ice=0.,molten=0.,cloud=0.;
  if(uKind==0) {
    col=mix(uBase*.42,uAccent*.92,pigment);
    col*=1.-.32*aux; col=mix(col,uAccent*1.12,feature*.69);
  } else if(uKind==1) {
    col=mix(uAccent*.91,uBase*.77,pigment);
    col*=.82+.22*aux; col=mix(col,uBase*.38,feature*.72);
  } else if(uKind==2) {
    col=mix(uBase*.63,vec3(.15,.113,.112),pigment)*(.62+.5*grain.g);
    molten=feature; col=mix(col,uAccent*.50,aux*.66);
  } else if(uKind==3) {
    col=mix(uBase*.58,uAccent*1.04,pigment)*(.87+.17*aux);
    col=mix(col,uBase*vec3(.22,.43,.57),feature*.84);
    col=mix(col,vec3(.75,.85,.89),smoothstep(.58,.98,aux)*.69);
    ice=.34+.53*aux;
  } else if(uKind==4) {
    liquid=1.-pigment;
    vec3 sea=mix(uBase*.42,mix(uBase*1.5,vec3(.028,.28,.26),.47),pow(clamp(aux/.44,0.,1.),3.));
    vec3 verdant=mix(vec3(.08,.16,.065),uAccent*.75,.57+.26*grain.r);
    vec3 land=mix(verdant,vec3(.45,.35,.245),smoothstep(.36,.76,feature));
    land=mix(land,vec3(.84,.86,.81),smoothstep(.69,.93,feature));
    col=mix(sea,land,pigment);
    float polar=smoothstep(.45,.97,aux);
    ice=polar; liquid*=(1.-polar); col=mix(col,vec3(.73,.83,.82),polar);
    vec2 currents=texture(uGrain,p*1.17+vec3(uCloudPhase,.281,.71)).rg;
    float weather=texture(uGrain,p*2.63+vec3(.38*currents.y,.27*currents.x,uCloudPhase)).r;
    cloud=uDetailSwitches.x*smoothstep(.51,.69,.58*weather+.42*currents.x);
    col=mix(col,vec3(.84,.89,.94),cloud*.92); liquid*=1.-cloud;
  } else if(uKind==5) {
    col=mix(uBase*.52,uAccent*1.06,pigment)*(.79+.42*aux);
    vec3 vortex=mix(uBase*vec3(1.36,.85,.71),uAccent*1.21,smoothstep(.30,.74,aux));
    col=mix(col,vortex,feature*.88);
  } else if(uKind==6) {
    col=mix(uBase*.51,uAccent*.68,pigment*.74)*(.68+.47*aux);
    col=mix(col,uAccent*1.17,feature*.81);
  } else {
    col=mix(uBase*.48,uAccent*.92,pigment)*(.67+.31*aux);
    col=mix(col,mix(uAccent,vec3(.64,.89,.96),.47),feature*.79);
  }
  col*=.93+.13*grain.r;
  vec3 east=vEast*inversesqrt(max(dot(vEast,vEast),1.e-12)), north=cross(n,east);
  vec2 slopeMap=vec2(0.);
  if(uRelief>0.) {
    slopeMap=(texture(uTerrainSlope,vTerrainUv).rg-.5)*2.5;
    slopeMap.y=slopeMap.y*uMapFrame.y+2.*uMapFrame.z*length(p.xz)*slopeMap.x;
    slopeMap*=uRelief*uReliefScale/.05;
  }
  slopeMap+=(grain-vec2(.5,.65))*(.055+.07*liquid);
  if(uKind==7) slopeMap+=.195*vec2(cos(6.283*aux),sin(6.283*aux));
  vec3 terrainNormal=normalize(n-uDetailSwitches.z*(east*slopeMap.x+north*slopeMap.y));
  vec3 toStar=uStar-vWorld,l=normalize(toStar),v=normalize(cameraPosition-vWorld);
  float mu=clamp(dot(n,v),0.,1.),solar=dot(n,l);
  float slope=dot(terrainNormal,l);
  float lit=0.;
  float stellarDisc=clamp(uStarRadius/max(length(toStar),.001),.00001,1.);
  float limb=clamp(stellarDisc,.001,.08);
  float terrainWeight=0.;
  if(uShadowCount>0 && uKind!=5 && uDetailSwitches.z>.5 && uRelief>0.)
    terrainWeight=smoothstep(48.,96.,uMeshSegments);
  float terrainDay=1.;
  if(terrainWeight>0.) terrainDay=terrainDaylight(p,length(vLocal),solar,stellarDisc,uRelief*uReliefScale);
  if(solar>-.16 || (terrainWeight>0. && terrainDay>0.))
    lit=sunlight(vWorld,uStar)*ringTransmission((vWorld-vCenter)/vRadius,l,length(toStar)/vRadius,uStarRadius/length(toStar));
  float direct=pow(max(0.,slope),.73)*mix(smoothstep(-.105,.07,solar),terrainDay,terrainWeight)*lit;
  // Airless terrain gets a small exposure floor and a finite stellar terminator.
  float air=clamp(uAtmosphere,0.,1.);
  float vacuumDirect=max(0.,slope)*mix(smoothstep(-limb,limb,solar),terrainDay,terrainWeight)*lit;
  float surfaceLight=lit*mix(1.,terrainDay,terrainWeight);
  // Broad sky light still distinguishes a sunken floor from an exposed rim at night.
  float skyView=1.;
  if(uSurfaceDetail>.01 && uKind!=5 && uDetailSwitches.z>.5) {
    float neighbourhood=log2(float(textureSize(uTerrain,0).x)/90.);
    float surrounding=textureLod(uTerrain,vTerrainUv,neighbourhood).r;
    skyView=1.-clamp((surrounding-terrain.r)*3.4,0.,.68)*uSurfaceDetail*uReliefScale;
  }
  vec3 light=col*(.004*skyView+uStarlight*1.14*mix(vacuumDirect,direct,air));
  #ifdef ORBITAL_EXPOSURE
    // Lift the photographic toe using the material's albedo and sky visibility.
    // This preserves colour, strata and terrain occlusion in the night exposure.
    light+=vec3(.028,.032,.039)*sqrt(max(col,vec3(0.)))*skyView*(1.-smoothstep(-.12,.18,solar));
  #endif
  // Grazing starlight catches terrain, cloud tops and minerals differently.
  // The actual stellar visibility and relief horizon still mask the bright limb.
  vec2 shoulder=orbitalGrazing(terrainNormal,v,l);
  float phaseFill=smoothstep(-.88,-.03,solar)*(1.-smoothstep(.18,.76,solar));
  float brightRim=shoulder.x*surfaceLight*smoothstep(-.055,.16,solar);
  vec3 rockTint=mix(col,vec3(.55,.53,.49),.17+.18*ice);
  light+=uStarlight*(brightRim*rockTint*(.57+.55*ice+.36*liquid+.20*cloud));
  light+=col*vec3(.18,.225,.28)*shoulder.y*phaseFill*skyView*(.64+.36*terrainDay);
  if((liquid>0. || ice>0.) && solar>0. && surfaceLight>0.) {
    vec3 h=normalize(v+l);
    float shine=pow(max(dot(terrainNormal,h),0.),mix(120.,280.,liquid));
    float fresnel=.07+.93*pow(1.-max(dot(v,h),0.),5.);
    light+=uStarlight*(liquid*2.5+ice*.64)*shine*(.24+fresnel)*solar*surfaceLight;
    if(uKind==3 && uSurfaceDetail>0.) {
      // Snow scatters broadly; the smoother exposed ice shelves reflect the
      // stellar disc in a tight lobe clipped by the fractured edges and shadow.
      float clearIce=(1.-feature)*(.34+.66*(1.-aux));
      vec3 sheet=normalize(mix(n,terrainNormal,.32));
      float reflection=max(0.,dot(sheet,h));
      float broad=.22*pow(reflection,27.);
      float glint=2.65*clearIce*pow(reflection,mix(140.,420.,clearIce));
      light+=uStarlight*mix(vec3(.82,.94,1.),vec3(1.),clearIce)
             *(broad+glint)*(.45+.55*fresnel)*sqrt(solar)*surfaceLight*uSurfaceDetail;
    }
  }
  if(uKind>=6 && solar>0. && surfaceLight>0.) {
    vec3 h=normalize(v+l);
    float facet=max(0.,dot(terrainNormal,h));
    if(uKind==6) {
      vec3 metal=mix(uBase,uAccent,.37+.50*feature);
      light+=uStarlight*metal*(1.8*pow(facet,19.)+3.8*aux*pow(facet,110.))*surfaceLight*solar;
    } else {
      vec3 mineral=mix(vec3(.76,.91,1.),uAccent,.29);
      light+=uStarlight*mineral*(.24*pow(facet,21.)+2.35*pow(facet,185.))*surfaceLight*solar;
    }
  }
  if(uKind==2 && uDetailSwitches.y>.5) {
    // The channel core is incandescent even on the night side. The wider,
    // cooler flow bed stores heat and illuminates the adjacent crust.
    float pulse=.5+.5*sin(uWeatherTime*.63+6.1*pigment+8.*aux+1.4*sin(uWeatherTime*.21+8.*p.y));
    float heat=molten*(.76+.24*mix(.5,pulse,uSurfaceDetail));
    vec3 ember=mix(vec3(.69,.038,.004),uAccent,.25);
    light+=ember*(.22*aux*aux+.27*heat)
          +mix(vec3(1.,.17,.016),vec3(1.,.80,.32),heat*heat)*(1.9*heat);
  }
  if(uAtmosphere>0. && lit>0.) {
    float horizon=pow(1.-mu,3.)*uAtmosphere;
    float twilight=1.-smoothstep(.03,.52,abs(solar));
    vec3 air=mix(uAtmosphereColor,vec3(.86,.38,.18),twilight*.49);
    light+=air*uStarlight*horizon*(.35+.40*twilight)*smoothstep(-.16,.39,solar)*lit;
  }
  if(uSettled>.5 && solar<.12 && uSurfaceDetail>.02) {
    // Clusters follow terrain coordinates as the planet turns. Large pixels suppress aliasing.
    vec2 grid=vTerrainUv*vec2(290.,145.);
    vec2 cell=floor(grid);
    float seed=fract(sin(dot(cell,vec2(37.3,19.7)))*4375.19);
    float clusters=smoothstep(.46,.66,texture(uTerrain,vTerrainUv*3.).g);
    float lamp=exp(-13.*dot(fract(grid)-.5,fract(grid)-.5))*step(.79,seed)*clusters;
    float night=(1.-smoothstep(-.32,.12,solar))*(1.-cloud*.83);
    light+=vec3(1.2,.64,.20)*lamp*night*uSurfaceDetail/(1.+dot(fwidth(grid),fwidth(grid)));
  }
  light+=beamIrradiance(vWorld,n,cameraPosition,.12);
  if(uBlast.w>0.) {
    vec3 delta=uBlast.xyz-vWorld;
    float spread=dot(delta,delta)/(uBlast.w*uBlast.w);
    light+=uBlastTint*max(.04,dot(n,normalize(delta+vec3(.0001))))/(1.+7.*spread);
  }
  gl_FragColor=vec4(throughGas(light,vGasPath),uOpacity);
  #include <colorspace_fragment>
}`,Ga=`
#define RECEIVER_CULLING
${Ee}
uniform vec3 uColor,uStar,uStarlight;
uniform float uOpacity,uShell;
varying vec3 vWorld,vCenter;
varying float vRadius;
varying vec4 vGasPath;
void main() {
  vec3 v=normalize(cameraPosition-vWorld);
  vec3 fromCenter=(vWorld-vCenter)/vRadius;
  vec3 tangent=fromCenter-v*dot(fromCenter,v);
  float b=length(tangent);
  if(b*uShell<.925) discard;
  float altitude=clamp((b*uShell-1.)/(uShell-1.),0.,1.);
  float column=exp(-3.6*altitude)*(1.-smoothstep(.63,1.,altitude));
  vec3 n=tangent/max(b,.001), l=normalize(uStar-vWorld);
  float solar=dot(n,l), twilight=exp(-9.*abs(solar+.015));
  float day=smoothstep(-.16,.33,solar);
  float forward=pow(max(dot(-l,v),0.),5.);
  vec3 spectrum=mix(uColor,vec3(1.,.42,.16),twilight*.63)*(.49+.51*uStarlight);
  float strata=1.+.16*cos(altitude*24.)*smoothstep(0.,.25,altitude);
  float density=column*strata*(.55+1.02*forward)*(day+.23*twilight)*uOpacity;
  gl_FragColor=vec4(spectrum*vGasPath.a,density*sunlight(vWorld,uStar));
  #include <colorspace_fragment>
}`,ja=`
${ge}
#define RECEIVER_CULLING
${Ee}
uniform sampler2D uRingMap;
uniform vec2 uOptics;
uniform vec3 uColor,uStar,uStarlight;
uniform float uInner,uOuter,uOpacity;
varying vec3 vLocal,vWorld,vNormal,vCenter;
varying vec4 vGasPath;
void main() {
  float u=(length(vLocal.xy)-uInner)/(uOuter-uInner);
  vec4 band=texture(uRingMap,vec2(u,.5));
  if(band.a<.002) discard;
  vec3 n=normalize(vNormal),l=normalize(uStar-vWorld),v=normalize(cameraPosition-vWorld);
  vec3 radial=normalize(vWorld-vCenter);
  float mu=abs(dot(n,v)),incidence=abs(dot(n,l)), phase=dot(l,v);
  float tau=1.55*band.a;
  float opacity=1.-exp(-tau/max(mu,.13));
  float reflected=smoothstep(-.065,.065,dot(n,v)*dot(n,l));
  float shadow=sunlight(vWorld,uStar);
  vec3 h=l+v; h*=inversesqrt(max(dot(h,h),.0001));
  // Weakly aligned grains give different azimuths of the same band different glints.
  vec3 tangent=cross(n,radial);
  float grainLobe=pow(max(0.,1.-dot(tangent,h)*dot(tangent,h)),12.);
  float anisotropy=.18+.82*grainLobe;
  float glint=pow(abs(dot(n,h)),12.+25.*uOptics.x)*(.45+.55*anisotropy)
    +(.14+.29*max(phase,0.))*grainLobe*(.45+.55*reflected)
    +.21*pow(max(phase,0.),10.)*anisotropy;
  float forward=pow(max(-phase,0.),5.);
  float diffuse=(.32+.73*sqrt(incidence))*(.69+.31*reflected);
  vec3 tint=band.rgb*mix(vec3(1.),uColor,.37);
  vec3 scatter=tint*(diffuse+(.22+.85*uOptics.y)*forward*exp(-.9*tau));
  scatter+=mix(tint,vec3(1.),.76)*uOptics.x*glint*(.57+.72*incidence);
  vec3 radiance=tint*.006+uStarlight*shadow*scatter;
  gl_FragColor=vec4(throughGas(radiance,vGasPath),uOpacity*opacity);
  #include <colorspace_fragment>
}`,_a=`
${ge}
varying vec4 vGasPath;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uCool;
uniform float uTime, uSeed, uSurfaceWeight, uFocusWeight, uRadiance;
varying vec3 vLocal,vNormal,vWorld;
void main(){
  vec3 p=normalize(vLocal), drift=vec3(.081,-.049,.062)*uTime;
  vec3 uv=p*.66 + uSeed;
  vec2 field=texture(uNoise,uv + drift*.09).rg;
  vec2 cells=texture(uNoise,p*3.8+field.r*.35+drift*.68).rg;
  float fine=texture(uNoise,p.zxy*11.7+cells.r*.27+drift*1.09).g;
  float facula=smoothstep(.47,.79,cells.g*.68+fine*.32);
  float lanes=smoothstep(.27,.72,cells.r+.27*(fine-.5));
  float spots=smoothstep(.69,.81,field.r)*smoothstep(.40,.60,cells.r);
  float mu=clamp(dot(normalize(vNormal),normalize(cameraPosition-vWorld)),0.,1.);
  float limb=.43+.57*mu;
  vec3 light=mix(uCool,uColor,.48+.48*lanes);
  light *= (.84+.22*lanes+.30*facula)*(1.-.53*spots)*limb;
  light += vec3(.085)*facula*(.32+.68*mu);
  gl_FragColor=vec4(throughGas(light*uRadiance,vGasPath),uSurfaceWeight*uFocusWeight);
  #include <colorspace_fragment>
}`,Ua=`
${Be}
uniform bool uMediumEnabled;
varying float vTransmission;
uniform float uExtent,uPoint,uSeed,uLightPhase;
varying vec3 vShimmer;
varying vec2 vPoint;
varying vec3 vRight,vUp;
void main(){
  vPoint=position.xy*uExtent;
  vRight=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vUp=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vShimmer=vec3(0.);
  if(uPoint>0.) {
    // Integer harmonics join continuously at the phase wrap. Each source has its own timing.
    float slow=sin(uLightPhase*(67.+floor(29.*fract(uSeed*.63)))+uSeed*4.73);
    float ripple=sin(uLightPhase*(149.+floor(31.*fract(uSeed*1.71)))+uSeed*8.11+.62*slow);
    float fine=sin(uLightPhase*(257.+floor(47.*fract(uSeed*.41)))+uSeed*3.83+.48*ripple);
    vec3 drift=vec3(slow,ripple,fine);
    vShimmer=vec3(dot(drift,vec3(.53,.32,.15)),dot(vRight,drift),dot(vUp,drift));
  }
  vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
  vTransmission=uMediumEnabled ? 1.-gasExtinction(length(center.xyz)) : 1.;
  center.xy+=vPoint*length(modelMatrix[0].xyz);
  gl_Position=projectionMatrix*center;
}`,$a=`
varying float vTransmission;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uGas, uHalo;
uniform float uTime,uSeed,uBloom,uPlasma,uVisible,uPoint,uFlux,uExtent,uWeight,uBlurVariance;
varying vec3 vShimmer;
varying vec2 vPoint;
varying vec3 vRight,vUp;
void main() {
  float r=length(vPoint);
  if(r>uExtent) discard;
  float limb=max(0.,r-1.);
  vec3 light=vec3(0.);
  if(uPoint<.999 && r> .94 && limb<.64) {
    vec3 n=(vRight*vPoint.x+vUp*vPoint.y)/max(.001,r);
    vec2 filaments=texture(uNoise, n*1.9 + vec3(limb*.7,-limb*.62,uSeed+uTime*.034)).rg;
    float knots=smoothstep(.50,.79,texture(uNoise,n*.65+uSeed+vec3(uTime*.012,0.,0.)).r);
    float fibers=smoothstep(.38,.83,filaments.g);
    float height=.014+uPlasma*(.030*fibers+.17*knots*fibers);
    float jets=exp(-limb/height)*(1.-smoothstep(.21,.44,limb));
    light+=mix(uHalo,uGas,.72)*jets*(.44+.34*fibers)*(1.-uPoint);
  }
  // A resolved star can cover millions of pixels. Only its corona needs this pass.
  if(uPoint<1. && uBloom>0.) {
    float broad=.175*exp(-4.5*limb)+.009*exp(-1.9*limb);
    light+=uVisible*uHalo*broad*(1.-uPoint)*uFlux;
  }
  if(uPoint>0.) {
    // Pixel-integrated hot core. The source stays centred at every subpixel position.
    float px=fwidth(vPoint.x), variance=.16+px*px/12.+uBlurVariance;
    float core=(.61/variance)*exp(-.5*r*r/variance);
    vec3 point=mix(uColor,vec3(1.),.69)*core*(1.+.045*vShimmer.x);
    if(uBloom>0.) {
      // Smooth scattering tails; only the dim outer light shifts around the core.
      vec2 offset=vPoint-.38*vShimmer.yz;
      float wing=1./(1.+.22*dot(offset,offset)*(1.-.17*vShimmer.x));
      float skirt=1./(1.+1.46*r*r);
      point+=uFlux*(mix(uHalo,uColor,.30)*.57*skirt*skirt
                   +uHalo*(.135+.045*vShimmer.x)*wing*wing);
    }
    light+=uVisible*uPoint*point;
  }
  light*=1.-smoothstep(uExtent*.70,uExtent,r);
  gl_FragColor=vec4(light*vTransmission,uWeight);
  #include <colorspace_fragment>
}`;function Ka(o){const e=F(o),t=[],s=[],a=[],i=[];for(let l=0;l<15;l++){const c=e()*2*Math.PI,n=e()*2-1,u=Math.sqrt(1-n*n),h=new L(u*Math.cos(c),n,u*Math.sin(c)),d=new L().crossVectors(h,Math.abs(n)>.9?new L(1,0,0):new L(0,1,0)).normalize();d.applyAxisAngle(h,e()*2*Math.PI);const p=new L().crossVectors(h,d),S=.045+.24*e()**2,y=.075+.18*e(),f=e()*6.28;for(let g=0;g<3;g++){const v=t.length/3,b=(g-1)*.012,R=m=>{const x=Math.sin(Math.PI*m);return h.clone().addScaledVector(d,(2*m-1)*y).addScaledVector(p,b+x*(.11*Math.sin(f+3.7*m)+.024*Math.sin(f*2+8*m)+b)).normalize().multiplyScalar(.981+(S+b)*x*(.83+.23*Math.sin(f+3.2*m)))};for(let m=0;m<=18;m++){const x=m/18,w=R(x),T=R(x+.001).sub(R(x-.001)).normalize();for(const M of[-1,1])t.push(w.x,w.y,w.z),s.push(T.x,T.y,T.z),a.push(M,x,f+g*.42,g===1?.029:.013);if(m<18){const M=v+2*m;i.push(M,M+1,M+2,M+2,M+1,M+3)}}}}const r=new me;return r.setAttribute("position",new Q(t,3)),r.setAttribute("aTangent",new Q(s,3)),r.setAttribute("aRibbon",new Q(a,4)),r.setIndex(i),r}const Ha=`
attribute vec3 aTangent; attribute vec4 aRibbon;
uniform float uTime;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float arch=sin(3.14159*aRibbon.y);
  float surge=sin(uTime*1.13+aRibbon.z+1.7*aRibbon.y);
  vec3 p=position*(1.+arch*(.036*surge+.013*sin(uTime*2.14+4.*aRibbon.y+aRibbon.z)));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vec3 t=mat3(modelViewMatrix)*aTangent;
  vec3 side=cross(normalize(t),normalize(-mv.xyz));
  mv.xyz+=side*length(modelMatrix[0].xyz)*aRibbon.x*aRibbon.w;
  gl_Position=projectionMatrix*mv;
  float mu=dot(normalize(mat3(modelViewMatrix)*p),normalize(-mv.xyz));
  vLimb=1.-smoothstep(.0,.70,mu);
  vRibbon=aRibbon.xyz;
}`,Qa=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Cs{group=new Oe;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(e,t,s,a,i,r,l={value:0},c={value:0}){this.color=i,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.uniforms={uNoise:{value:a},...r,uColor:{value:this.color},uCool:{value:Vt(e.temperatureK*.7)},uHalo:{value:new W(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new W(16539961).lerp(new W(8433640),G(5400,9e3,e.temperatureK))},uTime:c,uSeed:{value:N(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:l,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const n={uniforms:this.uniforms};this.surface=new U(t,new B({...n,vertexShader:Ke,fragmentShader:_a,transparent:!0})),this.arcs=new U(Ka(N(e.id)),new B({...n,vertexShader:Ha,fragmentShader:Qa,transparent:!0,side:Ot,depthWrite:!1,blending:Ie,forceSinglePass:!0})),this.halo=new U(s,new B({...n,vertexShader:Ua,fragmentShader:$a,transparent:!0,depthWrite:!1,blending:Ie})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,t,s,a=+(e.mode==="model"),i=2*e.radius/Math.max(e.pixels,1e-6),r=+(e.mode==="model")){if(this.uniforms.uWeight.value=a,this.group.visible=a>0,!this.group.visible)return;const l=e.naturalPixels??e.pixels,c=r*G(9,26,l),n=Math.min(e.pixels/2,1.04+.53*this.uniforms.uFlux.value)*i;this.opticalRadius=I.lerp(n,e.radius,c),this.group.scale.setScalar(this.opticalRadius);const u=a*r*G(10,23,l);this.uniforms.uSurfaceWeight.value=u,this.surface.material.depthWrite=u>.99,this.surface.visible=u>.001,this.surface.rotation.y=t%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=s.plasma&&c>0&&l>25;const h=this.uniforms;h.uPoint.value=1-c,h.uExtent.value=s.bloom?3.2+6.8*(1-c):1.7,h.uPlasma.value=Number(s.plasma),h.uBloom.value=Number(s.bloom),h.uStrength.value=a*r*G(25,65,l)}photograph(e,t){this.group.scale.setScalar(e),this.opticalRadius=e,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=t}get weight(){return this.uniforms.uWeight.value}transmission(e,t,s){const a=this.uniforms;a.uBlurVariance.value=s*s,a.uExtent.value=Math.max(a.uExtent.value,3*s),a.uFocusWeight.value=t,this.surface.material.depthWrite=a.uSurfaceWeight.value*t>.99,a.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const te=2*Math.PI,He=5.25;function Xa(o,e,t){const s=F(N(`open-cloud:1:${o}`)),a=[...t],i=s()*te,r=Math.cos(i),l=Math.sin(i),c=.48+s()*.5;for(;a.length<e;)for(let n=0;;n++){let u,h;if(n<32){const d=s()<.7,p=d?a[Math.floor(s()*a.length)]:[0,0,0],S=s()*te,y=d?5.5+7*s():(10+e)*Math.sqrt(s()),f=Math.cos(S)*y,g=Math.sin(S)*y*c;u=p[0]+f*r-g*l,h=p[2]+f*l+g*r}else if(e>12){const d=(n-32)%25;u=11*(d%5-2),h=11*(Math.floor(d/5)-2)}else{const d=i+(n-32)*te/e;u=26*Math.cos(d),h=26*Math.sin(d)}if(!(Math.hypot(u,h)>28&&(e<=12||n<32)||a.some(([d,,p])=>Math.hypot(u-d,h-p)<He))){a.push([u,.14*(u*r+h*l)+(s()-.5)*4,h]);break}}return a}function Za(o,e){if(e>12)return Ya(o,e);const t=F(N(`constellation:1:${o}`)),s=6.5+3*t(),a=te*t(),i=(t()<.5?-1:1)*(.19+.12*t()),r=[te*t(),te*t()],l=.8+2.8*t(),c=[[-s,0,0],[s,0,0]],n=e%2?[0,3*(t()-.5),(t()<.5?-1:1)*(3+9*t())]:void 0,u=n?[...c,n]:[...c];function h(f,g,v){for(let b=0;b<9;b++){const R=v?(b/8-.5)*Math.PI:t()<.65?r[f<0?0:1]+(t()-.5)*l:t()*te,m=v?0:g*(t()-.5)*.28,x=Math.sqrt(g*g-m*m),w=f*(s+x*Math.cos(R)),T=x*Math.sin(R);if(!(f*w<He/2)&&u.every(([M,,C])=>Math.hypot(w-M,T-C)>=He))return[w,m,T]}}for(;c.length+(n?1:0)<e;)for(let f=0;f<=24;f++){const g=f===24,v=g?18:c.length===2?5.8+t()*3.8:6+t()*(7+e*.48),b=h(-1,v,g),R=h(1,v,g);if(b&&R){c.push(b,R),u.push(b,R);break}if(g)throw new Error("Not enough space for the constellation.")}n&&c.push(n);const d=Math.cos(i),p=Math.sin(i),S=Math.cos(a),y=Math.sin(a);return c.map(([f,g,v])=>{const b=f*d-g*p;return[b*S-v*y,f*p+g*d,b*y+v*S]})}function Ya(o,e){const t=F(N(`duel-outer-reach:${o}`)),s=t()*te,a=6.5+3*t(),i=[[a,0,0],[a+6+2*t(),2*t()-1,2*t()-1]],r=[];for(const h of[7,14,21])for(const d of[-18,-9,9,18])r.push([h+t()-.5,6*t()-3,d+t()-.5]);for(;i.length<Math.floor(e/2);)i.push(r.splice(Math.floor(t()*r.length),1)[0]);const l=[],c=Math.cos(s),n=Math.sin(s),u=(h,d,p)=>[h*c-p*n,d,h*n+p*c];for(const[h,d,p]of i)l.push(u(-h,d,p),u(h,d,p));return e%2&&l.push(u(0,4*t()-2,10*t()-5)),l}const Ja="1.4.0",es={systemCount:8,planetsMin:5,planetsMax:8},Ls="PERSEUS-01",ne=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Le=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],Mt=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],St=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],ts={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},as={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},ss=(o,e)=>e===0?ts[o]:as[o][e-1],Rt=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function As(o,e=es,t="open",s,a,i){if(!o.trim()||o.length>100)throw new Error("The seed must contain 1 to 100 characters.");const r=ga.parse(e),l=N(`1.0.0:${o}`),c=F(l),n=[],u=Math.floor(c()*ne.length),h=c()*Math.PI*2,d=["desert","ocean","gas","ice","volcanic","rocky"],p=Array.from({length:r.systemCount},(y,f)=>{const g=`s-${l.toString(36)}-${f}`,v=F(N(`${g}:world`)),b=f<ne.length?ne[(u+f)%ne.length]:f<ne.length+Le.length?Le[(u+f-ne.length)%Le.length]:Mt[(u+f-ne.length-Le.length)%Mt.length],R=5.4+v()*2.2,m=a?.[f]??(r.planetCountMode==="auto"?ya(v()):r.planetsMin+Math.floor(v()*(r.planetsMax-r.planetsMin+1))),x={...Rt[(f+Math.floor(l%3))%Rt.length],id:`${g}-star`,name:b},w=F(N(`${g}:architecture`)),T=Math.floor(w()*3),M=[.24,.63,.37][T]*(1+.57*w()),C=1+Math.floor(w()*(m-1)),A=w();let P=.34+v()*.12;t!=="classic"&&(P=M);const E=Array.from({length:m},($,D)=>{const ae=d[(D+f*2)%d.length],se=F(N(`${g}:composition:${D}`)),k=se();let z=ae;t!=="classic"&&((z==="rocky"||z==="desert")&&k<.42?z="metallic":(z==="ice"||z==="ocean")&&k<.39&&(z="crystalline"));const _=N(`${g}:surface:${D}`),O=F(_),ye=Math.floor(O()*3),[xe,be,we]=ss(z,ye);if(D>0){const X=v(),he=T===0?1.34+X*.25:T===1?1.63+X*.24:D===C?2.35:1.43+X*.27;P*=t==="classic"?1.85+X*.25:he}const Me=z==="gas"?5+v()*4:z==="rocky"?.45+v()*.45:.8+v()*1.2,ie=z==="gas"&&(f%2===0||v()>.3)||z==="ice"&&v()>.8,le=!ie&&(z==="rocky"&&O()<.31||z==="volcanic"&&O()<.19||z==="desert"&&D>0&&O()<.14),oe=se()*.75+A*.25;return{id:`${g}-p${D}`,name:St[(f*5+D+l%5)%St.length],kind:z,...t==="classic"?{}:{moonCount:z==="gas"?Math.min(4,Math.floor(oe*5.2)):oe<.5?0:oe<.81?1:2},radiusEarth:Me,orbit:{radiusAU:P,periodDays:365.25*Math.sqrt(P**3/x.massSolar),phase:(D*2.39996+v()*.6+h)%(Math.PI*2)},rotationHours:120+v()*500,axialTilt:(v()-.5)*1.2,appearance:{seed:_,color:xe,accent:be,atmosphereColor:we,atmosphere:z==="ocean"?.7:z==="gas"?.45:z==="desert"?.22:z==="ice"?.16:0,rings:ie?{innerRadius:1.4,outerRadius:2.3+v()*.5,color:f%2?"#91b5c5":"#d8c5a1",opacity:.7+v()*.2}:le?{innerRadius:1.34+O()*.32,outerRadius:2.06+O()*.34,color:z==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+O()*.21}:null},resources:{Metals:z==="metallic"?77+Math.round(v()*22):z==="crystalline"?40+Math.round(v()*32):z==="gas"?0:Math.round((z==="ice"||z==="ocean"?18:55)+v()*30),Volatiles:z==="metallic"?0:z==="crystalline"?38+Math.round(v()*37):z==="volcanic"||z==="rocky"?v()>.6?12:0:Math.round((z==="desert"?8:62)+v()*28)}}}),V=(f%2?1:-1)*(1.2+v()*2.5);if(f<2){const $=h+f*Math.PI/2;n.push([Math.cos($)*R,V,Math.sin($)*R])}return{id:g,name:b,plane:{tilt:(v()-.5)*.55,node:v()*Math.PI*2},star:x,planets:E}}),S=s??(t==="balanced"?Za(o,r.systemCount):Xa(o,r.systemCount,n));return xa({schemaVersion:1,generator:{name:"hostile-universe",version:r.systemCount>12?Ja:t==="classic"?"1.2.0":"1.3.0",...i,...r.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:o,name:"Perseus Reach",config:r,systems:p.map((y,f)=>({...y,position:S[f]}))})}const Tt={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},Pt={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},zt={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},Ct={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function is(o){const e=o.appearance.seed,t=e%7,s=o.kind==="gas"?t===3?zt:t===2?Ct:t===4?Pt:Tt:o.kind==="ice"?t%3===0?Tt:Pt:o.kind==="rocky"||t%2===0?Ct:zt,a=1024,i=new Uint8Array(a*4),r=e%997/997*Math.PI*2,l=F(e),c=Array.from({length:17},()=>({center:l(),width:.0014+.007*l(),depth:.29+.57*l()})),n=Array.from({length:5},()=>({center:l(),frequency:600+800*l(),strength:.12+.13*l()}));for(let h=0;h<a;h++){const d=(h+.5)/a,p=d+.012*Math.sin(r+d*12)*Math.sin(Math.PI*d);let S=.8+.13*Math.sin(p*97+r+1.5*Math.sin(p*28))+.07*Math.sin(p*411+2.7*Math.sin(p*59+r));for(const{center:m,frequency:x,strength:w}of n){const T=m-p;T>0&&T<.16&&(S+=w*Math.exp(-22*T)*Math.sin(x*T*(1+4*T)))}let y=1;for(const{center:m,width:x,depth:w}of c)y*=1-w*(1-I.smoothstep(Math.abs(p-m),0,x));let f=0,g=0,v=0,b=0;for(const[m,x,w,T]of s.bands){const M=Math.min(.013,(x-m)*.27),C=w*I.smoothstep(p,m,m+M)*(1-I.smoothstep(p,x-M,x));f+=C,g+=C*(T>>16),v+=C*(T>>8&255),b+=C*(T&255)}const R=h*4;if(f>0){const m=.65+.36*S+.08*Math.sin(r+p*39);i[R]=Math.min(255,g/f*m),i[R+1]=Math.min(255,v/f*m),i[R+2]=Math.min(255,b/f*(m+.038*Math.sin(p*49+r))),i[R+3]=Math.round(255*Math.min(1,f*S*y))}}const u=new Ze(i,a,1);return u.colorSpace=It,u.generateMipmaps=!0,u.minFilter=Wt,u.magFilter=We,u.needsUpdate=!0,{texture:u,optics:new fe(s.ice,s.dust)}}const Fe=Math.PI*2,Qt=new L(0,1,0);function os(o,e){const t=o.appearance.seed,s=Z(o),a=Ye(o,e),i=F(t),r=[];let l=Math.max(1,o.appearance.rings?.outerRadius??0);for(let c=0;c<a;c++){const n=Nt(t,c),u=1.65+i()*.8,h=.008+.032*i(),d=(l+n+u)/(1-h),p=new Y().setFromEuler(new ta((i()-.5)*.12,i()*Fe,o.axialTilt,"ZYX")).multiply(new Y().setFromAxisAngle(Qt,i()*Fe));r.push({id:o.id+".moon."+(c+1),name:o.name+" "+["I","II","III","IV"][c],radius:s*n,orbit:d,gap:u,inner:r[c-1],plane:p,eccentricity:h,phase:i()*Fe,period:(o.kind==="gas"?.095:.065)*d**1.5}),l=d*(1+h)+n}return r}function Xt(o,e){return o.phase+Fe*(e%o.period/o.period)}function Zt(o,e,t,s){const a=o.settings,i=a.zoom,r=u=>u.radius*H(a.object("Moon",u.id),i),l=t.inner,c=l?Zt(o,e,l,s)*(1+l.eccentricity)+r(l):s*Math.max(1,(e.appearance.rings?.outerRadius??0)*a.factor("naturalRings",o.mix,e.id)),n=s*t.gap*a.factor("moonOrbits",i,t.id);return(c+r(t)+n)/(1-t.eccentricity)}function Ds(o,e,t,s){const a=o.settings,i=Z(e)*H(a.object("Planet",e.id),a.zoom),r=Zt(o,e,t,i),l=Xt(t,a.days("moonOrbit",s,t.id)),c=t.eccentricity;let n=l;for(let u=0;u<2;u++)n-=(n-c*Math.sin(n)-l)/(1-c*Math.cos(n));return new L(r*(Math.cos(n)-c),0,-r*Math.sqrt(1-c*c)*Math.sin(n)).applyQuaternion(t.plane)}function Fs(o,e,t){return o.setFromAxisAngle(Qt,Xt(e,t)+Math.PI).premultiply(e.plane)}function ks(o,e,t,s,a){const i=e.light,r=e.orbitRadius(o.id),l=new Oe,c=new Oe;l.add(c),t.add(l),c.rotation.z=o.axialTilt;const n=o.appearance.rings,u=n?is(o):null,h=new fe(n?.innerRadius??0,n?.outerRadius??0),d=1+o.appearance.atmosphere*(o.kind==="desert"?.105:.071),p=new U(a.sphere,new B({vertexShader:bt,fragmentShader:wt,transparent:!0,uniforms:{...a.medium,uBase:{value:new W(o.appearance.color)},uAccent:{value:new W(o.appearance.accent)},...i,uReceiver:{value:s},...vt(),...a.surfaces.uniforms(o.kind,o.appearance.seed),uGrain:{value:a.noise},uFineSurfaceLight:a.fineSurfaceLight,uCloudPhase:a.clouds,uWeatherTime:a.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:a.sphere.parameters.widthSegments},uDetailSwitches:a.detailSwitches,uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new L(-Math.sin(o.axialTilt),Math.cos(o.axialTilt),0)},uRingBounds:{value:h},uRingOpacity:{value:n?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:o.appearance.atmosphere},uAtmosphereColor:{value:new W(o.appearance.atmosphereColor)}}}));c.add(p);let S=null;o.kind==="gas"&&(S=new U(a.sphere,new B({vertexShader:qa,fragmentShader:Na,transparent:!0,depthWrite:!1,uniforms:{...p.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),S.scale.setScalar(1.017),S.visible=!1,c.add(S));let y=null;o.appearance.atmosphere>0&&(y=new U(a.sphere,new B({vertexShader:Ke,fragmentShader:Ga,transparent:!0,depthWrite:!1,side:aa,blending:Ie,uniforms:{...a.medium,uColor:{value:new W(o.appearance.atmosphereColor)},uShell:{value:d},uCasterMask:p.material.uniforms.uCasterMask,uNearbyCount:p.material.uniforms.uNearbyCount,uNearby:p.material.uniforms.uNearby,...i,uReceiver:{value:s},uOpacity:{value:o.appearance.atmosphere}}})),y.scale.setScalar(d),o.kind==="gas"&&(y.scale.y*=.955),y.renderOrder=1,c.add(y));let f=null;u&&n&&(f=new U(new sa(n.innerRadius,n.outerRadius,192),new B({vertexShader:Ke,fragmentShader:ja,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Ot,uniforms:{...a.medium,uColor:{value:new W(n.color)},...i,uReceiver:{value:-1},uInner:{value:n.innerRadius},uOuter:{value:n.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:p.material.uniforms.uNearbyCount,uNearby:p.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:n.opacity}}})),f.rotation.x=Math.PI/2,f.renderOrder=2,c.add(f));const g=Array.from({length:192},(R,m)=>{const x=m/192*Math.PI*2,w=r;return e.orbitalOffset(Math.cos(x)*w,Math.sin(x)*w)}),v=new ia(new me().setFromPoints(g),new oa({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));t.add(v);const b=os(o,s).map(R=>{const m=(o.appearance.seed^Math.imul(1+Math.floor(R.phase*937),2654435761))>>>0,x=new B({vertexShader:bt,fragmentShader:wt,transparent:!0,uniforms:{...p.material.uniforms,...a.surfaces.uniforms("rocky",m,!0),uMeshSegments:{value:a.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new W("#778492")},uAccent:{value:new W("#c4c6bd")},...vt(),uRingBounds:{value:new fe},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),w=new U(a.moonSphere,x);return t.add(w),{data:R,mesh:w}});return{data:o,index:s,moons:b,orbitRadius:r,root:l,tilt:c,surface:p,clouds:S,atmosphere:y,rings:f,orbit:v}}function rs(o,e,t,s){const a=e/Math.max(1,t);o.uReliefScale.value=.78+.1*I.smoothstep(a,.35,1.65),o.uMeshSegments.value=I.clamp(e*.32,12,s)}function Os(o,e,t,s){o.surface.geometry=e,rs(o.surface.material.uniforms,t,s,e.parameters.widthSegments),o.clouds&&(o.clouds.geometry=e)}function Is(o,e,t,s,a,i){o.root.position.copy(t),o.root.scale.setScalar(s),o.surface.rotation.y=qt(o.data,e.spinDays(o.data,a)),o.surface.material.uniforms.uSurfaceDetail.value=1,o.surface.material.uniforms.uOpacity.value=1,o.surface.material.uniforms.uAtmosphere.value=i.atmosphere?o.data.appearance.atmosphere:0,o.atmosphere&&(o.atmosphere.visible=i.atmosphere,o.atmosphere.material.uniforms.uOpacity.value=o.data.appearance.atmosphere),o.clouds&&(o.clouds.visible=i.weather,o.clouds.rotation.y=o.surface.rotation.y,o.clouds.material.uniforms.uOpacity.value=1);const r=o.data.appearance.rings;if(o.rings&&r){const l=e.settings.factor("naturalRings",e.mix,o.data.id);o.rings.visible=i.rings,o.rings.scale.setScalar(l),o.surface.material.uniforms.uRingBounds.value.set(r.innerRadius*l,r.outerRadius*l),o.surface.material.uniforms.uRingOpacity.value=i.rings?r.opacity:0}}function Ws(o){o.surface.material.dispose(),o.clouds?.material.dispose();for(const e of o.moons)e.mesh.material.dispose();o.atmosphere?.material.dispose(),o.orbit.geometry.dispose(),o.orbit.material.dispose(),o.rings?.geometry.dispose(),o.rings?.material.uniforms.uRingMap.value.dispose(),o.rings?.material.dispose()}function ke(o,e,t,s,a=!1,i=-1/0){const r=e/(2*s),l=t/(2*s);let c=1/0,n=-1/0,u=1/0,h=-1/0,d=-1/0,p=1/0;for(const[R,m,x]of o)c=Math.min(c,R-r*m),n=Math.max(n,R+r*m),u=Math.min(u,x-l*m),h=Math.max(h,x+l*m),d=Math.max(d,m),p=Math.min(p,m);const S=(c+n)/2,y=(u+h)/2,f=(d+p)/2,g=Math.max(i,(n-c)/(2*r),(h-u)/(2*l),d+(d-p)*.08+1e-5),v=(R,m)=>{const x=o.map(([T,M,C])=>[(T-R)*s/(g-M),(C-m)*s/(g-M)]);let w=1/0;for(let T=1;T<x.length;T++)for(let M=0;M<T;M++){const C=x[T][0]-x[M][0],A=x[T][1]-x[M][1];w=Math.min(w,C*C+A*A)}return Math.sqrt(w)},b={center:[S,f,y],distance:g-f,gap:v(S,y)};if(a){const R=Math.max(0,r*g-(n-c)/2),m=Math.max(0,l*g-(h-u)/2);for(const x of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const w=S+x*R,T=y+x*m,M=v(w,T);M>b.gap+1&&(b.center=[w,f,T],b.gap=M)}}return b}const Lt=2*Math.PI,ns=3,ls=2;function cs(o){const e=Lt*o(),t=Lt*o(),s=2*o()-1,a=Math.sqrt(1-s*s),i=Math.sin(e),r=Math.cos(e),l=Math.sin(t),c=Math.cos(t);return[[r*c-s*i*l,a*l,-i*c-s*r*l],[a*i,s,a*r],[r*l+s*i*c,-a*c,-i*l+s*r*c]]}function j(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}const Qe=[[1,0,0],[0,1,0],[0,0,1]];function us(o){return Math.min(ke(o,760,570,1e3).gap,ke(o,750,505,1120).gap,ke(o,670,560,840).gap)}function Xe(o,e,t=!0){const s=F(N("chart-planes/"+e)),a=[];for(let n=1;n<o.length;n++){const u=o[n];for(let h=0;h<n;h++){const d=o[h];a.push([u[0]-d[0],u[1]-d[1],u[2]-d[2]])}}a.sort((n,u)=>j(n,n)-j(u,u));let i=-1,r;const l=n=>{if(t&&!a.every(d=>{const p=j(d,n[0]),S=j(d,n[1]),y=j(d,n[2]);return p*p+y*y>=ns**2&&S*S+Math.min(p*p,y*y)>=ls**2}))return;const u=o.map(d=>[j(d,n[0]),j(d,n[1]),j(d,n[2])]),h=us(u);h>i&&(i=h,r=n)};l(Qe);const c=o.length<=12?512:4096;for(let n=0;n<8192&&(n<c||!r);n++)l(cs(s));for(const n of[.16,.08,.04,.02,.01])for(let u=0;r&&u<8;u++){const h=i;for(let d=0;d<3;d++)for(const p of[-1,1]){const S=(d+1)%3,y=(d+2)%3,f=r[S],g=r[y],v=Math.cos(n),b=p*Math.sin(n),R=[...r];R[S]=f.map((m,x)=>m*v+g[x]*b),R[y]=g.map((m,x)=>m*v-f[x]*b),l(R)}if(i===h)break}return r}function Bs(o,e){const t=Xe(o,e);return t&&o.map(s=>[j(s,t[0]),j(s,t[1]),j(s,t[2])])}function Es(o){return G(22,110,o)}function Vs(o){return 30*(o/.1)**.75}const qs=o=>1-.64*o;function hs(o,e){return{visibility:G(Math.max(30,.045*e),Math.max(90,.12*e),o),detail:G(.5,1.1,o/e)}}const ds=new L(0,1,0);class et{profile=Ra();time=new Ta;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const t=(s,a,i)=>{this.smallestRadius[s]=Math.min(this.smallestRadius[s],i),this.bodyReferences.set(this.subject(s,a),{family:s,radius:i})};for(const s of e)s.planets.forEach((a,i)=>{const r=Z(a);t("Planet",a.id,r);for(let l=0;l<Ye(a,i);l++)t("Moon",a.id+".moon."+(l+1),r*Nt(a.appearance.seed,l))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:t}=this.profile.objects;let s=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(t.near,t.far));for(const a in this.profile.overrides){const i=this.bodyReferences.get(a),r=this.profile.overrides[a].object;if(!i||!r)continue;const l=this.profile.objects[i.family];s=Math.min(s,i.radius*Math.min(r.near??l.near,r.far??l.far))}this.bodyLimit=s,this.shipScale=Math.min(1,1.9*s/Gt.Capital)}subject(e,t){return"view/"+this.namespace+"/"+e+"/"+t}object(e,t){const s=this.profile.objects[e],a=t&&this.profile.overrides[this.subject(e,t)]?.object,i=a?{...s,...a}:s,r=Pa(e,i.fallback);return r===i.fallback?i:{...i,fallback:r}}days(e,t,s){const a=this.time.hasIndividualClocks?this.subject(gt[e],s):void 0;return this.time.sample(e,t,a)/za[e]}prepare(e,t,s){this.zoom=De(t),this.updateShipScale(),this.orbitalSpread=1-G(Math.log(26),Math.log(320),Math.log(Math.max(1,t))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,s)}factor(e,t=this.zoom,s){const a=this.profile.curves[e],i=gt[e],r=i&&s&&this.profile.overrides[this.subject(i,s)]?.curves?.[e];return H(r?{...a,...r}:a,t)}}class Ns extends et{constructor(e){super(),this.main=e,this.profile=e.profile,this.namespace=e.namespace}main;object(e,t){const s=super.object(e,t);return{...s,far:s.near,minimum:0,threshold:0,fallback:"model"}}days(e,t,s){return this.main.days(e,t,s)}}function Ue(o,e,t){const s=e.matrixWorldInverse.elements,a=-(s[2]*o.x+s[6]*o.y+s[10]*o.z+s[14]);return 2*Math.max(e.near,a)/(Math.max(1,t)*e.projectionMatrix.elements[5])}class fs{constructor(e,t=new et){this.space=e,this.settings=t,this.orbitalRotation=new Y().setFromAxisAngle(ds,e.system.plane.node);const s=Math.cos(e.system.plane.node),a=Math.sin(e.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(s,a),v:this.orbitalOffset(-a,s)},this.light=Ca(this.origin,Vt(e.system.star.temperatureK)),this.baseOrbits=fa(e.system);for(const i of e.system.planets)this.orbitSamples.set(i.id,{planet:i,day:NaN,x:0,z:0});e.system.planets.forEach((i,r)=>this.moons.set(i.id,Array.from({length:Ye(i,r)},(l,c)=>i.id+".moon."+(c+1)))),this.flightFrame={bodies:e.bodies,center:(i,r)=>{const l=this.orbitBearing(i,r*e.daysPerSecond),c=this.orbitRadius(i);return[l.x*c,0,l.z*c]},scaleAt:i=>i?this.attachmentScale(i):H(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new L;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(mt*this.settings.interstellarScale)}surveyCenter(){return new L(...this.space.system.position).multiplyScalar(mt*this.settings.factor("systems",1))}updateCamera(e,t){this.camera=e,this.height=t,this.updateOrigin(),this.mix=De(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,t=this.surveyRadius/Math.cos(Math.PI/e),s=Math.max(pt(this.space.system),...this.space.system.planets.map(a=>{const i=this.settings.object("Planet",a.id),r=Math.max(this.settings.factor("naturalRings",0,a.id),this.settings.factor("naturalRings",1,a.id));return Z(a)*Math.max(i.near,i.far)*Math.max(1,(a.appearance.rings?.outerRadius??0)*r)}));this.surveyBounds.length=0;for(let a=0;a<e;a++){const i=2*Math.PI*a/e;this.surveyBounds.push({offset:this.orbitalOffset(t*Math.cos(i),t*Math.sin(i)).toArray(),radius:s})}}placeOrbits(e,t){const s=(n,u)=>t===void 0?Math.max(this.settings.factor(n,0,u),this.settings.factor(n,1,u)):this.settings.factor(n,t,u),a=(n,u)=>{const h=this.settings.object(n,u);return t===void 0?Math.max(h.near,h.far):H(h,t)};let r=pt(this.space.system)*a("Star",this.space.system.star.id),l=0,c=0;for(const n of this.space.system.planets){const u=s("orbits",n.id),h=s("naturalRings",n.id);l===0&&(r+=8*u);const d=a("Planet",n.id),p=Z(n)*d*Math.max(1,(n.appearance.rings?.outerRadius??0)*h),S=n.orbit.radiusAU,y=48*Math.log2(1+1.8*S)+210*S*e,f=Math.max(c+(y-l)*u,r+p+5*u);c=f,l=y,t!==void 0&&(this.orbits.set(n.id,f),this.planetScales.set(n.id,d),this.attachments.set(n.id,d),this.boundaryScale=f/this.baseOrbits.get(n.id)),r=f+p}return r}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?Ue(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return hs(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:t,visibility:s}=this.localTraffic,a=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-t)*s*(1-G(1,2,a))}orbitBearing(e,t){const s=this.orbitSamples.get(e),a=this.settings.days("planetOrbit",t,e);if(a!==s.day){const i=s.planet,r=ma(i,a*Math.min(1,i.orbit.periodDays/40));s.day=a,s.x=Math.cos(r),s.z=Math.sin(r)}return s}centerDays(e,t){const s=this.orbitBearing(e,t),a=this.orbitRadius(e);return new L(s.x*a,0,s.z*a)}center(e,t){return this.centerDays(e,t*this.space.daysPerSecond)}spinDays(e,t){return this.settings.days("planetSpin",t,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,t){return new L(e,0,t).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,t,s,a,i){const r=this.camera?Ue(s,this.camera,this.height):.01,l=this.camera?De(this.camera.position.distanceTo(s)):this.mix,c=Object.hasOwn(Gt,e),n=c?t*this.settings.shipScale:t,u=this.settings.object(e,a);return i&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")&&(i={detail:i.detail,visibility:1,resolveHull:!0}),yt(u,n,l,r,i,c)}sizePlanet(e,t){const s=this.look("Planet",Z(e),t,e.id),a=s.radius/Z(e);return this.planetScales.set(e.id,a),this.attachments.set(e.id,a),s}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,t,s,a=!1,i=0,r=ba(t,a),l=!1,c){const n=this.space.planet(e),u=this.planetScale(e),h=this.space.ringRadius(e),d=Math.max(1.15,(n.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),p=(Z(n)*d+.15)*u,S=Math.max(p,h*u),y=S*(l?va:1);this.attachments.set(e,S/h);const f=qt(n,this.spinDays(n,i*this.space.daysPerSecond))+pa(n,t),g=Math.cos(n.axialTilt),v=Math.sin(n.axialTilt),b=new L,R=new L,m=new L;let x=0,w=1/0;for(let k=0;k<r;k++){const z=f-Da(k),_=y*Math.cos(z);if(t==="Gate"?R.copy(La(h,c)).multiplyScalar(S/h).applyQuaternion(this.orbitalRotation).add(s):R.set(_*g,_*v,-y*Math.sin(z)).add(s),!this.camera){b.copy(R);break}m.copy(R).project(this.camera);const O=Math.abs(m.z)>1?1/0:Math.max(Math.abs(m.x),Math.abs(m.y));if((k===0||O<w)&&(w=O,x=k,b.copy(R)),O<=1)break}const T=this.camera?De(this.camera.position.distanceTo(b)):this.mix,M=this.settings.object(t,e);let C=Math.min(1,H(M,T),H(this.settings.object("Planet",e),T),H(this.settings.object("Moon"),T));for(const k of this.moons.get(e)??[])C=Math.min(C,H(this.settings.object("Moon",k),T));const P=Math.min(Aa(n)*C,this.settings.smallestDisplayedBodyRadius)*Fa(t,a),E=this.camera?Ue(b,this.camera,this.height):.01,V=Math.max(28,2*M.minimum),$=G(V,V*2,y/E),D=Math.min(M.threshold,Math.max(3,M.threshold*.25)),ae=M.fallback==="icon"||M.fallback==="light"?M.threshold+(D-M.threshold)*$:M.threshold;return{look:yt({...M,near:1,far:1,threshold:ae},P,T,E,void 0,!0),world:b,sector:x,scale:y/h,moduleScale:P/y,physicalRadius:P}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,t,s){const a=this.space.center(t,s),i=this.space.ringRadius(t),r=this.space.rulebook.combat.capital.range,l=Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]),c=G(i+r,i+3*r,l);if(c>=1)return this.combatPoint(e,s);const n=this.near(e,t,s);return c>0?n.lerp(this.combatPoint(e,s),c):n}combatPoint(e,t){const s=this.space.system.planets;if(!s.length)return new L(...e);const a=s.map(c=>{const n=this.space.center(c.id,t);return Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])}),i=Math.max(1e-6,Math.min(...a)),r=new L;let l=0;for(let c=0;c<s.length;c++){const n=1-G(1,1.8,a[c]/i);n&&(r.addScaledVector(this.near(e,s[c].id,t),n),l+=n)}return r.multiplyScalar(1/l)}near(e,t,s){const a=this.space.center(t,s);return new L(e[0]-a[0],e[1]-a[1],e[2]-a[2]).multiplyScalar(this.attachmentScale(t)).add(this.center(t,s))}eventPoint(e,t){let s=this.eventPoints.get(e);if(!s||s.time!==t){const a=this.closestPlanet(e,t);s={time:t,planet:a,bearing:this.center(a,t).normalize(),offset:new L(...e).sub(new L(...this.space.center(a,t)))},this.eventPoints.set(e,s)}return s.bearing.clone().multiplyScalar(this.orbitRadius(s.planet)).addScaledVector(s.offset,this.attachmentScale(s.planet))}motionSampler(e){if(e.kind!=="transfer")return s=>this.near(ka(this.space,e,s),e.kind==="orbit"?e.berth.planetId:e.to.planetId,s);const t=Oa(this.flightFrame,e);return s=>new L(...t(s))}motion(e,t){return this.motionSampler(e)(t)}closestPlanet(e,t){let s=this.space.system.planets[0],a=1/0;for(const i of this.space.system.planets){const r=this.space.center(i.id,t),l=Math.hypot(e[0]-r[0],e[2]-r[2]);l<a&&(s=i,a=l)}return s.id}}class Gs{constructor(e,t=new et){this.galaxy=e,this.settings=t;const s=/^1\.[0-6]\.\d+-strategic\d+$/.test(e.world.generator.version),a=e.world.systems.map(r=>r.position),i=s?Xe(a,e.world.seed)??Xe(a,e.world.seed,!1)??Qe:Qe;this.chartRight=new L(...i[0]),this.chartUp=new L(...i[1]),this.chartDown=new L(...i[2]),this.chartRotation=new Y().setFromRotationMatrix(new Ae().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),t.namespace=JSON.stringify([e.world.systems[0].id,e.world.seed]),t.setShipReferences(e.world.systems),this.systems=new Map([...e.systems].map(([r,l])=>[r,new fs(l,t)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new L;galaxyBounds=[];fitChart=(e,t,s)=>{if(this.framed?.width===e&&this.framed.height===t&&this.framed.focal===s)return this.framed.view;let a=-1/0;const i=[...this.systems.values()].map(f=>{const g=f.surveyCenter(),v=g.dot(this.chartUp);return a=Math.max(a,v+f.surveyRadius*s/50),[g.dot(this.chartRight),v,g.dot(this.chartDown)]}),r=Math.min(50,Math.min(e,t)*.13),l=i.length>6,c=ke(i,Math.max(1,e-2*r),Math.max(1,t-2*r),s,l,l?a:-1/0),[n,u,h]=c.center,d=this.chartRight.clone().multiplyScalar(n).addScaledVector(this.chartUp,u).addScaledVector(this.chartDown,h),p=Math.min(16,Math.max(10,c.gap-42)),S=l&&c.gap>=12?Math.max(5,(c.gap-p)/2):1/0,y={center:d.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:S};return this.framed={width:e,height:t,focal:s,view:y},y};measureFraming(){this.framed=void 0;const e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0),s=[...this.systems.values()].map(a=>{a.measureSurvey();const i=a.surveyCenter();return e.min(i.clone().addScalar(-a.surveyRadius)),t.max(i.clone().addScalar(a.surveyRadius)),{center:i,radius:a.surveyRadius}});this.galaxyCenter.addVectors(e,t).multiplyScalar(.5),this.galaxyBounds.length=0;for(const a of s)this.galaxyBounds.push({offset:a.center.sub(this.galaxyCenter).toArray(),radius:a.radius})}system(e){return this.systems.get(e)}captureMapPoint(e,t){return this.mapPointAnchor(e,t).project}systemAtMapPoint(e,t){return this.mapPointAnchor(e,t).systemId}mapPointAnchor(e,t){const s=e.clone().divideScalar(this.settings.interstellarScale);let a,i=l=>l.copy(s).multiplyScalar(this.settings.interstellarScale),r=1/0;for(const l of this.systems.values()){const c=e.clone().sub(l.origin),n=c.lengthSq(),u=l.outerOrbitRadius**2;if(!(n>4*u)){n<=u&&n<r&&(r=n,a=l.space.system.id,i=h=>h.copy(l.origin).add(c));for(const h of l.space.system.planets){const d=l.centerDays(h.id,t).applyQuaternion(l.orbitalRotation),p=c.distanceToSquared(d);if(p>u||p>=r)continue;r=p,a=l.space.system.id;const S=c.clone().sub(d),y=d.normalize();i=f=>f.copy(l.origin).addScaledVector(y,l.orbitRadius(h.id)).add(S)}}}return{systemId:a,project:i}}prepare(e,t,s){this.settings.prepare(e,t,s);for(const a of this.systems.values())a.updateOrigin()}updateCamera(e,t){for(const s of this.systems.values())s.updateCamera(e,t)}}const ms=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,ps=`
#define FILTER_ORBITAL_SHADOWS
${_t}
${ge}
uniform vec3 uBlack;
uniform bool uDustLanes;
uniform vec4 uDetonation; uniform vec3 uFlashTint;
uniform float uReach;
varying vec3 vRay;
// Two broad samples of the distant emitting gas in world coordinates. Translation
// moves the nearer gas against the farther gas, while rotation follows the sky.
vec3 galacticLight(vec3 ray) {
  vec3 eye = cameraPosition / 1500000.;
  vec2 nearGas = textureLod(uMediumNoise,eye + ray*.37 + vec3(.12,.43,.76),1.).rg;
  vec2 farGas = textureLod(uMediumNoise,eye + ray*.80 + vec3(.29,.71,.18),1.).rg;
  // The same inclined band as the stars on the celestial sphere.
  float height = dot(eye + ray,vec3(-.408,.913,0.)) + .38*(nearGas.r-.5);
  float band = 1.-smoothstep(.07,.85,abs(height));
  float dust = smoothstep(.285,.79,.55*nearGas.g+.45*farGas.r);
  // Planet blue, shipyard violet, refinery green and mine amber, in linear light.
  vec3 tint = mix(vec3(.22,.46,1.),vec3(.68,.37,1.),smoothstep(.36,.67,farGas.r));
  tint = mix(tint,vec3(.19,.80,.62),smoothstep(.40,.66,nearGas.r));
  tint = mix(tint,vec3(1.,.58,.24),smoothstep(.53,.75,farGas.g)*smoothstep(.43,.65,farGas.r));
  float lanes=1.;
  if(uDustLanes){
    vec3 filament=eye*.8+ray*vec3(1.4,3.7,.92)+nearGas.r*.17;
    float folds=textureLod(uMediumNoise,filament,1.).g;
    float depth=smoothstep(.41,.71,folds+.13*farGas.g)*band;
    lanes=1.-.68*depth+.19*smoothstep(.12,.32,depth)*(1.-smoothstep(.32,.49,depth));
  }
  float luminance = dot(tint,vec3(.2126,.7152,.0722));
  tint = mix(vec3(luminance),tint,1.+.12*band);
  return (.0030+.0175*band*(.24+.76*dust))*tint*lanes;
}
void main() {
  vec3 ray = normalize(vRay);
  float cloudDepth;
  vec4 path = gasPath(ray,uReach,cloudDepth);
  // Foreground gas absorbs distant light and scatters its own star's spectrum.
  vec3 beyond = uBlack + galacticLight(ray)*exp2(-5.2*cloudDepth);
  vec3 scattered=throughGas(beyond,path);
  if(uDetonation.w>0.){
    vec3 d=uDetonation.xyz-cameraPosition;
    float nearRay=dot(d,ray), width=max(.001,uDetonation.w);
    vec3 offset=d-ray*nearRay;
    float energy=exp(-2.*dot(offset,offset)/(width*width));
    scattered+=uFlashTint*energy*clamp(.022+cloudDepth*.21,.0,.22)*step(0.,nearRay);
  }
  gl_FragColor = vec4(scattered,1.);
  #include <colorspace_fragment>
}`;class js{scene=new Bt;medium;triangle=new me;gas;target=new Et(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:It,minFilter:We,magFilter:We});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new Ae;lastProjection=new Ae;shadowTiles=new Ea;warming=!1;lastTarget;layers=new Float32Array(4*q);casters=new Float32Array(4*ce*q);casterTexture=new Ze(this.casters,ce,q,Ft,kt);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*q);dirty=!0;black=new W(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(q)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*q)},uGasRadiance:{value:new Float32Array(4*q)}},this.gas=new B({vertexShader:ms,fragmentShader:ps,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new Ae},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new ra(0,0,0,0)},uFlashTint:{value:new W(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new Q([-1,-1,0,3,-1,0,-1,3,0],3));const t=new U(this.triangle,this.gas);t.frustumCulled=!1,this.scene.add(t)}setDetonation(e,t){const s=this.gas.uniforms.uFlashTint.value;t&&!s.equals(t)&&(s.copy(t),this.dirty=!0);const a=this.gas.uniforms.uDetonation.value;e&&!a.equals(e)?(a.copy(e),this.dirty=!0):!e&&a.w>0&&(a.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:t,frame:s})=>({position:t,frame:s,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:t,star:s},a)=>{const i=s.luminosity,r=540*I.clamp(i**.32,.5,2.3),l=4*a;this.medium.uGasStars.value[l+3]=1/r;const{r:c,g:n,b:u}=s.color,h=.0057*I.clamp(i**.18,.62,1.65),d=N(t.id)/2**32;this.medium.uGasRadiance.value.set([h*c**1.65,h*n**1.65,h*u**1.65,d],l)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,t,s){const a=e.matrixWorld.elements,i=.5*t*e.projectionMatrix.elements[5];let r=!1;for(let l=0;l<this.stars.length;l++){const{frame:c,position:n}=this.stars[l],u=c.light,h=c.space.system.planets.length,d=a[12]-n.x,p=a[13]-n.y,S=a[14]-n.z,y=Math.max(e.near,Math.hypot(d,p,S)),f=d*a[8]+p*a[9]+S*a[10],g=u.uStarRadius.value,v=c.outerOrbitRadius*1.8+4*g;let b=0;if(f+v>e.near&&c.hazeTransmission>.001)for(let C=0;C<h;C++){const A=u.uPlanets.value[C];if(A.w<=0)continue;const P=Math.max(e.near,Math.hypot(A.x-a[12],A.y-a[13],A.z-a[14]));b=Math.max(b,2*i*A.w/P)}const R=2*i*c.outerOrbitRadius/y,x=(.22+.78*I.smoothstep(Math.abs(p)/y,.025,.4))*I.smoothstep(b,.65,3.5)*I.smoothstep(R,10,37),w=c.settings.orbitalSpread**2*I.smoothstep(b,4,14),T=Math.max(w,x),M=4*l;if(this.store(this.layers,M+3,T),!!T&&(r=!0,this.store(this.medium.uOrbitFill.value,l,.34+.66*w/T),this.store(this.layers,M,g),this.store(this.layers,M+1,v),this.store(this.layers,M+2,Math.max(.3,g*.22)),!!s))for(let C=0;C<ce;C++){const A=u.uPlanets.value[C],P=4*(ce*l+C);this.store(this.casters,P+3,C<h?A.w:0),!(C>=h||!A.w)&&(this.store(this.casters,P,A.x-n.x),this.store(this.casters,P+1,A.y-n.y),this.store(this.casters,P+2,A.z-n.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),r}store(e,t,s){const a=Math.fround(s);e[t]!==a&&(e[t]=a,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,t,s,a,i,r=!1,{width:l,height:c}=e.domElement){if(!a)return this.black;const n=this.updateOrbitalLight(t,c,i),u=i&&n,h=u||i&&this.warming,d=h?this.shadowTargets[s?1:0]:this.target,p=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),y=Math.min(1,(h?s?480:320:p)/Math.max(l,c)),f=Math.max(1,Math.round(l*y)),g=Math.max(1,Math.round(c*y));(d!==this.lastTarget||d.width!==f||d.height!==g)&&(d.setSize(f,g),this.lastTarget=d,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(f,g);const v=!this.lastView.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix);this.shadowTiles.update(t,c,this.stars,this.layers,u,this.dirty||v,r)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const b=this.medium.uGasStars.value,R=t.matrixWorld.elements;for(let x=0;x<this.stars.length;x++){const w=this.stars[x],T=w.position,M=4*x,C=b[M+3];if(w.transmission!==w.frame.hazeTransmission){w.transmission=w.frame.hazeTransmission;for(let V=M;V<M+3;V++)this.medium.uGasRadiance.value[V]=this.fullRadiance[V]*w.transmission;this.dirty=!0}const A=Math.fround((T.x-R[12])*C),P=Math.fround((T.y-R[13])*C),E=Math.fround((T.z-R[14])*C);b[M]===A&&b[M+1]===P&&b[M+2]===E||(b[M]=A,b[M+1]=P,b[M+2]=E,this.dirty=!0)}const m=e.getRenderTarget();return(this.dirty||v)&&(this.gas.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.gas.uniforms.uReach.value=t.far,this.gas.uniforms.uDustTexelAngle.value=2/(g*t.projectionMatrix.elements[5]),this.lastView.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),d.scissorTest&&d.scissor.set(0,0,1,1),e.setRenderTarget(d),e.render(this.scene,t),this.dirty=!1),e.setRenderTarget(m),d.texture}prepare(e,t){const s=[this.target,...this.shadowTargets];this.warming=!0;for(const a of s)a.scissorTest=!0;try{this.background(e,t,!1,!0,!1),this.background(e,t,!1,!0,!0),this.background(e,t,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const a of s)a.scissorTest=!1,a.scissor.set(0,0,a.width,a.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const vs=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform int uKind;
uniform float uVariant;
varying vec2 vUv;
const float PI=3.14159265;
vec2 field(vec3 p) { return textureLod(uNoise,p,0.).rg; }
float heightNoise(vec3 p) { return field(p).r; }
float ridge(float x) { return 1.-abs(2.*x-1.); }

vec3 craterField(vec3 p, float frequency, float seed) {
  vec3 cell=floor(p*frequency), f=fract(p*frequency);
  float pit=0., rim=0., ejecta=0.;
  // Each centre stays far enough inside its cell for its rim to end before the boundary.
  vec3 h=fract(sin(vec3(dot(cell,vec3(13.1,27.7,51.9)),dot(cell,vec3(71.2,17.9,33.3)),dot(cell,vec3(19.3,43.5,31.7)))+seed)*4375.19);
  vec3 c=.37+.26*h;
  float radius=.16+.17*fract((h.x+h.z)*7.316);
  float d=length(f-c)/radius;
  pit=1.-smoothstep(.55,1.,d);
  rim=exp(-110.*(d-.98)*(d-.98));
  ejecta=exp(-24.*(d-1.18)*(d-1.18))*(.45+.55*ridge(h.y));
  return vec3(pit,rim,ejecta);
}

vec3 cellRandom(vec3 cell) {
  vec3 h=fract(cell*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yxz+33.33);
  return fract((h.xxy+h.yxx)*h.zyx);
}

// Only the offscreen bake searches neighbouring nuclei. The two nearest
// determine the cleavage boundary and the first one's own prism orientation.
vec4 crystalField(vec3 point) {
  vec3 cell=floor(point), local=fract(point), toNucleus=vec3(0.);
  float first=8.,second=8.,facet=0.;
  for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec3 neighbour=vec3(x,y,z), id=cellRandom(cell+neighbour);
    vec3 delta=neighbour+.12+.76*id-local;
    float d=dot(delta,delta);
    if(d<first) {
      second=first; first=d; toNucleus=delta; facet=id.g;
    } else second=min(second,d);
  }
  float angle=6.283185*facet;
  vec2 sideways=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*toNucleus.xz;
  float sideA=abs(sideways.x)+.32*toNucleus.y;
  float sideB=abs(.5*sideways.x+.866*sideways.y)-.43*toNucleus.y;
  float sideC=abs(.5*sideways.x-.866*sideways.y)+.18*toNucleus.y;
  float face=sideA>max(sideB,sideC) ? .12 : (sideB>sideC ? .46 : .80);
  return vec4(max(sideA,max(sideB,sideC)),sqrt(second)-sqrt(first),facet,face);
}

void main() {
  float phi=(vUv.x-.5)*2.*PI, lat=(vUv.y-.5)*PI;
  vec3 p=vec3(cos(phi)*cos(lat),sin(lat),sin(phi)*cos(lat));
  vec3 offset=vec3(.179,.437,.731)*(1.+uVariant*1.746+float(uKind)*.831);
  vec3 q=p*.68+offset;
  vec2 broad=field(q*.61);
  vec2 warp=field(q*.88+vec3(.13,.46,.72));
  vec3 land=p*(.78+.12*uVariant)+offset+.22*vec3(warp.x,warp.y,broad.x);
  float plate=heightNoise(land*.66), folds=heightNoise(land*1.95);
  float fine=heightNoise(land*7.3);
  float spine=pow(ridge(folds),4.);
  // Orogenic belts follow folded plate boundaries; branching ridges erode their flanks.
  float belt=exp(-28.*abs(plate-.48+.09*(warp.x-.5)));
  float spur=pow(ridge(heightNoise(land*3.6+.19*folds)),3.);
  float range=belt*(.25+.45*spine+.30*spur);
  float grit=heightNoise(p*39.+offset)-.5;
  float polar=smoothstep(.845,.89,abs(p.y)+.055*(folds-.5)+.018*(fine-.5));
  float h=.46, pigment=plate, feature=0., secondary=fine;

  if(uKind==0) {
    vec3 c=craterField(p+offset,3.8,2.3)+.56*craterField(p+offset.zxy,8.9,9.8)
          +.25*craterField(p+offset.yxz,18.4,5.1);
    float maria=smoothstep(.48,.72,plate+.12*(warp.y-.5));
    // A basin can span a continent; its sunken floor, terraces and ejecta cross the terminator.
    vec3 basinAxis=normalize(vec3(.71,.36,-.61)+.82*(uVariant-.5));
    float d=min(length(p-basinAxis)/.34,length(p+basinAxis.zxy)/.23)+.065*(fine-.5);
    float floorBasin=1.-smoothstep(.66,1.,d);
    float rim=exp(-67.*(d-.99)*(d-.99));
    vec3 gravel=craterField(p+offset,43.,3.7);
    h=.41+.19*plate+.34*range-.31*c.x+.40*c.y-.29*floorBasin+.22*rim
       +.075*(gravel.y-gravel.x)+(.075*grit+.09*(fine-.5))*(1.-floorBasin);
    maria=max(maria,.82*floorBasin);
    c.y+=.7*rim+.19*gravel.y;
    float breccia=.52*fine+.48*heightNoise(land*18.9+.08*folds);
    float dust=c.z*(.34+.66*breccia)+.20*gravel.z;
    pigment=clamp(.20+.38*range+.39*breccia+.20*dust-.31*maria,0.,1.);
    feature=clamp(.77*c.y+.60*dust,0.,1.); secondary=maria;
  } else if(uKind==1) {
    float shelf=smoothstep(.39,.57,plate+.10*(folds-.5));
    float channels=1.-smoothstep(.008,.055,abs(folds-.48));
    float escarpment=smoothstep(.42,.57,plate);
    float dunes=.5+.5*sin(118.*p.y+28.*warp.x+15.*plate+2.8*sin(17.*p.x));
    float mesa=smoothstep(.51,.545,plate+.08*(fine-.5));
    float strata=.5+.5*sin(450.*plate+16.*folds);
    h=.23+.21*escarpment+.23*mesa+.14*range*shelf-.27*channels*shelf
      +.09*dunes*(1.-.70*shelf)+.035*strata*shelf+.027*grit;
    pigment=.16+.57*shelf+.22*fine; feature=channels*shelf; secondary=dunes;
  } else if(uKind==2) {
    float seam=abs(folds-.51+.09*(fine-.5));
    float molten=(1.-smoothstep(.009,.044,seam))*smoothstep(.38,.61,plate);
    float flow=(1.-smoothstep(.035,.12,seam))*smoothstep(.32,.69,plate);
    float shield=pow(smoothstep(.36,.76,plate),2.);
    float vent=length(p-normalize(vec3(-.6,.47,.68)+uVariant*.51))+.10*(folds-.5)+.045*(fine-.5);
    float cone=1.-smoothstep(.025,.56,vent);
    float caldera=smoothstep(.81,.94,cone);
    h=.37+.24*shield+.23*range+.32*cone-.35*caldera
      -.31*flow-.13*molten+.12*(fine-.5)+.075*grit*(1.-flow);
    float crust=ridge(fine+.18*grit);
    molten=max(molten,caldera*(.10+.77*smoothstep(.76,.96,crust)));
    flow=max(flow,caldera*(.35+.43*crust));
    pigment=.15+.69*shield+.14*fine; feature=molten; secondary=flow;
  } else if(uKind==3) {
    vec3 fault=abs(vec3(folds,heightNoise(land.yzx*2.85+.32),plate)-vec3(.53,.49,.5));
    float seam=1.-smoothstep(.006,.036,min(fault.x,1.4*fault.y));
    float shelf=smoothstep(.43,.62,plate+.10*(fine-.5));
    float cap=polar*(.20+.12*smoothstep(.87,.99,abs(p.y)));
    h=.29+.14*shelf+.11*range+cap-(.20*seam-.025*grit)*(1.-.78*polar);
    pigment=.15+.51*shelf+.26*warp.y; feature=seam; secondary=max(polar,.57*spine);
  } else if(uKind==4) {
    float continent=plate+.10*(folds-.5);
    float ground=smoothstep(.484,.512,continent);
    float mountain=smoothstep(.50,.65,continent)*pow(ridge(folds),4.);
    h=.32+ground*(.07+.20*smoothstep(.5,.68,continent)+.40*mountain+.17*range+.033*grit)
      +polar*(.15+.055*spine);
    pigment=ground; feature=clamp(.25+.41*mountain+.31*fine,0.,1.);
    secondary=mix(.44*smoothstep(.30,.51,continent),1.,polar);
  } else if(uKind==5) {
    // Latitudinal winds advect the belt boundaries around local oval storms.
    vec2 cloud=vec2(phi,lat);
    float vortex=0., wall=0.;
    for(int k=0;k<4;k++) {
      float i=float(k), lon=-2.3+i*1.79+.42*uVariant, y=.40*sin(4.6*i+1.8*uVariant+.87);
      vec2 d=vec2(atan(sin(phi-lon),cos(phi-lon))*cos(y),lat-y);
      vec2 oval=d/vec2(.37-.041*i,.17-.021*i);
      float r2=dot(oval,oval), influence=exp(-1.03*r2);
      float twist=influence*(2.4+.28*sin(8.*sqrt(r2)));
      vec2 spun=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*oval;
      cloud+=vec2((spun.x-oval.x)*(.37-.041*i)/max(.4,cos(y)),(spun.y-oval.y)*(.17-.021*i));
      vortex=max(vortex,influence);
      wall=max(wall,influence*(.55+.45*sin(13.*sqrt(r2)+3.2*atan(oval.y,oval.x)+2.*fine)));
    }
    float polar=cos(cloud.y);
    vec3 parcel=vec3(cos(cloud.x)*polar,sin(cloud.y),sin(cloud.x)*polar);
    float eddy=heightNoise(parcel*2.4+offset), grain=heightNoise(parcel*8.+offset);
    float y=cloud.y+(.17*(eddy-.5)+.050*(grain-.5))*cos(lat);
    float bands=.5+.5*sin(24.*y+2.1*sin(7.4*y+uVariant)+.76*sin(15.*y+2.*uVariant));
    h=.32+.24*bands+.24*wall-.17*vortex+.12*grain;
    pigment=clamp(.13+.56*bands+.25*eddy+.08*sin(104.*y),0.,1.);
    feature=clamp(vortex*.65+wall*.4,0.,1.);
    secondary=.48+.21*sin(y*156.+grain*4.2)+.31*(eddy-.5)+.20*wall;
  } else if(uKind==6) {
    // Long interleaved ore beds, broken by reduced impact basins and their rims.
    float strike=dot(p,normalize(vec3(.72,.38,-.59)))+.34*plate+.13*folds;
    float lamina=.5+.5*sin(83.*strike+5.*plate);
    vec3 crater=craterField(p+offset,3.9,7.6)+.57*craterField(p+offset.zxy,9.1,3.8);
    float vein=1.-smoothstep(.006,.046,abs(folds-.52+.10*(fine-.5)));
    float scarp=smoothstep(.56,.83,lamina)*smoothstep(.36,.63,plate);
    h=.32+.27*plate+.16*range+.14*scarp+.12*vein-.27*crater.x+.23*crater.y+.031*grit;
    pigment=.16+.47*plate+.28*lamina; feature=vein;
    secondary=clamp(.20+.55*folds+.28*lamina-.45*crater.x,0.,1.);
  } else {
    vec3 parcel=p*6.2+offset+vec3(warp.x,broad.x,warp.y)*.33;
    vec4 prism=crystalField(parcel);
    float exposure=smoothstep(.35,.61,plate+.12*(folds-.5));
    float tip=clamp(1.-1.45*prism.x,0.,1.);
    float boundary=1.-smoothstep(.007,.068,prism.y);
    h=.23+.19*plate+exposure*(.60*tip+.17*prism.z)-.14*boundary+.023*grit*(1.-exposure);
    pigment=clamp(.06+.23*plate+exposure*(.35*prism.z+.31*tip),0.,1.);
    feature=boundary*(.23+.61*exposure);
    secondary=fract(prism.z+prism.w)*(.35+.65*exposure);
  }
  if(uKind!=4) pigment+=.095*grit;
  gl_FragColor=clamp(vec4(h,pigment,feature,secondary),0.,1.);
}`,gs=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,ys=[.049,.055,.072,.057,.043,.026,.056,.08],xs=4096;function _s(){return new na(1,384,192)}function At(o){const e=new Et(o,o/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:ua,minFilter:Wt,magFilter:We}),t=e.clone();return t.texture.format=ha,{terrain:e,slopes:t}}const Dt="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class Us{constructor(e,t,s=1024){this.inspectionRenderer=t,this.layers=Array.from({length:_e.length*2},()=>{const a=At(s);return{base:a,uTerrain:{value:a.terrain.texture},uTerrainSlope:{value:a.slopes.texture}}}),this.geology=new B({vertexShader:Dt,fragmentShader:vs,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:e},uKind:{value:0},uVariant:{value:0}}}),this.quad=new U(new la(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new B({vertexShader:Dt,fragmentShader:gs,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new Bt;camera=new ca;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(e,t,s,a,i=0,r=s.terrain.height){const l=a?s.slopes:s.terrain,c=e.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(t/2),this.geology.uniforms.uVariant.value=t%2,this.slopes.uniforms.uTerrain.value=s.terrain.texture,this.quad.material=a?this.slopes:this.geology,l.scissorTest=r<l.height,l.scissor.set(0,i,l.width,r),e.setRenderTarget(l),l.texture.generateMipmaps=i+r>=l.height,e.render(this.scene,this.camera)}finally{l.texture.generateMipmaps=!0,e.setRenderTarget(c)}}compile(e){const t=e.getRenderTarget(),s=this.quad.material;try{const{base:a}=this.layers[0];for(const[i,r]of[[this.geology,a.terrain],[this.slopes,a.slopes]])this.quad.material=i,e.setRenderTarget(r),e.compile(this.scene,this.camera)}finally{this.quad.material=s,e.setRenderTarget(t)}}bake(e,t){for(const s of this.bakeLayers(e,t));}*bakeLayers(e,t){t||this.resetClose();const s=t&&this.layer(t);for(const[a,{base:i}]of this.layers.entries())s!==void 0&&s!==a||(this.paint(e,a,i,!1),this.paint(e,a,i,!0),this.resident.add(a),yield)}resetClose(){if(this.closeLayer>=0){const e=this.layers[this.closeLayer];e.uTerrain.value=e.base.terrain.texture,e.uTerrainSlope.value=e.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(e){return this.close??=At(Math.min(xs,e.capabilities.maxTextureSize))}*prepareRefinement(e){const t=this.closeMaps(e);for(const s of[t.terrain,t.slopes])e.initRenderTarget(s),yield}refine(e,t,s){const a=this.layer({kind:t,seed:s});this.closeLayer!==a&&(this.resetClose(),this.closeLayer=a);const i=this.closeMaps(e),r=this.layers[a];if(r.uTerrain.value===i.terrain.texture)return;const l=Math.min(64,i.terrain.height-this.row);this.paint(e,a,i,this.paintingSlopes,this.row,l),this.row+=l,!(this.row<i.terrain.height)&&(this.row=0,this.paintingSlopes&&(r.uTerrain.value=i.terrain.texture,r.uTerrainSlope.value=i.slopes.texture),this.paintingSlopes=!0)}layer(e){return _e.indexOf(e.kind)*2+(e.seed>>>4&1)}uniforms(e,t,s=!1){const a=_e.indexOf(e),i=this.layer({kind:e,seed:t});this.inspectionRenderer&&!this.resident.has(i)&&this.bake(this.inspectionRenderer,{kind:e,seed:t});const{uTerrain:r,uTerrainSlope:l}=this.layers[i];return{uKind:{value:a},uTerrain:r,uTerrainSlope:l,uMapFrame:{value:new L((t>>>8)/16777216,t&1?1:-1,((t>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:ys[a]*(s?1.38:.87+.26*((t>>>3)%127)/126)}}}dispose(){for(const{base:e}of this.layers)e.terrain.dispose(),e.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}export{es as D,Ja as G,js as N,Ns as O,fs as S,Gs as V,Is as a,zs as b,us as c,Ws as d,Fs as e,rs as f,As as g,_s as h,Us as i,Cs as j,Os as k,ks as l,Ds as m,Es as n,Vs as o,ss as p,qs as q,Ls as r,Bs as s,ds as t,Ue as u,et as v,xs as w};
