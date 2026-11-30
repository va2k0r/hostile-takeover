import{r as Q,h as it}from"./modelUrl-vknBmY5G.js";import{l as $e,al as Ui,am as Gi,k as le,V as D,M as $,G as ce,Q as vt,C as at,i as Ht,F as xt,S as nt,P as la,A as Wt,c as ut,D as He,_ as Ni,an as ka,L as ee,x as Hs,ao as Ks,ap as Ys,J as Qs,v as Js,b as ke,W as ji,a2 as _i,a as Zs,s as Xs,a6 as $i,ag as to,aq as Hi,ar as Ki,as as eo,d as Ce,p as ao,q as Za,t as Xa}from"./three-CU5IlPpa.js";import{b7 as io,b8 as so,b9 as Ke,ba as oo,W as dt,bb as Yi,_ as At,aJ as Ct,bc as Qi,bd as ti,a2 as Ji,be as Zi,o as ei,bf as no,q as ro,aN as lo,bg as co,X as Xi,aT as uo,aO as ai,bh as ho,a1 as Pe,aH as fo,bi as Ca,G as Ee,al as ae,bj as ts,bk as ii,a3 as po,ag as mo,bl as go,bm as yo,bn as vo,bo,bp as xo,aq as wo,E as st,a5 as So,bq as si,V as pe,m as Mo,B as Ro,at as Ve,t as Se,x as Io,au as es,l as ko,br as oi,a0 as Co,aY as Po}from"./orbitalAssembly-7wHDnL5G.js";import{ad as Jt,a3 as ct,q as Ao,z as Fo,v as To,Z as Pa,T as Ye,E as tt,C as zt,m as qt,k as as,ac as ca,ae as pa,S as zo,V as Lo,K as Do,U as Aa,af as is,ag as Oo,J as Eo,o as j,l as K,_ as Ot,n as It,ah as ni,N as mt,ai as ri,O as Fa,s as Vo,aj as Bo,R as Wo,I as Tt,i as yt,b as X,r as qo,H as ss,P as os,W as ma,c as Be,G as lt,Q as Uo,e as Go,ak as No}from"./rules-DOMk8S_D.js";import{usesSystemFreight as Qe,cargoLoad as Kt,productionCostsSchema as jo,equipmentPricesSchema as _o,physicalFleetScale as $o,completesOnArrival as Ho,usesFreightLots as ns}from"./productionCosts-DdItrR9x.js";const Et=48,te=24,Vt=8,ga=Et*te,ue=256,de=ga*Vt/4,rs=2048,li=Math.ceil((de+2*rs)/ue),Ko=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ue},i/${ue}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Et}.,${te}.)),ivec2(0),ivec2(${Et-1},${te-1}));
  return (cell.y*${Et}+cell.x)*${Vt/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Vt};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${de}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Yo=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Vt};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${de}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${Jt},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Qo=`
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
}`;class Jo{data=new Float32Array(ue*li*4);next=new Float32Array(this.data.length);scores=new Float32Array(ga*Vt);texture=new $e(this.data,ue,li,Ui,Gi);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new le(1,1)}};a=new D;b=new D;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(t,a,i,s,n,o,r){const c=this.uniforms.uHasLocalCones.value;if(!n)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=r?3:Vt;let d=o||this.lastLimit!==l;this.lastLimit=l;for(let w=0;w<i.length;w++){const S=i[w].frame.light.secondary.value;(this.stamps[w]!==S.revision||this.counts[w]!==S.count)&&(d=!0),this.stamps[w]=S.revision,this.counts[w]=S.count}if(!d)return!1;this.count=0,this.next.fill(0,0,ga*Vt),this.scores.fill(0);const u=t.projectionMatrix.elements,h=t.matrixWorldInverse,y=.5*u[5]*a,f=.5*Et*u[0],p=.5*te*u[5],g=.5*Et*(1-u[8]),v=.5*te*(1-u[9]);for(let w=0;w<i.length;w++){if(s[w*4+3]<=0)continue;const{frame:S,position:M}=i[w],I=S.light.secondary.value,R=I.sunRadius,C=s[w*4+1];for(let L=0;L<I.count&&this.count<rs;L++){const P=I.bodies[L],F=Math.sqrt(P.range2);this.a.set(P.x+M.x,P.y+M.y,P.z+M.z).applyMatrix4(h);const T=y*P.r/Math.max(t.near,this.a.length()-P.r),z=$.smoothstep(T,r?.65:.33,r?1.6:1.15);if(!z)continue;const O=Math.min(F+C,P.r*F/Math.max(.001,.28*R-P.r)),W=(R+P.r)/F,U=(P.r+W*O)/Math.sqrt(Math.max(.002,1-W*W)),V=1+O/F;this.b.set(M.x+P.x*V,M.y+P.y*V,M.z+P.z*V).applyMatrix4(h);const A=-this.a.z,q=-this.b.z;if(Math.max(A+P.r,q+U)<t.near)continue;const G=this.a.x/Math.max(t.near,A),H=this.a.y/Math.max(t.near,A),ot=this.b.x/Math.max(t.near,q),et=this.b.y/Math.max(t.near,q),J=P.r/Math.max(.001,A-P.r),rt=U/Math.max(.001,q-U),ht=g+G*f,ft=v+H*p,pt=g+ot*f,bt=v+et*p,ne=f*J*(1+Math.abs(G)),sa=p*J*(1+Math.abs(H)),oa=f*rt*(1+Math.abs(ot)),na=p*rt*(1+Math.abs(et)),Wa=Math.max(0,Math.floor(Math.min(ht-ne,pt-oa)-.15)),qa=Math.min(Et-1,Math.floor(Math.max(ht+ne,pt+oa)+.15)),Ua=Math.max(0,Math.floor(Math.min(ft-sa,bt-na)-.15)),Ga=Math.min(te-1,Math.floor(Math.max(ft+sa,bt+na)+.15));if(Wa>qa||Ua>Ga)continue;const Na=this.count+1,ge=pt-ht,ye=bt-ft,js=Math.max(.001,ge*ge+ye*ye),ja=Math.max(ne,sa),_s=Math.max(oa,na)-ja,$s=z*Math.min(64,T);let ra=!1;for(let ve=Ua;ve<=Ga;ve++)for(let be=Wa;be<=qa;be++){const _a=be+.5-ht,$a=ve+.5-ft,xe=$.clamp((_a*ge+$a*ye)/js,0,1),Ha=_a-xe*ge,Ka=$a-xe*ye,Ya=Ha*Ha+Ka*Ka,Qa=ja+xe*_s+.95;if(Ya>Qa*Qa)continue;const we=$s/(1+2*xe+Math.max(0,Math.sqrt(Ya)-.7)),re=(ve*Et+be)*Vt,Ja=re+l-1;if(!this.next[re]){this.scores[re]=we,this.next[re]=Na,ra=!0;continue}if(we<=this.scores[Ja])continue;let Mt=Ja;for(;Mt>re&&we>this.scores[Mt-1];)this.scores[Mt]=this.scores[Mt-1],this.next[Mt]=this.next[Mt-1],Mt--;this.scores[Mt]=we,this.next[Mt]=Na,ra=!0}if(!ra)continue;const Ut=4*(de+2*this.count++);this.next[Ut]=P.x,this.next[Ut+1]=P.y,this.next[Ut+2]=P.z,this.next[Ut+3]=P.r,this.next[Ut+4]=w,this.next[Ut+5]=z,this.next[Ut+6]=O}}const m=this.count>0;if(this.uniforms.uHasLocalCones.value=m,!m)return c;const x=4*(de+2*this.count);let b=x!==this.used||!c;for(let w=0;!b&&w<x;w++)b=this.next[w]!==this.data[w];return b&&(this.data.set(this.next.subarray(0,x)),this.texture.needsUpdate=!0,this.used=x),b}dispose(){this.texture.dispose()}}const We=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,ls=`
precision highp sampler3D;
${io}
#ifdef FILTER_ORBITAL_SHADOWS
${Ko}
#endif
${so}
#ifdef FILTER_ORBITAL_SHADOWS
${Yo}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${ct}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${ct}]; // RGB scattered light and a system-stable density seed
${We}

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

uniform vec4 uOrbitLayer[${ct}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${ct}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${Qo}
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
  for (int i=0; i<${ct}; i++) {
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
}`,me=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class Yr{group=new ce;dust;material;haze={value:!0};nearPan=new vt;farPan=new vt;orbitalTransmission=new le(1,1);constructor(){const t=Q(619),a=[],i=[],s=[],n=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:t},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:Q(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:Q(3109)}],o=new vt().setFromAxisAngle(new D(0,0,1),.42),r=new D,c=new at;for(const{count:f,isotropic:p,radius:g,depth:v,sample:m}of n)for(let x=0;x<f;x++){const b=m()*Math.PI*2,w=x<p?m()*2-1:(m()+m()+m()-1.5)*.33,S=Math.sqrt(1-w*w);r.set(Math.cos(b)*S,w,Math.sin(b)*S).multiplyScalar(g+m()*v).applyQuaternion(o),a.push(r.x,r.y,r.z);const M=m();c.setHSL(M<.12?.055+M*.35:.55+M*.15,.09+m()*.23,.62+m()*.3),i.push(c.r,c.g,c.b),s.push(1+m()**3*2.4)}const l=new Ht;l.setAttribute("position",new xt(a,3)),l.setAttribute("color",new xt(i,3)),l.setAttribute("aSize",new xt(s,1)),this.material=new nt({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${We}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const d=new la(l,this.material);d.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(d);const u=[],h=[];for(let f=0;f<5600;f++){const p=t()*Math.PI*2,g=300+Math.pow(t(),.65)*10800,v=(t()+t()+t()-1.5)*3300;u.push(g*Math.cos(p),v+g*.19*Math.sin(p*2),g*Math.sin(p)),h.push(.45+t()**4*3.8)}const y=new Ht;y.setAttribute("position",new xt(u,3)),y.setAttribute("aSize",new xt(h,1)),this.dust=new la(y,new nt({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${We}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(t,a){const i=t.getWorldDirection(new D).cross(a),s=i.length();if(s<1e-10)return;i.divideScalar(s);const n=new vt;this.nearPan.premultiply(n.setFromAxisAngle(i,s*.06)).normalize(),this.farPan.premultiply(n.setFromAxisAngle(i,s*.022)).normalize()}update(t,a,i,s,n){const o=4800*Math.tanh(Math.log(Math.max(1,a)/500)/4);this.group.position.setFromMatrixColumn(t.matrixWorld,2).multiplyScalar(-o).add(t.position),this.haze.value=n,this.material.uniforms.uDensity.value=.72+Math.min(1,a/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=s*i}dispose(){this.group.traverse(t=>{t instanceof la&&t.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Zo=`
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
}`,tn=`
${me}
#define RECEIVER_CULLING
${Ke}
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
${me}
#define RECEIVER_CULLING
${Ke}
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
${Zo}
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
}`,en=`
#define RECEIVER_CULLING
${Ke}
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
}`,an=`
${me}
#define RECEIVER_CULLING
${Ke}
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
}`,sn=`
${me}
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
}`,on=`
${We}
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
}`,nn=`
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
}`;function rn(e){const t=Q(e),a=[],i=[],s=[],n=[];for(let r=0;r<15;r++){const c=t()*2*Math.PI,l=t()*2-1,d=Math.sqrt(1-l*l),u=new D(d*Math.cos(c),l,d*Math.sin(c)),h=new D().crossVectors(u,Math.abs(l)>.9?new D(1,0,0):new D(0,1,0)).normalize();h.applyAxisAngle(u,t()*2*Math.PI);const y=new D().crossVectors(u,h),f=.045+.24*t()**2,p=.075+.18*t(),g=t()*6.28;for(let v=0;v<3;v++){const m=a.length/3,x=(v-1)*.012,b=w=>{const S=Math.sin(Math.PI*w);return u.clone().addScaledVector(h,(2*w-1)*p).addScaledVector(y,x+S*(.11*Math.sin(g+3.7*w)+.024*Math.sin(g*2+8*w)+x)).normalize().multiplyScalar(.981+(f+x)*S*(.83+.23*Math.sin(g+3.2*w)))};for(let w=0;w<=18;w++){const S=w/18,M=b(S),I=b(S+.001).sub(b(S-.001)).normalize();for(const R of[-1,1])a.push(M.x,M.y,M.z),i.push(I.x,I.y,I.z),s.push(R,S,g+v*.42,v===1?.029:.013);if(w<18){const R=m+2*w;n.push(R,R+1,R+2,R+2,R+1,R+3)}}}}const o=new Ht;return o.setAttribute("position",new xt(a,3)),o.setAttribute("aTangent",new xt(i,3)),o.setAttribute("aRibbon",new xt(s,4)),o.setIndex(n),o}const ln=`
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
}`,cn=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Qr{group=new ce;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(t,a,i,s,n,o,r={value:0},c={value:0}){this.color=n,this.luminosity=t.radiusSolar**2*(t.temperatureK/5772)**4,this.uniforms={uNoise:{value:s},...o,uColor:{value:this.color},uCool:{value:Yi(t.temperatureK*.7)},uHalo:{value:new at(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new at(16539961).lerp(new at(8433640),dt(5400,9e3,t.temperatureK))},uTime:c,uSeed:{value:it(t.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:r,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new ut(a,new nt({...l,vertexShader:ya,fragmentShader:sn,transparent:!0})),this.arcs=new ut(rn(it(t.id)),new nt({...l,vertexShader:ln,fragmentShader:cn,transparent:!0,side:He,depthWrite:!1,blending:Wt,forceSinglePass:!0})),this.halo=new ut(i,new nt({...l,vertexShader:on,fragmentShader:nn,transparent:!0,depthWrite:!1,blending:Wt})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(t,a,i,s=+(t.mode==="model"),n=2*t.radius/Math.max(t.pixels,1e-6),o=+(t.mode==="model")){if(this.uniforms.uWeight.value=s,this.group.visible=s>0,!this.group.visible)return;const r=t.naturalPixels??t.pixels,c=o*dt(9,26,r),l=Math.min(t.pixels/2,1.04+.53*this.uniforms.uFlux.value)*n;this.opticalRadius=$.lerp(l,t.radius,c),this.group.scale.setScalar(this.opticalRadius);const d=s*o*dt(10,23,r);this.uniforms.uSurfaceWeight.value=d,this.surface.material.depthWrite=d>.99,this.surface.visible=d>.001,this.surface.rotation.y=a%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&r>25;const u=this.uniforms;u.uPoint.value=1-c,u.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,u.uPlasma.value=Number(i.plasma),u.uBloom.value=Number(i.bloom),u.uStrength.value=s*o*dt(25,65,r)}photograph(t,a){this.group.scale.setScalar(t),this.opticalRadius=t,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=a}get weight(){return this.uniforms.uWeight.value}transmission(t,a,i){const s=this.uniforms;s.uBlurVariance.value=i*i,s.uExtent.value=Math.max(s.uExtent.value,3*i),s.uFocusWeight.value=a,this.surface.material.depthWrite=s.uSurfaceWeight.value*a>.99,s.uVisible.value=t}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const Bt=2*Math.PI,va=5.25;function un(e,t,a){const i=Q(it(`open-cloud:1:${e}`)),s=[...a],n=i()*Bt,o=Math.cos(n),r=Math.sin(n),c=.48+i()*.5;for(;s.length<t;)for(let l=0;;l++){let d,u;if(l<32){const h=i()<.7,y=h?s[Math.floor(i()*s.length)]:[0,0,0],f=i()*Bt,p=h?5.5+7*i():(10+t)*Math.sqrt(i()),g=Math.cos(f)*p,v=Math.sin(f)*p*c;d=y[0]+g*o-v*r,u=y[2]+g*r+v*o}else if(t>12){const h=(l-32)%25;d=11*(h%5-2),u=11*(Math.floor(h/5)-2)}else{const h=n+(l-32)*Bt/t;d=26*Math.cos(h),u=26*Math.sin(h)}if(!(Math.hypot(d,u)>28&&(t<=12||l<32)||s.some(([h,,y])=>Math.hypot(d-h,u-y)<va))){s.push([d,.14*(d*o+u*r)+(i()-.5)*4,u]);break}}return s}function dn(e,t){if(t>12)return hn(e,t);const a=Q(it(`constellation:1:${e}`)),i=6.5+3*a(),s=Bt*a(),n=(a()<.5?-1:1)*(.19+.12*a()),o=[Bt*a(),Bt*a()],r=.8+2.8*a(),c=[[-i,0,0],[i,0,0]],l=t%2?[0,3*(a()-.5),(a()<.5?-1:1)*(3+9*a())]:void 0,d=l?[...c,l]:[...c];function u(g,v,m){for(let x=0;x<9;x++){const b=m?(x/8-.5)*Math.PI:a()<.65?o[g<0?0:1]+(a()-.5)*r:a()*Bt,w=m?0:v*(a()-.5)*.28,S=Math.sqrt(v*v-w*w),M=g*(i+S*Math.cos(b)),I=S*Math.sin(b);if(!(g*M<va/2)&&d.every(([R,,C])=>Math.hypot(M-R,I-C)>=va))return[M,w,I]}}for(;c.length+(l?1:0)<t;)for(let g=0;g<=24;g++){const v=g===24,m=v?18:c.length===2?5.8+a()*3.8:6+a()*(7+t*.48),x=u(-1,m,v),b=u(1,m,v);if(x&&b){c.push(x,b),d.push(x,b);break}if(v)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const h=Math.cos(n),y=Math.sin(n),f=Math.cos(s),p=Math.sin(s);return c.map(([g,v,m])=>{const x=g*h-v*y;return[x*f-m*p,g*y+v*h,x*p+m*f]})}function hn(e,t){const a=Q(it(`duel-outer-reach:${e}`)),i=a()*Bt,s=6.5+3*a(),n=[[s,0,0],[s+6+2*a(),2*a()-1,2*a()-1]],o=[];for(const u of[7,14,21])for(const h of[-18,-9,9,18])o.push([u+a()-.5,6*a()-3,h+a()-.5]);for(;n.length<Math.floor(t/2);)n.push(o.splice(Math.floor(a()*o.length),1)[0]);const r=[],c=Math.cos(i),l=Math.sin(i),d=(u,h,y)=>[u*c-y*l,h,u*l+y*c];for(const[u,h,y]of n)r.push(d(-u,h,y),d(u,h,y));return t%2&&r.push(d(0,4*a()-2,10*a()-5)),r}const fn="1.4.0",pn={systemCount:8,planetsMin:5,planetsMax:8},Jr="PERSEUS-01",Gt=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Me=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],di=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],hi=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],mn={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},gn={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},yn=(e,t)=>t===0?mn[e]:gn[e][t-1],fi=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function Zr(e,t=pn,a="open",i,s,n){if(!e.trim()||e.length>100)throw new Error("The seed must contain 1 to 100 characters.");const o=Ao.parse(t),r=it(`1.0.0:${e}`),c=Q(r),l=[],d=Math.floor(c()*Gt.length),u=c()*Math.PI*2,h=["desert","ocean","gas","ice","volcanic","rocky"],y=Array.from({length:o.systemCount},(p,g)=>{const v=`s-${r.toString(36)}-${g}`,m=Q(it(`${v}:world`)),x=g<Gt.length?Gt[(d+g)%Gt.length]:g<Gt.length+Me.length?Me[(d+g-Gt.length)%Me.length]:di[(d+g-Gt.length-Me.length)%di.length],b=5.4+m()*2.2,w=s?.[g]??(o.planetCountMode==="auto"?Fo(m()):o.planetsMin+Math.floor(m()*(o.planetsMax-o.planetsMin+1))),S={...fi[(g+Math.floor(r%3))%fi.length],id:`${v}-star`,name:x},M=Q(it(`${v}:architecture`)),I=Math.floor(M()*3),R=[.24,.63,.37][I]*(1+.57*M()),C=1+Math.floor(M()*(w-1)),L=M();let P=.34+m()*.12;a!=="classic"&&(P=R);const F=Array.from({length:w},(z,O)=>{const W=h[(O+g*2)%h.length],U=Q(it(`${v}:composition:${O}`)),V=U();let A=W;a!=="classic"&&((A==="rocky"||A==="desert")&&V<.42?A="metallic":(A==="ice"||A==="ocean")&&V<.39&&(A="crystalline"));const q=it(`${v}:surface:${O}`),G=Q(q),H=Math.floor(G()*3),[ot,et,J]=yn(A,H);if(O>0){const bt=m(),ne=I===0?1.34+bt*.25:I===1?1.63+bt*.24:O===C?2.35:1.43+bt*.27;P*=a==="classic"?1.85+bt*.25:ne}const rt=A==="gas"?5+m()*4:A==="rocky"?.45+m()*.45:.8+m()*1.2,ht=A==="gas"&&(g%2===0||m()>.3)||A==="ice"&&m()>.8,ft=!ht&&(A==="rocky"&&G()<.31||A==="volcanic"&&G()<.19||A==="desert"&&O>0&&G()<.14),pt=U()*.75+L*.25;return{id:`${v}-p${O}`,name:hi[(g*5+O+r%5)%hi.length],kind:A,...a==="classic"?{}:{moonCount:A==="gas"?Math.min(4,Math.floor(pt*5.2)):pt<.5?0:pt<.81?1:2},radiusEarth:rt,orbit:{radiusAU:P,periodDays:365.25*Math.sqrt(P**3/S.massSolar),phase:(O*2.39996+m()*.6+u)%(Math.PI*2)},rotationHours:120+m()*500,axialTilt:(m()-.5)*1.2,appearance:{seed:q,color:ot,accent:et,atmosphereColor:J,atmosphere:A==="ocean"?.7:A==="gas"?.45:A==="desert"?.22:A==="ice"?.16:0,rings:ht?{innerRadius:1.4,outerRadius:2.3+m()*.5,color:g%2?"#91b5c5":"#d8c5a1",opacity:.7+m()*.2}:ft?{innerRadius:1.34+G()*.32,outerRadius:2.06+G()*.34,color:A==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+G()*.21}:null},resources:{Metals:A==="metallic"?77+Math.round(m()*22):A==="crystalline"?40+Math.round(m()*32):A==="gas"?0:Math.round((A==="ice"||A==="ocean"?18:55)+m()*30),Volatiles:A==="metallic"?0:A==="crystalline"?38+Math.round(m()*37):A==="volcanic"||A==="rocky"?m()>.6?12:0:Math.round((A==="desert"?8:62)+m()*28)}}}),T=(g%2?1:-1)*(1.2+m()*2.5);if(g<2){const z=u+g*Math.PI/2;l.push([Math.cos(z)*b,T,Math.sin(z)*b])}return{id:v,name:x,plane:{tilt:(m()-.5)*.55,node:m()*Math.PI*2},star:S,planets:F}}),f=i??(a==="balanced"?dn(e,o.systemCount):un(e,o.systemCount,l));return To({schemaVersion:1,generator:{name:"hostile-universe",version:o.systemCount>12?fn:a==="classic"?"1.2.0":"1.3.0",...n,...o.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:e,name:"Perseus Reach",config:o,systems:y.map((p,g)=>({...p,position:f[g]}))})}const pi={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},mi={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},gi={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},yi={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function vn(e){const t=e.appearance.seed,a=t%7,i=e.kind==="gas"?a===3?gi:a===2?yi:a===4?mi:pi:e.kind==="ice"?a%3===0?pi:mi:e.kind==="rocky"||a%2===0?yi:gi,s=1024,n=new Uint8Array(s*4),o=t%997/997*Math.PI*2,r=Q(t),c=Array.from({length:17},()=>({center:r(),width:.0014+.007*r(),depth:.29+.57*r()})),l=Array.from({length:5},()=>({center:r(),frequency:600+800*r(),strength:.12+.13*r()}));for(let u=0;u<s;u++){const h=(u+.5)/s,y=h+.012*Math.sin(o+h*12)*Math.sin(Math.PI*h);let f=.8+.13*Math.sin(y*97+o+1.5*Math.sin(y*28))+.07*Math.sin(y*411+2.7*Math.sin(y*59+o));for(const{center:w,frequency:S,strength:M}of l){const I=w-y;I>0&&I<.16&&(f+=M*Math.exp(-22*I)*Math.sin(S*I*(1+4*I)))}let p=1;for(const{center:w,width:S,depth:M}of c)p*=1-M*(1-$.smoothstep(Math.abs(y-w),0,S));let g=0,v=0,m=0,x=0;for(const[w,S,M,I]of i.bands){const R=Math.min(.013,(S-w)*.27),C=M*$.smoothstep(y,w,w+R)*(1-$.smoothstep(y,S-R,S));g+=C,v+=C*(I>>16),m+=C*(I>>8&255),x+=C*(I&255)}const b=u*4;if(g>0){const w=.65+.36*f+.08*Math.sin(o+y*39);n[b]=Math.min(255,v/g*w),n[b+1]=Math.min(255,m/g*w),n[b+2]=Math.min(255,x/g*(w+.038*Math.sin(y*49+o))),n[b+3]=Math.round(255*Math.min(1,g*f*p))}}const d=new $e(n,s,1);return d.colorSpace=Ni,d.generateMipmaps=!0,d.minFilter=ka,d.magFilter=ee,d.needsUpdate=!0,{texture:d,optics:new le(i.ice,i.dust)}}const Ae=Math.PI*2,fs=new D(0,1,0);function bn(e,t){const a=e.appearance.seed,i=At(e),s=Pa(e,t),n=Q(a),o=[];let r=Math.max(1,e.appearance.rings?.outerRadius??0);for(let c=0;c<s;c++){const l=Qi(a,c),d=1.65+n()*.8,u=.008+.032*n(),h=(r+l+d)/(1-u),y=new vt().setFromEuler(new Hs((n()-.5)*.12,n()*Ae,e.axialTilt,"ZYX")).multiply(new vt().setFromAxisAngle(fs,n()*Ae));o.push({id:e.id+".moon."+(c+1),name:e.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:h,gap:d,inner:o[c-1],plane:y,eccentricity:u,phase:n()*Ae,period:(e.kind==="gas"?.095:.065)*h**1.5}),r=h*(1+u)+l}return o}function ps(e,t){return e.phase+Ae*(t%e.period/e.period)}function ms(e,t,a,i){const s=e.settings,n=s.zoom,o=d=>d.radius*Ct(s.object("Moon",d.id),n),r=a.inner,c=r?ms(e,t,r,i)*(1+r.eccentricity)+o(r):i*Math.max(1,(t.appearance.rings?.outerRadius??0)*s.factor("naturalRings",e.mix,t.id)),l=i*a.gap*s.factor("moonOrbits",n,a.id);return(c+o(a)+l)/(1-a.eccentricity)}function Xr(e,t,a,i){const s=e.settings,n=At(t)*Ct(s.object("Planet",t.id),s.zoom),o=ms(e,t,a,n),r=ps(a,s.days("moonOrbit",i,a.id)),c=a.eccentricity;let l=r;for(let d=0;d<2;d++)l-=(l-c*Math.sin(l)-r)/(1-c*Math.cos(l));return new D(o*(Math.cos(l)-c),0,-o*Math.sqrt(1-c*c)*Math.sin(l)).applyQuaternion(a.plane)}function tl(e,t,a){return e.setFromAxisAngle(fs,ps(t,a)+Math.PI).premultiply(t.plane)}function el(e,t,a,i,s){const n=t.light,o=t.orbitRadius(e.id),r=new ce,c=new ce;r.add(c),a.add(r),c.rotation.z=e.axialTilt;const l=e.appearance.rings,d=l?vn(e):null,u=new le(l?.innerRadius??0,l?.outerRadius??0),h=1+e.appearance.atmosphere*(e.kind==="desert"?.105:.071),y=new ut(s.sphere,new nt({vertexShader:ci,fragmentShader:ui,transparent:!0,uniforms:{...s.medium,uBase:{value:new at(e.appearance.color)},uAccent:{value:new at(e.appearance.accent)},...n,uReceiver:{value:i},...ti(),...s.surfaces.uniforms(e.kind,e.appearance.seed),uGrain:{value:s.noise},uFineSurfaceLight:s.fineSurfaceLight,uCloudPhase:s.clouds,uWeatherTime:s.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:s.sphere.parameters.widthSegments},uDetailSwitches:s.detailSwitches,uSettled:{value:0},uRingMap:{value:d?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new D(-Math.sin(e.axialTilt),Math.cos(e.axialTilt),0)},uRingBounds:{value:u},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:e.appearance.atmosphere},uAtmosphereColor:{value:new at(e.appearance.atmosphereColor)}}}));c.add(y);let f=null;e.kind==="gas"&&(f=new ut(s.sphere,new nt({vertexShader:Xo,fragmentShader:tn,transparent:!0,depthWrite:!1,uniforms:{...y.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),f.scale.setScalar(1.017),f.visible=!1,c.add(f));let p=null;e.appearance.atmosphere>0&&(p=new ut(s.sphere,new nt({vertexShader:ya,fragmentShader:en,transparent:!0,depthWrite:!1,side:Ks,blending:Wt,uniforms:{...s.medium,uColor:{value:new at(e.appearance.atmosphereColor)},uShell:{value:h},uCasterMask:y.material.uniforms.uCasterMask,uNearbyCount:y.material.uniforms.uNearbyCount,uNearby:y.material.uniforms.uNearby,...n,uReceiver:{value:i},uOpacity:{value:e.appearance.atmosphere}}})),p.scale.setScalar(h),e.kind==="gas"&&(p.scale.y*=.955),p.renderOrder=1,c.add(p));let g=null;d&&l&&(g=new ut(new Ys(l.innerRadius,l.outerRadius,192),new nt({vertexShader:ya,fragmentShader:an,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:He,uniforms:{...s.medium,uColor:{value:new at(l.color)},...n,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:d.texture},uCasterMask:{value:0},uNearbyCount:y.material.uniforms.uNearbyCount,uNearby:y.material.uniforms.uNearby,uOptics:{value:d.optics},uOpacity:{value:l.opacity}}})),g.rotation.x=Math.PI/2,g.renderOrder=2,c.add(g));const v=Array.from({length:192},(b,w)=>{const S=w/192*Math.PI*2,M=o;return t.orbitalOffset(Math.cos(S)*M,Math.sin(S)*M)}),m=new Qs(new Ht().setFromPoints(v),new Js({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));a.add(m);const x=bn(e,i).map(b=>{const w=(e.appearance.seed^Math.imul(1+Math.floor(b.phase*937),2654435761))>>>0,S=new nt({vertexShader:ci,fragmentShader:ui,transparent:!0,uniforms:{...y.material.uniforms,...s.surfaces.uniforms("rocky",w,!0),uMeshSegments:{value:s.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new at("#778492")},uAccent:{value:new at("#c4c6bd")},...ti(),uRingBounds:{value:new le},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),M=new ut(s.moonSphere,S);return a.add(M),{data:b,mesh:M}});return{data:e,index:i,moons:x,orbitRadius:o,root:r,tilt:c,surface:y,clouds:f,atmosphere:p,rings:g,orbit:m}}function xn(e,t,a,i){const s=t/Math.max(1,a);e.uReliefScale.value=.78+.1*$.smoothstep(s,.35,1.65),e.uMeshSegments.value=$.clamp(t*.32,12,i)}function al(e,t,a,i){e.surface.geometry=t,xn(e.surface.material.uniforms,a,i,t.parameters.widthSegments),e.clouds&&(e.clouds.geometry=t)}function il(e,t,a,i,s,n){e.root.position.copy(a),e.root.scale.setScalar(i),e.surface.rotation.y=Ji(e.data,t.spinDays(e.data,s)),e.surface.material.uniforms.uSurfaceDetail.value=1,e.surface.material.uniforms.uOpacity.value=1,e.surface.material.uniforms.uAtmosphere.value=n.atmosphere?e.data.appearance.atmosphere:0,e.atmosphere&&(e.atmosphere.visible=n.atmosphere,e.atmosphere.material.uniforms.uOpacity.value=e.data.appearance.atmosphere),e.clouds&&(e.clouds.visible=n.weather,e.clouds.rotation.y=e.surface.rotation.y,e.clouds.material.uniforms.uOpacity.value=1);const o=e.data.appearance.rings;if(e.rings&&o){const r=t.settings.factor("naturalRings",t.mix,e.data.id);e.rings.visible=n.rings,e.rings.scale.setScalar(r),e.surface.material.uniforms.uRingBounds.value.set(o.innerRadius*r,o.outerRadius*r),e.surface.material.uniforms.uRingOpacity.value=n.rings?o.opacity:0}}function sl(e){e.surface.material.dispose(),e.clouds?.material.dispose();for(const t of e.moons)t.mesh.material.dispose();e.atmosphere?.material.dispose(),e.orbit.geometry.dispose(),e.orbit.material.dispose(),e.rings?.geometry.dispose(),e.rings?.material.uniforms.uRingMap.value.dispose(),e.rings?.material.dispose()}const wn=60;function Sn(e,t,a){const i=(e.freightDuty??={})[t]??=[],s=i.at(-1);if(s&&s.lane?.from===a?.from&&s.lane?.to===a?.to)return;s?.since===e.time&&i.pop(),i.push({since:e.time,...a&&{lane:a}});const n=e.time-2*wn;for(;i.length>1&&i[1].since<=n;)i.shift()}const vi={Armory:["WeaponsSystems"],Foundry:["Deflectors"],Assembler:["PlasmaModules","EnergyFieldModules","GateScramblers"]},gs=["EnergyShields","PlasmaModules"],ys=[...gs,"EnergyFieldModules"],Mn=[...ys,"GateScramblers"],vs=["PlasmaModules"],Rn=[...vs,"EnergyFieldModules"];function oe(e,t){return e!=="Assembler"?vi[e]:t?.foundryKineticShields?t.gateScramblers?vi.Assembler:t.energyBeamAbsorption?Rn:vs:t?.gateScramblers?Mn:t?.energyBeamAbsorption?ys:gs}const za={GateScramblers:["Deflectors","WeaponsSystems","Fissiles"],WeaponsSystems:["Fissiles","Volatiles"],Deflectors:["Metals","Crystals"],EnergyShields:["Deflectors","Fissiles"],EnergyFieldModules:["Deflectors","Crystals"],PlasmaModules:["WeaponsSystems","Crystals"]};function La(e,t,a){return e?.equipment?.[t]?.[a]??1}const In=e=>e==="energy"?"EnergyFieldModules":"EnergyShields";function bs(e,t){if(t.foundryKineticShields&&e!=="energy")return[["Deflectors",1]];const a=In(e);return za[a].map(i=>[i,La(t,a,i)])}const Yt=e=>Math.min(1,Math.max(0,e)),wt=e=>{const t=Yt(e);return t*t*(3-2*t)},kn=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],ua=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function ba(e,t,a,i,s){const n=Math.min(1.5,i*.15);if(!t||a<=0||a>=n)return;const o=s*a*(1-a/n)**3;for(let r=0;r<3;r++)e[r]+=t[r]*o}function bi(e,t,a){if(Array.isArray(t))return{center:t,radius:0,angle:0};const i=e.center(t.planetId,a),s=e.scaleAt(t.planetId);return{center:[i[0],t.height*s,i[2]],radius:t.radius*s,angle:t.angle,id:t.planetId}}function Da(e,t,a,i,s){const n=bi(e,t,i),o=bi(e,a,s),r=o.center[0]-n.center[0],c=o.center[2]-n.center[2],l=Math.hypot(r,c),d=Math.atan2(c,r),u=Math.cos(d),h=Math.sin(d),y=ua(n.angle,d),f=ua(o.angle,d+Math.PI),g=(Math.sign(-h*n.center[0]+u*n.center[2])||1)*(.15+.055*Math.sin(n.angle+.7*o.angle)),v=l-n.radius-o.radius,m=F=>Math.min(.46,Math.max(.055,2.5*F/Math.max(1,l))),x=m(n.radius),b=m(o.radius),w=n.id===o.id,S=F=>[F.center[0]+F.radius*Math.cos(F.angle),F.center[1],F.center[2]+F.radius*Math.sin(F.angle)],M=S(n),I=S(o),R=[0,0,0],C=e.bodies.map(({id:F,radius:T})=>{const z=T*e.scaleAt(F),O=F?e.center(F,i):R,W=F?e.center(F,s):R,U=(et,J)=>Math.hypot(et[0]-J[0],et[2]-J[2])-z,V=Math.max(.02,Math.min(z,.9*U(M,O),.9*U(I,W))),A=z+V,q=(Math.sqrt(A*A+8*z*z)-A)/2,G=Math.sqrt(Math.max(0,z*z-q*q)),H=l?Yt(((O[0]+W[0])*.5-n.center[0])*u/l+((O[2]+W[2])*.5-n.center[2])*h/l):.5,ot=Math.sign(F===n.id?M[1]:F===o.id?I[1]:M[1]+(I[1]-M[1])*H)||1;return{id:F,r:z,edge:A,margin:V,tangent:q,height:G,sign:ot}});function L(F,T){for(const{id:z,r:O,edge:W,margin:U,tangent:V,height:A,sign:q}of C){const G=z?e.center(z,T):R,H=F[0]-G[0],ot=F[2]-G[2],et=H*H+ot*ot;if(et>=W*W)continue;const J=Math.sqrt(et),rt=J<=V?Math.sqrt(O*O-J*J):A*((W-J)/(W-V))**2,ht=q*F[1],ft=Math.min(.18,rt*.25);if(ht>=rt+ft)continue;const pt=Math.max(0,ht),bt=pt<=rt-ft?rt-pt:(rt+ft-pt)**2/(4*ft);F[1]+=q*(bt-Math.min(0,ht)*wt((W-J)/U))}return F}function P(F,T){const z=Yt(T);if(w){const A=e.center(n.id,F),q=n.angle+ua(o.angle,n.angle)*z,G=n.radius+(o.radius-n.radius)*z;return[A[0]+G*Math.cos(q),n.center[1]+(o.center[1]-n.center[1])*z,A[2]+G*Math.sin(q)]}const O=n.radius+v*z,W=4*g*v*z*(1-z),U=[n.center[0]+u*O-h*W,n.center[1]+(o.center[1]-n.center[1])*z,n.center[2]+h*O+u*W],V=z<x?n:z>1-b?o:void 0;if(V?.id){const A=1-wt(V===n?z/x:(1-z)/b),q=(V===n?y:f)*A,G=U[0]-V.center[0],H=U[2]-V.center[2],ot=e.center(V.id,F);U[0]=V.center[0]+G*Math.cos(q)-H*Math.sin(q)+(ot[0]-V.center[0])*A,U[2]=V.center[2]+G*Math.sin(q)+H*Math.cos(q)+(ot[2]-V.center[2])*A}return U}return{sample:P,clear:L,span:Math.hypot(r,o.center[1]-n.center[1],c)}}const Cn=3;function xi(e,t,a,i){let s=t[1];for(const{planetId:n,mount:o,radius:r}of i){const c=e.center(n,a),l=e.scaleAt(n),d=(o?.radius??0)*l,u=o?.angle??0,h=c[0]+d*Math.cos(u),y=c[2]+d*Math.sin(u),f=Math.hypot(t[0]-h,t[2]-y),p=(r+Cn)*l;if(f>=2*p)continue;const g=c[1]+(o?.height??0)*l,v=p*(1-(f/(2*p))**2)**2,m=Math.min(0,s-g)*wt(f/p-1);s=Math.max(s,g+v+m)}return s}function Je(e,t,a,i,s){if(!i?.length)return t;const n=xi(e,t,a,i);if(s&&a<s.start+3&&n>t[1]){const{from:o,start:r}=s,c=e.center(o.planetId,r),l=e.scaleAt(o.planetId),d=[c[0]+o.radius*l*Math.cos(o.angle),o.height*l,c[2]+o.radius*l*Math.sin(o.angle)];if(xi(e,d,r,i)>d[1]+1e-6)return t[1]+=(n-t[1])*wt((a-r)/3),t}return t[1]=n,t}const Y=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],_=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],B=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],kt=e=>Math.hypot(...e),Z=e=>B(e,1/(kt(e)||1)),Zt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Fe=(e,t)=>kt(e)>t?B(Z(e),t):e,da=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Re(e,t,a){const i=e.scaleAt(t.planetId);return Y(e.center(t.planetId,a),[i*t.radius*Math.cos(t.angle),i*t.height,i*t.radius*Math.sin(t.angle)])}function wi(e,t,a,i){const n=B(_(e.center(t.planetId,a+.02),e.center(t.planetId,a-.02)),25);return Y(n,B(i,e.scaleAt(t.planetId)))}function xs(e,t,a,i,s,n,o){const r=Array.isArray(t),c=r?t:Re(e,t,i),l=Re(e,a,s),d=r?n:wi(e,t,i,n),u=wi(e,a,s,o),h=s-i,y=Da(e,a,t,s,i);return f=>{if(f>s)return Re(e,a,f);if(f<i&&!r)return Re(e,t,f);const p=Yt((f-i)/h),g=wt(p),v=h*p*(1-p)**2,m=-h*p*p*(1-p),x=[0,0,0];for(let b=0;b<3;b++)x[b]=c[b]+(l[b]-c[b])*g+d[b]*v+u[b]*m;return y.clear(x,f)}}const xa=(e,t,a)=>e+(t-e)*a,ws=(e,t)=>{if(e.kind==="orbit")return{...e.berth,angle:e.berth.angle+(t-e.since)*e.rate};if(e.kind==="transfer")return e.to;const a=wt((t-e.start)/(e.end-e.start)),i=Math.atan2(Math.sin(e.to.angle-e.from.angle),Math.cos(e.to.angle-e.from.angle));return{planetId:e.to.planetId,angle:e.from.angle+i*a,radius:xa(e.from.radius,e.to.radius,a),height:xa(e.from.height,e.to.height,a)}};function Ss(e,t,a=Ye.idleRate){return{kind:"orbit",berth:{...e},since:t,rate:a}}function ol(e,t,a,i=Ye){const s=Math.abs(Math.atan2(Math.sin(t.angle-e.angle),Math.cos(t.angle-e.angle)));return{kind:"local",from:e,to:t,start:a,end:a+i.dockingSeconds+s*e.radius/(i.cruiseSpeed/2)}}function Pn(e,t){return{cruiseSpeed:e.cruiseSpeed*(t?.72:1),dockingSeconds:e.dockingSeconds*(t?.55:1)}}function qe(e,t,a,i,s=Pn(e.rulebook.traffic,e.rulebook.economy.parallelFreight).cruiseSpeed,n){let o=2*e.rulebook.traffic.liftSeconds;const r=e.point(t,i);for(let c=0;c<5;c++){const l=e.point(a,i+o);o=2*e.rulebook.traffic.liftSeconds+Math.hypot(r[0]-l[0],r[1]-l[1],r[2]-l[2])/s}return{kind:"transfer",from:t,to:a,start:i,end:i+o,...n}}function Ms(e,t){const a=(n,o)=>{if(!t.avoidLasers?.length)return n;const r=n[1];if(Je(e,n,o,t.avoidLasers,t.gateAperture==="from"||t.gateAperture==="both"?void 0:t),t.gateAperture){const c=Math.min(3,(t.end-t.start)/3),l=t.gateAperture==="to"?1:wt((o-t.start)/c),d=t.gateAperture==="from"?1:wt((t.end-o)/c);n[1]=xa(r,n[1],l*d)}return n};if(t.attackVelocity){const n=xs(e,t.from,t.to,t.start,t.end,t.departureVelocity??[0,0,0],t.attackVelocity);return o=>a(n(o),o)}const i=Da(e,t.from,t.to,t.start,t.end),s=t.end-t.start;return n=>{const o=i.sample(n,wt((n-t.start)/s));return ba(o,t.departureVelocity,n-t.start,s,e.scaleAt(t.from.planetId)),ba(o,t.arrivalVelocity,t.end-n,s,-e.scaleAt(t.to.planetId)),a(i.clear(o,n),n)}}const Si=new WeakMap;function ie(e,t,a){if(t.kind!=="transfer")return Je(e,e.point(ws(t,a),a),a,t.avoidLasers);let i=Si.get(e);i||Si.set(e,i=new WeakMap);let s=i.get(t);return s||i.set(t,s=Ms(e,t)),s(a)}const Rs=(e,t,a=0,i=!1)=>({...e.berth(t,a),radius:e.ringRadius(t)*(i?Zi:1),height:.65});function An(e,t,a){e.installations.push(t);const i=t.kind==="Shipyard"?a.rulebook.combat.shipyard:a.rulebook.combat.producer;i&&(e.combat.emplacements[t.id]={integrity:i.integrity,nextShot:e.time})}function nl(e,t,a,i,s,n="player",o=a,r){const c={id:ei(e,"base"),systemId:s.system.id,planetId:t,kind:a,owner:n,typeId:o,...r?.outerOrbit&&{outerOrbit:!0}};An(e,c,s),r&&(e.independentProducerId=c.id),tt(a)&&(c.factory={readyAt:e.time},e.yardBatches[c.id]=[]),a==="Shipyard"||a==="ShieldGenerator"?(a==="ShieldGenerator"&&(c.shield={powered:!1}),e.yardBatches[c.id]=[]):a==="Artillery"?c.battery={chargeSeconds:0,utilization:0}:a==="Gate"&&no(e,c,s);const l=!r&&Qe(i)&&e.industrialFactions.includes(n);if(l||zt(a)||tt(a)){const d=tt(a)?oe(a,i.industry)[0]:zt(a)?qt(a):"Metals";if(i.flow&&(c.ftlCargoIds=[]),e.returned[c.id]=0,l){const h=e.ships.find(y=>y.kind==="Cargo"&&y.owner===n&&y.systemFreight?.systemId===s.system.id);if(h)return c.ftlCargoId=h.id,c.ftlCargoIds=[h.id],c}const u=l||r?1:i.flow?.freightersPerProducer??1;for(let h=0;h<u;h++){const y=ei(e,"freighter"),f=Rs(s,t,2+h,c.outerOrbit);l&&Sn(e,y),c.ftlCargoId??=y,c.ftlCargoIds?.push(y);const p=l?e.installations.filter(g=>g.owner===n&&g.systemId===s.system.id&&g.id!==e.independentProducerId):[];for(const g of p)g.ftlCargoId=y,g.ftlCargoIds=[y];ro(e,{id:y,systemId:s.system.id,kind:"Cargo",owner:c.owner,integrity:s.rulebook.civilianIntegrity.Cargo,mode:"ftl",...l&&{systemFreight:{systemId:s.system.id,portId:p[0].id}},originId:c.id,home:{systemId:s.system.id,berth:f},resource:d,capacity:l?i.ftlCargoCapacity:Kt(i,d,"ftl"),payload:0,stage:"docked",motion:Ss(f,e.time,0)})}}return c}function Te(e,t,a,i,s=!1,n=-1/0){const o=t/(2*i),r=a/(2*i);let c=1/0,l=-1/0,d=1/0,u=-1/0,h=-1/0,y=1/0;for(const[b,w,S]of e)c=Math.min(c,b-o*w),l=Math.max(l,b+o*w),d=Math.min(d,S-r*w),u=Math.max(u,S+r*w),h=Math.max(h,w),y=Math.min(y,w);const f=(c+l)/2,p=(d+u)/2,g=(h+y)/2,v=Math.max(n,(l-c)/(2*o),(u-d)/(2*r),h+(h-y)*.08+1e-5),m=(b,w)=>{const S=e.map(([I,R,C])=>[(I-b)*i/(v-R),(C-w)*i/(v-R)]);let M=1/0;for(let I=1;I<S.length;I++)for(let R=0;R<I;R++){const C=S[I][0]-S[R][0],L=S[I][1]-S[R][1];M=Math.min(M,C*C+L*L)}return Math.sqrt(M)},x={center:[f,g,p],distance:v-g,gap:m(f,p)};if(s){const b=Math.max(0,o*v-(l-c)/2),w=Math.max(0,r*v-(u-d)/2);for(const S of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const M=f+S*b,I=p+S*w,R=m(M,I);R>x.gap+1&&(x.center=[M,g,I],x.gap=R)}}return x}const Mi=2*Math.PI,Fn=3,Tn=2;function zn(e){const t=Mi*e(),a=Mi*e(),i=2*e()-1,s=Math.sqrt(1-i*i),n=Math.sin(t),o=Math.cos(t),r=Math.sin(a),c=Math.cos(a);return[[o*c-i*n*r,s*r,-n*c-i*o*r],[s*n,i,s*o],[o*r+i*n*c,-s*c,-n*r+i*o*c]]}function gt(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}const wa=[[1,0,0],[0,1,0],[0,0,1]];function Ln(e){return Math.min(Te(e,760,570,1e3).gap,Te(e,750,505,1120).gap,Te(e,670,560,840).gap)}function Sa(e,t,a=!0){const i=Q(it("chart-planes/"+t)),s=[];for(let l=1;l<e.length;l++){const d=e[l];for(let u=0;u<l;u++){const h=e[u];s.push([d[0]-h[0],d[1]-h[1],d[2]-h[2]])}}s.sort((l,d)=>gt(l,l)-gt(d,d));let n=-1,o;const r=l=>{if(a&&!s.every(h=>{const y=gt(h,l[0]),f=gt(h,l[1]),p=gt(h,l[2]);return y*y+p*p>=Fn**2&&f*f+Math.min(y*y,p*p)>=Tn**2}))return;const d=e.map(h=>[gt(h,l[0]),gt(h,l[1]),gt(h,l[2])]),u=Ln(d);u>n&&(n=u,o=l)};r(wa);const c=e.length<=12?512:4096;for(let l=0;l<8192&&(l<c||!o);l++)r(zn(i));for(const l of[.16,.08,.04,.02,.01])for(let d=0;o&&d<8;d++){const u=n;for(let h=0;h<3;h++)for(const y of[-1,1]){const f=(h+1)%3,p=(h+2)%3,g=o[f],v=o[p],m=Math.cos(l),x=y*Math.sin(l),b=[...o];b[f]=g.map((w,S)=>w*m+v[S]*x),b[p]=v.map((w,S)=>w*m-g[S]*x),r(b)}if(n===u)break}return o}function rl(e,t){const a=Sa(e,t);return a&&e.map(i=>[gt(i,a[0]),gt(i,a[1]),gt(i,a[2])])}function ll(e){return dt(22,110,e)}function cl(e){return 30*(e/.1)**.75}const ul=e=>1-.64*e;function Dn(e,t){return{visibility:dt(Math.max(30,.045*t),Math.max(90,.12*t),e),detail:dt(.5,1.1,e/t)}}const On=new D(0,1,0);class Oa{profile=lo();time=new co;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(t){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const a=(i,s,n)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],n),this.bodyReferences.set(this.subject(i,s),{family:i,radius:n})};for(const i of t)i.planets.forEach((s,n)=>{const o=At(s);a("Planet",s.id,o);for(let r=0;r<Pa(s,n);r++)a("Moon",s.id+".moon."+(r+1),o*Qi(s.appearance.seed,r))});this.updateShipScale()}updateShipScale(){const{Moon:t,Planet:a}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(t.near,t.far),this.smallestRadius.Planet*Math.min(a.near,a.far));for(const s in this.profile.overrides){const n=this.bodyReferences.get(s),o=this.profile.overrides[s].object;if(!n||!o)continue;const r=this.profile.objects[n.family];i=Math.min(i,n.radius*Math.min(o.near??r.near,o.far??r.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/Xi.Capital)}subject(t,a){return"view/"+this.namespace+"/"+t+"/"+a}object(t,a){const i=this.profile.objects[t],s=a&&this.profile.overrides[this.subject(t,a)]?.object,n=s?{...i,...s}:i,o=uo(t,n.fallback);return o===n.fallback?n:{...n,fallback:o}}days(t,a,i){const s=this.time.hasIndividualClocks?this.subject(ai[t],i):void 0;return this.time.sample(t,a,s)/ho[t]}prepare(t,a,i){this.zoom=Pe(a),this.updateShipScale(),this.orbitalSpread=1-dt(Math.log(26),Math.log(320),Math.log(Math.max(1,a))),this.time.update(t,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(t,a=this.zoom,i){const s=this.profile.curves[t],n=ai[t],o=n&&i&&this.profile.overrides[this.subject(n,i)]?.curves?.[t];return Ct(o?{...s,...o}:s,a)}}class dl extends Oa{constructor(t){super(),this.main=t,this.profile=t.profile,this.namespace=t.namespace}main;object(t,a){const i=super.object(t,a);return{...i,far:i.near,minimum:0,threshold:0,fallback:"model"}}days(t,a,i){return this.main.days(t,a,i)}}function ha(e,t,a){const i=t.matrixWorldInverse.elements,s=-(i[2]*e.x+i[6]*e.y+i[10]*e.z+i[14]);return 2*Math.max(t.near,s)/(Math.max(1,a)*t.projectionMatrix.elements[5])}class En{constructor(t,a=new Oa){this.space=t,this.settings=a,this.orbitalRotation=new vt().setFromAxisAngle(On,t.system.plane.node);const i=Math.cos(t.system.plane.node),s=Math.sin(t.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(i,s),v:this.orbitalOffset(-s,i)},this.light=fo(this.origin,Yi(t.system.star.temperatureK)),this.baseOrbits=Ca(t.system);for(const n of t.system.planets)this.orbitSamples.set(n.id,{planet:n,day:NaN,x:0,z:0});t.system.planets.forEach((n,o)=>this.moons.set(n.id,Array.from({length:Pa(n,o)},(r,c)=>n.id+".moon."+(c+1)))),this.flightFrame={bodies:t.bodies,center:(n,o)=>{const r=this.orbitBearing(n,o*t.daysPerSecond),c=this.orbitRadius(n);return[r.x*c,0,r.z*c]},scaleAt:n=>n?this.attachmentScale(n):Ct(this.settings.object("Star",t.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new D;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Ee*this.settings.interstellarScale)}surveyCenter(){return new D(...this.space.system.position).multiplyScalar(Ee*this.settings.factor("systems",1))}updateCamera(t,a){this.camera=t,this.height=a,this.updateOrigin(),this.mix=Pe(t.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const t=16,a=this.surveyRadius/Math.cos(Math.PI/t),i=Math.max(ae(this.space.system),...this.space.system.planets.map(s=>{const n=this.settings.object("Planet",s.id),o=Math.max(this.settings.factor("naturalRings",0,s.id),this.settings.factor("naturalRings",1,s.id));return At(s)*Math.max(n.near,n.far)*Math.max(1,(s.appearance.rings?.outerRadius??0)*o)}));this.surveyBounds.length=0;for(let s=0;s<t;s++){const n=2*Math.PI*s/t;this.surveyBounds.push({offset:this.orbitalOffset(a*Math.cos(n),a*Math.sin(n)).toArray(),radius:i})}}placeOrbits(t,a){const i=(l,d)=>a===void 0?Math.max(this.settings.factor(l,0,d),this.settings.factor(l,1,d)):this.settings.factor(l,a,d),s=(l,d)=>{const u=this.settings.object(l,d);return a===void 0?Math.max(u.near,u.far):Ct(u,a)};let o=ae(this.space.system)*s("Star",this.space.system.star.id),r=0,c=0;for(const l of this.space.system.planets){const d=i("orbits",l.id),u=i("naturalRings",l.id);r===0&&(o+=8*d);const h=s("Planet",l.id),y=At(l)*h*Math.max(1,(l.appearance.rings?.outerRadius??0)*u),f=l.orbit.radiusAU,p=48*Math.log2(1+1.8*f)+210*f*t,g=Math.max(c+(p-r)*d,o+y+5*d);c=g,r=p,a!==void 0&&(this.orbits.set(l.id,g),this.planetScales.set(l.id,h),this.attachments.set(l.id,h),this.boundaryScale=g/this.baseOrbits.get(l.id)),o=g+y}return o}orbitRadius(t){return this.orbits.get(t)}get outerOrbitRadius(){const t=this.space.system.planets;return this.orbitRadius(t[t.length-1].id)}get outerOrbitPixels(){const t=this.camera?ha(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/t}get localTraffic(){const t=this.height*Math.min(1,this.camera?.aspect??1);return Dn(this.outerOrbitPixels,t)}flightDetailAt(t){const{detail:a,visibility:i}=this.localTraffic,s=t.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-a)*i*(1-dt(1,2,s))}orbitBearing(t,a){const i=this.orbitSamples.get(t),s=this.settings.days("planetOrbit",a,t);if(s!==i.day){const n=i.planet,o=ts(n,s*Math.min(1,n.orbit.periodDays/40));i.day=s,i.x=Math.cos(o),i.z=Math.sin(o)}return i}centerDays(t,a){const i=this.orbitBearing(t,a),s=this.orbitRadius(t);return new D(i.x*s,0,i.z*s)}center(t,a){return this.centerDays(t,a*this.space.daysPerSecond)}spinDays(t,a){return this.settings.days("planetSpin",a,t.id)*Math.min(1,t.rotationHours/96)}orbitalOffset(t,a){return new D(t,0,a).applyQuaternion(this.orbitalRotation)}global(t){return t.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(t){return t.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(t,a,i,s,n){const o=this.camera?ha(i,this.camera,this.height):.01,r=this.camera?Pe(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(Xi,t),l=c?a*this.settings.shipScale:a,d=this.settings.object(t,s);return n&&(t==="Fighter"||t==="Capital")&&(d.fallback==="light"||d.fallback==="icon")&&(n={detail:n.detail,visibility:1,resolveHull:!0}),ii(d,l,r,o,n,c)}sizePlanet(t,a){const i=this.look("Planet",At(t),a,t.id),s=i.radius/At(t);return this.planetScales.set(t.id,s),this.attachments.set(t.id,s),i}planetScale(t){return this.planetScales.get(t)}ringMetrics(t,a,i,s=!1,n=0,o=as(a,s),r=!1,c){const l=this.space.planet(t),d=this.planetScale(t),u=this.space.ringRadius(t),h=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,t)),y=(At(l)*h+.15)*d,f=Math.max(y,u*d),p=f*(r?Zi:1);this.attachments.set(t,f/u);const g=Ji(l,this.spinDays(l,n*this.space.daysPerSecond))+po(l,a),v=Math.cos(l.axialTilt),m=Math.sin(l.axialTilt),x=new D,b=new D,w=new D;let S=0,M=1/0;for(let V=0;V<o;V++){const A=g-yo(V),q=p*Math.cos(A);if(a==="Gate"?b.copy(mo(u,c)).multiplyScalar(f/u).applyQuaternion(this.orbitalRotation).add(i):b.set(q*v,q*m,-p*Math.sin(A)).add(i),!this.camera){x.copy(b);break}w.copy(b).project(this.camera);const G=Math.abs(w.z)>1?1/0:Math.max(Math.abs(w.x),Math.abs(w.y));if((V===0||G<M)&&(M=G,S=V,x.copy(b)),G<=1)break}const I=this.camera?Pe(this.camera.position.distanceTo(x)):this.mix,R=this.settings.object(a,t);let C=Math.min(1,Ct(R,I),Ct(this.settings.object("Planet",t),I),Ct(this.settings.object("Moon"),I));for(const V of this.moons.get(t)??[])C=Math.min(C,Ct(this.settings.object("Moon",V),I));const P=Math.min(go(l)*C,this.settings.smallestDisplayedBodyRadius)*vo(a,s),F=this.camera?ha(x,this.camera,this.height):.01,T=Math.max(28,2*R.minimum),z=dt(T,T*2,p/F),O=Math.min(R.threshold,Math.max(3,R.threshold*.25)),W=R.fallback==="icon"||R.fallback==="light"?R.threshold+(O-R.threshold)*z:R.threshold;return{look:ii({...R,near:1,far:1,threshold:W},P,I,F,void 0,!0),world:x,sector:S,scale:p/u,moduleScale:P/p,physicalRadius:P}}attachmentScale(t){return this.attachments.get(t)??1}capitalPoint(t,a,i){const s=this.space.center(a,i),n=this.space.ringRadius(a),o=this.space.rulebook.combat.capital.range,r=Math.hypot(t[0]-s[0],t[1]-s[1],t[2]-s[2]),c=dt(n+o,n+3*o,r);if(c>=1)return this.combatPoint(t,i);const l=this.near(t,a,i);return c>0?l.lerp(this.combatPoint(t,i),c):l}combatPoint(t,a){const i=this.space.system.planets;if(!i.length)return new D(...t);const s=i.map(c=>{const l=this.space.center(c.id,a);return Math.hypot(t[0]-l[0],t[1]-l[1],t[2]-l[2])}),n=Math.max(1e-6,Math.min(...s)),o=new D;let r=0;for(let c=0;c<i.length;c++){const l=1-dt(1,1.8,s[c]/n);l&&(o.addScaledVector(this.near(t,i[c].id,a),l),r+=l)}return o.multiplyScalar(1/r)}near(t,a,i){const s=this.space.center(a,i);return new D(t[0]-s[0],t[1]-s[1],t[2]-s[2]).multiplyScalar(this.attachmentScale(a)).add(this.center(a,i))}eventPoint(t,a){let i=this.eventPoints.get(t);if(!i||i.time!==a){const s=this.closestPlanet(t,a);i={time:a,planet:s,bearing:this.center(s,a).normalize(),offset:new D(...t).sub(new D(...this.space.center(s,a)))},this.eventPoints.set(t,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(t){if(t.kind!=="transfer")return i=>this.near(ie(this.space,t,i),t.kind==="orbit"?t.berth.planetId:t.to.planetId,i);const a=Ms(this.flightFrame,t);return i=>new D(...a(i))}motion(t,a){return this.motionSampler(t)(a)}closestPlanet(t,a){let i=this.space.system.planets[0],s=1/0;for(const n of this.space.system.planets){const o=this.space.center(n.id,a),r=Math.hypot(t[0]-o[0],t[2]-o[2]);r<s&&(i=n,s=r)}return i.id}}class hl{constructor(t,a=new Oa){this.galaxy=t,this.settings=a;const i=/^1\.[0-6]\.\d+-strategic\d+$/.test(t.world.generator.version),s=t.world.systems.map(o=>o.position),n=i?Sa(s,t.world.seed)??Sa(s,t.world.seed,!1)??wa:wa;this.chartRight=new D(...n[0]),this.chartUp=new D(...n[1]),this.chartDown=new D(...n[2]),this.chartRotation=new vt().setFromRotationMatrix(new ke().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),a.namespace=JSON.stringify([t.world.systems[0].id,t.world.seed]),a.setShipReferences(t.world.systems),this.systems=new Map([...t.systems].map(([o,r])=>[o,new En(r,a)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new D;galaxyBounds=[];fitChart=(t,a,i)=>{if(this.framed?.width===t&&this.framed.height===a&&this.framed.focal===i)return this.framed.view;let s=-1/0;const n=[...this.systems.values()].map(g=>{const v=g.surveyCenter(),m=v.dot(this.chartUp);return s=Math.max(s,m+g.surveyRadius*i/50),[v.dot(this.chartRight),m,v.dot(this.chartDown)]}),o=Math.min(50,Math.min(t,a)*.13),r=n.length>6,c=Te(n,Math.max(1,t-2*o),Math.max(1,a-2*o),i,r,r?s:-1/0),[l,d,u]=c.center,h=this.chartRight.clone().multiplyScalar(l).addScaledVector(this.chartUp,d).addScaledVector(this.chartDown,u),y=Math.min(16,Math.max(10,c.gap-42)),f=r&&c.gap>=12?Math.max(5,(c.gap-y)/2):1/0,p={center:h.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:f};return this.framed={width:t,height:a,focal:i,view:p},p};measureFraming(){this.framed=void 0;const t=new D(1/0,1/0,1/0),a=new D(-1/0,-1/0,-1/0),i=[...this.systems.values()].map(s=>{s.measureSurvey();const n=s.surveyCenter();return t.min(n.clone().addScalar(-s.surveyRadius)),a.max(n.clone().addScalar(s.surveyRadius)),{center:n,radius:s.surveyRadius}});this.galaxyCenter.addVectors(t,a).multiplyScalar(.5),this.galaxyBounds.length=0;for(const s of i)this.galaxyBounds.push({offset:s.center.sub(this.galaxyCenter).toArray(),radius:s.radius})}system(t){return this.systems.get(t)}captureMapPoint(t,a){return this.mapPointAnchor(t,a).project}systemAtMapPoint(t,a){return this.mapPointAnchor(t,a).systemId}mapPointAnchor(t,a){const i=t.clone().divideScalar(this.settings.interstellarScale);let s,n=r=>r.copy(i).multiplyScalar(this.settings.interstellarScale),o=1/0;for(const r of this.systems.values()){const c=t.clone().sub(r.origin),l=c.lengthSq(),d=r.outerOrbitRadius**2;if(!(l>4*d)){l<=d&&l<o&&(o=l,s=r.space.system.id,n=u=>u.copy(r.origin).add(c));for(const u of r.space.system.planets){const h=r.centerDays(u.id,a).applyQuaternion(r.orbitalRotation),y=c.distanceToSquared(h);if(y>d||y>=o)continue;o=y,s=r.space.system.id;const f=c.clone().sub(h),p=h.normalize();n=g=>g.copy(r.origin).addScaledVector(p,r.orbitRadius(u.id)).add(f)}}}return{systemId:s,project:n}}prepare(t,a,i){this.settings.prepare(t,a,i);for(const s of this.systems.values())s.updateOrigin()}updateCamera(t,a){for(const i of this.systems.values())i.updateCamera(t,a)}}const Vn=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,Bn=`
#define FILTER_ORBITAL_SHADOWS
${ls}
${me}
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
}`;class fl{scene=new ji;medium;triangle=new Ht;gas;target=new _i(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Ni,minFilter:ee,magFilter:ee});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new ke;lastProjection=new ke;shadowTiles=new Jo;warming=!1;lastTarget;layers=new Float32Array(4*ct);casters=new Float32Array(4*Jt*ct);casterTexture=new $e(this.casters,Jt,ct,Ui,Gi);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*ct);dirty=!0;black=new at(197898);constructor(t){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:t},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(ct)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*ct)},uGasRadiance:{value:new Float32Array(4*ct)}},this.gas=new nt({vertexShader:Vn,fragmentShader:Bn,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new ke},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new Zs(0,0,0,0)},uFlashTint:{value:new at(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new xt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new ut(this.triangle,this.gas);a.frustumCulled=!1,this.scene.add(a)}setDetonation(t,a){const i=this.gas.uniforms.uFlashTint.value;a&&!i.equals(a)&&(i.copy(a),this.dirty=!0);const s=this.gas.uniforms.uDetonation.value;t&&!s.equals(t)?(s.copy(t),this.dirty=!0):!t&&s.w>0&&(s.w=0,this.dirty=!0)}setDustLanes(t){this.gas.uniforms.uDustLanes.value!==t&&(this.gas.uniforms.uDustLanes.value=t,this.dirty=!0)}setStars(t){this.stars=t.map(({position:a,frame:i})=>({position:a,frame:i,transmission:1})),this.medium.uGasStarCount.value=t.length,t.forEach(({data:a,star:i},s)=>{const n=i.luminosity,o=540*$.clamp(n**.32,.5,2.3),r=4*s;this.medium.uGasStars.value[r+3]=1/o;const{r:c,g:l,b:d}=i.color,u=.0057*$.clamp(n**.18,.62,1.65),h=it(a.id)/2**32;this.medium.uGasRadiance.value.set([u*c**1.65,u*l**1.65,u*d**1.65,h],r)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(t,a,i){const s=t.matrixWorld.elements,n=.5*a*t.projectionMatrix.elements[5];let o=!1;for(let r=0;r<this.stars.length;r++){const{frame:c,position:l}=this.stars[r],d=c.light,u=c.space.system.planets.length,h=s[12]-l.x,y=s[13]-l.y,f=s[14]-l.z,p=Math.max(t.near,Math.hypot(h,y,f)),g=h*s[8]+y*s[9]+f*s[10],v=d.uStarRadius.value,m=c.outerOrbitRadius*1.8+4*v;let x=0;if(g+m>t.near&&c.hazeTransmission>.001)for(let C=0;C<u;C++){const L=d.uPlanets.value[C];if(L.w<=0)continue;const P=Math.max(t.near,Math.hypot(L.x-s[12],L.y-s[13],L.z-s[14]));x=Math.max(x,2*n*L.w/P)}const b=2*n*c.outerOrbitRadius/p,S=(.22+.78*$.smoothstep(Math.abs(y)/p,.025,.4))*$.smoothstep(x,.65,3.5)*$.smoothstep(b,10,37),M=c.settings.orbitalSpread**2*$.smoothstep(x,4,14),I=Math.max(M,S),R=4*r;if(this.store(this.layers,R+3,I),!!I&&(o=!0,this.store(this.medium.uOrbitFill.value,r,.34+.66*M/I),this.store(this.layers,R,v),this.store(this.layers,R+1,m),this.store(this.layers,R+2,Math.max(.3,v*.22)),!!i))for(let C=0;C<Jt;C++){const L=d.uPlanets.value[C],P=4*(Jt*r+C);this.store(this.casters,P+3,C<u?L.w:0),!(C>=u||!L.w)&&(this.store(this.casters,P,L.x-l.x),this.store(this.casters,P+1,L.y-l.y),this.store(this.casters,P+2,L.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),o}store(t,a,i){const s=Math.fround(i);t[a]!==s&&(t[a]=s,t===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(t,a,i,s,n,o=!1,{width:r,height:c}=t.domElement){if(!s)return this.black;const l=this.updateOrbitalLight(a,c,n),d=n&&l,u=d||n&&this.warming,h=u?this.shadowTargets[i?1:0]:this.target,y=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),p=Math.min(1,(u?i?480:320:y)/Math.max(r,c)),g=Math.max(1,Math.round(r*p)),v=Math.max(1,Math.round(c*p));(h!==this.lastTarget||h.width!==g||h.height!==v)&&(h.setSize(g,v),this.lastTarget=h,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(g,v);const m=!this.lastView.equals(a.matrixWorld)||!this.lastProjection.equals(a.projectionMatrix);this.shadowTiles.update(a,c,this.stars,this.layers,d,this.dirty||m,o)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=d;const x=this.medium.uGasStars.value,b=a.matrixWorld.elements;for(let S=0;S<this.stars.length;S++){const M=this.stars[S],I=M.position,R=4*S,C=x[R+3];if(M.transmission!==M.frame.hazeTransmission){M.transmission=M.frame.hazeTransmission;for(let T=R;T<R+3;T++)this.medium.uGasRadiance.value[T]=this.fullRadiance[T]*M.transmission;this.dirty=!0}const L=Math.fround((I.x-b[12])*C),P=Math.fround((I.y-b[13])*C),F=Math.fround((I.z-b[14])*C);x[R]===L&&x[R+1]===P&&x[R+2]===F||(x[R]=L,x[R+1]=P,x[R+2]=F,this.dirty=!0)}const w=t.getRenderTarget();return(this.dirty||m)&&(this.gas.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.gas.uniforms.uReach.value=a.far,this.gas.uniforms.uDustTexelAngle.value=2/(v*a.projectionMatrix.elements[5]),this.lastView.copy(a.matrixWorld),this.lastProjection.copy(a.projectionMatrix),h.scissorTest&&h.scissor.set(0,0,1,1),t.setRenderTarget(h),t.render(this.scene,a),this.dirty=!1),t.setRenderTarget(w),h.texture}prepare(t,a){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const s of i)s.scissorTest=!0;try{this.background(t,a,!1,!0,!1),this.background(t,a,!1,!0,!0),this.background(t,a,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const s of i)s.scissorTest=!1,s.scissor.set(0,0,s.width,s.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const t of this.shadowTargets)t.dispose()}}const Wn=`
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
}`,qn=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,Un=[.049,.055,.072,.057,.043,.026,.056,.08],Gn=4096;function pl(){return new Xs(1,384,192)}function Ri(e){const t=new _i(e,e/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Hi,minFilter:ka,magFilter:ee}),a=t.clone();return a.texture.format=Ki,{terrain:t,slopes:a}}const Ii="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class ml{constructor(t,a,i=1024){this.inspectionRenderer=a,this.layers=Array.from({length:ca.length*2},()=>{const s=Ri(i);return{base:s,uTerrain:{value:s.terrain.texture},uTerrainSlope:{value:s.slopes.texture}}}),this.geology=new nt({vertexShader:Ii,fragmentShader:Wn,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:t},uKind:{value:0},uVariant:{value:0}}}),this.quad=new ut(new $i(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new nt({vertexShader:Ii,fragmentShader:qn,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new ji;camera=new to;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(t,a,i,s,n=0,o=i.terrain.height){const r=s?i.slopes:i.terrain,c=t.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(a/2),this.geology.uniforms.uVariant.value=a%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=s?this.slopes:this.geology,r.scissorTest=o<r.height,r.scissor.set(0,n,r.width,o),t.setRenderTarget(r),r.texture.generateMipmaps=n+o>=r.height,t.render(this.scene,this.camera)}finally{r.texture.generateMipmaps=!0,t.setRenderTarget(c)}}compile(t){const a=t.getRenderTarget(),i=this.quad.material;try{const{base:s}=this.layers[0];for(const[n,o]of[[this.geology,s.terrain],[this.slopes,s.slopes]])this.quad.material=n,t.setRenderTarget(o),t.compile(this.scene,this.camera)}finally{this.quad.material=i,t.setRenderTarget(a)}}bake(t,a){for(const i of this.bakeLayers(t,a));}*bakeLayers(t,a){a||this.resetClose();const i=a&&this.layer(a);for(const[s,{base:n}]of this.layers.entries())i!==void 0&&i!==s||(this.paint(t,s,n,!1),this.paint(t,s,n,!0),this.resident.add(s),yield)}resetClose(){if(this.closeLayer>=0){const t=this.layers[this.closeLayer];t.uTerrain.value=t.base.terrain.texture,t.uTerrainSlope.value=t.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(t){return this.close??=Ri(Math.min(Gn,t.capabilities.maxTextureSize))}*prepareRefinement(t){const a=this.closeMaps(t);for(const i of[a.terrain,a.slopes])t.initRenderTarget(i),yield}refine(t,a,i){const s=this.layer({kind:a,seed:i});this.closeLayer!==s&&(this.resetClose(),this.closeLayer=s);const n=this.closeMaps(t),o=this.layers[s];if(o.uTerrain.value===n.terrain.texture)return;const r=Math.min(64,n.terrain.height-this.row);this.paint(t,s,n,this.paintingSlopes,this.row,r),this.row+=r,!(this.row<n.terrain.height)&&(this.row=0,this.paintingSlopes&&(o.uTerrain.value=n.terrain.texture,o.uTerrainSlope.value=n.slopes.texture),this.paintingSlopes=!0)}layer(t){return ca.indexOf(t.kind)*2+(t.seed>>>4&1)}uniforms(t,a,i=!1){const s=ca.indexOf(t),n=this.layer({kind:t,seed:a});this.inspectionRenderer&&!this.resident.has(n)&&this.bake(this.inspectionRenderer,{kind:t,seed:a});const{uTerrain:o,uTerrainSlope:r}=this.layers[n];return{uKind:{value:s},uTerrain:o,uTerrainSlope:r,uMapFrame:{value:new D((a>>>8)/16777216,a&1?1:-1,((a>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:Un[s]*(i?1.38:.87+.26*((a>>>3)%127)/126)}}}dispose(){for(const{base:t}of this.layers)t.terrain.dispose(),t.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function gl(){const t=new Uint8Array(524288),a=Q(36682),i=[4,8,16,32],s=[.52,.27,.14,.07],n=l=>l*l*(3-2*l),o=i.map(l=>Float32Array.from({length:l**3},a));function r(l,d,u,h){const y=i[h],f=o[h],p=Math.floor(l),g=Math.floor(d),v=Math.floor(u),m=n(l-p),x=n(d-g),b=n(u-v);let w=0;for(let S=0;S<2;S++)for(let M=0;M<2;M++)for(let I=0;I<2;I++)w+=f[(p+I&y-1)+y*((g+M&y-1)+y*(v+S&y-1))]*(I?m:1-m)*(M?x:1-x)*(S?b:1-b);return w}for(let l=0;l<64;l++)for(let d=0;d<64;d++)for(let u=0;u<64;u++){let h=0,y=0;for(let p=0;p<4;p++){const g=i[p]/64,v=s[p],m=r(u*g,d*g,l*g,p);h+=v*m,y+=v*(1-Math.abs(2*m-1))}const f=2*(u+64*(d+64*l));t[f]=Math.round(255*h),t[f+1]=Math.round(255*y)}const c=new eo(t,64,64,64);return c.format=Ki,c.wrapS=c.wrapT=c.wrapR=Hi,c.magFilter=ee,c.minFilter=ka,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Ma(e){return Array.isArray(e)?`[${e.map(Ma).join(",")}]`:e&&typeof e=="object"?`{${Object.entries(e).filter(([,t])=>t!==void 0).sort(([t],[a])=>t.localeCompare(a)).map(([t,a])=>`${JSON.stringify(t)}:${Ma(a)}`).join(",")}}`:JSON.stringify(e)}function Nn(e){let t=2166136261;for(const a of Ma(e))t=Math.imul(t^a.charCodeAt(0),16777619);return`fnv1a-${(t>>>0).toString(16).padStart(8,"0")}`}const k=It().finite().gt(0).max(1e8),jt=It().finite().min(0).max(1e8),Is=j({Metals:jt,Volatiles:jt,Fissiles:jt.optional(),Crystals:jt.optional()}).strict(),N=j({cost:Is,seconds:k}).strict(),ze=j({integrity:k,range:k,damage:jt,interval:k}).strict(),Ra=ze.extend({speed:k,baseDamageVsFighters:jt.optional()}),Le=Fa().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),jn=j({behavior:Ot(Vo),resource:Ot(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:K("laser").nullable(),local:N,ftl:N,capitalType:Le}).strict(),_n=j({behavior:Ot(["Fighter","Capital","Cargo","Constructor"]),capabilities:Bo(Fa()).min(1),weapon:Ot(["laser","plasma"]).nullable(),combat:Ra.optional(),recipe:N.optional(),integrity:k.optional()}).strict(),$n=j({version:Fa().min(1),fixedStep:K(.05),astronomyDaysPerSecond:k,resources:Ot(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:j({fighterCap:It().int().min(0).max(256),capitalCap:It().int().min(1).max(32),capitalAtFighterCap:mt().optional(),capitalCommissioning:j({volatiles:k,windowSeconds:k}).strict().optional(),automaticGateDefense:mt().optional(),singleSiteOrbits:K(!0).optional(),orbitalBuilderTravel:K(!0).optional(),shareInterstellarOutput:mt().optional(),industry:j({recipeUpgrades:ri([K(!0),K("substitutions")]).optional(),foundryKineticShields:K(!0).optional(),energyShieldRefit:K(!0).optional(),gateScramblers:K(!0).optional(),equipment:_o.optional(),cycleSeconds:k,stockLimit:k.int(),moduleReserve:k.int().max(32).optional(),shieldCapacity:k,fissileBreachCharges:k.int().optional(),shieldRechargeSeconds:k.optional(),shieldRepairSeconds:k.optional(),energyBeamAbsorption:k.max(1).optional(),kineticShieldRadius:k.optional(),breachSeconds:k}).strict().refine(e=>e.shieldRechargeSeconds===void 0!=(e.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:j({rangeFraction:k.lt(1),passageSeconds:k.optional(),multiFrontRadiusLy:j({three:k,four:k}).strict().optional(),crystalsPerSecond:k,capacity:k}).strict().optional(),artillery:j({rangeLy:k,multiFrontRangeLy:k,interval:k,supportCycleSeconds:k.optional(),capitalMissileInterval:k.optional(),capitalSalvo:j({rounds:It().int().min(2),spacing:k,damageScale:k,flightScale:k}).strict().optional(),damage:k,shipDamage:k.optional(),fireControl:mt().optional(),travelFactor:k,localFlightSeconds:k.optional(),fighterScreenRange:k.optional(),defenseHits:ri([K(1),K(2)]).optional(),capitalSiegeFlight:j({baseSeconds:k,speed:k}).strict().optional(),structureDefense:j({lockSeconds:k,burstSeconds:k}).strict().optional(),reloadProducers:j({Fissiles:k,Volatiles:It().nonnegative()}).strict().optional()}).strict().refine(e=>!e.capitalSalvo||e.capitalSalvo.spacing<=(e.capitalMissileInterval??e.supportCycleSeconds??e.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:k.optional(),yardDamageControl:j({quietSeconds:k,halfLifeSeconds:k}).strict().optional(),defendAgainstCapitalShips:mt().optional(),reserveLocalOutput:mt().optional(),continuousCapitalSupply:mt().optional(),parallelFreight:mt().optional(),streamLocalFleetSupply:mt().optional(),materialDrivenFighters:mt().optional(),requireFactoryMinerals:mt().optional(),productionCosts:jo.optional(),fighter:N,capital:N,construction:j({Mine:N,Refinery:N,Shipyard:N,Extractor:N.optional(),Artillery:N.optional(),Harvester:N.optional(),ShieldGenerator:N.optional(),Gate:N.optional(),Armory:N.optional(),Foundry:N.optional(),Assembler:N.optional()}).strict(),ftlConstruction:j({Mine:N,Refinery:N,Shipyard:N,Extractor:N.optional(),Artillery:N.optional(),Harvester:N.optional(),ShieldGenerator:N.optional(),Gate:N.optional(),Armory:N.optional(),Foundry:N.optional(),Assembler:N.optional()}).strict(),ftl:j({minimumSeconds:k,secondsPerLightYear:k,launchSeconds:k,departureSeconds:k,arrivalSeconds:k,approachSeconds:k}).strict(),ftlCargoCapacity:k,cargoCapacity:k,extractionPerSecond:Is,unloadingSeconds:jt,installationSeconds:k,flow:j({freightersPerProducer:It().int().min(1).max(32),localDispatchSeconds:k,freightDispatchSeconds:k,freightCorridorSeconds:k,assaultDispatchSeconds:k,supplyBufferShips:It().int().min(1).max(32)}).strict().optional()}).strict(),combat:j({fighter:Ra,capital:Ra,shipyard:ze,producer:ze.optional(),turret:ze.optional()}).strict(),traffic:j({cruiseSpeed:k,liftSeconds:k,dockingSeconds:k,idleRate:k,fighterRate:k,maneuverPace:k.optional()}).strict(),civilianIntegrity:j({Cargo:k,Constructor:k,shuttle:k.optional()}).strict(),additionalUnits:ni(Le,_n),additionalStructures:ni(Le,jn),capitalType:Le,behavior:j({production:K("committed-civil-defense-capital-fighter"),supply:Ot(["local-first-single-remote-source","local-first-shared-streams"]),offensive:Ot(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:K("continuous").optional(),builderGateRouting:K("shortcuts").optional(),trackCapitalArrivals:K(!0).optional(),capitalTargeting:K("fighters-first").optional(),finishDamagedFighters:K(!0).optional(),breakFighterScreens:K(!0).optional(),siegeFighterThreshold:It().int().nonnegative().optional(),targeting:Ot(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:K("one-sequential-queue-per-faction"),terminal:K("none")}).strict()}).strict(),Hn="ht-m9.4",Kn={version:Hn,fixedStep:.05,astronomyDaysPerSecond:Aa,resources:"Metals+Volatiles",economy:Do,combat:Lo,traffic:{...Ye,maneuverPace:zo},civilianIntegrity:{Cargo:pa.Cargo.integrity,Constructor:pa.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function Ze(e){if(e&&typeof e=="object"){for(const t of Object.values(e))Ze(t);Object.freeze(e)}return e}function Yn(e=Kn){const t=e&&typeof e=="object"?{...e}:e;t&&typeof t=="object"&&delete t.fingerprint;const a=$n.safeParse(t);if(!a.success)throw new Error(`Invalid ruleset: ${a.error.issues.map(o=>`${o.path.join(".")}: ${o.message}`).join("; ")}`);const i=a.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Artillery||!o.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Harvester||!o.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const s=Xe(i),n=Ue(i);for(const o of Object.keys(i.additionalUnits))if(o in pa)throw new Error(`additionalUnits.${o}: duplicate ID`);for(const o of Object.keys(i.additionalStructures))if(o in is)throw new Error(`additionalStructures.${o}: duplicate ID`);for(const[o,r]of Object.entries(s)){if((r.behavior==="Capital"?["local","ftl",r.weapon??"laser","siege"]:r.behavior==="Fighter"?["local",r.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!r.capabilities.includes(l)))throw new Error(`units.${o}: missing required capabilities`);if((r.behavior==="Capital"||r.behavior==="Fighter")&&(!r.combat||!r.recipe||!r.weapon))throw new Error(`units.${o}: combat settings and recipe required`);if(r.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${o}: no supported behavior for these capabilities`)}if(s[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[o,r]of Object.entries(n)){if(r.behavior==="Shipyard"&&r.weapon!=="laser"||r.behavior!=="Shipyard"&&r.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${o}.weapon: weapon incompatible with behavior`);if(s[r.capitalType]?.behavior!=="Capital")throw new Error(`structures.${o}.capitalType: reference does not exist`);if(r.resource!==(r.behavior==="Mine"?"Metals":r.behavior==="Refinery"?"Volatiles":r.behavior==="Extractor"?"Fissiles":r.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${o}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const o of Object.values(s))o.behavior==="Capital"&&o.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,o.combat.range));return Ze({...i,fingerprint:Nn(i)})}const ki=new WeakMap,Ci=new WeakMap;function yl(e,t,a){return t==="Cargo"&&a==="local"?e.civilianIntegrity.shuttle??e.civilianIntegrity.Cargo:e.civilianIntegrity[t]}function Xe(e){const t=ki.get(e);if(t)return t;const a={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:e.combat.fighter,recipe:e.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",e.economy.industry?"laser":"plasma","siege"],weapon:e.economy.industry?"laser":"plasma",combat:e.combat.capital,recipe:e.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Constructor},...e.additionalUnits};return Object.isFrozen(e)&&(Ze(a),ki.set(e,a)),a}function Ue(e){const t=Ci.get(e);if(t)return t;const a={...Object.fromEntries(Object.entries(is).filter(([i])=>e.economy.construction[i]&&e.economy.ftlConstruction[i]).map(([i,s])=>[i,{...s,weapon:i==="Shipyard"||e.combat.producer?"laser":null,behavior:i,local:e.economy.construction[i],ftl:e.economy.ftlConstruction[i],capitalType:e.capitalType}])),...e.additionalStructures};return Object.isFrozen(e)&&(Ze(a),Ci.set(e,a)),a}const vl={resources:Eo,weapons:Oo},$t=Yn();class Qn{constructor(t,a=Aa,i=$t){this.system=t,this.daysPerSecond=a,this.rulebook=i,this.radii=Ca(t),this.planetsById=new Map(t.planets.map(s=>[s.id,s]));for(const s of t.planets)this.centers.set(s.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:ae(t)+.8},...t.planets.map(s=>({id:s.id,radius:this.envelope(s.id)+.5}))],this.cruiseHeight=Math.max(ae(t)+6,...t.planets.map(s=>this.envelope(s.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(t){return 1}planet(t){return this.planetsById.get(t)}envelope(t){const a=this.planet(t);return At(a)*Math.max(1.15,a.appearance.rings?.outerRadius??1)}ringRadius(t){return this.envelope(t)+1.35}installationSeconds(t,a){const{economy:i,traffic:s}=this.rulebook;return i.orbitalBuilderTravel&&as(a)===3?bo(i.installationSeconds,this.ringRadius(t),s.cruiseSpeed):i.installationSeconds}center(t,a){const i=this.centers.get(t);let s=i.time.indexOf(a);if(s<0){const n=ts(this.planet(t),a*this.daysPerSecond),o=this.radii.get(t);s=i.next,i.next=(s+1)%i.time.length,i.time[s]=a,i.x[s]=Math.cos(n)*o,i.z[s]=Math.sin(n)*o}return[i.x[s],0,i.z[s]]}berth(t,a=0){return{planetId:t,angle:a*Math.PI/4,radius:this.ringRadius(t)+1.55,height:.9}}point(t,a){const i=this.center(t.planetId,a);return[i[0]+Math.cos(t.angle)*t.radius,t.height,i[2]+Math.sin(t.angle)*t.radius]}orient(t){const a=xo(t[0],t[2],this.system.plane),{tilt:i,node:s}=this.system.plane;return[a[0]+t[1]*Math.sin(i)*Math.sin(s),a[1]+t[1]*Math.cos(i),a[2]+t[1]*Math.sin(i)*Math.cos(s)]}}class Jn{constructor(t,a=Aa,i=$t){this.world=t,this.rulebook=i,this.systems=new Map(t.systems.map(s=>[s.id,new Qn(s,a,i)]))}world;rulebook;gateState;systems;local(t){const a=this.systems.get(t);if(!a)throw new Error("Destination system unavailable.");return a}center(t){return this.local(t).system.position.map(a=>a*Ee)}global(t,a){const i=this.local(t).orient(a),s=this.center(t);return i.map((n,o)=>n+s[o])}unorient(t,a){const i=this.local(t);return[[1,0,0],[0,1,0],[0,0,1]].map(s=>i.orient(s).reduce((n,o,r)=>n+o*a[r],0))}boundary(t){const a=this.local(t),i=Ca(a.system);return Math.max(...a.system.planets.map(s=>i.get(s.id)+a.envelope(s.id)))+18}}const ks=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zn=(e,t)=>{const a=ks(e,t)||1;return[(t[0]-e[0])/a,(t[1]-e[1])/a,(t[2]-e[2])/a]},De=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a];function Xn(e,t){const a=e.slice(1).map((r,c)=>ks(e[c],r)),i=a.map((r,c)=>Zn(e[c],e[c+1])),s=e.map((r,c)=>c===0||c===e.length-1?0:Math.max(0,Math.min(a[c-1]*.25,a[c]*.25,t(c)*.8))),n=a.reduce((r,c)=>r+c,0);function o(r){let c=Yt(r)*n;for(let l=0;l<a.length;l++){const d=a[l]-c,u=s[l+1];if(u>0&&Math.abs(d)<=u){const h=(u-d)/(2*u),y=e[l+1];return De(De(y,i[l],-u*(1-h)**2),i[l+1],u*h*h)}if(c<=a[l])return De(e[l],i[l],c);c-=a[l]}return e[e.length-1]}return{total:n,headings:i,sample:o}}const Rt=.17;function bl(e){return e.ftlEnd-Rt*(e.ftlEnd-e.ftlStart)}function tr(e,t,a){const i=(1-Rt*(t+a)/2)/(1-Rt),s=(n,o)=>{const r=n/Rt;return o*n+(i-o)*Rt*r**3*(1-.5*r)};return e<=Rt?s(e,t):e>=1-Rt?1-s(1-e,a):s(Rt,t)+i*(e-Rt)}function er(e,t,a,i,s){const n=Xn(i,s),o=e.ftlEnd-e.ftlStart,r=n.total/o,c=(h,y,f,p,g)=>{const v=Da(h.plane,y,h.gate,f,p),m=Math.abs(p-f),x=Math.min(v.span*.65,r*m*.175),b=h.unorient(g),w=2*x/m,S=h===a&&e.attackVelocity?xs(h.plane,h.gate,y,p,f,[-b[0]*w,-b[1]*w,-b[2]*w],e.attackVelocity):void 0;return{speed:w,sample(M){const I=F=>h.global(Je(h.plane,F,M,e.avoidLasers?.[h===t?e.fromSystemId:e.toSystemId],h===t?e:void 0));if(S)return I(S(M));const R=Yt((M-f)/(p-f)),C=R*R,L=De(h.gate,b,(C-1)*x);if(C>=.92)return I(v.clear(L,M));const P=v.sample(M,C);return h===t&&ba(P,e.departureVelocity,M-f,m,h.plane.scaleAt(y.planetId)),C<=.42?I(v.clear(P,M)):I(v.clear(kn(P,L,wt((C-.42)/.5)),M))}}},l=c(t,e.from,e.start,e.ftlStart,n.headings[0]),d=n.headings.at(-1),u=c(a,e.to,e.end,e.ftlEnd,[-d[0],-d[1],-d[2]]);return h=>h<e.ftlStart?l.sample(Math.max(e.start,h)):h>=e.ftlEnd?u.sample(h):n.sample(tr((h-e.ftlStart)/o,l.speed/r,u.speed/r))}const Cs=2.65,Ps=e=>$.smoothstep(e,.06,.9),Ge=24,Ia=new Float32Array((Ge+1)*6);for(let e=0;e<=Ge;e++){const t=1-e/Ge,a=[Cs*t,Ps(t),(.082+.13*Math.sin(Math.PI*t**.75))*(1-.74*t)];Ia.set(a,e*6),Ia.set(a,e*6+3)}function ar(e){const t=new nt({uniforms:{tint:{value:e},power:{value:0},phase:{value:0},wakeDirection:{value:new D}},transparent:!0,blending:Wt,depthWrite:!1,side:He,toneMapped:!1,vertexShader:`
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
      }`}),a=new $i(1,1,1,Ge);a.setAttribute("jetProfile",new Ce(Ia,3));const i=new ut(a,t);return i.frustumCulled=!1,i.visible=!1,i}const Ft={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function xl(e,t){const a=$.smoothstep(t,e.start,e.ftlStart),i=$.smoothstep(t,e.ftlStart,Math.min(e.ftlStart+2,e.ftlEnd)),s=1-$.smoothstep(t,e.ftlEnd,e.end);return a*(1-.4*i)*s}function wl(e,t,a,i=e.ftlEnd,s){const{ftlStart:n,ftlEnd:o,approachStart:r}=e,c=Math.min(r,o+Ft.arrivalFadeSeconds);if(t<=n||t>=c)return[];const l=1-$.smoothstep(t,o,c),d=Math.min(t,i);if(d<=n)return[];const u=(o-n)/(Ft.samples-1);if(u<=0)return[];const h=p=>{const g=t-p,v=Math.max(0,1-g/Ft.trailSeconds)**1.5,m=.17*Math.exp(-g/(2*Ft.trailSeconds));return l*(v+(1-v)*m)},y=p=>{const g=a(p);return{position:g,strength:h(p)*(s?.(p,g)??1)}},f=[y(d)];for(let p=Math.min(Ft.samples-2,Math.ceil((d-n)/u)-1);p>=0;p--){const g=n+p*u;f.push(y(g))}return f}const Oe=14,Nt=Ft.samples+Oe;class Sl{root=new ce;texture;glow;core;plume;geometry=new Ht;material=new ao({vertexColors:!0,transparent:!0,opacity:.85,blending:Wt,depthWrite:!1,side:He,toneMapped:!1});trail;positions=new Float32Array(Nt*6);colors=new Float32Array(Nt*6);tint;color;backward=new D;jetTurn=new vt;jetCourse=new vt;hullAft=new D;sternOffset=new D;inverse=new vt;courseRight=new D;courseUp=new D;previousSide=new D;join=new D;side=new D;nozzle=new D;edge=new D;sampleColor=new at;centers=Array.from({length:Nt},()=>new D);strengths=new Float64Array(Nt);constructor(t){this.color=t,this.tint=new at(t),this.plume=ar(this.tint);const a=64,i=new Uint8Array(a*a*4);for(let o=0;o<a;o++)for(let r=0;r<a;r++){const c=Math.hypot((r+.5)/a*2-1,(o+.5)/a*2-1),l=(o*a+r)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new $e(i,a,a),this.texture.magFilter=this.texture.minFilter=ee,this.texture.needsUpdate=!0,this.material.map=this.texture;const s=new Float32Array(Nt*4);for(let o=0;o<Nt;o++)s.set([0,.5,1,.5],o*4);this.geometry.setAttribute("uv",new Ce(s,2)),this.glow=new Za(new Xa({map:this.texture,color:t,transparent:!0,depthWrite:!1,blending:Wt,toneMapped:!1})),this.core=new Za(new Xa({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:Wt,toneMapped:!1})),this.geometry.setAttribute("position",new Ce(this.positions,3)),this.geometry.setAttribute("color",new Ce(this.colors,3));const n=[];for(let o=0;o<Nt-1;o++)n.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);this.geometry.setIndex(n),this.trail=new ut(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(t){this.color!==t&&(this.color=t,this.tint.set(t),this.glow.material.color.copy(this.tint))}update(t,a,i,s,n,o=1,r=1/0,c,l=0,d=!0,u=a[0]?.position??t,h=1){const y=i.matrixWorldInverse.elements,f=2/(Math.max(1,s)*i.projectionMatrix.elements[5]),p=R=>Math.max(i.near,-(y[2]*R.x+y[6]*R.y+y[10]*R.z+y[14]))*f;this.glow.position.copy(t),this.core.position.copy(t);const g=p(t),v=c&&Number.isFinite(r)?$.smoothstep(r,1,20):0,m=Number.isFinite(r)?g*r:0;if(n*=h,this.material.opacity=.85*h,this.plume.visible=v*n*o>.001,this.plume.visible&&c){this.plume.position.copy(t),this.plume.quaternion.copy(c),this.plume.scale.setScalar(m*o);const R=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),R.copy(this.hullAft),d&&a.length>1&&(this.backward.subVectors(a[1].position,a[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),R.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=v*Math.min(1,n*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(g*Math.min(o*Ft.glowPixels,2.5+r*1.15)),this.core.scale.setScalar(g*Math.min(o*Ft.corePixels,1.8+r*.45)),this.glow.material.opacity=n,this.core.material.opacity=n,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=n>.001,this.trail.visible=a.length>1&&h>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(t,u),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let x=0;const b=this.plume.visible?m*o*Cs:0,w=d&&c?Math.max(m*3.2,b*1.2):0,S=(R,C,L)=>{const P=this.centers[x].copy(R);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),P.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):P.add(this.sternOffset),L<w){const F=b>0?Ps(L/b):0;this.join.copy(t).addScaledVector(this.hullAft,L*(1-F)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,L*F),P.lerp(this.join,1-$.smoothstep(L,b,w))}this.strengths[x++]=C};let M=0,I=1;this.backward.copy(this.hullAft);for(let R=0;R<a.length;R++){const C=a[R],L=a[R+1],P=L?C.position.distanceTo(L.position):0;if(P>1e-12&&this.backward.subVectors(L.position,C.position).divideScalar(P),S(C.position,C.strength,M),L&&P>0&&w>0)for(;I<=Oe&&w*I/Oe<=M+P;){const F=w*I++/Oe,T=(F-M)/P;T>0&&T<1&&(this.nozzle.lerpVectors(C.position,L.position,T),S(this.nozzle,$.lerp(C.strength,L.strength,T),F))}M+=P}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let R=0;R<x;R++){const C=this.centers[R],L=this.strengths[R];this.backward.subVectors(this.centers[Math.min(x-1,R+1)],this.centers[Math.max(0,R-1)]).normalize(),this.side.subVectors(this.trail.position,C).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const P=d&&m>0?C.distanceTo(t)/m:1/0,F=m*.032*v/(1+P/8);this.side.multiplyScalar((p(C)*Ft.trailPixels+F)*2.7*o*(.12+L*.88));const T=v*.82*Math.exp(-P/2);this.sampleColor.copy(this.tint).multiplyScalar(L*(1-T));for(let z=0;z<2;z++){const O=(R*2+z)*3;this.edge.subVectors(C,this.trail.position).addScaledVector(this.side,z?1:-1).toArray(this.positions,O),this.sampleColor.toArray(this.colors,O)}}this.geometry.setDrawRange(0,(x-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const ta=e=>e==="Fighter"||e==="Capital";function ir(e,t){return!!t.industry?.recipeUpgrades&&!e.turret&&!e.subFtl&&(tt(e.kind)||e.kind==="Shipyard")}const Pi=new WeakMap;function he(e,t){let a=t&&Pi.get(t);t&&!a&&Pi.set(t,a=new Map);const i=a?.get(e);if(i)return i;const s={output:e,inputs:za[e].map(n=>[n,La(t,e,n)])};return a?.set(e,s),s}function Ne(e,t){return{output:e,inputs:Wo.filter(a=>(t.cost[a]??0)>0).map(a=>[a,t.cost[a]])}}function St(e,t){const a=tt(e.kind)?oe(e.kind,t):[],i=e.recipeUpgrades?.learned;if(!i?.length)return a;const s=i.map(n=>n.output).filter(n=>!ta(n)&&!a.includes(n));return s.length?[...new Set([...a,...s])]:a}function As(e,t,a){return(tt(e.kind)&&oe(e.kind,a).includes(t)?[he(t,a)]:[]).concat(e.recipeUpgrades?.learned.filter(s=>s.output===t)??[])}function sr(e,t,a=t.capital){return[...e.kind==="Shipyard"?[Ne("Fighter",t.fighter),Ne("Capital",a)]:tt(e.kind)?oe(e.kind,t.industry).map(s=>he(s,t.industry)):[],...e.recipeUpgrades?.learned??[]]}const or={Foundry:["EnergyFieldModules"],Armory:["PlasmaModules"],Assembler:["Deflectors","WeaponsSystems"],Shipyard:["WeaponsSystems","Deflectors"]},nr={Foundry:["Metals","Crystals","Volatiles"],Armory:["Fissiles","Volatiles","Metals"],Assembler:["Crystals","Metals","Volatiles","Fissiles"],Shipyard:["Metals","Volatiles"]},Ai=e=>e.output+"/"+e.inputs.map(([t,a])=>t+a).join("/"),Fs=e=>e.output+"/"+e.inputs.map(([t])=>t).sort().join("/");function Ea(e,t){for(let a=e.length-1;a>0;a--){const i=Math.floor(t()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e}function rr(e,t,a,i,s){const n=[],o=ta(e.output);for(const[r,c]of e.inputs)if(!(yt(r)||c<2))for(const l of nr[t]){if(l===r)continue;const d=(a.extractionPerSecond[l]??0)/(a.extractionPerSecond[r]??0);if(!(d>0&&Number.isFinite(d)))continue;const u=o?.075+i()*.055:.23+i()*.15,h=new Map(e.inputs),y=o?1.2:1.25,f=o&&$o(a.productionCosts)>1?1e-9:0,p=o?Math.max(1,Math.floor((h.get(l)??0)*.15)):1/0,g=Math.min(c-1,Math.floor(p/(y*d)+f),Math.max(1,Math.round(c*u)));g<1||(h.set(r,c-g),h.set(l,(h.get(l)??0)+Math.ceil((g*y+(s?c*.17:0))*d-f)),n.push({output:e.output,inputs:[...h]}))}return Ea(n,i)}function lr(e,t,a,i){const s=[],n=Tt(t).filter(r=>(t.extractionPerSecond[r]??0)>0&&!e.inputs.some(([c])=>c===r));for(const[r,c]of e.inputs){const l=t.extractionPerSecond[r]??0;if(!(yt(r)||l<=0))for(const d of n){let u=c;if(ta(e.output)){const p=Math.floor(c*.15);u=p?Math.min(p,Math.max(1,Math.round(c*(.08+a()*.055)))):c/10}const h=(i?1.45:1.25)+a()*.1,y=Math.ceil(u/l*t.extractionPerSecond[d]*h),f=e.inputs.map(p=>p[0]!==r?p:u===c?[d,y]:[r,c-u]);u<c&&f.push([d,y]),s.push({output:e.output,inputs:f})}}const o=new Set;return Ea(s,a).filter(r=>{const c=Fs(r);return o.has(c)?!1:(o.add(c),!0)})}const Fi=new WeakMap;function Ml(e,t,a,i=a.capital){if(!ir(t,a))return;const s=t.kind,n=t.recipeUpgrades?.learned??[],o=[e,t.id,t.planetId,s,...n.map(y=>y.id)].join("/"),r=Fi.get(t);if(r?.key===o&&r.rules===a&&r.capital===i)return r.value;const c=Q(it([e,t.planetId,t.id,s,"tooling"].join("/"))),l=2+Math.floor(c()*3)/2;let d;if(s==="Shipyard"){const y=5+Math.floor(c()*3);d=Ne("Fighter",a.fighter).inputs.map(([f,p])=>[f,Math.ceil(p*y)])}else if(s==="Assembler"){const y=c()<.5?"Deflectors":"WeaponsSystems";d=[["Crystals",Math.ceil(La(a.industry,"PlasmaModules","Crystals")*l)],[y,1]]}else d=he(oe(s,a.industry)[0],a.industry).inputs.map(([y,f])=>[y,Math.ceil(f*l)]);const u=[];if(n.length<2){const y=Q(it(o)),f=sr(t,a,i).filter(M=>!("id"in M)),p=a.industry?.recipeUpgrades==="substitutions",g=p?Fs:Ai,v=new Set(n.map(g)),m=(M,I)=>Ea(M.map(R=>(p?lr(R,a,y,I):rr(R,s,a,y,I)).filter(L=>!v.has(g(L)))),y),x=m(f,!1),b=n.length?m(or[s].map(M=>he(M,a.industry)),!0):[],w=[],S=M=>{const I=M.shift(),R=I?.shift();I?.length&&M.push(I),R&&w.push(R)};for(b.length&&(S(b),S(x),S(b));w.length<3&&x.length;)S(x);for(const M of w)u.push({...M,id:"recipe-"+it(o+"/"+Ai(M)).toString(36)})}const h={price:d,offers:u};return Fi.set(t,{rules:a,capital:i,key:o,value:h}),h}function se(e,t){return Math.max(0,(e.price.find(([a])=>a===t)?.[1]??0)-(e.paid[t]??0))}function Ts(e,t,a,i){if(a.length<2)return a[0];const s=new Map;function n(l){const d=s.get(l);if(d)return d;let u=0,h=0,y=1/0;for(const m of e.yardBatches[t.id]??[])m.resource===l&&(u+=m.amount);const f=[],p=new Map;for(const m of e.ships)if(!(m.kind!=="Cargo"||m.resource!==l&&!m.freightLots?.some(x=>x.resource===l)||!m.assignment||m.assignment.kind==="recover"||m.owner!==t.owner&&m.assignment.kind!=="trade")&&!(m.stage==="returning"||m.stage==="docked")){if(m.assignment.yardId!==t.id){const x=p.get(m.originId);x?x.add(m.assignment.yardId):p.set(m.originId,new Set([m.assignment.yardId]));continue}if(m.stage==="outbound"||m.stage==="unloading"){const x=m.journey?.end??(m.motion.kind==="orbit"?e.time:m.motion.end);f.push({at:Math.max(0,x-e.time),units:wo(m,l)})}}f.sort((m,x)=>m.at-x.at);const g=i.industry?.cycleSeconds??25;for(const m of e.installations){if(m.owner!==t.owner&&m.id!==e.independentProducerId)continue;const x=yt(l)?St(m,i.industry).includes(l)?1/g:0:zt(m.kind)&&qt(m.kind)===l?i.extractionPerSecond[l]??0:0;if(!x)continue;const b=st(e,m.systemId,t.systemId,t.owner);if(!b&&!m.ftlCargoId)continue;const w=m.id===t.id?0:b?i.flow?.localDispatchSeconds??1:i.ftl.minimumSeconds+(i.flow?.freightDispatchSeconds??0),S=x/(1+(p.get(m.id)?.size??0));h+=b?S:S*g/(g+w),y=Math.min(y,w)}const v={stock:u,shipments:f,rate:h,lead:y};return s.set(l,v),v}function o(l){let d=!0,u=0,h=0,y=0;for(const[f,p]of l.inputs){const{stock:g,shipments:v,rate:m,lead:x}=n(f);let b=Math.max(0,p-g);b>1e-8&&(d=!1);let w=b<1e-8?0:m?x+b/m:1/0;for(const S of v)b=Math.max(0,b-S.units),w=Math.min(w,b<1e-8?S.at:m?Math.max(S.at,x+b/m):1/0);Number.isFinite(w)?h=Math.max(h,w):u+=b/p,y=Math.max(y,p/Math.max(.001,g+(i.industry?.cycleSeconds??25)*m))}return[d?0:1,u,h,y]}let r=a[0],c=o(r);for(const l of a.slice(1)){const d=o(l),u=d.findIndex((h,y)=>Math.abs(h-c[y])>1e-8);u>=0&&d[u]<c[u]&&(r=l,c=d)}return r}function cr(e,t,a,i,s){const n=t.recipeUpgrades?.learned.filter(r=>r.output===a);if(!n?.length)return i;const o=Ts(e,t,[Ne(a,i),...n],s);return{seconds:i.seconds,cost:{Metals:0,Volatiles:0,...Object.fromEntries(o.inputs)}}}function ea(e,t,a,i){return t.recipeUpgrades?.learned.length?Ts(e,t,As(t,a,i.industry),i):he(a,i.industry)}const aa=(e,t)=>Math.hypot(...e.map((a,i)=>a-t[i])),Va=(e,t,a)=>a.minimumSeconds+aa(e,t)*a.secondsPerLightYear,ur=(e,t,a)=>a.launchSeconds+a.departureSeconds+Va(e,t,a)+a.arrivalSeconds+a.approachSeconds;class dr{envelopes=[];detours=[];edges;constructor(t){for(const a of t.systems.keys()){const i=t.center(a),s=t.boundary(a);this.envelopes.push({center:i,radius:s})}}clear(t,a){const i=a[0]-t[0],s=a[1]-t[1],n=a[2]-t[2],o=Math.max(1e-9,i*i+s*s+n*n);for(const{center:r,radius:c}of this.envelopes){const l=Yt(((r[0]-t[0])*i+(r[1]-t[1])*s+(r[2]-t[2])*n)/o),d=c-1e-6,u=t[0]+i*l-r[0];if(Math.abs(u)>=d)continue;const h=t[1]+s*l-r[1];if(Math.abs(h)>=d)continue;const y=t[2]+n*l-r[2];if(!(Math.abs(y)>=d)&&!(Math.hypot(u,h,y)>=d))return!1}return!0}route(t,a){if(this.clear(t,a))return[t,a];if(!this.edges){for(const{center:l,radius:d}of this.envelopes)for(let u=0;u<3;u++)for(const h of[-1,1]){const y=[...l];y[u]+=h*d*1.8,this.detours.push(y)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[t,a,...this.detours],s=this.detours.length,n=this.edges,o=new Float64Array(i.length).fill(1/0),r=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(o[0]=0;;){let l=-1;for(let u=0;u<i.length;u++)!c[u]&&(l<0||o[u]<o[l])&&(l=u);if(l<0||!Number.isFinite(o[l]))break;if(l===1){const u=[];for(let h=1;h>=0;h=r[h])u.unshift(i[h]);return u}c[l]=1;const d=i[l];for(let u=0;u<i.length;u++){if(c[u])continue;const h=i[u],y=o[l]+Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2]);if(y<o[u]){if(l>=2&&u>=2){const f=(l-2)*s+(u-2);if(n[f]===0&&(n[f]=this.clear(d,h)?1:-1),n[f]<0)continue}else if(!this.clear(d,h))continue;o[u]=y,r[u]=l}}}throw new Error("No open FTL corridor to the destination.")}}const Ti=new WeakMap;function hr(e,t,a){let i=Ti.get(e);i||(i={graph:new dr(e),corridors:new Map},Ti.set(e,i));const{graph:s,corridors:n}=i,o=JSON.stringify([t,a]),r=n.get(o);if(r)return r;const c=e.center(t),l=e.center(a),d=(f,p)=>{const g=e.unorient(f,p),v=Math.hypot(...g),m=e.boundary(f)+15;return g.map(x=>x/v*m)},u=d(t,l.map((f,p)=>f-c[p])),h=d(a,c.map((f,p)=>f-l[p])),y={exit:u,entry:h,distanceLightYears:aa(c,l)/Ee,route:s.route(e.global(t,u),e.global(a,h))};return n.set(o,y),y}function fr(e,t,a,i,s,n,o,r,c=e.rulebook.traffic.cruiseSpeed){const l=So(e.gateState,t,a,o,{from:i,to:s});if(l?.length)return pr(e,l,i,s,n,r,!1,c)}function pr(e,t,a,i,s,n,o=!1,r=e.rulebook.traffic.cruiseSpeed){const c=t[0].pair.mouths[t[0].side].systemId,l=t[t.length-1],d=l.pair.mouths[1-l.side].systemId,u=[];let h=a,y=s;for(const{pair:g,side:v}of t){const m=g.mouths[v],x=qe(e.local(m.systemId),h,m.berth,y,r,u.length?void 0:{departureVelocity:n});o&&si(h,m.berth)&&(x.end=y+e.rulebook.fixedStep),x.gateAperture=u.length?"both":"to",u.push({systemId:m.systemId,motion:x}),h=g.mouths[1-v].berth,y=x.end}const f=qe(e.local(d),h,i,y,r);o&&si(h,i)&&(f.end=y+e.rulebook.fixedStep),f.gateAperture="from",u.push({systemId:d,motion:f});const p=u[0].motion;return{fromSystemId:c,toSystemId:d,from:a,to:i,gateLegs:u,start:s,launchEnd:s,ftlStart:p.end,ftlEnd:f.start,approachStart:f.start,end:f.end,exit:e.local(c).point(p.to,p.end),entry:e.local(d).point(h,f.start),route:[],distanceLightYears:0}}function mr(e,t,a,i,s,n,o,r,c){const l=!c?.directFtl&&fr(e,t,a,i,s,n,c?.traveler,r,c?.cruiseSpeed);if(l)return l;const d=hr(e,t,a),u=n+o.launchSeconds,h=u+o.departureSeconds,y=h+Va(e.local(t).system.position,e.local(a).system.position,o),f=y+o.arrivalSeconds;return{fromSystemId:t,toSystemId:a,from:i,to:s,exit:[...d.exit],entry:[...d.entry],route:d.route.map(p=>[...p]),start:n,launchEnd:u,ftlStart:h,ftlEnd:y,approachStart:f,end:f+o.approachSeconds,distanceLightYears:d.distanceLightYears,...r&&{departureVelocity:r}}}function zs(e,t){return e.gateLegs?.find(a=>t<a.motion.end)??e.gateLegs?.at(-1)}function Rl(e,t){return e.gateLegs?t<e.approachStart?"departing":"approaching":t<e.launchEnd?"launching":t<e.ftlStart?"departing":t<e.ftlEnd?"ftl":t<e.approachStart?"arriving":"approaching"}const gr=(e,t)=>Math.min(...[...e.systems.keys()].map(a=>aa(t,e.center(a))-e.boundary(a))),zi=new WeakMap;function yr(e,t,a){const i=zs(t,a);if(i)return e.global(i.systemId,ie(e.local(i.systemId),i.motion,a));let s=zi.get(e);s||zi.set(e,s=new WeakMap);let n=s.get(t);if(!n){const o=(r,c)=>({plane:e.local(r),gate:c,global:l=>e.global(r,l),unorient:l=>e.unorient(r,l)});n=er(t,o(t.fromSystemId,t.exit),o(t.toSystemId,t.entry),t.route,r=>gr(e,t.route[r])),s.set(t,n)}return n(a)}function Ls(e,t,a,i){const s=t.rulebook.economy;if(s.industry&&tt(a.kind)&&e.industrialFactions.includes(a.owner)){const n=a.recipeUpgrades?.order,o=St(a,s.industry).flatMap(r=>As(a,r,s.industry)).map(r=>(r.inputs.find(([c])=>c===i)?.[1]??0)*s.industry.stockLimit);return Math.max(n?se(n,i):0,...o)}return a.kind==="Shipyard"&&e.industrialFactions.includes(a.owner)?Math.max(Kt(s,i,"local"),Kt(s,i,"ftl")):a.battery&&s.artillery&&!Mo(a.owner)&&(i==="Fissiles"||i==="Volatiles")?qo(s,s.artillery.interval)[i]:0}function vr(e,t,a,i){const s=Ls(e,t,a,i);if(s===0)return 0;const n=e.yardBatches[a.id]?.find(o=>o.sourceId===e.independentProducerId&&o.resource===i);return Math.max(0,s-(n?.amount??0))}function Il(e,t,a,i,s){const{home:n,resource:o}=a,r=t.rulebook.economy,c=X(r.extractionPerSecond,o)>0?1/0:e.returned[a.originId]??0;if(c<=E)return;const l=(p,g)=>t.global(p,t.local(p).center(g,e.time)),d=l(n.systemId,n.berth.planetId),u=[];for(const p of e.installations){const g=i.get(p.id),v=vr(e,t,p,o),m=g?.fighterStock&&!p.recipeUpgrades?.order&&!p.factory&&pe(e,p.id),x=m?Math.max(0,X(m.cost,o)-g.available[o]-g.inbound[o]):g?_t(g,o):v,b=st(e,n.systemId,p.systemId,a.owner),w=Math.min(c,v,x,Kt(r,o,b?"local":"ftl"));if(w<=E)continue;const S=aa(d,l(p.systemId,p.planetId));!b&&!s.canServe(a,p)||u.push({base:p,yard:g,amount:w,local:b,distance:S})}if(u.sort((p,g)=>p.distance-g.distance||p.base.id.localeCompare(g.base.id)),!r.industry)return u[0];const h=u.filter(p=>p.local),y=h.length?h:u,f=y.findIndex(p=>p.base.id===a.lastTradeReceiver);return y[f+1]??y[0]}function Ds(e,t){const a=X(e.extractionPerSecond,t);return e.flow?Math.min(a,Kt(e,t,"local")/e.flow.localDispatchSeconds):e.cargoCapacity>0?a:0}function Os(e,t,a,i){let s=0;const n=a.yard.recipeUpgrades?.order;if(n&&t.industry&&(s+=se(n,i)/t.industry.cycleSeconds),a.yard.kind==="Shipyard"&&a.yard.factory&&t.industry&&(s+=Wi(e,a.yard,i,t)),t.industry&&tt(a.yard.kind))return s+=Wi(e,a.yard,i,t),s;if(a.yard.kind==="ShieldGenerator"&&t.shield)return i==="Crystals"&&(s+=t.shield.crystalsPerSecond),s;const o=!t.productionCosts&&e.capitalRequests[a.yard.id]?e.jobs.find(c=>c.yardId===a.yard.id&&c.kind==="Capital"&&["building","waiting"].includes(c.status)):pe(e,a.yard.id),r=a.capitalOrder?.recipe;return o?.kind==="Fighter"&&a.fighterFlow>0?s+=X(o.cost,i)*a.fighterFlow:r?s+=X(r.cost,i)/r.seconds:s+=o?X(o.cost,i)/o.duration:X(t.fighter.cost,i)/t.fighter.seconds,s}const Li=new WeakMap,fa={imports:!1,exportFraction:0,canReleaseStock:!1};function je(e,t,a,i,s){let n=Li.get(a);n||(n=new Map,Li.set(a,n));const o=i.owner+"/"+s,r=n.get(o);if(r)return r.get(i.systemId)??fa;const c=[],l=new Map;function d(v){let m=l.get(v);return m||(m=c.find(x=>st(e,v,x.system,i.owner)),m||(m={system:v,supply:0,need:0,direction:{...fa}},c.push(m)),l.set(v,m)),m}const u=yt(s);for(const v of e.installations){if(v.owner!==i.owner||v.id===e.independentProducerId)continue;const m=d(v.systemId);if(!u)zt(v.kind)&&qt(v.kind)===s&&(m.supply+=Ds(t,s));else{for(const x of v.freightStore??[])x.resource===s&&(m.supply+=x.amount);if(v.factory&&St(v,t.industry).includes(s)){const x=(e.yardBatches[v.id]??[]).reduce((b,w)=>b+(w.resource===s?w.amount:0),0);m.supply+=Math.max(0,x-(a.get(v.id)?.total[s]??0)),v.factory.active===s&&m.supply++}}}if(u){for(const v of e.ships)if(!(v.kind!=="Cargo"||v.owner!==i.owner)){v.assignment?.exportFeeder&&v.resource===s&&(d(v.home.systemId).supply+=v.payload);for(const m of v.systemFreight?.pickups??[]){if(m.resource!==s)continue;const x=e.installations.find(b=>b.id===(m.pickupId??m.sourceId));x&&(d(x.systemId).supply-=m.amount)}}}for(const v of a.values()){if(v.yard.owner!==i.owner||v.total[s]<=E)continue;const m=u?Math.ceil(_t(v,s)-E):Os(e,t,v,s);d(v.yard.systemId).need+=u||m>0?m:v.total[s]/(t.industry?.cycleSeconds??t.fighter.seconds)}const h=c.reduce((v,m)=>v+Math.max(0,m.supply),0),y=c.reduce((v,m)=>v+m.need,0),f=y&&h>E?Math.min(1,h/y):1,p=c.some(v=>v.need*f>Math.max(0,v.supply)+E);for(const v of c){const m=v.need*f,x=Math.max(0,v.supply)-m;v.direction.imports=x<-E,v.direction.canReleaseStock=p&&(x>E||v.need===0),x>E&&p&&(v.direction.exportFraction=x/v.supply)}const g=new Map([...l].map(([v,m])=>[v,m.direction]));return n.set(o,g),g.get(i.systemId)??fa}function kl(e,t,a,i,s,n){return i.owner===s.owner&&je(e,t,a,i,n).canReleaseStock&&je(e,t,a,s,n).imports}function _e(e,t,a,i){return e.installations.filter(s=>s.owner===a.owner&&st(e,s.systemId,a.systemId,s.owner)&&s.id!==e.independentProducerId&&fe(e,t,s,i))}const Di=new WeakMap;function br(e,t,a,i,s,n,o){const r=Ds(t,i);if(!n||!t.shareInterstellarOutput||!o)return n*r;let c=Di.get(s);if(!c){c=new Map;for(const l of Object.values(e.imports)){const d=s.get(l.yardId);d&&Qt(d,l.resource)>E&&c.set(l.sourceId,(c.get(l.sourceId)??0)+1)}Di.set(s,c)}return c.size?_e(e,t,a,i).reduce((l,d)=>l+r*o/(o+(c.get(d.id)??0)),0):n*r}function xr(e,t,a,i,s,n){if(Qe(t))return je(e,t,s,a,i).imports;if(n??=_e(e,t,a,i).length,!n)return!0;if(!t.flow)return!1;let o=0,r=0;for(const l of s.values())l.yard.owner!==a.owner||!st(e,l.yard.systemId,a.systemId,a.owner)||Qt(l,i)<=E||(r++,o+=Os(e,t,l,i));return br(e,t,a,i,s,n,r)+E<o}const Oi=(e,t)=>e.ftlCargoIds?e.ftlCargoIds.includes(t.id):e.ftlCargoId===t.id;function fe(e,t,a,i){return zt(a.kind)&&qt(a.kind)===i&&(X(t.extractionPerSecond,i)>0||(e.returned[a.id]??0)>E)}class wr{constructor(t,a,i){this.s=t,this.rules=a,this.galaxy=i}s;rules;galaxy;lastGates;reachable=new Map;producers=[];options=new WeakMap;refreshGates(){const t=Ro(this.s);this.lastGates!==t&&(this.lastGates=t,this.reachable.clear(),this.options=new WeakMap)}canServe(t,a){if(t.home.systemId===a.systemId)return!0;this.refreshGates();const i=`${t.originId}:${a.id}`;let s=this.reachable.get(i);if(s===void 0){try{const n=Rs(this.galaxy.local(a.systemId),a.planetId,2);mr(this.galaxy,t.home.systemId,a.systemId,t.home.berth,n,0,this.rules.ftl,void 0,{traveler:t.owner}),s=!0}catch{s=!1}this.reachable.set(i,s)}return s}update(t,a){if(this.refreshGates(),this.rules.flow)return this.updateStreams(t,a);const i=this.s,s=this.rules,n=new Map(a.filter(c=>c.mode==="ftl").map(c=>[c.originId,c])),o=new Map(i.installations.map(c=>[c.id,c])),r=(c,l,d)=>{const u=c&&o.get(c.originId);return!!(c&&c.capacity>E&&u&&u.ftlCargoId===c.id&&u.owner===l.yard.owner&&!st(i,u.systemId,l.yard.systemId,u.owner)&&u.id!==i.independentProducerId&&fe(i,s,u,d)&&this.canServe(c,l.yard))};for(const[c,l]of Object.entries(i.imports)){const d=t.get(l.yardId),u=l.resource;(!d||Qt(d,u)<=E||_e(i,s,d.yard,u).length||!r(n.get(l.sourceId),d,u))&&delete i.imports[c]}for(const c of t.values())for(const l of Tt(this.rules)){const d=Xt(c.yard.id,l);if(i.imports[d]||_t(c,l)<=E||_e(i,s,c.yard,l).length)continue;const u=[...n.values()].filter(f=>r(f,c,l)),h=f=>{const p=b=>ur(this.galaxy.local(f.home.systemId).system.position,this.galaxy.local(b).system.position,s.ftl),g=X(s.extractionPerSecond,l),v=b=>g>0?b/g:0;let m=f.journey?Math.max(0,f.journey.end-i.time):0;if(f.assignment&&f.destination&&!f.journey){const b=f.stage==="docking"&&f.motion.kind!=="orbit"?f.motion.end-i.time:0,w=f.assignment.kind==="supply"?Math.max(0,f.assignment.amount-f.payload-(i.returned[f.originId]??0)):0;m=Math.max(b,v(w))+p(f.destination.systemId)}for(const b of Object.values(i.imports))if(b.sourceId===f.originId){const w=t.get(b.yardId),S=Math.min(f.capacity,_t(w,l));S>E&&(m+=p(w.yard.systemId)+v(S))}const x=[...t.values()].filter(b=>st(i,b.yard.systemId,f.home.systemId,f.owner)&&b.yard.owner===f.owner).reduce((b,w)=>b+_t(w,l),0);return Math.max(0,m)+p(c.yard.systemId)+v(Math.max(0,x+Math.min(f.capacity,_t(c,l))-(i.returned[f.originId]??0)))},y=u.map(f=>[f,h(f)]).sort((f,p)=>f[1]-p[1])[0]?.[0];y&&(i.imports[d]={yardId:c.yard.id,resource:l,sourceId:y.originId,ticket:++i.routeSequence})}return n}refreshProducers(t){let a=0,i=!1;for(const s of this.s.installations){if(!zt(s.kind))continue;const n=qt(s.kind);if(s.id===this.s.independentProducerId||!fe(this.s,this.rules,s,n))continue;let o;if(s.ftlCargoIds)for(const c of s.ftlCargoIds){const l=t.get(c);if(l&&(l.originId===s.id||l.systemFreight?.systemId===s.systemId)){o=l;break}}else if(s.ftlCargoId){const c=t.get(s.ftlCargoId);c&&(c.originId===s.id||c.systemFreight?.systemId===s.systemId)&&(o=c)}const r=this.producers[a];(r?.site!==s||r.id!==s.id||r.owner!==s.owner||r.system!==s.systemId||r.resource!==n||r.hull!==o)&&(this.producers[a]={site:s,id:s.id,owner:s.owner,system:s.systemId,resource:n,hull:o},i=!0),a++}(i||a!==this.producers.length)&&(this.options=new WeakMap),this.producers.length=a}streamOptions(t,a){let i=this.options.get(t);i||(i={},this.options.set(t,i));const s=i[a];if(s?.system===t.systemId&&s.owner===t.owner)return s;let n=0;const o=[];for(const d of this.producers)d.owner!==t.owner||d.resource!==a||(st(this.s,d.system,t.systemId,d.owner)?n++:d.hull&&this.canServe(d.hull,t)&&o.push(d.site));const r=this.galaxy.local(t.systemId).system.position,c=d=>Va(this.galaxy.local(d.systemId).system.position,r,this.rules.ftl);o.sort((d,u)=>c(d)-c(u)||d.id.localeCompare(u.id));const l={owner:t.owner,system:t.systemId,locals:n,remote:o};return i[a]=l,l}updateStreams(t,a){const i=new Set,s=new Map;for(const n of a)n.mode==="ftl"&&n.capacity>E&&s.set(n.id,n);this.refreshProducers(s);for(const n of t.values())for(const o of Tt(this.rules)){if(Qt(n,o)<=E)continue;const{locals:r,remote:c}=this.streamOptions(n.yard,o);if(!c.length||!xr(this.s,this.rules,n.yard,o,t,r))continue;(Qe(this.rules)?c.filter(d=>je(this.s,this.rules,t,d,o).exportFraction>0):c).forEach((d,u)=>{const h=Xt(n.yard.id,o)+(u?`:${d.id}`:"");i.add(h),this.s.imports[h]?.sourceId!==d.id&&(this.s.imports[h]={yardId:n.yard.id,resource:o,sourceId:d.id,ticket:++this.s.routeSequence})})}for(const n of Object.keys(this.s.imports))i.has(n)||delete this.s.imports[n];return s}}const Ei=new WeakMap;function Sr(e,t,a,i){let s=Ei.get(e);if(!s||s.world!==t||s.rules!==a||s.book!==i){const n=i??(a===$t.economy?$t:{...$t,economy:a}),o=new Jn(t,n.astronomyDaysPerSecond,n);o.gateState=e,s={world:t,rules:a,book:i,galaxy:o,routes:new wr(e,a,o)},Ei.set(e,s)}return s}function Dt(e,t,a){const i=e.get(t);i?i.push(a):e.set(t,[a])}function Mr(e,t,a,i){const{galaxy:s,routes:n}=Sr(e,t,a,i),o=new Map,r=new Map,c=new Map,l=new Set,d=new Map;for(const f of e.installations){if(f.ftlCargoId&&Dt(d,f.ftlCargoId,f),tt(f.kind)||f.factory){l.add(f.id);for(const g of St(f,a.industry))Dt(o,g,f);continue}if(!zt(f.kind))continue;const p=qt(f.kind);l.add(f.id),fe(e,a,f,p)&&Dt(o,p,f)}for(const f of Ve(e)){if(f.systemFreight){for(const v of d.get(f.id)??[])Dt(r,v.id,f);for(const v of f.systemFreight.deliveries??[])Dt(c,Xt(v.yardId,v.resource),f);continue}else(f.mode==="ftl"||f.originId===e.independentProducerId)&&Dt(r,f.originId,f);if(f.payload<=E||!f.assignment||f.assignment.kind==="recover")continue;const p=f.stage==="outbound"||f.stage==="unloading",g=(f.stage==="loading"||f.stage==="docking")&&l.has(f.originId);if(p||g){Dt(c,Xt(f.assignment.yardId,f.resource),f);for(const v of f.freightLots??[])Dt(c,Xt(f.assignment.yardId,v.resource),f)}}function u(f,p,g){const v=!!p.ftlCargoId&&(r.get(p.id)??[]).some(b=>b.systemFreight&&b.capacity>E&&b.owner===f.owner&&n.canServe(b,f));if(yt(g))return!Dr(p,g,a.industry)||p.subFtl||!St(f,a.industry).includes(g)||f.owner!==p.owner?!1:v||st(e,f.systemId,p.systemId,f.owner)||(r.get(f.id)??[]).some(b=>Oi(f,b)&&n.canServe(b,p));if(!fe(e,a,f,g))return!1;const m=f.id===e.independentProducerId;if(m){if(Ls(e,s,p,g)<=E)return!1}else if(f.owner!==p.owner)return!1;if(!m&&p.kind==="Artillery")return g==="Fissiles"||g==="Volatiles"&&a.artillery?.reloadProducers?.Volatiles!==0;const x=st(e,f.systemId,p.systemId,f.owner);return x&&!m?Kt(a,g,"local")>E:m&&Kt(a,g,x?"local":"ftl")<=E?!1:!m&&v?!0:r.get(f.id)?.some(b=>b.owner!==f.owner||!b.systemFreight&&b.resource!==g||!m&&(b.capacity<=E||!Oi(f,b))||b.stage==="returning"&&b.returningViaGate&&!b.journey&&!st(e,b.systemId,b.home.systemId,b.owner)?!1:x||n.canServe(b,p))??!1}function h(f,p){return o.get(p)?.find(g=>u(g,f,p))}function y(f,p){const g=Qt(f,p);return g<=E||f.yard.shield?.standby||h(f.yard,p)||c.get(Xt(f.yard.id,p))?.some(x=>x.owner!==f.yard.owner&&x.assignment?.kind!=="trade"?!1:x.systemFreight?!!x.systemFreight.deliveries?.some(b=>b.yardId===f.yard.id&&b.resource===p&&b.amount>E):Gs(e,a,f.yard,x,f.capitalOrder?.id)?x.stage==="outbound"||x.stage==="unloading"?!0:st(e,x.home.systemId,f.yard.systemId,x.owner)||x.mode==="ftl"&&n.canServe(x,f.yard):!1)?0:g}return{canSupply:u,supplier:h,shortage:y}}function Rr(e,t,a){const i=t.rulebook.economy,s=qr(e,i,t.rulebook),n=Mr(e,t.world,i,t.rulebook),o=a.map(u=>{const h=u.factory??={readyAt:e.time},y={};h.orders=y;const f=Ns(e,u.id),p={...f},g=s.get(u.id);if(u.recipeUpgrades?.learned.length)for(const v of St(u,i.industry))f[v]=Math.max(0,f[v]-g.total[v]);h.active&&f[h.active]++;for(const v of ss)p[v]+=g.inbound[v];return{site:u,orders:y,stock:f,inputs:p,work:+!!h.active,suppliers:new Map}}),r=new Map;for(const u of o)for(const h of St(u.site,i.industry)){const y=r.get(h);y?y.push(u):r.set(h,[u])}const c=(u,h,y)=>{if(!yt(u))return;const f=r.get(u)?.find(p=>p.site.id===h);f&&(f.stock[u]+=y)};for(const u of e.installations)for(const h of u.freightStore??[])c(h.resource,h.sourceId,h.amount);for(const u of Ve(e)){u.assignment?.exportFeeder&&c(u.resource,u.originId,u.payload);for(const h of u.systemFreight?.pickups??[])c(h.resource,h.sourceId,-h.amount)}for(const u of Ve(e))if(!(u.assignment?.exportFeeder||!yt(u.resource)&&!u.freightLots?.some(y=>yt(y.resource))||(u.assignment&&s.get(u.assignment.yardId))?.yard.owner===u.owner)&&!(u.returningViaGate&&!u.journey&&!st(e,u.systemId,u.home.systemId,u.owner)))for(const y of[{resource:u.resource,sourceId:u.originId,amount:u.payload},...u.freightLots??[]]){if(!yt(y.resource)||y.amount<=E)continue;const f=r.get(y.resource)?.find(p=>p.site.id===y.sourceId&&p.site.owner===u.owner);f&&(f.stock[y.resource]+=y.amount)}function l(u,h){return u.suppliers.has(h)||u.suppliers.set(h,!!n.supplier(u.site,h)),u.suppliers.get(h)}function d(u,h,y){const f=r.get(h)?.filter(g=>n.canSupply(g.site,u,h));if(!f?.length)return;const p=g=>Number(st(e,g.site.systemId,u.systemId,g.site.owner));f.sort((g,v)=>p(v)-p(g));for(const g of f){const v=Math.min(y,Math.floor(g.stock[h]+E));if(y-=v,g.stock[h]-=v,!y)return}for(let g=0;g<y;g++){const[v]=f.map(x=>{const b=ea(e,x.site,h,i),w=b.inputs.filter(([S,M])=>x.inputs[S]<M-E);return{w:x,recipe:b,blocked:w.filter(([S])=>!l(x,S)).length,missing:w.length}}).sort((x,b)=>x.blocked-b.blocked||x.missing-b.missing||p(b.w)-p(x.w)||x.w.work-b.w.work),m=v.w;m.orders[h]=(m.orders[h]??0)+1,m.work++;for(const[x,b]of v.recipe.inputs){const w=Math.ceil(b-m.inputs[x]-E);yt(x)&&w>0&&(d(m.site,x,w),m.inputs[x]+=w),m.inputs[x]=Math.max(0,m.inputs[x]-b)}}}for(const u of s.values()){const h=u.yard.kind==="Shipyard"||u.yard.kind==="Artillery",y=u.yard.recipeUpgrades?.order;if(!(!h&&!y))for(const f of os){const p=h?_t(u,f):se(y,f)-u.available[f]-u.inbound[f],g=Math.ceil(p-E);g>0&&d(u.yard,f,g)}}}const Ie=e=>e.map(t=>Math.round(t*1e6)/1e6),Ba=Math.PI*(3-Math.sqrt(5));function Ir(e,t,a){return{...e.berth(t),angle:a*Ba,radius:e.ringRadius(t)+1.85+a%3*.38,height:1.45+a%2*.9}}function ia(e,t,a,i=a){const s=t.flight;return s?.kind!=="dogfight"?ie(e,t.motion,a):Je(e,kr(e,s,a,i),a,t.motion.avoidLasers)}function kr(e,t,a,i){return Y(e.center(t.planetId,a),Y(t.offset,B(t.velocity,a-i)))}function Es(e,t){return[-Math.sin(e.angle)*e.radius*t,0,Math.cos(e.angle)*e.radius*t]}function Vs(e,t,a,i){if(t.flight?.kind==="dogfight"&&a.planetId===t.flight.planetId)return t.flight.velocity;if(t.motion.kind==="orbit")return Es(a,t.motion.rate);const s=.005,n=o=>_(ia(e,t,o,i),e.center(a.planetId,o));return B(_(n(i),n(i-s)),1/s)}function Bs(e,t,a,i,s,n,o,r){const c=e.center(t,i),l=r?e.point(r,i):Ar(e,t,a,i),d=Z(_(l,c));let u=Z(_(a,l));r&&Zt(u,d)<.15&&(u=Z(Y(_(u,B(d,Zt(u,d))),B(d,.65))));const h=[-u[2],0,u[0]],y=Math.sin(o*Ba)*Math.min(2,n*.12),f=Y(_(l,c),Y(B(u,.72*n),B(h,y)));return{to:{planetId:t,angle:Math.atan2(f[2],f[0]),radius:Math.hypot(f[0],f[2]),height:f[1]},velocity:B(u,-s*.65)}}function Cl(e,t,a,i,s,n){const o=Bs(e,t.to.planetId,t.entry,t.end,a,i,s,n);t.to=o.to,t.attackVelocity=o.velocity;const r=t.gateLegs?.at(-1);r&&(r.motion.to=o.to,r.motion.attackVelocity=o.velocity)}function Pl(e,t,a,i,s,n,o){const r=Ws(e,t,i),c=ia(e,t,i),l=Vs(e,t,r,i),d=h=>{const{to:y,velocity:f}=Bs(e,a,c,h,s,n,t.slot,o),p=qe(e,r,y,i,s*2.2);return p.departureVelocity=l,p.attackVelocity=f,p};let u=d(i);for(let h=0;h<3;h++)u=d(u.end);t.motion=u,t.flight={kind:"approach"}}function Al(e,t,a,i,s,n){const o=ie(e,t.motion,i),r=_(o,e.center(a,i)),c=_(ie(e,t.motion,i-.015),e.center(a,i-.015)),l=Fe(n??B(_(r,c),1/.015),s);t.flight={kind:"dogfight",planetId:a,offset:r,velocity:l,...e.rulebook.behavior.flightTiming&&{advancedAt:i},passUntil:0,passDirection:Z(l),passReadyAt:i}}function Fl(e,t,a=Ye.fighterRate){e.motion.kind==="orbit"||t<e.motion.end||(e.motion=Ss(e.motion.to,e.motion.end,a),delete e.flight)}function Tl(e,t,a,i,s){if(!t.flight||t.flight.kind==="returning")return;const n=Ws(e,t,i),o=Ir(e,a,t.slot);t.motion=qe(e,n,o,i,s*2.2,{departureVelocity:Vs(e,t,n,i),arrivalVelocity:Es(o,e.rulebook.traffic.fighterRate)}),t.flight={kind:"returning"}}function Ws(e,t,a){const i=t.flight;if(!i&&t.motion.kind!=="transfer"&&!t.motion.avoidLasers?.length)return ws(t.motion,a);let s;i?.kind==="dogfight"?s=i.planetId:t.motion.kind==="orbit"?s=t.motion.berth.planetId:s=a<(t.motion.start+t.motion.end)/2?t.motion.from.planetId:t.motion.to.planetId;const n=_(ia(e,t,a),e.center(s,a));return{planetId:s,angle:Math.atan2(n[2],n[0]),radius:Math.hypot(n[0],n[2]),height:n[1]}}function Cr(e,t){return{radius:8.2,center:[0,e.envelope(t)+1.8+8.2,0]}}function Vi(e,t,a){const i=e.slot*Ba+(e.owner==="enemy"?1.1:0),s=Math.acos(1-2*((e.slot*.381966+.19)%1)),n=[Math.cos(i),0,Math.sin(i)],o=[-Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],r=a*ma*(e.kind==="Capital"?.22:.67)+i;return B(Y(B(n,Math.cos(r)),B(o,Math.sin(r))),t)}function zl(e,t,a,i=0){const s=e.center(t,a),n=i>0?1/i:0,o=B(_(e.center(t,a+i),s),n),r=[{at:[0,0,0],radius:ae(e.system)+.8,drift:B(o,-1)}];for(const c of e.system.planets){if(c.id===t)continue;const l=e.center(c.id,a),d=_(B(_(e.center(c.id,a+i),l),n),o);r.push({at:l,radius:e.ringRadius(c.id)+1.2,drift:d})}return r}function Ll(e,t,a,i,s,n,o,r,c){const{offset:l,velocity:d,planetId:u}=a,{speed:h,range:y,aim:f,hasFired:p,station:g}=c,v=e.rulebook.traffic.maneuverPace??1,m=o*v,x=Cr(e,u),b=Y(x.center,Vi(t,x.radius,m)),w=_(i,l),S=Z(d);if(p&&t.kind==="Fighter"&&o>=a.passReadyAt&&(kt(w)<5.2||kt(w)<9&&Zt(Z(w),S)<-.2)){const T=Z(_(_(b,l),B(S,Zt(_(b,l),S))));a.passDirection=Ie(Z(Y(S,B(T,.9)))),a.passUntil=o+(1.05+t.slot%3*.22)/(ma*v),a.passReadyAt=a.passUntil+.65/(ma*v)}const M=kt(w),I=g?Math.max(-.45,Math.min(1,(M/y-.65)/.35)):1;let R=p&&o<a.passUntil?B(a.passDirection,h):B(Z(_(f,l)),h*I);if(g&&p&&M<y){const T=Z(da([0,1,0],w));R=Y(R,B(T,(t.slot%2?-1:1)*h*.72*(1-Math.abs(I))))}for(const T of s){const z=l[0]-T[0],O=l[1]-T[1],W=l[2]-T[2];if(Math.abs(z)>=2.9||Math.abs(O)>=2.9||Math.abs(W)>=2.9)continue;const U=Math.hypot(z,O,W);if(U>.001&&U<2.9){const V=B([z,O,W],1/U);R=Y(R,B(V,(2.9-U)*4*v))}}const C=e.center(u,o),L=Y(C,l),P=[{at:C,radius:e.ringRadius(u)+1.4},...n];for(const T of P){const z=L[0]-T.at[0],O=L[1]-T.at[1],W=L[2]-T.at[2],U=d[0]-(T.drift?.[0]??0),V=d[1]-(T.drift?.[1]??0),A=d[2]-(T.drift?.[2]??0),q=T.radius+4.5+.5*(Math.abs(U)+Math.abs(V)+Math.abs(A));if(Math.abs(z)>=q||Math.abs(O)>=q||Math.abs(W)>=q)continue;const G=Math.hypot(z,O,W),H=B([z,O,W],1/(G||1)),ot=Math.min(0,U*H[0]+V*H[1]+A*H[2]),et=Math.max(0,Math.min(1,(T.radius+4.5-G-ot*.5)/4.5));if(et>0){let J=_(R,B(H,Zt(R,H)));kt(J)<v&&(J=da(H,Z(Vi(t,1,m))));const rt=B(Z(Y(Z(J),B(H,.7+et))),h);R=Y(B(R,1-et),B(rt,et))}}if(!p&&t.kind==="Fighter"&&kt(d)>h*.08){const T=Z(R),z=Zt(S,T),O=Math.min(Math.PI,2.6*v*r);if(z<Math.cos(O)){let W=_(T,B(S,z));kt(W)<1e-4&&(W=da(S,Math.abs(S[1])<.9?[0,1,0]:[1,0,0])),R=B(Y(B(S,Math.cos(O)),B(Z(W),Math.sin(O))),kt(R))}}const F=e.rulebook.behavior.flightTiming==="continuous";if(F){const T=Math.max(0,Math.min(r,o-(a.advancedAt??o-r)));a.offset=Ie(Y(l,B(d,T))),a.advancedAt=o}if(a.velocity=Fe(Y(d,Fe(_(Fe(R,h),d),h*(t.kind==="Capital"?.55:2.1)*v*r)),h),r>0)for(const T of P){const z=F?T.drift:void 0,O=C[0]-T.at[0]+a.offset[0]+r*(a.velocity[0]-(z?.[0]??0)),W=C[1]-T.at[1]+a.offset[1]+r*(a.velocity[1]-(z?.[1]??0)),U=C[2]-T.at[2]+a.offset[2]+r*(a.velocity[2]-(z?.[2]??0)),V=T.radius+.002,A=O*O+W*W+U*U;if(A>=V*V)continue;if(A<1e-12){a.velocity[1]+=V/r;continue}const q=(V/Math.sqrt(A)-1)/r;a.velocity=Y(a.velocity,[O*q,W*q,U*q])}a.velocity=Ie(a.velocity),F||(a.offset=Ie(Y(l,B(a.velocity,r))))}const Pr=(e,t)=>({planetId:t,angle:0,radius:e.ringRadius(t),height:1.65});function Ar(e,t,a,i){const s=_(a,e.center(t,i)),n=Math.PI/5;return e.point({...Pr(e,t),angle:Math.round(Math.atan2(s[2],s[0])/n)*n,height:.55},i)}const Bi=new WeakMap;function Dl(e,t,a,i){let s=Bi.get(e);if(!s||s.time!==i){const l=[{at:[0,0,0],radius:ae(e.system)}];for(const d of e.system.planets)l.push({at:e.center(d.id,i),radius:e.envelope(d.id)});s={time:i,bodies:l},Bi.set(e,s)}const n=a[0]-t[0],o=a[1]-t[1],r=a[2]-t[2],c=n*n+o*o+r*r||1;for(const{at:l,radius:d}of s.bodies){const u=Math.max(0,Math.min(1,((l[0]-t[0])*n+(l[1]-t[1])*o+(l[2]-t[2])*r)/c)),h=t[0]+n*u-l[0],y=t[1]+o*u-l[1],f=t[2]+r*u-l[2];if(Math.abs(h)<d&&Math.abs(y)<d&&Math.abs(f)<d&&Math.hypot(h,y,f)<d)return!1}return!0}function Fr(e,t){if(!e.journey)return;const a=e.journey;if(e.kind==="Cargo")return{journey:a,freight:e.stage==="returning"?{from:e.deliveryDock,to:e.homeDock}:{from:e.homeDock,to:e.deliveryDock}};if(e.kind==="Constructor"){const i=t.orders.find(s=>s.id===e.orderId);return{journey:a,...(e.launchedAt===void 0||e.launchedAt===a.start)&&{launch:{kind:e.kind,time:a.start,slip:e.launchSlip}},...i&&i.systemId===a.toSystemId&&i.planetId===a.to.planetId&&!e.remainingJourneys?.length&&{construction:{kind:i.kind,shipId:e.id}}}}return e.kind==="Capital"&&e.repairYardId&&e.mission==="return"?{journey:a,repairArrival:!0}:e.kind==="Capital"&&e.repairCastoff?.systemId===a.fromSystemId&&e.repairCastoff.planetId===a.from.planetId&&Math.abs(a.start-e.repairCastoff.time)<1?{journey:a,launch:{kind:"Capital",time:e.repairCastoff.time}}:e.kind==="Capital"&&e.mission!=="raid"&&e.home.systemId===a.fromSystemId&&e.home.planetId===a.from.planetId?{journey:a,launch:{kind:e.kind,time:e.launchedAt,slip:e.launchSlip}}:{journey:a}}function Ol(e,t){if(e.journey)return Fr(e,t);if(e.kind==="Fighter")return;const{systemId:a,motion:i}=e;if(e.kind==="Capital"){const n=e.flight;return{systemId:a,motion:i,...n?.kind==="dogfight"&&{dogfight:{planetId:n.planetId,offset:n.offset,velocity:n.velocity,tick:t.time}},...e.mission!=="raid"&&e.home.systemId===a&&{yard:{planetId:e.home.planetId,launchedAt:e.launchedAt,slip:e.launchSlip}}}}if(e.kind==="Cargo")return e.mode==="ftl"&&e.stage!=="docked"?{systemId:a,motion:i,freight:e.stage==="unloading"?e.deliveryDock:e.homeDock,...e.stage==="docking"&&{docking:!0}}:void 0;if(e.stage!=="installing")return;const s=t.orders.find(n=>n.id===e.orderId);if(s?.travelMode==="ftl"&&s.installationStartedAt!==void 0)return{systemId:a,motion:i,site:{planetId:s.planetId,kind:s.kind,shipId:e.id,startedAt:s.installationStartedAt,duration:s.installationDuration}}}function Tr(e,t){const a=zs(e,t);if(a)return a.systemId;if(t<e.ftlStart)return e.fromSystemId;if(t>=e.ftlEnd)return e.toSystemId}function qs(e,t){return"journey"in e&&e.journey?Tr(e.journey,t):e.systemId}const zr=(e,t)=>e.integrity>0&&(!("launchedAt"in e)||e.launchedAt===void 0||e.launchedAt<=t);function Lr(e,t,a,i){const s=yr(e,t,i),n=e.center(a);return e.unorient(a,[s[0]-n[0],s[1]-n[1],s[2]-n[2]])}function El(e,t,a,i=a){const s=qs(t,a);if(!s)throw new Error("Ship in FTL transit. Local position unavailable.");if("journey"in t&&t.journey)return Lr(e,t.journey,s,a);const n=e.local(s);return t.kind==="Fighter"||t.kind==="Capital"?ia(n,t,a,i):ie(n,t.motion,a)}function Us(e,t){const a=e.equipment?.energyShield;return t?.shieldRepairSeconds&&a!==void 0?Math.max(0,1-a/t.shieldCapacity):0}function Dr(e,t,a){const i=e.kind;return e.recipeUpgrades?.order?.price.some(([s])=>s===t)||e.recipeUpgrades?.learned.some(s=>s.inputs.some(([n])=>n===t))?!0:t==="GateScramblers"?!!a?.gateScramblers&&i==="Shipyard":tt(i)?oe(i,a).some(s=>za[s].includes(t)):i==="Shipyard"?t!=="Deflectors"||!!(a?.foundryKineticShields||a?.shieldRepairSeconds):i==="Artillery"&&t==="WeaponsSystems"&&!a?.fissileBreachCharges}const Lt=(e,t,a)=>(e.yardBatches[t.id]??[]).reduce((i,s)=>i+(s.resource===a?s.amount:0),0);function Pt(e,t,a,i=1){const s=e.yardBatches[t.id];if(!s||Lt(e,t,a)<i-E)return!1;const n=Gr(s,a,i);return Be(e.consumed,a,n),Be(e.metrics.factions[t.owner].consumed,a,n),!0}function Vl(e,t,a,i,s){const n=a.equipment;if(!i?.shieldRepairSeconds||n?.energyShield===void 0||n.energyShield>=i.shieldCapacity)return;const o=bs(n.shieldKind,i),r=Us(a,i),c=Math.min(r,s/i.shieldRepairSeconds,...o.map(([l,d])=>Lt(e,t,l)/d));if(!(c<=0)){for(const[l,d]of o)Pt(e,t,l,c*d);n.energyShield=r-c<1e-10?i.shieldCapacity:n.energyShield+c*i.shieldCapacity}}function Or(e,t,a){const i=a.industry,s=i.moduleReserve??i.stockLimit,n=lt();if(tt(t.kind)||t.factory)for(const o of St(t,i)){const r=i.moduleReserve?t.factory?.orders?.[o]??0:s-Lt(e,t,o)-+(t.factory?.active===o);if(r>0)for(const[c,l]of ea(e,t,o,a).inputs)n[c]+=Math.ceil(r)*l}return t.kind==="Shipyard"&&!t.subFtl?(n.WeaponsSystems+=s,i.foundryKineticShields?n.Deflectors+=Math.max(0,s-Lt(e,t,"EnergyShields")):n.EnergyShields+=s,i.energyBeamAbsorption&&(n.EnergyFieldModules+=s),n.PlasmaModules+=s,i.gateScramblers&&(n.GateScramblers+=s)):t.kind==="Artillery"&&!i.fissileBreachCharges&&e.industrialFactions.includes(t.owner)&&(n.WeaponsSystems=s),n}function Wi(e,t,a,i){const s=i.industry;if(!tt(t.kind)&&!t.factory)return 0;const n=St(t,s).filter(r=>s.moduleReserve?(t.factory?.orders?.[r]??0)>0:Lt(e,t,r)<s.stockLimit),o=n.reduce((r,c)=>r+(ea(e,t,c,i).inputs.find(([l])=>l===a)?.[1]??0),0);return n.length?o/(n.length*s.cycleSeconds):0}function Er(e,t,a){const i=St(t,a),s=t.factory,n=s?.lastProduct===void 0?0:i.indexOf(s.lastProduct)+1;return[...i.slice(n),...i.slice(0,n)].filter(o=>a.moduleReserve?(s?.orders?.[o]??0)>0:Lt(e,t,o)<a.stockLimit)}function Vr(e,t,a){const i=a.industry,s=t.factory??={readyAt:e.time};if(s.active){if(e.time+1e-8<s.readyAt)return;Ur(e.yardBatches[t.id]??=[],t.id,s.active,1),Be(e.extracted,s.active,1),Be(e.metrics.factions[t.owner].produced,s.active,1),s.lastProduct=s.active,delete s.active}if(!(t.kind==="Shipyard"&&pe(e,t.id)?.status==="building"))for(const n of Er(e,t,i)){const o=s.orders?.[n]??0,{inputs:r}=ea(e,t,n,a);if(r.every(([c,l])=>Lt(e,t,c)>=l-E)){for(const[c,l]of r)Pt(e,t,c,l);s.orders&&o&&(s.orders[n]=o-1),s.active=n,s.readyAt=e.time+i.cycleSeconds;return}}}function Bl(e){for(const t of e.installations){const a=t.recipeUpgrades,i=a?.order;if(!(!a||!i)){for(const[s,n]of i.price){const o=Math.min(se(i,s),Lt(e,t,s));if(o>E&&Pt(e,t,s,o)){const r=(i.paid[s]??0)+o;i.paid[s]=n-r<=E?n:r}}i.price.some(([s])=>se(i,s)>E)||(a.learned.push(i.offer),ta(i.offer.output)||(t.factory??={readyAt:e.time}),delete a.order)}}}function qi(e,t,a,i,s=t){const n=a.equipment;if(!n?.plasma&&Pt(e,t,"PlasmaModules")&&((a.equipment??={}).plasma=!0),a.kind!=="Capital")return;i.gateScramblers&&!n?.gateScrambler&&Pt(e,t,"GateScramblers")&&((a.equipment??={}).gateScrambler=!0),!n?.missiles&&Pt(e,t,"WeaponsSystems")&&((a.equipment??={}).missiles=!0);const o=n?.energyShield!==void 0;if(o&&(!i.energyShieldRefit||n.shieldKind==="energy"))return;let r;if(i.energyBeamAbsorption&&Pt(e,s,"EnergyFieldModules"))r="energy";else if(!o&&(Pt(e,t,"EnergyShields")||i.foundryKineticShields&&Pt(e,t,"Deflectors")))r="kinetic";else return;const c=a.equipment??={};o&&(delete c.shieldHitAt,delete c.shieldFlashAt,delete c.shieldDirection),(i.shieldRepairSeconds||i.energyShieldRefit)&&(c.shieldKind=r),c.energyShield=i.shieldCapacity}function Wl(e,t,a,i){const s=e.installations.filter(r=>(tt(r.kind)||r.factory)&&(!t.moduleReserve||e.industrialFactions.includes(r.owner))),n=new Map,o=Xe(i.rulebook);for(const r of e.installations)if(r.kind==="Shipyard"&&!r.subFtl&&e.yardBatches[r.id]?.some(c=>yt(c.resource)&&(c.resource!=="Deflectors"||t.foundryKineticShields))){const c=r.owner+"/"+(t.moduleReserve?r.systemId:r.planetId),l=n.get(c);l?l.push(r):n.set(c,[r])}for(const r of e.ships){if(r.kind!=="Fighter"&&r.kind!=="Capital")continue;const c=r.equipment;if(t.shieldRechargeSeconds&&r.kind==="Capital"&&c?.energyShield!==void 0&&c.energyShield<t.shieldCapacity&&e.time-(c.shieldHitAt??0)>=t.shieldRechargeSeconds&&(c.energyShield=Math.min(t.shieldCapacity,c.energyShield+t.shieldCapacity*a/t.shieldRechargeSeconds)),!!n.size)if(t.moduleReserve){if(!zr(r,e.time))continue;const l=qs(r,e.time),d=l&&n.get(r.owner+"/"+l);if(!d)continue;const h=r.integrity>=o[r.typeId??r.kind].combat.integrity-1e-8?d:d.filter(f=>{const p=!r.journey&&!r.flight&&r.motion.kind==="orbit"&&r.motion.berth.planetId===f.planetId,g=r.kind==="Capital"&&r.stage==="repairing"&&r.repairYardId===f.id&&!r.journey;return p||g}),y=t.energyShieldRefit&&r.kind==="Capital"&&c?.shieldKind!=="energy"&&h.length>1?h.find(f=>Lt(e,f,"EnergyFieldModules")>=1-E):void 0;for(const f of h)qi(e,f,r,t,y)}else{if(r.journey||r.flight)continue;const l=r.motion.kind==="orbit"?r.motion.berth:r.launchedAt===e.time?r.motion.from:void 0,d=l&&n.get(r.owner+"/"+l.planetId)?.at(-1);d?.systemId===r.systemId&&qi(e,d,r,t)}}t.moduleReserve&&s.length&&Rr(e,i,s);for(const r of s)Vr(e,r,i.rulebook.economy)}const ql=e=>2*e,Ul=()=>({lastProgressAt:0,sequence:0,otherOrders:{},queues:Se(()=>[]),outcomes:[],emplacements:{},effects:[],report:{losses:Se(()=>0),fighterShots:Se(()=>0),damage:Se(()=>0),cannonShots:0,structureHits:0,destroyedYards:0,capitalLosses:0,capitalShots:0}}),Gl=e=>e.installations.filter(t=>t.owner!=="player"&&(t.kind==="Shipyard"||!!e.combat.emplacements[t.id])),Nl=(e,t=e.systemId)=>e.ships.filter(a=>a.kind==="Fighter"&&a.systemId===t),Br=(e,t="player")=>t==="player"?e.combat.order:e.combat.otherOrders[t];function jl(e,t,a){t==="player"?e.combat.order=a:a?e.combat.otherOrders[t]=a:delete e.combat.otherOrders[t]}const E=1e-8,Xt=(e,t)=>`${e}:${t}`;function Wr(e,t,a,i=$t){if(t.productionCosts){const r=pe(e,a.id);return r&&(r.status==="waiting"||r.status==="building")?{...r.cost}:Go()}const s=e.jobs.some(r=>r.yardId===a.id&&r.kind==="Fighter"&&r.status==="building"),n=Math.max(0,t.fighterCap-es(e,a.id)-Number(s)),o=lt();for(const r of Tt(t))o[r]=n*X(t.fighter.cost,r);if(e.capitalRequests[a.id]&&e.capitalRequests[a.id].count>0)for(const r of Tt(t))o[r]+=X(Xe(i)[Ue(i)[a.typeId??a.kind].capitalType].recipe.cost,r)*Math.max(0,Math.min(e.capitalRequests[a.id].count,t.flow?.supplyBufferShips??1/0)-e.jobs.filter(c=>c.yardId===a.id&&c.kind==="Capital"&&c.status==="building").length);for(const r of e.orders)if(r.yardId===a.id&&(r.status==="queued"||r.status==="materials")){const c=Ue(i)[r.typeId??r.kind],l=c?c[r.travelMode]:No(t,r.kind,r.travelMode==="ftl");for(const d of Tt(t))o[d]+=X(l.cost,d)}return t.artillery?o:{Metals:o.Metals,Volatiles:o.Volatiles}}function Gs(e,t,a,i,s){const n=i.assignment;return!n||n.exportFeeder||n.yardId!==a.id||n.kind==="recover"?!1:n.industryStock?i.owner===a.owner:n.capitalOrderId?n.capitalOrderId===s:n.kind==="trade"||n.fighterStock&&i.owner===a.owner||!t.productionCosts||n.jobId===e.activeJobs[a.id]||ns(t.productionCosts)&&i.mode==="ftl"&&i.owner===a.owner&&a.kind==="Shipyard"}function qr(e,t,a={...$t,economy:t},i="hull"){const s=new Map(Io(e).map(o=>{const r=pe(e,o.id),c=t.continuousCapitalSupply&&Ho(t.productionCosts)&&t.flow?Br(e,o.owner):void 0,l=c?.mode==="ftl"&&(!r||r.kind==="Capital"&&r.offensiveId===c.id)?{id:c.id,activeHull:!!r,recipe:cr(e,o,"Capital",Xe(a)[Ue(a)[o.typeId??o.kind].capitalType].recipe,t),inTransit:lt(),remotePending:lt()}:void 0;if(l&&t.capitalCommissioning){const g=l.recipe;l.recipe={...g,cost:{...g.cost,Volatiles:g.cost.Volatiles+Uo(t,o,e.time)}}}l&&r?.kind==="Capital"&&o.recipeUpgrades?.learned.some(g=>g.output==="Capital")&&(l.recipe={cost:r.cost,seconds:r.duration});const d=lt(Wr(e,t,o,a)),u=Tt(t),h=i==="dispatch"&&!!t.streamLocalFleetSupply&&r?.kind==="Fighter"&&u.every(g=>!d[g]||X(t.extractionPerSecond,g)>0&&e.installations.some(v=>v.owner===o.owner&&zt(v.kind)&&qt(v.kind)===g)),y=h?Math.max(1,t.fighterCap-es(e,o.id)):1;if(y>1)for(const g of u)d[g]*=y;let f=0;if(h&&t.materialDrivenFighters){const g=e.installations.flatMap(m=>m.owner===o.owner&&m.id!==e.independentProducerId&&zt(m.kind)?[{id:m.id,resource:qt(m.kind)}]:[]),v=u.filter(m=>d[m]>0).map(m=>{const x=g.filter(M=>M.resource===m),b=x.map(M=>o.fighterSupplySeconds?.[M.id]).filter(M=>M!==void 0),w=b.length?b.reduce((M,I)=>M+I,0)/b.length:0,S=X(r.cost,m);return{r:m,cost:S,lead:w,hullRate:x.length*X(t.extractionPerSecond,m)/S}});v.length&&(f=Math.min(...v.map(m=>m.hullRate)));for(const{r:m,cost:x,lead:b}of v)o.lastFighterLossAt!==void 0&&e.time-o.lastFighterLossAt<=b&&(d[m]+=f*x*b*y/t.fighterCap)}const p=lt(t.productionCosts&&r?r.delivered:void 0);for(const g of e.yardBatches[o.id]??[])(!t.productionCosts||ns(t.productionCosts)||g.sourceId===e.independentProducerId)&&(p[g.resource]+=g.amount);return[o.id,{yard:o,total:d,capitalOrder:l,fighterStock:h,fighterFlow:f,repairMaterials:{},available:p,inbound:lt()}]}));if(t.shield)for(const o of e.installations){if(o.kind!=="ShieldGenerator"||ko(o.owner))continue;const r=lt();for(const l of e.yardBatches[o.id]??[])r[l.resource]+=l.amount;const c=lt();c.Crystals=t.shield.capacity,s.set(o.id,{yard:o,total:c,available:r,inbound:lt(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry&&e.installations.some(o=>tt(o.kind)||o.factory))for(const o of e.installations){if(!tt(o.kind)&&o.kind!=="Shipyard"&&o.kind!=="Artillery"||!e.industrialFactions.includes(o.owner))continue;const r=Or(e,o,t),c=s.get(o.id);if(c){for(const l of os)c.total[l]=r[l];if(o.factory)for(const l of Tt(t))c.total[l]+=r[l]}else s.set(o.id,{yard:o,total:r,available:Ns(e,o.id),inbound:lt(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry?.shieldRepairSeconds)for(const o of e.ships){if(o.kind!=="Capital"||!o.repairYardId)continue;const r=s.get(o.repairYardId),c=Us(o,t.industry);if(!r||r.yard.owner!==o.owner||!c)continue;const l=r.repairMaterials;for(const[d,u]of bs(o.equipment?.shieldKind,t.industry)){const h=c*u;l[d]=(l[d]??0)+h,r.total[d]+=h}}const n=new Map;for(const o of Ve(e))if(o.assignment?.kind==="supply"||o.assignment?.kind==="trade"){if(o.systemFreight){for(const c of[...o.systemFreight.pickups??[],...o.systemFreight.deliveries??[]]){const l=s.get(c.yardId);!l||l.yard.owner!==o.owner||(l.inbound[c.resource]+=c.amount,i==="dispatch"&&l.capitalOrder&&(l.capitalOrder.remotePending[c.resource]+=c.amount,o.stage==="outbound"&&(l.capitalOrder.inTransit[c.resource]+=c.amount)))}continue}const r=s.get(o.assignment.yardId);if(!r||(o.assignment.shieldFuel&&(o.stage==="loading"||o.stage==="docking")&&n.set(r.yard.id,(n.get(r.yard.id)??0)+o.assignment.amount),!Gs(e,t,r.yard,o,r.capitalOrder?.id)))continue;if(o.freightLots&&o.owner===r.yard.owner)for(const c of o.freightLots)r.inbound[c.resource]+=c.amount,i==="dispatch"&&r.capitalOrder&&o.assignment.capitalOrderId&&(o.stage==="outbound"&&(r.capitalOrder.inTransit[c.resource]+=c.amount),o.stage!=="unloading"&&(r.capitalOrder.remotePending[c.resource]+=c.amount));r.inbound[o.resource]+=o.assignment.amount,i==="dispatch"&&o.assignment.capitalOrderId&&r.capitalOrder&&(o.stage==="outbound"&&(o.mode==="ftl"||t.streamLocalFleetSupply&&r.capitalOrder.activeHull)&&(r.capitalOrder.inTransit[o.resource]+=o.payload),o.mode==="ftl"&&o.stage!=="unloading"&&(r.capitalOrder.remotePending[o.resource]+=o.assignment.amount))}for(const o of s.values()){if(i==="dispatch"&&o.yard.kind==="ShieldGenerator"&&t.shield){if(o.yard.shield?.standby){o.total.Crystals=0;continue}for(const l of o.yard.shield?.freightReserve??[])o.available[l.resource]+=l.amount;if(Qe(t)&&!e.installations.some(l=>l.owner===o.yard.owner&&l.kind==="Harvester"&&st(e,l.systemId,o.yard.systemId,l.owner))){o.total.Crystals=t.shield.capacity*4;continue}const r=o.available.Crystals+o.inbound.Crystals,c=o.yard.shield?.nextSupplyAt;if(c!==void 0){const l=e.time+E>=c?t.shield.capacity/2:0;o.total.Crystals=r+Math.max(0,l-(n.get(o.yard.id)??0))}}if(o.capitalOrder)for(const r of Tt(t))if(i==="dispatch"){const c=o.total[r];o.total[r]+=X(o.capitalOrder.recipe.cost,r)*t.flow.supplyBufferShips,c>0&&(o.total[r]+=Math.min(o.total[r],o.capitalOrder.inTransit[r]))}else o.inbound[r]=Math.min(o.inbound[r],Qt(o,r))}if(t.industry?.recipeUpgrades)for(const o of s.values()){const r=o.yard.recipeUpgrades?.order;if(r)for(const[c]of r.price)o.total[c]+=se(r,c)}return s}const Qt=(e,t)=>Math.max(0,e.total[t]-e.available[t]),_t=(e,t)=>Math.max(0,Qt(e,t)-e.inbound[t]);function Ns(e,t){const a=lt();for(const i of e.yardBatches[t]??[])a[i.resource]+=i.amount;return a}function Ur(e,t,a,i){const s=e.find(n=>n.sourceId===t&&n.resource===a);s?s.amount+=i:e.push({sourceId:t,resource:a,amount:i})}function Gr(e,t,a,i){let s=a;for(const n of e){if(s<=0)break;if(n.resource!==t||i&&n.sourceId!==i)continue;const o=Math.min(n.amount,s);n.amount-=o,s-=o}for(let n=e.length-1;n>=0;n--)e[n].amount<=0&&e.splice(n,1);return a-s}function _l(e){return e.freightLots?.length?ss.filter(t=>e.resource===t&&e.payload>E||e.freightLots.some(a=>a.resource===t&&a.amount>E)):e.payload>E?[e.resource]:[]}function $l(e,t){return e.kind==="Cargo"?e.payload>E?e.resource:"empty":e.kind==="Capital"?"Capital":t??"kit"}const Hl={...Po,...Co,empty:oi,Capital:oi,kit:"#aab7a9"},Nr=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}],Kl=Nr.map(e=>{const t=new Ht;t.setAttribute("position",new xt(e.positions,3)),t.setIndex(e.indices),t.computeVertexNormals();const a=t.getAttribute("normal").array;return t.dispose(),{...e,normals:a}}),Yl=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`;export{gr as $,Ar as A,Pr as B,Yn as C,Kn as D,za as E,Ir as F,Ul as G,nl as H,pn as I,Br as J,Ue as K,Al as L,Cn as M,Us as N,Pl as O,Vl as P,mr as Q,fr as R,Cl as S,hr as T,Tr as U,Es as V,An as W,Jn as X,yl as Y,hl as Z,er as _,_ as a,ws as a$,ol as a0,Pn as a1,Fr as a2,Lr as a3,ia as a4,kr as a5,ha as a6,pr as a7,cl as a8,En as a9,Rs as aA,Ds as aB,vi as aC,St as aD,La as aE,qr as aF,Oi as aG,Wi as aH,kl as aI,Xt as aJ,wn as aK,ta as aL,sr as aM,_e as aN,jl as aO,Nl as aP,Fl as aQ,Dl as aR,zl as aS,Ll as aT,ql as aU,Ml as aV,$t as aW,cr as aX,Sn as aY,_t as aZ,je as a_,$l as aa,Hl as ab,Rl as ac,bl as ad,wl as ae,xl as af,Ft as ag,_l as ah,Sl as ai,dl as aj,il as ak,sl as al,yn as am,rl as an,Ln as ao,fn as ap,Zr as aq,Mr as ar,oe as as,Sr as at,se as au,ea as av,Ns as aw,Gs as ax,E as ay,Er as az,B as b,wr as b0,Il as b1,vr as b2,Qt as b3,xr as b4,br as b5,Bl as b6,Wl as b7,Nn as b8,ir as b9,vl as ba,Hn as bb,Yr as bc,Xr as bd,tl as be,xn as bf,Yl as bg,Kl as bh,pl as bi,gl as bj,ml as bk,fl as bl,Qr as bm,al as bn,el as bo,ll as bp,ul as bq,Ts as br,he as bs,Gl as bt,bs as bu,Jr as bv,On as bw,Oa as bx,Qn as by,Gn as bz,da as c,Zt as d,Y as e,zs as f,El as g,Ur as h,zr as i,yr as j,Ol as k,kt as l,Xe as m,aa as n,Ss as o,ie as p,Ws as q,Tl as r,qs as s,Gr as t,Z as u,Vs as v,qe as w,Lt as x,ur as y,Pt as z};
