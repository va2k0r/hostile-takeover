import{r as J,h as it}from"./modelUrl-vknBmY5G.js";import{l as je,al as Ei,am as Vi,k as re,V as D,M as $,G as le,Q as gt,C as at,i as _t,F as vt,S as ot,P as na,A as Vt,c as ht,D as _e,_ as Bi,an as Ma,L as ee,x as Us,ao as Gs,ap as Ns,J as js,v as _s,b as Ie,W as Wi,a2 as qi,a as $s,s as Hs,a6 as Ui,ag as Ks,aq as Gi,ar as Ni,as as Ys,d as ke,p as Js,q as Ya,t as Ja}from"./three-hA4haatT.js";import{b7 as Qs,b8 as Xs,b9 as $e,ba as Zs,W as ft,bb as ji,_ as kt,aJ as Rt,bc as _i,bd as Qa,a2 as $i,be as Hi,o as Xa,bf as to,q as eo,aN as ao,bg as io,X as Ki,aT as so,aO as Za,bh as oo,a1 as Ce,aH as no,bi as Ra,G as Oe,al as ae,bj as Yi,bk as ti,a3 as ro,ag as lo,bl as co,bm as uo,bn as ho,bo as fo,bp as po,aq as mo,E as nt,a5 as go,bq as ei,V as fe,m as yo,B as vo,at as Ee,t as we,x as bo,au as Ji,l as xo,br as ai,a0 as wo,aY as So}from"./orbitalAssembly-B6MoMe8V.js";import{a7 as Jt,$ as dt,p as Mo,v as Ro,V as Ia,T as He,y as tt,x as Bt,m as $t,k as Qi,a6 as ra,a8 as da,S as Io,O as ko,H as Co,N as ka,a9 as Xi,aa as Po,F as Ao,o as N,l as Y,_ as Lt,n as St,ab as ii,J as pt,ac as si,K as Ca,s as Fo,ad as To,R as zo,E as Pt,i as bt,b as Z,r as Lo,C as Zi,P as ts,W as ha,c as Ve,A as ut,L as Do,e as Oo,ae as Eo}from"./rules-C1lGGr9t.js";import{usesSystemFreight as es,cargoLoad as Ht,productionCostsSchema as Vo,equipmentPricesSchema as Bo,physicalFleetScale as Wo,completesOnArrival as qo,usesFreightLots as as}from"./productionCosts-DGyX4oOa.js";const Dt=48,te=24,Ot=8,fa=Dt*te,ce=256,ue=fa*Ot/4,is=2048,oi=Math.ceil((ue+2*is)/ce),Uo=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ce},i/${ce}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Dt}.,${te}.)),ivec2(0),ivec2(${Dt-1},${te-1}));
  return (cell.y*${Dt}+cell.x)*${Ot/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Ot};i++){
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
`,Go=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Ot};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${ue}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${Jt},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,No=`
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
}`;class jo{data=new Float32Array(ce*oi*4);next=new Float32Array(this.data.length);scores=new Float32Array(fa*Ot);texture=new je(this.data,ce,oi,Ei,Vi);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new re(1,1)}};a=new D;b=new D;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(t,a,i,s,r,o,n){const c=this.uniforms.uHasLocalCones.value;if(!r)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=n?3:Ot;let d=o||this.lastLimit!==l;this.lastLimit=l;for(let w=0;w<i.length;w++){const S=i[w].frame.light.secondary.value;(this.stamps[w]!==S.revision||this.counts[w]!==S.count)&&(d=!0),this.stamps[w]=S.revision,this.counts[w]=S.count}if(!d)return!1;this.count=0,this.next.fill(0,0,fa*Ot),this.scores.fill(0);const u=t.projectionMatrix.elements,f=t.matrixWorldInverse,m=.5*u[5]*a,h=.5*Dt*u[0],p=.5*te*u[5],g=.5*Dt*(1-u[8]),v=.5*te*(1-u[9]);for(let w=0;w<i.length;w++){if(s[w*4+3]<=0)continue;const{frame:S,position:M}=i[w],I=S.light.secondary.value,R=I.sunRadius,P=s[w*4+1];for(let z=0;z<I.count&&this.count<is;z++){const A=I.bodies[z],L=Math.sqrt(A.range2);this.a.set(A.x+M.x,A.y+M.y,A.z+M.z).applyMatrix4(f);const T=m*A.r/Math.max(t.near,this.a.length()-A.r),F=$.smoothstep(T,n?.65:.33,n?1.6:1.15);if(!F)continue;const B=Math.min(L+P,A.r*L/Math.max(.001,.28*R-A.r)),E=(R+A.r)/L,U=(A.r+E*B)/Math.sqrt(Math.max(.002,1-E*E)),k=1+B/L;this.b.set(M.x+A.x*k,M.y+A.y*k,M.z+A.z*k).applyMatrix4(f);const q=-this.a.z,O=-this.b.z;if(Math.max(q+A.r,O+U)<t.near)continue;const _=this.a.x/Math.max(t.near,q),H=this.a.y/Math.max(t.near,q),st=this.b.x/Math.max(t.near,O),et=this.b.y/Math.max(t.near,O),Q=A.r/Math.max(.001,q-A.r),rt=U/Math.max(.001,O-U),yt=g+_*h,lt=v+H*p,ct=g+st*h,Wt=v+et*p,ea=h*Q*(1+Math.abs(_)),aa=p*Q*(1+Math.abs(H)),ia=h*rt*(1+Math.abs(st)),sa=p*rt*(1+Math.abs(et)),Ea=Math.max(0,Math.floor(Math.min(yt-ea,ct-ia)-.15)),Va=Math.min(Dt-1,Math.floor(Math.max(yt+ea,ct+ia)+.15)),Ba=Math.max(0,Math.floor(Math.min(lt-aa,Wt-sa)-.15)),Wa=Math.min(te-1,Math.floor(Math.max(lt+aa,Wt+sa)+.15));if(Ea>Va||Ba>Wa)continue;const qa=this.count+1,me=ct-yt,ge=Wt-lt,Bs=Math.max(.001,me*me+ge*ge),Ua=Math.max(ea,aa),Ws=Math.max(ia,sa)-Ua,qs=F*Math.min(64,T);let oa=!1;for(let ye=Ba;ye<=Wa;ye++)for(let ve=Ea;ve<=Va;ve++){const Ga=ve+.5-yt,Na=ye+.5-lt,be=$.clamp((Ga*me+Na*ge)/Bs,0,1),ja=Ga-be*me,_a=Na-be*ge,$a=ja*ja+_a*_a,Ha=Ua+be*Ws+.95;if($a>Ha*Ha)continue;const xe=qs/(1+2*be+Math.max(0,Math.sqrt($a)-.7)),ne=(ye*Dt+ve)*Ot,Ka=ne+l-1;if(!this.next[ne]){this.scores[ne]=xe,this.next[ne]=qa,oa=!0;continue}if(xe<=this.scores[Ka])continue;let xt=Ka;for(;xt>ne&&xe>this.scores[xt-1];)this.scores[xt]=this.scores[xt-1],this.next[xt]=this.next[xt-1],xt--;this.scores[xt]=xe,this.next[xt]=qa,oa=!0}if(!oa)continue;const qt=4*(ue+2*this.count++);this.next[qt]=A.x,this.next[qt+1]=A.y,this.next[qt+2]=A.z,this.next[qt+3]=A.r,this.next[qt+4]=w,this.next[qt+5]=F,this.next[qt+6]=B}}const y=this.count>0;if(this.uniforms.uHasLocalCones.value=y,!y)return c;const x=4*(ue+2*this.count);let b=x!==this.used||!c;for(let w=0;!b&&w<x;w++)b=this.next[w]!==this.data[w];return b&&(this.data.set(this.next.subarray(0,x)),this.texture.needsUpdate=!0,this.used=x),b}dispose(){this.texture.dispose()}}const Be=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,ss=`
precision highp sampler3D;
${Qs}
#ifdef FILTER_ORBITAL_SHADOWS
${Uo}
#endif
${Xs}
#ifdef FILTER_ORBITAL_SHADOWS
${Go}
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
${No}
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
    for(int p=0;p<${Jt};p++) {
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
}`;class Nr{group=new le;dust;material;haze={value:!0};nearPan=new gt;farPan=new gt;orbitalTransmission=new re(1,1);constructor(){const t=J(619),a=[],i=[],s=[],r=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:t},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:J(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:J(3109)}],o=new gt().setFromAxisAngle(new D(0,0,1),.42),n=new D,c=new at;for(const{count:h,isotropic:p,radius:g,depth:v,sample:y}of r)for(let x=0;x<h;x++){const b=y()*Math.PI*2,w=x<p?y()*2-1:(y()+y()+y()-1.5)*.33,S=Math.sqrt(1-w*w);n.set(Math.cos(b)*S,w,Math.sin(b)*S).multiplyScalar(g+y()*v).applyQuaternion(o),a.push(n.x,n.y,n.z);const M=y();c.setHSL(M<.12?.055+M*.35:.55+M*.15,.09+y()*.23,.62+y()*.3),i.push(c.r,c.g,c.b),s.push(1+y()**3*2.4)}const l=new _t;l.setAttribute("position",new vt(a,3)),l.setAttribute("color",new vt(i,3)),l.setAttribute("aSize",new vt(s,1)),this.material=new ot({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Be}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const d=new na(l,this.material);d.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(d);const u=[],f=[];for(let h=0;h<5600;h++){const p=t()*Math.PI*2,g=300+Math.pow(t(),.65)*10800,v=(t()+t()+t()-1.5)*3300;u.push(g*Math.cos(p),v+g*.19*Math.sin(p*2),g*Math.sin(p)),f.push(.45+t()**4*3.8)}const m=new _t;m.setAttribute("position",new vt(u,3)),m.setAttribute("aSize",new vt(f,1)),this.dust=new na(m,new ot({transparent:!0,depthWrite:!1,blending:Vt,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Be}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(t,a){const i=t.getWorldDirection(new D).cross(a),s=i.length();if(s<1e-10)return;i.divideScalar(s);const r=new gt;this.nearPan.premultiply(r.setFromAxisAngle(i,s*.06)).normalize(),this.farPan.premultiply(r.setFromAxisAngle(i,s*.022)).normalize()}update(t,a,i,s,r){const o=4800*Math.tanh(Math.log(Math.max(1,a)/500)/4);this.group.position.setFromMatrixColumn(t.matrixWorld,2).multiplyScalar(-o).add(t.position),this.haze.value=r,this.material.uniforms.uDensity.value=.72+Math.min(1,a/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=s*i}dispose(){this.group.traverse(t=>{t instanceof na&&t.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const _o=`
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
}`,os=`
${ss}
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
}`,pa=`${os}
void main(){projectBody(position);}`,Pa=`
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
}`,ns=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,rs=`
#define HEIGHT_PASS
${os}
${Pa}
${ns}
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
}`,$o=`${rs}
void main() { projectBody(reliefVertex(1.)); }`,ni=`${rs}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,ls=`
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
}`,Ho=`
${pe}
#define RECEIVER_CULLING
${$e}
${ls}
${Pa}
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
}`,ri=`
precision highp sampler3D;
${pe}
#define RECEIVER_CULLING
${$e}
${ls}
${Pa}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${Zs}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${ns}
${_o}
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
}`,Ko=`
#define RECEIVER_CULLING
${$e}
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
}`,Yo=`
${pe}
#define RECEIVER_CULLING
${$e}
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
}`,Jo=`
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
}`,Qo=`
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
}`,Xo=`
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
}`;function Zo(e){const t=J(e),a=[],i=[],s=[],r=[];for(let n=0;n<15;n++){const c=t()*2*Math.PI,l=t()*2-1,d=Math.sqrt(1-l*l),u=new D(d*Math.cos(c),l,d*Math.sin(c)),f=new D().crossVectors(u,Math.abs(l)>.9?new D(1,0,0):new D(0,1,0)).normalize();f.applyAxisAngle(u,t()*2*Math.PI);const m=new D().crossVectors(u,f),h=.045+.24*t()**2,p=.075+.18*t(),g=t()*6.28;for(let v=0;v<3;v++){const y=a.length/3,x=(v-1)*.012,b=w=>{const S=Math.sin(Math.PI*w);return u.clone().addScaledVector(f,(2*w-1)*p).addScaledVector(m,x+S*(.11*Math.sin(g+3.7*w)+.024*Math.sin(g*2+8*w)+x)).normalize().multiplyScalar(.981+(h+x)*S*(.83+.23*Math.sin(g+3.2*w)))};for(let w=0;w<=18;w++){const S=w/18,M=b(S),I=b(S+.001).sub(b(S-.001)).normalize();for(const R of[-1,1])a.push(M.x,M.y,M.z),i.push(I.x,I.y,I.z),s.push(R,S,g+v*.42,v===1?.029:.013);if(w<18){const R=y+2*w;r.push(R,R+1,R+2,R+2,R+1,R+3)}}}}const o=new _t;return o.setAttribute("position",new vt(a,3)),o.setAttribute("aTangent",new vt(i,3)),o.setAttribute("aRibbon",new vt(s,4)),o.setIndex(r),o}const tn=`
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
}`,en=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class jr{group=new le;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(t,a,i,s,r,o,n={value:0},c={value:0}){this.color=r,this.luminosity=t.radiusSolar**2*(t.temperatureK/5772)**4,this.uniforms={uNoise:{value:s},...o,uColor:{value:this.color},uCool:{value:ji(t.temperatureK*.7)},uHalo:{value:new at(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new at(16539961).lerp(new at(8433640),ft(5400,9e3,t.temperatureK))},uTime:c,uSeed:{value:it(t.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:n,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new ht(a,new ot({...l,vertexShader:pa,fragmentShader:Jo,transparent:!0})),this.arcs=new ht(Zo(it(t.id)),new ot({...l,vertexShader:tn,fragmentShader:en,transparent:!0,side:_e,depthWrite:!1,blending:Vt,forceSinglePass:!0})),this.halo=new ht(i,new ot({...l,vertexShader:Qo,fragmentShader:Xo,transparent:!0,depthWrite:!1,blending:Vt})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(t,a,i,s=+(t.mode==="model"),r=2*t.radius/Math.max(t.pixels,1e-6),o=+(t.mode==="model")){if(this.uniforms.uWeight.value=s,this.group.visible=s>0,!this.group.visible)return;const n=t.naturalPixels??t.pixels,c=o*ft(9,26,n),l=Math.min(t.pixels/2,1.04+.53*this.uniforms.uFlux.value)*r;this.opticalRadius=$.lerp(l,t.radius,c),this.group.scale.setScalar(this.opticalRadius);const d=s*o*ft(10,23,n);this.uniforms.uSurfaceWeight.value=d,this.surface.material.depthWrite=d>.99,this.surface.visible=d>.001,this.surface.rotation.y=a%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&n>25;const u=this.uniforms;u.uPoint.value=1-c,u.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,u.uPlasma.value=Number(i.plasma),u.uBloom.value=Number(i.bloom),u.uStrength.value=s*o*ft(25,65,n)}photograph(t,a){this.group.scale.setScalar(t),this.opticalRadius=t,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=a}get weight(){return this.uniforms.uWeight.value}transmission(t,a,i){const s=this.uniforms;s.uBlurVariance.value=i*i,s.uExtent.value=Math.max(s.uExtent.value,3*i),s.uFocusWeight.value=a,this.surface.material.depthWrite=s.uSurfaceWeight.value*a>.99,s.uVisible.value=t}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const Et=2*Math.PI,ma=5.25;function an(e,t,a){const i=J(it(`open-cloud:1:${e}`)),s=[...a],r=i()*Et,o=Math.cos(r),n=Math.sin(r),c=.48+i()*.5;for(;s.length<t;)for(let l=0;;l++){let d,u;if(l<32){const f=i()<.7,m=f?s[Math.floor(i()*s.length)]:[0,0,0],h=i()*Et,p=f?5.5+7*i():(10+t)*Math.sqrt(i()),g=Math.cos(h)*p,v=Math.sin(h)*p*c;d=m[0]+g*o-v*n,u=m[2]+g*n+v*o}else if(t>12){const f=(l-32)%25;d=11*(f%5-2),u=11*(Math.floor(f/5)-2)}else{const f=r+(l-32)*Et/t;d=26*Math.cos(f),u=26*Math.sin(f)}if(!(Math.hypot(d,u)>28&&(t<=12||l<32)||s.some(([f,,m])=>Math.hypot(d-f,u-m)<ma))){s.push([d,.14*(d*o+u*n)+(i()-.5)*4,u]);break}}return s}function sn(e,t){if(t>12)return on(e,t);const a=J(it(`constellation:1:${e}`)),i=6.5+3*a(),s=Et*a(),r=(a()<.5?-1:1)*(.19+.12*a()),o=[Et*a(),Et*a()],n=.8+2.8*a(),c=[[-i,0,0],[i,0,0]],l=t%2?[0,3*(a()-.5),(a()<.5?-1:1)*(3+9*a())]:void 0,d=l?[...c,l]:[...c];function u(g,v,y){for(let x=0;x<9;x++){const b=y?(x/8-.5)*Math.PI:a()<.65?o[g<0?0:1]+(a()-.5)*n:a()*Et,w=y?0:v*(a()-.5)*.28,S=Math.sqrt(v*v-w*w),M=g*(i+S*Math.cos(b)),I=S*Math.sin(b);if(!(g*M<ma/2)&&d.every(([R,,P])=>Math.hypot(M-R,I-P)>=ma))return[M,w,I]}}for(;c.length+(l?1:0)<t;)for(let g=0;g<=24;g++){const v=g===24,y=v?18:c.length===2?5.8+a()*3.8:6+a()*(7+t*.48),x=u(-1,y,v),b=u(1,y,v);if(x&&b){c.push(x,b),d.push(x,b);break}if(v)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const f=Math.cos(r),m=Math.sin(r),h=Math.cos(s),p=Math.sin(s);return c.map(([g,v,y])=>{const x=g*f-v*m;return[x*h-y*p,g*m+v*f,x*p+y*h]})}function on(e,t){const a=J(it(`duel-outer-reach:${e}`)),i=a()*Et,s=6.5+3*a(),r=[[s,0,0],[s+6+2*a(),2*a()-1,2*a()-1]],o=[];for(const u of[7,14,21])for(const f of[-18,-9,9,18])o.push([u+a()-.5,6*a()-3,f+a()-.5]);for(;r.length<Math.floor(t/2);)r.push(o.splice(Math.floor(a()*o.length),1)[0]);const n=[],c=Math.cos(i),l=Math.sin(i),d=(u,f,m)=>[u*c-m*l,f,u*l+m*c];for(const[u,f,m]of r)n.push(d(-u,f,m),d(u,f,m));return t%2&&n.push(d(0,4*a()-2,10*a()-5)),n}const nn="1.4.0",rn={systemCount:8,planetsMin:5,planetsMax:8},_r="PERSEUS-01",Ut=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Se=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],li=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],ci=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],ln={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},cn={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},un=(e,t)=>t===0?ln[e]:cn[e][t-1],ui=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function $r(e,t=rn,a="open",i,s){if(!e.trim()||e.length>100)throw new Error("The seed must contain 1 to 100 characters.");const r=Mo.parse(t),o=it(`1.0.0:${e}`),n=J(o),c=[],l=Math.floor(n()*Ut.length),d=n()*Math.PI*2,u=["desert","ocean","gas","ice","volcanic","rocky"],f=Array.from({length:r.systemCount},(h,p)=>{const g=`s-${o.toString(36)}-${p}`,v=J(it(`${g}:world`)),y=p<Ut.length?Ut[(l+p)%Ut.length]:p<Ut.length+Se.length?Se[(l+p-Ut.length)%Se.length]:li[(l+p-Ut.length-Se.length)%li.length],x=5.4+v()*2.2,b=s?.[p]??r.planetsMin+Math.floor(v()*(r.planetsMax-r.planetsMin+1)),w={...ui[(p+Math.floor(o%3))%ui.length],id:`${g}-star`,name:y},S=J(it(`${g}:architecture`)),M=Math.floor(S()*3),I=[.24,.63,.37][M]*(1+.57*S()),R=1+Math.floor(S()*(b-1)),P=S();let z=.34+v()*.12;a!=="classic"&&(z=I);const A=Array.from({length:b},(T,F)=>{const B=u[(F+p*2)%u.length],E=J(it(`${g}:composition:${F}`)),U=E();let k=B;a!=="classic"&&((k==="rocky"||k==="desert")&&U<.42?k="metallic":(k==="ice"||k==="ocean")&&U<.39&&(k="crystalline"));const q=it(`${g}:surface:${F}`),O=J(q),_=Math.floor(O()*3),[H,st,et]=un(k,_);if(F>0){const ct=v(),Wt=M===0?1.34+ct*.25:M===1?1.63+ct*.24:F===R?2.35:1.43+ct*.27;z*=a==="classic"?1.85+ct*.25:Wt}const Q=k==="gas"?5+v()*4:k==="rocky"?.45+v()*.45:.8+v()*1.2,rt=k==="gas"&&(p%2===0||v()>.3)||k==="ice"&&v()>.8,yt=!rt&&(k==="rocky"&&O()<.31||k==="volcanic"&&O()<.19||k==="desert"&&F>0&&O()<.14),lt=E()*.75+P*.25;return{id:`${g}-p${F}`,name:ci[(p*5+F+o%5)%ci.length],kind:k,...a==="classic"?{}:{moonCount:k==="gas"?Math.min(4,Math.floor(lt*5.2)):lt<.5?0:lt<.81?1:2},radiusEarth:Q,orbit:{radiusAU:z,periodDays:365.25*Math.sqrt(z**3/w.massSolar),phase:(F*2.39996+v()*.6+d)%(Math.PI*2)},rotationHours:120+v()*500,axialTilt:(v()-.5)*1.2,appearance:{seed:q,color:H,accent:st,atmosphereColor:et,atmosphere:k==="ocean"?.7:k==="gas"?.45:k==="desert"?.22:k==="ice"?.16:0,rings:rt?{innerRadius:1.4,outerRadius:2.3+v()*.5,color:p%2?"#91b5c5":"#d8c5a1",opacity:.7+v()*.2}:yt?{innerRadius:1.34+O()*.32,outerRadius:2.06+O()*.34,color:k==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+O()*.21}:null},resources:{Metals:k==="metallic"?77+Math.round(v()*22):k==="crystalline"?40+Math.round(v()*32):k==="gas"?0:Math.round((k==="ice"||k==="ocean"?18:55)+v()*30),Volatiles:k==="metallic"?0:k==="crystalline"?38+Math.round(v()*37):k==="volcanic"||k==="rocky"?v()>.6?12:0:Math.round((k==="desert"?8:62)+v()*28)}}}),L=(p%2?1:-1)*(1.2+v()*2.5);if(p<2){const T=d+p*Math.PI/2;c.push([Math.cos(T)*x,L,Math.sin(T)*x])}return{id:g,name:y,plane:{tilt:(v()-.5)*.55,node:v()*Math.PI*2},star:w,planets:A}}),m=i??(a==="balanced"?sn(e,r.systemCount):an(e,r.systemCount,c));return Ro({schemaVersion:1,generator:{name:"hostile-universe",version:r.systemCount>12?nn:a==="classic"?"1.2.0":"1.3.0",...r.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:e,name:"Perseus Reach",config:r,systems:f.map((h,p)=>({...h,position:m[p]}))})}const di={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},hi={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},fi={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},pi={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function dn(e){const t=e.appearance.seed,a=t%7,i=e.kind==="gas"?a===3?fi:a===2?pi:a===4?hi:di:e.kind==="ice"?a%3===0?di:hi:e.kind==="rocky"||a%2===0?pi:fi,s=1024,r=new Uint8Array(s*4),o=t%997/997*Math.PI*2,n=J(t),c=Array.from({length:17},()=>({center:n(),width:.0014+.007*n(),depth:.29+.57*n()})),l=Array.from({length:5},()=>({center:n(),frequency:600+800*n(),strength:.12+.13*n()}));for(let u=0;u<s;u++){const f=(u+.5)/s,m=f+.012*Math.sin(o+f*12)*Math.sin(Math.PI*f);let h=.8+.13*Math.sin(m*97+o+1.5*Math.sin(m*28))+.07*Math.sin(m*411+2.7*Math.sin(m*59+o));for(const{center:w,frequency:S,strength:M}of l){const I=w-m;I>0&&I<.16&&(h+=M*Math.exp(-22*I)*Math.sin(S*I*(1+4*I)))}let p=1;for(const{center:w,width:S,depth:M}of c)p*=1-M*(1-$.smoothstep(Math.abs(m-w),0,S));let g=0,v=0,y=0,x=0;for(const[w,S,M,I]of i.bands){const R=Math.min(.013,(S-w)*.27),P=M*$.smoothstep(m,w,w+R)*(1-$.smoothstep(m,S-R,S));g+=P,v+=P*(I>>16),y+=P*(I>>8&255),x+=P*(I&255)}const b=u*4;if(g>0){const w=.65+.36*h+.08*Math.sin(o+m*39);r[b]=Math.min(255,v/g*w),r[b+1]=Math.min(255,y/g*w),r[b+2]=Math.min(255,x/g*(w+.038*Math.sin(m*49+o))),r[b+3]=Math.round(255*Math.min(1,g*h*p))}}const d=new je(r,s,1);return d.colorSpace=Bi,d.generateMipmaps=!0,d.minFilter=Ma,d.magFilter=ee,d.needsUpdate=!0,{texture:d,optics:new re(i.ice,i.dust)}}const Pe=Math.PI*2,cs=new D(0,1,0);function hn(e,t){const a=e.appearance.seed,i=kt(e),s=Ia(e,t),r=J(a),o=[];let n=Math.max(1,e.appearance.rings?.outerRadius??0);for(let c=0;c<s;c++){const l=_i(a,c),d=1.65+r()*.8,u=.008+.032*r(),f=(n+l+d)/(1-u),m=new gt().setFromEuler(new Us((r()-.5)*.12,r()*Pe,e.axialTilt,"ZYX")).multiply(new gt().setFromAxisAngle(cs,r()*Pe));o.push({id:e.id+".moon."+(c+1),name:e.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:f,gap:d,inner:o[c-1],plane:m,eccentricity:u,phase:r()*Pe,period:(e.kind==="gas"?.095:.065)*f**1.5}),n=f*(1+u)+l}return o}function us(e,t){return e.phase+Pe*(t%e.period/e.period)}function ds(e,t,a,i){const s=e.settings,r=s.zoom,o=d=>d.radius*Rt(s.object("Moon",d.id),r),n=a.inner,c=n?ds(e,t,n,i)*(1+n.eccentricity)+o(n):i*Math.max(1,(t.appearance.rings?.outerRadius??0)*s.factor("naturalRings",e.mix,t.id)),l=i*a.gap*s.factor("moonOrbits",r,a.id);return(c+o(a)+l)/(1-a.eccentricity)}function Hr(e,t,a,i){const s=e.settings,r=kt(t)*Rt(s.object("Planet",t.id),s.zoom),o=ds(e,t,a,r),n=us(a,s.days("moonOrbit",i,a.id)),c=a.eccentricity;let l=n;for(let d=0;d<2;d++)l-=(l-c*Math.sin(l)-n)/(1-c*Math.cos(l));return new D(o*(Math.cos(l)-c),0,-o*Math.sqrt(1-c*c)*Math.sin(l)).applyQuaternion(a.plane)}function Kr(e,t,a){return e.setFromAxisAngle(cs,us(t,a)+Math.PI).premultiply(t.plane)}function Yr(e,t,a,i,s){const r=t.light,o=t.orbitRadius(e.id),n=new le,c=new le;n.add(c),a.add(n),c.rotation.z=e.axialTilt;const l=e.appearance.rings,d=l?dn(e):null,u=new re(l?.innerRadius??0,l?.outerRadius??0),f=1+e.appearance.atmosphere*(e.kind==="desert"?.105:.071),m=new ht(s.sphere,new ot({vertexShader:ni,fragmentShader:ri,transparent:!0,uniforms:{...s.medium,uBase:{value:new at(e.appearance.color)},uAccent:{value:new at(e.appearance.accent)},...r,uReceiver:{value:i},...Qa(),...s.surfaces.uniforms(e.kind,e.appearance.seed),uGrain:{value:s.noise},uFineSurfaceLight:s.fineSurfaceLight,uCloudPhase:s.clouds,uWeatherTime:s.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:s.sphere.parameters.widthSegments},uDetailSwitches:s.detailSwitches,uSettled:{value:0},uRingMap:{value:d?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new D(-Math.sin(e.axialTilt),Math.cos(e.axialTilt),0)},uRingBounds:{value:u},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:e.appearance.atmosphere},uAtmosphereColor:{value:new at(e.appearance.atmosphereColor)}}}));c.add(m);let h=null;e.kind==="gas"&&(h=new ht(s.sphere,new ot({vertexShader:$o,fragmentShader:Ho,transparent:!0,depthWrite:!1,uniforms:{...m.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),h.scale.setScalar(1.017),h.visible=!1,c.add(h));let p=null;e.appearance.atmosphere>0&&(p=new ht(s.sphere,new ot({vertexShader:pa,fragmentShader:Ko,transparent:!0,depthWrite:!1,side:Gs,blending:Vt,uniforms:{...s.medium,uColor:{value:new at(e.appearance.atmosphereColor)},uShell:{value:f},uCasterMask:m.material.uniforms.uCasterMask,uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,...r,uReceiver:{value:i},uOpacity:{value:e.appearance.atmosphere}}})),p.scale.setScalar(f),e.kind==="gas"&&(p.scale.y*=.955),p.renderOrder=1,c.add(p));let g=null;d&&l&&(g=new ht(new Ns(l.innerRadius,l.outerRadius,192),new ot({vertexShader:pa,fragmentShader:Yo,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:_e,uniforms:{...s.medium,uColor:{value:new at(l.color)},...r,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:d.texture},uCasterMask:{value:0},uNearbyCount:m.material.uniforms.uNearbyCount,uNearby:m.material.uniforms.uNearby,uOptics:{value:d.optics},uOpacity:{value:l.opacity}}})),g.rotation.x=Math.PI/2,g.renderOrder=2,c.add(g));const v=Array.from({length:192},(b,w)=>{const S=w/192*Math.PI*2,M=o;return t.orbitalOffset(Math.cos(S)*M,Math.sin(S)*M)}),y=new js(new _t().setFromPoints(v),new _s({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));a.add(y);const x=hn(e,i).map(b=>{const w=(e.appearance.seed^Math.imul(1+Math.floor(b.phase*937),2654435761))>>>0,S=new ot({vertexShader:ni,fragmentShader:ri,transparent:!0,uniforms:{...m.material.uniforms,...s.surfaces.uniforms("rocky",w,!0),uMeshSegments:{value:s.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new at("#778492")},uAccent:{value:new at("#c4c6bd")},...Qa(),uRingBounds:{value:new re},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),M=new ht(s.moonSphere,S);return a.add(M),{data:b,mesh:M}});return{data:e,index:i,moons:x,orbitRadius:o,root:n,tilt:c,surface:m,clouds:h,atmosphere:p,rings:g,orbit:y}}function fn(e,t,a,i){const s=t/Math.max(1,a);e.uReliefScale.value=.78+.1*$.smoothstep(s,.35,1.65),e.uMeshSegments.value=$.clamp(t*.32,12,i)}function Jr(e,t,a,i){e.surface.geometry=t,fn(e.surface.material.uniforms,a,i,t.parameters.widthSegments),e.clouds&&(e.clouds.geometry=t)}function Qr(e,t,a,i,s,r){e.root.position.copy(a),e.root.scale.setScalar(i),e.surface.rotation.y=$i(e.data,t.spinDays(e.data,s)),e.surface.material.uniforms.uSurfaceDetail.value=1,e.surface.material.uniforms.uOpacity.value=1,e.surface.material.uniforms.uAtmosphere.value=r.atmosphere?e.data.appearance.atmosphere:0,e.atmosphere&&(e.atmosphere.visible=r.atmosphere,e.atmosphere.material.uniforms.uOpacity.value=e.data.appearance.atmosphere),e.clouds&&(e.clouds.visible=r.weather,e.clouds.rotation.y=e.surface.rotation.y,e.clouds.material.uniforms.uOpacity.value=1);const o=e.data.appearance.rings;if(e.rings&&o){const n=t.settings.factor("naturalRings",t.mix,e.data.id);e.rings.visible=r.rings,e.rings.scale.setScalar(n),e.surface.material.uniforms.uRingBounds.value.set(o.innerRadius*n,o.outerRadius*n),e.surface.material.uniforms.uRingOpacity.value=r.rings?o.opacity:0}}function Xr(e){e.surface.material.dispose(),e.clouds?.material.dispose();for(const t of e.moons)t.mesh.material.dispose();e.atmosphere?.material.dispose(),e.orbit.geometry.dispose(),e.orbit.material.dispose(),e.rings?.geometry.dispose(),e.rings?.material.uniforms.uRingMap.value.dispose(),e.rings?.material.dispose()}const pn=60;function mn(e,t,a){const i=(e.freightDuty??={})[t]??=[],s=i.at(-1);if(s&&s.lane?.from===a?.from&&s.lane?.to===a?.to)return;s?.since===e.time&&i.pop(),i.push({since:e.time,...a&&{lane:a}});const r=e.time-2*pn;for(;i.length>1&&i[1].since<=r;)i.shift()}const mi={Armory:["WeaponsSystems"],Foundry:["Deflectors"],Assembler:["PlasmaModules","EnergyFieldModules","GateScramblers"]},hs=["EnergyShields","PlasmaModules"],fs=[...hs,"EnergyFieldModules"],gn=[...fs,"GateScramblers"],ps=["PlasmaModules"],yn=[...ps,"EnergyFieldModules"];function oe(e,t){return e!=="Assembler"?mi[e]:t?.foundryKineticShields?t.gateScramblers?mi.Assembler:t.energyBeamAbsorption?yn:ps:t?.gateScramblers?gn:t?.energyBeamAbsorption?fs:hs}const Aa={GateScramblers:["Deflectors","WeaponsSystems","Fissiles"],WeaponsSystems:["Fissiles","Volatiles"],Deflectors:["Metals","Crystals"],EnergyShields:["Deflectors","Fissiles"],EnergyFieldModules:["Deflectors","Crystals"],PlasmaModules:["WeaponsSystems","Crystals"]};function Fa(e,t,a){return e?.equipment?.[t]?.[a]??1}const vn=e=>e==="energy"?"EnergyFieldModules":"EnergyShields";function ms(e,t){if(t.foundryKineticShields&&e!=="energy")return[["Deflectors",1]];const a=vn(e);return Aa[a].map(i=>[i,Fa(t,a,i)])}const Kt=e=>Math.min(1,Math.max(0,e)),At=e=>{const t=Kt(e);return t*t*(3-2*t)},bn=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],la=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function ga(e,t,a,i,s){const r=Math.min(1.5,i*.15);if(!t||a<=0||a>=r)return;const o=s*a*(1-a/r)**3;for(let n=0;n<3;n++)e[n]+=t[n]*o}function gi(e,t,a){if(Array.isArray(t))return{center:t,radius:0,angle:0};const i=e.center(t.planetId,a),s=e.scaleAt(t.planetId);return{center:[i[0],t.height*s,i[2]],radius:t.radius*s,angle:t.angle,id:t.planetId}}function Ta(e,t,a,i,s){const r=gi(e,t,i),o=gi(e,a,s),n=o.center[0]-r.center[0],c=o.center[2]-r.center[2],l=Math.hypot(n,c),d=Math.atan2(c,n),u=Math.cos(d),f=Math.sin(d),m=la(r.angle,d),h=la(o.angle,d+Math.PI),g=(Math.sign(-f*r.center[0]+u*r.center[2])||1)*(.15+.055*Math.sin(r.angle+.7*o.angle)),v=l-r.radius-o.radius,y=L=>Math.min(.46,Math.max(.055,2.5*L/Math.max(1,l))),x=y(r.radius),b=y(o.radius),w=r.id===o.id,S=L=>[L.center[0]+L.radius*Math.cos(L.angle),L.center[1],L.center[2]+L.radius*Math.sin(L.angle)],M=S(r),I=S(o),R=[0,0,0],P=e.bodies.map(({id:L,radius:T})=>{const F=T*e.scaleAt(L),B=L?e.center(L,i):R,E=L?e.center(L,s):R,U=(et,Q)=>Math.hypot(et[0]-Q[0],et[2]-Q[2])-F,k=Math.max(.02,Math.min(F,.9*U(M,B),.9*U(I,E))),q=F+k,O=(Math.sqrt(q*q+8*F*F)-q)/2,_=Math.sqrt(Math.max(0,F*F-O*O)),H=l?Kt(((B[0]+E[0])*.5-r.center[0])*u/l+((B[2]+E[2])*.5-r.center[2])*f/l):.5,st=Math.sign(L===r.id?M[1]:L===o.id?I[1]:M[1]+(I[1]-M[1])*H)||1;return{id:L,r:F,edge:q,margin:k,tangent:O,height:_,sign:st}});function z(L,T){for(const{id:F,r:B,edge:E,margin:U,tangent:k,height:q,sign:O}of P){const _=F?e.center(F,T):R,H=L[0]-_[0],st=L[2]-_[2],et=H*H+st*st;if(et>=E*E)continue;const Q=Math.sqrt(et),rt=Q<=k?Math.sqrt(B*B-Q*Q):q*((E-Q)/(E-k))**2,yt=O*L[1],lt=Math.min(.18,rt*.25);if(yt>=rt+lt)continue;const ct=Math.max(0,yt),Wt=ct<=rt-lt?rt-ct:(rt+lt-ct)**2/(4*lt);L[1]+=O*(Wt-Math.min(0,yt)*At((E-Q)/U))}return L}function A(L,T){const F=Kt(T);if(w){const q=e.center(r.id,L),O=r.angle+la(o.angle,r.angle)*F,_=r.radius+(o.radius-r.radius)*F;return[q[0]+_*Math.cos(O),r.center[1]+(o.center[1]-r.center[1])*F,q[2]+_*Math.sin(O)]}const B=r.radius+v*F,E=4*g*v*F*(1-F),U=[r.center[0]+u*B-f*E,r.center[1]+(o.center[1]-r.center[1])*F,r.center[2]+f*B+u*E],k=F<x?r:F>1-b?o:void 0;if(k?.id){const q=1-At(k===r?F/x:(1-F)/b),O=(k===r?m:h)*q,_=U[0]-k.center[0],H=U[2]-k.center[2],st=e.center(k.id,L);U[0]=k.center[0]+_*Math.cos(O)-H*Math.sin(O)+(st[0]-k.center[0])*q,U[2]=k.center[2]+_*Math.sin(O)+H*Math.cos(O)+(st[2]-k.center[2])*q}return U}return{sample:A,clear:z,span:Math.hypot(n,o.center[1]-r.center[1],c)}}const xn=3;function Ke(e,t,a,i){if(!i)return t;for(const{planetId:s,mount:r,radius:o}of i){const n=e.center(s,a),c=e.scaleAt(s),l=(r?.radius??0)*c,d=r?.angle??0,u=n[0]+l*Math.cos(d),f=n[2]+l*Math.sin(d),m=Math.hypot(t[0]-u,t[2]-f),h=(o+xn)*c;if(m>=2*h)continue;const p=n[1]+(r?.height??0)*c,g=h*(1-(m/(2*h))**2)**2,v=Math.min(0,t[1]-p)*At(m/h-1);t[1]=Math.max(t[1],p+g+v)}return t}const K=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],j=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],V=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Mt=e=>Math.hypot(...e),X=e=>V(e,1/(Mt(e)||1)),Qt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ae=(e,t)=>Mt(e)>t?V(X(e),t):e,ca=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Me(e,t,a){const i=e.scaleAt(t.planetId);return K(e.center(t.planetId,a),[i*t.radius*Math.cos(t.angle),i*t.height,i*t.radius*Math.sin(t.angle)])}function yi(e,t,a,i){const r=V(j(e.center(t.planetId,a+.02),e.center(t.planetId,a-.02)),25);return K(r,V(i,e.scaleAt(t.planetId)))}function gs(e,t,a,i,s,r,o){const n=Array.isArray(t),c=n?t:Me(e,t,i),l=Me(e,a,s),d=n?r:yi(e,t,i,r),u=yi(e,a,s,o),f=s-i,m=Ta(e,a,t,s,i);return h=>{if(h>s)return Me(e,a,h);if(h<i&&!n)return Me(e,t,h);const p=Kt((h-i)/f),g=At(p),v=f*p*(1-p)**2,y=-f*p*p*(1-p),x=[0,0,0];for(let b=0;b<3;b++)x[b]=c[b]+(l[b]-c[b])*g+d[b]*v+u[b]*y;return m.clear(x,h)}}const ya=(e,t,a)=>e+(t-e)*a,ys=(e,t)=>{if(e.kind==="orbit")return{...e.berth,angle:e.berth.angle+(t-e.since)*e.rate};if(e.kind==="transfer")return e.to;const a=At((t-e.start)/(e.end-e.start)),i=Math.atan2(Math.sin(e.to.angle-e.from.angle),Math.cos(e.to.angle-e.from.angle));return{planetId:e.to.planetId,angle:e.from.angle+i*a,radius:ya(e.from.radius,e.to.radius,a),height:ya(e.from.height,e.to.height,a)}};function vs(e,t,a=He.idleRate){return{kind:"orbit",berth:{...e},since:t,rate:a}}function Zr(e,t,a,i=He){const s=Math.abs(Math.atan2(Math.sin(t.angle-e.angle),Math.cos(t.angle-e.angle)));return{kind:"local",from:e,to:t,start:a,end:a+i.dockingSeconds+s*e.radius/(i.cruiseSpeed/2)}}function wn(e,t){return{cruiseSpeed:e.cruiseSpeed*(t?.72:1),dockingSeconds:e.dockingSeconds*(t?.55:1)}}function We(e,t,a,i,s=wn(e.rulebook.traffic,e.rulebook.economy.parallelFreight).cruiseSpeed,r){let o=2*e.rulebook.traffic.liftSeconds;const n=e.point(t,i);for(let c=0;c<5;c++){const l=e.point(a,i+o);o=2*e.rulebook.traffic.liftSeconds+Math.hypot(n[0]-l[0],n[1]-l[1],n[2]-l[2])/s}return{kind:"transfer",from:t,to:a,start:i,end:i+o,...r}}function bs(e,t){const a=(r,o)=>{if(!t.avoidLasers?.length)return r;const n=r[1];if(Ke(e,r,o,t.avoidLasers),t.gateAperture){const c=Math.min(3,(t.end-t.start)/3),l=t.gateAperture==="to"?1:At((o-t.start)/c),d=t.gateAperture==="from"?1:At((t.end-o)/c);r[1]=ya(n,r[1],l*d)}return r};if(t.attackVelocity){const r=gs(e,t.from,t.to,t.start,t.end,t.departureVelocity??[0,0,0],t.attackVelocity);return o=>a(r(o),o)}const i=Ta(e,t.from,t.to,t.start,t.end),s=t.end-t.start;return r=>{const o=i.sample(r,At((r-t.start)/s));return ga(o,t.departureVelocity,r-t.start,s,e.scaleAt(t.from.planetId)),ga(o,t.arrivalVelocity,t.end-r,s,-e.scaleAt(t.to.planetId)),a(i.clear(o,r),r)}}const vi=new WeakMap;function ie(e,t,a){if(t.kind!=="transfer")return Ke(e,e.point(ys(t,a),a),a,t.avoidLasers);let i=vi.get(e);i||vi.set(e,i=new WeakMap);let s=i.get(t);return s||i.set(t,s=bs(e,t)),s(a)}const xs=(e,t,a=0,i=!1)=>({...e.berth(t,a),radius:e.ringRadius(t)*(i?Hi:1),height:.65});function Sn(e,t,a){e.installations.push(t);const i=t.kind==="Shipyard"?a.rulebook.combat.shipyard:a.rulebook.combat.producer;i&&(e.combat.emplacements[t.id]={integrity:i.integrity,nextShot:e.time})}function tl(e,t,a,i,s,r="player",o=a,n){const c={id:Xa(e,"base"),systemId:s.system.id,planetId:t,kind:a,owner:r,typeId:o,...n?.outerOrbit&&{outerOrbit:!0}};Sn(e,c,s),n&&(e.independentProducerId=c.id),tt(a)&&(c.factory={readyAt:e.time},e.yardBatches[c.id]=[]),a==="Shipyard"||a==="ShieldGenerator"?(a==="ShieldGenerator"&&(c.shield={powered:!1}),e.yardBatches[c.id]=[]):a==="Artillery"?c.battery={chargeSeconds:0,utilization:0}:a==="Gate"&&to(e,c,s);const l=!n&&es(i)&&e.industrialFactions.includes(r);if(l||Bt(a)||tt(a)){const d=tt(a)?oe(a,i.industry)[0]:Bt(a)?$t(a):"Metals";if(i.flow&&(c.ftlCargoIds=[]),e.returned[c.id]=0,l){const f=e.ships.find(m=>m.kind==="Cargo"&&m.owner===r&&m.systemFreight?.systemId===s.system.id);if(f)return c.ftlCargoId=f.id,c.ftlCargoIds=[f.id],c}const u=l||n?1:i.flow?.freightersPerProducer??1;for(let f=0;f<u;f++){const m=Xa(e,"freighter"),h=xs(s,t,2+f,c.outerOrbit);l&&mn(e,m),c.ftlCargoId??=m,c.ftlCargoIds?.push(m);const p=l?e.installations.filter(g=>g.owner===r&&g.systemId===s.system.id&&g.id!==e.independentProducerId):[];for(const g of p)g.ftlCargoId=m,g.ftlCargoIds=[m];eo(e,{id:m,systemId:s.system.id,kind:"Cargo",owner:c.owner,integrity:s.rulebook.civilianIntegrity.Cargo,mode:"ftl",...l&&{systemFreight:{systemId:s.system.id,portId:p[0].id}},originId:c.id,home:{systemId:s.system.id,berth:h},resource:d,capacity:l?i.ftlCargoCapacity:Ht(i,d,"ftl"),payload:0,stage:"docked",motion:vs(h,e.time,0)})}}return c}function Fe(e,t,a,i,s=!1,r=-1/0){const o=t/(2*i),n=a/(2*i);let c=1/0,l=-1/0,d=1/0,u=-1/0,f=-1/0,m=1/0;for(const[b,w,S]of e)c=Math.min(c,b-o*w),l=Math.max(l,b+o*w),d=Math.min(d,S-n*w),u=Math.max(u,S+n*w),f=Math.max(f,w),m=Math.min(m,w);const h=(c+l)/2,p=(d+u)/2,g=(f+m)/2,v=Math.max(r,(l-c)/(2*o),(u-d)/(2*n),f+(f-m)*.08+1e-5),y=(b,w)=>{const S=e.map(([I,R,P])=>[(I-b)*i/(v-R),(P-w)*i/(v-R)]);let M=1/0;for(let I=1;I<S.length;I++)for(let R=0;R<I;R++){const P=S[I][0]-S[R][0],z=S[I][1]-S[R][1];M=Math.min(M,P*P+z*z)}return Math.sqrt(M)},x={center:[h,g,p],distance:v-g,gap:y(h,p)};if(s){const b=Math.max(0,o*v-(l-c)/2),w=Math.max(0,n*v-(u-d)/2);for(const S of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const M=h+S*b,I=p+S*w,R=y(M,I);R>x.gap+1&&(x.center=[M,g,I],x.gap=R)}}return x}const bi=2*Math.PI,Mn=3,Rn=2;function In(e){const t=bi*e(),a=bi*e(),i=2*e()-1,s=Math.sqrt(1-i*i),r=Math.sin(t),o=Math.cos(t),n=Math.sin(a),c=Math.cos(a);return[[o*c-i*r*n,s*n,-r*c-i*o*n],[s*r,i,s*o],[o*n+i*r*c,-s*c,-r*n+i*o*c]]}function mt(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}const va=[[1,0,0],[0,1,0],[0,0,1]];function kn(e){return Math.min(Fe(e,760,570,1e3).gap,Fe(e,750,505,1120).gap,Fe(e,670,560,840).gap)}function ba(e,t,a=!0){const i=J(it("chart-planes/"+t)),s=[];for(let l=1;l<e.length;l++){const d=e[l];for(let u=0;u<l;u++){const f=e[u];s.push([d[0]-f[0],d[1]-f[1],d[2]-f[2]])}}s.sort((l,d)=>mt(l,l)-mt(d,d));let r=-1,o;const n=l=>{if(a&&!s.every(f=>{const m=mt(f,l[0]),h=mt(f,l[1]),p=mt(f,l[2]);return m*m+p*p>=Mn**2&&h*h+Math.min(m*m,p*p)>=Rn**2}))return;const d=e.map(f=>[mt(f,l[0]),mt(f,l[1]),mt(f,l[2])]),u=kn(d);u>r&&(r=u,o=l)};n(va);const c=e.length<=12?512:4096;for(let l=0;l<8192&&(l<c||!o);l++)n(In(i));for(const l of[.16,.08,.04,.02,.01])for(let d=0;o&&d<8;d++){const u=r;for(let f=0;f<3;f++)for(const m of[-1,1]){const h=(f+1)%3,p=(f+2)%3,g=o[h],v=o[p],y=Math.cos(l),x=m*Math.sin(l),b=[...o];b[h]=g.map((w,S)=>w*y+v[S]*x),b[p]=v.map((w,S)=>w*y-g[S]*x),n(b)}if(r===u)break}return o}function el(e,t){const a=ba(e,t);return a&&e.map(i=>[mt(i,a[0]),mt(i,a[1]),mt(i,a[2])])}function al(e){return ft(22,110,e)}function il(e){return 30*(e/.1)**.75}const sl=e=>1-.64*e;function Cn(e,t){return{visibility:ft(Math.max(30,.045*t),Math.max(90,.12*t),e),detail:ft(.5,1.1,e/t)}}const Pn=new D(0,1,0);class za{profile=ao();time=new io;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(t){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const a=(i,s,r)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],r),this.bodyReferences.set(this.subject(i,s),{family:i,radius:r})};for(const i of t)i.planets.forEach((s,r)=>{const o=kt(s);a("Planet",s.id,o);for(let n=0;n<Ia(s,r);n++)a("Moon",s.id+".moon."+(n+1),o*_i(s.appearance.seed,n))});this.updateShipScale()}updateShipScale(){const{Moon:t,Planet:a}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(t.near,t.far),this.smallestRadius.Planet*Math.min(a.near,a.far));for(const s in this.profile.overrides){const r=this.bodyReferences.get(s),o=this.profile.overrides[s].object;if(!r||!o)continue;const n=this.profile.objects[r.family];i=Math.min(i,r.radius*Math.min(o.near??n.near,o.far??n.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/Ki.Capital)}subject(t,a){return"view/"+this.namespace+"/"+t+"/"+a}object(t,a){const i=this.profile.objects[t],s=a&&this.profile.overrides[this.subject(t,a)]?.object,r=s?{...i,...s}:i,o=so(t,r.fallback);return o===r.fallback?r:{...r,fallback:o}}days(t,a,i){const s=this.time.hasIndividualClocks?this.subject(Za[t],i):void 0;return this.time.sample(t,a,s)/oo[t]}prepare(t,a,i){this.zoom=Ce(a),this.updateShipScale(),this.orbitalSpread=1-ft(Math.log(26),Math.log(320),Math.log(Math.max(1,a))),this.time.update(t,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(t,a=this.zoom,i){const s=this.profile.curves[t],r=Za[t],o=r&&i&&this.profile.overrides[this.subject(r,i)]?.curves?.[t];return Rt(o?{...s,...o}:s,a)}}class ol extends za{constructor(t){super(),this.main=t,this.profile=t.profile,this.namespace=t.namespace}main;object(t,a){const i=super.object(t,a);return{...i,far:i.near,minimum:0,threshold:0,fallback:"model"}}days(t,a,i){return this.main.days(t,a,i)}}function ua(e,t,a){const i=t.matrixWorldInverse.elements,s=-(i[2]*e.x+i[6]*e.y+i[10]*e.z+i[14]);return 2*Math.max(t.near,s)/(Math.max(1,a)*t.projectionMatrix.elements[5])}class An{constructor(t,a=new za){this.space=t,this.settings=a,this.orbitalRotation=new gt().setFromAxisAngle(Pn,t.system.plane.node),this.light=no(this.origin,ji(t.system.star.temperatureK)),this.baseOrbits=Ra(t.system);for(const i of t.system.planets)this.orbitSamples.set(i.id,{planet:i,day:NaN,x:0,z:0});t.system.planets.forEach((i,s)=>this.moons.set(i.id,Array.from({length:Ia(i,s)},(r,o)=>i.id+".moon."+(o+1)))),this.flightFrame={bodies:t.bodies,center:(i,s)=>{const r=this.orbitBearing(i,s*t.daysPerSecond),o=this.orbitRadius(i);return[r.x*o,0,r.z*o]},scaleAt:i=>i?this.attachmentScale(i):Rt(this.settings.object("Star",t.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new D;orbitalRotation;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Oe*this.settings.interstellarScale)}surveyCenter(){return new D(...this.space.system.position).multiplyScalar(Oe*this.settings.factor("systems",1))}updateCamera(t,a){this.camera=t,this.height=a,this.updateOrigin(),this.mix=Ce(t.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const t=16,a=this.surveyRadius/Math.cos(Math.PI/t),i=Math.max(ae(this.space.system),...this.space.system.planets.map(s=>{const r=this.settings.object("Planet",s.id),o=Math.max(this.settings.factor("naturalRings",0,s.id),this.settings.factor("naturalRings",1,s.id));return kt(s)*Math.max(r.near,r.far)*Math.max(1,(s.appearance.rings?.outerRadius??0)*o)}));this.surveyBounds.length=0;for(let s=0;s<t;s++){const r=2*Math.PI*s/t;this.surveyBounds.push({offset:this.orbitalOffset(a*Math.cos(r),a*Math.sin(r)).toArray(),radius:i})}}placeOrbits(t,a){const i=(l,d)=>a===void 0?Math.max(this.settings.factor(l,0,d),this.settings.factor(l,1,d)):this.settings.factor(l,a,d),s=(l,d)=>{const u=this.settings.object(l,d);return a===void 0?Math.max(u.near,u.far):Rt(u,a)};let o=ae(this.space.system)*s("Star",this.space.system.star.id),n=0,c=0;for(const l of this.space.system.planets){const d=i("orbits",l.id),u=i("naturalRings",l.id);n===0&&(o+=8*d);const f=s("Planet",l.id),m=kt(l)*f*Math.max(1,(l.appearance.rings?.outerRadius??0)*u),h=l.orbit.radiusAU,p=48*Math.log2(1+1.8*h)+210*h*t,g=Math.max(c+(p-n)*d,o+m+5*d);c=g,n=p,a!==void 0&&(this.orbits.set(l.id,g),this.planetScales.set(l.id,f),this.attachments.set(l.id,f),this.boundaryScale=g/this.baseOrbits.get(l.id)),o=g+m}return o}orbitRadius(t){return this.orbits.get(t)}get outerOrbitRadius(){const t=this.space.system.planets;return this.orbitRadius(t[t.length-1].id)}get outerOrbitPixels(){const t=this.camera?ua(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/t}get localTraffic(){const t=this.height*Math.min(1,this.camera?.aspect??1);return Cn(this.outerOrbitPixels,t)}flightDetailAt(t){const{detail:a,visibility:i}=this.localTraffic,s=t.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-a)*i*(1-ft(1,2,s))}orbitBearing(t,a){const i=this.orbitSamples.get(t),s=this.settings.days("planetOrbit",a,t);if(s!==i.day){const r=i.planet,o=Yi(r,s*Math.min(1,r.orbit.periodDays/40));i.day=s,i.x=Math.cos(o),i.z=Math.sin(o)}return i}centerDays(t,a){const i=this.orbitBearing(t,a),s=this.orbitRadius(t);return new D(i.x*s,0,i.z*s)}center(t,a){return this.centerDays(t,a*this.space.daysPerSecond)}spinDays(t,a){return this.settings.days("planetSpin",a,t.id)*Math.min(1,t.rotationHours/96)}orbitalOffset(t,a){return new D(t,0,a).applyQuaternion(this.orbitalRotation)}global(t){return t.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(t){return t.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(t,a,i,s,r){const o=this.camera?ua(i,this.camera,this.height):.01,n=this.camera?Ce(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(Ki,t),l=c?a*this.settings.shipScale:a,d=this.settings.object(t,s);return r&&(t==="Fighter"||t==="Capital")&&(d.fallback==="light"||d.fallback==="icon")&&(r={detail:r.detail,visibility:1,resolveHull:!0}),ti(d,l,n,o,r,c)}sizePlanet(t,a){const i=this.look("Planet",kt(t),a,t.id),s=i.radius/kt(t);return this.planetScales.set(t.id,s),this.attachments.set(t.id,s),i}planetScale(t){return this.planetScales.get(t)}ringMetrics(t,a,i,s=!1,r=0,o=Qi(a,s),n=!1,c){const l=this.space.planet(t),d=this.planetScale(t),u=this.space.ringRadius(t),f=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,t)),m=(kt(l)*f+.15)*d,h=Math.max(m,u*d),p=h*(n?Hi:1);this.attachments.set(t,h/u);const g=$i(l,this.spinDays(l,r*this.space.daysPerSecond))+ro(l,a),v=Math.cos(l.axialTilt),y=Math.sin(l.axialTilt),x=new D,b=new D,w=new D;let S=0,M=1/0;for(let k=0;k<o;k++){const q=g-uo(k),O=p*Math.cos(q);if(a==="Gate"?b.copy(lo(u,c)).multiplyScalar(h/u).applyQuaternion(this.orbitalRotation).add(i):b.set(O*v,O*y,-p*Math.sin(q)).add(i),!this.camera){x.copy(b);break}w.copy(b).project(this.camera);const _=Math.abs(w.z)>1?1/0:Math.max(Math.abs(w.x),Math.abs(w.y));if((k===0||_<M)&&(M=_,S=k,x.copy(b)),_<=1)break}const I=this.camera?Ce(this.camera.position.distanceTo(x)):this.mix,R=this.settings.object(a,t);let P=Math.min(1,Rt(R,I),Rt(this.settings.object("Planet",t),I),Rt(this.settings.object("Moon"),I));for(const k of this.moons.get(t)??[])P=Math.min(P,Rt(this.settings.object("Moon",k),I));const A=Math.min(co(l)*P,this.settings.smallestDisplayedBodyRadius)*ho(a,s),L=this.camera?ua(x,this.camera,this.height):.01,T=Math.max(28,2*R.minimum),F=ft(T,T*2,p/L),B=Math.min(R.threshold,Math.max(3,R.threshold*.25)),E=R.fallback==="icon"||R.fallback==="light"?R.threshold+(B-R.threshold)*F:R.threshold;return{look:ti({...R,near:1,far:1,threshold:E},A,I,L,void 0,!0),world:x,sector:S,scale:p/u,moduleScale:A/p,physicalRadius:A}}attachmentScale(t){return this.attachments.get(t)??1}capitalPoint(t,a,i){const s=this.space.center(a,i),r=this.space.ringRadius(a),o=this.space.rulebook.combat.capital.range,n=Math.hypot(t[0]-s[0],t[1]-s[1],t[2]-s[2]),c=ft(r+o,r+3*o,n);if(c>=1)return this.combatPoint(t,i);const l=this.near(t,a,i);return c>0?l.lerp(this.combatPoint(t,i),c):l}combatPoint(t,a){const i=this.space.system.planets;if(!i.length)return new D(...t);const s=i.map(c=>{const l=this.space.center(c.id,a);return Math.hypot(t[0]-l[0],t[1]-l[1],t[2]-l[2])}),r=Math.max(1e-6,Math.min(...s)),o=new D;let n=0;for(let c=0;c<i.length;c++){const l=1-ft(1,1.8,s[c]/r);l&&(o.addScaledVector(this.near(t,i[c].id,a),l),n+=l)}return o.multiplyScalar(1/n)}near(t,a,i){const s=this.space.center(a,i);return new D(t[0]-s[0],t[1]-s[1],t[2]-s[2]).multiplyScalar(this.attachmentScale(a)).add(this.center(a,i))}eventPoint(t,a){let i=this.eventPoints.get(t);if(!i||i.time!==a){const s=this.closestPlanet(t,a);i={time:a,planet:s,bearing:this.center(s,a).normalize(),offset:new D(...t).sub(new D(...this.space.center(s,a)))},this.eventPoints.set(t,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(t){if(t.kind!=="transfer")return i=>this.near(ie(this.space,t,i),t.kind==="orbit"?t.berth.planetId:t.to.planetId,i);const a=bs(this.flightFrame,t);return i=>new D(...a(i))}motion(t,a){return this.motionSampler(t)(a)}closestPlanet(t,a){let i=this.space.system.planets[0],s=1/0;for(const r of this.space.system.planets){const o=this.space.center(r.id,a),n=Math.hypot(t[0]-o[0],t[2]-o[2]);n<s&&(i=r,s=n)}return i.id}}class nl{constructor(t,a=new za){this.galaxy=t,this.settings=a;const i=/^1\.[0-6]\.\d+-strategic\d+$/.test(t.world.generator.version),s=t.world.systems.map(o=>o.position),r=i?ba(s,t.world.seed)??ba(s,t.world.seed,!1)??va:va;this.chartRight=new D(...r[0]),this.chartUp=new D(...r[1]),this.chartDown=new D(...r[2]),this.chartRotation=new gt().setFromRotationMatrix(new Ie().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),a.namespace=JSON.stringify([t.world.systems[0].id,t.world.seed]),a.setShipReferences(t.world.systems),this.systems=new Map([...t.systems].map(([o,n])=>[o,new An(n,a)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new D;galaxyBounds=[];fitChart=(t,a,i)=>{if(this.framed?.width===t&&this.framed.height===a&&this.framed.focal===i)return this.framed.view;let s=-1/0;const r=[...this.systems.values()].map(g=>{const v=g.surveyCenter(),y=v.dot(this.chartUp);return s=Math.max(s,y+g.surveyRadius*i/50),[v.dot(this.chartRight),y,v.dot(this.chartDown)]}),o=Math.min(50,Math.min(t,a)*.13),n=r.length>6,c=Fe(r,Math.max(1,t-2*o),Math.max(1,a-2*o),i,n,n?s:-1/0),[l,d,u]=c.center,f=this.chartRight.clone().multiplyScalar(l).addScaledVector(this.chartUp,d).addScaledVector(this.chartDown,u),m=Math.min(16,Math.max(10,c.gap-42)),h=n&&c.gap>=12?Math.max(5,(c.gap-m)/2):1/0,p={center:f.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:h};return this.framed={width:t,height:a,focal:i,view:p},p};measureFraming(){this.framed=void 0;const t=new D(1/0,1/0,1/0),a=new D(-1/0,-1/0,-1/0),i=[...this.systems.values()].map(s=>{s.measureSurvey();const r=s.surveyCenter();return t.min(r.clone().addScalar(-s.surveyRadius)),a.max(r.clone().addScalar(s.surveyRadius)),{center:r,radius:s.surveyRadius}});this.galaxyCenter.addVectors(t,a).multiplyScalar(.5),this.galaxyBounds.length=0;for(const s of i)this.galaxyBounds.push({offset:s.center.sub(this.galaxyCenter).toArray(),radius:s.radius})}system(t){return this.systems.get(t)}captureMapPoint(t,a){return this.mapPointAnchor(t,a).project}systemAtMapPoint(t,a){return this.mapPointAnchor(t,a).systemId}mapPointAnchor(t,a){const i=t.clone().divideScalar(this.settings.interstellarScale);let s,r=n=>n.copy(i).multiplyScalar(this.settings.interstellarScale),o=1/0;for(const n of this.systems.values()){const c=t.clone().sub(n.origin),l=c.lengthSq(),d=n.outerOrbitRadius**2;if(!(l>4*d)){l<=d&&l<o&&(o=l,s=n.space.system.id,r=u=>u.copy(n.origin).add(c));for(const u of n.space.system.planets){const f=n.centerDays(u.id,a).applyQuaternion(n.orbitalRotation),m=c.distanceToSquared(f);if(m>d||m>=o)continue;o=m,s=n.space.system.id;const h=c.clone().sub(f),p=f.normalize();r=g=>g.copy(n.origin).addScaledVector(p,n.orbitRadius(u.id)).add(h)}}}return{systemId:s,project:r}}prepare(t,a,i){this.settings.prepare(t,a,i);for(const s of this.systems.values())s.updateOrigin()}updateCamera(t,a){for(const i of this.systems.values())i.updateCamera(t,a)}}const Fn=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,Tn=`
#define FILTER_ORBITAL_SHADOWS
${ss}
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
}`;class rl{scene=new Wi;medium;triangle=new _t;gas;target=new qi(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Bi,minFilter:ee,magFilter:ee});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new Ie;lastProjection=new Ie;shadowTiles=new jo;warming=!1;lastTarget;layers=new Float32Array(4*dt);casters=new Float32Array(4*Jt*dt);casterTexture=new je(this.casters,Jt,dt,Ei,Vi);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*dt);dirty=!0;black=new at(197898);constructor(t){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:t},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(dt)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*dt)},uGasRadiance:{value:new Float32Array(4*dt)}},this.gas=new ot({vertexShader:Fn,fragmentShader:Tn,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new Ie},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new $s(0,0,0,0)},uFlashTint:{value:new at(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new vt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new ht(this.triangle,this.gas);a.frustumCulled=!1,this.scene.add(a)}setDetonation(t,a){const i=this.gas.uniforms.uFlashTint.value;a&&!i.equals(a)&&(i.copy(a),this.dirty=!0);const s=this.gas.uniforms.uDetonation.value;t&&!s.equals(t)?(s.copy(t),this.dirty=!0):!t&&s.w>0&&(s.w=0,this.dirty=!0)}setDustLanes(t){this.gas.uniforms.uDustLanes.value!==t&&(this.gas.uniforms.uDustLanes.value=t,this.dirty=!0)}setStars(t){this.stars=t.map(({position:a,frame:i})=>({position:a,frame:i,transmission:1})),this.medium.uGasStarCount.value=t.length,t.forEach(({data:a,star:i},s)=>{const r=i.luminosity,o=540*$.clamp(r**.32,.5,2.3),n=4*s;this.medium.uGasStars.value[n+3]=1/o;const{r:c,g:l,b:d}=i.color,u=.0057*$.clamp(r**.18,.62,1.65),f=it(a.id)/2**32;this.medium.uGasRadiance.value.set([u*c**1.65,u*l**1.65,u*d**1.65,f],n)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(t,a,i){const s=t.matrixWorld.elements,r=.5*a*t.projectionMatrix.elements[5];let o=!1;for(let n=0;n<this.stars.length;n++){const{frame:c,position:l}=this.stars[n],d=c.light,u=c.space.system.planets.length,f=s[12]-l.x,m=s[13]-l.y,h=s[14]-l.z,p=Math.max(t.near,Math.hypot(f,m,h)),g=f*s[8]+m*s[9]+h*s[10],v=d.uStarRadius.value,y=c.outerOrbitRadius*1.8+4*v;let x=0;if(g+y>t.near&&c.hazeTransmission>.001)for(let P=0;P<u;P++){const z=d.uPlanets.value[P];if(z.w<=0)continue;const A=Math.max(t.near,Math.hypot(z.x-s[12],z.y-s[13],z.z-s[14]));x=Math.max(x,2*r*z.w/A)}const b=2*r*c.outerOrbitRadius/p,S=(.22+.78*$.smoothstep(Math.abs(m)/p,.025,.4))*$.smoothstep(x,.65,3.5)*$.smoothstep(b,10,37),M=c.settings.orbitalSpread**2*$.smoothstep(x,4,14),I=Math.max(M,S),R=4*n;if(this.store(this.layers,R+3,I),!!I&&(o=!0,this.store(this.medium.uOrbitFill.value,n,.34+.66*M/I),this.store(this.layers,R,v),this.store(this.layers,R+1,y),this.store(this.layers,R+2,Math.max(.3,v*.22)),!!i))for(let P=0;P<Jt;P++){const z=d.uPlanets.value[P],A=4*(Jt*n+P);this.store(this.casters,A+3,P<u?z.w:0),!(P>=u||!z.w)&&(this.store(this.casters,A,z.x-l.x),this.store(this.casters,A+1,z.y-l.y),this.store(this.casters,A+2,z.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),o}store(t,a,i){const s=Math.fround(i);t[a]!==s&&(t[a]=s,t===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(t,a,i,s,r,o=!1,{width:n,height:c}=t.domElement){if(!s)return this.black;const l=this.updateOrbitalLight(a,c,r),d=r&&l,u=d||r&&this.warming,f=u?this.shadowTargets[i?1:0]:this.target,m=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),p=Math.min(1,(u?i?480:320:m)/Math.max(n,c)),g=Math.max(1,Math.round(n*p)),v=Math.max(1,Math.round(c*p));(f!==this.lastTarget||f.width!==g||f.height!==v)&&(f.setSize(g,v),this.lastTarget=f,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(g,v);const y=!this.lastView.equals(a.matrixWorld)||!this.lastProjection.equals(a.projectionMatrix);this.shadowTiles.update(a,c,this.stars,this.layers,d,this.dirty||y,o)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=d;const x=this.medium.uGasStars.value,b=a.matrixWorld.elements;for(let S=0;S<this.stars.length;S++){const M=this.stars[S],I=M.position,R=4*S,P=x[R+3];if(M.transmission!==M.frame.hazeTransmission){M.transmission=M.frame.hazeTransmission;for(let T=R;T<R+3;T++)this.medium.uGasRadiance.value[T]=this.fullRadiance[T]*M.transmission;this.dirty=!0}const z=Math.fround((I.x-b[12])*P),A=Math.fround((I.y-b[13])*P),L=Math.fround((I.z-b[14])*P);x[R]===z&&x[R+1]===A&&x[R+2]===L||(x[R]=z,x[R+1]=A,x[R+2]=L,this.dirty=!0)}const w=t.getRenderTarget();return(this.dirty||y)&&(this.gas.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.gas.uniforms.uReach.value=a.far,this.gas.uniforms.uDustTexelAngle.value=2/(v*a.projectionMatrix.elements[5]),this.lastView.copy(a.matrixWorld),this.lastProjection.copy(a.projectionMatrix),f.scissorTest&&f.scissor.set(0,0,1,1),t.setRenderTarget(f),t.render(this.scene,a),this.dirty=!1),t.setRenderTarget(w),f.texture}prepare(t,a){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const s of i)s.scissorTest=!0;try{this.background(t,a,!1,!0,!1),this.background(t,a,!1,!0,!0),this.background(t,a,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const s of i)s.scissorTest=!1,s.scissor.set(0,0,s.width,s.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const t of this.shadowTargets)t.dispose()}}const zn=`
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
}`,Ln=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,Dn=[.049,.055,.072,.057,.043,.026,.056,.08],On=4096;function ll(){return new Hs(1,384,192)}function xi(e){const t=new qi(e,e/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Gi,minFilter:Ma,magFilter:ee}),a=t.clone();return a.texture.format=Ni,{terrain:t,slopes:a}}const wi="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class cl{constructor(t,a,i=1024){this.inspectionRenderer=a,this.layers=Array.from({length:ra.length*2},()=>{const s=xi(i);return{base:s,uTerrain:{value:s.terrain.texture},uTerrainSlope:{value:s.slopes.texture}}}),this.geology=new ot({vertexShader:wi,fragmentShader:zn,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:t},uKind:{value:0},uVariant:{value:0}}}),this.quad=new ht(new Ui(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new ot({vertexShader:wi,fragmentShader:Ln,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new Wi;camera=new Ks;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(t,a,i,s,r=0,o=i.terrain.height){const n=s?i.slopes:i.terrain,c=t.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(a/2),this.geology.uniforms.uVariant.value=a%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=s?this.slopes:this.geology,n.scissorTest=o<n.height,n.scissor.set(0,r,n.width,o),t.setRenderTarget(n),n.texture.generateMipmaps=r+o>=n.height,t.render(this.scene,this.camera)}finally{n.texture.generateMipmaps=!0,t.setRenderTarget(c)}}compile(t){const a=t.getRenderTarget(),i=this.quad.material;try{const{base:s}=this.layers[0];for(const[r,o]of[[this.geology,s.terrain],[this.slopes,s.slopes]])this.quad.material=r,t.setRenderTarget(o),t.compile(this.scene,this.camera)}finally{this.quad.material=i,t.setRenderTarget(a)}}bake(t,a){for(const i of this.bakeLayers(t,a));}*bakeLayers(t,a){a||this.resetClose();const i=a&&this.layer(a);for(const[s,{base:r}]of this.layers.entries())i!==void 0&&i!==s||(this.paint(t,s,r,!1),this.paint(t,s,r,!0),this.resident.add(s),yield)}resetClose(){if(this.closeLayer>=0){const t=this.layers[this.closeLayer];t.uTerrain.value=t.base.terrain.texture,t.uTerrainSlope.value=t.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(t){return this.close??=xi(Math.min(On,t.capabilities.maxTextureSize))}*prepareRefinement(t){const a=this.closeMaps(t);for(const i of[a.terrain,a.slopes])t.initRenderTarget(i),yield}refine(t,a,i){const s=this.layer({kind:a,seed:i});this.closeLayer!==s&&(this.resetClose(),this.closeLayer=s);const r=this.closeMaps(t),o=this.layers[s];if(o.uTerrain.value===r.terrain.texture)return;const n=Math.min(64,r.terrain.height-this.row);this.paint(t,s,r,this.paintingSlopes,this.row,n),this.row+=n,!(this.row<r.terrain.height)&&(this.row=0,this.paintingSlopes&&(o.uTerrain.value=r.terrain.texture,o.uTerrainSlope.value=r.slopes.texture),this.paintingSlopes=!0)}layer(t){return ra.indexOf(t.kind)*2+(t.seed>>>4&1)}uniforms(t,a,i=!1){const s=ra.indexOf(t),r=this.layer({kind:t,seed:a});this.inspectionRenderer&&!this.resident.has(r)&&this.bake(this.inspectionRenderer,{kind:t,seed:a});const{uTerrain:o,uTerrainSlope:n}=this.layers[r];return{uKind:{value:s},uTerrain:o,uTerrainSlope:n,uMapFrame:{value:new D((a>>>8)/16777216,a&1?1:-1,((a>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:Dn[s]*(i?1.38:.87+.26*((a>>>3)%127)/126)}}}dispose(){for(const{base:t}of this.layers)t.terrain.dispose(),t.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function ul(){const t=new Uint8Array(524288),a=J(36682),i=[4,8,16,32],s=[.52,.27,.14,.07],r=l=>l*l*(3-2*l),o=i.map(l=>Float32Array.from({length:l**3},a));function n(l,d,u,f){const m=i[f],h=o[f],p=Math.floor(l),g=Math.floor(d),v=Math.floor(u),y=r(l-p),x=r(d-g),b=r(u-v);let w=0;for(let S=0;S<2;S++)for(let M=0;M<2;M++)for(let I=0;I<2;I++)w+=h[(p+I&m-1)+m*((g+M&m-1)+m*(v+S&m-1))]*(I?y:1-y)*(M?x:1-x)*(S?b:1-b);return w}for(let l=0;l<64;l++)for(let d=0;d<64;d++)for(let u=0;u<64;u++){let f=0,m=0;for(let p=0;p<4;p++){const g=i[p]/64,v=s[p],y=n(u*g,d*g,l*g,p);f+=v*y,m+=v*(1-Math.abs(2*y-1))}const h=2*(u+64*(d+64*l));t[h]=Math.round(255*f),t[h+1]=Math.round(255*m)}const c=new Ys(t,64,64,64);return c.format=Ni,c.wrapS=c.wrapT=c.wrapR=Gi,c.magFilter=ee,c.minFilter=Ma,c.generateMipmaps=!0,c.needsUpdate=!0,c}function xa(e){return Array.isArray(e)?`[${e.map(xa).join(",")}]`:e&&typeof e=="object"?`{${Object.entries(e).filter(([,t])=>t!==void 0).sort(([t],[a])=>t.localeCompare(a)).map(([t,a])=>`${JSON.stringify(t)}:${xa(a)}`).join(",")}}`:JSON.stringify(e)}function En(e){let t=2166136261;for(const a of xa(e))t=Math.imul(t^a.charCodeAt(0),16777619);return`fnv1a-${(t>>>0).toString(16).padStart(8,"0")}`}const C=St().finite().gt(0).max(1e8),Nt=St().finite().min(0).max(1e8),ws=N({Metals:Nt,Volatiles:Nt,Fissiles:Nt.optional(),Crystals:Nt.optional()}).strict(),G=N({cost:ws,seconds:C}).strict(),Te=N({integrity:C,range:C,damage:Nt,interval:C}).strict(),wa=Te.extend({speed:C,baseDamageVsFighters:Nt.optional()}),ze=Ca().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),Vn=N({behavior:Lt(Fo),resource:Lt(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:Y("laser").nullable(),local:G,ftl:G,capitalType:ze}).strict(),Bn=N({behavior:Lt(["Fighter","Capital","Cargo","Constructor"]),capabilities:To(Ca()).min(1),weapon:Lt(["laser","plasma"]).nullable(),combat:wa.optional(),recipe:G.optional(),integrity:C.optional()}).strict(),Wn=N({version:Ca().min(1),fixedStep:Y(.05),astronomyDaysPerSecond:C,resources:Lt(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:N({fighterCap:St().int().min(0).max(256),capitalCap:St().int().min(1).max(32),capitalAtFighterCap:pt().optional(),capitalCommissioning:N({volatiles:C,windowSeconds:C}).strict().optional(),automaticGateDefense:pt().optional(),singleSiteOrbits:Y(!0).optional(),orbitalBuilderTravel:Y(!0).optional(),shareInterstellarOutput:pt().optional(),industry:N({recipeUpgrades:si([Y(!0),Y("substitutions")]).optional(),foundryKineticShields:Y(!0).optional(),energyShieldRefit:Y(!0).optional(),gateScramblers:Y(!0).optional(),equipment:Bo.optional(),cycleSeconds:C,stockLimit:C.int(),moduleReserve:C.int().max(32).optional(),shieldCapacity:C,fissileBreachCharges:C.int().optional(),shieldRechargeSeconds:C.optional(),shieldRepairSeconds:C.optional(),energyBeamAbsorption:C.max(1).optional(),kineticShieldRadius:C.optional(),breachSeconds:C}).strict().refine(e=>e.shieldRechargeSeconds===void 0!=(e.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:N({rangeFraction:C.lt(1),passageSeconds:C.optional(),multiFrontRadiusLy:N({three:C,four:C}).strict().optional(),crystalsPerSecond:C,capacity:C}).strict().optional(),artillery:N({rangeLy:C,multiFrontRangeLy:C,interval:C,supportCycleSeconds:C.optional(),capitalMissileInterval:C.optional(),capitalSalvo:N({rounds:St().int().min(2),spacing:C,damageScale:C,flightScale:C}).strict().optional(),damage:C,shipDamage:C.optional(),fireControl:pt().optional(),travelFactor:C,localFlightSeconds:C.optional(),fighterScreenRange:C.optional(),defenseHits:si([Y(1),Y(2)]).optional(),capitalSiegeFlight:N({baseSeconds:C,speed:C}).strict().optional(),structureDefense:N({lockSeconds:C,burstSeconds:C}).strict().optional(),reloadProducers:N({Fissiles:C,Volatiles:St().nonnegative()}).strict().optional()}).strict().refine(e=>!e.capitalSalvo||e.capitalSalvo.spacing<=(e.capitalMissileInterval??e.supportCycleSeconds??e.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:C.optional(),yardDamageControl:N({quietSeconds:C,halfLifeSeconds:C}).strict().optional(),defendAgainstCapitalShips:pt().optional(),reserveLocalOutput:pt().optional(),continuousCapitalSupply:pt().optional(),parallelFreight:pt().optional(),streamLocalFleetSupply:pt().optional(),materialDrivenFighters:pt().optional(),requireFactoryMinerals:pt().optional(),productionCosts:Vo.optional(),fighter:G,capital:G,construction:N({Mine:G,Refinery:G,Shipyard:G,Extractor:G.optional(),Artillery:G.optional(),Harvester:G.optional(),ShieldGenerator:G.optional(),Gate:G.optional(),Armory:G.optional(),Foundry:G.optional(),Assembler:G.optional()}).strict(),ftlConstruction:N({Mine:G,Refinery:G,Shipyard:G,Extractor:G.optional(),Artillery:G.optional(),Harvester:G.optional(),ShieldGenerator:G.optional(),Gate:G.optional(),Armory:G.optional(),Foundry:G.optional(),Assembler:G.optional()}).strict(),ftl:N({minimumSeconds:C,secondsPerLightYear:C,launchSeconds:C,departureSeconds:C,arrivalSeconds:C,approachSeconds:C}).strict(),ftlCargoCapacity:C,cargoCapacity:C,extractionPerSecond:ws,unloadingSeconds:Nt,installationSeconds:C,flow:N({freightersPerProducer:St().int().min(1).max(32),localDispatchSeconds:C,freightDispatchSeconds:C,freightCorridorSeconds:C,assaultDispatchSeconds:C,supplyBufferShips:St().int().min(1).max(32)}).strict().optional()}).strict(),combat:N({fighter:wa,capital:wa,shipyard:Te,producer:Te.optional(),turret:Te.optional()}).strict(),traffic:N({cruiseSpeed:C,liftSeconds:C,dockingSeconds:C,idleRate:C,fighterRate:C,maneuverPace:C.optional()}).strict(),civilianIntegrity:N({Cargo:C,Constructor:C,shuttle:C.optional()}).strict(),additionalUnits:ii(ze,Bn),additionalStructures:ii(ze,Vn),capitalType:ze,behavior:N({production:Y("committed-civil-defense-capital-fighter"),supply:Lt(["local-first-single-remote-source","local-first-shared-streams"]),offensive:Lt(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:Y("continuous").optional(),builderGateRouting:Y("shortcuts").optional(),trackCapitalArrivals:Y(!0).optional(),capitalTargeting:Y("fighters-first").optional(),finishDamagedFighters:Y(!0).optional(),siegeFighterThreshold:St().int().nonnegative().optional(),targeting:Lt(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:Y("one-sequential-queue-per-faction"),terminal:Y("none")}).strict()}).strict(),qn="ht-m9.4",Un={version:qn,fixedStep:.05,astronomyDaysPerSecond:ka,resources:"Metals+Volatiles",economy:Co,combat:ko,traffic:{...He,maneuverPace:Io},civilianIntegrity:{Cargo:da.Cargo.integrity,Constructor:da.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function Ye(e){if(e&&typeof e=="object"){for(const t of Object.values(e))Ye(t);Object.freeze(e)}return e}function Gn(e=Un){const t=e&&typeof e=="object"?{...e}:e;t&&typeof t=="object"&&delete t.fingerprint;const a=Wn.safeParse(t);if(!a.success)throw new Error(`Invalid ruleset: ${a.error.issues.map(o=>`${o.path.join(".")}: ${o.message}`).join("; ")}`);const i=a.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Artillery||!o.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Harvester||!o.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const s=Je(i),r=qe(i);for(const o of Object.keys(i.additionalUnits))if(o in da)throw new Error(`additionalUnits.${o}: duplicate ID`);for(const o of Object.keys(i.additionalStructures))if(o in Xi)throw new Error(`additionalStructures.${o}: duplicate ID`);for(const[o,n]of Object.entries(s)){if((n.behavior==="Capital"?["local","ftl",n.weapon??"laser","siege"]:n.behavior==="Fighter"?["local",n.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!n.capabilities.includes(l)))throw new Error(`units.${o}: missing required capabilities`);if((n.behavior==="Capital"||n.behavior==="Fighter")&&(!n.combat||!n.recipe||!n.weapon))throw new Error(`units.${o}: combat settings and recipe required`);if(n.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${o}: no supported behavior for these capabilities`)}if(s[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[o,n]of Object.entries(r)){if(n.behavior==="Shipyard"&&n.weapon!=="laser"||n.behavior!=="Shipyard"&&n.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${o}.weapon: weapon incompatible with behavior`);if(s[n.capitalType]?.behavior!=="Capital")throw new Error(`structures.${o}.capitalType: reference does not exist`);if(n.resource!==(n.behavior==="Mine"?"Metals":n.behavior==="Refinery"?"Volatiles":n.behavior==="Extractor"?"Fissiles":n.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${o}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const o of Object.values(s))o.behavior==="Capital"&&o.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,o.combat.range));return Ye({...i,fingerprint:En(i)})}const Si=new WeakMap,Mi=new WeakMap;function dl(e,t,a){return t==="Cargo"&&a==="local"?e.civilianIntegrity.shuttle??e.civilianIntegrity.Cargo:e.civilianIntegrity[t]}function Je(e){const t=Si.get(e);if(t)return t;const a={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:e.combat.fighter,recipe:e.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",e.economy.industry?"laser":"plasma","siege"],weapon:e.economy.industry?"laser":"plasma",combat:e.combat.capital,recipe:e.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Constructor},...e.additionalUnits};return Object.isFrozen(e)&&(Ye(a),Si.set(e,a)),a}function qe(e){const t=Mi.get(e);if(t)return t;const a={...Object.fromEntries(Object.entries(Xi).filter(([i])=>e.economy.construction[i]&&e.economy.ftlConstruction[i]).map(([i,s])=>[i,{...s,weapon:i==="Shipyard"||e.combat.producer?"laser":null,behavior:i,local:e.economy.construction[i],ftl:e.economy.ftlConstruction[i],capitalType:e.capitalType}])),...e.additionalStructures};return Object.isFrozen(e)&&(Ye(a),Mi.set(e,a)),a}const hl={resources:Ao,weapons:Po},jt=Gn();class Nn{constructor(t,a=ka,i=jt){this.system=t,this.daysPerSecond=a,this.rulebook=i,this.radii=Ra(t),this.planetsById=new Map(t.planets.map(s=>[s.id,s]));for(const s of t.planets)this.centers.set(s.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:ae(t)+.8},...t.planets.map(s=>({id:s.id,radius:this.envelope(s.id)+.5}))],this.cruiseHeight=Math.max(ae(t)+6,...t.planets.map(s=>this.envelope(s.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(t){return 1}planet(t){return this.planetsById.get(t)}envelope(t){const a=this.planet(t);return kt(a)*Math.max(1.15,a.appearance.rings?.outerRadius??1)}ringRadius(t){return this.envelope(t)+1.35}installationSeconds(t,a){const{economy:i,traffic:s}=this.rulebook;return i.orbitalBuilderTravel&&Qi(a)===3?fo(i.installationSeconds,this.ringRadius(t),s.cruiseSpeed):i.installationSeconds}center(t,a){const i=this.centers.get(t);let s=i.time.indexOf(a);if(s<0){const r=Yi(this.planet(t),a*this.daysPerSecond),o=this.radii.get(t);s=i.next,i.next=(s+1)%i.time.length,i.time[s]=a,i.x[s]=Math.cos(r)*o,i.z[s]=Math.sin(r)*o}return[i.x[s],0,i.z[s]]}berth(t,a=0){return{planetId:t,angle:a*Math.PI/4,radius:this.ringRadius(t)+1.55,height:.9}}point(t,a){const i=this.center(t.planetId,a);return[i[0]+Math.cos(t.angle)*t.radius,t.height,i[2]+Math.sin(t.angle)*t.radius]}orient(t){const a=po(t[0],t[2],this.system.plane),{tilt:i,node:s}=this.system.plane;return[a[0]+t[1]*Math.sin(i)*Math.sin(s),a[1]+t[1]*Math.cos(i),a[2]+t[1]*Math.sin(i)*Math.cos(s)]}}class jn{constructor(t,a=ka,i=jt){this.world=t,this.rulebook=i,this.systems=new Map(t.systems.map(s=>[s.id,new Nn(s,a,i)]))}world;rulebook;gateState;systems;local(t){const a=this.systems.get(t);if(!a)throw new Error("Destination system unavailable.");return a}center(t){return this.local(t).system.position.map(a=>a*Oe)}global(t,a){const i=this.local(t).orient(a),s=this.center(t);return i.map((r,o)=>r+s[o])}unorient(t,a){const i=this.local(t);return[[1,0,0],[0,1,0],[0,0,1]].map(s=>i.orient(s).reduce((r,o,n)=>r+o*a[n],0))}boundary(t){const a=this.local(t),i=Ra(a.system);return Math.max(...a.system.planets.map(s=>i.get(s.id)+a.envelope(s.id)))+18}}const Ss=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),_n=(e,t)=>{const a=Ss(e,t)||1;return[(t[0]-e[0])/a,(t[1]-e[1])/a,(t[2]-e[2])/a]},Le=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a];function $n(e,t){const a=e.slice(1).map((n,c)=>Ss(e[c],n)),i=a.map((n,c)=>_n(e[c],e[c+1])),s=e.map((n,c)=>c===0||c===e.length-1?0:Math.max(0,Math.min(a[c-1]*.25,a[c]*.25,t(c)*.8))),r=a.reduce((n,c)=>n+c,0);function o(n){let c=Kt(n)*r;for(let l=0;l<a.length;l++){const d=a[l]-c,u=s[l+1];if(u>0&&Math.abs(d)<=u){const f=(u-d)/(2*u),m=e[l+1];return Le(Le(m,i[l],-u*(1-f)**2),i[l+1],u*f*f)}if(c<=a[l])return Le(e[l],i[l],c);c-=a[l]}return e[e.length-1]}return{total:r,headings:i,sample:o}}const wt=.17;function fl(e){return e.ftlEnd-wt*(e.ftlEnd-e.ftlStart)}function Hn(e,t,a){const i=(1-wt*(t+a)/2)/(1-wt),s=(r,o)=>{const n=r/wt;return o*r+(i-o)*wt*n**3*(1-.5*n)};return e<=wt?s(e,t):e>=1-wt?1-s(1-e,a):s(wt,t)+i*(e-wt)}function Kn(e,t,a,i,s){const r=$n(i,s),o=e.ftlEnd-e.ftlStart,n=r.total/o,c=(f,m,h,p,g)=>{const v=Ta(f.plane,m,f.gate,h,p),y=Math.abs(p-h),x=Math.min(v.span*.65,n*y*.175),b=f.unorient(g),w=2*x/y,S=f===a&&e.attackVelocity?gs(f.plane,f.gate,m,p,h,[-b[0]*w,-b[1]*w,-b[2]*w],e.attackVelocity):void 0;return{speed:w,sample(M){const I=L=>f.global(Ke(f.plane,L,M,e.avoidLasers?.[f===t?e.fromSystemId:e.toSystemId]));if(S)return I(S(M));const R=Kt((M-h)/(p-h)),P=R*R,z=Le(f.gate,b,(P-1)*x);if(P>=.92)return I(v.clear(z,M));const A=v.sample(M,P);return f===t&&ga(A,e.departureVelocity,M-h,y,f.plane.scaleAt(m.planetId)),P<=.42?I(v.clear(A,M)):I(v.clear(bn(A,z,At((P-.42)/.5)),M))}}},l=c(t,e.from,e.start,e.ftlStart,r.headings[0]),d=r.headings.at(-1),u=c(a,e.to,e.end,e.ftlEnd,[-d[0],-d[1],-d[2]]);return f=>f<e.ftlStart?l.sample(Math.max(e.start,f)):f>=e.ftlEnd?u.sample(f):r.sample(Hn((f-e.ftlStart)/o,l.speed/n,u.speed/n))}const Ms=2.65,Rs=e=>$.smoothstep(e,.06,.9),Ue=24,Sa=new Float32Array((Ue+1)*6);for(let e=0;e<=Ue;e++){const t=1-e/Ue,a=[Ms*t,Rs(t),(.082+.13*Math.sin(Math.PI*t**.75))*(1-.74*t)];Sa.set(a,e*6),Sa.set(a,e*6+3)}function Yn(e){const t=new ot({uniforms:{tint:{value:e},power:{value:0},phase:{value:0},wakeDirection:{value:new D}},transparent:!0,blending:Vt,depthWrite:!1,side:_e,toneMapped:!1,vertexShader:`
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
      }`}),a=new Ui(1,1,1,Ue);a.setAttribute("jetProfile",new ke(Sa,3));const i=new ht(a,t);return i.frustumCulled=!1,i.visible=!1,i}const Ct={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function pl(e,t){const a=$.smoothstep(t,e.start,e.ftlStart),i=$.smoothstep(t,e.ftlStart,Math.min(e.ftlStart+2,e.ftlEnd)),s=1-$.smoothstep(t,e.ftlEnd,e.end);return a*(1-.4*i)*s}function ml(e,t,a,i=e.ftlEnd,s){const{ftlStart:r,ftlEnd:o,approachStart:n}=e,c=Math.min(n,o+Ct.arrivalFadeSeconds);if(t<=r||t>=c)return[];const l=1-$.smoothstep(t,o,c),d=Math.min(t,i);if(d<=r)return[];const u=(o-r)/(Ct.samples-1);if(u<=0)return[];const f=p=>{const g=t-p,v=Math.max(0,1-g/Ct.trailSeconds)**1.5,y=.17*Math.exp(-g/(2*Ct.trailSeconds));return l*(v+(1-v)*y)},m=p=>{const g=a(p);return{position:g,strength:f(p)*(s?.(p,g)??1)}},h=[m(d)];for(let p=Math.min(Ct.samples-2,Math.ceil((d-r)/u)-1);p>=0;p--){const g=r+p*u;h.push(m(g))}return h}const De=14,Gt=Ct.samples+De;class gl{root=new le;texture;glow;core;plume;geometry=new _t;material=new Js({vertexColors:!0,transparent:!0,opacity:.85,blending:Vt,depthWrite:!1,side:_e,toneMapped:!1});trail;positions=new Float32Array(Gt*6);colors=new Float32Array(Gt*6);tint;color;backward=new D;jetTurn=new gt;jetCourse=new gt;hullAft=new D;sternOffset=new D;inverse=new gt;courseRight=new D;courseUp=new D;previousSide=new D;join=new D;side=new D;nozzle=new D;edge=new D;sampleColor=new at;centers=Array.from({length:Gt},()=>new D);strengths=new Float64Array(Gt);constructor(t){this.color=t,this.tint=new at(t),this.plume=Yn(this.tint);const a=64,i=new Uint8Array(a*a*4);for(let o=0;o<a;o++)for(let n=0;n<a;n++){const c=Math.hypot((n+.5)/a*2-1,(o+.5)/a*2-1),l=(o*a+n)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new je(i,a,a),this.texture.magFilter=this.texture.minFilter=ee,this.texture.needsUpdate=!0,this.material.map=this.texture;const s=new Float32Array(Gt*4);for(let o=0;o<Gt;o++)s.set([0,.5,1,.5],o*4);this.geometry.setAttribute("uv",new ke(s,2)),this.glow=new Ya(new Ja({map:this.texture,color:t,transparent:!0,depthWrite:!1,blending:Vt,toneMapped:!1})),this.core=new Ya(new Ja({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:Vt,toneMapped:!1})),this.geometry.setAttribute("position",new ke(this.positions,3)),this.geometry.setAttribute("color",new ke(this.colors,3));const r=[];for(let o=0;o<Gt-1;o++)r.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);this.geometry.setIndex(r),this.trail=new ht(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(t){this.color!==t&&(this.color=t,this.tint.set(t),this.glow.material.color.copy(this.tint))}update(t,a,i,s,r,o=1,n=1/0,c,l=0,d=!0,u=a[0]?.position??t,f=1){const m=i.matrixWorldInverse.elements,h=2/(Math.max(1,s)*i.projectionMatrix.elements[5]),p=R=>Math.max(i.near,-(m[2]*R.x+m[6]*R.y+m[10]*R.z+m[14]))*h;this.glow.position.copy(t),this.core.position.copy(t);const g=p(t),v=c&&Number.isFinite(n)?$.smoothstep(n,1,20):0,y=Number.isFinite(n)?g*n:0;if(r*=f,this.material.opacity=.85*f,this.plume.visible=v*r*o>.001,this.plume.visible&&c){this.plume.position.copy(t),this.plume.quaternion.copy(c),this.plume.scale.setScalar(y*o);const R=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),R.copy(this.hullAft),d&&a.length>1&&(this.backward.subVectors(a[1].position,a[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),R.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=v*Math.min(1,r*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(g*Math.min(o*Ct.glowPixels,2.5+n*1.15)),this.core.scale.setScalar(g*Math.min(o*Ct.corePixels,1.8+n*.45)),this.glow.material.opacity=r,this.core.material.opacity=r,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=r>.001,this.trail.visible=a.length>1&&f>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(t,u),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let x=0;const b=this.plume.visible?y*o*Ms:0,w=d&&c?Math.max(y*3.2,b*1.2):0,S=(R,P,z)=>{const A=this.centers[x].copy(R);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),A.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):A.add(this.sternOffset),z<w){const L=b>0?Rs(z/b):0;this.join.copy(t).addScaledVector(this.hullAft,z*(1-L)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,z*L),A.lerp(this.join,1-$.smoothstep(z,b,w))}this.strengths[x++]=P};let M=0,I=1;this.backward.copy(this.hullAft);for(let R=0;R<a.length;R++){const P=a[R],z=a[R+1],A=z?P.position.distanceTo(z.position):0;if(A>1e-12&&this.backward.subVectors(z.position,P.position).divideScalar(A),S(P.position,P.strength,M),z&&A>0&&w>0)for(;I<=De&&w*I/De<=M+A;){const L=w*I++/De,T=(L-M)/A;T>0&&T<1&&(this.nozzle.lerpVectors(P.position,z.position,T),S(this.nozzle,$.lerp(P.strength,z.strength,T),L))}M+=A}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let R=0;R<x;R++){const P=this.centers[R],z=this.strengths[R];this.backward.subVectors(this.centers[Math.min(x-1,R+1)],this.centers[Math.max(0,R-1)]).normalize(),this.side.subVectors(this.trail.position,P).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const A=d&&y>0?P.distanceTo(t)/y:1/0,L=y*.032*v/(1+A/8);this.side.multiplyScalar((p(P)*Ct.trailPixels+L)*2.7*o*(.12+z*.88));const T=v*.82*Math.exp(-A/2);this.sampleColor.copy(this.tint).multiplyScalar(z*(1-T));for(let F=0;F<2;F++){const B=(R*2+F)*3;this.edge.subVectors(P,this.trail.position).addScaledVector(this.side,F?1:-1).toArray(this.positions,B),this.sampleColor.toArray(this.colors,B)}}this.geometry.setDrawRange(0,(x-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const Qe=e=>e==="Fighter"||e==="Capital";function Jn(e,t){return!!t.industry?.recipeUpgrades&&!e.turret&&!e.subFtl&&(tt(e.kind)||e.kind==="Shipyard")}const Ri=new WeakMap;function de(e,t){let a=t&&Ri.get(t);t&&!a&&Ri.set(t,a=new Map);const i=a?.get(e);if(i)return i;const s={output:e,inputs:Aa[e].map(r=>[r,Fa(t,e,r)])};return a?.set(e,s),s}function Ge(e,t){return{output:e,inputs:zo.filter(a=>(t.cost[a]??0)>0).map(a=>[a,t.cost[a]])}}function Ft(e,t){const a=tt(e.kind)?oe(e.kind,t):[],i=e.recipeUpgrades?.learned;if(!i?.length)return a;const s=i.map(r=>r.output).filter(r=>!Qe(r)&&!a.includes(r));return s.length?[...new Set([...a,...s])]:a}function Is(e,t,a){return(tt(e.kind)&&oe(e.kind,a).includes(t)?[de(t,a)]:[]).concat(e.recipeUpgrades?.learned.filter(s=>s.output===t)??[])}function Qn(e,t,a=t.capital){return[...e.kind==="Shipyard"?[Ge("Fighter",t.fighter),Ge("Capital",a)]:tt(e.kind)?oe(e.kind,t.industry).map(s=>de(s,t.industry)):[],...e.recipeUpgrades?.learned??[]]}const Xn={Foundry:["EnergyFieldModules"],Armory:["PlasmaModules"],Assembler:["Deflectors","WeaponsSystems"],Shipyard:["WeaponsSystems","Deflectors"]},Zn={Foundry:["Metals","Crystals","Volatiles"],Armory:["Fissiles","Volatiles","Metals"],Assembler:["Crystals","Metals","Volatiles","Fissiles"],Shipyard:["Metals","Volatiles"]},Ii=e=>e.output+"/"+e.inputs.map(([t,a])=>t+a).join("/"),ks=e=>e.output+"/"+e.inputs.map(([t])=>t).sort().join("/");function La(e,t){for(let a=e.length-1;a>0;a--){const i=Math.floor(t()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e}function tr(e,t,a,i,s){const r=[],o=Qe(e.output);for(const[n,c]of e.inputs)if(!(bt(n)||c<2))for(const l of Zn[t]){if(l===n)continue;const d=(a.extractionPerSecond[l]??0)/(a.extractionPerSecond[n]??0);if(!(d>0&&Number.isFinite(d)))continue;const u=o?.075+i()*.055:.23+i()*.15,f=new Map(e.inputs),m=o?1.2:1.25,h=o&&Wo(a.productionCosts)>1?1e-9:0,p=o?Math.max(1,Math.floor((f.get(l)??0)*.15)):1/0,g=Math.min(c-1,Math.floor(p/(m*d)+h),Math.max(1,Math.round(c*u)));g<1||(f.set(n,c-g),f.set(l,(f.get(l)??0)+Math.ceil((g*m+(s?c*.17:0))*d-h)),r.push({output:e.output,inputs:[...f]}))}return La(r,i)}function er(e,t,a,i){const s=[],r=Pt(t).filter(n=>(t.extractionPerSecond[n]??0)>0&&!e.inputs.some(([c])=>c===n));for(const[n,c]of e.inputs){const l=t.extractionPerSecond[n]??0;if(!(bt(n)||l<=0))for(const d of r){let u=c;if(Qe(e.output)){const p=Math.floor(c*.15);u=p?Math.min(p,Math.max(1,Math.round(c*(.08+a()*.055)))):c/10}const f=(i?1.45:1.25)+a()*.1,m=Math.ceil(u/l*t.extractionPerSecond[d]*f),h=e.inputs.map(p=>p[0]!==n?p:u===c?[d,m]:[n,c-u]);u<c&&h.push([d,m]),s.push({output:e.output,inputs:h})}}const o=new Set;return La(s,a).filter(n=>{const c=ks(n);return o.has(c)?!1:(o.add(c),!0)})}const ki=new WeakMap;function yl(e,t,a,i=a.capital){if(!Jn(t,a))return;const s=t.kind,r=t.recipeUpgrades?.learned??[],o=[e,t.id,t.planetId,s,...r.map(m=>m.id)].join("/"),n=ki.get(t);if(n?.key===o&&n.rules===a&&n.capital===i)return n.value;const c=J(it([e,t.planetId,t.id,s,"tooling"].join("/"))),l=2+Math.floor(c()*3)/2;let d;if(s==="Shipyard"){const m=5+Math.floor(c()*3);d=Ge("Fighter",a.fighter).inputs.map(([h,p])=>[h,Math.ceil(p*m)])}else if(s==="Assembler"){const m=c()<.5?"Deflectors":"WeaponsSystems";d=[["Crystals",Math.ceil(Fa(a.industry,"PlasmaModules","Crystals")*l)],[m,1]]}else d=de(oe(s,a.industry)[0],a.industry).inputs.map(([m,h])=>[m,Math.ceil(h*l)]);const u=[];if(r.length<2){const m=J(it(o)),h=Qn(t,a,i).filter(M=>!("id"in M)),p=a.industry?.recipeUpgrades==="substitutions",g=p?ks:Ii,v=new Set(r.map(g)),y=(M,I)=>La(M.map(R=>(p?er(R,a,m,I):tr(R,s,a,m,I)).filter(z=>!v.has(g(z)))),m),x=y(h,!1),b=r.length?y(Xn[s].map(M=>de(M,a.industry)),!0):[],w=[],S=M=>{const I=M.shift(),R=I?.shift();I?.length&&M.push(I),R&&w.push(R)};for(b.length&&(S(b),S(x),S(b));w.length<3&&x.length;)S(x);for(const M of w)u.push({...M,id:"recipe-"+it(o+"/"+Ii(M)).toString(36)})}const f={price:d,offers:u};return ki.set(t,{rules:a,capital:i,key:o,value:f}),f}function se(e,t){return Math.max(0,(e.price.find(([a])=>a===t)?.[1]??0)-(e.paid[t]??0))}function Cs(e,t,a,i){if(a.length<2)return a[0];const s=new Map;function r(l){const d=s.get(l);if(d)return d;let u=0,f=0,m=1/0;for(const y of e.yardBatches[t.id]??[])y.resource===l&&(u+=y.amount);const h=[],p=new Map;for(const y of e.ships)if(!(y.kind!=="Cargo"||y.resource!==l&&!y.freightLots?.some(x=>x.resource===l)||!y.assignment||y.assignment.kind==="recover"||y.owner!==t.owner&&y.assignment.kind!=="trade")&&!(y.stage==="returning"||y.stage==="docked")){if(y.assignment.yardId!==t.id){const x=p.get(y.originId);x?x.add(y.assignment.yardId):p.set(y.originId,new Set([y.assignment.yardId]));continue}if(y.stage==="outbound"||y.stage==="unloading"){const x=y.journey?.end??(y.motion.kind==="orbit"?e.time:y.motion.end);h.push({at:Math.max(0,x-e.time),units:mo(y,l)})}}h.sort((y,x)=>y.at-x.at);const g=i.industry?.cycleSeconds??25;for(const y of e.installations){if(y.owner!==t.owner&&y.id!==e.independentProducerId)continue;const x=bt(l)?Ft(y,i.industry).includes(l)?1/g:0:Bt(y.kind)&&$t(y.kind)===l?i.extractionPerSecond[l]??0:0;if(!x)continue;const b=nt(e,y.systemId,t.systemId,t.owner);if(!b&&!y.ftlCargoId)continue;const w=y.id===t.id?0:b?i.flow?.localDispatchSeconds??1:i.ftl.minimumSeconds+(i.flow?.freightDispatchSeconds??0),S=x/(1+(p.get(y.id)?.size??0));f+=b?S:S*g/(g+w),m=Math.min(m,w)}const v={stock:u,shipments:h,rate:f,lead:m};return s.set(l,v),v}function o(l){let d=!0,u=0,f=0,m=0;for(const[h,p]of l.inputs){const{stock:g,shipments:v,rate:y,lead:x}=r(h);let b=Math.max(0,p-g);b>1e-8&&(d=!1);let w=b<1e-8?0:y?x+b/y:1/0;for(const S of v)b=Math.max(0,b-S.units),w=Math.min(w,b<1e-8?S.at:y?Math.max(S.at,x+b/y):1/0);Number.isFinite(w)?f=Math.max(f,w):u+=b/p,m=Math.max(m,p/Math.max(.001,g+(i.industry?.cycleSeconds??25)*y))}return[d?0:1,u,f,m]}let n=a[0],c=o(n);for(const l of a.slice(1)){const d=o(l),u=d.findIndex((f,m)=>Math.abs(f-c[m])>1e-8);u>=0&&d[u]<c[u]&&(n=l,c=d)}return n}function ar(e,t,a,i,s){const r=t.recipeUpgrades?.learned.filter(n=>n.output===a);if(!r?.length)return i;const o=Cs(e,t,[Ge(a,i),...r],s);return{seconds:i.seconds,cost:{Metals:0,Volatiles:0,...Object.fromEntries(o.inputs)}}}function Xe(e,t,a,i){return t.recipeUpgrades?.learned.length?Cs(e,t,Is(t,a,i.industry),i):de(a,i.industry)}const Ze=(e,t)=>Math.hypot(...e.map((a,i)=>a-t[i])),Da=(e,t,a)=>a.minimumSeconds+Ze(e,t)*a.secondsPerLightYear,ir=(e,t,a)=>a.launchSeconds+a.departureSeconds+Da(e,t,a)+a.arrivalSeconds+a.approachSeconds;class sr{envelopes=[];detours=[];edges;constructor(t){for(const a of t.systems.keys()){const i=t.center(a),s=t.boundary(a);this.envelopes.push({center:i,radius:s})}}clear(t,a){const i=a[0]-t[0],s=a[1]-t[1],r=a[2]-t[2],o=Math.max(1e-9,i*i+s*s+r*r);for(const{center:n,radius:c}of this.envelopes){const l=Kt(((n[0]-t[0])*i+(n[1]-t[1])*s+(n[2]-t[2])*r)/o),d=c-1e-6,u=t[0]+i*l-n[0];if(Math.abs(u)>=d)continue;const f=t[1]+s*l-n[1];if(Math.abs(f)>=d)continue;const m=t[2]+r*l-n[2];if(!(Math.abs(m)>=d)&&!(Math.hypot(u,f,m)>=d))return!1}return!0}route(t,a){if(this.clear(t,a))return[t,a];if(!this.edges){for(const{center:l,radius:d}of this.envelopes)for(let u=0;u<3;u++)for(const f of[-1,1]){const m=[...l];m[u]+=f*d*1.8,this.detours.push(m)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[t,a,...this.detours],s=this.detours.length,r=this.edges,o=new Float64Array(i.length).fill(1/0),n=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(o[0]=0;;){let l=-1;for(let u=0;u<i.length;u++)!c[u]&&(l<0||o[u]<o[l])&&(l=u);if(l<0||!Number.isFinite(o[l]))break;if(l===1){const u=[];for(let f=1;f>=0;f=n[f])u.unshift(i[f]);return u}c[l]=1;const d=i[l];for(let u=0;u<i.length;u++){if(c[u])continue;const f=i[u],m=o[l]+Math.hypot(d[0]-f[0],d[1]-f[1],d[2]-f[2]);if(m<o[u]){if(l>=2&&u>=2){const h=(l-2)*s+(u-2);if(r[h]===0&&(r[h]=this.clear(d,f)?1:-1),r[h]<0)continue}else if(!this.clear(d,f))continue;o[u]=m,n[u]=l}}}throw new Error("No open FTL corridor to the destination.")}}const Ci=new WeakMap;function or(e,t,a){let i=Ci.get(e);i||(i={graph:new sr(e),corridors:new Map},Ci.set(e,i));const{graph:s,corridors:r}=i,o=JSON.stringify([t,a]),n=r.get(o);if(n)return n;const c=e.center(t),l=e.center(a),d=(h,p)=>{const g=e.unorient(h,p),v=Math.hypot(...g),y=e.boundary(h)+15;return g.map(x=>x/v*y)},u=d(t,l.map((h,p)=>h-c[p])),f=d(a,c.map((h,p)=>h-l[p])),m={exit:u,entry:f,distanceLightYears:Ze(c,l)/Oe,route:s.route(e.global(t,u),e.global(a,f))};return r.set(o,m),m}function nr(e,t,a,i,s,r,o,n,c=e.rulebook.traffic.cruiseSpeed){const l=go(e.gateState,t,a,o,{from:i,to:s});if(l?.length)return rr(e,l,i,s,r,n,!1,c)}function rr(e,t,a,i,s,r,o=!1,n=e.rulebook.traffic.cruiseSpeed){const c=t[0].pair.mouths[t[0].side].systemId,l=t[t.length-1],d=l.pair.mouths[1-l.side].systemId,u=[];let f=a,m=s;for(const{pair:g,side:v}of t){const y=g.mouths[v],x=We(e.local(y.systemId),f,y.berth,m,n,u.length?void 0:{departureVelocity:r});o&&ei(f,y.berth)&&(x.end=m+e.rulebook.fixedStep),x.gateAperture=u.length?"both":"to",u.push({systemId:y.systemId,motion:x}),f=g.mouths[1-v].berth,m=x.end}const h=We(e.local(d),f,i,m,n);o&&ei(f,i)&&(h.end=m+e.rulebook.fixedStep),h.gateAperture="from",u.push({systemId:d,motion:h});const p=u[0].motion;return{fromSystemId:c,toSystemId:d,from:a,to:i,gateLegs:u,start:s,launchEnd:s,ftlStart:p.end,ftlEnd:h.start,approachStart:h.start,end:h.end,exit:e.local(c).point(p.to,p.end),entry:e.local(d).point(f,h.start),route:[],distanceLightYears:0}}function lr(e,t,a,i,s,r,o,n,c){const l=!c?.directFtl&&nr(e,t,a,i,s,r,c?.traveler,n,c?.cruiseSpeed);if(l)return l;const d=or(e,t,a),u=r+o.launchSeconds,f=u+o.departureSeconds,m=f+Da(e.local(t).system.position,e.local(a).system.position,o),h=m+o.arrivalSeconds;return{fromSystemId:t,toSystemId:a,from:i,to:s,exit:[...d.exit],entry:[...d.entry],route:d.route.map(p=>[...p]),start:r,launchEnd:u,ftlStart:f,ftlEnd:m,approachStart:h,end:h+o.approachSeconds,distanceLightYears:d.distanceLightYears,...n&&{departureVelocity:n}}}function Ps(e,t){return e.gateLegs?.find(a=>t<a.motion.end)??e.gateLegs?.at(-1)}function vl(e,t){return e.gateLegs?t<e.approachStart?"departing":"approaching":t<e.launchEnd?"launching":t<e.ftlStart?"departing":t<e.ftlEnd?"ftl":t<e.approachStart?"arriving":"approaching"}const cr=(e,t)=>Math.min(...[...e.systems.keys()].map(a=>Ze(t,e.center(a))-e.boundary(a))),Pi=new WeakMap;function ur(e,t,a){const i=Ps(t,a);if(i)return e.global(i.systemId,ie(e.local(i.systemId),i.motion,a));let s=Pi.get(e);s||Pi.set(e,s=new WeakMap);let r=s.get(t);if(!r){const o=(n,c)=>({plane:e.local(n),gate:c,global:l=>e.global(n,l),unorient:l=>e.unorient(n,l)});r=Kn(t,o(t.fromSystemId,t.exit),o(t.toSystemId,t.entry),t.route,n=>cr(e,t.route[n])),s.set(t,r)}return r(a)}function As(e,t,a,i){const s=t.rulebook.economy;if(s.industry&&tt(a.kind)&&e.industrialFactions.includes(a.owner)){const r=a.recipeUpgrades?.order,o=Ft(a,s.industry).flatMap(n=>Is(a,n,s.industry)).map(n=>(n.inputs.find(([c])=>c===i)?.[1]??0)*s.industry.stockLimit);return Math.max(r?se(r,i):0,...o)}return a.kind==="Shipyard"&&e.industrialFactions.includes(a.owner)?Math.max(Ht(s,i,"local"),Ht(s,i,"ftl")):a.battery&&s.artillery&&!yo(a.owner)&&(i==="Fissiles"||i==="Volatiles")?Lo(s,s.artillery.interval)[i]:0}function dr(e,t,a,i){const s=As(e,t,a,i);if(s===0)return 0;const r=e.yardBatches[a.id]?.find(o=>o.sourceId===e.independentProducerId&&o.resource===i);return Math.max(0,s-(r?.amount??0))}function bl(e,t,a,i,s){const{home:r,resource:o}=a,n=t.rulebook.economy,c=Z(n.extractionPerSecond,o)>0?1/0:e.returned[a.originId]??0;if(c<=W)return;const l=(p,g)=>t.global(p,t.local(p).center(g,e.time)),d=l(r.systemId,r.berth.planetId),u=[];for(const p of e.installations){const g=i.get(p.id),v=dr(e,t,p,o),y=g?.fighterStock&&!p.recipeUpgrades?.order&&!p.factory&&fe(e,p.id),x=y?Math.max(0,Z(y.cost,o)-g.available[o]-g.inbound[o]):g?Zt(g,o):v,b=nt(e,r.systemId,p.systemId,a.owner),w=Math.min(c,v,x,Ht(n,o,b?"local":"ftl"));if(w<=W)continue;const S=Ze(d,l(p.systemId,p.planetId));!b&&!s.canServe(a,p)||u.push({base:p,yard:g,amount:w,local:b,distance:S})}if(u.sort((p,g)=>p.distance-g.distance||p.base.id.localeCompare(g.base.id)),!n.industry)return u[0];const f=u.filter(p=>p.local),m=f.length?f:u,h=m.findIndex(p=>p.base.id===a.lastTradeReceiver);return m[h+1]??m[0]}function Ne(e,t,a,i){return e.installations.filter(s=>s.owner===a.owner&&nt(e,s.systemId,a.systemId,s.owner)&&s.id!==e.independentProducerId&&he(e,t,s,i))}function hr(e,t){const a=Z(e.extractionPerSecond,t);return e.flow?Math.min(a,Ht(e,t,"local")/e.flow.localDispatchSeconds):e.cargoCapacity>0?a:0}const Ai=new WeakMap;function fr(e,t,a,i,s,r,o){const n=hr(t,i);if(!r||!t.shareInterstellarOutput||!o)return r*n;let c=Ai.get(s);if(!c){c=new Map;for(const l of Object.values(e.imports)){const d=s.get(l.yardId);d&&Yt(d,l.resource)>W&&c.set(l.sourceId,(c.get(l.sourceId)??0)+1)}Ai.set(s,c)}return c.size?Ne(e,t,a,i).reduce((l,d)=>l+n*o/(o+(c.get(d.id)??0)),0):r*n}function pr(e,t,a,i,s,r=Ne(e,t,a,i).length){if(!r)return!0;if(!t.flow)return!1;let o=0,n=0;for(const l of s.values()){if(l.yard.owner!==a.owner||!nt(e,l.yard.systemId,a.systemId,a.owner)||Yt(l,i)<=W)continue;n++;const d=l.yard.recipeUpgrades?.order;if(d&&t.industry&&(o+=se(d,i)/t.industry.cycleSeconds),l.yard.kind==="Shipyard"&&l.yard.factory&&t.industry&&(o+=Di(e,l.yard,i,t)),t.industry&&tt(l.yard.kind)){o+=Di(e,l.yard,i,t);continue}if(l.yard.kind==="ShieldGenerator"&&t.shield){i==="Crystals"&&(o+=t.shield.crystalsPerSecond);continue}const u=!t.productionCosts&&e.capitalRequests[l.yard.id]?e.jobs.find(m=>m.yardId===l.yard.id&&m.kind==="Capital"&&["building","waiting"].includes(m.status)):fe(e,l.yard.id),f=l.capitalOrder?.recipe;u?.kind==="Fighter"&&l.fighterFlow>0?o+=Z(u.cost,i)*l.fighterFlow:f?o+=Z(f.cost,i)/f.seconds:o+=u?Z(u.cost,i)/u.duration:Z(t.fighter.cost,i)/t.fighter.seconds}return fr(e,t,a,i,s,r,n)+W<o}const Fi=(e,t)=>e.ftlCargoIds?e.ftlCargoIds.includes(t.id):e.ftlCargoId===t.id;function he(e,t,a,i){return Bt(a.kind)&&$t(a.kind)===i&&(Z(t.extractionPerSecond,i)>0||(e.returned[a.id]??0)>W)}class mr{constructor(t,a,i){this.s=t,this.rules=a,this.galaxy=i}s;rules;galaxy;lastGates;reachable=new Map;producers=[];options=new WeakMap;refreshGates(){const t=vo(this.s);this.lastGates!==t&&(this.lastGates=t,this.reachable.clear(),this.options=new WeakMap)}canServe(t,a){if(t.home.systemId===a.systemId)return!0;this.refreshGates();const i=`${t.originId}:${a.id}`;let s=this.reachable.get(i);if(s===void 0){try{const r=xs(this.galaxy.local(a.systemId),a.planetId,2);lr(this.galaxy,t.home.systemId,a.systemId,t.home.berth,r,0,this.rules.ftl,void 0,{traveler:t.owner}),s=!0}catch{s=!1}this.reachable.set(i,s)}return s}update(t,a){if(this.refreshGates(),this.rules.flow)return this.updateStreams(t,a);const i=this.s,s=this.rules,r=new Map(a.filter(c=>c.mode==="ftl").map(c=>[c.originId,c])),o=new Map(i.installations.map(c=>[c.id,c])),n=(c,l,d)=>{const u=c&&o.get(c.originId);return!!(c&&c.capacity>W&&u&&u.ftlCargoId===c.id&&u.owner===l.yard.owner&&!nt(i,u.systemId,l.yard.systemId,u.owner)&&u.id!==i.independentProducerId&&he(i,s,u,d)&&this.canServe(c,l.yard))};for(const[c,l]of Object.entries(i.imports)){const d=t.get(l.yardId),u=l.resource;(!d||Yt(d,u)<=W||Ne(i,s,d.yard,u).length||!n(r.get(l.sourceId),d,u))&&delete i.imports[c]}for(const c of t.values())for(const l of Pt(this.rules)){const d=Xt(c.yard.id,l);if(i.imports[d]||Zt(c,l)<=W||Ne(i,s,c.yard,l).length)continue;const u=[...r.values()].filter(h=>n(h,c,l)),f=h=>{const p=b=>ir(this.galaxy.local(h.home.systemId).system.position,this.galaxy.local(b).system.position,s.ftl),g=Z(s.extractionPerSecond,l),v=b=>g>0?b/g:0;let y=h.journey?Math.max(0,h.journey.end-i.time):0;if(h.assignment&&h.destination&&!h.journey){const b=h.stage==="docking"&&h.motion.kind!=="orbit"?h.motion.end-i.time:0,w=h.assignment.kind==="supply"?Math.max(0,h.assignment.amount-h.payload-(i.returned[h.originId]??0)):0;y=Math.max(b,v(w))+p(h.destination.systemId)}for(const b of Object.values(i.imports))if(b.sourceId===h.originId){const w=t.get(b.yardId),S=Math.min(h.capacity,Zt(w,l));S>W&&(y+=p(w.yard.systemId)+v(S))}const x=[...t.values()].filter(b=>nt(i,b.yard.systemId,h.home.systemId,h.owner)&&b.yard.owner===h.owner).reduce((b,w)=>b+Zt(w,l),0);return Math.max(0,y)+p(c.yard.systemId)+v(Math.max(0,x+Math.min(h.capacity,Zt(c,l))-(i.returned[h.originId]??0)))},m=u.map(h=>[h,f(h)]).sort((h,p)=>h[1]-p[1])[0]?.[0];m&&(i.imports[d]={yardId:c.yard.id,resource:l,sourceId:m.originId,ticket:++i.routeSequence})}return r}refreshProducers(t){let a=0,i=!1;for(const s of this.s.installations){if(!Bt(s.kind))continue;const r=$t(s.kind);if(s.id===this.s.independentProducerId||!he(this.s,this.rules,s,r))continue;let o;if(s.ftlCargoIds)for(const c of s.ftlCargoIds){const l=t.get(c);if(l&&(l.originId===s.id||l.systemFreight?.systemId===s.systemId)){o=l;break}}else if(s.ftlCargoId){const c=t.get(s.ftlCargoId);c&&(c.originId===s.id||c.systemFreight?.systemId===s.systemId)&&(o=c)}const n=this.producers[a];(n?.site!==s||n.id!==s.id||n.owner!==s.owner||n.system!==s.systemId||n.resource!==r||n.hull!==o)&&(this.producers[a]={site:s,id:s.id,owner:s.owner,system:s.systemId,resource:r,hull:o},i=!0),a++}(i||a!==this.producers.length)&&(this.options=new WeakMap),this.producers.length=a}streamOptions(t,a){let i=this.options.get(t);i||(i={},this.options.set(t,i));const s=i[a];if(s?.system===t.systemId&&s.owner===t.owner)return s;let r=0;const o=[];for(const d of this.producers)d.owner!==t.owner||d.resource!==a||(nt(this.s,d.system,t.systemId,d.owner)?r++:d.hull&&this.canServe(d.hull,t)&&o.push(d.site));const n=this.galaxy.local(t.systemId).system.position,c=d=>Da(this.galaxy.local(d.systemId).system.position,n,this.rules.ftl);o.sort((d,u)=>c(d)-c(u)||d.id.localeCompare(u.id));const l={owner:t.owner,system:t.systemId,locals:r,remote:o};return i[a]=l,l}updateStreams(t,a){const i=new Set,s=new Map;for(const r of a)r.mode==="ftl"&&r.capacity>W&&s.set(r.id,r);this.refreshProducers(s);for(const r of t.values())for(const o of Pt(this.rules)){if(Yt(r,o)<=W)continue;const{locals:n,remote:c}=this.streamOptions(r.yard,o);!c.length||!pr(this.s,this.rules,r.yard,o,t,n)||c.forEach((l,d)=>{const u=Xt(r.yard.id,o)+(d?`:${l.id}`:"");i.add(u),this.s.imports[u]?.sourceId!==l.id&&(this.s.imports[u]={yardId:r.yard.id,resource:o,sourceId:l.id,ticket:++this.s.routeSequence})})}for(const r of Object.keys(this.s.imports))i.has(r)||delete this.s.imports[r];return s}}const Ti=new WeakMap;function gr(e,t,a,i){let s=Ti.get(e);if(!s||s.world!==t||s.rules!==a||s.book!==i){const r=i??(a===jt.economy?jt:{...jt,economy:a}),o=new jn(t,r.astronomyDaysPerSecond,r);o.gateState=e,s={world:t,rules:a,book:i,galaxy:o,routes:new mr(e,a,o)},Ti.set(e,s)}return s}function zt(e,t,a){const i=e.get(t);i?i.push(a):e.set(t,[a])}function yr(e,t,a,i){const{galaxy:s,routes:r}=gr(e,t,a,i),o=new Map,n=new Map,c=new Map,l=new Set,d=new Map;for(const h of e.installations){if(h.ftlCargoId&&zt(d,h.ftlCargoId,h),tt(h.kind)||h.factory){l.add(h.id);for(const g of Ft(h,a.industry))zt(o,g,h);continue}if(!Bt(h.kind))continue;const p=$t(h.kind);l.add(h.id),he(e,a,h,p)&&zt(o,p,h)}for(const h of Ee(e)){if(h.systemFreight){for(const v of d.get(h.id)??[])zt(n,v.id,h);for(const v of h.systemFreight.deliveries??[])zt(c,Xt(v.yardId,v.resource),h);continue}else(h.mode==="ftl"||h.originId===e.independentProducerId)&&zt(n,h.originId,h);if(h.payload<=W||!h.assignment||h.assignment.kind==="recover")continue;const p=h.stage==="outbound"||h.stage==="unloading",g=(h.stage==="loading"||h.stage==="docking")&&l.has(h.originId);if(p||g){zt(c,Xt(h.assignment.yardId,h.resource),h);for(const v of h.freightLots??[])zt(c,Xt(h.assignment.yardId,v.resource),h)}}function u(h,p,g){const v=!!p.ftlCargoId&&(n.get(p.id)??[]).some(b=>b.systemFreight&&b.capacity>W&&b.owner===h.owner&&r.canServe(b,h));if(bt(g))return!Pr(p,g,a.industry)||p.subFtl||!Ft(h,a.industry).includes(g)||h.owner!==p.owner?!1:v||nt(e,h.systemId,p.systemId,h.owner)||(n.get(h.id)??[]).some(b=>Fi(h,b)&&r.canServe(b,p));if(!he(e,a,h,g))return!1;const y=h.id===e.independentProducerId;if(y){if(As(e,s,p,g)<=W)return!1}else if(h.owner!==p.owner)return!1;if(!y&&p.kind==="Artillery")return g==="Fissiles"||g==="Volatiles"&&a.artillery?.reloadProducers?.Volatiles!==0;const x=nt(e,h.systemId,p.systemId,h.owner);return x&&!y?Ht(a,g,"local")>W:y&&Ht(a,g,x?"local":"ftl")<=W?!1:!y&&v?!0:n.get(h.id)?.some(b=>b.owner!==h.owner||!b.systemFreight&&b.resource!==g||!y&&(b.capacity<=W||!Fi(h,b))||b.stage==="returning"&&b.returningViaGate&&!b.journey&&!nt(e,b.systemId,b.home.systemId,b.owner)?!1:x||r.canServe(b,p))??!1}function f(h,p){return o.get(p)?.find(g=>u(g,h,p))}function m(h,p){const g=Yt(h,p);return g<=W||h.yard.shield?.standby||f(h.yard,p)||c.get(Xt(h.yard.id,p))?.some(x=>x.owner!==h.yard.owner&&x.assignment?.kind!=="trade"?!1:x.systemFreight?!!x.systemFreight.deliveries?.some(b=>b.yardId===h.yard.id&&b.resource===p&&b.amount>W):Es(e,a,h.yard,x,h.capitalOrder?.id)?x.stage==="outbound"||x.stage==="unloading"?!0:nt(e,x.home.systemId,h.yard.systemId,x.owner)||x.mode==="ftl"&&r.canServe(x,h.yard):!1)?0:g}return{canSupply:u,supplier:f,shortage:m}}function vr(e,t,a){const i=t.rulebook.economy,s=Dr(e,i,t.rulebook),r=yr(e,t.world,i,t.rulebook),o=a.map(u=>{const f=u.factory??={readyAt:e.time},m={};f.orders=m;const h=Vs(e,u.id),p={...h},g=s.get(u.id);if(u.recipeUpgrades?.learned.length)for(const v of Ft(u,i.industry))h[v]=Math.max(0,h[v]-g.total[v]);f.active&&h[f.active]++;for(const v of Zi)p[v]+=g.inbound[v];return{site:u,orders:m,stock:h,inputs:p,work:+!!f.active,suppliers:new Map}}),n=new Map;for(const u of o)for(const f of Ft(u.site,i.industry)){const m=n.get(f);m?m.push(u):n.set(f,[u])}const c=(u,f,m)=>{if(!bt(u))return;const h=n.get(u)?.find(p=>p.site.id===f);h&&(h.stock[u]+=m)};for(const u of e.installations)for(const f of u.freightStore??[])c(f.resource,f.sourceId,f.amount);for(const u of Ee(e)){u.assignment?.exportFeeder&&c(u.resource,u.originId,u.payload);for(const f of u.systemFreight?.pickups??[])c(f.resource,f.sourceId,-f.amount)}for(const u of Ee(e))if(!(u.assignment?.exportFeeder||!bt(u.resource)&&!u.freightLots?.some(m=>bt(m.resource))||(u.assignment&&s.get(u.assignment.yardId))?.yard.owner===u.owner)&&!(u.returningViaGate&&!u.journey&&!nt(e,u.systemId,u.home.systemId,u.owner)))for(const m of[{resource:u.resource,sourceId:u.originId,amount:u.payload},...u.freightLots??[]]){if(!bt(m.resource)||m.amount<=W)continue;const h=n.get(m.resource)?.find(p=>p.site.id===m.sourceId&&p.site.owner===u.owner);h&&(h.stock[m.resource]+=m.amount)}function l(u,f){return u.suppliers.has(f)||u.suppliers.set(f,!!r.supplier(u.site,f)),u.suppliers.get(f)}function d(u,f,m){const h=n.get(f)?.filter(g=>r.canSupply(g.site,u,f));if(!h?.length)return;const p=g=>Number(nt(e,g.site.systemId,u.systemId,g.site.owner));h.sort((g,v)=>p(v)-p(g));for(const g of h){const v=Math.min(m,Math.floor(g.stock[f]+W));if(m-=v,g.stock[f]-=v,!m)return}for(let g=0;g<m;g++){const[v]=h.map(x=>{const b=Xe(e,x.site,f,i),w=b.inputs.filter(([S,M])=>x.inputs[S]<M-W);return{w:x,recipe:b,blocked:w.filter(([S])=>!l(x,S)).length,missing:w.length}}).sort((x,b)=>x.blocked-b.blocked||x.missing-b.missing||p(b.w)-p(x.w)||x.w.work-b.w.work),y=v.w;y.orders[f]=(y.orders[f]??0)+1,y.work++;for(const[x,b]of v.recipe.inputs){const w=Math.ceil(b-y.inputs[x]-W);bt(x)&&w>0&&(d(y.site,x,w),y.inputs[x]+=w),y.inputs[x]=Math.max(0,y.inputs[x]-b)}}}for(const u of s.values()){const f=u.yard.kind==="Shipyard"||u.yard.kind==="Artillery",m=u.yard.recipeUpgrades?.order;if(!(!f&&!m))for(const h of ts){const p=f?Zt(u,h):se(m,h)-u.available[h]-u.inbound[h],g=Math.ceil(p-W);g>0&&d(u.yard,h,g)}}}const Re=e=>e.map(t=>Math.round(t*1e6)/1e6),Oa=Math.PI*(3-Math.sqrt(5));function br(e,t,a){return{...e.berth(t),angle:a*Oa,radius:e.ringRadius(t)+1.85+a%3*.38,height:1.45+a%2*.9}}function ta(e,t,a,i=a){const s=t.flight;return s?.kind!=="dogfight"?ie(e,t.motion,a):Ke(e,xr(e,s,a,i),a,t.motion.avoidLasers)}function xr(e,t,a,i){return K(e.center(t.planetId,a),K(t.offset,V(t.velocity,a-i)))}function Fs(e,t){return[-Math.sin(e.angle)*e.radius*t,0,Math.cos(e.angle)*e.radius*t]}function Ts(e,t,a,i){if(t.flight?.kind==="dogfight"&&a.planetId===t.flight.planetId)return t.flight.velocity;if(t.motion.kind==="orbit")return Fs(a,t.motion.rate);const s=.005,r=o=>j(ta(e,t,o,i),e.center(a.planetId,o));return V(j(r(i),r(i-s)),1/s)}function zs(e,t,a,i,s,r,o,n){const c=e.center(t,i),l=n?e.point(n,i):Mr(e,t,a,i),d=X(j(l,c));let u=X(j(a,l));n&&Qt(u,d)<.15&&(u=X(K(j(u,V(d,Qt(u,d))),V(d,.65))));const f=[-u[2],0,u[0]],m=Math.sin(o*Oa)*Math.min(2,r*.12),h=K(j(l,c),K(V(u,.72*r),V(f,m)));return{to:{planetId:t,angle:Math.atan2(h[2],h[0]),radius:Math.hypot(h[0],h[2]),height:h[1]},velocity:V(u,-s*.65)}}function xl(e,t,a,i,s,r){const o=zs(e,t.to.planetId,t.entry,t.end,a,i,s,r);t.to=o.to,t.attackVelocity=o.velocity;const n=t.gateLegs?.at(-1);n&&(n.motion.to=o.to,n.motion.attackVelocity=o.velocity)}function wl(e,t,a,i,s,r,o){const n=Ls(e,t,i),c=ta(e,t,i),l=Ts(e,t,n,i),d=f=>{const{to:m,velocity:h}=zs(e,a,c,f,s,r,t.slot,o),p=We(e,n,m,i,s*2.2);return p.departureVelocity=l,p.attackVelocity=h,p};let u=d(i);for(let f=0;f<3;f++)u=d(u.end);t.motion=u,t.flight={kind:"approach"}}function Sl(e,t,a,i,s,r){const o=ie(e,t.motion,i),n=j(o,e.center(a,i)),c=j(ie(e,t.motion,i-.015),e.center(a,i-.015)),l=Ae(r??V(j(n,c),1/.015),s);t.flight={kind:"dogfight",planetId:a,offset:n,velocity:l,...e.rulebook.behavior.flightTiming&&{advancedAt:i},passUntil:0,passDirection:X(l),passReadyAt:i}}function Ml(e,t,a=He.fighterRate){e.motion.kind==="orbit"||t<e.motion.end||(e.motion=vs(e.motion.to,e.motion.end,a),delete e.flight)}function Rl(e,t,a,i,s){if(!t.flight||t.flight.kind==="returning")return;const r=Ls(e,t,i),o=br(e,a,t.slot);t.motion=We(e,r,o,i,s*2.2,{departureVelocity:Ts(e,t,r,i),arrivalVelocity:Fs(o,e.rulebook.traffic.fighterRate)}),t.flight={kind:"returning"}}function Ls(e,t,a){const i=t.flight;if(!i&&t.motion.kind!=="transfer"&&!t.motion.avoidLasers?.length)return ys(t.motion,a);let s;i?.kind==="dogfight"?s=i.planetId:t.motion.kind==="orbit"?s=t.motion.berth.planetId:s=a<(t.motion.start+t.motion.end)/2?t.motion.from.planetId:t.motion.to.planetId;const r=j(ta(e,t,a),e.center(s,a));return{planetId:s,angle:Math.atan2(r[2],r[0]),radius:Math.hypot(r[0],r[2]),height:r[1]}}function wr(e,t){return{radius:8.2,center:[0,e.envelope(t)+1.8+8.2,0]}}function zi(e,t,a){const i=e.slot*Oa+(e.owner==="enemy"?1.1:0),s=Math.acos(1-2*((e.slot*.381966+.19)%1)),r=[Math.cos(i),0,Math.sin(i)],o=[-Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],n=a*ha*(e.kind==="Capital"?.22:.67)+i;return V(K(V(r,Math.cos(n)),V(o,Math.sin(n))),t)}function Il(e,t,a,i=0){const s=e.center(t,a),r=i>0?1/i:0,o=V(j(e.center(t,a+i),s),r),n=[{at:[0,0,0],radius:ae(e.system)+.8,drift:V(o,-1)}];for(const c of e.system.planets){if(c.id===t)continue;const l=e.center(c.id,a),d=j(V(j(e.center(c.id,a+i),l),r),o);n.push({at:l,radius:e.ringRadius(c.id)+1.2,drift:d})}return n}function kl(e,t,a,i,s,r,o,n,c){const{offset:l,velocity:d,planetId:u}=a,{speed:f,range:m,aim:h,hasFired:p,station:g}=c,v=e.rulebook.traffic.maneuverPace??1,y=o*v,x=wr(e,u),b=K(x.center,zi(t,x.radius,y)),w=j(i,l),S=X(d);if(p&&t.kind==="Fighter"&&o>=a.passReadyAt&&(Mt(w)<5.2||Mt(w)<9&&Qt(X(w),S)<-.2)){const T=X(j(j(b,l),V(S,Qt(j(b,l),S))));a.passDirection=Re(X(K(S,V(T,.9)))),a.passUntil=o+(1.05+t.slot%3*.22)/(ha*v),a.passReadyAt=a.passUntil+.65/(ha*v)}const M=Mt(w),I=g?Math.max(-.45,Math.min(1,(M/m-.65)/.35)):1;let R=p&&o<a.passUntil?V(a.passDirection,f):V(X(j(h,l)),f*I);if(g&&p&&M<m){const T=X(ca([0,1,0],w));R=K(R,V(T,(t.slot%2?-1:1)*f*.72*(1-Math.abs(I))))}for(const T of s){const F=l[0]-T[0],B=l[1]-T[1],E=l[2]-T[2];if(Math.abs(F)>=2.9||Math.abs(B)>=2.9||Math.abs(E)>=2.9)continue;const U=Math.hypot(F,B,E);if(U>.001&&U<2.9){const k=V([F,B,E],1/U);R=K(R,V(k,(2.9-U)*4*v))}}const P=e.center(u,o),z=K(P,l),A=[{at:P,radius:e.ringRadius(u)+1.4},...r];for(const T of A){const F=z[0]-T.at[0],B=z[1]-T.at[1],E=z[2]-T.at[2],U=d[0]-(T.drift?.[0]??0),k=d[1]-(T.drift?.[1]??0),q=d[2]-(T.drift?.[2]??0),O=T.radius+4.5+.5*(Math.abs(U)+Math.abs(k)+Math.abs(q));if(Math.abs(F)>=O||Math.abs(B)>=O||Math.abs(E)>=O)continue;const _=Math.hypot(F,B,E),H=V([F,B,E],1/(_||1)),st=Math.min(0,U*H[0]+k*H[1]+q*H[2]),et=Math.max(0,Math.min(1,(T.radius+4.5-_-st*.5)/4.5));if(et>0){let Q=j(R,V(H,Qt(R,H)));Mt(Q)<v&&(Q=ca(H,X(zi(t,1,y))));const rt=V(X(K(X(Q),V(H,.7+et))),f);R=K(V(R,1-et),V(rt,et))}}if(!p&&t.kind==="Fighter"&&Mt(d)>f*.08){const T=X(R),F=Qt(S,T),B=Math.min(Math.PI,2.6*v*n);if(F<Math.cos(B)){let E=j(T,V(S,F));Mt(E)<1e-4&&(E=ca(S,Math.abs(S[1])<.9?[0,1,0]:[1,0,0])),R=V(K(V(S,Math.cos(B)),V(X(E),Math.sin(B))),Mt(R))}}const L=e.rulebook.behavior.flightTiming==="continuous";if(L){const T=Math.max(0,Math.min(n,o-(a.advancedAt??o-n)));a.offset=Re(K(l,V(d,T))),a.advancedAt=o}if(a.velocity=Ae(K(d,Ae(j(Ae(R,f),d),f*(t.kind==="Capital"?.55:2.1)*v*n)),f),n>0)for(const T of A){const F=L?T.drift:void 0,B=P[0]-T.at[0]+a.offset[0]+n*(a.velocity[0]-(F?.[0]??0)),E=P[1]-T.at[1]+a.offset[1]+n*(a.velocity[1]-(F?.[1]??0)),U=P[2]-T.at[2]+a.offset[2]+n*(a.velocity[2]-(F?.[2]??0)),k=T.radius+.002,q=B*B+E*E+U*U;if(q>=k*k)continue;if(q<1e-12){a.velocity[1]+=k/n;continue}const O=(k/Math.sqrt(q)-1)/n;a.velocity=K(a.velocity,[B*O,E*O,U*O])}a.velocity=Re(a.velocity),L||(a.offset=Re(K(l,V(a.velocity,n))))}const Sr=(e,t)=>({planetId:t,angle:0,radius:e.ringRadius(t),height:1.65});function Mr(e,t,a,i){const s=j(a,e.center(t,i)),r=Math.PI/5;return e.point({...Sr(e,t),angle:Math.round(Math.atan2(s[2],s[0])/r)*r,height:.55},i)}const Li=new WeakMap;function Cl(e,t,a,i){let s=Li.get(e);if(!s||s.time!==i){const l=[{at:[0,0,0],radius:ae(e.system)}];for(const d of e.system.planets)l.push({at:e.center(d.id,i),radius:e.envelope(d.id)});s={time:i,bodies:l},Li.set(e,s)}const r=a[0]-t[0],o=a[1]-t[1],n=a[2]-t[2],c=r*r+o*o+n*n||1;for(const{at:l,radius:d}of s.bodies){const u=Math.max(0,Math.min(1,((l[0]-t[0])*r+(l[1]-t[1])*o+(l[2]-t[2])*n)/c)),f=t[0]+r*u-l[0],m=t[1]+o*u-l[1],h=t[2]+n*u-l[2];if(Math.abs(f)<d&&Math.abs(m)<d&&Math.abs(h)<d&&Math.hypot(f,m,h)<d)return!1}return!0}function Rr(e,t){if(!e.journey)return;const a=e.journey;if(e.kind==="Cargo")return{journey:a,freight:e.stage==="returning"?{from:e.deliveryDock,to:e.homeDock}:{from:e.homeDock,to:e.deliveryDock}};if(e.kind==="Constructor"){const i=t.orders.find(s=>s.id===e.orderId);return{journey:a,...(e.launchedAt===void 0||e.launchedAt===a.start)&&{launch:{kind:e.kind,time:a.start,slip:e.launchSlip}},...i&&i.systemId===a.toSystemId&&i.planetId===a.to.planetId&&!e.remainingJourneys?.length&&{construction:{kind:i.kind,shipId:e.id}}}}return e.kind==="Capital"&&e.repairYardId&&e.mission==="return"?{journey:a,repairArrival:!0}:e.kind==="Capital"&&e.repairCastoff?.systemId===a.fromSystemId&&e.repairCastoff.planetId===a.from.planetId&&Math.abs(a.start-e.repairCastoff.time)<1?{journey:a,launch:{kind:"Capital",time:e.repairCastoff.time}}:e.kind==="Capital"&&e.mission!=="raid"&&e.home.systemId===a.fromSystemId&&e.home.planetId===a.from.planetId?{journey:a,launch:{kind:e.kind,time:e.launchedAt,slip:e.launchSlip}}:{journey:a}}function Pl(e,t){if(e.journey)return Rr(e,t);if(e.kind==="Fighter")return;const{systemId:a,motion:i}=e;if(e.kind==="Capital"){const r=e.flight;return{systemId:a,motion:i,...r?.kind==="dogfight"&&{dogfight:{planetId:r.planetId,offset:r.offset,velocity:r.velocity,tick:t.time}},...e.mission!=="raid"&&e.home.systemId===a&&{yard:{planetId:e.home.planetId,launchedAt:e.launchedAt,slip:e.launchSlip}}}}if(e.kind==="Cargo")return e.mode==="ftl"&&e.stage!=="docked"?{systemId:a,motion:i,freight:e.stage==="unloading"?e.deliveryDock:e.homeDock,...e.stage==="docking"&&{docking:!0}}:void 0;if(e.stage!=="installing")return;const s=t.orders.find(r=>r.id===e.orderId);if(s?.travelMode==="ftl"&&s.installationStartedAt!==void 0)return{systemId:a,motion:i,site:{planetId:s.planetId,kind:s.kind,shipId:e.id,startedAt:s.installationStartedAt,duration:s.installationDuration}}}function Ir(e,t){const a=Ps(e,t);if(a)return a.systemId;if(t<e.ftlStart)return e.fromSystemId;if(t>=e.ftlEnd)return e.toSystemId}function Ds(e,t){return"journey"in e&&e.journey?Ir(e.journey,t):e.systemId}const kr=(e,t)=>e.integrity>0&&(!("launchedAt"in e)||e.launchedAt===void 0||e.launchedAt<=t);function Cr(e,t,a,i){const s=ur(e,t,i),r=e.center(a);return e.unorient(a,[s[0]-r[0],s[1]-r[1],s[2]-r[2]])}function Al(e,t,a,i=a){const s=Ds(t,a);if(!s)throw new Error("Ship in FTL transit. Local position unavailable.");if("journey"in t&&t.journey)return Cr(e,t.journey,s,a);const r=e.local(s);return t.kind==="Fighter"||t.kind==="Capital"?ta(r,t,a,i):ie(r,t.motion,a)}function Os(e,t){const a=e.equipment?.energyShield;return t?.shieldRepairSeconds&&a!==void 0?Math.max(0,1-a/t.shieldCapacity):0}function Pr(e,t,a){const i=e.kind;return e.recipeUpgrades?.order?.price.some(([s])=>s===t)||e.recipeUpgrades?.learned.some(s=>s.inputs.some(([r])=>r===t))?!0:t==="GateScramblers"?!!a?.gateScramblers&&i==="Shipyard":tt(i)?oe(i,a).some(s=>Aa[s].includes(t)):i==="Shipyard"?t!=="Deflectors"||!!(a?.foundryKineticShields||a?.shieldRepairSeconds):i==="Artillery"&&t==="WeaponsSystems"&&!a?.fissileBreachCharges}const Tt=(e,t,a)=>(e.yardBatches[t.id]??[]).reduce((i,s)=>i+(s.resource===a?s.amount:0),0);function It(e,t,a,i=1){const s=e.yardBatches[t.id];if(!s||Tt(e,t,a)<i-W)return!1;const r=Er(s,a,i);return Ve(e.consumed,a,r),Ve(e.metrics.factions[t.owner].consumed,a,r),!0}function Fl(e,t,a,i,s){const r=a.equipment;if(!i?.shieldRepairSeconds||r?.energyShield===void 0||r.energyShield>=i.shieldCapacity)return;const o=ms(r.shieldKind,i),n=Os(a,i),c=Math.min(n,s/i.shieldRepairSeconds,...o.map(([l,d])=>Tt(e,t,l)/d));if(!(c<=0)){for(const[l,d]of o)It(e,t,l,c*d);r.energyShield=n-c<1e-10?i.shieldCapacity:r.energyShield+c*i.shieldCapacity}}function Ar(e,t,a){const i=a.industry,s=i.moduleReserve??i.stockLimit,r=ut();if(tt(t.kind)||t.factory)for(const o of Ft(t,i)){const n=i.moduleReserve?t.factory?.orders?.[o]??0:s-Tt(e,t,o)-+(t.factory?.active===o);if(n>0)for(const[c,l]of Xe(e,t,o,a).inputs)r[c]+=Math.ceil(n)*l}return t.kind==="Shipyard"&&!t.subFtl?(r.WeaponsSystems+=s,i.foundryKineticShields?r.Deflectors+=Math.max(0,s-Tt(e,t,"EnergyShields")):r.EnergyShields+=s,i.energyBeamAbsorption&&(r.EnergyFieldModules+=s),r.PlasmaModules+=s,i.gateScramblers&&(r.GateScramblers+=s)):t.kind==="Artillery"&&!i.fissileBreachCharges&&e.industrialFactions.includes(t.owner)&&(r.WeaponsSystems=s),r}function Di(e,t,a,i){const s=i.industry;if(!tt(t.kind)&&!t.factory)return 0;const r=Ft(t,s).filter(n=>s.moduleReserve?(t.factory?.orders?.[n]??0)>0:Tt(e,t,n)<s.stockLimit),o=r.reduce((n,c)=>n+(Xe(e,t,c,i).inputs.find(([l])=>l===a)?.[1]??0),0);return r.length?o/(r.length*s.cycleSeconds):0}function Fr(e,t,a){const i=Ft(t,a),s=t.factory,r=s?.lastProduct===void 0?0:i.indexOf(s.lastProduct)+1;return[...i.slice(r),...i.slice(0,r)].filter(o=>a.moduleReserve?(s?.orders?.[o]??0)>0:Tt(e,t,o)<a.stockLimit)}function Tr(e,t,a){const i=a.industry,s=t.factory??={readyAt:e.time};if(s.active){if(e.time+1e-8<s.readyAt)return;Or(e.yardBatches[t.id]??=[],t.id,s.active,1),Ve(e.extracted,s.active,1),Ve(e.metrics.factions[t.owner].produced,s.active,1),s.lastProduct=s.active,delete s.active}if(!(t.kind==="Shipyard"&&fe(e,t.id)?.status==="building"))for(const r of Fr(e,t,i)){const o=s.orders?.[r]??0,{inputs:n}=Xe(e,t,r,a);if(n.every(([c,l])=>Tt(e,t,c)>=l-W)){for(const[c,l]of n)It(e,t,c,l);s.orders&&o&&(s.orders[r]=o-1),s.active=r,s.readyAt=e.time+i.cycleSeconds;return}}}function Tl(e){for(const t of e.installations){const a=t.recipeUpgrades,i=a?.order;if(!(!a||!i)){for(const[s,r]of i.price){const o=Math.min(se(i,s),Tt(e,t,s));if(o>W&&It(e,t,s,o)){const n=(i.paid[s]??0)+o;i.paid[s]=r-n<=W?r:n}}i.price.some(([s])=>se(i,s)>W)||(a.learned.push(i.offer),Qe(i.offer.output)||(t.factory??={readyAt:e.time}),delete a.order)}}}function Oi(e,t,a,i,s=t){const r=a.equipment;if(!r?.plasma&&It(e,t,"PlasmaModules")&&((a.equipment??={}).plasma=!0),a.kind!=="Capital")return;i.gateScramblers&&!r?.gateScrambler&&It(e,t,"GateScramblers")&&((a.equipment??={}).gateScrambler=!0),!r?.missiles&&It(e,t,"WeaponsSystems")&&((a.equipment??={}).missiles=!0);const o=r?.energyShield!==void 0;if(o&&(!i.energyShieldRefit||r.shieldKind==="energy"))return;let n;if(i.energyBeamAbsorption&&It(e,s,"EnergyFieldModules"))n="energy";else if(!o&&(It(e,t,"EnergyShields")||i.foundryKineticShields&&It(e,t,"Deflectors")))n="kinetic";else return;const c=a.equipment??={};o&&(delete c.shieldHitAt,delete c.shieldFlashAt,delete c.shieldDirection),(i.shieldRepairSeconds||i.energyShieldRefit)&&(c.shieldKind=n),c.energyShield=i.shieldCapacity}function zl(e,t,a,i){const s=e.installations.filter(n=>(tt(n.kind)||n.factory)&&(!t.moduleReserve||e.industrialFactions.includes(n.owner))),r=new Map,o=Je(i.rulebook);for(const n of e.installations)if(n.kind==="Shipyard"&&!n.subFtl&&e.yardBatches[n.id]?.some(c=>bt(c.resource)&&(c.resource!=="Deflectors"||t.foundryKineticShields))){const c=n.owner+"/"+(t.moduleReserve?n.systemId:n.planetId),l=r.get(c);l?l.push(n):r.set(c,[n])}for(const n of e.ships){if(n.kind!=="Fighter"&&n.kind!=="Capital")continue;const c=n.equipment;if(t.shieldRechargeSeconds&&n.kind==="Capital"&&c?.energyShield!==void 0&&c.energyShield<t.shieldCapacity&&e.time-(c.shieldHitAt??0)>=t.shieldRechargeSeconds&&(c.energyShield=Math.min(t.shieldCapacity,c.energyShield+t.shieldCapacity*a/t.shieldRechargeSeconds)),!!r.size)if(t.moduleReserve){if(!kr(n,e.time))continue;const l=Ds(n,e.time),d=l&&r.get(n.owner+"/"+l);if(!d)continue;const f=n.integrity>=o[n.typeId??n.kind].combat.integrity-1e-8?d:d.filter(h=>{const p=!n.journey&&!n.flight&&n.motion.kind==="orbit"&&n.motion.berth.planetId===h.planetId,g=n.kind==="Capital"&&n.stage==="repairing"&&n.repairYardId===h.id&&!n.journey;return p||g}),m=t.energyShieldRefit&&n.kind==="Capital"&&c?.shieldKind!=="energy"&&f.length>1?f.find(h=>Tt(e,h,"EnergyFieldModules")>=1-W):void 0;for(const h of f)Oi(e,h,n,t,m)}else{if(n.journey||n.flight)continue;const l=n.motion.kind==="orbit"?n.motion.berth:n.launchedAt===e.time?n.motion.from:void 0,d=l&&r.get(n.owner+"/"+l.planetId)?.at(-1);d?.systemId===n.systemId&&Oi(e,d,n,t)}}t.moduleReserve&&s.length&&vr(e,i,s);for(const n of s)Tr(e,n,i.rulebook.economy)}const Ll=e=>2*e,Dl=()=>({lastProgressAt:0,sequence:0,otherOrders:{},queues:we(()=>[]),outcomes:[],emplacements:{},effects:[],report:{losses:we(()=>0),fighterShots:we(()=>0),damage:we(()=>0),cannonShots:0,structureHits:0,destroyedYards:0,capitalLosses:0,capitalShots:0}}),Ol=e=>e.installations.filter(t=>t.owner!=="player"&&(t.kind==="Shipyard"||!!e.combat.emplacements[t.id])),El=(e,t=e.systemId)=>e.ships.filter(a=>a.kind==="Fighter"&&a.systemId===t),zr=(e,t="player")=>t==="player"?e.combat.order:e.combat.otherOrders[t];function Vl(e,t,a){t==="player"?e.combat.order=a:a?e.combat.otherOrders[t]=a:delete e.combat.otherOrders[t]}const W=1e-8,Xt=(e,t)=>`${e}:${t}`;function Lr(e,t,a,i=jt){if(t.productionCosts){const n=fe(e,a.id);return n&&(n.status==="waiting"||n.status==="building")?{...n.cost}:Oo()}const s=e.jobs.some(n=>n.yardId===a.id&&n.kind==="Fighter"&&n.status==="building"),r=Math.max(0,t.fighterCap-Ji(e,a.id)-Number(s)),o=ut();for(const n of Pt(t))o[n]=r*Z(t.fighter.cost,n);if(e.capitalRequests[a.id]&&e.capitalRequests[a.id].count>0)for(const n of Pt(t))o[n]+=Z(Je(i)[qe(i)[a.typeId??a.kind].capitalType].recipe.cost,n)*Math.max(0,Math.min(e.capitalRequests[a.id].count,t.flow?.supplyBufferShips??1/0)-e.jobs.filter(c=>c.yardId===a.id&&c.kind==="Capital"&&c.status==="building").length);for(const n of e.orders)if(n.yardId===a.id&&(n.status==="queued"||n.status==="materials")){const c=qe(i)[n.typeId??n.kind],l=c?c[n.travelMode]:Eo(t,n.kind,n.travelMode==="ftl");for(const d of Pt(t))o[d]+=Z(l.cost,d)}return t.artillery?o:{Metals:o.Metals,Volatiles:o.Volatiles}}function Es(e,t,a,i,s){const r=i.assignment;return!r||r.exportFeeder||r.yardId!==a.id||r.kind==="recover"?!1:r.industryStock?i.owner===a.owner:r.capitalOrderId?r.capitalOrderId===s:r.kind==="trade"||r.fighterStock&&i.owner===a.owner||!t.productionCosts||r.jobId===e.activeJobs[a.id]||as(t.productionCosts)&&i.mode==="ftl"&&i.owner===a.owner&&a.kind==="Shipyard"}function Dr(e,t,a={...jt,economy:t},i="hull"){const s=new Map(bo(e).map(o=>{const n=fe(e,o.id),c=t.continuousCapitalSupply&&qo(t.productionCosts)&&t.flow?zr(e,o.owner):void 0,l=c?.mode==="ftl"&&(!n||n.kind==="Capital"&&n.offensiveId===c.id)?{id:c.id,activeHull:!!n,recipe:ar(e,o,"Capital",Je(a)[qe(a)[o.typeId??o.kind].capitalType].recipe,t),inTransit:ut(),remotePending:ut()}:void 0;if(l&&t.capitalCommissioning){const g=l.recipe;l.recipe={...g,cost:{...g.cost,Volatiles:g.cost.Volatiles+Do(t,o,e.time)}}}l&&n?.kind==="Capital"&&o.recipeUpgrades?.learned.some(g=>g.output==="Capital")&&(l.recipe={cost:n.cost,seconds:n.duration});const d=ut(Lr(e,t,o,a)),u=Pt(t),f=i==="dispatch"&&!!t.streamLocalFleetSupply&&n?.kind==="Fighter"&&u.every(g=>!d[g]||Z(t.extractionPerSecond,g)>0&&e.installations.some(v=>v.owner===o.owner&&Bt(v.kind)&&$t(v.kind)===g)),m=f?Math.max(1,t.fighterCap-Ji(e,o.id)):1;if(m>1)for(const g of u)d[g]*=m;let h=0;if(f&&t.materialDrivenFighters){const g=e.installations.flatMap(y=>y.owner===o.owner&&y.id!==e.independentProducerId&&Bt(y.kind)?[{id:y.id,resource:$t(y.kind)}]:[]),v=u.filter(y=>d[y]>0).map(y=>{const x=g.filter(M=>M.resource===y),b=x.map(M=>o.fighterSupplySeconds?.[M.id]).filter(M=>M!==void 0),w=b.length?b.reduce((M,I)=>M+I,0)/b.length:0,S=Z(n.cost,y);return{r:y,cost:S,lead:w,hullRate:x.length*Z(t.extractionPerSecond,y)/S}});v.length&&(h=Math.min(...v.map(y=>y.hullRate)));for(const{r:y,cost:x,lead:b}of v)o.lastFighterLossAt!==void 0&&e.time-o.lastFighterLossAt<=b&&(d[y]+=h*x*b*m/t.fighterCap)}const p=ut(t.productionCosts&&n?n.delivered:void 0);for(const g of e.yardBatches[o.id]??[])(!t.productionCosts||as(t.productionCosts)||g.sourceId===e.independentProducerId)&&(p[g.resource]+=g.amount);return[o.id,{yard:o,total:d,capitalOrder:l,fighterStock:f,fighterFlow:h,repairMaterials:{},available:p,inbound:ut()}]}));if(t.shield)for(const o of e.installations){if(o.kind!=="ShieldGenerator"||xo(o.owner))continue;const n=ut();for(const l of e.yardBatches[o.id]??[])n[l.resource]+=l.amount;const c=ut();c.Crystals=t.shield.capacity,s.set(o.id,{yard:o,total:c,available:n,inbound:ut(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry&&e.installations.some(o=>tt(o.kind)||o.factory))for(const o of e.installations){if(!tt(o.kind)&&o.kind!=="Shipyard"&&o.kind!=="Artillery"||!e.industrialFactions.includes(o.owner))continue;const n=Ar(e,o,t),c=s.get(o.id);if(c){for(const l of ts)c.total[l]=n[l];if(o.factory)for(const l of Pt(t))c.total[l]+=n[l]}else s.set(o.id,{yard:o,total:n,available:Vs(e,o.id),inbound:ut(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry?.shieldRepairSeconds)for(const o of e.ships){if(o.kind!=="Capital"||!o.repairYardId)continue;const n=s.get(o.repairYardId),c=Os(o,t.industry);if(!n||n.yard.owner!==o.owner||!c)continue;const l=n.repairMaterials;for(const[d,u]of ms(o.equipment?.shieldKind,t.industry)){const f=c*u;l[d]=(l[d]??0)+f,n.total[d]+=f}}const r=new Map;for(const o of Ee(e))if(o.assignment?.kind==="supply"||o.assignment?.kind==="trade"){if(o.systemFreight){for(const c of[...o.systemFreight.pickups??[],...o.systemFreight.deliveries??[]]){const l=s.get(c.yardId);!l||l.yard.owner!==o.owner||(l.inbound[c.resource]+=c.amount,i==="dispatch"&&l.capitalOrder&&(l.capitalOrder.remotePending[c.resource]+=c.amount,o.stage==="outbound"&&(l.capitalOrder.inTransit[c.resource]+=c.amount)))}continue}const n=s.get(o.assignment.yardId);if(!n||(o.assignment.shieldFuel&&(o.stage==="loading"||o.stage==="docking")&&r.set(n.yard.id,(r.get(n.yard.id)??0)+o.assignment.amount),!Es(e,t,n.yard,o,n.capitalOrder?.id)))continue;if(o.freightLots&&o.owner===n.yard.owner)for(const c of o.freightLots)n.inbound[c.resource]+=c.amount,i==="dispatch"&&n.capitalOrder&&o.assignment.capitalOrderId&&(o.stage==="outbound"&&(n.capitalOrder.inTransit[c.resource]+=c.amount),o.stage!=="unloading"&&(n.capitalOrder.remotePending[c.resource]+=c.amount));n.inbound[o.resource]+=o.assignment.amount,i==="dispatch"&&o.assignment.capitalOrderId&&n.capitalOrder&&(o.stage==="outbound"&&(o.mode==="ftl"||t.streamLocalFleetSupply&&n.capitalOrder.activeHull)&&(n.capitalOrder.inTransit[o.resource]+=o.payload),o.mode==="ftl"&&o.stage!=="unloading"&&(n.capitalOrder.remotePending[o.resource]+=o.assignment.amount))}for(const o of s.values()){if(i==="dispatch"&&o.yard.kind==="ShieldGenerator"&&t.shield){if(o.yard.shield?.standby){o.total.Crystals=0;continue}for(const l of o.yard.shield?.freightReserve??[])o.available[l.resource]+=l.amount;if(es(t)&&!e.installations.some(l=>l.owner===o.yard.owner&&l.kind==="Harvester"&&nt(e,l.systemId,o.yard.systemId,l.owner))){o.total.Crystals=t.shield.capacity*4;continue}const n=o.available.Crystals+o.inbound.Crystals,c=o.yard.shield?.nextSupplyAt;if(c!==void 0){const l=e.time+W>=c?t.shield.capacity/2:0;o.total.Crystals=n+Math.max(0,l-(r.get(o.yard.id)??0))}}if(o.capitalOrder)for(const n of Pt(t))if(i==="dispatch"){const c=o.total[n];o.total[n]+=Z(o.capitalOrder.recipe.cost,n)*t.flow.supplyBufferShips,c>0&&(o.total[n]+=Math.min(o.total[n],o.capitalOrder.inTransit[n]))}else o.inbound[n]=Math.min(o.inbound[n],Yt(o,n))}if(t.industry?.recipeUpgrades)for(const o of s.values()){const n=o.yard.recipeUpgrades?.order;if(n)for(const[c]of n.price)o.total[c]+=se(n,c)}return s}const Yt=(e,t)=>Math.max(0,e.total[t]-e.available[t]),Zt=(e,t)=>Math.max(0,Yt(e,t)-e.inbound[t]);function Vs(e,t){const a=ut();for(const i of e.yardBatches[t]??[])a[i.resource]+=i.amount;return a}function Or(e,t,a,i){const s=e.find(r=>r.sourceId===t&&r.resource===a);s?s.amount+=i:e.push({sourceId:t,resource:a,amount:i})}function Er(e,t,a,i){let s=a;for(const r of e){if(s<=0)break;if(r.resource!==t||i&&r.sourceId!==i)continue;const o=Math.min(r.amount,s);r.amount-=o,s-=o}for(let r=e.length-1;r>=0;r--)e[r].amount<=0&&e.splice(r,1);return a-s}function Bl(e){return e.freightLots?.length?Zi.filter(t=>e.resource===t&&e.payload>W||e.freightLots.some(a=>a.resource===t&&a.amount>W)):e.payload>W?[e.resource]:[]}function Wl(e,t){return e.kind==="Cargo"?e.payload>W?e.resource:"empty":e.kind==="Capital"?"Capital":t??"kit"}const ql={...So,...wo,empty:ai,Capital:ai,kit:"#aab7a9"},Vr=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}],Ul=Vr.map(e=>{const t=new _t;t.setAttribute("position",new vt(e.positions,3)),t.setIndex(e.indices),t.computeVertexNormals();const a=t.getAttribute("normal").array;return t.dispose(),{...e,normals:a}}),Gl=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`;export{cr as $,Sr as A,Gn as B,Aa as C,Un as D,br as E,Dl as F,tl as G,rn as H,zr as I,qe as J,Sl as K,Os as L,xn as M,We as N,wl as O,Fl as P,lr as Q,nr as R,xl as S,or as T,Ir as U,Fs as V,Sn as W,jn as X,dl as Y,nl as Z,Kn as _,j as a,mr as a$,Zr as a0,wn as a1,Rr as a2,Cr as a3,ta as a4,xr as a5,ua as a6,rr as a7,il as a8,An as a9,xs as aA,hr as aB,mi as aC,Ft as aD,Fa as aE,Dr as aF,Fi as aG,Di as aH,Xt as aI,pn as aJ,Qe as aK,Qn as aL,Ne as aM,Vl as aN,El as aO,Ml as aP,Il as aQ,kl as aR,Cl as aS,Ll as aT,yl as aU,jt as aV,ar as aW,mn as aX,Zt as aY,pr as aZ,ys as a_,Wl as aa,ql as ab,vl as ac,fl as ad,ml as ae,pl as af,Ct as ag,Bl as ah,gl as ai,ol as aj,Qr as ak,Xr as al,un as am,el as an,kn as ao,$r as ap,nn as aq,yr as ar,oe as as,gr as at,se as au,Xe as av,Vs as aw,Es as ax,W as ay,Fr as az,V as b,bl as b0,dr as b1,Yt as b2,fr as b3,Tl as b4,zl as b5,En as b6,Jn as b7,hl as b8,qn as b9,Nr as ba,Hr as bb,Kr as bc,fn as bd,Gl as be,Ul as bf,ll as bg,ul as bh,cl as bi,rl as bj,jr as bk,Jr as bl,Yr as bm,al as bn,sl as bo,Cs as bp,de as bq,Ol as br,ms as bs,_r as bt,Pn as bu,za as bv,Nn as bw,On as bx,ca as c,Qt as d,K as e,Ps as f,Al as g,Or as h,kr as i,ur as j,Pl as k,Mt as l,Je as m,Ze as n,vs as o,ie as p,Ls as q,Rl as r,Ds as s,Er as t,X as u,Ts as v,Tt as w,ir as x,It as y,Mr as z};
