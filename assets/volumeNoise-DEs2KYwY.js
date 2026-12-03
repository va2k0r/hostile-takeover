import{r as D,h as N}from"./modelUrl-CHE4DCIB.js";import{l as Ze,al as kt,am as Ot,k as fe,V as L,M as I,G as Ie,Q as Y,C as W,i as me,F as Q,S as B,P as je,A as We,c as _,D as It,Z as Wt,an as Ye,L as pe,w as sa,ao as ia,ap as oa,z as ra,v as na,b as De,U as Bt,a2 as Vt,a as la,s as ca,a6 as ua,ag as ha,aq as Et,ar as qt,as as da}from"./three-DspnuJWd.js";import{an as fa,S as G,ay as Nt,T as Z,W as Gt,az as ma,G as pt,_ as vt,aA as pa,X as va,aB as ga}from"./stellarLight-B_A6ReBt.js";import{ad as ce,a3 as q,q as ya,z as xa,v as ba,C as Je,k as wa,ac as Ue}from"./rules-CM4Xi6h6.js";import{J as Ma,K as Sa,L as Ve,M as Ra,o as H,N as jt,O as gt,u as za,P as Ta,S as Ut,C as Pa,v as yt,Q as Ca,z as Fe,l as La,R as xt,i as Aa,T as Da,U as Fa,W as ka}from"./visualScale-Dd8FWIia.js";import"./productionCosts-Bqg6zDXJ.js";import{p as Oa,b6 as Ia}from"./ftlCargo-vKeJ0oSc.js";const J=48,ue=24,ee=8,$e=J*ue,ve=256,ge=$e*ee/4,_t=2048,bt=Math.ceil((ge+2*_t)/ve),Wa=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ve},i/${ve}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${J}.,${ue}.)),ivec2(0),ivec2(${J-1},${ue-1}));
  return (cell.y*${J}+cell.x)*${ee/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${ee};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${ge}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Ba=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${ee};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${ge}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${ce},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Va=`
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
}`;class Ea{data=new Float32Array(ve*bt*4);next=new Float32Array(this.data.length);scores=new Float32Array($e*ee);texture=new Ze(this.data,ve,bt,kt,Ot);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new fe(1,1)}};a=new L;b=new L;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,t,s,a,i,n,l){const c=this.uniforms.uHasLocalCones.value;if(!i)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const o=l?3:ee;let u=n||this.lastLimit!==o;this.lastLimit=o;for(let p=0;p<s.length;p++){const x=s[p].frame.light.secondary.value;(this.stamps[p]!==x.revision||this.counts[p]!==x.count)&&(u=!0),this.stamps[p]=x.revision,this.counts[p]=x.count}if(!u)return!1;this.count=0,this.next.fill(0,0,$e*ee),this.scores.fill(0);const h=e.projectionMatrix.elements,d=e.matrixWorldInverse,m=.5*h[5]*t,M=.5*J*h[0],g=.5*ue*h[5],f=.5*J*(1-h[8]),y=.5*ue*(1-h[9]);for(let p=0;p<s.length;p++){if(a[p*4+3]<=0)continue;const{frame:x,position:w}=s[p],z=x.light.secondary.value,R=z.sunRadius,C=a[p*4+1];for(let A=0;A<z.count&&this.count<_t;A++){const T=z.bodies[A],V=Math.sqrt(T.range2);this.a.set(T.x+w.x,T.y+w.y,T.z+w.z).applyMatrix4(d);const E=m*T.r/Math.max(e.near,this.a.length()-T.r),$=I.smoothstep(E,l?.65:.33,l?1.6:1.15);if(!$)continue;const F=Math.min(V+C,T.r*V/Math.max(.001,.28*R-T.r)),ae=(R+T.r)/V,se=(T.r+ae*F)/Math.sqrt(Math.max(.002,1-ae*ae)),k=1+F/V;this.b.set(w.x+T.x*k,w.y+T.y*k,w.z+T.z*k).applyMatrix4(d);const P=-this.a.z,U=-this.b.z;if(Math.max(P+T.r,U+se)<e.near)continue;const O=this.a.x/Math.max(e.near,P),xe=this.a.y/Math.max(e.near,P),be=this.b.x/Math.max(e.near,U),we=this.b.y/Math.max(e.near,U),Me=T.r/Math.max(.001,P-T.r),Se=se/Math.max(.001,U-se),ie=f+O*M,le=y+xe*g,oe=f+be*M,X=y+we*g,he=M*Me*(1+Math.abs(O)),Ee=g*Me*(1+Math.abs(xe)),qe=M*Se*(1+Math.abs(be)),Ne=g*Se*(1+Math.abs(we)),at=Math.max(0,Math.floor(Math.min(ie-he,oe-qe)-.15)),st=Math.min(J-1,Math.floor(Math.max(ie+he,oe+qe)+.15)),it=Math.max(0,Math.floor(Math.min(le-Ee,X-Ne)-.15)),ot=Math.min(ue-1,Math.floor(Math.max(le+Ee,X+Ne)+.15));if(at>st||it>ot)continue;const rt=this.count+1,Re=oe-ie,ze=X-le,ea=Math.max(.001,Re*Re+ze*ze),nt=Math.max(he,Ee),ta=Math.max(qe,Ne)-nt,aa=$*Math.min(64,E);let Ge=!1;for(let Te=it;Te<=ot;Te++)for(let Pe=at;Pe<=st;Pe++){const lt=Pe+.5-ie,ct=Te+.5-le,Ce=I.clamp((lt*Re+ct*ze)/ea,0,1),ut=lt-Ce*Re,ht=ct-Ce*ze,dt=ut*ut+ht*ht,ft=nt+Ce*ta+.95;if(dt>ft*ft)continue;const Le=aa/(1+2*Ce+Math.max(0,Math.sqrt(dt)-.7)),de=(Te*J+Pe)*ee,mt=de+o-1;if(!this.next[de]){this.scores[de]=Le,this.next[de]=rt,Ge=!0;continue}if(Le<=this.scores[mt])continue;let K=mt;for(;K>de&&Le>this.scores[K-1];)this.scores[K]=this.scores[K-1],this.next[K]=this.next[K-1],K--;this.scores[K]=Le,this.next[K]=rt,Ge=!0}if(!Ge)continue;const re=4*(ge+2*this.count++);this.next[re]=T.x,this.next[re+1]=T.y,this.next[re+2]=T.z,this.next[re+3]=T.r,this.next[re+4]=p,this.next[re+5]=$,this.next[re+6]=F}}const v=this.count>0;if(this.uniforms.uHasLocalCones.value=v,!v)return c;const b=4*(ge+2*this.count);let S=b!==this.used||!c;for(let p=0;!S&&p<b;p++)S=this.next[p]!==this.data[p];return S&&(this.data.set(this.next.subarray(0,b)),this.texture.needsUpdate=!0,this.used=b),S}dispose(){this.texture.dispose()}}const Be=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,$t=`
precision highp sampler3D;
${Ma}
#ifdef FILTER_ORBITAL_SHADOWS
${Wa}
#endif
${Sa}
#ifdef FILTER_ORBITAL_SHADOWS
${Ba}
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
${Va}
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
}`,ye=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class Cs{group=new Ie;dust;material;haze={value:!0};nearPan=new Y;farPan=new Y;orbitalTransmission=new fe(1,1);constructor(){const e=D(619),t=[],s=[],a=[],i=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:D(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:D(3109)}],n=new Y().setFromAxisAngle(new L(0,0,1),.42),l=new L,c=new W;for(const{count:M,isotropic:g,radius:f,depth:y,sample:v}of i)for(let b=0;b<M;b++){const S=v()*Math.PI*2,p=b<g?v()*2-1:(v()+v()+v()-1.5)*.33,x=Math.sqrt(1-p*p);l.set(Math.cos(S)*x,p,Math.sin(S)*x).multiplyScalar(f+v()*y).applyQuaternion(n),t.push(l.x,l.y,l.z);const w=v();c.setHSL(w<.12?.055+w*.35:.55+w*.15,.09+v()*.23,.62+v()*.3),s.push(c.r,c.g,c.b),a.push(1+v()**3*2.4)}const o=new me;o.setAttribute("position",new Q(t,3)),o.setAttribute("color",new Q(s,3)),o.setAttribute("aSize",new Q(a,1)),this.material=new B({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Be}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new je(o,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const h=[],d=[];for(let M=0;M<5600;M++){const g=e()*Math.PI*2,f=300+Math.pow(e(),.65)*10800,y=(e()+e()+e()-1.5)*3300;h.push(f*Math.cos(g),y+f*.19*Math.sin(g*2),f*Math.sin(g)),d.push(.45+e()**4*3.8)}const m=new me;m.setAttribute("position",new Q(h,3)),m.setAttribute("aSize",new Q(d,1)),this.dust=new je(m,new B({transparent:!0,depthWrite:!1,blending:We,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Be}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,t){const s=e.getWorldDirection(new L).cross(t),a=s.length();if(a<1e-10)return;s.divideScalar(a);const i=new Y;this.nearPan.premultiply(i.setFromAxisAngle(s,a*.06)).normalize(),this.farPan.premultiply(i.setFromAxisAngle(s,a*.022)).normalize()}update(e,t,s,a,i){const n=4800*Math.tanh(Math.log(Math.max(1,t)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-n).add(e.position),this.haze.value=i,this.material.uniforms.uDensity.value=.72+Math.min(1,t/2500)*.23,this.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uFocal.value=a*s}dispose(){this.group.traverse(e=>{e instanceof je&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const qa=`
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
}`,Kt=`
${$t}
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
}`,Ke=`${Kt}
void main(){projectBody(position);}`,et=`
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
}`,Ht=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,Qt=`
#define HEIGHT_PASS
${Kt}
${et}
${Ht}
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
}`,Na=`${Qt}
void main() { projectBody(reliefVertex(1.)); }`,wt=`${Qt}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,Xt=`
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
}`,Ga=`
${ye}
#define RECEIVER_CULLING
${Ve}
${Xt}
${et}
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
}`,Mt=`
precision highp sampler3D;
${fa}
${ye}
#define RECEIVER_CULLING
${Ve}
${Xt}
${et}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${Ra}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${Ht}
${qa}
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
}`,ja=`
#define RECEIVER_CULLING
${Ve}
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
}`,Ua=`
${ye}
#define RECEIVER_CULLING
${Ve}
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
${ye}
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
}`,$a=`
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
}`,Ka=`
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
}`;function Ha(r){const e=D(r),t=[],s=[],a=[],i=[];for(let l=0;l<15;l++){const c=e()*2*Math.PI,o=e()*2-1,u=Math.sqrt(1-o*o),h=new L(u*Math.cos(c),o,u*Math.sin(c)),d=new L().crossVectors(h,Math.abs(o)>.9?new L(1,0,0):new L(0,1,0)).normalize();d.applyAxisAngle(h,e()*2*Math.PI);const m=new L().crossVectors(h,d),M=.045+.24*e()**2,g=.075+.18*e(),f=e()*6.28;for(let y=0;y<3;y++){const v=t.length/3,b=(y-1)*.012,S=p=>{const x=Math.sin(Math.PI*p);return h.clone().addScaledVector(d,(2*p-1)*g).addScaledVector(m,b+x*(.11*Math.sin(f+3.7*p)+.024*Math.sin(f*2+8*p)+b)).normalize().multiplyScalar(.981+(M+b)*x*(.83+.23*Math.sin(f+3.2*p)))};for(let p=0;p<=18;p++){const x=p/18,w=S(x),z=S(x+.001).sub(S(x-.001)).normalize();for(const R of[-1,1])t.push(w.x,w.y,w.z),s.push(z.x,z.y,z.z),a.push(R,x,f+y*.42,y===1?.029:.013);if(p<18){const R=v+2*p;i.push(R,R+1,R+2,R+2,R+1,R+3)}}}}const n=new me;return n.setAttribute("position",new Q(t,3)),n.setAttribute("aTangent",new Q(s,3)),n.setAttribute("aRibbon",new Q(a,4)),n.setIndex(i),n}const Qa=`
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
}`,Xa=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Ls{group=new Ie;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(e,t,s,a,i,n,l={value:0},c={value:0}){this.color=i,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.uniforms={uNoise:{value:a},...n,uColor:{value:this.color},uCool:{value:Nt(e.temperatureK*.7)},uHalo:{value:new W(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new W(16539961).lerp(new W(8433640),G(5400,9e3,e.temperatureK))},uTime:c,uSeed:{value:N(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:l,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const o={uniforms:this.uniforms};this.surface=new _(t,new B({...o,vertexShader:Ke,fragmentShader:_a,transparent:!0})),this.arcs=new _(Ha(N(e.id)),new B({...o,vertexShader:Qa,fragmentShader:Xa,transparent:!0,side:It,depthWrite:!1,blending:We,forceSinglePass:!0})),this.halo=new _(s,new B({...o,vertexShader:$a,fragmentShader:Ka,transparent:!0,depthWrite:!1,blending:We})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,t,s,a=+(e.mode==="model"),i=2*e.radius/Math.max(e.pixels,1e-6),n=+(e.mode==="model")){if(this.uniforms.uWeight.value=a,this.group.visible=a>0,!this.group.visible)return;const l=e.naturalPixels??e.pixels,c=n*G(9,26,l),o=Math.min(e.pixels/2,1.04+.53*this.uniforms.uFlux.value)*i;this.opticalRadius=I.lerp(o,e.radius,c),this.group.scale.setScalar(this.opticalRadius);const u=a*n*G(10,23,l);this.uniforms.uSurfaceWeight.value=u,this.surface.material.depthWrite=u>.99,this.surface.visible=u>.001,this.surface.rotation.y=t%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=s.plasma&&c>0&&l>25;const h=this.uniforms;h.uPoint.value=1-c,h.uExtent.value=s.bloom?3.2+6.8*(1-c):1.7,h.uPlasma.value=Number(s.plasma),h.uBloom.value=Number(s.bloom),h.uStrength.value=a*n*G(25,65,l)}photograph(e,t){this.group.scale.setScalar(e),this.opticalRadius=e,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=t}get weight(){return this.uniforms.uWeight.value}transmission(e,t,s){const a=this.uniforms;a.uBlurVariance.value=s*s,a.uExtent.value=Math.max(a.uExtent.value,3*s),a.uFocusWeight.value=t,this.surface.material.depthWrite=a.uSurfaceWeight.value*t>.99,a.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const te=2*Math.PI,He=5.25;function Za(r,e,t){const s=D(N(`open-cloud:1:${r}`)),a=[...t],i=s()*te,n=Math.cos(i),l=Math.sin(i),c=.48+s()*.5;for(;a.length<e;)for(let o=0;;o++){let u,h;if(o<32){const d=s()<.7,m=d?a[Math.floor(s()*a.length)]:[0,0,0],M=s()*te,g=d?5.5+7*s():(10+e)*Math.sqrt(s()),f=Math.cos(M)*g,y=Math.sin(M)*g*c;u=m[0]+f*n-y*l,h=m[2]+f*l+y*n}else if(e>12){const d=(o-32)%25;u=11*(d%5-2),h=11*(Math.floor(d/5)-2)}else{const d=i+(o-32)*te/e;u=26*Math.cos(d),h=26*Math.sin(d)}if(!(Math.hypot(u,h)>28&&(e<=12||o<32)||a.some(([d,,m])=>Math.hypot(u-d,h-m)<He))){a.push([u,.14*(u*n+h*l)+(s()-.5)*4,h]);break}}return a}function Ya(r,e){if(e>12)return Ja(r,e);const t=D(N(`constellation:1:${r}`)),s=6.5+3*t(),a=te*t(),i=(t()<.5?-1:1)*(.19+.12*t()),n=[te*t(),te*t()],l=.8+2.8*t(),c=[[-s,0,0],[s,0,0]],o=e%2?[0,3*(t()-.5),(t()<.5?-1:1)*(3+9*t())]:void 0,u=o?[...c,o]:[...c];function h(f,y,v){for(let b=0;b<9;b++){const S=v?(b/8-.5)*Math.PI:t()<.65?n[f<0?0:1]+(t()-.5)*l:t()*te,p=v?0:y*(t()-.5)*.28,x=Math.sqrt(y*y-p*p),w=f*(s+x*Math.cos(S)),z=x*Math.sin(S);if(!(f*w<He/2)&&u.every(([R,,C])=>Math.hypot(w-R,z-C)>=He))return[w,p,z]}}for(;c.length+(o?1:0)<e;)for(let f=0;f<=24;f++){const y=f===24,v=y?18:c.length===2?5.8+t()*3.8:6+t()*(7+e*.48),b=h(-1,v,y),S=h(1,v,y);if(b&&S){c.push(b,S),u.push(b,S);break}if(y)throw new Error("Not enough space for the constellation.")}o&&c.push(o);const d=Math.cos(i),m=Math.sin(i),M=Math.cos(a),g=Math.sin(a);return c.map(([f,y,v])=>{const b=f*d-y*m;return[b*M-v*g,f*m+y*d,b*g+v*M]})}function Ja(r,e){const t=D(N(`duel-outer-reach:${r}`)),s=t()*te,a=6.5+3*t(),i=[[a,0,0],[a+6+2*t(),2*t()-1,2*t()-1]],n=[];for(const h of[7,14,21])for(const d of[-18,-9,9,18])n.push([h+t()-.5,6*t()-3,d+t()-.5]);for(;i.length<Math.floor(e/2);)i.push(n.splice(Math.floor(t()*n.length),1)[0]);const l=[],c=Math.cos(s),o=Math.sin(s),u=(h,d,m)=>[h*c-m*o,d,h*o+m*c];for(const[h,d,m]of i)l.push(u(-h,d,m),u(h,d,m));return e%2&&l.push(u(0,4*t()-2,10*t()-5)),l}const es="1.4.0",ts={systemCount:8,planetsMin:5,planetsMax:8},As="PERSEUS-01",ne=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Ae=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],St=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],Rt=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],as={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},ss={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},is=(r,e)=>e===0?as[r]:ss[r][e-1],zt=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function Ds(r,e=ts,t="open",s,a,i){if(!r.trim()||r.length>100)throw new Error("The seed must contain 1 to 100 characters.");const n=ya.parse(e),l=N(`1.0.0:${r}`),c=D(l),o=[],u=Math.floor(c()*ne.length),h=c()*Math.PI*2,d=["desert","ocean","gas","ice","volcanic","rocky"],m=Array.from({length:n.systemCount},(g,f)=>{const y=`s-${l.toString(36)}-${f}`,v=D(N(`${y}:world`)),b=f<ne.length?ne[(u+f)%ne.length]:f<ne.length+Ae.length?Ae[(u+f-ne.length)%Ae.length]:St[(u+f-ne.length-Ae.length)%St.length],S=5.4+v()*2.2,p=a?.[f]??(n.planetCountMode==="auto"?xa(v()):n.planetsMin+Math.floor(v()*(n.planetsMax-n.planetsMin+1))),x={...zt[(f+Math.floor(l%3))%zt.length],id:`${y}-star`,name:b},w=D(N(`${y}:architecture`)),z=Math.floor(w()*3),R=[.24,.63,.37][z]*(1+.57*w()),C=1+Math.floor(w()*(p-1)),A=w();let T=.34+v()*.12;t!=="classic"&&(T=R);const V=Array.from({length:p},($,F)=>{const ae=d[(F+f*2)%d.length],se=D(N(`${y}:composition:${F}`)),k=se();let P=ae;t!=="classic"&&((P==="rocky"||P==="desert")&&k<.42?P="metallic":(P==="ice"||P==="ocean")&&k<.39&&(P="crystalline"));const U=N(`${y}:surface:${F}`),O=D(U),xe=Math.floor(O()*3),[be,we,Me]=is(P,xe);if(F>0){const X=v(),he=z===0?1.34+X*.25:z===1?1.63+X*.24:F===C?2.35:1.43+X*.27;T*=t==="classic"?1.85+X*.25:he}const Se=P==="gas"?5+v()*4:P==="rocky"?.45+v()*.45:.8+v()*1.2,ie=P==="gas"&&(f%2===0||v()>.3)||P==="ice"&&v()>.8,le=!ie&&(P==="rocky"&&O()<.31||P==="volcanic"&&O()<.19||P==="desert"&&F>0&&O()<.14),oe=se()*.75+A*.25;return{id:`${y}-p${F}`,name:Rt[(f*5+F+l%5)%Rt.length],kind:P,...t==="classic"?{}:{moonCount:P==="gas"?Math.min(4,Math.floor(oe*5.2)):oe<.5?0:oe<.81?1:2},radiusEarth:Se,orbit:{radiusAU:T,periodDays:365.25*Math.sqrt(T**3/x.massSolar),phase:(F*2.39996+v()*.6+h)%(Math.PI*2)},rotationHours:120+v()*500,axialTilt:(v()-.5)*1.2,appearance:{seed:U,color:be,accent:we,atmosphereColor:Me,atmosphere:P==="ocean"?.7:P==="gas"?.45:P==="desert"?.22:P==="ice"?.16:0,rings:ie?{innerRadius:1.4,outerRadius:2.3+v()*.5,color:f%2?"#91b5c5":"#d8c5a1",opacity:.7+v()*.2}:le?{innerRadius:1.34+O()*.32,outerRadius:2.06+O()*.34,color:P==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+O()*.21}:null},resources:{Metals:P==="metallic"?77+Math.round(v()*22):P==="crystalline"?40+Math.round(v()*32):P==="gas"?0:Math.round((P==="ice"||P==="ocean"?18:55)+v()*30),Volatiles:P==="metallic"?0:P==="crystalline"?38+Math.round(v()*37):P==="volcanic"||P==="rocky"?v()>.6?12:0:Math.round((P==="desert"?8:62)+v()*28)}}}),E=(f%2?1:-1)*(1.2+v()*2.5);if(f<2){const $=h+f*Math.PI/2;o.push([Math.cos($)*S,E,Math.sin($)*S])}return{id:y,name:b,plane:{tilt:(v()-.5)*.55,node:v()*Math.PI*2},star:x,planets:V}}),M=s??(t==="balanced"?Ya(r,n.systemCount):Za(r,n.systemCount,o));return ba({schemaVersion:1,generator:{name:"hostile-universe",version:n.systemCount>12?es:t==="classic"?"1.2.0":"1.3.0",...i,...n.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:r,name:"Perseus Reach",config:n,systems:m.map((g,f)=>({...g,position:M[f]}))})}const Tt={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},Pt={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},Ct={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},Lt={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function os(r){const e=r.appearance.seed,t=e%7,s=r.kind==="gas"?t===3?Ct:t===2?Lt:t===4?Pt:Tt:r.kind==="ice"?t%3===0?Tt:Pt:r.kind==="rocky"||t%2===0?Lt:Ct,a=1024,i=new Uint8Array(a*4),n=e%997/997*Math.PI*2,l=D(e),c=Array.from({length:17},()=>({center:l(),width:.0014+.007*l(),depth:.29+.57*l()})),o=Array.from({length:5},()=>({center:l(),frequency:600+800*l(),strength:.12+.13*l()}));for(let h=0;h<a;h++){const d=(h+.5)/a,m=d+.012*Math.sin(n+d*12)*Math.sin(Math.PI*d);let M=.8+.13*Math.sin(m*97+n+1.5*Math.sin(m*28))+.07*Math.sin(m*411+2.7*Math.sin(m*59+n));for(const{center:p,frequency:x,strength:w}of o){const z=p-m;z>0&&z<.16&&(M+=w*Math.exp(-22*z)*Math.sin(x*z*(1+4*z)))}let g=1;for(const{center:p,width:x,depth:w}of c)g*=1-w*(1-I.smoothstep(Math.abs(m-p),0,x));let f=0,y=0,v=0,b=0;for(const[p,x,w,z]of s.bands){const R=Math.min(.013,(x-p)*.27),C=w*I.smoothstep(m,p,p+R)*(1-I.smoothstep(m,x-R,x));f+=C,y+=C*(z>>16),v+=C*(z>>8&255),b+=C*(z&255)}const S=h*4;if(f>0){const p=.65+.36*M+.08*Math.sin(n+m*39);i[S]=Math.min(255,y/f*p),i[S+1]=Math.min(255,v/f*p),i[S+2]=Math.min(255,b/f*(p+.038*Math.sin(m*49+n))),i[S+3]=Math.round(255*Math.min(1,f*M*g))}}const u=new Ze(i,a,1);return u.colorSpace=Wt,u.generateMipmaps=!0,u.minFilter=Ye,u.magFilter=pe,u.needsUpdate=!0,{texture:u,optics:new fe(s.ice,s.dust)}}const ke=Math.PI*2,Zt=new L(0,1,0);function rs(r,e){const t=r.appearance.seed,s=Z(r),a=Je(r,e),i=D(t),n=[];let l=Math.max(1,r.appearance.rings?.outerRadius??0);for(let c=0;c<a;c++){const o=jt(t,c),u=1.65+i()*.8,h=.008+.032*i(),d=(l+o+u)/(1-h),m=new Y().setFromEuler(new sa((i()-.5)*.12,i()*ke,r.axialTilt,"ZYX")).multiply(new Y().setFromAxisAngle(Zt,i()*ke));n.push({id:r.id+".moon."+(c+1),name:r.name+" "+["I","II","III","IV"][c],radius:s*o,orbit:d,gap:u,inner:n[c-1],plane:m,eccentricity:h,phase:i()*ke,period:(r.kind==="gas"?.095:.065)*d**1.5}),l=d*(1+h)+o}return n}function Yt(r,e){return r.phase+ke*(e%r.period/r.period)}function Jt(r,e,t,s){const a=r.settings,i=a.zoom,n=u=>u.radius*H(a.object("Moon",u.id),i),l=t.inner,c=l?Jt(r,e,l,s)*(1+l.eccentricity)+n(l):s*Math.max(1,(e.appearance.rings?.outerRadius??0)*a.factor("naturalRings",r.mix,e.id)),o=s*t.gap*a.factor("moonOrbits",i,t.id);return(c+n(t)+o)/(1-t.eccentricity)}function Fs(r,e,t,s){const a=r.settings,i=Z(e)*H(a.object("Planet",e.id),a.zoom),n=Jt(r,e,t,i),l=Yt(t,a.days("moonOrbit",s,t.id)),c=t.eccentricity;let o=l;for(let u=0;u<2;u++)o-=(o-c*Math.sin(o)-l)/(1-c*Math.cos(o));return new L(n*(Math.cos(o)-c),0,-n*Math.sqrt(1-c*c)*Math.sin(o)).applyQuaternion(t.plane)}function ks(r,e,t){return r.setFromAxisAngle(Zt,Yt(e,t)+Math.PI).premultiply(e.plane)}function Os(r,e,t,s,a){const i=e.light,n=e.orbitRadius(r.id),l=new Ie,c=new Ie;l.add(c),t.add(l),c.rotation.z=r.axialTilt;const o=r.appearance.rings,u=o?os(r):null,h=new fe(o?.innerRadius??0,o?.outerRadius??0),d=1+r.appearance.atmosphere*(r.kind==="desert"?.105:.071),m=new _(a.sphere,new B({vertexShader:wt,fragmentShader:Mt,transparent:!0,uniforms:{...a.medium,uBase:{value:new W(r.appearance.color)},uAccent:{value:new W(r.appearance.accent)},...i,uReceiver:{value:s},...gt(),...a.surfaces.uniforms(r.kind,r.appearance.seed),uGrain:{value:a.noise},uFineSurfaceLight:a.fineSurfaceLight,uCloudPhase:a.clouds,uWeatherTime:a.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:a.sphere.parameters.widthSegments},uDetailSwitches:a.detailSwitches,uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new L(-Math.sin(r.axialTilt),Math.cos(r.axialTilt),0)},uRingBounds:{value:h},uRingOpacity:{value:o?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:r.appearance.atmosphere},uAtmosphereColor:{value:new W(r.appearance.atmosphereColor)}}}));c.add(m);let M=null;r.kind==="gas"&&(M=new _(a.sphere,new B({vertexShader:Na,fragmentShader:Ga,transparent:!0,depthWrite:!1,uniforms:{...m.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),M.scale.setScalar(1.017),M.visible=!1,c.add(M));let g=null;r.appearance.atmosphere>0&&(g=new _(a.sphere,new B({vertexShader:Ke,fragmentShader:ja,transparent:!0,depthWrite:!1,side:ia,blending:We,uniforms:{...a.medium,uColor:{value:new W(r.appearance.atmosphereColor)},uShell:{value:d},uCasterMask:m.material.uniforms.uCasterMask,uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,...i,uReceiver:{value:s},uOpacity:{value:r.appearance.atmosphere}}})),g.scale.setScalar(d),r.kind==="gas"&&(g.scale.y*=.955),g.renderOrder=1,c.add(g));let f=null;u&&o&&(f=new _(new oa(o.innerRadius,o.outerRadius,192),new B({vertexShader:Ke,fragmentShader:Ua,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:It,uniforms:{...a.medium,uColor:{value:new W(o.color)},...i,uReceiver:{value:-1},uInner:{value:o.innerRadius},uOuter:{value:o.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:o.opacity}}})),f.rotation.x=Math.PI/2,f.renderOrder=2,c.add(f));const y=Array.from({length:192},(S,p)=>{const x=p/192*Math.PI*2,w=n;return e.orbitalOffset(Math.cos(x)*w,Math.sin(x)*w)}),v=new ra(new me().setFromPoints(y),new na({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));t.add(v);const b=rs(r,s).map(S=>{const p=(r.appearance.seed^Math.imul(1+Math.floor(S.phase*937),2654435761))>>>0,x=new B({vertexShader:wt,fragmentShader:Mt,transparent:!0,uniforms:{...m.material.uniforms,...a.surfaces.uniforms("rocky",p,!0),uMeshSegments:{value:a.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new W("#778492")},uAccent:{value:new W("#c4c6bd")},...gt(),uRingBounds:{value:new fe},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),w=new _(a.moonSphere,x);return t.add(w),{data:S,mesh:w}});return{data:r,index:s,moons:b,orbitRadius:n,root:l,tilt:c,surface:m,clouds:M,atmosphere:g,rings:f,orbit:v}}function ns(r,e,t,s){const a=e/Math.max(1,t);r.uReliefScale.value=.78+.1*I.smoothstep(a,.35,1.65),r.uMeshSegments.value=I.clamp(e*.32,12,s)}function Is(r,e,t,s){r.surface.geometry=e,ns(r.surface.material.uniforms,t,s,e.parameters.widthSegments),r.clouds&&(r.clouds.geometry=e)}function Ws(r,e,t,s,a,i){r.root.position.copy(t),r.root.scale.setScalar(s),r.surface.rotation.y=Gt(r.data,e.spinDays(r.data,a)),r.surface.material.uniforms.uSurfaceDetail.value=1,r.surface.material.uniforms.uOpacity.value=1,r.surface.material.uniforms.uAtmosphere.value=i.atmosphere?r.data.appearance.atmosphere:0,r.atmosphere&&(r.atmosphere.visible=i.atmosphere,r.atmosphere.material.uniforms.uOpacity.value=r.data.appearance.atmosphere),r.clouds&&(r.clouds.visible=i.weather,r.clouds.rotation.y=r.surface.rotation.y,r.clouds.material.uniforms.uOpacity.value=1);const n=r.data.appearance.rings;if(r.rings&&n){const l=e.settings.factor("naturalRings",e.mix,r.data.id);r.rings.visible=i.rings,r.rings.scale.setScalar(l),r.surface.material.uniforms.uRingBounds.value.set(n.innerRadius*l,n.outerRadius*l),r.surface.material.uniforms.uRingOpacity.value=i.rings?n.opacity:0}}function Bs(r){r.surface.material.dispose(),r.clouds?.material.dispose();for(const e of r.moons)e.mesh.material.dispose();r.atmosphere?.material.dispose(),r.orbit.geometry.dispose(),r.orbit.material.dispose(),r.rings?.geometry.dispose(),r.rings?.material.uniforms.uRingMap.value.dispose(),r.rings?.material.dispose()}function Oe(r,e,t,s,a=!1,i=-1/0){const n=e/(2*s),l=t/(2*s);let c=1/0,o=-1/0,u=1/0,h=-1/0,d=-1/0,m=1/0;for(const[S,p,x]of r)c=Math.min(c,S-n*p),o=Math.max(o,S+n*p),u=Math.min(u,x-l*p),h=Math.max(h,x+l*p),d=Math.max(d,p),m=Math.min(m,p);const M=(c+o)/2,g=(u+h)/2,f=(d+m)/2,y=Math.max(i,(o-c)/(2*n),(h-u)/(2*l),d+(d-m)*.08+1e-5),v=(S,p)=>{const x=r.map(([z,R,C])=>[(z-S)*s/(y-R),(C-p)*s/(y-R)]);let w=1/0;for(let z=1;z<x.length;z++)for(let R=0;R<z;R++){const C=x[z][0]-x[R][0],A=x[z][1]-x[R][1];w=Math.min(w,C*C+A*A)}return Math.sqrt(w)},b={center:[M,f,g],distance:y-f,gap:v(M,g)};if(a){const S=Math.max(0,n*y-(o-c)/2),p=Math.max(0,l*y-(h-u)/2);for(const x of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const w=M+x*S,z=g+x*p,R=v(w,z);R>b.gap+1&&(b.center=[w,f,z],b.gap=R)}}return b}const At=2*Math.PI,ls=3,cs=2;function us(r){const e=At*r(),t=At*r(),s=2*r()-1,a=Math.sqrt(1-s*s),i=Math.sin(e),n=Math.cos(e),l=Math.sin(t),c=Math.cos(t);return[[n*c-s*i*l,a*l,-i*c-s*n*l],[a*i,s,a*n],[n*l+s*i*c,-a*c,-i*l+s*n*c]]}function j(r,e){return r[0]*e[0]+r[1]*e[1]+r[2]*e[2]}const Qe=[[1,0,0],[0,1,0],[0,0,1]];function hs(r){return Math.min(Oe(r,760,570,1e3).gap,Oe(r,750,505,1120).gap,Oe(r,670,560,840).gap)}function Xe(r,e,t=!0){const s=D(N("chart-planes/"+e)),a=[];for(let o=1;o<r.length;o++){const u=r[o];for(let h=0;h<o;h++){const d=r[h];a.push([u[0]-d[0],u[1]-d[1],u[2]-d[2]])}}a.sort((o,u)=>j(o,o)-j(u,u));let i=-1,n;const l=o=>{if(t&&!a.every(d=>{const m=j(d,o[0]),M=j(d,o[1]),g=j(d,o[2]);return m*m+g*g>=ls**2&&M*M+Math.min(m*m,g*g)>=cs**2}))return;const u=r.map(d=>[j(d,o[0]),j(d,o[1]),j(d,o[2])]),h=hs(u);h>i&&(i=h,n=o)};l(Qe);const c=r.length<=12?512:4096;for(let o=0;o<8192&&(o<c||!n);o++)l(us(s));for(const o of[.16,.08,.04,.02,.01])for(let u=0;n&&u<8;u++){const h=i;for(let d=0;d<3;d++)for(const m of[-1,1]){const M=(d+1)%3,g=(d+2)%3,f=n[M],y=n[g],v=Math.cos(o),b=m*Math.sin(o),S=[...n];S[M]=f.map((p,x)=>p*v+y[x]*b),S[g]=y.map((p,x)=>p*v-f[x]*b),l(S)}if(i===h)break}return n}function Vs(r,e){const t=Xe(r,e);return t&&r.map(s=>[j(s,t[0]),j(s,t[1]),j(s,t[2])])}function Es(r){return G(22,110,r)}function qs(r){return 30*(r/.1)**.75}const Ns=r=>1-.64*r;function ds(r,e){return{visibility:G(Math.max(30,.045*e),Math.max(90,.12*e),r),detail:G(.5,1.1,r/e)}}const fs=new L(0,1,0);class tt{profile=za();time=new Ta;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const t=(s,a,i)=>{this.smallestRadius[s]=Math.min(this.smallestRadius[s],i),this.bodyReferences.set(this.subject(s,a),{family:s,radius:i})};for(const s of e)s.planets.forEach((a,i)=>{const n=Z(a);t("Planet",a.id,n);for(let l=0;l<Je(a,i);l++)t("Moon",a.id+".moon."+(l+1),n*jt(a.appearance.seed,l))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:t}=this.profile.objects;let s=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(t.near,t.far));for(const a in this.profile.overrides){const i=this.bodyReferences.get(a),n=this.profile.overrides[a].object;if(!i||!n)continue;const l=this.profile.objects[i.family];s=Math.min(s,i.radius*Math.min(n.near??l.near,n.far??l.far))}this.bodyLimit=s,this.shipScale=Math.min(1,1.9*s/Ut.Capital)}subject(e,t){return"view/"+this.namespace+"/"+e+"/"+t}object(e,t){const s=this.profile.objects[e],a=t&&this.profile.overrides[this.subject(e,t)]?.object,i=a?{...s,...a}:s,n=Pa(e,i.fallback);return n===i.fallback?i:{...i,fallback:n}}days(e,t,s){const a=this.time.hasIndividualClocks?this.subject(yt[e],s):void 0;return this.time.sample(e,t,a)/Ca[e]}prepare(e,t,s){this.zoom=Fe(t),this.updateShipScale(),this.orbitalSpread=1-G(Math.log(26),Math.log(320),Math.log(Math.max(1,t))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,s)}factor(e,t=this.zoom,s){const a=this.profile.curves[e],i=yt[e],n=i&&s&&this.profile.overrides[this.subject(i,s)]?.curves?.[e];return H(n?{...a,...n}:a,t)}}class Gs extends tt{constructor(e){super(),this.main=e,this.profile=e.profile,this.namespace=e.namespace}main;object(e,t){const s=super.object(e,t);return{...s,far:s.near,minimum:0,threshold:0,fallback:"model"}}days(e,t,s){return this.main.days(e,t,s)}}function _e(r,e,t){const s=e.matrixWorldInverse.elements,a=-(s[2]*r.x+s[6]*r.y+s[10]*r.z+s[14]);return 2*Math.max(e.near,a)/(Math.max(1,t)*e.projectionMatrix.elements[5])}class ms{constructor(e,t=new tt){this.space=e,this.settings=t,this.orbitalRotation=new Y().setFromAxisAngle(fs,e.system.plane.node);const s=Math.cos(e.system.plane.node),a=Math.sin(e.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(s,a),v:this.orbitalOffset(-a,s)},this.light=La(this.origin,Nt(e.system.star.temperatureK)),this.baseOrbits=ma(e.system);for(const i of e.system.planets)this.orbitSamples.set(i.id,{planet:i,day:NaN,x:0,z:0});e.system.planets.forEach((i,n)=>this.moons.set(i.id,Array.from({length:Je(i,n)},(l,c)=>i.id+".moon."+(c+1)))),this.flightFrame={bodies:e.bodies,center:(i,n)=>{const l=this.orbitBearing(i,n*e.daysPerSecond),c=this.orbitRadius(i);return[l.x*c,0,l.z*c]},scaleAt:i=>i?this.attachmentScale(i):H(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new L;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(pt*this.settings.interstellarScale)}surveyCenter(){return new L(...this.space.system.position).multiplyScalar(pt*this.settings.factor("systems",1))}updateCamera(e,t){this.camera=e,this.height=t,this.updateOrigin(),this.mix=Fe(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,t=this.surveyRadius/Math.cos(Math.PI/e),s=Math.max(vt(this.space.system),...this.space.system.planets.map(a=>{const i=this.settings.object("Planet",a.id),n=Math.max(this.settings.factor("naturalRings",0,a.id),this.settings.factor("naturalRings",1,a.id));return Z(a)*Math.max(i.near,i.far)*Math.max(1,(a.appearance.rings?.outerRadius??0)*n)}));this.surveyBounds.length=0;for(let a=0;a<e;a++){const i=2*Math.PI*a/e;this.surveyBounds.push({offset:this.orbitalOffset(t*Math.cos(i),t*Math.sin(i)).toArray(),radius:s})}}placeOrbits(e,t){const s=(o,u)=>t===void 0?Math.max(this.settings.factor(o,0,u),this.settings.factor(o,1,u)):this.settings.factor(o,t,u),a=(o,u)=>{const h=this.settings.object(o,u);return t===void 0?Math.max(h.near,h.far):H(h,t)};let n=vt(this.space.system)*a("Star",this.space.system.star.id),l=0,c=0;for(const o of this.space.system.planets){const u=s("orbits",o.id),h=s("naturalRings",o.id);l===0&&(n+=8*u);const d=a("Planet",o.id),m=Z(o)*d*Math.max(1,(o.appearance.rings?.outerRadius??0)*h),M=o.orbit.radiusAU,g=48*Math.log2(1+1.8*M)+210*M*e,f=Math.max(c+(g-l)*u,n+m+5*u);c=f,l=g,t!==void 0&&(this.orbits.set(o.id,f),this.planetScales.set(o.id,d),this.attachments.set(o.id,d),this.boundaryScale=f/this.baseOrbits.get(o.id)),n=f+m}return n}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?_e(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return ds(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:t,visibility:s}=this.localTraffic,a=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-t)*s*(1-G(1,2,a))}orbitBearing(e,t){const s=this.orbitSamples.get(e),a=this.settings.days("planetOrbit",t,e);if(a!==s.day){const i=s.planet,n=pa(i,a*Math.min(1,i.orbit.periodDays/40));s.day=a,s.x=Math.cos(n),s.z=Math.sin(n)}return s}centerDays(e,t){const s=this.orbitBearing(e,t),a=this.orbitRadius(e);return new L(s.x*a,0,s.z*a)}center(e,t){return this.centerDays(e,t*this.space.daysPerSecond)}spinDays(e,t){return this.settings.days("planetSpin",t,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,t){return new L(e,0,t).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,t,s,a,i){const n=this.camera?_e(s,this.camera,this.height):.01,l=this.camera?Fe(this.camera.position.distanceTo(s)):this.mix,c=Object.hasOwn(Ut,e),o=c?t*this.settings.shipScale:t,u=this.settings.object(e,a);return i&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")&&(i={detail:i.detail,visibility:1,resolveHull:!0}),xt(u,o,l,n,i,c)}sizePlanet(e,t){const s=this.look("Planet",Z(e),t,e.id),a=s.radius/Z(e);return this.planetScales.set(e.id,a),this.attachments.set(e.id,a),s}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,t,s,a=!1,i=0,n=wa(t,a),l=!1,c){const o=this.space.planet(e),u=this.planetScale(e),h=this.space.ringRadius(e),d=Math.max(1.15,(o.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),m=(Z(o)*d+.15)*u,M=Math.max(m,h*u),g=M*(l?ga:1);this.attachments.set(e,M/h);const f=Gt(o,this.spinDays(o,i*this.space.daysPerSecond))+va(o,t),y=Math.cos(o.axialTilt),v=Math.sin(o.axialTilt),b=new L,S=new L,p=new L;let x=0,w=1/0;for(let k=0;k<n;k++){const P=f-Fa(k),U=g*Math.cos(P);if(t==="Gate"?S.copy(Aa(h,c)).multiplyScalar(M/h).applyQuaternion(this.orbitalRotation).add(s):S.set(U*y,U*v,-g*Math.sin(P)).add(s),!this.camera){b.copy(S);break}p.copy(S).project(this.camera);const O=Math.abs(p.z)>1?1/0:Math.max(Math.abs(p.x),Math.abs(p.y));if((k===0||O<w)&&(w=O,x=k,b.copy(S)),O<=1)break}const z=this.camera?Fe(this.camera.position.distanceTo(b)):this.mix,R=this.settings.object(t,e);let C=Math.min(1,H(R,z),H(this.settings.object("Planet",e),z),H(this.settings.object("Moon"),z));for(const k of this.moons.get(e)??[])C=Math.min(C,H(this.settings.object("Moon",k),z));const T=Math.min(Da(o)*C,this.settings.smallestDisplayedBodyRadius)*ka(t,a),V=this.camera?_e(b,this.camera,this.height):.01,E=Math.max(28,2*R.minimum),$=G(E,E*2,g/V),F=Math.min(R.threshold,Math.max(3,R.threshold*.25)),ae=R.fallback==="icon"||R.fallback==="light"?R.threshold+(F-R.threshold)*$:R.threshold;return{look:xt({...R,near:1,far:1,threshold:ae},T,z,V,void 0,!0),world:b,sector:x,scale:g/h,moduleScale:T/g,physicalRadius:T}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,t,s){const a=this.space.center(t,s),i=this.space.ringRadius(t),n=this.space.rulebook.combat.capital.range,l=Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]),c=G(i+n,i+3*n,l);if(c>=1)return this.combatPoint(e,s);const o=this.near(e,t,s);return c>0?o.lerp(this.combatPoint(e,s),c):o}combatPoint(e,t){const s=this.space.system.planets;if(!s.length)return new L(...e);const a=s.map(c=>{const o=this.space.center(c.id,t);return Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2])}),i=Math.max(1e-6,Math.min(...a)),n=new L;let l=0;for(let c=0;c<s.length;c++){const o=1-G(1,1.8,a[c]/i);o&&(n.addScaledVector(this.near(e,s[c].id,t),o),l+=o)}return n.multiplyScalar(1/l)}near(e,t,s){const a=this.space.center(t,s);return new L(e[0]-a[0],e[1]-a[1],e[2]-a[2]).multiplyScalar(this.attachmentScale(t)).add(this.center(t,s))}eventPoint(e,t){let s=this.eventPoints.get(e);if(!s||s.time!==t){const a=this.closestPlanet(e,t);s={time:t,planet:a,bearing:this.center(a,t).normalize(),offset:new L(...e).sub(new L(...this.space.center(a,t)))},this.eventPoints.set(e,s)}return s.bearing.clone().multiplyScalar(this.orbitRadius(s.planet)).addScaledVector(s.offset,this.attachmentScale(s.planet))}motionSampler(e){if(e.kind!=="transfer")return s=>this.near(Oa(this.space,e,s),e.kind==="orbit"?e.berth.planetId:e.to.planetId,s);const t=Ia(this.flightFrame,e);return s=>new L(...t(s))}motion(e,t){return this.motionSampler(e)(t)}closestPlanet(e,t){let s=this.space.system.planets[0],a=1/0;for(const i of this.space.system.planets){const n=this.space.center(i.id,t),l=Math.hypot(e[0]-n[0],e[2]-n[2]);l<a&&(s=i,a=l)}return s.id}}class js{constructor(e,t=new tt){this.galaxy=e,this.settings=t;const s=/^1\.[0-6]\.\d+-strategic\d+$/.test(e.world.generator.version),a=e.world.systems.map(n=>n.position),i=s?Xe(a,e.world.seed)??Xe(a,e.world.seed,!1)??Qe:Qe;this.chartRight=new L(...i[0]),this.chartUp=new L(...i[1]),this.chartDown=new L(...i[2]),this.chartRotation=new Y().setFromRotationMatrix(new De().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),t.namespace=JSON.stringify([e.world.systems[0].id,e.world.seed]),t.setShipReferences(e.world.systems),this.systems=new Map([...e.systems].map(([n,l])=>[n,new ms(l,t)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new L;galaxyBounds=[];fitChart=(e,t,s)=>{if(this.framed?.width===e&&this.framed.height===t&&this.framed.focal===s)return this.framed.view;let a=-1/0;const i=[...this.systems.values()].map(f=>{const y=f.surveyCenter(),v=y.dot(this.chartUp);return a=Math.max(a,v+f.surveyRadius*s/50),[y.dot(this.chartRight),v,y.dot(this.chartDown)]}),n=Math.min(50,Math.min(e,t)*.13),l=i.length>6,c=Oe(i,Math.max(1,e-2*n),Math.max(1,t-2*n),s,l,l?a:-1/0),[o,u,h]=c.center,d=this.chartRight.clone().multiplyScalar(o).addScaledVector(this.chartUp,u).addScaledVector(this.chartDown,h),m=Math.min(16,Math.max(10,c.gap-42)),M=l&&c.gap>=12?Math.max(5,(c.gap-m)/2):1/0,g={center:d.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:M};return this.framed={width:e,height:t,focal:s,view:g},g};measureFraming(){this.framed=void 0;const e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0),s=[...this.systems.values()].map(a=>{a.measureSurvey();const i=a.surveyCenter();return e.min(i.clone().addScalar(-a.surveyRadius)),t.max(i.clone().addScalar(a.surveyRadius)),{center:i,radius:a.surveyRadius}});this.galaxyCenter.addVectors(e,t).multiplyScalar(.5),this.galaxyBounds.length=0;for(const a of s)this.galaxyBounds.push({offset:a.center.sub(this.galaxyCenter).toArray(),radius:a.radius})}system(e){return this.systems.get(e)}captureMapPoint(e,t){return this.mapPointAnchor(e,t).project}systemAtMapPoint(e,t){return this.mapPointAnchor(e,t).systemId}mapPointAnchor(e,t){const s=e.clone().divideScalar(this.settings.interstellarScale);let a,i=l=>l.copy(s).multiplyScalar(this.settings.interstellarScale),n=1/0;for(const l of this.systems.values()){const c=e.clone().sub(l.origin),o=c.lengthSq(),u=l.outerOrbitRadius**2;if(!(o>4*u)){o<=u&&o<n&&(n=o,a=l.space.system.id,i=h=>h.copy(l.origin).add(c));for(const h of l.space.system.planets){const d=l.centerDays(h.id,t).applyQuaternion(l.orbitalRotation),m=c.distanceToSquared(d);if(m>u||m>=n)continue;n=m,a=l.space.system.id;const M=c.clone().sub(d),g=d.normalize();i=f=>f.copy(l.origin).addScaledVector(g,l.orbitRadius(h.id)).add(M)}}}return{systemId:a,project:i}}prepare(e,t,s){this.settings.prepare(e,t,s);for(const a of this.systems.values())a.updateOrigin()}updateCamera(e,t){for(const s of this.systems.values())s.updateCamera(e,t)}}const ps=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,vs=`
#define FILTER_ORBITAL_SHADOWS
${$t}
${ye}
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
}`;class Us{scene=new Bt;medium;triangle=new me;gas;target=new Vt(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Wt,minFilter:pe,magFilter:pe});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new De;lastProjection=new De;shadowTiles=new Ea;warming=!1;lastTarget;layers=new Float32Array(4*q);casters=new Float32Array(4*ce*q);casterTexture=new Ze(this.casters,ce,q,kt,Ot);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*q);dirty=!0;black=new W(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(q)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*q)},uGasRadiance:{value:new Float32Array(4*q)}},this.gas=new B({vertexShader:ps,fragmentShader:vs,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new De},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new la(0,0,0,0)},uFlashTint:{value:new W(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new Q([-1,-1,0,3,-1,0,-1,3,0],3));const t=new _(this.triangle,this.gas);t.frustumCulled=!1,this.scene.add(t)}setDetonation(e,t){const s=this.gas.uniforms.uFlashTint.value;t&&!s.equals(t)&&(s.copy(t),this.dirty=!0);const a=this.gas.uniforms.uDetonation.value;e&&!a.equals(e)?(a.copy(e),this.dirty=!0):!e&&a.w>0&&(a.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:t,frame:s})=>({position:t,frame:s,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:t,star:s},a)=>{const i=s.luminosity,n=540*I.clamp(i**.32,.5,2.3),l=4*a;this.medium.uGasStars.value[l+3]=1/n;const{r:c,g:o,b:u}=s.color,h=.0057*I.clamp(i**.18,.62,1.65),d=N(t.id)/2**32;this.medium.uGasRadiance.value.set([h*c**1.65,h*o**1.65,h*u**1.65,d],l)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,t,s){const a=e.matrixWorld.elements,i=.5*t*e.projectionMatrix.elements[5];let n=!1;for(let l=0;l<this.stars.length;l++){const{frame:c,position:o}=this.stars[l],u=c.light,h=c.space.system.planets.length,d=a[12]-o.x,m=a[13]-o.y,M=a[14]-o.z,g=Math.max(e.near,Math.hypot(d,m,M)),f=d*a[8]+m*a[9]+M*a[10],y=u.uStarRadius.value,v=c.outerOrbitRadius*1.8+4*y;let b=0;if(f+v>e.near&&c.hazeTransmission>.001)for(let C=0;C<h;C++){const A=u.uPlanets.value[C];if(A.w<=0)continue;const T=Math.max(e.near,Math.hypot(A.x-a[12],A.y-a[13],A.z-a[14]));b=Math.max(b,2*i*A.w/T)}const S=2*i*c.outerOrbitRadius/g,x=(.22+.78*I.smoothstep(Math.abs(m)/g,.025,.4))*I.smoothstep(b,.65,3.5)*I.smoothstep(S,10,37),w=c.settings.orbitalSpread**2*I.smoothstep(b,4,14),z=Math.max(w,x),R=4*l;if(this.store(this.layers,R+3,z),!!z&&(n=!0,this.store(this.medium.uOrbitFill.value,l,.34+.66*w/z),this.store(this.layers,R,y),this.store(this.layers,R+1,v),this.store(this.layers,R+2,Math.max(.3,y*.22)),!!s))for(let C=0;C<ce;C++){const A=u.uPlanets.value[C],T=4*(ce*l+C);this.store(this.casters,T+3,C<h?A.w:0),!(C>=h||!A.w)&&(this.store(this.casters,T,A.x-o.x),this.store(this.casters,T+1,A.y-o.y),this.store(this.casters,T+2,A.z-o.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),n}store(e,t,s){const a=Math.fround(s);e[t]!==a&&(e[t]=a,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,t,s,a,i,n=!1,{width:l,height:c}=e.domElement){if(!a)return this.black;const o=this.updateOrbitalLight(t,c,i),u=i&&o,h=u||i&&this.warming,d=h?this.shadowTargets[s?1:0]:this.target,m=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),g=Math.min(1,(h?s?480:320:m)/Math.max(l,c)),f=Math.max(1,Math.round(l*g)),y=Math.max(1,Math.round(c*g));(d!==this.lastTarget||d.width!==f||d.height!==y)&&(d.setSize(f,y),this.lastTarget=d,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(f,y);const v=!this.lastView.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix);this.shadowTiles.update(t,c,this.stars,this.layers,u,this.dirty||v,n)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const b=this.medium.uGasStars.value,S=t.matrixWorld.elements;for(let x=0;x<this.stars.length;x++){const w=this.stars[x],z=w.position,R=4*x,C=b[R+3];if(w.transmission!==w.frame.hazeTransmission){w.transmission=w.frame.hazeTransmission;for(let E=R;E<R+3;E++)this.medium.uGasRadiance.value[E]=this.fullRadiance[E]*w.transmission;this.dirty=!0}const A=Math.fround((z.x-S[12])*C),T=Math.fround((z.y-S[13])*C),V=Math.fround((z.z-S[14])*C);b[R]===A&&b[R+1]===T&&b[R+2]===V||(b[R]=A,b[R+1]=T,b[R+2]=V,this.dirty=!0)}const p=e.getRenderTarget();return(this.dirty||v)&&(this.gas.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.gas.uniforms.uReach.value=t.far,this.gas.uniforms.uDustTexelAngle.value=2/(y*t.projectionMatrix.elements[5]),this.lastView.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),d.scissorTest&&d.scissor.set(0,0,1,1),e.setRenderTarget(d),e.render(this.scene,t),this.dirty=!1),e.setRenderTarget(p),d.texture}prepare(e,t){const s=[this.target,...this.shadowTargets];this.warming=!0;for(const a of s)a.scissorTest=!0;try{this.background(e,t,!1,!0,!1),this.background(e,t,!1,!0,!0),this.background(e,t,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const a of s)a.scissorTest=!1,a.scissor.set(0,0,a.width,a.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const gs=`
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
}`,ys=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,xs=[.049,.055,.072,.057,.043,.026,.056,.08],bs=4096;function _s(){return new ca(1,384,192)}function Dt(r){const e=new Vt(r,r/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Et,minFilter:Ye,magFilter:pe}),t=e.clone();return t.texture.format=qt,{terrain:e,slopes:t}}const Ft="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class $s{constructor(e,t,s=1024){this.inspectionRenderer=t,this.layers=Array.from({length:Ue.length*2},()=>{const a=Dt(s);return{base:a,uTerrain:{value:a.terrain.texture},uTerrainSlope:{value:a.slopes.texture}}}),this.geology=new B({vertexShader:Ft,fragmentShader:gs,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:e},uKind:{value:0},uVariant:{value:0}}}),this.quad=new _(new ua(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new B({vertexShader:Ft,fragmentShader:ys,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new Bt;camera=new ha;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(e,t,s,a,i=0,n=s.terrain.height){const l=a?s.slopes:s.terrain,c=e.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(t/2),this.geology.uniforms.uVariant.value=t%2,this.slopes.uniforms.uTerrain.value=s.terrain.texture,this.quad.material=a?this.slopes:this.geology,l.scissorTest=n<l.height,l.scissor.set(0,i,l.width,n),e.setRenderTarget(l),l.texture.generateMipmaps=i+n>=l.height,e.render(this.scene,this.camera)}finally{l.texture.generateMipmaps=!0,e.setRenderTarget(c)}}compile(e){const t=e.getRenderTarget(),s=this.quad.material;try{const{base:a}=this.layers[0];for(const[i,n]of[[this.geology,a.terrain],[this.slopes,a.slopes]])this.quad.material=i,e.setRenderTarget(n),e.compile(this.scene,this.camera)}finally{this.quad.material=s,e.setRenderTarget(t)}}bake(e,t){for(const s of this.bakeLayers(e,t));}*bakeLayers(e,t){t||this.resetClose();const s=t&&this.layer(t);for(const[a,{base:i}]of this.layers.entries())s!==void 0&&s!==a||(this.paint(e,a,i,!1),this.paint(e,a,i,!0),this.resident.add(a),yield)}resetClose(){if(this.closeLayer>=0){const e=this.layers[this.closeLayer];e.uTerrain.value=e.base.terrain.texture,e.uTerrainSlope.value=e.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(e){return this.close??=Dt(Math.min(bs,e.capabilities.maxTextureSize))}*prepareRefinement(e){const t=this.closeMaps(e);for(const s of[t.terrain,t.slopes])e.initRenderTarget(s),yield}refine(e,t,s){const a=this.layer({kind:t,seed:s});this.closeLayer!==a&&(this.resetClose(),this.closeLayer=a);const i=this.closeMaps(e),n=this.layers[a];if(n.uTerrain.value===i.terrain.texture)return;const l=Math.min(64,i.terrain.height-this.row);this.paint(e,a,i,this.paintingSlopes,this.row,l),this.row+=l,!(this.row<i.terrain.height)&&(this.row=0,this.paintingSlopes&&(n.uTerrain.value=i.terrain.texture,n.uTerrainSlope.value=i.slopes.texture),this.paintingSlopes=!0)}layer(e){return Ue.indexOf(e.kind)*2+(e.seed>>>4&1)}uniforms(e,t,s=!1){const a=Ue.indexOf(e),i=this.layer({kind:e,seed:t});this.inspectionRenderer&&!this.resident.has(i)&&this.bake(this.inspectionRenderer,{kind:e,seed:t});const{uTerrain:n,uTerrainSlope:l}=this.layers[i];return{uKind:{value:a},uTerrain:n,uTerrainSlope:l,uMapFrame:{value:new L((t>>>8)/16777216,t&1?1:-1,((t>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:xs[a]*(s?1.38:.87+.26*((t>>>3)%127)/126)}}}dispose(){for(const{base:e}of this.layers)e.terrain.dispose(),e.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function Ks(){const e=new Uint8Array(524288),t=D(36682),s=[4,8,16,32],a=[.52,.27,.14,.07],i=o=>o*o*(3-2*o),n=s.map(o=>Float32Array.from({length:o**3},t));function l(o,u,h,d){const m=s[d],M=n[d],g=Math.floor(o),f=Math.floor(u),y=Math.floor(h),v=i(o-g),b=i(u-f),S=i(h-y);let p=0;for(let x=0;x<2;x++)for(let w=0;w<2;w++)for(let z=0;z<2;z++)p+=M[(g+z&m-1)+m*((f+w&m-1)+m*(y+x&m-1))]*(z?v:1-v)*(w?b:1-b)*(x?S:1-S);return p}for(let o=0;o<64;o++)for(let u=0;u<64;u++)for(let h=0;h<64;h++){let d=0,m=0;for(let g=0;g<4;g++){const f=s[g]/64,y=a[g],v=l(h*f,u*f,o*f,g);d+=y*v,m+=y*(1-Math.abs(2*v-1))}const M=2*(h+64*(u+64*o));e[M]=Math.round(255*d),e[M+1]=Math.round(255*m)}const c=new da(e,64,64,64);return c.format=qt,c.wrapS=c.wrapT=c.wrapR=Et,c.magFilter=pe,c.minFilter=Ye,c.generateMipmaps=!0,c.needsUpdate=!0,c}export{ts as D,es as G,Us as N,Gs as O,ms as S,js as V,Ws as a,Cs as b,hs as c,Bs as d,ks as e,ns as f,Ds as g,_s as h,Ks as i,$s as j,Ls as k,Is as l,Fs as m,Os as n,qs as o,is as p,Es as q,Ns as r,Vs as s,As as t,_e as u,fs as v,tt as w,bs as x};
