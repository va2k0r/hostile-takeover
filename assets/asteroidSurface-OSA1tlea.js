import{r as J,h as it}from"./modelUrl-vknBmY5G.js";import{l as _e,al as Ui,am as Gi,k as re,V as D,M as $,G as le,Q as yt,C as at,i as Ht,F as bt,S as nt,P as la,A as Bt,c as ht,D as $e,_ as Ni,an as ka,L as ee,x as Hs,ao as Ks,ap as Ys,J as Js,v as Qs,b as Ie,W as ji,a2 as _i,a as Xs,s as Zs,a6 as $i,ag as to,aq as Hi,ar as Ki,as as eo,d as ke,p as ao,q as Xa,t as Za}from"./three-CU5IlPpa.js";import{b7 as io,b8 as so,b9 as He,ba as oo,W as ft,bb as Yi,_ as Pt,aJ as kt,bc as Ji,bd as ti,a2 as Qi,be as Xi,o as ei,bf as no,q as ro,aN as lo,bg as co,X as Zi,aT as uo,aO as ai,bh as ho,a1 as Ce,aH as fo,bi as Ca,G as Oe,al as ae,bj as ts,bk as ii,a3 as po,ag as mo,bl as go,bm as yo,bn as vo,bo,bp as xo,aq as wo,E as st,a5 as So,bq as si,V as fe,m as Mo,B as Ro,at as Ee,t as we,x as Io,au as es,l as ko,br as oi,a0 as Co,aY as Po}from"./orbitalAssembly-ADWQPMhU.js";import{a7 as Qt,Y as dt,p as Ao,v as Fo,V as Pa,T as Ke,y as tt,x as Tt,m as Wt,k as as,a6 as ca,a8 as pa,S as To,O as zo,H as Lo,N as Aa,a9 as is,aa as Do,F as Oo,o as N,l as K,_ as Dt,n as Rt,ab as ni,J as pt,ac as ri,K as Fa,s as Eo,ad as Vo,R as Bo,E as Ft,i as gt,b as Z,r as Wo,C as ss,P as os,W as ma,c as Ve,A as ut,L as qo,e as Uo,ae as Go}from"./rules-BiuxD-8l.js";import{usesSystemFreight as Ye,cargoLoad as Kt,productionCostsSchema as No,equipmentPricesSchema as jo,physicalFleetScale as _o,completesOnArrival as $o,usesFreightLots as ns}from"./productionCosts-Di8d7wLv.js";const Ot=48,te=24,Et=8,ga=Ot*te,ce=256,ue=ga*Et/4,rs=2048,li=Math.ceil((ue+2*rs)/ce),Ho=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ce},i/${ce}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Ot}.,${te}.)),ivec2(0),ivec2(${Ot-1},${te-1}));
  return (cell.y*${Ot}+cell.x)*${Et/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Et};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${ue}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Ko=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Et};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${ue}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${Qt},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Yo=`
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
}`;class Jo{data=new Float32Array(ce*li*4);next=new Float32Array(this.data.length);scores=new Float32Array(ga*Et);texture=new _e(this.data,ce,li,Ui,Gi);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new re(1,1)}};a=new D;b=new D;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(t,a,i,s,n,o,r){const c=this.uniforms.uHasLocalCones.value;if(!n)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=r?3:Et;let d=o||this.lastLimit!==l;this.lastLimit=l;for(let w=0;w<i.length;w++){const S=i[w].frame.light.secondary.value;(this.stamps[w]!==S.revision||this.counts[w]!==S.count)&&(d=!0),this.stamps[w]=S.revision,this.counts[w]=S.count}if(!d)return!1;this.count=0,this.next.fill(0,0,ga*Et),this.scores.fill(0);const u=t.projectionMatrix.elements,h=t.matrixWorldInverse,m=.5*u[5]*a,f=.5*Ot*u[0],p=.5*te*u[5],y=.5*Ot*(1-u[8]),g=.5*te*(1-u[9]);for(let w=0;w<i.length;w++){if(s[w*4+3]<=0)continue;const{frame:S,position:M}=i[w],I=S.light.secondary.value,R=I.sunRadius,P=s[w*4+1];for(let z=0;z<I.count&&this.count<rs;z++){const A=I.bodies[z],L=Math.sqrt(A.range2);this.a.set(A.x+M.x,A.y+M.y,A.z+M.z).applyMatrix4(h);const T=m*A.r/Math.max(t.near,this.a.length()-A.r),F=$.smoothstep(T,r?.65:.33,r?1.6:1.15);if(!F)continue;const W=Math.min(L+P,A.r*L/Math.max(.001,.28*R-A.r)),V=(R+A.r)/L,U=(A.r+V*W)/Math.sqrt(Math.max(.002,1-V*V)),k=1+W/L;this.b.set(M.x+A.x*k,M.y+A.y*k,M.z+A.z*k).applyMatrix4(h);const q=-this.a.z,E=-this.b.z;if(Math.max(q+A.r,E+U)<t.near)continue;const _=this.a.x/Math.max(t.near,q),H=this.a.y/Math.max(t.near,q),ot=this.b.x/Math.max(t.near,E),et=this.b.y/Math.max(t.near,E),Q=A.r/Math.max(.001,q-A.r),rt=U/Math.max(.001,E-U),vt=y+_*f,lt=g+H*p,ct=y+ot*f,qt=g+et*p,ia=f*Q*(1+Math.abs(_)),sa=p*Q*(1+Math.abs(H)),oa=f*rt*(1+Math.abs(ot)),na=p*rt*(1+Math.abs(et)),Wa=Math.max(0,Math.floor(Math.min(vt-ia,ct-oa)-.15)),qa=Math.min(Ot-1,Math.floor(Math.max(vt+ia,ct+oa)+.15)),Ua=Math.max(0,Math.floor(Math.min(lt-sa,qt-na)-.15)),Ga=Math.min(te-1,Math.floor(Math.max(lt+sa,qt+na)+.15));if(Wa>qa||Ua>Ga)continue;const Na=this.count+1,me=ct-vt,ge=qt-lt,js=Math.max(.001,me*me+ge*ge),ja=Math.max(ia,sa),_s=Math.max(oa,na)-ja,$s=F*Math.min(64,T);let ra=!1;for(let ye=Ua;ye<=Ga;ye++)for(let ve=Wa;ve<=qa;ve++){const _a=ve+.5-vt,$a=ye+.5-lt,be=$.clamp((_a*me+$a*ge)/js,0,1),Ha=_a-be*me,Ka=$a-be*ge,Ya=Ha*Ha+Ka*Ka,Ja=ja+be*_s+.95;if(Ya>Ja*Ja)continue;const xe=$s/(1+2*be+Math.max(0,Math.sqrt(Ya)-.7)),ne=(ye*Ot+ve)*Et,Qa=ne+l-1;if(!this.next[ne]){this.scores[ne]=xe,this.next[ne]=Na,ra=!0;continue}if(xe<=this.scores[Qa])continue;let St=Qa;for(;St>ne&&xe>this.scores[St-1];)this.scores[St]=this.scores[St-1],this.next[St]=this.next[St-1],St--;this.scores[St]=xe,this.next[St]=Na,ra=!0}if(!ra)continue;const Ut=4*(ue+2*this.count++);this.next[Ut]=A.x,this.next[Ut+1]=A.y,this.next[Ut+2]=A.z,this.next[Ut+3]=A.r,this.next[Ut+4]=w,this.next[Ut+5]=F,this.next[Ut+6]=W}}const v=this.count>0;if(this.uniforms.uHasLocalCones.value=v,!v)return c;const x=4*(ue+2*this.count);let b=x!==this.used||!c;for(let w=0;!b&&w<x;w++)b=this.next[w]!==this.data[w];return b&&(this.data.set(this.next.subarray(0,x)),this.texture.needsUpdate=!0,this.used=x),b}dispose(){this.texture.dispose()}}const Be=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,ls=`
precision highp sampler3D;
${io}
#ifdef FILTER_ORBITAL_SHADOWS
${Ho}
#endif
${so}
#ifdef FILTER_ORBITAL_SHADOWS
${Ko}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${dt}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${dt}]; // RGB scattered light and a system-stable density seed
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

uniform vec4 uOrbitLayer[${dt}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${dt}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${Yo}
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
    for(int p=0;p<${Qt};p++) {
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
  for (int i=0; i<${dt}; i++) {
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
}`,pe=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class Kr{group=new le;dust;material;haze={value:!0};nearPan=new yt;farPan=new yt;orbitalTransmission=new re(1,1);constructor(){const t=J(619),a=[],i=[],s=[],n=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:t},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:J(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:J(3109)}],o=new yt().setFromAxisAngle(new D(0,0,1),.42),r=new D,c=new at;for(const{count:f,isotropic:p,radius:y,depth:g,sample:v}of n)for(let x=0;x<f;x++){const b=v()*Math.PI*2,w=x<p?v()*2-1:(v()+v()+v()-1.5)*.33,S=Math.sqrt(1-w*w);r.set(Math.cos(b)*S,w,Math.sin(b)*S).multiplyScalar(y+v()*g).applyQuaternion(o),a.push(r.x,r.y,r.z);const M=v();c.setHSL(M<.12?.055+M*.35:.55+M*.15,.09+v()*.23,.62+v()*.3),i.push(c.r,c.g,c.b),s.push(1+v()**3*2.4)}const l=new Ht;l.setAttribute("position",new bt(a,3)),l.setAttribute("color",new bt(i,3)),l.setAttribute("aSize",new bt(s,1)),this.material=new nt({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Be}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const d=new la(l,this.material);d.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(d);const u=[],h=[];for(let f=0;f<5600;f++){const p=t()*Math.PI*2,y=300+Math.pow(t(),.65)*10800,g=(t()+t()+t()-1.5)*3300;u.push(y*Math.cos(p),g+y*.19*Math.sin(p*2),y*Math.sin(p)),h.push(.45+t()**4*3.8)}const m=new Ht;m.setAttribute("position",new bt(u,3)),m.setAttribute("aSize",new bt(h,1)),this.dust=new la(m,new nt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Be}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(t,a){const i=t.getWorldDirection(new D).cross(a),s=i.length();if(s<1e-10)return;i.divideScalar(s);const n=new yt;this.nearPan.premultiply(n.setFromAxisAngle(i,s*.06)).normalize(),this.farPan.premultiply(n.setFromAxisAngle(i,s*.022)).normalize()}update(t,a,i,s,n){const o=4800*Math.tanh(Math.log(Math.max(1,a)/500)/4);this.group.position.setFromMatrixColumn(t.matrixWorld,2).multiplyScalar(-o).add(t.position),this.haze.value=n,this.material.uniforms.uDensity.value=.72+Math.min(1,a/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=s*i}dispose(){this.group.traverse(t=>{t instanceof la&&t.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Qo=`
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
}`,cs=`
${ls}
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
}`,ya=`${cs}
void main(){projectBody(position);}`,Ta=`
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
}`,us=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,ds=`
#define HEIGHT_PASS
${cs}
${Ta}
${us}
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
}`,Xo=`${ds}
void main() { projectBody(reliefVertex(1.)); }`,ci=`${ds}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,hs=`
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
}`,Zo=`
${pe}
#define RECEIVER_CULLING
${He}
${hs}
${Ta}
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
}`,ui=`
precision highp sampler3D;
${pe}
#define RECEIVER_CULLING
${He}
${hs}
${Ta}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${oo}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${us}
${Qo}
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
    light+=air*uStarlight*horizon*(.22+.24*twilight)*smoothstep(-.16,.39,solar)*lit;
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
}`,tn=`
#define RECEIVER_CULLING
${He}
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
  float density=column*strata*(.55+.62*forward)*(day+.23*twilight)*uOpacity;
  gl_FragColor=vec4(spectrum*vGasPath.a,density*sunlight(vWorld,uStar));
  #include <colorspace_fragment>
}`,en=`
${pe}
#define RECEIVER_CULLING
${He}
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
}`,an=`
${pe}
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
}`,sn=`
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
}`,on=`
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
}`;function nn(e){const t=J(e),a=[],i=[],s=[],n=[];for(let r=0;r<15;r++){const c=t()*2*Math.PI,l=t()*2-1,d=Math.sqrt(1-l*l),u=new D(d*Math.cos(c),l,d*Math.sin(c)),h=new D().crossVectors(u,Math.abs(l)>.9?new D(1,0,0):new D(0,1,0)).normalize();h.applyAxisAngle(u,t()*2*Math.PI);const m=new D().crossVectors(u,h),f=.045+.24*t()**2,p=.075+.18*t(),y=t()*6.28;for(let g=0;g<3;g++){const v=a.length/3,x=(g-1)*.012,b=w=>{const S=Math.sin(Math.PI*w);return u.clone().addScaledVector(h,(2*w-1)*p).addScaledVector(m,x+S*(.11*Math.sin(y+3.7*w)+.024*Math.sin(y*2+8*w)+x)).normalize().multiplyScalar(.981+(f+x)*S*(.83+.23*Math.sin(y+3.2*w)))};for(let w=0;w<=18;w++){const S=w/18,M=b(S),I=b(S+.001).sub(b(S-.001)).normalize();for(const R of[-1,1])a.push(M.x,M.y,M.z),i.push(I.x,I.y,I.z),s.push(R,S,y+g*.42,g===1?.029:.013);if(w<18){const R=v+2*w;n.push(R,R+1,R+2,R+2,R+1,R+3)}}}}const o=new Ht;return o.setAttribute("position",new bt(a,3)),o.setAttribute("aTangent",new bt(i,3)),o.setAttribute("aRibbon",new bt(s,4)),o.setIndex(n),o}const rn=`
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
}`,ln=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Yr{group=new le;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(t,a,i,s,n,o,r={value:0},c={value:0}){this.color=n,this.luminosity=t.radiusSolar**2*(t.temperatureK/5772)**4,this.uniforms={uNoise:{value:s},...o,uColor:{value:this.color},uCool:{value:Yi(t.temperatureK*.7)},uHalo:{value:new at(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new at(16539961).lerp(new at(8433640),ft(5400,9e3,t.temperatureK))},uTime:c,uSeed:{value:it(t.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:r,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new ht(a,new nt({...l,vertexShader:ya,fragmentShader:an,transparent:!0})),this.arcs=new ht(nn(it(t.id)),new nt({...l,vertexShader:rn,fragmentShader:ln,transparent:!0,side:$e,depthWrite:!1,blending:Bt,forceSinglePass:!0})),this.halo=new ht(i,new nt({...l,vertexShader:sn,fragmentShader:on,transparent:!0,depthWrite:!1,blending:Bt})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(t,a,i,s=+(t.mode==="model"),n=2*t.radius/Math.max(t.pixels,1e-6),o=+(t.mode==="model")){if(this.uniforms.uWeight.value=s,this.group.visible=s>0,!this.group.visible)return;const r=t.naturalPixels??t.pixels,c=o*ft(9,26,r),l=Math.min(t.pixels/2,1.04+.53*this.uniforms.uFlux.value)*n;this.opticalRadius=$.lerp(l,t.radius,c),this.group.scale.setScalar(this.opticalRadius);const d=s*o*ft(10,23,r);this.uniforms.uSurfaceWeight.value=d,this.surface.material.depthWrite=d>.99,this.surface.visible=d>.001,this.surface.rotation.y=a%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&r>25;const u=this.uniforms;u.uPoint.value=1-c,u.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,u.uPlasma.value=Number(i.plasma),u.uBloom.value=Number(i.bloom),u.uStrength.value=s*o*ft(25,65,r)}photograph(t,a){this.group.scale.setScalar(t),this.opticalRadius=t,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=a}get weight(){return this.uniforms.uWeight.value}transmission(t,a,i){const s=this.uniforms;s.uBlurVariance.value=i*i,s.uExtent.value=Math.max(s.uExtent.value,3*i),s.uFocusWeight.value=a,this.surface.material.depthWrite=s.uSurfaceWeight.value*a>.99,s.uVisible.value=t}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const Vt=2*Math.PI,va=5.25;function cn(e,t,a){const i=J(it(`open-cloud:1:${e}`)),s=[...a],n=i()*Vt,o=Math.cos(n),r=Math.sin(n),c=.48+i()*.5;for(;s.length<t;)for(let l=0;;l++){let d,u;if(l<32){const h=i()<.7,m=h?s[Math.floor(i()*s.length)]:[0,0,0],f=i()*Vt,p=h?5.5+7*i():(10+t)*Math.sqrt(i()),y=Math.cos(f)*p,g=Math.sin(f)*p*c;d=m[0]+y*o-g*r,u=m[2]+y*r+g*o}else if(t>12){const h=(l-32)%25;d=11*(h%5-2),u=11*(Math.floor(h/5)-2)}else{const h=n+(l-32)*Vt/t;d=26*Math.cos(h),u=26*Math.sin(h)}if(!(Math.hypot(d,u)>28&&(t<=12||l<32)||s.some(([h,,m])=>Math.hypot(d-h,u-m)<va))){s.push([d,.14*(d*o+u*r)+(i()-.5)*4,u]);break}}return s}function un(e,t){if(t>12)return dn(e,t);const a=J(it(`constellation:1:${e}`)),i=6.5+3*a(),s=Vt*a(),n=(a()<.5?-1:1)*(.19+.12*a()),o=[Vt*a(),Vt*a()],r=.8+2.8*a(),c=[[-i,0,0],[i,0,0]],l=t%2?[0,3*(a()-.5),(a()<.5?-1:1)*(3+9*a())]:void 0,d=l?[...c,l]:[...c];function u(y,g,v){for(let x=0;x<9;x++){const b=v?(x/8-.5)*Math.PI:a()<.65?o[y<0?0:1]+(a()-.5)*r:a()*Vt,w=v?0:g*(a()-.5)*.28,S=Math.sqrt(g*g-w*w),M=y*(i+S*Math.cos(b)),I=S*Math.sin(b);if(!(y*M<va/2)&&d.every(([R,,P])=>Math.hypot(M-R,I-P)>=va))return[M,w,I]}}for(;c.length+(l?1:0)<t;)for(let y=0;y<=24;y++){const g=y===24,v=g?18:c.length===2?5.8+a()*3.8:6+a()*(7+t*.48),x=u(-1,v,g),b=u(1,v,g);if(x&&b){c.push(x,b),d.push(x,b);break}if(g)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const h=Math.cos(n),m=Math.sin(n),f=Math.cos(s),p=Math.sin(s);return c.map(([y,g,v])=>{const x=y*h-g*m;return[x*f-v*p,y*m+g*h,x*p+v*f]})}function dn(e,t){const a=J(it(`duel-outer-reach:${e}`)),i=a()*Vt,s=6.5+3*a(),n=[[s,0,0],[s+6+2*a(),2*a()-1,2*a()-1]],o=[];for(const u of[7,14,21])for(const h of[-18,-9,9,18])o.push([u+a()-.5,6*a()-3,h+a()-.5]);for(;n.length<Math.floor(t/2);)n.push(o.splice(Math.floor(a()*o.length),1)[0]);const r=[],c=Math.cos(i),l=Math.sin(i),d=(u,h,m)=>[u*c-m*l,h,u*l+m*c];for(const[u,h,m]of n)r.push(d(-u,h,m),d(u,h,m));return t%2&&r.push(d(0,4*a()-2,10*a()-5)),r}const hn="1.4.0",fn={systemCount:8,planetsMin:5,planetsMax:8},Jr="PERSEUS-01",Gt=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Se=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],di=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],hi=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],pn={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},mn={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},gn=(e,t)=>t===0?pn[e]:mn[e][t-1],fi=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function Qr(e,t=fn,a="open",i,s){if(!e.trim()||e.length>100)throw new Error("The seed must contain 1 to 100 characters.");const n=Ao.parse(t),o=it(`1.0.0:${e}`),r=J(o),c=[],l=Math.floor(r()*Gt.length),d=r()*Math.PI*2,u=["desert","ocean","gas","ice","volcanic","rocky"],h=Array.from({length:n.systemCount},(f,p)=>{const y=`s-${o.toString(36)}-${p}`,g=J(it(`${y}:world`)),v=p<Gt.length?Gt[(l+p)%Gt.length]:p<Gt.length+Se.length?Se[(l+p-Gt.length)%Se.length]:di[(l+p-Gt.length-Se.length)%di.length],x=5.4+g()*2.2,b=s?.[p]??n.planetsMin+Math.floor(g()*(n.planetsMax-n.planetsMin+1)),w={...fi[(p+Math.floor(o%3))%fi.length],id:`${y}-star`,name:v},S=J(it(`${y}:architecture`)),M=Math.floor(S()*3),I=[.24,.63,.37][M]*(1+.57*S()),R=1+Math.floor(S()*(b-1)),P=S();let z=.34+g()*.12;a!=="classic"&&(z=I);const A=Array.from({length:b},(T,F)=>{const W=u[(F+p*2)%u.length],V=J(it(`${y}:composition:${F}`)),U=V();let k=W;a!=="classic"&&((k==="rocky"||k==="desert")&&U<.42?k="metallic":(k==="ice"||k==="ocean")&&U<.39&&(k="crystalline"));const q=it(`${y}:surface:${F}`),E=J(q),_=Math.floor(E()*3),[H,ot,et]=gn(k,_);if(F>0){const ct=g(),qt=M===0?1.34+ct*.25:M===1?1.63+ct*.24:F===R?2.35:1.43+ct*.27;z*=a==="classic"?1.85+ct*.25:qt}const Q=k==="gas"?5+g()*4:k==="rocky"?.45+g()*.45:.8+g()*1.2,rt=k==="gas"&&(p%2===0||g()>.3)||k==="ice"&&g()>.8,vt=!rt&&(k==="rocky"&&E()<.31||k==="volcanic"&&E()<.19||k==="desert"&&F>0&&E()<.14),lt=V()*.75+P*.25;return{id:`${y}-p${F}`,name:hi[(p*5+F+o%5)%hi.length],kind:k,...a==="classic"?{}:{moonCount:k==="gas"?Math.min(4,Math.floor(lt*5.2)):lt<.5?0:lt<.81?1:2},radiusEarth:Q,orbit:{radiusAU:z,periodDays:365.25*Math.sqrt(z**3/w.massSolar),phase:(F*2.39996+g()*.6+d)%(Math.PI*2)},rotationHours:120+g()*500,axialTilt:(g()-.5)*1.2,appearance:{seed:q,color:H,accent:ot,atmosphereColor:et,atmosphere:k==="ocean"?.7:k==="gas"?.45:k==="desert"?.22:k==="ice"?.16:0,rings:rt?{innerRadius:1.4,outerRadius:2.3+g()*.5,color:p%2?"#91b5c5":"#d8c5a1",opacity:.7+g()*.2}:vt?{innerRadius:1.34+E()*.32,outerRadius:2.06+E()*.34,color:k==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+E()*.21}:null},resources:{Metals:k==="metallic"?77+Math.round(g()*22):k==="crystalline"?40+Math.round(g()*32):k==="gas"?0:Math.round((k==="ice"||k==="ocean"?18:55)+g()*30),Volatiles:k==="metallic"?0:k==="crystalline"?38+Math.round(g()*37):k==="volcanic"||k==="rocky"?g()>.6?12:0:Math.round((k==="desert"?8:62)+g()*28)}}}),L=(p%2?1:-1)*(1.2+g()*2.5);if(p<2){const T=d+p*Math.PI/2;c.push([Math.cos(T)*x,L,Math.sin(T)*x])}return{id:y,name:v,plane:{tilt:(g()-.5)*.55,node:g()*Math.PI*2},star:w,planets:A}}),m=i??(a==="balanced"?un(e,n.systemCount):cn(e,n.systemCount,c));return Fo({schemaVersion:1,generator:{name:"hostile-universe",version:n.systemCount>12?hn:a==="classic"?"1.2.0":"1.3.0",...n.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:e,name:"Perseus Reach",config:n,systems:h.map((f,p)=>({...f,position:m[p]}))})}const pi={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},mi={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},gi={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},yi={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function yn(e){const t=e.appearance.seed,a=t%7,i=e.kind==="gas"?a===3?gi:a===2?yi:a===4?mi:pi:e.kind==="ice"?a%3===0?pi:mi:e.kind==="rocky"||a%2===0?yi:gi,s=1024,n=new Uint8Array(s*4),o=t%997/997*Math.PI*2,r=J(t),c=Array.from({length:17},()=>({center:r(),width:.0014+.007*r(),depth:.29+.57*r()})),l=Array.from({length:5},()=>({center:r(),frequency:600+800*r(),strength:.12+.13*r()}));for(let u=0;u<s;u++){const h=(u+.5)/s,m=h+.012*Math.sin(o+h*12)*Math.sin(Math.PI*h);let f=.8+.13*Math.sin(m*97+o+1.5*Math.sin(m*28))+.07*Math.sin(m*411+2.7*Math.sin(m*59+o));for(const{center:w,frequency:S,strength:M}of l){const I=w-m;I>0&&I<.16&&(f+=M*Math.exp(-22*I)*Math.sin(S*I*(1+4*I)))}let p=1;for(const{center:w,width:S,depth:M}of c)p*=1-M*(1-$.smoothstep(Math.abs(m-w),0,S));let y=0,g=0,v=0,x=0;for(const[w,S,M,I]of i.bands){const R=Math.min(.013,(S-w)*.27),P=M*$.smoothstep(m,w,w+R)*(1-$.smoothstep(m,S-R,S));y+=P,g+=P*(I>>16),v+=P*(I>>8&255),x+=P*(I&255)}const b=u*4;if(y>0){const w=.65+.36*f+.08*Math.sin(o+m*39);n[b]=Math.min(255,g/y*w),n[b+1]=Math.min(255,v/y*w),n[b+2]=Math.min(255,x/y*(w+.038*Math.sin(m*49+o))),n[b+3]=Math.round(255*Math.min(1,y*f*p))}}const d=new _e(n,s,1);return d.colorSpace=Ni,d.generateMipmaps=!0,d.minFilter=ka,d.magFilter=ee,d.needsUpdate=!0,{texture:d,optics:new re(i.ice,i.dust)}}const Pe=Math.PI*2,fs=new D(0,1,0);function vn(e,t){const a=e.appearance.seed,i=Pt(e),s=Pa(e,t),n=J(a),o=[];let r=Math.max(1,e.appearance.rings?.outerRadius??0);for(let c=0;c<s;c++){const l=Ji(a,c),d=1.65+n()*.8,u=.008+.032*n(),h=(r+l+d)/(1-u),m=new yt().setFromEuler(new Hs((n()-.5)*.12,n()*Pe,e.axialTilt,"ZYX")).multiply(new yt().setFromAxisAngle(fs,n()*Pe));o.push({id:e.id+".moon."+(c+1),name:e.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:h,gap:d,inner:o[c-1],plane:m,eccentricity:u,phase:n()*Pe,period:(e.kind==="gas"?.095:.065)*h**1.5}),r=h*(1+u)+l}return o}function ps(e,t){return e.phase+Pe*(t%e.period/e.period)}function ms(e,t,a,i){const s=e.settings,n=s.zoom,o=d=>d.radius*kt(s.object("Moon",d.id),n),r=a.inner,c=r?ms(e,t,r,i)*(1+r.eccentricity)+o(r):i*Math.max(1,(t.appearance.rings?.outerRadius??0)*s.factor("naturalRings",e.mix,t.id)),l=i*a.gap*s.factor("moonOrbits",n,a.id);return(c+o(a)+l)/(1-a.eccentricity)}function Xr(e,t,a,i){const s=e.settings,n=Pt(t)*kt(s.object("Planet",t.id),s.zoom),o=ms(e,t,a,n),r=ps(a,s.days("moonOrbit",i,a.id)),c=a.eccentricity;let l=r;for(let d=0;d<2;d++)l-=(l-c*Math.sin(l)-r)/(1-c*Math.cos(l));return new D(o*(Math.cos(l)-c),0,-o*Math.sqrt(1-c*c)*Math.sin(l)).applyQuaternion(a.plane)}function Zr(e,t,a){return e.setFromAxisAngle(fs,ps(t,a)+Math.PI).premultiply(t.plane)}function tl(e,t,a,i,s){const n=t.light,o=t.orbitRadius(e.id),r=new le,c=new le;r.add(c),a.add(r),c.rotation.z=e.axialTilt;const l=e.appearance.rings,d=l?yn(e):null,u=new re(l?.innerRadius??0,l?.outerRadius??0),h=1+e.appearance.atmosphere*(e.kind==="desert"?.105:.071),m=new ht(s.sphere,new nt({vertexShader:ci,fragmentShader:ui,transparent:!0,uniforms:{...s.medium,uBase:{value:new at(e.appearance.color)},uAccent:{value:new at(e.appearance.accent)},...n,uReceiver:{value:i},...ti(),...s.surfaces.uniforms(e.kind,e.appearance.seed),uGrain:{value:s.noise},uFineSurfaceLight:s.fineSurfaceLight,uCloudPhase:s.clouds,uWeatherTime:s.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:s.sphere.parameters.widthSegments},uDetailSwitches:s.detailSwitches,uSettled:{value:0},uRingMap:{value:d?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new D(-Math.sin(e.axialTilt),Math.cos(e.axialTilt),0)},uRingBounds:{value:u},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:e.appearance.atmosphere},uAtmosphereColor:{value:new at(e.appearance.atmosphereColor)}}}));c.add(m);let f=null;e.kind==="gas"&&(f=new ht(s.sphere,new nt({vertexShader:Xo,fragmentShader:Zo,transparent:!0,depthWrite:!1,uniforms:{...m.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),f.scale.setScalar(1.017),f.visible=!1,c.add(f));let p=null;e.appearance.atmosphere>0&&(p=new ht(s.sphere,new nt({vertexShader:ya,fragmentShader:tn,transparent:!0,depthWrite:!1,side:Ks,blending:Bt,uniforms:{...s.medium,uColor:{value:new at(e.appearance.atmosphereColor)},uShell:{value:h},uCasterMask:m.material.uniforms.uCasterMask,uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,...n,uReceiver:{value:i},uOpacity:{value:e.appearance.atmosphere}}})),p.scale.setScalar(h),e.kind==="gas"&&(p.scale.y*=.955),p.renderOrder=1,c.add(p));let y=null;d&&l&&(y=new ht(new Ys(l.innerRadius,l.outerRadius,192),new nt({vertexShader:ya,fragmentShader:en,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:$e,uniforms:{...s.medium,uColor:{value:new at(l.color)},...n,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:d.texture},uCasterMask:{value:0},uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,uOptics:{value:d.optics},uOpacity:{value:l.opacity}}})),y.rotation.x=Math.PI/2,y.renderOrder=2,c.add(y));const g=Array.from({length:192},(b,w)=>{const S=w/192*Math.PI*2,M=o;return t.orbitalOffset(Math.cos(S)*M,Math.sin(S)*M)}),v=new Js(new Ht().setFromPoints(g),new Qs({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));a.add(v);const x=vn(e,i).map(b=>{const w=(e.appearance.seed^Math.imul(1+Math.floor(b.phase*937),2654435761))>>>0,S=new nt({vertexShader:ci,fragmentShader:ui,transparent:!0,uniforms:{...m.material.uniforms,...s.surfaces.uniforms("rocky",w,!0),uMeshSegments:{value:s.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new at("#778492")},uAccent:{value:new at("#c4c6bd")},...ti(),uRingBounds:{value:new re},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),M=new ht(s.moonSphere,S);return a.add(M),{data:b,mesh:M}});return{data:e,index:i,moons:x,orbitRadius:o,root:r,tilt:c,surface:m,clouds:f,atmosphere:p,rings:y,orbit:v}}function bn(e,t,a,i){const s=t/Math.max(1,a);e.uReliefScale.value=.78+.1*$.smoothstep(s,.35,1.65),e.uMeshSegments.value=$.clamp(t*.32,12,i)}function el(e,t,a,i){e.surface.geometry=t,bn(e.surface.material.uniforms,a,i,t.parameters.widthSegments),e.clouds&&(e.clouds.geometry=t)}function al(e,t,a,i,s,n){e.root.position.copy(a),e.root.scale.setScalar(i),e.surface.rotation.y=Qi(e.data,t.spinDays(e.data,s)),e.surface.material.uniforms.uSurfaceDetail.value=1,e.surface.material.uniforms.uOpacity.value=1,e.surface.material.uniforms.uAtmosphere.value=n.atmosphere?e.data.appearance.atmosphere:0,e.atmosphere&&(e.atmosphere.visible=n.atmosphere,e.atmosphere.material.uniforms.uOpacity.value=e.data.appearance.atmosphere),e.clouds&&(e.clouds.visible=n.weather,e.clouds.rotation.y=e.surface.rotation.y,e.clouds.material.uniforms.uOpacity.value=1);const o=e.data.appearance.rings;if(e.rings&&o){const r=t.settings.factor("naturalRings",t.mix,e.data.id);e.rings.visible=n.rings,e.rings.scale.setScalar(r),e.surface.material.uniforms.uRingBounds.value.set(o.innerRadius*r,o.outerRadius*r),e.surface.material.uniforms.uRingOpacity.value=n.rings?o.opacity:0}}function il(e){e.surface.material.dispose(),e.clouds?.material.dispose();for(const t of e.moons)t.mesh.material.dispose();e.atmosphere?.material.dispose(),e.orbit.geometry.dispose(),e.orbit.material.dispose(),e.rings?.geometry.dispose(),e.rings?.material.uniforms.uRingMap.value.dispose(),e.rings?.material.dispose()}const xn=60;function wn(e,t,a){const i=(e.freightDuty??={})[t]??=[],s=i.at(-1);if(s&&s.lane?.from===a?.from&&s.lane?.to===a?.to)return;s?.since===e.time&&i.pop(),i.push({since:e.time,...a&&{lane:a}});const n=e.time-2*xn;for(;i.length>1&&i[1].since<=n;)i.shift()}const vi={Armory:["WeaponsSystems"],Foundry:["Deflectors"],Assembler:["PlasmaModules","EnergyFieldModules","GateScramblers"]},gs=["EnergyShields","PlasmaModules"],ys=[...gs,"EnergyFieldModules"],Sn=[...ys,"GateScramblers"],vs=["PlasmaModules"],Mn=[...vs,"EnergyFieldModules"];function oe(e,t){return e!=="Assembler"?vi[e]:t?.foundryKineticShields?t.gateScramblers?vi.Assembler:t.energyBeamAbsorption?Mn:vs:t?.gateScramblers?Sn:t?.energyBeamAbsorption?ys:gs}const za={GateScramblers:["Deflectors","WeaponsSystems","Fissiles"],WeaponsSystems:["Fissiles","Volatiles"],Deflectors:["Metals","Crystals"],EnergyShields:["Deflectors","Fissiles"],EnergyFieldModules:["Deflectors","Crystals"],PlasmaModules:["WeaponsSystems","Crystals"]};function La(e,t,a){return e?.equipment?.[t]?.[a]??1}const Rn=e=>e==="energy"?"EnergyFieldModules":"EnergyShields";function bs(e,t){if(t.foundryKineticShields&&e!=="energy")return[["Deflectors",1]];const a=Rn(e);return za[a].map(i=>[i,La(t,a,i)])}const Yt=e=>Math.min(1,Math.max(0,e)),xt=e=>{const t=Yt(e);return t*t*(3-2*t)},In=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],ua=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function ba(e,t,a,i,s){const n=Math.min(1.5,i*.15);if(!t||a<=0||a>=n)return;const o=s*a*(1-a/n)**3;for(let r=0;r<3;r++)e[r]+=t[r]*o}function bi(e,t,a){if(Array.isArray(t))return{center:t,radius:0,angle:0};const i=e.center(t.planetId,a),s=e.scaleAt(t.planetId);return{center:[i[0],t.height*s,i[2]],radius:t.radius*s,angle:t.angle,id:t.planetId}}function Da(e,t,a,i,s){const n=bi(e,t,i),o=bi(e,a,s),r=o.center[0]-n.center[0],c=o.center[2]-n.center[2],l=Math.hypot(r,c),d=Math.atan2(c,r),u=Math.cos(d),h=Math.sin(d),m=ua(n.angle,d),f=ua(o.angle,d+Math.PI),y=(Math.sign(-h*n.center[0]+u*n.center[2])||1)*(.15+.055*Math.sin(n.angle+.7*o.angle)),g=l-n.radius-o.radius,v=L=>Math.min(.46,Math.max(.055,2.5*L/Math.max(1,l))),x=v(n.radius),b=v(o.radius),w=n.id===o.id,S=L=>[L.center[0]+L.radius*Math.cos(L.angle),L.center[1],L.center[2]+L.radius*Math.sin(L.angle)],M=S(n),I=S(o),R=[0,0,0],P=e.bodies.map(({id:L,radius:T})=>{const F=T*e.scaleAt(L),W=L?e.center(L,i):R,V=L?e.center(L,s):R,U=(et,Q)=>Math.hypot(et[0]-Q[0],et[2]-Q[2])-F,k=Math.max(.02,Math.min(F,.9*U(M,W),.9*U(I,V))),q=F+k,E=(Math.sqrt(q*q+8*F*F)-q)/2,_=Math.sqrt(Math.max(0,F*F-E*E)),H=l?Yt(((W[0]+V[0])*.5-n.center[0])*u/l+((W[2]+V[2])*.5-n.center[2])*h/l):.5,ot=Math.sign(L===n.id?M[1]:L===o.id?I[1]:M[1]+(I[1]-M[1])*H)||1;return{id:L,r:F,edge:q,margin:k,tangent:E,height:_,sign:ot}});function z(L,T){for(const{id:F,r:W,edge:V,margin:U,tangent:k,height:q,sign:E}of P){const _=F?e.center(F,T):R,H=L[0]-_[0],ot=L[2]-_[2],et=H*H+ot*ot;if(et>=V*V)continue;const Q=Math.sqrt(et),rt=Q<=k?Math.sqrt(W*W-Q*Q):q*((V-Q)/(V-k))**2,vt=E*L[1],lt=Math.min(.18,rt*.25);if(vt>=rt+lt)continue;const ct=Math.max(0,vt),qt=ct<=rt-lt?rt-ct:(rt+lt-ct)**2/(4*lt);L[1]+=E*(qt-Math.min(0,vt)*xt((V-Q)/U))}return L}function A(L,T){const F=Yt(T);if(w){const q=e.center(n.id,L),E=n.angle+ua(o.angle,n.angle)*F,_=n.radius+(o.radius-n.radius)*F;return[q[0]+_*Math.cos(E),n.center[1]+(o.center[1]-n.center[1])*F,q[2]+_*Math.sin(E)]}const W=n.radius+g*F,V=4*y*g*F*(1-F),U=[n.center[0]+u*W-h*V,n.center[1]+(o.center[1]-n.center[1])*F,n.center[2]+h*W+u*V],k=F<x?n:F>1-b?o:void 0;if(k?.id){const q=1-xt(k===n?F/x:(1-F)/b),E=(k===n?m:f)*q,_=U[0]-k.center[0],H=U[2]-k.center[2],ot=e.center(k.id,L);U[0]=k.center[0]+_*Math.cos(E)-H*Math.sin(E)+(ot[0]-k.center[0])*q,U[2]=k.center[2]+_*Math.sin(E)+H*Math.cos(E)+(ot[2]-k.center[2])*q}return U}return{sample:A,clear:z,span:Math.hypot(r,o.center[1]-n.center[1],c)}}const kn=3;function xi(e,t,a,i){let s=t[1];for(const{planetId:n,mount:o,radius:r}of i){const c=e.center(n,a),l=e.scaleAt(n),d=(o?.radius??0)*l,u=o?.angle??0,h=c[0]+d*Math.cos(u),m=c[2]+d*Math.sin(u),f=Math.hypot(t[0]-h,t[2]-m),p=(r+kn)*l;if(f>=2*p)continue;const y=c[1]+(o?.height??0)*l,g=p*(1-(f/(2*p))**2)**2,v=Math.min(0,s-y)*xt(f/p-1);s=Math.max(s,y+g+v)}return s}function Je(e,t,a,i,s){if(!i?.length)return t;const n=xi(e,t,a,i);if(s&&a<s.start+3&&n>t[1]){const{from:o,start:r}=s,c=e.center(o.planetId,r),l=e.scaleAt(o.planetId),d=[c[0]+o.radius*l*Math.cos(o.angle),o.height*l,c[2]+o.radius*l*Math.sin(o.angle)];if(xi(e,d,r,i)>d[1]+1e-6)return t[1]+=(n-t[1])*xt((a-r)/3),t}return t[1]=n,t}const Y=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],j=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],B=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],It=e=>Math.hypot(...e),X=e=>B(e,1/(It(e)||1)),Xt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ae=(e,t)=>It(e)>t?B(X(e),t):e,da=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Me(e,t,a){const i=e.scaleAt(t.planetId);return Y(e.center(t.planetId,a),[i*t.radius*Math.cos(t.angle),i*t.height,i*t.radius*Math.sin(t.angle)])}function wi(e,t,a,i){const n=B(j(e.center(t.planetId,a+.02),e.center(t.planetId,a-.02)),25);return Y(n,B(i,e.scaleAt(t.planetId)))}function xs(e,t,a,i,s,n,o){const r=Array.isArray(t),c=r?t:Me(e,t,i),l=Me(e,a,s),d=r?n:wi(e,t,i,n),u=wi(e,a,s,o),h=s-i,m=Da(e,a,t,s,i);return f=>{if(f>s)return Me(e,a,f);if(f<i&&!r)return Me(e,t,f);const p=Yt((f-i)/h),y=xt(p),g=h*p*(1-p)**2,v=-h*p*p*(1-p),x=[0,0,0];for(let b=0;b<3;b++)x[b]=c[b]+(l[b]-c[b])*y+d[b]*g+u[b]*v;return m.clear(x,f)}}const xa=(e,t,a)=>e+(t-e)*a,ws=(e,t)=>{if(e.kind==="orbit")return{...e.berth,angle:e.berth.angle+(t-e.since)*e.rate};if(e.kind==="transfer")return e.to;const a=xt((t-e.start)/(e.end-e.start)),i=Math.atan2(Math.sin(e.to.angle-e.from.angle),Math.cos(e.to.angle-e.from.angle));return{planetId:e.to.planetId,angle:e.from.angle+i*a,radius:xa(e.from.radius,e.to.radius,a),height:xa(e.from.height,e.to.height,a)}};function Ss(e,t,a=Ke.idleRate){return{kind:"orbit",berth:{...e},since:t,rate:a}}function sl(e,t,a,i=Ke){const s=Math.abs(Math.atan2(Math.sin(t.angle-e.angle),Math.cos(t.angle-e.angle)));return{kind:"local",from:e,to:t,start:a,end:a+i.dockingSeconds+s*e.radius/(i.cruiseSpeed/2)}}function Cn(e,t){return{cruiseSpeed:e.cruiseSpeed*(t?.72:1),dockingSeconds:e.dockingSeconds*(t?.55:1)}}function We(e,t,a,i,s=Cn(e.rulebook.traffic,e.rulebook.economy.parallelFreight).cruiseSpeed,n){let o=2*e.rulebook.traffic.liftSeconds;const r=e.point(t,i);for(let c=0;c<5;c++){const l=e.point(a,i+o);o=2*e.rulebook.traffic.liftSeconds+Math.hypot(r[0]-l[0],r[1]-l[1],r[2]-l[2])/s}return{kind:"transfer",from:t,to:a,start:i,end:i+o,...n}}function Ms(e,t){const a=(n,o)=>{if(!t.avoidLasers?.length)return n;const r=n[1];if(Je(e,n,o,t.avoidLasers,t.gateAperture==="from"||t.gateAperture==="both"?void 0:t),t.gateAperture){const c=Math.min(3,(t.end-t.start)/3),l=t.gateAperture==="to"?1:xt((o-t.start)/c),d=t.gateAperture==="from"?1:xt((t.end-o)/c);n[1]=xa(r,n[1],l*d)}return n};if(t.attackVelocity){const n=xs(e,t.from,t.to,t.start,t.end,t.departureVelocity??[0,0,0],t.attackVelocity);return o=>a(n(o),o)}const i=Da(e,t.from,t.to,t.start,t.end),s=t.end-t.start;return n=>{const o=i.sample(n,xt((n-t.start)/s));return ba(o,t.departureVelocity,n-t.start,s,e.scaleAt(t.from.planetId)),ba(o,t.arrivalVelocity,t.end-n,s,-e.scaleAt(t.to.planetId)),a(i.clear(o,n),n)}}const Si=new WeakMap;function ie(e,t,a){if(t.kind!=="transfer")return Je(e,e.point(ws(t,a),a),a,t.avoidLasers);let i=Si.get(e);i||Si.set(e,i=new WeakMap);let s=i.get(t);return s||i.set(t,s=Ms(e,t)),s(a)}const Rs=(e,t,a=0,i=!1)=>({...e.berth(t,a),radius:e.ringRadius(t)*(i?Xi:1),height:.65});function Pn(e,t,a){e.installations.push(t);const i=t.kind==="Shipyard"?a.rulebook.combat.shipyard:a.rulebook.combat.producer;i&&(e.combat.emplacements[t.id]={integrity:i.integrity,nextShot:e.time})}function ol(e,t,a,i,s,n="player",o=a,r){const c={id:ei(e,"base"),systemId:s.system.id,planetId:t,kind:a,owner:n,typeId:o,...r?.outerOrbit&&{outerOrbit:!0}};Pn(e,c,s),r&&(e.independentProducerId=c.id),tt(a)&&(c.factory={readyAt:e.time},e.yardBatches[c.id]=[]),a==="Shipyard"||a==="ShieldGenerator"?(a==="ShieldGenerator"&&(c.shield={powered:!1}),e.yardBatches[c.id]=[]):a==="Artillery"?c.battery={chargeSeconds:0,utilization:0}:a==="Gate"&&no(e,c,s);const l=!r&&Ye(i)&&e.industrialFactions.includes(n);if(l||Tt(a)||tt(a)){const d=tt(a)?oe(a,i.industry)[0]:Tt(a)?Wt(a):"Metals";if(i.flow&&(c.ftlCargoIds=[]),e.returned[c.id]=0,l){const h=e.ships.find(m=>m.kind==="Cargo"&&m.owner===n&&m.systemFreight?.systemId===s.system.id);if(h)return c.ftlCargoId=h.id,c.ftlCargoIds=[h.id],c}const u=l||r?1:i.flow?.freightersPerProducer??1;for(let h=0;h<u;h++){const m=ei(e,"freighter"),f=Rs(s,t,2+h,c.outerOrbit);l&&wn(e,m),c.ftlCargoId??=m,c.ftlCargoIds?.push(m);const p=l?e.installations.filter(y=>y.owner===n&&y.systemId===s.system.id&&y.id!==e.independentProducerId):[];for(const y of p)y.ftlCargoId=m,y.ftlCargoIds=[m];ro(e,{id:m,systemId:s.system.id,kind:"Cargo",owner:c.owner,integrity:s.rulebook.civilianIntegrity.Cargo,mode:"ftl",...l&&{systemFreight:{systemId:s.system.id,portId:p[0].id}},originId:c.id,home:{systemId:s.system.id,berth:f},resource:d,capacity:l?i.ftlCargoCapacity:Kt(i,d,"ftl"),payload:0,stage:"docked",motion:Ss(f,e.time,0)})}}return c}function Fe(e,t,a,i,s=!1,n=-1/0){const o=t/(2*i),r=a/(2*i);let c=1/0,l=-1/0,d=1/0,u=-1/0,h=-1/0,m=1/0;for(const[b,w,S]of e)c=Math.min(c,b-o*w),l=Math.max(l,b+o*w),d=Math.min(d,S-r*w),u=Math.max(u,S+r*w),h=Math.max(h,w),m=Math.min(m,w);const f=(c+l)/2,p=(d+u)/2,y=(h+m)/2,g=Math.max(n,(l-c)/(2*o),(u-d)/(2*r),h+(h-m)*.08+1e-5),v=(b,w)=>{const S=e.map(([I,R,P])=>[(I-b)*i/(g-R),(P-w)*i/(g-R)]);let M=1/0;for(let I=1;I<S.length;I++)for(let R=0;R<I;R++){const P=S[I][0]-S[R][0],z=S[I][1]-S[R][1];M=Math.min(M,P*P+z*z)}return Math.sqrt(M)},x={center:[f,y,p],distance:g-y,gap:v(f,p)};if(s){const b=Math.max(0,o*g-(l-c)/2),w=Math.max(0,r*g-(u-d)/2);for(const S of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const M=f+S*b,I=p+S*w,R=v(M,I);R>x.gap+1&&(x.center=[M,y,I],x.gap=R)}}return x}const Mi=2*Math.PI,An=3,Fn=2;function Tn(e){const t=Mi*e(),a=Mi*e(),i=2*e()-1,s=Math.sqrt(1-i*i),n=Math.sin(t),o=Math.cos(t),r=Math.sin(a),c=Math.cos(a);return[[o*c-i*n*r,s*r,-n*c-i*o*r],[s*n,i,s*o],[o*r+i*n*c,-s*c,-n*r+i*o*c]]}function mt(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}const wa=[[1,0,0],[0,1,0],[0,0,1]];function zn(e){return Math.min(Fe(e,760,570,1e3).gap,Fe(e,750,505,1120).gap,Fe(e,670,560,840).gap)}function Sa(e,t,a=!0){const i=J(it("chart-planes/"+t)),s=[];for(let l=1;l<e.length;l++){const d=e[l];for(let u=0;u<l;u++){const h=e[u];s.push([d[0]-h[0],d[1]-h[1],d[2]-h[2]])}}s.sort((l,d)=>mt(l,l)-mt(d,d));let n=-1,o;const r=l=>{if(a&&!s.every(h=>{const m=mt(h,l[0]),f=mt(h,l[1]),p=mt(h,l[2]);return m*m+p*p>=An**2&&f*f+Math.min(m*m,p*p)>=Fn**2}))return;const d=e.map(h=>[mt(h,l[0]),mt(h,l[1]),mt(h,l[2])]),u=zn(d);u>n&&(n=u,o=l)};r(wa);const c=e.length<=12?512:4096;for(let l=0;l<8192&&(l<c||!o);l++)r(Tn(i));for(const l of[.16,.08,.04,.02,.01])for(let d=0;o&&d<8;d++){const u=n;for(let h=0;h<3;h++)for(const m of[-1,1]){const f=(h+1)%3,p=(h+2)%3,y=o[f],g=o[p],v=Math.cos(l),x=m*Math.sin(l),b=[...o];b[f]=y.map((w,S)=>w*v+g[S]*x),b[p]=g.map((w,S)=>w*v-y[S]*x),r(b)}if(n===u)break}return o}function nl(e,t){const a=Sa(e,t);return a&&e.map(i=>[mt(i,a[0]),mt(i,a[1]),mt(i,a[2])])}function rl(e){return ft(22,110,e)}function ll(e){return 30*(e/.1)**.75}const cl=e=>1-.64*e;function Ln(e,t){return{visibility:ft(Math.max(30,.045*t),Math.max(90,.12*t),e),detail:ft(.5,1.1,e/t)}}const Dn=new D(0,1,0);class Oa{profile=lo();time=new co;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(t){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const a=(i,s,n)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],n),this.bodyReferences.set(this.subject(i,s),{family:i,radius:n})};for(const i of t)i.planets.forEach((s,n)=>{const o=Pt(s);a("Planet",s.id,o);for(let r=0;r<Pa(s,n);r++)a("Moon",s.id+".moon."+(r+1),o*Ji(s.appearance.seed,r))});this.updateShipScale()}updateShipScale(){const{Moon:t,Planet:a}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(t.near,t.far),this.smallestRadius.Planet*Math.min(a.near,a.far));for(const s in this.profile.overrides){const n=this.bodyReferences.get(s),o=this.profile.overrides[s].object;if(!n||!o)continue;const r=this.profile.objects[n.family];i=Math.min(i,n.radius*Math.min(o.near??r.near,o.far??r.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/Zi.Capital)}subject(t,a){return"view/"+this.namespace+"/"+t+"/"+a}object(t,a){const i=this.profile.objects[t],s=a&&this.profile.overrides[this.subject(t,a)]?.object,n=s?{...i,...s}:i,o=uo(t,n.fallback);return o===n.fallback?n:{...n,fallback:o}}days(t,a,i){const s=this.time.hasIndividualClocks?this.subject(ai[t],i):void 0;return this.time.sample(t,a,s)/ho[t]}prepare(t,a,i){this.zoom=Ce(a),this.updateShipScale(),this.orbitalSpread=1-ft(Math.log(26),Math.log(320),Math.log(Math.max(1,a))),this.time.update(t,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(t,a=this.zoom,i){const s=this.profile.curves[t],n=ai[t],o=n&&i&&this.profile.overrides[this.subject(n,i)]?.curves?.[t];return kt(o?{...s,...o}:s,a)}}class ul extends Oa{constructor(t){super(),this.main=t,this.profile=t.profile,this.namespace=t.namespace}main;object(t,a){const i=super.object(t,a);return{...i,far:i.near,minimum:0,threshold:0,fallback:"model"}}days(t,a,i){return this.main.days(t,a,i)}}function ha(e,t,a){const i=t.matrixWorldInverse.elements,s=-(i[2]*e.x+i[6]*e.y+i[10]*e.z+i[14]);return 2*Math.max(t.near,s)/(Math.max(1,a)*t.projectionMatrix.elements[5])}class On{constructor(t,a=new Oa){this.space=t,this.settings=a,this.orbitalRotation=new yt().setFromAxisAngle(Dn,t.system.plane.node);const i=Math.cos(t.system.plane.node),s=Math.sin(t.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(i,s),v:this.orbitalOffset(-s,i)},this.light=fo(this.origin,Yi(t.system.star.temperatureK)),this.baseOrbits=Ca(t.system);for(const n of t.system.planets)this.orbitSamples.set(n.id,{planet:n,day:NaN,x:0,z:0});t.system.planets.forEach((n,o)=>this.moons.set(n.id,Array.from({length:Pa(n,o)},(r,c)=>n.id+".moon."+(c+1)))),this.flightFrame={bodies:t.bodies,center:(n,o)=>{const r=this.orbitBearing(n,o*t.daysPerSecond),c=this.orbitRadius(n);return[r.x*c,0,r.z*c]},scaleAt:n=>n?this.attachmentScale(n):kt(this.settings.object("Star",t.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new D;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Oe*this.settings.interstellarScale)}surveyCenter(){return new D(...this.space.system.position).multiplyScalar(Oe*this.settings.factor("systems",1))}updateCamera(t,a){this.camera=t,this.height=a,this.updateOrigin(),this.mix=Ce(t.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const t=16,a=this.surveyRadius/Math.cos(Math.PI/t),i=Math.max(ae(this.space.system),...this.space.system.planets.map(s=>{const n=this.settings.object("Planet",s.id),o=Math.max(this.settings.factor("naturalRings",0,s.id),this.settings.factor("naturalRings",1,s.id));return Pt(s)*Math.max(n.near,n.far)*Math.max(1,(s.appearance.rings?.outerRadius??0)*o)}));this.surveyBounds.length=0;for(let s=0;s<t;s++){const n=2*Math.PI*s/t;this.surveyBounds.push({offset:this.orbitalOffset(a*Math.cos(n),a*Math.sin(n)).toArray(),radius:i})}}placeOrbits(t,a){const i=(l,d)=>a===void 0?Math.max(this.settings.factor(l,0,d),this.settings.factor(l,1,d)):this.settings.factor(l,a,d),s=(l,d)=>{const u=this.settings.object(l,d);return a===void 0?Math.max(u.near,u.far):kt(u,a)};let o=ae(this.space.system)*s("Star",this.space.system.star.id),r=0,c=0;for(const l of this.space.system.planets){const d=i("orbits",l.id),u=i("naturalRings",l.id);r===0&&(o+=8*d);const h=s("Planet",l.id),m=Pt(l)*h*Math.max(1,(l.appearance.rings?.outerRadius??0)*u),f=l.orbit.radiusAU,p=48*Math.log2(1+1.8*f)+210*f*t,y=Math.max(c+(p-r)*d,o+m+5*d);c=y,r=p,a!==void 0&&(this.orbits.set(l.id,y),this.planetScales.set(l.id,h),this.attachments.set(l.id,h),this.boundaryScale=y/this.baseOrbits.get(l.id)),o=y+m}return o}orbitRadius(t){return this.orbits.get(t)}get outerOrbitRadius(){const t=this.space.system.planets;return this.orbitRadius(t[t.length-1].id)}get outerOrbitPixels(){const t=this.camera?ha(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/t}get localTraffic(){const t=this.height*Math.min(1,this.camera?.aspect??1);return Ln(this.outerOrbitPixels,t)}flightDetailAt(t){const{detail:a,visibility:i}=this.localTraffic,s=t.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-a)*i*(1-ft(1,2,s))}orbitBearing(t,a){const i=this.orbitSamples.get(t),s=this.settings.days("planetOrbit",a,t);if(s!==i.day){const n=i.planet,o=ts(n,s*Math.min(1,n.orbit.periodDays/40));i.day=s,i.x=Math.cos(o),i.z=Math.sin(o)}return i}centerDays(t,a){const i=this.orbitBearing(t,a),s=this.orbitRadius(t);return new D(i.x*s,0,i.z*s)}center(t,a){return this.centerDays(t,a*this.space.daysPerSecond)}spinDays(t,a){return this.settings.days("planetSpin",a,t.id)*Math.min(1,t.rotationHours/96)}orbitalOffset(t,a){return new D(t,0,a).applyQuaternion(this.orbitalRotation)}global(t){return t.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(t){return t.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(t,a,i,s,n){const o=this.camera?ha(i,this.camera,this.height):.01,r=this.camera?Ce(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(Zi,t),l=c?a*this.settings.shipScale:a,d=this.settings.object(t,s);return n&&(t==="Fighter"||t==="Capital")&&(d.fallback==="light"||d.fallback==="icon")&&(n={detail:n.detail,visibility:1,resolveHull:!0}),ii(d,l,r,o,n,c)}sizePlanet(t,a){const i=this.look("Planet",Pt(t),a,t.id),s=i.radius/Pt(t);return this.planetScales.set(t.id,s),this.attachments.set(t.id,s),i}planetScale(t){return this.planetScales.get(t)}ringMetrics(t,a,i,s=!1,n=0,o=as(a,s),r=!1,c){const l=this.space.planet(t),d=this.planetScale(t),u=this.space.ringRadius(t),h=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,t)),m=(Pt(l)*h+.15)*d,f=Math.max(m,u*d),p=f*(r?Xi:1);this.attachments.set(t,f/u);const y=Qi(l,this.spinDays(l,n*this.space.daysPerSecond))+po(l,a),g=Math.cos(l.axialTilt),v=Math.sin(l.axialTilt),x=new D,b=new D,w=new D;let S=0,M=1/0;for(let k=0;k<o;k++){const q=y-yo(k),E=p*Math.cos(q);if(a==="Gate"?b.copy(mo(u,c)).multiplyScalar(f/u).applyQuaternion(this.orbitalRotation).add(i):b.set(E*g,E*v,-p*Math.sin(q)).add(i),!this.camera){x.copy(b);break}w.copy(b).project(this.camera);const _=Math.abs(w.z)>1?1/0:Math.max(Math.abs(w.x),Math.abs(w.y));if((k===0||_<M)&&(M=_,S=k,x.copy(b)),_<=1)break}const I=this.camera?Ce(this.camera.position.distanceTo(x)):this.mix,R=this.settings.object(a,t);let P=Math.min(1,kt(R,I),kt(this.settings.object("Planet",t),I),kt(this.settings.object("Moon"),I));for(const k of this.moons.get(t)??[])P=Math.min(P,kt(this.settings.object("Moon",k),I));const A=Math.min(go(l)*P,this.settings.smallestDisplayedBodyRadius)*vo(a,s),L=this.camera?ha(x,this.camera,this.height):.01,T=Math.max(28,2*R.minimum),F=ft(T,T*2,p/L),W=Math.min(R.threshold,Math.max(3,R.threshold*.25)),V=R.fallback==="icon"||R.fallback==="light"?R.threshold+(W-R.threshold)*F:R.threshold;return{look:ii({...R,near:1,far:1,threshold:V},A,I,L,void 0,!0),world:x,sector:S,scale:p/u,moduleScale:A/p,physicalRadius:A}}attachmentScale(t){return this.attachments.get(t)??1}capitalPoint(t,a,i){const s=this.space.center(a,i),n=this.space.ringRadius(a),o=this.space.rulebook.combat.capital.range,r=Math.hypot(t[0]-s[0],t[1]-s[1],t[2]-s[2]),c=ft(n+o,n+3*o,r);if(c>=1)return this.combatPoint(t,i);const l=this.near(t,a,i);return c>0?l.lerp(this.combatPoint(t,i),c):l}combatPoint(t,a){const i=this.space.system.planets;if(!i.length)return new D(...t);const s=i.map(c=>{const l=this.space.center(c.id,a);return Math.hypot(t[0]-l[0],t[1]-l[1],t[2]-l[2])}),n=Math.max(1e-6,Math.min(...s)),o=new D;let r=0;for(let c=0;c<i.length;c++){const l=1-ft(1,1.8,s[c]/n);l&&(o.addScaledVector(this.near(t,i[c].id,a),l),r+=l)}return o.multiplyScalar(1/r)}near(t,a,i){const s=this.space.center(a,i);return new D(t[0]-s[0],t[1]-s[1],t[2]-s[2]).multiplyScalar(this.attachmentScale(a)).add(this.center(a,i))}eventPoint(t,a){let i=this.eventPoints.get(t);if(!i||i.time!==a){const s=this.closestPlanet(t,a);i={time:a,planet:s,bearing:this.center(s,a).normalize(),offset:new D(...t).sub(new D(...this.space.center(s,a)))},this.eventPoints.set(t,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(t){if(t.kind!=="transfer")return i=>this.near(ie(this.space,t,i),t.kind==="orbit"?t.berth.planetId:t.to.planetId,i);const a=Ms(this.flightFrame,t);return i=>new D(...a(i))}motion(t,a){return this.motionSampler(t)(a)}closestPlanet(t,a){let i=this.space.system.planets[0],s=1/0;for(const n of this.space.system.planets){const o=this.space.center(n.id,a),r=Math.hypot(t[0]-o[0],t[2]-o[2]);r<s&&(i=n,s=r)}return i.id}}class dl{constructor(t,a=new Oa){this.galaxy=t,this.settings=a;const i=/^1\.[0-6]\.\d+-strategic\d+$/.test(t.world.generator.version),s=t.world.systems.map(o=>o.position),n=i?Sa(s,t.world.seed)??Sa(s,t.world.seed,!1)??wa:wa;this.chartRight=new D(...n[0]),this.chartUp=new D(...n[1]),this.chartDown=new D(...n[2]),this.chartRotation=new yt().setFromRotationMatrix(new Ie().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),a.namespace=JSON.stringify([t.world.systems[0].id,t.world.seed]),a.setShipReferences(t.world.systems),this.systems=new Map([...t.systems].map(([o,r])=>[o,new On(r,a)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new D;galaxyBounds=[];fitChart=(t,a,i)=>{if(this.framed?.width===t&&this.framed.height===a&&this.framed.focal===i)return this.framed.view;let s=-1/0;const n=[...this.systems.values()].map(y=>{const g=y.surveyCenter(),v=g.dot(this.chartUp);return s=Math.max(s,v+y.surveyRadius*i/50),[g.dot(this.chartRight),v,g.dot(this.chartDown)]}),o=Math.min(50,Math.min(t,a)*.13),r=n.length>6,c=Fe(n,Math.max(1,t-2*o),Math.max(1,a-2*o),i,r,r?s:-1/0),[l,d,u]=c.center,h=this.chartRight.clone().multiplyScalar(l).addScaledVector(this.chartUp,d).addScaledVector(this.chartDown,u),m=Math.min(16,Math.max(10,c.gap-42)),f=r&&c.gap>=12?Math.max(5,(c.gap-m)/2):1/0,p={center:h.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:f};return this.framed={width:t,height:a,focal:i,view:p},p};measureFraming(){this.framed=void 0;const t=new D(1/0,1/0,1/0),a=new D(-1/0,-1/0,-1/0),i=[...this.systems.values()].map(s=>{s.measureSurvey();const n=s.surveyCenter();return t.min(n.clone().addScalar(-s.surveyRadius)),a.max(n.clone().addScalar(s.surveyRadius)),{center:n,radius:s.surveyRadius}});this.galaxyCenter.addVectors(t,a).multiplyScalar(.5),this.galaxyBounds.length=0;for(const s of i)this.galaxyBounds.push({offset:s.center.sub(this.galaxyCenter).toArray(),radius:s.radius})}system(t){return this.systems.get(t)}captureMapPoint(t,a){return this.mapPointAnchor(t,a).project}systemAtMapPoint(t,a){return this.mapPointAnchor(t,a).systemId}mapPointAnchor(t,a){const i=t.clone().divideScalar(this.settings.interstellarScale);let s,n=r=>r.copy(i).multiplyScalar(this.settings.interstellarScale),o=1/0;for(const r of this.systems.values()){const c=t.clone().sub(r.origin),l=c.lengthSq(),d=r.outerOrbitRadius**2;if(!(l>4*d)){l<=d&&l<o&&(o=l,s=r.space.system.id,n=u=>u.copy(r.origin).add(c));for(const u of r.space.system.planets){const h=r.centerDays(u.id,a).applyQuaternion(r.orbitalRotation),m=c.distanceToSquared(h);if(m>d||m>=o)continue;o=m,s=r.space.system.id;const f=c.clone().sub(h),p=h.normalize();n=y=>y.copy(r.origin).addScaledVector(p,r.orbitRadius(u.id)).add(f)}}}return{systemId:s,project:n}}prepare(t,a,i){this.settings.prepare(t,a,i);for(const s of this.systems.values())s.updateOrigin()}updateCamera(t,a){for(const i of this.systems.values())i.updateCamera(t,a)}}const En=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,Vn=`
#define FILTER_ORBITAL_SHADOWS
${ls}
${pe}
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
}`;class hl{scene=new ji;medium;triangle=new Ht;gas;target=new _i(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Ni,minFilter:ee,magFilter:ee});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new Ie;lastProjection=new Ie;shadowTiles=new Jo;warming=!1;lastTarget;layers=new Float32Array(4*dt);casters=new Float32Array(4*Qt*dt);casterTexture=new _e(this.casters,Qt,dt,Ui,Gi);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*dt);dirty=!0;black=new at(197898);constructor(t){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:t},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(dt)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*dt)},uGasRadiance:{value:new Float32Array(4*dt)}},this.gas=new nt({vertexShader:En,fragmentShader:Vn,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new Ie},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new Xs(0,0,0,0)},uFlashTint:{value:new at(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new bt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new ht(this.triangle,this.gas);a.frustumCulled=!1,this.scene.add(a)}setDetonation(t,a){const i=this.gas.uniforms.uFlashTint.value;a&&!i.equals(a)&&(i.copy(a),this.dirty=!0);const s=this.gas.uniforms.uDetonation.value;t&&!s.equals(t)?(s.copy(t),this.dirty=!0):!t&&s.w>0&&(s.w=0,this.dirty=!0)}setDustLanes(t){this.gas.uniforms.uDustLanes.value!==t&&(this.gas.uniforms.uDustLanes.value=t,this.dirty=!0)}setStars(t){this.stars=t.map(({position:a,frame:i})=>({position:a,frame:i,transmission:1})),this.medium.uGasStarCount.value=t.length,t.forEach(({data:a,star:i},s)=>{const n=i.luminosity,o=540*$.clamp(n**.32,.5,2.3),r=4*s;this.medium.uGasStars.value[r+3]=1/o;const{r:c,g:l,b:d}=i.color,u=.0057*$.clamp(n**.18,.62,1.65),h=it(a.id)/2**32;this.medium.uGasRadiance.value.set([u*c**1.65,u*l**1.65,u*d**1.65,h],r)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(t,a,i){const s=t.matrixWorld.elements,n=.5*a*t.projectionMatrix.elements[5];let o=!1;for(let r=0;r<this.stars.length;r++){const{frame:c,position:l}=this.stars[r],d=c.light,u=c.space.system.planets.length,h=s[12]-l.x,m=s[13]-l.y,f=s[14]-l.z,p=Math.max(t.near,Math.hypot(h,m,f)),y=h*s[8]+m*s[9]+f*s[10],g=d.uStarRadius.value,v=c.outerOrbitRadius*1.8+4*g;let x=0;if(y+v>t.near&&c.hazeTransmission>.001)for(let P=0;P<u;P++){const z=d.uPlanets.value[P];if(z.w<=0)continue;const A=Math.max(t.near,Math.hypot(z.x-s[12],z.y-s[13],z.z-s[14]));x=Math.max(x,2*n*z.w/A)}const b=2*n*c.outerOrbitRadius/p,S=(.22+.78*$.smoothstep(Math.abs(m)/p,.025,.4))*$.smoothstep(x,.65,3.5)*$.smoothstep(b,10,37),M=c.settings.orbitalSpread**2*$.smoothstep(x,4,14),I=Math.max(M,S),R=4*r;if(this.store(this.layers,R+3,I),!!I&&(o=!0,this.store(this.medium.uOrbitFill.value,r,.34+.66*M/I),this.store(this.layers,R,g),this.store(this.layers,R+1,v),this.store(this.layers,R+2,Math.max(.3,g*.22)),!!i))for(let P=0;P<Qt;P++){const z=d.uPlanets.value[P],A=4*(Qt*r+P);this.store(this.casters,A+3,P<u?z.w:0),!(P>=u||!z.w)&&(this.store(this.casters,A,z.x-l.x),this.store(this.casters,A+1,z.y-l.y),this.store(this.casters,A+2,z.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),o}store(t,a,i){const s=Math.fround(i);t[a]!==s&&(t[a]=s,t===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(t,a,i,s,n,o=!1,{width:r,height:c}=t.domElement){if(!s)return this.black;const l=this.updateOrbitalLight(a,c,n),d=n&&l,u=d||n&&this.warming,h=u?this.shadowTargets[i?1:0]:this.target,m=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),p=Math.min(1,(u?i?480:320:m)/Math.max(r,c)),y=Math.max(1,Math.round(r*p)),g=Math.max(1,Math.round(c*p));(h!==this.lastTarget||h.width!==y||h.height!==g)&&(h.setSize(y,g),this.lastTarget=h,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(y,g);const v=!this.lastView.equals(a.matrixWorld)||!this.lastProjection.equals(a.projectionMatrix);this.shadowTiles.update(a,c,this.stars,this.layers,d,this.dirty||v,o)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=d;const x=this.medium.uGasStars.value,b=a.matrixWorld.elements;for(let S=0;S<this.stars.length;S++){const M=this.stars[S],I=M.position,R=4*S,P=x[R+3];if(M.transmission!==M.frame.hazeTransmission){M.transmission=M.frame.hazeTransmission;for(let T=R;T<R+3;T++)this.medium.uGasRadiance.value[T]=this.fullRadiance[T]*M.transmission;this.dirty=!0}const z=Math.fround((I.x-b[12])*P),A=Math.fround((I.y-b[13])*P),L=Math.fround((I.z-b[14])*P);x[R]===z&&x[R+1]===A&&x[R+2]===L||(x[R]=z,x[R+1]=A,x[R+2]=L,this.dirty=!0)}const w=t.getRenderTarget();return(this.dirty||v)&&(this.gas.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.gas.uniforms.uReach.value=a.far,this.gas.uniforms.uDustTexelAngle.value=2/(g*a.projectionMatrix.elements[5]),this.lastView.copy(a.matrixWorld),this.lastProjection.copy(a.projectionMatrix),h.scissorTest&&h.scissor.set(0,0,1,1),t.setRenderTarget(h),t.render(this.scene,a),this.dirty=!1),t.setRenderTarget(w),h.texture}prepare(t,a){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const s of i)s.scissorTest=!0;try{this.background(t,a,!1,!0,!1),this.background(t,a,!1,!0,!0),this.background(t,a,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const s of i)s.scissorTest=!1,s.scissor.set(0,0,s.width,s.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const t of this.shadowTargets)t.dispose()}}const Bn=`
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
}`,Wn=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,qn=[.049,.055,.072,.057,.043,.026,.056,.08],Un=4096;function fl(){return new Zs(1,384,192)}function Ri(e){const t=new _i(e,e/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Hi,minFilter:ka,magFilter:ee}),a=t.clone();return a.texture.format=Ki,{terrain:t,slopes:a}}const Ii="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class pl{constructor(t,a,i=1024){this.inspectionRenderer=a,this.layers=Array.from({length:ca.length*2},()=>{const s=Ri(i);return{base:s,uTerrain:{value:s.terrain.texture},uTerrainSlope:{value:s.slopes.texture}}}),this.geology=new nt({vertexShader:Ii,fragmentShader:Bn,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:t},uKind:{value:0},uVariant:{value:0}}}),this.quad=new ht(new $i(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new nt({vertexShader:Ii,fragmentShader:Wn,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new ji;camera=new to;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(t,a,i,s,n=0,o=i.terrain.height){const r=s?i.slopes:i.terrain,c=t.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(a/2),this.geology.uniforms.uVariant.value=a%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=s?this.slopes:this.geology,r.scissorTest=o<r.height,r.scissor.set(0,n,r.width,o),t.setRenderTarget(r),r.texture.generateMipmaps=n+o>=r.height,t.render(this.scene,this.camera)}finally{r.texture.generateMipmaps=!0,t.setRenderTarget(c)}}compile(t){const a=t.getRenderTarget(),i=this.quad.material;try{const{base:s}=this.layers[0];for(const[n,o]of[[this.geology,s.terrain],[this.slopes,s.slopes]])this.quad.material=n,t.setRenderTarget(o),t.compile(this.scene,this.camera)}finally{this.quad.material=i,t.setRenderTarget(a)}}bake(t,a){for(const i of this.bakeLayers(t,a));}*bakeLayers(t,a){a||this.resetClose();const i=a&&this.layer(a);for(const[s,{base:n}]of this.layers.entries())i!==void 0&&i!==s||(this.paint(t,s,n,!1),this.paint(t,s,n,!0),this.resident.add(s),yield)}resetClose(){if(this.closeLayer>=0){const t=this.layers[this.closeLayer];t.uTerrain.value=t.base.terrain.texture,t.uTerrainSlope.value=t.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(t){return this.close??=Ri(Math.min(Un,t.capabilities.maxTextureSize))}*prepareRefinement(t){const a=this.closeMaps(t);for(const i of[a.terrain,a.slopes])t.initRenderTarget(i),yield}refine(t,a,i){const s=this.layer({kind:a,seed:i});this.closeLayer!==s&&(this.resetClose(),this.closeLayer=s);const n=this.closeMaps(t),o=this.layers[s];if(o.uTerrain.value===n.terrain.texture)return;const r=Math.min(64,n.terrain.height-this.row);this.paint(t,s,n,this.paintingSlopes,this.row,r),this.row+=r,!(this.row<n.terrain.height)&&(this.row=0,this.paintingSlopes&&(o.uTerrain.value=n.terrain.texture,o.uTerrainSlope.value=n.slopes.texture),this.paintingSlopes=!0)}layer(t){return ca.indexOf(t.kind)*2+(t.seed>>>4&1)}uniforms(t,a,i=!1){const s=ca.indexOf(t),n=this.layer({kind:t,seed:a});this.inspectionRenderer&&!this.resident.has(n)&&this.bake(this.inspectionRenderer,{kind:t,seed:a});const{uTerrain:o,uTerrainSlope:r}=this.layers[n];return{uKind:{value:s},uTerrain:o,uTerrainSlope:r,uMapFrame:{value:new D((a>>>8)/16777216,a&1?1:-1,((a>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:qn[s]*(i?1.38:.87+.26*((a>>>3)%127)/126)}}}dispose(){for(const{base:t}of this.layers)t.terrain.dispose(),t.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function ml(){const t=new Uint8Array(524288),a=J(36682),i=[4,8,16,32],s=[.52,.27,.14,.07],n=l=>l*l*(3-2*l),o=i.map(l=>Float32Array.from({length:l**3},a));function r(l,d,u,h){const m=i[h],f=o[h],p=Math.floor(l),y=Math.floor(d),g=Math.floor(u),v=n(l-p),x=n(d-y),b=n(u-g);let w=0;for(let S=0;S<2;S++)for(let M=0;M<2;M++)for(let I=0;I<2;I++)w+=f[(p+I&m-1)+m*((y+M&m-1)+m*(g+S&m-1))]*(I?v:1-v)*(M?x:1-x)*(S?b:1-b);return w}for(let l=0;l<64;l++)for(let d=0;d<64;d++)for(let u=0;u<64;u++){let h=0,m=0;for(let p=0;p<4;p++){const y=i[p]/64,g=s[p],v=r(u*y,d*y,l*y,p);h+=g*v,m+=g*(1-Math.abs(2*v-1))}const f=2*(u+64*(d+64*l));t[f]=Math.round(255*h),t[f+1]=Math.round(255*m)}const c=new eo(t,64,64,64);return c.format=Ki,c.wrapS=c.wrapT=c.wrapR=Hi,c.magFilter=ee,c.minFilter=ka,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Ma(e){return Array.isArray(e)?`[${e.map(Ma).join(",")}]`:e&&typeof e=="object"?`{${Object.entries(e).filter(([,t])=>t!==void 0).sort(([t],[a])=>t.localeCompare(a)).map(([t,a])=>`${JSON.stringify(t)}:${Ma(a)}`).join(",")}}`:JSON.stringify(e)}function Gn(e){let t=2166136261;for(const a of Ma(e))t=Math.imul(t^a.charCodeAt(0),16777619);return`fnv1a-${(t>>>0).toString(16).padStart(8,"0")}`}const C=Rt().finite().gt(0).max(1e8),jt=Rt().finite().min(0).max(1e8),Is=N({Metals:jt,Volatiles:jt,Fissiles:jt.optional(),Crystals:jt.optional()}).strict(),G=N({cost:Is,seconds:C}).strict(),Te=N({integrity:C,range:C,damage:jt,interval:C}).strict(),Ra=Te.extend({speed:C,baseDamageVsFighters:jt.optional()}),ze=Fa().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),Nn=N({behavior:Dt(Eo),resource:Dt(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:K("laser").nullable(),local:G,ftl:G,capitalType:ze}).strict(),jn=N({behavior:Dt(["Fighter","Capital","Cargo","Constructor"]),capabilities:Vo(Fa()).min(1),weapon:Dt(["laser","plasma"]).nullable(),combat:Ra.optional(),recipe:G.optional(),integrity:C.optional()}).strict(),_n=N({version:Fa().min(1),fixedStep:K(.05),astronomyDaysPerSecond:C,resources:Dt(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:N({fighterCap:Rt().int().min(0).max(256),capitalCap:Rt().int().min(1).max(32),capitalAtFighterCap:pt().optional(),capitalCommissioning:N({volatiles:C,windowSeconds:C}).strict().optional(),automaticGateDefense:pt().optional(),singleSiteOrbits:K(!0).optional(),orbitalBuilderTravel:K(!0).optional(),shareInterstellarOutput:pt().optional(),industry:N({recipeUpgrades:ri([K(!0),K("substitutions")]).optional(),foundryKineticShields:K(!0).optional(),energyShieldRefit:K(!0).optional(),gateScramblers:K(!0).optional(),equipment:jo.optional(),cycleSeconds:C,stockLimit:C.int(),moduleReserve:C.int().max(32).optional(),shieldCapacity:C,fissileBreachCharges:C.int().optional(),shieldRechargeSeconds:C.optional(),shieldRepairSeconds:C.optional(),energyBeamAbsorption:C.max(1).optional(),kineticShieldRadius:C.optional(),breachSeconds:C}).strict().refine(e=>e.shieldRechargeSeconds===void 0!=(e.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:N({rangeFraction:C.lt(1),passageSeconds:C.optional(),multiFrontRadiusLy:N({three:C,four:C}).strict().optional(),crystalsPerSecond:C,capacity:C}).strict().optional(),artillery:N({rangeLy:C,multiFrontRangeLy:C,interval:C,supportCycleSeconds:C.optional(),capitalMissileInterval:C.optional(),capitalSalvo:N({rounds:Rt().int().min(2),spacing:C,damageScale:C,flightScale:C}).strict().optional(),damage:C,shipDamage:C.optional(),fireControl:pt().optional(),travelFactor:C,localFlightSeconds:C.optional(),fighterScreenRange:C.optional(),defenseHits:ri([K(1),K(2)]).optional(),capitalSiegeFlight:N({baseSeconds:C,speed:C}).strict().optional(),structureDefense:N({lockSeconds:C,burstSeconds:C}).strict().optional(),reloadProducers:N({Fissiles:C,Volatiles:Rt().nonnegative()}).strict().optional()}).strict().refine(e=>!e.capitalSalvo||e.capitalSalvo.spacing<=(e.capitalMissileInterval??e.supportCycleSeconds??e.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:C.optional(),yardDamageControl:N({quietSeconds:C,halfLifeSeconds:C}).strict().optional(),defendAgainstCapitalShips:pt().optional(),reserveLocalOutput:pt().optional(),continuousCapitalSupply:pt().optional(),parallelFreight:pt().optional(),streamLocalFleetSupply:pt().optional(),materialDrivenFighters:pt().optional(),requireFactoryMinerals:pt().optional(),productionCosts:No.optional(),fighter:G,capital:G,construction:N({Mine:G,Refinery:G,Shipyard:G,Extractor:G.optional(),Artillery:G.optional(),Harvester:G.optional(),ShieldGenerator:G.optional(),Gate:G.optional(),Armory:G.optional(),Foundry:G.optional(),Assembler:G.optional()}).strict(),ftlConstruction:N({Mine:G,Refinery:G,Shipyard:G,Extractor:G.optional(),Artillery:G.optional(),Harvester:G.optional(),ShieldGenerator:G.optional(),Gate:G.optional(),Armory:G.optional(),Foundry:G.optional(),Assembler:G.optional()}).strict(),ftl:N({minimumSeconds:C,secondsPerLightYear:C,launchSeconds:C,departureSeconds:C,arrivalSeconds:C,approachSeconds:C}).strict(),ftlCargoCapacity:C,cargoCapacity:C,extractionPerSecond:Is,unloadingSeconds:jt,installationSeconds:C,flow:N({freightersPerProducer:Rt().int().min(1).max(32),localDispatchSeconds:C,freightDispatchSeconds:C,freightCorridorSeconds:C,assaultDispatchSeconds:C,supplyBufferShips:Rt().int().min(1).max(32)}).strict().optional()}).strict(),combat:N({fighter:Ra,capital:Ra,shipyard:Te,producer:Te.optional(),turret:Te.optional()}).strict(),traffic:N({cruiseSpeed:C,liftSeconds:C,dockingSeconds:C,idleRate:C,fighterRate:C,maneuverPace:C.optional()}).strict(),civilianIntegrity:N({Cargo:C,Constructor:C,shuttle:C.optional()}).strict(),additionalUnits:ni(ze,jn),additionalStructures:ni(ze,Nn),capitalType:ze,behavior:N({production:K("committed-civil-defense-capital-fighter"),supply:Dt(["local-first-single-remote-source","local-first-shared-streams"]),offensive:Dt(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:K("continuous").optional(),builderGateRouting:K("shortcuts").optional(),trackCapitalArrivals:K(!0).optional(),capitalTargeting:K("fighters-first").optional(),finishDamagedFighters:K(!0).optional(),breakFighterScreens:K(!0).optional(),siegeFighterThreshold:Rt().int().nonnegative().optional(),targeting:Dt(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:K("one-sequential-queue-per-faction"),terminal:K("none")}).strict()}).strict(),$n="ht-m9.4",Hn={version:$n,fixedStep:.05,astronomyDaysPerSecond:Aa,resources:"Metals+Volatiles",economy:Lo,combat:zo,traffic:{...Ke,maneuverPace:To},civilianIntegrity:{Cargo:pa.Cargo.integrity,Constructor:pa.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function Qe(e){if(e&&typeof e=="object"){for(const t of Object.values(e))Qe(t);Object.freeze(e)}return e}function Kn(e=Hn){const t=e&&typeof e=="object"?{...e}:e;t&&typeof t=="object"&&delete t.fingerprint;const a=_n.safeParse(t);if(!a.success)throw new Error(`Invalid ruleset: ${a.error.issues.map(o=>`${o.path.join(".")}: ${o.message}`).join("; ")}`);const i=a.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Artillery||!o.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Harvester||!o.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const s=Xe(i),n=qe(i);for(const o of Object.keys(i.additionalUnits))if(o in pa)throw new Error(`additionalUnits.${o}: duplicate ID`);for(const o of Object.keys(i.additionalStructures))if(o in is)throw new Error(`additionalStructures.${o}: duplicate ID`);for(const[o,r]of Object.entries(s)){if((r.behavior==="Capital"?["local","ftl",r.weapon??"laser","siege"]:r.behavior==="Fighter"?["local",r.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!r.capabilities.includes(l)))throw new Error(`units.${o}: missing required capabilities`);if((r.behavior==="Capital"||r.behavior==="Fighter")&&(!r.combat||!r.recipe||!r.weapon))throw new Error(`units.${o}: combat settings and recipe required`);if(r.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${o}: no supported behavior for these capabilities`)}if(s[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[o,r]of Object.entries(n)){if(r.behavior==="Shipyard"&&r.weapon!=="laser"||r.behavior!=="Shipyard"&&r.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${o}.weapon: weapon incompatible with behavior`);if(s[r.capitalType]?.behavior!=="Capital")throw new Error(`structures.${o}.capitalType: reference does not exist`);if(r.resource!==(r.behavior==="Mine"?"Metals":r.behavior==="Refinery"?"Volatiles":r.behavior==="Extractor"?"Fissiles":r.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${o}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const o of Object.values(s))o.behavior==="Capital"&&o.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,o.combat.range));return Qe({...i,fingerprint:Gn(i)})}const ki=new WeakMap,Ci=new WeakMap;function gl(e,t,a){return t==="Cargo"&&a==="local"?e.civilianIntegrity.shuttle??e.civilianIntegrity.Cargo:e.civilianIntegrity[t]}function Xe(e){const t=ki.get(e);if(t)return t;const a={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:e.combat.fighter,recipe:e.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",e.economy.industry?"laser":"plasma","siege"],weapon:e.economy.industry?"laser":"plasma",combat:e.combat.capital,recipe:e.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Constructor},...e.additionalUnits};return Object.isFrozen(e)&&(Qe(a),ki.set(e,a)),a}function qe(e){const t=Ci.get(e);if(t)return t;const a={...Object.fromEntries(Object.entries(is).filter(([i])=>e.economy.construction[i]&&e.economy.ftlConstruction[i]).map(([i,s])=>[i,{...s,weapon:i==="Shipyard"||e.combat.producer?"laser":null,behavior:i,local:e.economy.construction[i],ftl:e.economy.ftlConstruction[i],capitalType:e.capitalType}])),...e.additionalStructures};return Object.isFrozen(e)&&(Qe(a),Ci.set(e,a)),a}const yl={resources:Oo,weapons:Do},$t=Kn();class Yn{constructor(t,a=Aa,i=$t){this.system=t,this.daysPerSecond=a,this.rulebook=i,this.radii=Ca(t),this.planetsById=new Map(t.planets.map(s=>[s.id,s]));for(const s of t.planets)this.centers.set(s.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:ae(t)+.8},...t.planets.map(s=>({id:s.id,radius:this.envelope(s.id)+.5}))],this.cruiseHeight=Math.max(ae(t)+6,...t.planets.map(s=>this.envelope(s.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(t){return 1}planet(t){return this.planetsById.get(t)}envelope(t){const a=this.planet(t);return Pt(a)*Math.max(1.15,a.appearance.rings?.outerRadius??1)}ringRadius(t){return this.envelope(t)+1.35}installationSeconds(t,a){const{economy:i,traffic:s}=this.rulebook;return i.orbitalBuilderTravel&&as(a)===3?bo(i.installationSeconds,this.ringRadius(t),s.cruiseSpeed):i.installationSeconds}center(t,a){const i=this.centers.get(t);let s=i.time.indexOf(a);if(s<0){const n=ts(this.planet(t),a*this.daysPerSecond),o=this.radii.get(t);s=i.next,i.next=(s+1)%i.time.length,i.time[s]=a,i.x[s]=Math.cos(n)*o,i.z[s]=Math.sin(n)*o}return[i.x[s],0,i.z[s]]}berth(t,a=0){return{planetId:t,angle:a*Math.PI/4,radius:this.ringRadius(t)+1.55,height:.9}}point(t,a){const i=this.center(t.planetId,a);return[i[0]+Math.cos(t.angle)*t.radius,t.height,i[2]+Math.sin(t.angle)*t.radius]}orient(t){const a=xo(t[0],t[2],this.system.plane),{tilt:i,node:s}=this.system.plane;return[a[0]+t[1]*Math.sin(i)*Math.sin(s),a[1]+t[1]*Math.cos(i),a[2]+t[1]*Math.sin(i)*Math.cos(s)]}}class Jn{constructor(t,a=Aa,i=$t){this.world=t,this.rulebook=i,this.systems=new Map(t.systems.map(s=>[s.id,new Yn(s,a,i)]))}world;rulebook;gateState;systems;local(t){const a=this.systems.get(t);if(!a)throw new Error("Destination system unavailable.");return a}center(t){return this.local(t).system.position.map(a=>a*Oe)}global(t,a){const i=this.local(t).orient(a),s=this.center(t);return i.map((n,o)=>n+s[o])}unorient(t,a){const i=this.local(t);return[[1,0,0],[0,1,0],[0,0,1]].map(s=>i.orient(s).reduce((n,o,r)=>n+o*a[r],0))}boundary(t){const a=this.local(t),i=Ca(a.system);return Math.max(...a.system.planets.map(s=>i.get(s.id)+a.envelope(s.id)))+18}}const ks=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Qn=(e,t)=>{const a=ks(e,t)||1;return[(t[0]-e[0])/a,(t[1]-e[1])/a,(t[2]-e[2])/a]},Le=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a];function Xn(e,t){const a=e.slice(1).map((r,c)=>ks(e[c],r)),i=a.map((r,c)=>Qn(e[c],e[c+1])),s=e.map((r,c)=>c===0||c===e.length-1?0:Math.max(0,Math.min(a[c-1]*.25,a[c]*.25,t(c)*.8))),n=a.reduce((r,c)=>r+c,0);function o(r){let c=Yt(r)*n;for(let l=0;l<a.length;l++){const d=a[l]-c,u=s[l+1];if(u>0&&Math.abs(d)<=u){const h=(u-d)/(2*u),m=e[l+1];return Le(Le(m,i[l],-u*(1-h)**2),i[l+1],u*h*h)}if(c<=a[l])return Le(e[l],i[l],c);c-=a[l]}return e[e.length-1]}return{total:n,headings:i,sample:o}}const Mt=.17;function vl(e){return e.ftlEnd-Mt*(e.ftlEnd-e.ftlStart)}function Zn(e,t,a){const i=(1-Mt*(t+a)/2)/(1-Mt),s=(n,o)=>{const r=n/Mt;return o*n+(i-o)*Mt*r**3*(1-.5*r)};return e<=Mt?s(e,t):e>=1-Mt?1-s(1-e,a):s(Mt,t)+i*(e-Mt)}function tr(e,t,a,i,s){const n=Xn(i,s),o=e.ftlEnd-e.ftlStart,r=n.total/o,c=(h,m,f,p,y)=>{const g=Da(h.plane,m,h.gate,f,p),v=Math.abs(p-f),x=Math.min(g.span*.65,r*v*.175),b=h.unorient(y),w=2*x/v,S=h===a&&e.attackVelocity?xs(h.plane,h.gate,m,p,f,[-b[0]*w,-b[1]*w,-b[2]*w],e.attackVelocity):void 0;return{speed:w,sample(M){const I=L=>h.global(Je(h.plane,L,M,e.avoidLasers?.[h===t?e.fromSystemId:e.toSystemId],h===t?e:void 0));if(S)return I(S(M));const R=Yt((M-f)/(p-f)),P=R*R,z=Le(h.gate,b,(P-1)*x);if(P>=.92)return I(g.clear(z,M));const A=g.sample(M,P);return h===t&&ba(A,e.departureVelocity,M-f,v,h.plane.scaleAt(m.planetId)),P<=.42?I(g.clear(A,M)):I(g.clear(In(A,z,xt((P-.42)/.5)),M))}}},l=c(t,e.from,e.start,e.ftlStart,n.headings[0]),d=n.headings.at(-1),u=c(a,e.to,e.end,e.ftlEnd,[-d[0],-d[1],-d[2]]);return h=>h<e.ftlStart?l.sample(Math.max(e.start,h)):h>=e.ftlEnd?u.sample(h):n.sample(Zn((h-e.ftlStart)/o,l.speed/r,u.speed/r))}const Cs=2.65,Ps=e=>$.smoothstep(e,.06,.9),Ue=24,Ia=new Float32Array((Ue+1)*6);for(let e=0;e<=Ue;e++){const t=1-e/Ue,a=[Cs*t,Ps(t),(.082+.13*Math.sin(Math.PI*t**.75))*(1-.74*t)];Ia.set(a,e*6),Ia.set(a,e*6+3)}function er(e){const t=new nt({uniforms:{tint:{value:e},power:{value:0},phase:{value:0},wakeDirection:{value:new D}},transparent:!0,blending:Bt,depthWrite:!1,side:$e,toneMapped:!1,vertexShader:`
      varying vec2 jetUV;
      attribute vec3 jetProfile;
      uniform vec3 wakeDirection;
      #include <logdepthbuf_pars_vertex>
      void main() {
        jetUV = uv;
        vec3 head = modelViewMatrix[3].xyz;
        vec3 aft = -modelViewMatrix[2].xyz;
        vec3 wake = mat3(viewMatrix) * wakeDirection * length(aft);
        vec3 axis = mix(aft, wake, jetProfile.y);
        vec3 eyeRay = normalize(head);
        vec3 baseSide = cross(eyeRay, normalize(aft));
        if (length(baseSide) < .02) {
          baseSide = normalize(modelViewMatrix[0].xyz);
          baseSide -= eyeRay * dot(eyeRay, baseSide);
        }
        baseSide = normalize(baseSide);
        vec3 side = cross(eyeRay, normalize(axis));
        if (dot(side, baseSide) < 0.) side = -side;
        side = normalize(mix(baseSide, side, smoothstep(.01, .08, length(side))));
        vec3 offset = side * (uv.x * 2. - 1.) * jetProfile.z * length(aft);
        gl_Position = projectionMatrix * vec4(head + axis * jetProfile.x + offset, 1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      uniform vec3 tint;
      uniform float power, phase;
      varying vec2 jetUV;
      #include <logdepthbuf_pars_fragment>
      void main() {
        #include <logdepthbuf_fragment>
        float x = jetUV.x * 2. - 1.;
        float t = jetUV.y;
        float pulse = .5 + .5 * cos(31. * t - phase);
        float core = exp(-x * x * (22. + 14. * pulse)) * exp(-3.5 * t);
        float sheath = max(0., exp(-4.5 * x * x) - .012) * pow(1. - t, 1.1);
        vec3 color = mix(tint, vec3(.90, .96, 1.), core);
        gl_FragColor = vec4(color, power * min(1., core + sheath * (.62 + .27 * pulse)));
        #include <colorspace_fragment>
      }`}),a=new $i(1,1,1,Ue);a.setAttribute("jetProfile",new ke(Ia,3));const i=new ht(a,t);return i.frustumCulled=!1,i.visible=!1,i}const At={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function bl(e,t){const a=$.smoothstep(t,e.start,e.ftlStart),i=$.smoothstep(t,e.ftlStart,Math.min(e.ftlStart+2,e.ftlEnd)),s=1-$.smoothstep(t,e.ftlEnd,e.end);return a*(1-.4*i)*s}function xl(e,t,a,i=e.ftlEnd,s){const{ftlStart:n,ftlEnd:o,approachStart:r}=e,c=Math.min(r,o+At.arrivalFadeSeconds);if(t<=n||t>=c)return[];const l=1-$.smoothstep(t,o,c),d=Math.min(t,i);if(d<=n)return[];const u=(o-n)/(At.samples-1);if(u<=0)return[];const h=p=>{const y=t-p,g=Math.max(0,1-y/At.trailSeconds)**1.5,v=.17*Math.exp(-y/(2*At.trailSeconds));return l*(g+(1-g)*v)},m=p=>{const y=a(p);return{position:y,strength:h(p)*(s?.(p,y)??1)}},f=[m(d)];for(let p=Math.min(At.samples-2,Math.ceil((d-n)/u)-1);p>=0;p--){const y=n+p*u;f.push(m(y))}return f}const De=14,Nt=At.samples+De;class wl{root=new le;texture;glow;core;plume;geometry=new Ht;material=new ao({vertexColors:!0,transparent:!0,opacity:.85,blending:Bt,depthWrite:!1,side:$e,toneMapped:!1});trail;positions=new Float32Array(Nt*6);colors=new Float32Array(Nt*6);tint;color;backward=new D;jetTurn=new yt;jetCourse=new yt;hullAft=new D;sternOffset=new D;inverse=new yt;courseRight=new D;courseUp=new D;previousSide=new D;join=new D;side=new D;nozzle=new D;edge=new D;sampleColor=new at;centers=Array.from({length:Nt},()=>new D);strengths=new Float64Array(Nt);constructor(t){this.color=t,this.tint=new at(t),this.plume=er(this.tint);const a=64,i=new Uint8Array(a*a*4);for(let o=0;o<a;o++)for(let r=0;r<a;r++){const c=Math.hypot((r+.5)/a*2-1,(o+.5)/a*2-1),l=(o*a+r)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new _e(i,a,a),this.texture.magFilter=this.texture.minFilter=ee,this.texture.needsUpdate=!0,this.material.map=this.texture;const s=new Float32Array(Nt*4);for(let o=0;o<Nt;o++)s.set([0,.5,1,.5],o*4);this.geometry.setAttribute("uv",new ke(s,2)),this.glow=new Xa(new Za({map:this.texture,color:t,transparent:!0,depthWrite:!1,blending:Bt,toneMapped:!1})),this.core=new Xa(new Za({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:Bt,toneMapped:!1})),this.geometry.setAttribute("position",new ke(this.positions,3)),this.geometry.setAttribute("color",new ke(this.colors,3));const n=[];for(let o=0;o<Nt-1;o++)n.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);this.geometry.setIndex(n),this.trail=new ht(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(t){this.color!==t&&(this.color=t,this.tint.set(t),this.glow.material.color.copy(this.tint))}update(t,a,i,s,n,o=1,r=1/0,c,l=0,d=!0,u=a[0]?.position??t,h=1){const m=i.matrixWorldInverse.elements,f=2/(Math.max(1,s)*i.projectionMatrix.elements[5]),p=R=>Math.max(i.near,-(m[2]*R.x+m[6]*R.y+m[10]*R.z+m[14]))*f;this.glow.position.copy(t),this.core.position.copy(t);const y=p(t),g=c&&Number.isFinite(r)?$.smoothstep(r,1,20):0,v=Number.isFinite(r)?y*r:0;if(n*=h,this.material.opacity=.85*h,this.plume.visible=g*n*o>.001,this.plume.visible&&c){this.plume.position.copy(t),this.plume.quaternion.copy(c),this.plume.scale.setScalar(v*o);const R=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),R.copy(this.hullAft),d&&a.length>1&&(this.backward.subVectors(a[1].position,a[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),R.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=g*Math.min(1,n*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(y*Math.min(o*At.glowPixels,2.5+r*1.15)),this.core.scale.setScalar(y*Math.min(o*At.corePixels,1.8+r*.45)),this.glow.material.opacity=n,this.core.material.opacity=n,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=n>.001,this.trail.visible=a.length>1&&h>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(t,u),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let x=0;const b=this.plume.visible?v*o*Cs:0,w=d&&c?Math.max(v*3.2,b*1.2):0,S=(R,P,z)=>{const A=this.centers[x].copy(R);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),A.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):A.add(this.sternOffset),z<w){const L=b>0?Ps(z/b):0;this.join.copy(t).addScaledVector(this.hullAft,z*(1-L)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,z*L),A.lerp(this.join,1-$.smoothstep(z,b,w))}this.strengths[x++]=P};let M=0,I=1;this.backward.copy(this.hullAft);for(let R=0;R<a.length;R++){const P=a[R],z=a[R+1],A=z?P.position.distanceTo(z.position):0;if(A>1e-12&&this.backward.subVectors(z.position,P.position).divideScalar(A),S(P.position,P.strength,M),z&&A>0&&w>0)for(;I<=De&&w*I/De<=M+A;){const L=w*I++/De,T=(L-M)/A;T>0&&T<1&&(this.nozzle.lerpVectors(P.position,z.position,T),S(this.nozzle,$.lerp(P.strength,z.strength,T),L))}M+=A}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let R=0;R<x;R++){const P=this.centers[R],z=this.strengths[R];this.backward.subVectors(this.centers[Math.min(x-1,R+1)],this.centers[Math.max(0,R-1)]).normalize(),this.side.subVectors(this.trail.position,P).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const A=d&&v>0?P.distanceTo(t)/v:1/0,L=v*.032*g/(1+A/8);this.side.multiplyScalar((p(P)*At.trailPixels+L)*2.7*o*(.12+z*.88));const T=g*.82*Math.exp(-A/2);this.sampleColor.copy(this.tint).multiplyScalar(z*(1-T));for(let F=0;F<2;F++){const W=(R*2+F)*3;this.edge.subVectors(P,this.trail.position).addScaledVector(this.side,F?1:-1).toArray(this.positions,W),this.sampleColor.toArray(this.colors,W)}}this.geometry.setDrawRange(0,(x-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const Ze=e=>e==="Fighter"||e==="Capital";function ar(e,t){return!!t.industry?.recipeUpgrades&&!e.turret&&!e.subFtl&&(tt(e.kind)||e.kind==="Shipyard")}const Pi=new WeakMap;function de(e,t){let a=t&&Pi.get(t);t&&!a&&Pi.set(t,a=new Map);const i=a?.get(e);if(i)return i;const s={output:e,inputs:za[e].map(n=>[n,La(t,e,n)])};return a?.set(e,s),s}function Ge(e,t){return{output:e,inputs:Bo.filter(a=>(t.cost[a]??0)>0).map(a=>[a,t.cost[a]])}}function wt(e,t){const a=tt(e.kind)?oe(e.kind,t):[],i=e.recipeUpgrades?.learned;if(!i?.length)return a;const s=i.map(n=>n.output).filter(n=>!Ze(n)&&!a.includes(n));return s.length?[...new Set([...a,...s])]:a}function As(e,t,a){return(tt(e.kind)&&oe(e.kind,a).includes(t)?[de(t,a)]:[]).concat(e.recipeUpgrades?.learned.filter(s=>s.output===t)??[])}function ir(e,t,a=t.capital){return[...e.kind==="Shipyard"?[Ge("Fighter",t.fighter),Ge("Capital",a)]:tt(e.kind)?oe(e.kind,t.industry).map(s=>de(s,t.industry)):[],...e.recipeUpgrades?.learned??[]]}const sr={Foundry:["EnergyFieldModules"],Armory:["PlasmaModules"],Assembler:["Deflectors","WeaponsSystems"],Shipyard:["WeaponsSystems","Deflectors"]},or={Foundry:["Metals","Crystals","Volatiles"],Armory:["Fissiles","Volatiles","Metals"],Assembler:["Crystals","Metals","Volatiles","Fissiles"],Shipyard:["Metals","Volatiles"]},Ai=e=>e.output+"/"+e.inputs.map(([t,a])=>t+a).join("/"),Fs=e=>e.output+"/"+e.inputs.map(([t])=>t).sort().join("/");function Ea(e,t){for(let a=e.length-1;a>0;a--){const i=Math.floor(t()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e}function nr(e,t,a,i,s){const n=[],o=Ze(e.output);for(const[r,c]of e.inputs)if(!(gt(r)||c<2))for(const l of or[t]){if(l===r)continue;const d=(a.extractionPerSecond[l]??0)/(a.extractionPerSecond[r]??0);if(!(d>0&&Number.isFinite(d)))continue;const u=o?.075+i()*.055:.23+i()*.15,h=new Map(e.inputs),m=o?1.2:1.25,f=o&&_o(a.productionCosts)>1?1e-9:0,p=o?Math.max(1,Math.floor((h.get(l)??0)*.15)):1/0,y=Math.min(c-1,Math.floor(p/(m*d)+f),Math.max(1,Math.round(c*u)));y<1||(h.set(r,c-y),h.set(l,(h.get(l)??0)+Math.ceil((y*m+(s?c*.17:0))*d-f)),n.push({output:e.output,inputs:[...h]}))}return Ea(n,i)}function rr(e,t,a,i){const s=[],n=Ft(t).filter(r=>(t.extractionPerSecond[r]??0)>0&&!e.inputs.some(([c])=>c===r));for(const[r,c]of e.inputs){const l=t.extractionPerSecond[r]??0;if(!(gt(r)||l<=0))for(const d of n){let u=c;if(Ze(e.output)){const p=Math.floor(c*.15);u=p?Math.min(p,Math.max(1,Math.round(c*(.08+a()*.055)))):c/10}const h=(i?1.45:1.25)+a()*.1,m=Math.ceil(u/l*t.extractionPerSecond[d]*h),f=e.inputs.map(p=>p[0]!==r?p:u===c?[d,m]:[r,c-u]);u<c&&f.push([d,m]),s.push({output:e.output,inputs:f})}}const o=new Set;return Ea(s,a).filter(r=>{const c=Fs(r);return o.has(c)?!1:(o.add(c),!0)})}const Fi=new WeakMap;function Sl(e,t,a,i=a.capital){if(!ar(t,a))return;const s=t.kind,n=t.recipeUpgrades?.learned??[],o=[e,t.id,t.planetId,s,...n.map(m=>m.id)].join("/"),r=Fi.get(t);if(r?.key===o&&r.rules===a&&r.capital===i)return r.value;const c=J(it([e,t.planetId,t.id,s,"tooling"].join("/"))),l=2+Math.floor(c()*3)/2;let d;if(s==="Shipyard"){const m=5+Math.floor(c()*3);d=Ge("Fighter",a.fighter).inputs.map(([f,p])=>[f,Math.ceil(p*m)])}else if(s==="Assembler"){const m=c()<.5?"Deflectors":"WeaponsSystems";d=[["Crystals",Math.ceil(La(a.industry,"PlasmaModules","Crystals")*l)],[m,1]]}else d=de(oe(s,a.industry)[0],a.industry).inputs.map(([m,f])=>[m,Math.ceil(f*l)]);const u=[];if(n.length<2){const m=J(it(o)),f=ir(t,a,i).filter(M=>!("id"in M)),p=a.industry?.recipeUpgrades==="substitutions",y=p?Fs:Ai,g=new Set(n.map(y)),v=(M,I)=>Ea(M.map(R=>(p?rr(R,a,m,I):nr(R,s,a,m,I)).filter(z=>!g.has(y(z)))),m),x=v(f,!1),b=n.length?v(sr[s].map(M=>de(M,a.industry)),!0):[],w=[],S=M=>{const I=M.shift(),R=I?.shift();I?.length&&M.push(I),R&&w.push(R)};for(b.length&&(S(b),S(x),S(b));w.length<3&&x.length;)S(x);for(const M of w)u.push({...M,id:"recipe-"+it(o+"/"+Ai(M)).toString(36)})}const h={price:d,offers:u};return Fi.set(t,{rules:a,capital:i,key:o,value:h}),h}function se(e,t){return Math.max(0,(e.price.find(([a])=>a===t)?.[1]??0)-(e.paid[t]??0))}function Ts(e,t,a,i){if(a.length<2)return a[0];const s=new Map;function n(l){const d=s.get(l);if(d)return d;let u=0,h=0,m=1/0;for(const v of e.yardBatches[t.id]??[])v.resource===l&&(u+=v.amount);const f=[],p=new Map;for(const v of e.ships)if(!(v.kind!=="Cargo"||v.resource!==l&&!v.freightLots?.some(x=>x.resource===l)||!v.assignment||v.assignment.kind==="recover"||v.owner!==t.owner&&v.assignment.kind!=="trade")&&!(v.stage==="returning"||v.stage==="docked")){if(v.assignment.yardId!==t.id){const x=p.get(v.originId);x?x.add(v.assignment.yardId):p.set(v.originId,new Set([v.assignment.yardId]));continue}if(v.stage==="outbound"||v.stage==="unloading"){const x=v.journey?.end??(v.motion.kind==="orbit"?e.time:v.motion.end);f.push({at:Math.max(0,x-e.time),units:wo(v,l)})}}f.sort((v,x)=>v.at-x.at);const y=i.industry?.cycleSeconds??25;for(const v of e.installations){if(v.owner!==t.owner&&v.id!==e.independentProducerId)continue;const x=gt(l)?wt(v,i.industry).includes(l)?1/y:0:Tt(v.kind)&&Wt(v.kind)===l?i.extractionPerSecond[l]??0:0;if(!x)continue;const b=st(e,v.systemId,t.systemId,t.owner);if(!b&&!v.ftlCargoId)continue;const w=v.id===t.id?0:b?i.flow?.localDispatchSeconds??1:i.ftl.minimumSeconds+(i.flow?.freightDispatchSeconds??0),S=x/(1+(p.get(v.id)?.size??0));h+=b?S:S*y/(y+w),m=Math.min(m,w)}const g={stock:u,shipments:f,rate:h,lead:m};return s.set(l,g),g}function o(l){let d=!0,u=0,h=0,m=0;for(const[f,p]of l.inputs){const{stock:y,shipments:g,rate:v,lead:x}=n(f);let b=Math.max(0,p-y);b>1e-8&&(d=!1);let w=b<1e-8?0:v?x+b/v:1/0;for(const S of g)b=Math.max(0,b-S.units),w=Math.min(w,b<1e-8?S.at:v?Math.max(S.at,x+b/v):1/0);Number.isFinite(w)?h=Math.max(h,w):u+=b/p,m=Math.max(m,p/Math.max(.001,y+(i.industry?.cycleSeconds??25)*v))}return[d?0:1,u,h,m]}let r=a[0],c=o(r);for(const l of a.slice(1)){const d=o(l),u=d.findIndex((h,m)=>Math.abs(h-c[m])>1e-8);u>=0&&d[u]<c[u]&&(r=l,c=d)}return r}function lr(e,t,a,i,s){const n=t.recipeUpgrades?.learned.filter(r=>r.output===a);if(!n?.length)return i;const o=Ts(e,t,[Ge(a,i),...n],s);return{seconds:i.seconds,cost:{Metals:0,Volatiles:0,...Object.fromEntries(o.inputs)}}}function ta(e,t,a,i){return t.recipeUpgrades?.learned.length?Ts(e,t,As(t,a,i.industry),i):de(a,i.industry)}const ea=(e,t)=>Math.hypot(...e.map((a,i)=>a-t[i])),Va=(e,t,a)=>a.minimumSeconds+ea(e,t)*a.secondsPerLightYear,cr=(e,t,a)=>a.launchSeconds+a.departureSeconds+Va(e,t,a)+a.arrivalSeconds+a.approachSeconds;class ur{envelopes=[];detours=[];edges;constructor(t){for(const a of t.systems.keys()){const i=t.center(a),s=t.boundary(a);this.envelopes.push({center:i,radius:s})}}clear(t,a){const i=a[0]-t[0],s=a[1]-t[1],n=a[2]-t[2],o=Math.max(1e-9,i*i+s*s+n*n);for(const{center:r,radius:c}of this.envelopes){const l=Yt(((r[0]-t[0])*i+(r[1]-t[1])*s+(r[2]-t[2])*n)/o),d=c-1e-6,u=t[0]+i*l-r[0];if(Math.abs(u)>=d)continue;const h=t[1]+s*l-r[1];if(Math.abs(h)>=d)continue;const m=t[2]+n*l-r[2];if(!(Math.abs(m)>=d)&&!(Math.hypot(u,h,m)>=d))return!1}return!0}route(t,a){if(this.clear(t,a))return[t,a];if(!this.edges){for(const{center:l,radius:d}of this.envelopes)for(let u=0;u<3;u++)for(const h of[-1,1]){const m=[...l];m[u]+=h*d*1.8,this.detours.push(m)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[t,a,...this.detours],s=this.detours.length,n=this.edges,o=new Float64Array(i.length).fill(1/0),r=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(o[0]=0;;){let l=-1;for(let u=0;u<i.length;u++)!c[u]&&(l<0||o[u]<o[l])&&(l=u);if(l<0||!Number.isFinite(o[l]))break;if(l===1){const u=[];for(let h=1;h>=0;h=r[h])u.unshift(i[h]);return u}c[l]=1;const d=i[l];for(let u=0;u<i.length;u++){if(c[u])continue;const h=i[u],m=o[l]+Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2]);if(m<o[u]){if(l>=2&&u>=2){const f=(l-2)*s+(u-2);if(n[f]===0&&(n[f]=this.clear(d,h)?1:-1),n[f]<0)continue}else if(!this.clear(d,h))continue;o[u]=m,r[u]=l}}}throw new Error("No open FTL corridor to the destination.")}}const Ti=new WeakMap;function dr(e,t,a){let i=Ti.get(e);i||(i={graph:new ur(e),corridors:new Map},Ti.set(e,i));const{graph:s,corridors:n}=i,o=JSON.stringify([t,a]),r=n.get(o);if(r)return r;const c=e.center(t),l=e.center(a),d=(f,p)=>{const y=e.unorient(f,p),g=Math.hypot(...y),v=e.boundary(f)+15;return y.map(x=>x/g*v)},u=d(t,l.map((f,p)=>f-c[p])),h=d(a,c.map((f,p)=>f-l[p])),m={exit:u,entry:h,distanceLightYears:ea(c,l)/Oe,route:s.route(e.global(t,u),e.global(a,h))};return n.set(o,m),m}function hr(e,t,a,i,s,n,o,r,c=e.rulebook.traffic.cruiseSpeed){const l=So(e.gateState,t,a,o,{from:i,to:s});if(l?.length)return fr(e,l,i,s,n,r,!1,c)}function fr(e,t,a,i,s,n,o=!1,r=e.rulebook.traffic.cruiseSpeed){const c=t[0].pair.mouths[t[0].side].systemId,l=t[t.length-1],d=l.pair.mouths[1-l.side].systemId,u=[];let h=a,m=s;for(const{pair:y,side:g}of t){const v=y.mouths[g],x=We(e.local(v.systemId),h,v.berth,m,r,u.length?void 0:{departureVelocity:n});o&&si(h,v.berth)&&(x.end=m+e.rulebook.fixedStep),x.gateAperture=u.length?"both":"to",u.push({systemId:v.systemId,motion:x}),h=y.mouths[1-g].berth,m=x.end}const f=We(e.local(d),h,i,m,r);o&&si(h,i)&&(f.end=m+e.rulebook.fixedStep),f.gateAperture="from",u.push({systemId:d,motion:f});const p=u[0].motion;return{fromSystemId:c,toSystemId:d,from:a,to:i,gateLegs:u,start:s,launchEnd:s,ftlStart:p.end,ftlEnd:f.start,approachStart:f.start,end:f.end,exit:e.local(c).point(p.to,p.end),entry:e.local(d).point(h,f.start),route:[],distanceLightYears:0}}function pr(e,t,a,i,s,n,o,r,c){const l=!c?.directFtl&&hr(e,t,a,i,s,n,c?.traveler,r,c?.cruiseSpeed);if(l)return l;const d=dr(e,t,a),u=n+o.launchSeconds,h=u+o.departureSeconds,m=h+Va(e.local(t).system.position,e.local(a).system.position,o),f=m+o.arrivalSeconds;return{fromSystemId:t,toSystemId:a,from:i,to:s,exit:[...d.exit],entry:[...d.entry],route:d.route.map(p=>[...p]),start:n,launchEnd:u,ftlStart:h,ftlEnd:m,approachStart:f,end:f+o.approachSeconds,distanceLightYears:d.distanceLightYears,...r&&{departureVelocity:r}}}function zs(e,t){return e.gateLegs?.find(a=>t<a.motion.end)??e.gateLegs?.at(-1)}function Ml(e,t){return e.gateLegs?t<e.approachStart?"departing":"approaching":t<e.launchEnd?"launching":t<e.ftlStart?"departing":t<e.ftlEnd?"ftl":t<e.approachStart?"arriving":"approaching"}const mr=(e,t)=>Math.min(...[...e.systems.keys()].map(a=>ea(t,e.center(a))-e.boundary(a))),zi=new WeakMap;function gr(e,t,a){const i=zs(t,a);if(i)return e.global(i.systemId,ie(e.local(i.systemId),i.motion,a));let s=zi.get(e);s||zi.set(e,s=new WeakMap);let n=s.get(t);if(!n){const o=(r,c)=>({plane:e.local(r),gate:c,global:l=>e.global(r,l),unorient:l=>e.unorient(r,l)});n=tr(t,o(t.fromSystemId,t.exit),o(t.toSystemId,t.entry),t.route,r=>mr(e,t.route[r])),s.set(t,n)}return n(a)}function Ls(e,t,a,i){const s=t.rulebook.economy;if(s.industry&&tt(a.kind)&&e.industrialFactions.includes(a.owner)){const n=a.recipeUpgrades?.order,o=wt(a,s.industry).flatMap(r=>As(a,r,s.industry)).map(r=>(r.inputs.find(([c])=>c===i)?.[1]??0)*s.industry.stockLimit);return Math.max(n?se(n,i):0,...o)}return a.kind==="Shipyard"&&e.industrialFactions.includes(a.owner)?Math.max(Kt(s,i,"local"),Kt(s,i,"ftl")):a.battery&&s.artillery&&!Mo(a.owner)&&(i==="Fissiles"||i==="Volatiles")?Wo(s,s.artillery.interval)[i]:0}function yr(e,t,a,i){const s=Ls(e,t,a,i);if(s===0)return 0;const n=e.yardBatches[a.id]?.find(o=>o.sourceId===e.independentProducerId&&o.resource===i);return Math.max(0,s-(n?.amount??0))}function Rl(e,t,a,i,s){const{home:n,resource:o}=a,r=t.rulebook.economy,c=Z(r.extractionPerSecond,o)>0?1/0:e.returned[a.originId]??0;if(c<=O)return;const l=(p,y)=>t.global(p,t.local(p).center(y,e.time)),d=l(n.systemId,n.berth.planetId),u=[];for(const p of e.installations){const y=i.get(p.id),g=yr(e,t,p,o),v=y?.fighterStock&&!p.recipeUpgrades?.order&&!p.factory&&fe(e,p.id),x=v?Math.max(0,Z(v.cost,o)-y.available[o]-y.inbound[o]):y?_t(y,o):g,b=st(e,n.systemId,p.systemId,a.owner),w=Math.min(c,g,x,Kt(r,o,b?"local":"ftl"));if(w<=O)continue;const S=ea(d,l(p.systemId,p.planetId));!b&&!s.canServe(a,p)||u.push({base:p,yard:y,amount:w,local:b,distance:S})}if(u.sort((p,y)=>p.distance-y.distance||p.base.id.localeCompare(y.base.id)),!r.industry)return u[0];const h=u.filter(p=>p.local),m=h.length?h:u,f=m.findIndex(p=>p.base.id===a.lastTradeReceiver);return m[f+1]??m[0]}function Ds(e,t){const a=Z(e.extractionPerSecond,t);return e.flow?Math.min(a,Kt(e,t,"local")/e.flow.localDispatchSeconds):e.cargoCapacity>0?a:0}function Os(e,t,a,i){let s=0;const n=a.yard.recipeUpgrades?.order;if(n&&t.industry&&(s+=se(n,i)/t.industry.cycleSeconds),a.yard.kind==="Shipyard"&&a.yard.factory&&t.industry&&(s+=Wi(e,a.yard,i,t)),t.industry&&tt(a.yard.kind))return s+=Wi(e,a.yard,i,t),s;if(a.yard.kind==="ShieldGenerator"&&t.shield)return i==="Crystals"&&(s+=t.shield.crystalsPerSecond),s;const o=!t.productionCosts&&e.capitalRequests[a.yard.id]?e.jobs.find(c=>c.yardId===a.yard.id&&c.kind==="Capital"&&["building","waiting"].includes(c.status)):fe(e,a.yard.id),r=a.capitalOrder?.recipe;return o?.kind==="Fighter"&&a.fighterFlow>0?s+=Z(o.cost,i)*a.fighterFlow:r?s+=Z(r.cost,i)/r.seconds:s+=o?Z(o.cost,i)/o.duration:Z(t.fighter.cost,i)/t.fighter.seconds,s}const Li=new WeakMap,fa={imports:!1,exportFraction:0,canReleaseStock:!1};function Ne(e,t,a,i,s){let n=Li.get(a);n||(n=new Map,Li.set(a,n));const o=i.owner+"/"+s,r=n.get(o);if(r)return r.get(i.systemId)??fa;const c=[],l=new Map;function d(g){let v=l.get(g);return v||(v=c.find(x=>st(e,g,x.system,i.owner)),v||(v={system:g,supply:0,need:0,direction:{...fa}},c.push(v)),l.set(g,v)),v}const u=gt(s);for(const g of e.installations){if(g.owner!==i.owner||g.id===e.independentProducerId)continue;const v=d(g.systemId);if(!u)Tt(g.kind)&&Wt(g.kind)===s&&(v.supply+=Ds(t,s));else{for(const x of g.freightStore??[])x.resource===s&&(v.supply+=x.amount);if(g.factory&&wt(g,t.industry).includes(s)){const x=(e.yardBatches[g.id]??[]).reduce((b,w)=>b+(w.resource===s?w.amount:0),0);v.supply+=Math.max(0,x-(a.get(g.id)?.total[s]??0)),g.factory.active===s&&v.supply++}}}if(u){for(const g of e.ships)if(!(g.kind!=="Cargo"||g.owner!==i.owner)){g.assignment?.exportFeeder&&g.resource===s&&(d(g.home.systemId).supply+=g.payload);for(const v of g.systemFreight?.pickups??[]){if(v.resource!==s)continue;const x=e.installations.find(b=>b.id===(v.pickupId??v.sourceId));x&&(d(x.systemId).supply-=v.amount)}}}for(const g of a.values()){if(g.yard.owner!==i.owner||g.total[s]<=O)continue;const v=u?Math.ceil(_t(g,s)-O):Os(e,t,g,s);d(g.yard.systemId).need+=u||v>0?v:g.total[s]/(t.industry?.cycleSeconds??t.fighter.seconds)}const h=c.reduce((g,v)=>g+Math.max(0,v.supply),0),m=c.reduce((g,v)=>g+v.need,0),f=m&&h>O?Math.min(1,h/m):1,p=c.some(g=>g.need*f>Math.max(0,g.supply)+O);for(const g of c){const v=g.need*f,x=Math.max(0,g.supply)-v;g.direction.imports=x<-O,g.direction.canReleaseStock=p&&(x>O||g.need===0),x>O&&p&&(g.direction.exportFraction=x/g.supply)}const y=new Map([...l].map(([g,v])=>[g,v.direction]));return n.set(o,y),y.get(i.systemId)??fa}function Il(e,t,a,i,s,n){return i.owner===s.owner&&Ne(e,t,a,i,n).canReleaseStock&&Ne(e,t,a,s,n).imports}function je(e,t,a,i){return e.installations.filter(s=>s.owner===a.owner&&st(e,s.systemId,a.systemId,s.owner)&&s.id!==e.independentProducerId&&he(e,t,s,i))}const Di=new WeakMap;function vr(e,t,a,i,s,n,o){const r=Ds(t,i);if(!n||!t.shareInterstellarOutput||!o)return n*r;let c=Di.get(s);if(!c){c=new Map;for(const l of Object.values(e.imports)){const d=s.get(l.yardId);d&&Jt(d,l.resource)>O&&c.set(l.sourceId,(c.get(l.sourceId)??0)+1)}Di.set(s,c)}return c.size?je(e,t,a,i).reduce((l,d)=>l+r*o/(o+(c.get(d.id)??0)),0):n*r}function br(e,t,a,i,s,n){if(Ye(t))return Ne(e,t,s,a,i).imports;if(n??=je(e,t,a,i).length,!n)return!0;if(!t.flow)return!1;let o=0,r=0;for(const l of s.values())l.yard.owner!==a.owner||!st(e,l.yard.systemId,a.systemId,a.owner)||Jt(l,i)<=O||(r++,o+=Os(e,t,l,i));return vr(e,t,a,i,s,n,r)+O<o}const Oi=(e,t)=>e.ftlCargoIds?e.ftlCargoIds.includes(t.id):e.ftlCargoId===t.id;function he(e,t,a,i){return Tt(a.kind)&&Wt(a.kind)===i&&(Z(t.extractionPerSecond,i)>0||(e.returned[a.id]??0)>O)}class xr{constructor(t,a,i){this.s=t,this.rules=a,this.galaxy=i}s;rules;galaxy;lastGates;reachable=new Map;producers=[];options=new WeakMap;refreshGates(){const t=Ro(this.s);this.lastGates!==t&&(this.lastGates=t,this.reachable.clear(),this.options=new WeakMap)}canServe(t,a){if(t.home.systemId===a.systemId)return!0;this.refreshGates();const i=`${t.originId}:${a.id}`;let s=this.reachable.get(i);if(s===void 0){try{const n=Rs(this.galaxy.local(a.systemId),a.planetId,2);pr(this.galaxy,t.home.systemId,a.systemId,t.home.berth,n,0,this.rules.ftl,void 0,{traveler:t.owner}),s=!0}catch{s=!1}this.reachable.set(i,s)}return s}update(t,a){if(this.refreshGates(),this.rules.flow)return this.updateStreams(t,a);const i=this.s,s=this.rules,n=new Map(a.filter(c=>c.mode==="ftl").map(c=>[c.originId,c])),o=new Map(i.installations.map(c=>[c.id,c])),r=(c,l,d)=>{const u=c&&o.get(c.originId);return!!(c&&c.capacity>O&&u&&u.ftlCargoId===c.id&&u.owner===l.yard.owner&&!st(i,u.systemId,l.yard.systemId,u.owner)&&u.id!==i.independentProducerId&&he(i,s,u,d)&&this.canServe(c,l.yard))};for(const[c,l]of Object.entries(i.imports)){const d=t.get(l.yardId),u=l.resource;(!d||Jt(d,u)<=O||je(i,s,d.yard,u).length||!r(n.get(l.sourceId),d,u))&&delete i.imports[c]}for(const c of t.values())for(const l of Ft(this.rules)){const d=Zt(c.yard.id,l);if(i.imports[d]||_t(c,l)<=O||je(i,s,c.yard,l).length)continue;const u=[...n.values()].filter(f=>r(f,c,l)),h=f=>{const p=b=>cr(this.galaxy.local(f.home.systemId).system.position,this.galaxy.local(b).system.position,s.ftl),y=Z(s.extractionPerSecond,l),g=b=>y>0?b/y:0;let v=f.journey?Math.max(0,f.journey.end-i.time):0;if(f.assignment&&f.destination&&!f.journey){const b=f.stage==="docking"&&f.motion.kind!=="orbit"?f.motion.end-i.time:0,w=f.assignment.kind==="supply"?Math.max(0,f.assignment.amount-f.payload-(i.returned[f.originId]??0)):0;v=Math.max(b,g(w))+p(f.destination.systemId)}for(const b of Object.values(i.imports))if(b.sourceId===f.originId){const w=t.get(b.yardId),S=Math.min(f.capacity,_t(w,l));S>O&&(v+=p(w.yard.systemId)+g(S))}const x=[...t.values()].filter(b=>st(i,b.yard.systemId,f.home.systemId,f.owner)&&b.yard.owner===f.owner).reduce((b,w)=>b+_t(w,l),0);return Math.max(0,v)+p(c.yard.systemId)+g(Math.max(0,x+Math.min(f.capacity,_t(c,l))-(i.returned[f.originId]??0)))},m=u.map(f=>[f,h(f)]).sort((f,p)=>f[1]-p[1])[0]?.[0];m&&(i.imports[d]={yardId:c.yard.id,resource:l,sourceId:m.originId,ticket:++i.routeSequence})}return n}refreshProducers(t){let a=0,i=!1;for(const s of this.s.installations){if(!Tt(s.kind))continue;const n=Wt(s.kind);if(s.id===this.s.independentProducerId||!he(this.s,this.rules,s,n))continue;let o;if(s.ftlCargoIds)for(const c of s.ftlCargoIds){const l=t.get(c);if(l&&(l.originId===s.id||l.systemFreight?.systemId===s.systemId)){o=l;break}}else if(s.ftlCargoId){const c=t.get(s.ftlCargoId);c&&(c.originId===s.id||c.systemFreight?.systemId===s.systemId)&&(o=c)}const r=this.producers[a];(r?.site!==s||r.id!==s.id||r.owner!==s.owner||r.system!==s.systemId||r.resource!==n||r.hull!==o)&&(this.producers[a]={site:s,id:s.id,owner:s.owner,system:s.systemId,resource:n,hull:o},i=!0),a++}(i||a!==this.producers.length)&&(this.options=new WeakMap),this.producers.length=a}streamOptions(t,a){let i=this.options.get(t);i||(i={},this.options.set(t,i));const s=i[a];if(s?.system===t.systemId&&s.owner===t.owner)return s;let n=0;const o=[];for(const d of this.producers)d.owner!==t.owner||d.resource!==a||(st(this.s,d.system,t.systemId,d.owner)?n++:d.hull&&this.canServe(d.hull,t)&&o.push(d.site));const r=this.galaxy.local(t.systemId).system.position,c=d=>Va(this.galaxy.local(d.systemId).system.position,r,this.rules.ftl);o.sort((d,u)=>c(d)-c(u)||d.id.localeCompare(u.id));const l={owner:t.owner,system:t.systemId,locals:n,remote:o};return i[a]=l,l}updateStreams(t,a){const i=new Set,s=new Map;for(const n of a)n.mode==="ftl"&&n.capacity>O&&s.set(n.id,n);this.refreshProducers(s);for(const n of t.values())for(const o of Ft(this.rules)){if(Jt(n,o)<=O)continue;const{locals:r,remote:c}=this.streamOptions(n.yard,o);if(!c.length||!br(this.s,this.rules,n.yard,o,t,r))continue;(Ye(this.rules)?c.filter(d=>Ne(this.s,this.rules,t,d,o).exportFraction>0):c).forEach((d,u)=>{const h=Zt(n.yard.id,o)+(u?`:${d.id}`:"");i.add(h),this.s.imports[h]?.sourceId!==d.id&&(this.s.imports[h]={yardId:n.yard.id,resource:o,sourceId:d.id,ticket:++this.s.routeSequence})})}for(const n of Object.keys(this.s.imports))i.has(n)||delete this.s.imports[n];return s}}const Ei=new WeakMap;function wr(e,t,a,i){let s=Ei.get(e);if(!s||s.world!==t||s.rules!==a||s.book!==i){const n=i??(a===$t.economy?$t:{...$t,economy:a}),o=new Jn(t,n.astronomyDaysPerSecond,n);o.gateState=e,s={world:t,rules:a,book:i,galaxy:o,routes:new xr(e,a,o)},Ei.set(e,s)}return s}function Lt(e,t,a){const i=e.get(t);i?i.push(a):e.set(t,[a])}function Sr(e,t,a,i){const{galaxy:s,routes:n}=wr(e,t,a,i),o=new Map,r=new Map,c=new Map,l=new Set,d=new Map;for(const f of e.installations){if(f.ftlCargoId&&Lt(d,f.ftlCargoId,f),tt(f.kind)||f.factory){l.add(f.id);for(const y of wt(f,a.industry))Lt(o,y,f);continue}if(!Tt(f.kind))continue;const p=Wt(f.kind);l.add(f.id),he(e,a,f,p)&&Lt(o,p,f)}for(const f of Ee(e)){if(f.systemFreight){for(const g of d.get(f.id)??[])Lt(r,g.id,f);for(const g of f.systemFreight.deliveries??[])Lt(c,Zt(g.yardId,g.resource),f);continue}else(f.mode==="ftl"||f.originId===e.independentProducerId)&&Lt(r,f.originId,f);if(f.payload<=O||!f.assignment||f.assignment.kind==="recover")continue;const p=f.stage==="outbound"||f.stage==="unloading",y=(f.stage==="loading"||f.stage==="docking")&&l.has(f.originId);if(p||y){Lt(c,Zt(f.assignment.yardId,f.resource),f);for(const g of f.freightLots??[])Lt(c,Zt(f.assignment.yardId,g.resource),f)}}function u(f,p,y){const g=!!p.ftlCargoId&&(r.get(p.id)??[]).some(b=>b.systemFreight&&b.capacity>O&&b.owner===f.owner&&n.canServe(b,f));if(gt(y))return!Lr(p,y,a.industry)||p.subFtl||!wt(f,a.industry).includes(y)||f.owner!==p.owner?!1:g||st(e,f.systemId,p.systemId,f.owner)||(r.get(f.id)??[]).some(b=>Oi(f,b)&&n.canServe(b,p));if(!he(e,a,f,y))return!1;const v=f.id===e.independentProducerId;if(v){if(Ls(e,s,p,y)<=O)return!1}else if(f.owner!==p.owner)return!1;if(!v&&p.kind==="Artillery")return y==="Fissiles"||y==="Volatiles"&&a.artillery?.reloadProducers?.Volatiles!==0;const x=st(e,f.systemId,p.systemId,f.owner);return x&&!v?Kt(a,y,"local")>O:v&&Kt(a,y,x?"local":"ftl")<=O?!1:!v&&g?!0:r.get(f.id)?.some(b=>b.owner!==f.owner||!b.systemFreight&&b.resource!==y||!v&&(b.capacity<=O||!Oi(f,b))||b.stage==="returning"&&b.returningViaGate&&!b.journey&&!st(e,b.systemId,b.home.systemId,b.owner)?!1:x||n.canServe(b,p))??!1}function h(f,p){return o.get(p)?.find(y=>u(y,f,p))}function m(f,p){const y=Jt(f,p);return y<=O||f.yard.shield?.standby||h(f.yard,p)||c.get(Zt(f.yard.id,p))?.some(x=>x.owner!==f.yard.owner&&x.assignment?.kind!=="trade"?!1:x.systemFreight?!!x.systemFreight.deliveries?.some(b=>b.yardId===f.yard.id&&b.resource===p&&b.amount>O):Gs(e,a,f.yard,x,f.capitalOrder?.id)?x.stage==="outbound"||x.stage==="unloading"?!0:st(e,x.home.systemId,f.yard.systemId,x.owner)||x.mode==="ftl"&&n.canServe(x,f.yard):!1)?0:y}return{canSupply:u,supplier:h,shortage:m}}function Mr(e,t,a){const i=t.rulebook.economy,s=Wr(e,i,t.rulebook),n=Sr(e,t.world,i,t.rulebook),o=a.map(u=>{const h=u.factory??={readyAt:e.time},m={};h.orders=m;const f=Ns(e,u.id),p={...f},y=s.get(u.id);if(u.recipeUpgrades?.learned.length)for(const g of wt(u,i.industry))f[g]=Math.max(0,f[g]-y.total[g]);h.active&&f[h.active]++;for(const g of ss)p[g]+=y.inbound[g];return{site:u,orders:m,stock:f,inputs:p,work:+!!h.active,suppliers:new Map}}),r=new Map;for(const u of o)for(const h of wt(u.site,i.industry)){const m=r.get(h);m?m.push(u):r.set(h,[u])}const c=(u,h,m)=>{if(!gt(u))return;const f=r.get(u)?.find(p=>p.site.id===h);f&&(f.stock[u]+=m)};for(const u of e.installations)for(const h of u.freightStore??[])c(h.resource,h.sourceId,h.amount);for(const u of Ee(e)){u.assignment?.exportFeeder&&c(u.resource,u.originId,u.payload);for(const h of u.systemFreight?.pickups??[])c(h.resource,h.sourceId,-h.amount)}for(const u of Ee(e))if(!(u.assignment?.exportFeeder||!gt(u.resource)&&!u.freightLots?.some(m=>gt(m.resource))||(u.assignment&&s.get(u.assignment.yardId))?.yard.owner===u.owner)&&!(u.returningViaGate&&!u.journey&&!st(e,u.systemId,u.home.systemId,u.owner)))for(const m of[{resource:u.resource,sourceId:u.originId,amount:u.payload},...u.freightLots??[]]){if(!gt(m.resource)||m.amount<=O)continue;const f=r.get(m.resource)?.find(p=>p.site.id===m.sourceId&&p.site.owner===u.owner);f&&(f.stock[m.resource]+=m.amount)}function l(u,h){return u.suppliers.has(h)||u.suppliers.set(h,!!n.supplier(u.site,h)),u.suppliers.get(h)}function d(u,h,m){const f=r.get(h)?.filter(y=>n.canSupply(y.site,u,h));if(!f?.length)return;const p=y=>Number(st(e,y.site.systemId,u.systemId,y.site.owner));f.sort((y,g)=>p(g)-p(y));for(const y of f){const g=Math.min(m,Math.floor(y.stock[h]+O));if(m-=g,y.stock[h]-=g,!m)return}for(let y=0;y<m;y++){const[g]=f.map(x=>{const b=ta(e,x.site,h,i),w=b.inputs.filter(([S,M])=>x.inputs[S]<M-O);return{w:x,recipe:b,blocked:w.filter(([S])=>!l(x,S)).length,missing:w.length}}).sort((x,b)=>x.blocked-b.blocked||x.missing-b.missing||p(b.w)-p(x.w)||x.w.work-b.w.work),v=g.w;v.orders[h]=(v.orders[h]??0)+1,v.work++;for(const[x,b]of g.recipe.inputs){const w=Math.ceil(b-v.inputs[x]-O);gt(x)&&w>0&&(d(v.site,x,w),v.inputs[x]+=w),v.inputs[x]=Math.max(0,v.inputs[x]-b)}}}for(const u of s.values()){const h=u.yard.kind==="Shipyard"||u.yard.kind==="Artillery",m=u.yard.recipeUpgrades?.order;if(!(!h&&!m))for(const f of os){const p=h?_t(u,f):se(m,f)-u.available[f]-u.inbound[f],y=Math.ceil(p-O);y>0&&d(u.yard,f,y)}}}const Re=e=>e.map(t=>Math.round(t*1e6)/1e6),Ba=Math.PI*(3-Math.sqrt(5));function Rr(e,t,a){return{...e.berth(t),angle:a*Ba,radius:e.ringRadius(t)+1.85+a%3*.38,height:1.45+a%2*.9}}function aa(e,t,a,i=a){const s=t.flight;return s?.kind!=="dogfight"?ie(e,t.motion,a):Je(e,Ir(e,s,a,i),a,t.motion.avoidLasers)}function Ir(e,t,a,i){return Y(e.center(t.planetId,a),Y(t.offset,B(t.velocity,a-i)))}function Es(e,t){return[-Math.sin(e.angle)*e.radius*t,0,Math.cos(e.angle)*e.radius*t]}function Vs(e,t,a,i){if(t.flight?.kind==="dogfight"&&a.planetId===t.flight.planetId)return t.flight.velocity;if(t.motion.kind==="orbit")return Es(a,t.motion.rate);const s=.005,n=o=>j(aa(e,t,o,i),e.center(a.planetId,o));return B(j(n(i),n(i-s)),1/s)}function Bs(e,t,a,i,s,n,o,r){const c=e.center(t,i),l=r?e.point(r,i):Pr(e,t,a,i),d=X(j(l,c));let u=X(j(a,l));r&&Xt(u,d)<.15&&(u=X(Y(j(u,B(d,Xt(u,d))),B(d,.65))));const h=[-u[2],0,u[0]],m=Math.sin(o*Ba)*Math.min(2,n*.12),f=Y(j(l,c),Y(B(u,.72*n),B(h,m)));return{to:{planetId:t,angle:Math.atan2(f[2],f[0]),radius:Math.hypot(f[0],f[2]),height:f[1]},velocity:B(u,-s*.65)}}function kl(e,t,a,i,s,n){const o=Bs(e,t.to.planetId,t.entry,t.end,a,i,s,n);t.to=o.to,t.attackVelocity=o.velocity;const r=t.gateLegs?.at(-1);r&&(r.motion.to=o.to,r.motion.attackVelocity=o.velocity)}function Cl(e,t,a,i,s,n,o){const r=Ws(e,t,i),c=aa(e,t,i),l=Vs(e,t,r,i),d=h=>{const{to:m,velocity:f}=Bs(e,a,c,h,s,n,t.slot,o),p=We(e,r,m,i,s*2.2);return p.departureVelocity=l,p.attackVelocity=f,p};let u=d(i);for(let h=0;h<3;h++)u=d(u.end);t.motion=u,t.flight={kind:"approach"}}function Pl(e,t,a,i,s,n){const o=ie(e,t.motion,i),r=j(o,e.center(a,i)),c=j(ie(e,t.motion,i-.015),e.center(a,i-.015)),l=Ae(n??B(j(r,c),1/.015),s);t.flight={kind:"dogfight",planetId:a,offset:r,velocity:l,...e.rulebook.behavior.flightTiming&&{advancedAt:i},passUntil:0,passDirection:X(l),passReadyAt:i}}function Al(e,t,a=Ke.fighterRate){e.motion.kind==="orbit"||t<e.motion.end||(e.motion=Ss(e.motion.to,e.motion.end,a),delete e.flight)}function Fl(e,t,a,i,s){if(!t.flight||t.flight.kind==="returning")return;const n=Ws(e,t,i),o=Rr(e,a,t.slot);t.motion=We(e,n,o,i,s*2.2,{departureVelocity:Vs(e,t,n,i),arrivalVelocity:Es(o,e.rulebook.traffic.fighterRate)}),t.flight={kind:"returning"}}function Ws(e,t,a){const i=t.flight;if(!i&&t.motion.kind!=="transfer"&&!t.motion.avoidLasers?.length)return ws(t.motion,a);let s;i?.kind==="dogfight"?s=i.planetId:t.motion.kind==="orbit"?s=t.motion.berth.planetId:s=a<(t.motion.start+t.motion.end)/2?t.motion.from.planetId:t.motion.to.planetId;const n=j(aa(e,t,a),e.center(s,a));return{planetId:s,angle:Math.atan2(n[2],n[0]),radius:Math.hypot(n[0],n[2]),height:n[1]}}function kr(e,t){return{radius:8.2,center:[0,e.envelope(t)+1.8+8.2,0]}}function Vi(e,t,a){const i=e.slot*Ba+(e.owner==="enemy"?1.1:0),s=Math.acos(1-2*((e.slot*.381966+.19)%1)),n=[Math.cos(i),0,Math.sin(i)],o=[-Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],r=a*ma*(e.kind==="Capital"?.22:.67)+i;return B(Y(B(n,Math.cos(r)),B(o,Math.sin(r))),t)}function Tl(e,t,a,i=0){const s=e.center(t,a),n=i>0?1/i:0,o=B(j(e.center(t,a+i),s),n),r=[{at:[0,0,0],radius:ae(e.system)+.8,drift:B(o,-1)}];for(const c of e.system.planets){if(c.id===t)continue;const l=e.center(c.id,a),d=j(B(j(e.center(c.id,a+i),l),n),o);r.push({at:l,radius:e.ringRadius(c.id)+1.2,drift:d})}return r}function zl(e,t,a,i,s,n,o,r,c){const{offset:l,velocity:d,planetId:u}=a,{speed:h,range:m,aim:f,hasFired:p,station:y}=c,g=e.rulebook.traffic.maneuverPace??1,v=o*g,x=kr(e,u),b=Y(x.center,Vi(t,x.radius,v)),w=j(i,l),S=X(d);if(p&&t.kind==="Fighter"&&o>=a.passReadyAt&&(It(w)<5.2||It(w)<9&&Xt(X(w),S)<-.2)){const T=X(j(j(b,l),B(S,Xt(j(b,l),S))));a.passDirection=Re(X(Y(S,B(T,.9)))),a.passUntil=o+(1.05+t.slot%3*.22)/(ma*g),a.passReadyAt=a.passUntil+.65/(ma*g)}const M=It(w),I=y?Math.max(-.45,Math.min(1,(M/m-.65)/.35)):1;let R=p&&o<a.passUntil?B(a.passDirection,h):B(X(j(f,l)),h*I);if(y&&p&&M<m){const T=X(da([0,1,0],w));R=Y(R,B(T,(t.slot%2?-1:1)*h*.72*(1-Math.abs(I))))}for(const T of s){const F=l[0]-T[0],W=l[1]-T[1],V=l[2]-T[2];if(Math.abs(F)>=2.9||Math.abs(W)>=2.9||Math.abs(V)>=2.9)continue;const U=Math.hypot(F,W,V);if(U>.001&&U<2.9){const k=B([F,W,V],1/U);R=Y(R,B(k,(2.9-U)*4*g))}}const P=e.center(u,o),z=Y(P,l),A=[{at:P,radius:e.ringRadius(u)+1.4},...n];for(const T of A){const F=z[0]-T.at[0],W=z[1]-T.at[1],V=z[2]-T.at[2],U=d[0]-(T.drift?.[0]??0),k=d[1]-(T.drift?.[1]??0),q=d[2]-(T.drift?.[2]??0),E=T.radius+4.5+.5*(Math.abs(U)+Math.abs(k)+Math.abs(q));if(Math.abs(F)>=E||Math.abs(W)>=E||Math.abs(V)>=E)continue;const _=Math.hypot(F,W,V),H=B([F,W,V],1/(_||1)),ot=Math.min(0,U*H[0]+k*H[1]+q*H[2]),et=Math.max(0,Math.min(1,(T.radius+4.5-_-ot*.5)/4.5));if(et>0){let Q=j(R,B(H,Xt(R,H)));It(Q)<g&&(Q=da(H,X(Vi(t,1,v))));const rt=B(X(Y(X(Q),B(H,.7+et))),h);R=Y(B(R,1-et),B(rt,et))}}if(!p&&t.kind==="Fighter"&&It(d)>h*.08){const T=X(R),F=Xt(S,T),W=Math.min(Math.PI,2.6*g*r);if(F<Math.cos(W)){let V=j(T,B(S,F));It(V)<1e-4&&(V=da(S,Math.abs(S[1])<.9?[0,1,0]:[1,0,0])),R=B(Y(B(S,Math.cos(W)),B(X(V),Math.sin(W))),It(R))}}const L=e.rulebook.behavior.flightTiming==="continuous";if(L){const T=Math.max(0,Math.min(r,o-(a.advancedAt??o-r)));a.offset=Re(Y(l,B(d,T))),a.advancedAt=o}if(a.velocity=Ae(Y(d,Ae(j(Ae(R,h),d),h*(t.kind==="Capital"?.55:2.1)*g*r)),h),r>0)for(const T of A){const F=L?T.drift:void 0,W=P[0]-T.at[0]+a.offset[0]+r*(a.velocity[0]-(F?.[0]??0)),V=P[1]-T.at[1]+a.offset[1]+r*(a.velocity[1]-(F?.[1]??0)),U=P[2]-T.at[2]+a.offset[2]+r*(a.velocity[2]-(F?.[2]??0)),k=T.radius+.002,q=W*W+V*V+U*U;if(q>=k*k)continue;if(q<1e-12){a.velocity[1]+=k/r;continue}const E=(k/Math.sqrt(q)-1)/r;a.velocity=Y(a.velocity,[W*E,V*E,U*E])}a.velocity=Re(a.velocity),L||(a.offset=Re(Y(l,B(a.velocity,r))))}const Cr=(e,t)=>({planetId:t,angle:0,radius:e.ringRadius(t),height:1.65});function Pr(e,t,a,i){const s=j(a,e.center(t,i)),n=Math.PI/5;return e.point({...Cr(e,t),angle:Math.round(Math.atan2(s[2],s[0])/n)*n,height:.55},i)}const Bi=new WeakMap;function Ll(e,t,a,i){let s=Bi.get(e);if(!s||s.time!==i){const l=[{at:[0,0,0],radius:ae(e.system)}];for(const d of e.system.planets)l.push({at:e.center(d.id,i),radius:e.envelope(d.id)});s={time:i,bodies:l},Bi.set(e,s)}const n=a[0]-t[0],o=a[1]-t[1],r=a[2]-t[2],c=n*n+o*o+r*r||1;for(const{at:l,radius:d}of s.bodies){const u=Math.max(0,Math.min(1,((l[0]-t[0])*n+(l[1]-t[1])*o+(l[2]-t[2])*r)/c)),h=t[0]+n*u-l[0],m=t[1]+o*u-l[1],f=t[2]+r*u-l[2];if(Math.abs(h)<d&&Math.abs(m)<d&&Math.abs(f)<d&&Math.hypot(h,m,f)<d)return!1}return!0}function Ar(e,t){if(!e.journey)return;const a=e.journey;if(e.kind==="Cargo")return{journey:a,freight:e.stage==="returning"?{from:e.deliveryDock,to:e.homeDock}:{from:e.homeDock,to:e.deliveryDock}};if(e.kind==="Constructor"){const i=t.orders.find(s=>s.id===e.orderId);return{journey:a,...(e.launchedAt===void 0||e.launchedAt===a.start)&&{launch:{kind:e.kind,time:a.start,slip:e.launchSlip}},...i&&i.systemId===a.toSystemId&&i.planetId===a.to.planetId&&!e.remainingJourneys?.length&&{construction:{kind:i.kind,shipId:e.id}}}}return e.kind==="Capital"&&e.repairYardId&&e.mission==="return"?{journey:a,repairArrival:!0}:e.kind==="Capital"&&e.repairCastoff?.systemId===a.fromSystemId&&e.repairCastoff.planetId===a.from.planetId&&Math.abs(a.start-e.repairCastoff.time)<1?{journey:a,launch:{kind:"Capital",time:e.repairCastoff.time}}:e.kind==="Capital"&&e.mission!=="raid"&&e.home.systemId===a.fromSystemId&&e.home.planetId===a.from.planetId?{journey:a,launch:{kind:e.kind,time:e.launchedAt,slip:e.launchSlip}}:{journey:a}}function Dl(e,t){if(e.journey)return Ar(e,t);if(e.kind==="Fighter")return;const{systemId:a,motion:i}=e;if(e.kind==="Capital"){const n=e.flight;return{systemId:a,motion:i,...n?.kind==="dogfight"&&{dogfight:{planetId:n.planetId,offset:n.offset,velocity:n.velocity,tick:t.time}},...e.mission!=="raid"&&e.home.systemId===a&&{yard:{planetId:e.home.planetId,launchedAt:e.launchedAt,slip:e.launchSlip}}}}if(e.kind==="Cargo")return e.mode==="ftl"&&e.stage!=="docked"?{systemId:a,motion:i,freight:e.stage==="unloading"?e.deliveryDock:e.homeDock,...e.stage==="docking"&&{docking:!0}}:void 0;if(e.stage!=="installing")return;const s=t.orders.find(n=>n.id===e.orderId);if(s?.travelMode==="ftl"&&s.installationStartedAt!==void 0)return{systemId:a,motion:i,site:{planetId:s.planetId,kind:s.kind,shipId:e.id,startedAt:s.installationStartedAt,duration:s.installationDuration}}}function Fr(e,t){const a=zs(e,t);if(a)return a.systemId;if(t<e.ftlStart)return e.fromSystemId;if(t>=e.ftlEnd)return e.toSystemId}function qs(e,t){return"journey"in e&&e.journey?Fr(e.journey,t):e.systemId}const Tr=(e,t)=>e.integrity>0&&(!("launchedAt"in e)||e.launchedAt===void 0||e.launchedAt<=t);function zr(e,t,a,i){const s=gr(e,t,i),n=e.center(a);return e.unorient(a,[s[0]-n[0],s[1]-n[1],s[2]-n[2]])}function Ol(e,t,a,i=a){const s=qs(t,a);if(!s)throw new Error("Ship in FTL transit. Local position unavailable.");if("journey"in t&&t.journey)return zr(e,t.journey,s,a);const n=e.local(s);return t.kind==="Fighter"||t.kind==="Capital"?aa(n,t,a,i):ie(n,t.motion,a)}function Us(e,t){const a=e.equipment?.energyShield;return t?.shieldRepairSeconds&&a!==void 0?Math.max(0,1-a/t.shieldCapacity):0}function Lr(e,t,a){const i=e.kind;return e.recipeUpgrades?.order?.price.some(([s])=>s===t)||e.recipeUpgrades?.learned.some(s=>s.inputs.some(([n])=>n===t))?!0:t==="GateScramblers"?!!a?.gateScramblers&&i==="Shipyard":tt(i)?oe(i,a).some(s=>za[s].includes(t)):i==="Shipyard"?t!=="Deflectors"||!!(a?.foundryKineticShields||a?.shieldRepairSeconds):i==="Artillery"&&t==="WeaponsSystems"&&!a?.fissileBreachCharges}const zt=(e,t,a)=>(e.yardBatches[t.id]??[]).reduce((i,s)=>i+(s.resource===a?s.amount:0),0);function Ct(e,t,a,i=1){const s=e.yardBatches[t.id];if(!s||zt(e,t,a)<i-O)return!1;const n=Ur(s,a,i);return Ve(e.consumed,a,n),Ve(e.metrics.factions[t.owner].consumed,a,n),!0}function El(e,t,a,i,s){const n=a.equipment;if(!i?.shieldRepairSeconds||n?.energyShield===void 0||n.energyShield>=i.shieldCapacity)return;const o=bs(n.shieldKind,i),r=Us(a,i),c=Math.min(r,s/i.shieldRepairSeconds,...o.map(([l,d])=>zt(e,t,l)/d));if(!(c<=0)){for(const[l,d]of o)Ct(e,t,l,c*d);n.energyShield=r-c<1e-10?i.shieldCapacity:n.energyShield+c*i.shieldCapacity}}function Dr(e,t,a){const i=a.industry,s=i.moduleReserve??i.stockLimit,n=ut();if(tt(t.kind)||t.factory)for(const o of wt(t,i)){const r=i.moduleReserve?t.factory?.orders?.[o]??0:s-zt(e,t,o)-+(t.factory?.active===o);if(r>0)for(const[c,l]of ta(e,t,o,a).inputs)n[c]+=Math.ceil(r)*l}return t.kind==="Shipyard"&&!t.subFtl?(n.WeaponsSystems+=s,i.foundryKineticShields?n.Deflectors+=Math.max(0,s-zt(e,t,"EnergyShields")):n.EnergyShields+=s,i.energyBeamAbsorption&&(n.EnergyFieldModules+=s),n.PlasmaModules+=s,i.gateScramblers&&(n.GateScramblers+=s)):t.kind==="Artillery"&&!i.fissileBreachCharges&&e.industrialFactions.includes(t.owner)&&(n.WeaponsSystems=s),n}function Wi(e,t,a,i){const s=i.industry;if(!tt(t.kind)&&!t.factory)return 0;const n=wt(t,s).filter(r=>s.moduleReserve?(t.factory?.orders?.[r]??0)>0:zt(e,t,r)<s.stockLimit),o=n.reduce((r,c)=>r+(ta(e,t,c,i).inputs.find(([l])=>l===a)?.[1]??0),0);return n.length?o/(n.length*s.cycleSeconds):0}function Or(e,t,a){const i=wt(t,a),s=t.factory,n=s?.lastProduct===void 0?0:i.indexOf(s.lastProduct)+1;return[...i.slice(n),...i.slice(0,n)].filter(o=>a.moduleReserve?(s?.orders?.[o]??0)>0:zt(e,t,o)<a.stockLimit)}function Er(e,t,a){const i=a.industry,s=t.factory??={readyAt:e.time};if(s.active){if(e.time+1e-8<s.readyAt)return;qr(e.yardBatches[t.id]??=[],t.id,s.active,1),Ve(e.extracted,s.active,1),Ve(e.metrics.factions[t.owner].produced,s.active,1),s.lastProduct=s.active,delete s.active}if(!(t.kind==="Shipyard"&&fe(e,t.id)?.status==="building"))for(const n of Or(e,t,i)){const o=s.orders?.[n]??0,{inputs:r}=ta(e,t,n,a);if(r.every(([c,l])=>zt(e,t,c)>=l-O)){for(const[c,l]of r)Ct(e,t,c,l);s.orders&&o&&(s.orders[n]=o-1),s.active=n,s.readyAt=e.time+i.cycleSeconds;return}}}function Vl(e){for(const t of e.installations){const a=t.recipeUpgrades,i=a?.order;if(!(!a||!i)){for(const[s,n]of i.price){const o=Math.min(se(i,s),zt(e,t,s));if(o>O&&Ct(e,t,s,o)){const r=(i.paid[s]??0)+o;i.paid[s]=n-r<=O?n:r}}i.price.some(([s])=>se(i,s)>O)||(a.learned.push(i.offer),Ze(i.offer.output)||(t.factory??={readyAt:e.time}),delete a.order)}}}function qi(e,t,a,i,s=t){const n=a.equipment;if(!n?.plasma&&Ct(e,t,"PlasmaModules")&&((a.equipment??={}).plasma=!0),a.kind!=="Capital")return;i.gateScramblers&&!n?.gateScrambler&&Ct(e,t,"GateScramblers")&&((a.equipment??={}).gateScrambler=!0),!n?.missiles&&Ct(e,t,"WeaponsSystems")&&((a.equipment??={}).missiles=!0);const o=n?.energyShield!==void 0;if(o&&(!i.energyShieldRefit||n.shieldKind==="energy"))return;let r;if(i.energyBeamAbsorption&&Ct(e,s,"EnergyFieldModules"))r="energy";else if(!o&&(Ct(e,t,"EnergyShields")||i.foundryKineticShields&&Ct(e,t,"Deflectors")))r="kinetic";else return;const c=a.equipment??={};o&&(delete c.shieldHitAt,delete c.shieldFlashAt,delete c.shieldDirection),(i.shieldRepairSeconds||i.energyShieldRefit)&&(c.shieldKind=r),c.energyShield=i.shieldCapacity}function Bl(e,t,a,i){const s=e.installations.filter(r=>(tt(r.kind)||r.factory)&&(!t.moduleReserve||e.industrialFactions.includes(r.owner))),n=new Map,o=Xe(i.rulebook);for(const r of e.installations)if(r.kind==="Shipyard"&&!r.subFtl&&e.yardBatches[r.id]?.some(c=>gt(c.resource)&&(c.resource!=="Deflectors"||t.foundryKineticShields))){const c=r.owner+"/"+(t.moduleReserve?r.systemId:r.planetId),l=n.get(c);l?l.push(r):n.set(c,[r])}for(const r of e.ships){if(r.kind!=="Fighter"&&r.kind!=="Capital")continue;const c=r.equipment;if(t.shieldRechargeSeconds&&r.kind==="Capital"&&c?.energyShield!==void 0&&c.energyShield<t.shieldCapacity&&e.time-(c.shieldHitAt??0)>=t.shieldRechargeSeconds&&(c.energyShield=Math.min(t.shieldCapacity,c.energyShield+t.shieldCapacity*a/t.shieldRechargeSeconds)),!!n.size)if(t.moduleReserve){if(!Tr(r,e.time))continue;const l=qs(r,e.time),d=l&&n.get(r.owner+"/"+l);if(!d)continue;const h=r.integrity>=o[r.typeId??r.kind].combat.integrity-1e-8?d:d.filter(f=>{const p=!r.journey&&!r.flight&&r.motion.kind==="orbit"&&r.motion.berth.planetId===f.planetId,y=r.kind==="Capital"&&r.stage==="repairing"&&r.repairYardId===f.id&&!r.journey;return p||y}),m=t.energyShieldRefit&&r.kind==="Capital"&&c?.shieldKind!=="energy"&&h.length>1?h.find(f=>zt(e,f,"EnergyFieldModules")>=1-O):void 0;for(const f of h)qi(e,f,r,t,m)}else{if(r.journey||r.flight)continue;const l=r.motion.kind==="orbit"?r.motion.berth:r.launchedAt===e.time?r.motion.from:void 0,d=l&&n.get(r.owner+"/"+l.planetId)?.at(-1);d?.systemId===r.systemId&&qi(e,d,r,t)}}t.moduleReserve&&s.length&&Mr(e,i,s);for(const r of s)Er(e,r,i.rulebook.economy)}const Wl=e=>2*e,ql=()=>({lastProgressAt:0,sequence:0,otherOrders:{},queues:we(()=>[]),outcomes:[],emplacements:{},effects:[],report:{losses:we(()=>0),fighterShots:we(()=>0),damage:we(()=>0),cannonShots:0,structureHits:0,destroyedYards:0,capitalLosses:0,capitalShots:0}}),Ul=e=>e.installations.filter(t=>t.owner!=="player"&&(t.kind==="Shipyard"||!!e.combat.emplacements[t.id])),Gl=(e,t=e.systemId)=>e.ships.filter(a=>a.kind==="Fighter"&&a.systemId===t),Vr=(e,t="player")=>t==="player"?e.combat.order:e.combat.otherOrders[t];function Nl(e,t,a){t==="player"?e.combat.order=a:a?e.combat.otherOrders[t]=a:delete e.combat.otherOrders[t]}const O=1e-8,Zt=(e,t)=>`${e}:${t}`;function Br(e,t,a,i=$t){if(t.productionCosts){const r=fe(e,a.id);return r&&(r.status==="waiting"||r.status==="building")?{...r.cost}:Uo()}const s=e.jobs.some(r=>r.yardId===a.id&&r.kind==="Fighter"&&r.status==="building"),n=Math.max(0,t.fighterCap-es(e,a.id)-Number(s)),o=ut();for(const r of Ft(t))o[r]=n*Z(t.fighter.cost,r);if(e.capitalRequests[a.id]&&e.capitalRequests[a.id].count>0)for(const r of Ft(t))o[r]+=Z(Xe(i)[qe(i)[a.typeId??a.kind].capitalType].recipe.cost,r)*Math.max(0,Math.min(e.capitalRequests[a.id].count,t.flow?.supplyBufferShips??1/0)-e.jobs.filter(c=>c.yardId===a.id&&c.kind==="Capital"&&c.status==="building").length);for(const r of e.orders)if(r.yardId===a.id&&(r.status==="queued"||r.status==="materials")){const c=qe(i)[r.typeId??r.kind],l=c?c[r.travelMode]:Go(t,r.kind,r.travelMode==="ftl");for(const d of Ft(t))o[d]+=Z(l.cost,d)}return t.artillery?o:{Metals:o.Metals,Volatiles:o.Volatiles}}function Gs(e,t,a,i,s){const n=i.assignment;return!n||n.exportFeeder||n.yardId!==a.id||n.kind==="recover"?!1:n.industryStock?i.owner===a.owner:n.capitalOrderId?n.capitalOrderId===s:n.kind==="trade"||n.fighterStock&&i.owner===a.owner||!t.productionCosts||n.jobId===e.activeJobs[a.id]||ns(t.productionCosts)&&i.mode==="ftl"&&i.owner===a.owner&&a.kind==="Shipyard"}function Wr(e,t,a={...$t,economy:t},i="hull"){const s=new Map(Io(e).map(o=>{const r=fe(e,o.id),c=t.continuousCapitalSupply&&$o(t.productionCosts)&&t.flow?Vr(e,o.owner):void 0,l=c?.mode==="ftl"&&(!r||r.kind==="Capital"&&r.offensiveId===c.id)?{id:c.id,activeHull:!!r,recipe:lr(e,o,"Capital",Xe(a)[qe(a)[o.typeId??o.kind].capitalType].recipe,t),inTransit:ut(),remotePending:ut()}:void 0;if(l&&t.capitalCommissioning){const y=l.recipe;l.recipe={...y,cost:{...y.cost,Volatiles:y.cost.Volatiles+qo(t,o,e.time)}}}l&&r?.kind==="Capital"&&o.recipeUpgrades?.learned.some(y=>y.output==="Capital")&&(l.recipe={cost:r.cost,seconds:r.duration});const d=ut(Br(e,t,o,a)),u=Ft(t),h=i==="dispatch"&&!!t.streamLocalFleetSupply&&r?.kind==="Fighter"&&u.every(y=>!d[y]||Z(t.extractionPerSecond,y)>0&&e.installations.some(g=>g.owner===o.owner&&Tt(g.kind)&&Wt(g.kind)===y)),m=h?Math.max(1,t.fighterCap-es(e,o.id)):1;if(m>1)for(const y of u)d[y]*=m;let f=0;if(h&&t.materialDrivenFighters){const y=e.installations.flatMap(v=>v.owner===o.owner&&v.id!==e.independentProducerId&&Tt(v.kind)?[{id:v.id,resource:Wt(v.kind)}]:[]),g=u.filter(v=>d[v]>0).map(v=>{const x=y.filter(M=>M.resource===v),b=x.map(M=>o.fighterSupplySeconds?.[M.id]).filter(M=>M!==void 0),w=b.length?b.reduce((M,I)=>M+I,0)/b.length:0,S=Z(r.cost,v);return{r:v,cost:S,lead:w,hullRate:x.length*Z(t.extractionPerSecond,v)/S}});g.length&&(f=Math.min(...g.map(v=>v.hullRate)));for(const{r:v,cost:x,lead:b}of g)o.lastFighterLossAt!==void 0&&e.time-o.lastFighterLossAt<=b&&(d[v]+=f*x*b*m/t.fighterCap)}const p=ut(t.productionCosts&&r?r.delivered:void 0);for(const y of e.yardBatches[o.id]??[])(!t.productionCosts||ns(t.productionCosts)||y.sourceId===e.independentProducerId)&&(p[y.resource]+=y.amount);return[o.id,{yard:o,total:d,capitalOrder:l,fighterStock:h,fighterFlow:f,repairMaterials:{},available:p,inbound:ut()}]}));if(t.shield)for(const o of e.installations){if(o.kind!=="ShieldGenerator"||ko(o.owner))continue;const r=ut();for(const l of e.yardBatches[o.id]??[])r[l.resource]+=l.amount;const c=ut();c.Crystals=t.shield.capacity,s.set(o.id,{yard:o,total:c,available:r,inbound:ut(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry&&e.installations.some(o=>tt(o.kind)||o.factory))for(const o of e.installations){if(!tt(o.kind)&&o.kind!=="Shipyard"&&o.kind!=="Artillery"||!e.industrialFactions.includes(o.owner))continue;const r=Dr(e,o,t),c=s.get(o.id);if(c){for(const l of os)c.total[l]=r[l];if(o.factory)for(const l of Ft(t))c.total[l]+=r[l]}else s.set(o.id,{yard:o,total:r,available:Ns(e,o.id),inbound:ut(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry?.shieldRepairSeconds)for(const o of e.ships){if(o.kind!=="Capital"||!o.repairYardId)continue;const r=s.get(o.repairYardId),c=Us(o,t.industry);if(!r||r.yard.owner!==o.owner||!c)continue;const l=r.repairMaterials;for(const[d,u]of bs(o.equipment?.shieldKind,t.industry)){const h=c*u;l[d]=(l[d]??0)+h,r.total[d]+=h}}const n=new Map;for(const o of Ee(e))if(o.assignment?.kind==="supply"||o.assignment?.kind==="trade"){if(o.systemFreight){for(const c of[...o.systemFreight.pickups??[],...o.systemFreight.deliveries??[]]){const l=s.get(c.yardId);!l||l.yard.owner!==o.owner||(l.inbound[c.resource]+=c.amount,i==="dispatch"&&l.capitalOrder&&(l.capitalOrder.remotePending[c.resource]+=c.amount,o.stage==="outbound"&&(l.capitalOrder.inTransit[c.resource]+=c.amount)))}continue}const r=s.get(o.assignment.yardId);if(!r||(o.assignment.shieldFuel&&(o.stage==="loading"||o.stage==="docking")&&n.set(r.yard.id,(n.get(r.yard.id)??0)+o.assignment.amount),!Gs(e,t,r.yard,o,r.capitalOrder?.id)))continue;if(o.freightLots&&o.owner===r.yard.owner)for(const c of o.freightLots)r.inbound[c.resource]+=c.amount,i==="dispatch"&&r.capitalOrder&&o.assignment.capitalOrderId&&(o.stage==="outbound"&&(r.capitalOrder.inTransit[c.resource]+=c.amount),o.stage!=="unloading"&&(r.capitalOrder.remotePending[c.resource]+=c.amount));r.inbound[o.resource]+=o.assignment.amount,i==="dispatch"&&o.assignment.capitalOrderId&&r.capitalOrder&&(o.stage==="outbound"&&(o.mode==="ftl"||t.streamLocalFleetSupply&&r.capitalOrder.activeHull)&&(r.capitalOrder.inTransit[o.resource]+=o.payload),o.mode==="ftl"&&o.stage!=="unloading"&&(r.capitalOrder.remotePending[o.resource]+=o.assignment.amount))}for(const o of s.values()){if(i==="dispatch"&&o.yard.kind==="ShieldGenerator"&&t.shield){if(o.yard.shield?.standby){o.total.Crystals=0;continue}for(const l of o.yard.shield?.freightReserve??[])o.available[l.resource]+=l.amount;if(Ye(t)&&!e.installations.some(l=>l.owner===o.yard.owner&&l.kind==="Harvester"&&st(e,l.systemId,o.yard.systemId,l.owner))){o.total.Crystals=t.shield.capacity*4;continue}const r=o.available.Crystals+o.inbound.Crystals,c=o.yard.shield?.nextSupplyAt;if(c!==void 0){const l=e.time+O>=c?t.shield.capacity/2:0;o.total.Crystals=r+Math.max(0,l-(n.get(o.yard.id)??0))}}if(o.capitalOrder)for(const r of Ft(t))if(i==="dispatch"){const c=o.total[r];o.total[r]+=Z(o.capitalOrder.recipe.cost,r)*t.flow.supplyBufferShips,c>0&&(o.total[r]+=Math.min(o.total[r],o.capitalOrder.inTransit[r]))}else o.inbound[r]=Math.min(o.inbound[r],Jt(o,r))}if(t.industry?.recipeUpgrades)for(const o of s.values()){const r=o.yard.recipeUpgrades?.order;if(r)for(const[c]of r.price)o.total[c]+=se(r,c)}return s}const Jt=(e,t)=>Math.max(0,e.total[t]-e.available[t]),_t=(e,t)=>Math.max(0,Jt(e,t)-e.inbound[t]);function Ns(e,t){const a=ut();for(const i of e.yardBatches[t]??[])a[i.resource]+=i.amount;return a}function qr(e,t,a,i){const s=e.find(n=>n.sourceId===t&&n.resource===a);s?s.amount+=i:e.push({sourceId:t,resource:a,amount:i})}function Ur(e,t,a,i){let s=a;for(const n of e){if(s<=0)break;if(n.resource!==t||i&&n.sourceId!==i)continue;const o=Math.min(n.amount,s);n.amount-=o,s-=o}for(let n=e.length-1;n>=0;n--)e[n].amount<=0&&e.splice(n,1);return a-s}function jl(e){return e.freightLots?.length?ss.filter(t=>e.resource===t&&e.payload>O||e.freightLots.some(a=>a.resource===t&&a.amount>O)):e.payload>O?[e.resource]:[]}function _l(e,t){return e.kind==="Cargo"?e.payload>O?e.resource:"empty":e.kind==="Capital"?"Capital":t??"kit"}const $l={...Po,...Co,empty:oi,Capital:oi,kit:"#aab7a9"},Gr=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}],Hl=Gr.map(e=>{const t=new Ht;t.setAttribute("position",new bt(e.positions,3)),t.setIndex(e.indices),t.computeVertexNormals();const a=t.getAttribute("normal").array;return t.dispose(),{...e,normals:a}}),Kl=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`;export{mr as $,Pr as A,Cr as B,Kn as C,Hn as D,za as E,Rr as F,ql as G,ol as H,fn as I,Vr as J,qe as K,Pl as L,kn as M,Us as N,Cl as O,El as P,pr as Q,hr as R,kl as S,dr as T,Fr as U,Es as V,Pn as W,Jn as X,gl as Y,dl as Z,tr as _,j as a,ws as a$,sl as a0,Cn as a1,Ar as a2,zr as a3,aa as a4,Ir as a5,ha as a6,fr as a7,ll as a8,On as a9,Rs as aA,Ds as aB,vi as aC,wt as aD,La as aE,Wr as aF,Oi as aG,Wi as aH,Il as aI,Zt as aJ,xn as aK,Ze as aL,ir as aM,je as aN,Nl as aO,Gl as aP,Al as aQ,Ll as aR,Tl as aS,zl as aT,Wl as aU,Sl as aV,$t as aW,lr as aX,wn as aY,_t as aZ,Ne as a_,_l as aa,$l as ab,Ml as ac,vl as ad,xl as ae,bl as af,At as ag,jl as ah,wl as ai,ul as aj,al as ak,il as al,gn as am,nl as an,zn as ao,Qr as ap,hn as aq,Sr as ar,oe as as,wr as at,se as au,ta as av,Ns as aw,Gs as ax,O as ay,Or as az,B as b,xr as b0,Rl as b1,yr as b2,Jt as b3,br as b4,vr as b5,Vl as b6,Bl as b7,Gn as b8,ar as b9,yl as ba,$n as bb,Kr as bc,Xr as bd,Zr as be,bn as bf,Kl as bg,Hl as bh,fl as bi,ml as bj,pl as bk,hl as bl,Yr as bm,el as bn,tl as bo,rl as bp,cl as bq,Ts as br,de as bs,Ul as bt,bs as bu,Jr as bv,Dn as bw,Oa as bx,Yn as by,Un as bz,da as c,Xt as d,Y as e,zs as f,Ol as g,qr as h,Tr as i,gr as j,Dl as k,It as l,Xe as m,ea as n,Ss as o,ie as p,Ws as q,Fl as r,qs as s,Ur as t,X as u,Vs as v,We as w,zt as x,cr as y,Ct as z};
