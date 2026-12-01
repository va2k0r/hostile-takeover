import{r as Q,h as it}from"./modelUrl-vknBmY5G.js";import{l as He,al as Gi,am as Ni,k as le,V as D,M as $,G as ce,Q as vt,C as at,i as Kt,F as xt,S as nt,P as ca,A as qt,c as ut,D as Ke,_ as _i,an as Ca,L as ee,x as Ks,ao as Ys,ap as Qs,J as Js,v as Xs,b as ke,W as ji,a2 as $i,a as Zs,s as to,a6 as Hi,ag as eo,aq as Ki,ar as Yi,as as ao,d as Ce,p as io,q as Za,t as ti}from"./three-DZXV7Hlk.js";import{b6 as so,b7 as oo,b8 as Ye,b9 as no,W as ht,ba as Qi,_ as Ft,aI as Pt,bb as Ji,bc as ei,a2 as Xi,bd as Zi,o as ai,be as ro,q as lo,aM as co,bf as uo,X as ts,aS as ho,aN as ii,bg as fo,a1 as Pe,aG as po,bh as Pa,G as Ee,ah as ae,bi as es,bj as si,a3 as mo,ac as go,bk as yo,bl as vo,bm as bo,bn as xo,bo as wo,am as So,E as st,a5 as Mo,bp as oi,aD as Ve,k as Io,V as pe,aE as Ro,m as ko,B as Co,ap as Be,t as Se,x as Po,aq as as,l as Ao,bq as ni,a0 as Fo,aX as To}from"./visualScale-DLmpL8gR.js";import{ad as Jt,a3 as ct,q as zo,z as Lo,v as Do,Z as Aa,T as Qe,E as tt,C as Lt,m as Ut,k as is,ac as ua,ae as ma,S as Oo,V as Eo,K as Vo,U as Fa,af as ss,ag as Bo,J as Wo,o as _,l as K,_ as Et,n as kt,ah as ri,N as gt,ai as li,O as Ta,s as qo,aj as Uo,R as Go,I as zt,i as dt,b as Z,r as No,H as os,P as ns,W as ga,c as We,G as lt,Q as _o,e as jo,ak as $o}from"./rules-DOMk8S_D.js";import{usesSystemFreight as Je,cargoLoad as wt,productionCostsSchema as Ho,equipmentPricesSchema as Ko,physicalFleetScale as Yo,completesOnArrival as Qo,usesFreightLots as rs}from"./productionCosts-DdItrR9x.js";const Vt=48,te=24,Bt=8,ya=Vt*te,ue=256,de=ya*Bt/4,ls=2048,ci=Math.ceil((de+2*ls)/ue),Jo=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ue},i/${ue}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${Vt}.,${te}.)),ivec2(0),ivec2(${Vt-1},${te-1}));
  return (cell.y*${Vt}+cell.x)*${Bt/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${Bt};i++){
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
`,Xo=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${Bt};j++){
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
`,Zo=`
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
}`;class tn{data=new Float32Array(ue*ci*4);next=new Float32Array(this.data.length);scores=new Float32Array(ya*Bt);texture=new He(this.data,ue,ci,Gi,Ni);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new le(1,1)}};a=new D;b=new D;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(t,a,i,s,n,o,r){const c=this.uniforms.uHasLocalCones.value;if(!n)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const l=r?3:Bt;let d=o||this.lastLimit!==l;this.lastLimit=l;for(let w=0;w<i.length;w++){const S=i[w].frame.light.secondary.value;(this.stamps[w]!==S.revision||this.counts[w]!==S.count)&&(d=!0),this.stamps[w]=S.revision,this.counts[w]=S.count}if(!d)return!1;this.count=0,this.next.fill(0,0,ya*Bt),this.scores.fill(0);const u=t.projectionMatrix.elements,h=t.matrixWorldInverse,g=.5*u[5]*a,f=.5*Vt*u[0],y=.5*te*u[5],p=.5*Vt*(1-u[8]),v=.5*te*(1-u[9]);for(let w=0;w<i.length;w++){if(s[w*4+3]<=0)continue;const{frame:S,position:M}=i[w],R=S.light.secondary.value,I=R.sunRadius,C=s[w*4+1];for(let L=0;L<R.count&&this.count<ls;L++){const P=R.bodies[L],F=Math.sqrt(P.range2);this.a.set(P.x+M.x,P.y+M.y,P.z+M.z).applyMatrix4(h);const T=g*P.r/Math.max(t.near,this.a.length()-P.r),z=$.smoothstep(T,r?.65:.33,r?1.6:1.15);if(!z)continue;const O=Math.min(F+C,P.r*F/Math.max(.001,.28*I-P.r)),W=(I+P.r)/F,U=(P.r+W*O)/Math.sqrt(Math.max(.002,1-W*W)),V=1+O/F;this.b.set(M.x+P.x*V,M.y+P.y*V,M.z+P.z*V).applyMatrix4(h);const A=-this.a.z,q=-this.b.z;if(Math.max(A+P.r,q+U)<t.near)continue;const G=this.a.x/Math.max(t.near,A),H=this.a.y/Math.max(t.near,A),ot=this.b.x/Math.max(t.near,q),et=this.b.y/Math.max(t.near,q),J=P.r/Math.max(.001,A-P.r),rt=U/Math.max(.001,q-U),ft=p+G*f,pt=v+H*y,mt=p+ot*f,bt=v+et*y,ne=f*J*(1+Math.abs(G)),oa=y*J*(1+Math.abs(H)),na=f*rt*(1+Math.abs(ot)),ra=y*rt*(1+Math.abs(et)),qa=Math.max(0,Math.floor(Math.min(ft-ne,mt-na)-.15)),Ua=Math.min(Vt-1,Math.floor(Math.max(ft+ne,mt+na)+.15)),Ga=Math.max(0,Math.floor(Math.min(pt-oa,bt-ra)-.15)),Na=Math.min(te-1,Math.floor(Math.max(pt+oa,bt+ra)+.15));if(qa>Ua||Ga>Na)continue;const _a=this.count+1,ge=mt-ft,ye=bt-pt,js=Math.max(.001,ge*ge+ye*ye),ja=Math.max(ne,oa),$s=Math.max(na,ra)-ja,Hs=z*Math.min(64,T);let la=!1;for(let ve=Ga;ve<=Na;ve++)for(let be=qa;be<=Ua;be++){const $a=be+.5-ft,Ha=ve+.5-pt,xe=$.clamp(($a*ge+Ha*ye)/js,0,1),Ka=$a-xe*ge,Ya=Ha-xe*ye,Qa=Ka*Ka+Ya*Ya,Ja=ja+xe*$s+.95;if(Qa>Ja*Ja)continue;const we=Hs/(1+2*xe+Math.max(0,Math.sqrt(Qa)-.7)),re=(ve*Vt+be)*Bt,Xa=re+l-1;if(!this.next[re]){this.scores[re]=we,this.next[re]=_a,la=!0;continue}if(we<=this.scores[Xa])continue;let It=Xa;for(;It>re&&we>this.scores[It-1];)this.scores[It]=this.scores[It-1],this.next[It]=this.next[It-1],It--;this.scores[It]=we,this.next[It]=_a,la=!0}if(!la)continue;const Gt=4*(de+2*this.count++);this.next[Gt]=P.x,this.next[Gt+1]=P.y,this.next[Gt+2]=P.z,this.next[Gt+3]=P.r,this.next[Gt+4]=w,this.next[Gt+5]=z,this.next[Gt+6]=O}}const m=this.count>0;if(this.uniforms.uHasLocalCones.value=m,!m)return c;const b=4*(de+2*this.count);let x=b!==this.used||!c;for(let w=0;!x&&w<b;w++)x=this.next[w]!==this.data[w];return x&&(this.data.set(this.next.subarray(0,b)),this.texture.needsUpdate=!0,this.used=b),x}dispose(){this.texture.dispose()}}const qe=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,cs=`
precision highp sampler3D;
${so}
#ifdef FILTER_ORBITAL_SHADOWS
${Jo}
#endif
${oo}
#ifdef FILTER_ORBITAL_SHADOWS
${Xo}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${ct}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${ct}]; // RGB scattered light and a system-stable density seed
${qe}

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
${Zo}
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
}`;class Xr{group=new ce;dust;material;haze={value:!0};nearPan=new vt;farPan=new vt;orbitalTransmission=new le(1,1);constructor(){const t=Q(619),a=[],i=[],s=[],n=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:t},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:Q(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:Q(3109)}],o=new vt().setFromAxisAngle(new D(0,0,1),.42),r=new D,c=new at;for(const{count:f,isotropic:y,radius:p,depth:v,sample:m}of n)for(let b=0;b<f;b++){const x=m()*Math.PI*2,w=b<y?m()*2-1:(m()+m()+m()-1.5)*.33,S=Math.sqrt(1-w*w);r.set(Math.cos(x)*S,w,Math.sin(x)*S).multiplyScalar(p+m()*v).applyQuaternion(o),a.push(r.x,r.y,r.z);const M=m();c.setHSL(M<.12?.055+M*.35:.55+M*.15,.09+m()*.23,.62+m()*.3),i.push(c.r,c.g,c.b),s.push(1+m()**3*2.4)}const l=new Kt;l.setAttribute("position",new xt(a,3)),l.setAttribute("color",new xt(i,3)),l.setAttribute("aSize",new xt(s,1)),this.material=new nt({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${qe}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const d=new ca(l,this.material);d.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(d);const u=[],h=[];for(let f=0;f<5600;f++){const y=t()*Math.PI*2,p=300+Math.pow(t(),.65)*10800,v=(t()+t()+t()-1.5)*3300;u.push(p*Math.cos(y),v+p*.19*Math.sin(y*2),p*Math.sin(y)),h.push(.45+t()**4*3.8)}const g=new Kt;g.setAttribute("position",new xt(u,3)),g.setAttribute("aSize",new xt(h,1)),this.dust=new ca(g,new nt({transparent:!0,depthWrite:!1,blending:qt,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${qe}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(t,a){const i=t.getWorldDirection(new D).cross(a),s=i.length();if(s<1e-10)return;i.divideScalar(s);const n=new vt;this.nearPan.premultiply(n.setFromAxisAngle(i,s*.06)).normalize(),this.farPan.premultiply(n.setFromAxisAngle(i,s*.022)).normalize()}update(t,a,i,s,n){const o=4800*Math.tanh(Math.log(Math.max(1,a)/500)/4);this.group.position.setFromMatrixColumn(t.matrixWorld,2).multiplyScalar(-o).add(t.position),this.haze.value=n,this.material.uniforms.uDensity.value=.72+Math.min(1,a/2500)*.23,this.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uPixelRatio.value=i,this.dust.material.uniforms.uFocal.value=s*i}dispose(){this.group.traverse(t=>{t instanceof ca&&t.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const en=`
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
}`,us=`
${cs}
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
}`,va=`${us}
void main(){projectBody(position);}`,za=`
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
}`,ds=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,hs=`
#define HEIGHT_PASS
${us}
${za}
${ds}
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
}`,an=`${hs}
void main() { projectBody(reliefVertex(1.)); }`,ui=`${hs}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
}`,fs=`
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
}`,sn=`
${me}
#define RECEIVER_CULLING
${Ye}
${fs}
${za}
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
}`,di=`
precision highp sampler3D;
${me}
#define RECEIVER_CULLING
${Ye}
${fs}
${za}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${no}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${ds}
${en}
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
}`,on=`
#define RECEIVER_CULLING
${Ye}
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
}`,nn=`
${me}
#define RECEIVER_CULLING
${Ye}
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
}`,rn=`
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
}`,ln=`
${qe}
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
}`,cn=`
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
}`;function un(e){const t=Q(e),a=[],i=[],s=[],n=[];for(let r=0;r<15;r++){const c=t()*2*Math.PI,l=t()*2-1,d=Math.sqrt(1-l*l),u=new D(d*Math.cos(c),l,d*Math.sin(c)),h=new D().crossVectors(u,Math.abs(l)>.9?new D(1,0,0):new D(0,1,0)).normalize();h.applyAxisAngle(u,t()*2*Math.PI);const g=new D().crossVectors(u,h),f=.045+.24*t()**2,y=.075+.18*t(),p=t()*6.28;for(let v=0;v<3;v++){const m=a.length/3,b=(v-1)*.012,x=w=>{const S=Math.sin(Math.PI*w);return u.clone().addScaledVector(h,(2*w-1)*y).addScaledVector(g,b+S*(.11*Math.sin(p+3.7*w)+.024*Math.sin(p*2+8*w)+b)).normalize().multiplyScalar(.981+(f+b)*S*(.83+.23*Math.sin(p+3.2*w)))};for(let w=0;w<=18;w++){const S=w/18,M=x(S),R=x(S+.001).sub(x(S-.001)).normalize();for(const I of[-1,1])a.push(M.x,M.y,M.z),i.push(R.x,R.y,R.z),s.push(I,S,p+v*.42,v===1?.029:.013);if(w<18){const I=m+2*w;n.push(I,I+1,I+2,I+2,I+1,I+3)}}}}const o=new Kt;return o.setAttribute("position",new xt(a,3)),o.setAttribute("aTangent",new xt(i,3)),o.setAttribute("aRibbon",new xt(s,4)),o.setIndex(n),o}const dn=`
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
}`,hn=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Zr{group=new ce;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(t,a,i,s,n,o,r={value:0},c={value:0}){this.color=n,this.luminosity=t.radiusSolar**2*(t.temperatureK/5772)**4,this.uniforms={uNoise:{value:s},...o,uColor:{value:this.color},uCool:{value:Qi(t.temperatureK*.7)},uHalo:{value:new at(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new at(16539961).lerp(new at(8433640),ht(5400,9e3,t.temperatureK))},uTime:c,uSeed:{value:it(t.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:r,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const l={uniforms:this.uniforms};this.surface=new ut(a,new nt({...l,vertexShader:va,fragmentShader:rn,transparent:!0})),this.arcs=new ut(un(it(t.id)),new nt({...l,vertexShader:dn,fragmentShader:hn,transparent:!0,side:Ke,depthWrite:!1,blending:qt,forceSinglePass:!0})),this.halo=new ut(i,new nt({...l,vertexShader:ln,fragmentShader:cn,transparent:!0,depthWrite:!1,blending:qt})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(t,a,i,s=+(t.mode==="model"),n=2*t.radius/Math.max(t.pixels,1e-6),o=+(t.mode==="model")){if(this.uniforms.uWeight.value=s,this.group.visible=s>0,!this.group.visible)return;const r=t.naturalPixels??t.pixels,c=o*ht(9,26,r),l=Math.min(t.pixels/2,1.04+.53*this.uniforms.uFlux.value)*n;this.opticalRadius=$.lerp(l,t.radius,c),this.group.scale.setScalar(this.opticalRadius);const d=s*o*ht(10,23,r);this.uniforms.uSurfaceWeight.value=d,this.surface.material.depthWrite=d>.99,this.surface.visible=d>.001,this.surface.rotation.y=a%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=i.plasma&&c>0&&r>25;const u=this.uniforms;u.uPoint.value=1-c,u.uExtent.value=i.bloom?3.2+6.8*(1-c):1.7,u.uPlasma.value=Number(i.plasma),u.uBloom.value=Number(i.bloom),u.uStrength.value=s*o*ht(25,65,r)}photograph(t,a){this.group.scale.setScalar(t),this.opticalRadius=t,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=a}get weight(){return this.uniforms.uWeight.value}transmission(t,a,i){const s=this.uniforms;s.uBlurVariance.value=i*i,s.uExtent.value=Math.max(s.uExtent.value,3*i),s.uFocusWeight.value=a,this.surface.material.depthWrite=s.uSurfaceWeight.value*a>.99,s.uVisible.value=t}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const Wt=2*Math.PI,ba=5.25;function fn(e,t,a){const i=Q(it(`open-cloud:1:${e}`)),s=[...a],n=i()*Wt,o=Math.cos(n),r=Math.sin(n),c=.48+i()*.5;for(;s.length<t;)for(let l=0;;l++){let d,u;if(l<32){const h=i()<.7,g=h?s[Math.floor(i()*s.length)]:[0,0,0],f=i()*Wt,y=h?5.5+7*i():(10+t)*Math.sqrt(i()),p=Math.cos(f)*y,v=Math.sin(f)*y*c;d=g[0]+p*o-v*r,u=g[2]+p*r+v*o}else if(t>12){const h=(l-32)%25;d=11*(h%5-2),u=11*(Math.floor(h/5)-2)}else{const h=n+(l-32)*Wt/t;d=26*Math.cos(h),u=26*Math.sin(h)}if(!(Math.hypot(d,u)>28&&(t<=12||l<32)||s.some(([h,,g])=>Math.hypot(d-h,u-g)<ba))){s.push([d,.14*(d*o+u*r)+(i()-.5)*4,u]);break}}return s}function pn(e,t){if(t>12)return mn(e,t);const a=Q(it(`constellation:1:${e}`)),i=6.5+3*a(),s=Wt*a(),n=(a()<.5?-1:1)*(.19+.12*a()),o=[Wt*a(),Wt*a()],r=.8+2.8*a(),c=[[-i,0,0],[i,0,0]],l=t%2?[0,3*(a()-.5),(a()<.5?-1:1)*(3+9*a())]:void 0,d=l?[...c,l]:[...c];function u(p,v,m){for(let b=0;b<9;b++){const x=m?(b/8-.5)*Math.PI:a()<.65?o[p<0?0:1]+(a()-.5)*r:a()*Wt,w=m?0:v*(a()-.5)*.28,S=Math.sqrt(v*v-w*w),M=p*(i+S*Math.cos(x)),R=S*Math.sin(x);if(!(p*M<ba/2)&&d.every(([I,,C])=>Math.hypot(M-I,R-C)>=ba))return[M,w,R]}}for(;c.length+(l?1:0)<t;)for(let p=0;p<=24;p++){const v=p===24,m=v?18:c.length===2?5.8+a()*3.8:6+a()*(7+t*.48),b=u(-1,m,v),x=u(1,m,v);if(b&&x){c.push(b,x),d.push(b,x);break}if(v)throw new Error("Not enough space for the constellation.")}l&&c.push(l);const h=Math.cos(n),g=Math.sin(n),f=Math.cos(s),y=Math.sin(s);return c.map(([p,v,m])=>{const b=p*h-v*g;return[b*f-m*y,p*g+v*h,b*y+m*f]})}function mn(e,t){const a=Q(it(`duel-outer-reach:${e}`)),i=a()*Wt,s=6.5+3*a(),n=[[s,0,0],[s+6+2*a(),2*a()-1,2*a()-1]],o=[];for(const u of[7,14,21])for(const h of[-18,-9,9,18])o.push([u+a()-.5,6*a()-3,h+a()-.5]);for(;n.length<Math.floor(t/2);)n.push(o.splice(Math.floor(a()*o.length),1)[0]);const r=[],c=Math.cos(i),l=Math.sin(i),d=(u,h,g)=>[u*c-g*l,h,u*l+g*c];for(const[u,h,g]of n)r.push(d(-u,h,g),d(u,h,g));return t%2&&r.push(d(0,4*a()-2,10*a()-5)),r}const gn="1.4.0",yn={systemCount:8,planetsMin:5,planetsMax:8},tl="PERSEUS-01",Nt=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Me=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],hi=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],fi=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],vn={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},bn={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},xn=(e,t)=>t===0?vn[e]:bn[e][t-1],pi=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function el(e,t=yn,a="open",i,s,n){if(!e.trim()||e.length>100)throw new Error("The seed must contain 1 to 100 characters.");const o=zo.parse(t),r=it(`1.0.0:${e}`),c=Q(r),l=[],d=Math.floor(c()*Nt.length),u=c()*Math.PI*2,h=["desert","ocean","gas","ice","volcanic","rocky"],g=Array.from({length:o.systemCount},(y,p)=>{const v=`s-${r.toString(36)}-${p}`,m=Q(it(`${v}:world`)),b=p<Nt.length?Nt[(d+p)%Nt.length]:p<Nt.length+Me.length?Me[(d+p-Nt.length)%Me.length]:hi[(d+p-Nt.length-Me.length)%hi.length],x=5.4+m()*2.2,w=s?.[p]??(o.planetCountMode==="auto"?Lo(m()):o.planetsMin+Math.floor(m()*(o.planetsMax-o.planetsMin+1))),S={...pi[(p+Math.floor(r%3))%pi.length],id:`${v}-star`,name:b},M=Q(it(`${v}:architecture`)),R=Math.floor(M()*3),I=[.24,.63,.37][R]*(1+.57*M()),C=1+Math.floor(M()*(w-1)),L=M();let P=.34+m()*.12;a!=="classic"&&(P=I);const F=Array.from({length:w},(z,O)=>{const W=h[(O+p*2)%h.length],U=Q(it(`${v}:composition:${O}`)),V=U();let A=W;a!=="classic"&&((A==="rocky"||A==="desert")&&V<.42?A="metallic":(A==="ice"||A==="ocean")&&V<.39&&(A="crystalline"));const q=it(`${v}:surface:${O}`),G=Q(q),H=Math.floor(G()*3),[ot,et,J]=xn(A,H);if(O>0){const bt=m(),ne=R===0?1.34+bt*.25:R===1?1.63+bt*.24:O===C?2.35:1.43+bt*.27;P*=a==="classic"?1.85+bt*.25:ne}const rt=A==="gas"?5+m()*4:A==="rocky"?.45+m()*.45:.8+m()*1.2,ft=A==="gas"&&(p%2===0||m()>.3)||A==="ice"&&m()>.8,pt=!ft&&(A==="rocky"&&G()<.31||A==="volcanic"&&G()<.19||A==="desert"&&O>0&&G()<.14),mt=U()*.75+L*.25;return{id:`${v}-p${O}`,name:fi[(p*5+O+r%5)%fi.length],kind:A,...a==="classic"?{}:{moonCount:A==="gas"?Math.min(4,Math.floor(mt*5.2)):mt<.5?0:mt<.81?1:2},radiusEarth:rt,orbit:{radiusAU:P,periodDays:365.25*Math.sqrt(P**3/S.massSolar),phase:(O*2.39996+m()*.6+u)%(Math.PI*2)},rotationHours:120+m()*500,axialTilt:(m()-.5)*1.2,appearance:{seed:q,color:ot,accent:et,atmosphereColor:J,atmosphere:A==="ocean"?.7:A==="gas"?.45:A==="desert"?.22:A==="ice"?.16:0,rings:ft?{innerRadius:1.4,outerRadius:2.3+m()*.5,color:p%2?"#91b5c5":"#d8c5a1",opacity:.7+m()*.2}:pt?{innerRadius:1.34+G()*.32,outerRadius:2.06+G()*.34,color:A==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+G()*.21}:null},resources:{Metals:A==="metallic"?77+Math.round(m()*22):A==="crystalline"?40+Math.round(m()*32):A==="gas"?0:Math.round((A==="ice"||A==="ocean"?18:55)+m()*30),Volatiles:A==="metallic"?0:A==="crystalline"?38+Math.round(m()*37):A==="volcanic"||A==="rocky"?m()>.6?12:0:Math.round((A==="desert"?8:62)+m()*28)}}}),T=(p%2?1:-1)*(1.2+m()*2.5);if(p<2){const z=u+p*Math.PI/2;l.push([Math.cos(z)*x,T,Math.sin(z)*x])}return{id:v,name:b,plane:{tilt:(m()-.5)*.55,node:m()*Math.PI*2},star:S,planets:F}}),f=i??(a==="balanced"?pn(e,o.systemCount):fn(e,o.systemCount,l));return Do({schemaVersion:1,generator:{name:"hostile-universe",version:o.systemCount>12?gn:a==="classic"?"1.2.0":"1.3.0",...n,...o.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:e,name:"Perseus Reach",config:o,systems:g.map((y,p)=>({...y,position:f[p]}))})}const mi={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},gi={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},yi={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},vi={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function wn(e){const t=e.appearance.seed,a=t%7,i=e.kind==="gas"?a===3?yi:a===2?vi:a===4?gi:mi:e.kind==="ice"?a%3===0?mi:gi:e.kind==="rocky"||a%2===0?vi:yi,s=1024,n=new Uint8Array(s*4),o=t%997/997*Math.PI*2,r=Q(t),c=Array.from({length:17},()=>({center:r(),width:.0014+.007*r(),depth:.29+.57*r()})),l=Array.from({length:5},()=>({center:r(),frequency:600+800*r(),strength:.12+.13*r()}));for(let u=0;u<s;u++){const h=(u+.5)/s,g=h+.012*Math.sin(o+h*12)*Math.sin(Math.PI*h);let f=.8+.13*Math.sin(g*97+o+1.5*Math.sin(g*28))+.07*Math.sin(g*411+2.7*Math.sin(g*59+o));for(const{center:w,frequency:S,strength:M}of l){const R=w-g;R>0&&R<.16&&(f+=M*Math.exp(-22*R)*Math.sin(S*R*(1+4*R)))}let y=1;for(const{center:w,width:S,depth:M}of c)y*=1-M*(1-$.smoothstep(Math.abs(g-w),0,S));let p=0,v=0,m=0,b=0;for(const[w,S,M,R]of i.bands){const I=Math.min(.013,(S-w)*.27),C=M*$.smoothstep(g,w,w+I)*(1-$.smoothstep(g,S-I,S));p+=C,v+=C*(R>>16),m+=C*(R>>8&255),b+=C*(R&255)}const x=u*4;if(p>0){const w=.65+.36*f+.08*Math.sin(o+g*39);n[x]=Math.min(255,v/p*w),n[x+1]=Math.min(255,m/p*w),n[x+2]=Math.min(255,b/p*(w+.038*Math.sin(g*49+o))),n[x+3]=Math.round(255*Math.min(1,p*f*y))}}const d=new He(n,s,1);return d.colorSpace=_i,d.generateMipmaps=!0,d.minFilter=Ca,d.magFilter=ee,d.needsUpdate=!0,{texture:d,optics:new le(i.ice,i.dust)}}const Ae=Math.PI*2,ps=new D(0,1,0);function Sn(e,t){const a=e.appearance.seed,i=Ft(e),s=Aa(e,t),n=Q(a),o=[];let r=Math.max(1,e.appearance.rings?.outerRadius??0);for(let c=0;c<s;c++){const l=Ji(a,c),d=1.65+n()*.8,u=.008+.032*n(),h=(r+l+d)/(1-u),g=new vt().setFromEuler(new Ks((n()-.5)*.12,n()*Ae,e.axialTilt,"ZYX")).multiply(new vt().setFromAxisAngle(ps,n()*Ae));o.push({id:e.id+".moon."+(c+1),name:e.name+" "+["I","II","III","IV"][c],radius:i*l,orbit:h,gap:d,inner:o[c-1],plane:g,eccentricity:u,phase:n()*Ae,period:(e.kind==="gas"?.095:.065)*h**1.5}),r=h*(1+u)+l}return o}function ms(e,t){return e.phase+Ae*(t%e.period/e.period)}function gs(e,t,a,i){const s=e.settings,n=s.zoom,o=d=>d.radius*Pt(s.object("Moon",d.id),n),r=a.inner,c=r?gs(e,t,r,i)*(1+r.eccentricity)+o(r):i*Math.max(1,(t.appearance.rings?.outerRadius??0)*s.factor("naturalRings",e.mix,t.id)),l=i*a.gap*s.factor("moonOrbits",n,a.id);return(c+o(a)+l)/(1-a.eccentricity)}function al(e,t,a,i){const s=e.settings,n=Ft(t)*Pt(s.object("Planet",t.id),s.zoom),o=gs(e,t,a,n),r=ms(a,s.days("moonOrbit",i,a.id)),c=a.eccentricity;let l=r;for(let d=0;d<2;d++)l-=(l-c*Math.sin(l)-r)/(1-c*Math.cos(l));return new D(o*(Math.cos(l)-c),0,-o*Math.sqrt(1-c*c)*Math.sin(l)).applyQuaternion(a.plane)}function il(e,t,a){return e.setFromAxisAngle(ps,ms(t,a)+Math.PI).premultiply(t.plane)}function sl(e,t,a,i,s){const n=t.light,o=t.orbitRadius(e.id),r=new ce,c=new ce;r.add(c),a.add(r),c.rotation.z=e.axialTilt;const l=e.appearance.rings,d=l?wn(e):null,u=new le(l?.innerRadius??0,l?.outerRadius??0),h=1+e.appearance.atmosphere*(e.kind==="desert"?.105:.071),g=new ut(s.sphere,new nt({vertexShader:ui,fragmentShader:di,transparent:!0,uniforms:{...s.medium,uBase:{value:new at(e.appearance.color)},uAccent:{value:new at(e.appearance.accent)},...n,uReceiver:{value:i},...ei(),...s.surfaces.uniforms(e.kind,e.appearance.seed),uGrain:{value:s.noise},uFineSurfaceLight:s.fineSurfaceLight,uCloudPhase:s.clouds,uWeatherTime:s.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:s.sphere.parameters.widthSegments},uDetailSwitches:s.detailSwitches,uSettled:{value:0},uRingMap:{value:d?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new D(-Math.sin(e.axialTilt),Math.cos(e.axialTilt),0)},uRingBounds:{value:u},uRingOpacity:{value:l?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:e.appearance.atmosphere},uAtmosphereColor:{value:new at(e.appearance.atmosphereColor)}}}));c.add(g);let f=null;e.kind==="gas"&&(f=new ut(s.sphere,new nt({vertexShader:an,fragmentShader:sn,transparent:!0,depthWrite:!1,uniforms:{...g.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),f.scale.setScalar(1.017),f.visible=!1,c.add(f));let y=null;e.appearance.atmosphere>0&&(y=new ut(s.sphere,new nt({vertexShader:va,fragmentShader:on,transparent:!0,depthWrite:!1,side:Ys,blending:qt,uniforms:{...s.medium,uColor:{value:new at(e.appearance.atmosphereColor)},uShell:{value:h},uCasterMask:g.material.uniforms.uCasterMask,uNearbyCount:g.material.uniforms.uNearbyCount,uNearby:g.material.uniforms.uNearby,...n,uReceiver:{value:i},uOpacity:{value:e.appearance.atmosphere}}})),y.scale.setScalar(h),e.kind==="gas"&&(y.scale.y*=.955),y.renderOrder=1,c.add(y));let p=null;d&&l&&(p=new ut(new Qs(l.innerRadius,l.outerRadius,192),new nt({vertexShader:va,fragmentShader:nn,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Ke,uniforms:{...s.medium,uColor:{value:new at(l.color)},...n,uReceiver:{value:-1},uInner:{value:l.innerRadius},uOuter:{value:l.outerRadius},uRingMap:{value:d.texture},uCasterMask:{value:0},uNearbyCount:g.material.uniforms.uNearbyCount,uNearby:g.material.uniforms.uNearby,uOptics:{value:d.optics},uOpacity:{value:l.opacity}}})),p.rotation.x=Math.PI/2,p.renderOrder=2,c.add(p));const v=Array.from({length:192},(x,w)=>{const S=w/192*Math.PI*2,M=o;return t.orbitalOffset(Math.cos(S)*M,Math.sin(S)*M)}),m=new Js(new Kt().setFromPoints(v),new Xs({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));a.add(m);const b=Sn(e,i).map(x=>{const w=(e.appearance.seed^Math.imul(1+Math.floor(x.phase*937),2654435761))>>>0,S=new nt({vertexShader:ui,fragmentShader:di,transparent:!0,uniforms:{...g.material.uniforms,...s.surfaces.uniforms("rocky",w,!0),uMeshSegments:{value:s.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new at("#778492")},uAccent:{value:new at("#c4c6bd")},...ei(),uRingBounds:{value:new le},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),M=new ut(s.moonSphere,S);return a.add(M),{data:x,mesh:M}});return{data:e,index:i,moons:b,orbitRadius:o,root:r,tilt:c,surface:g,clouds:f,atmosphere:y,rings:p,orbit:m}}function Mn(e,t,a,i){const s=t/Math.max(1,a);e.uReliefScale.value=.78+.1*$.smoothstep(s,.35,1.65),e.uMeshSegments.value=$.clamp(t*.32,12,i)}function ol(e,t,a,i){e.surface.geometry=t,Mn(e.surface.material.uniforms,a,i,t.parameters.widthSegments),e.clouds&&(e.clouds.geometry=t)}function nl(e,t,a,i,s,n){e.root.position.copy(a),e.root.scale.setScalar(i),e.surface.rotation.y=Xi(e.data,t.spinDays(e.data,s)),e.surface.material.uniforms.uSurfaceDetail.value=1,e.surface.material.uniforms.uOpacity.value=1,e.surface.material.uniforms.uAtmosphere.value=n.atmosphere?e.data.appearance.atmosphere:0,e.atmosphere&&(e.atmosphere.visible=n.atmosphere,e.atmosphere.material.uniforms.uOpacity.value=e.data.appearance.atmosphere),e.clouds&&(e.clouds.visible=n.weather,e.clouds.rotation.y=e.surface.rotation.y,e.clouds.material.uniforms.uOpacity.value=1);const o=e.data.appearance.rings;if(e.rings&&o){const r=t.settings.factor("naturalRings",t.mix,e.data.id);e.rings.visible=n.rings,e.rings.scale.setScalar(r),e.surface.material.uniforms.uRingBounds.value.set(o.innerRadius*r,o.outerRadius*r),e.surface.material.uniforms.uRingOpacity.value=n.rings?o.opacity:0}}function rl(e){e.surface.material.dispose(),e.clouds?.material.dispose();for(const t of e.moons)t.mesh.material.dispose();e.atmosphere?.material.dispose(),e.orbit.geometry.dispose(),e.orbit.material.dispose(),e.rings?.geometry.dispose(),e.rings?.material.uniforms.uRingMap.value.dispose(),e.rings?.material.dispose()}const In=60;function Rn(e,t,a){const i=(e.freightDuty??={})[t]??=[],s=i.at(-1);if(s&&s.lane?.from===a?.from&&s.lane?.to===a?.to)return;s?.since===e.time&&i.pop(),i.push({since:e.time,...a&&{lane:a}});const n=e.time-2*In;for(;i.length>1&&i[1].since<=n;)i.shift()}const bi={Armory:["WeaponsSystems"],Foundry:["Deflectors"],Assembler:["PlasmaModules","EnergyFieldModules","GateScramblers"]},ys=["EnergyShields","PlasmaModules"],vs=[...ys,"EnergyFieldModules"],kn=[...vs,"GateScramblers"],bs=["PlasmaModules"],Cn=[...bs,"EnergyFieldModules"];function oe(e,t){return e!=="Assembler"?bi[e]:t?.foundryKineticShields?t.gateScramblers?bi.Assembler:t.energyBeamAbsorption?Cn:bs:t?.gateScramblers?kn:t?.energyBeamAbsorption?vs:ys}const La={GateScramblers:["Deflectors","WeaponsSystems","Fissiles"],WeaponsSystems:["Fissiles","Volatiles"],Deflectors:["Metals","Crystals"],EnergyShields:["Deflectors","Fissiles"],EnergyFieldModules:["Deflectors","Crystals"],PlasmaModules:["WeaponsSystems","Crystals"]};function Da(e,t,a){return e?.equipment?.[t]?.[a]??1}const Pn=e=>e==="energy"?"EnergyFieldModules":"EnergyShields";function xs(e,t){if(t.foundryKineticShields&&e!=="energy")return[["Deflectors",1]];const a=Pn(e);return La[a].map(i=>[i,Da(t,a,i)])}const Yt=e=>Math.min(1,Math.max(0,e)),St=e=>{const t=Yt(e);return t*t*(3-2*t)},An=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],da=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function xa(e,t,a,i,s){const n=Math.min(1.5,i*.15);if(!t||a<=0||a>=n)return;const o=s*a*(1-a/n)**3;for(let r=0;r<3;r++)e[r]+=t[r]*o}function xi(e,t,a){if(Array.isArray(t))return{center:t,radius:0,angle:0};const i=e.center(t.planetId,a),s=e.scaleAt(t.planetId);return{center:[i[0],t.height*s,i[2]],radius:t.radius*s,angle:t.angle,id:t.planetId}}function Oa(e,t,a,i,s){const n=xi(e,t,i),o=xi(e,a,s),r=o.center[0]-n.center[0],c=o.center[2]-n.center[2],l=Math.hypot(r,c),d=Math.atan2(c,r),u=Math.cos(d),h=Math.sin(d),g=da(n.angle,d),f=da(o.angle,d+Math.PI),p=(Math.sign(-h*n.center[0]+u*n.center[2])||1)*(.15+.055*Math.sin(n.angle+.7*o.angle)),v=l-n.radius-o.radius,m=F=>Math.min(.46,Math.max(.055,2.5*F/Math.max(1,l))),b=m(n.radius),x=m(o.radius),w=n.id===o.id,S=F=>[F.center[0]+F.radius*Math.cos(F.angle),F.center[1],F.center[2]+F.radius*Math.sin(F.angle)],M=S(n),R=S(o),I=[0,0,0],C=e.bodies.map(({id:F,radius:T})=>{const z=T*e.scaleAt(F),O=F?e.center(F,i):I,W=F?e.center(F,s):I,U=(et,J)=>Math.hypot(et[0]-J[0],et[2]-J[2])-z,V=Math.max(.02,Math.min(z,.9*U(M,O),.9*U(R,W))),A=z+V,q=(Math.sqrt(A*A+8*z*z)-A)/2,G=Math.sqrt(Math.max(0,z*z-q*q)),H=l?Yt(((O[0]+W[0])*.5-n.center[0])*u/l+((O[2]+W[2])*.5-n.center[2])*h/l):.5,ot=Math.sign(F===n.id?M[1]:F===o.id?R[1]:M[1]+(R[1]-M[1])*H)||1;return{id:F,r:z,edge:A,margin:V,tangent:q,height:G,sign:ot}});function L(F,T){for(const{id:z,r:O,edge:W,margin:U,tangent:V,height:A,sign:q}of C){const G=z?e.center(z,T):I,H=F[0]-G[0],ot=F[2]-G[2],et=H*H+ot*ot;if(et>=W*W)continue;const J=Math.sqrt(et),rt=J<=V?Math.sqrt(O*O-J*J):A*((W-J)/(W-V))**2,ft=q*F[1],pt=Math.min(.18,rt*.25);if(ft>=rt+pt)continue;const mt=Math.max(0,ft),bt=mt<=rt-pt?rt-mt:(rt+pt-mt)**2/(4*pt);F[1]+=q*(bt-Math.min(0,ft)*St((W-J)/U))}return F}function P(F,T){const z=Yt(T);if(w){const A=e.center(n.id,F),q=n.angle+da(o.angle,n.angle)*z,G=n.radius+(o.radius-n.radius)*z;return[A[0]+G*Math.cos(q),n.center[1]+(o.center[1]-n.center[1])*z,A[2]+G*Math.sin(q)]}const O=n.radius+v*z,W=4*p*v*z*(1-z),U=[n.center[0]+u*O-h*W,n.center[1]+(o.center[1]-n.center[1])*z,n.center[2]+h*O+u*W],V=z<b?n:z>1-x?o:void 0;if(V?.id){const A=1-St(V===n?z/b:(1-z)/x),q=(V===n?g:f)*A,G=U[0]-V.center[0],H=U[2]-V.center[2],ot=e.center(V.id,F);U[0]=V.center[0]+G*Math.cos(q)-H*Math.sin(q)+(ot[0]-V.center[0])*A,U[2]=V.center[2]+G*Math.sin(q)+H*Math.cos(q)+(ot[2]-V.center[2])*A}return U}return{sample:P,clear:L,span:Math.hypot(r,o.center[1]-n.center[1],c)}}const Fn=3;function wi(e,t,a,i){let s=t[1];for(const{planetId:n,mount:o,radius:r}of i){const c=e.center(n,a),l=e.scaleAt(n),d=(o?.radius??0)*l,u=o?.angle??0,h=c[0]+d*Math.cos(u),g=c[2]+d*Math.sin(u),f=Math.hypot(t[0]-h,t[2]-g),y=(r+Fn)*l;if(f>=2*y)continue;const p=c[1]+(o?.height??0)*l,v=y*(1-(f/(2*y))**2)**2,m=Math.min(0,s-p)*St(f/y-1);s=Math.max(s,p+v+m)}return s}function Xe(e,t,a,i,s){if(!i?.length)return t;const n=wi(e,t,a,i);if(s&&a<s.start+3&&n>t[1]){const{from:o,start:r}=s,c=e.center(o.planetId,r),l=e.scaleAt(o.planetId),d=[c[0]+o.radius*l*Math.cos(o.angle),o.height*l,c[2]+o.radius*l*Math.sin(o.angle)];if(wi(e,d,r,i)>d[1]+1e-6)return t[1]+=(n-t[1])*St((a-r)/3),t}return t[1]=n,t}const Y=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],j=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],B=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ct=e=>Math.hypot(...e),X=e=>B(e,1/(Ct(e)||1)),Xt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Fe=(e,t)=>Ct(e)>t?B(X(e),t):e,ha=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Ie(e,t,a){const i=e.scaleAt(t.planetId);return Y(e.center(t.planetId,a),[i*t.radius*Math.cos(t.angle),i*t.height,i*t.radius*Math.sin(t.angle)])}function Si(e,t,a,i){const n=B(j(e.center(t.planetId,a+.02),e.center(t.planetId,a-.02)),25);return Y(n,B(i,e.scaleAt(t.planetId)))}function ws(e,t,a,i,s,n,o){const r=Array.isArray(t),c=r?t:Ie(e,t,i),l=Ie(e,a,s),d=r?n:Si(e,t,i,n),u=Si(e,a,s,o),h=s-i,g=Oa(e,a,t,s,i);return f=>{if(f>s)return Ie(e,a,f);if(f<i&&!r)return Ie(e,t,f);const y=Yt((f-i)/h),p=St(y),v=h*y*(1-y)**2,m=-h*y*y*(1-y),b=[0,0,0];for(let x=0;x<3;x++)b[x]=c[x]+(l[x]-c[x])*p+d[x]*v+u[x]*m;return g.clear(b,f)}}const wa=(e,t,a)=>e+(t-e)*a,Ss=(e,t)=>{if(e.kind==="orbit")return{...e.berth,angle:e.berth.angle+(t-e.since)*e.rate};if(e.kind==="transfer")return e.to;const a=St((t-e.start)/(e.end-e.start)),i=Math.atan2(Math.sin(e.to.angle-e.from.angle),Math.cos(e.to.angle-e.from.angle));return{planetId:e.to.planetId,angle:e.from.angle+i*a,radius:wa(e.from.radius,e.to.radius,a),height:wa(e.from.height,e.to.height,a)}};function Ms(e,t,a=Qe.idleRate){return{kind:"orbit",berth:{...e},since:t,rate:a}}function ll(e,t,a,i=Qe){const s=Math.abs(Math.atan2(Math.sin(t.angle-e.angle),Math.cos(t.angle-e.angle)));return{kind:"local",from:e,to:t,start:a,end:a+i.dockingSeconds+s*e.radius/(i.cruiseSpeed/2)}}function Tn(e,t){return{cruiseSpeed:e.cruiseSpeed*(t?.72:1),dockingSeconds:e.dockingSeconds*(t?.55:1)}}function Ue(e,t,a,i,s=Tn(e.rulebook.traffic,e.rulebook.economy.parallelFreight).cruiseSpeed,n){let o=2*e.rulebook.traffic.liftSeconds;const r=e.point(t,i);for(let c=0;c<5;c++){const l=e.point(a,i+o);o=2*e.rulebook.traffic.liftSeconds+Math.hypot(r[0]-l[0],r[1]-l[1],r[2]-l[2])/s}return{kind:"transfer",from:t,to:a,start:i,end:i+o,...n}}function Is(e,t){const a=(n,o)=>{if(!t.avoidLasers?.length)return n;const r=n[1];if(Xe(e,n,o,t.avoidLasers,t.gateAperture==="from"||t.gateAperture==="both"?void 0:t),t.gateAperture){const c=Math.min(3,(t.end-t.start)/3),l=t.gateAperture==="to"?1:St((o-t.start)/c),d=t.gateAperture==="from"?1:St((t.end-o)/c);n[1]=wa(r,n[1],l*d)}return n};if(t.attackVelocity){const n=ws(e,t.from,t.to,t.start,t.end,t.departureVelocity??[0,0,0],t.attackVelocity);return o=>a(n(o),o)}const i=Oa(e,t.from,t.to,t.start,t.end),s=t.end-t.start;return n=>{const o=i.sample(n,St((n-t.start)/s));return xa(o,t.departureVelocity,n-t.start,s,e.scaleAt(t.from.planetId)),xa(o,t.arrivalVelocity,t.end-n,s,-e.scaleAt(t.to.planetId)),a(i.clear(o,n),n)}}const Mi=new WeakMap;function ie(e,t,a){if(t.kind!=="transfer")return Xe(e,e.point(Ss(t,a),a),a,t.avoidLasers);let i=Mi.get(e);i||Mi.set(e,i=new WeakMap);let s=i.get(t);return s||i.set(t,s=Is(e,t)),s(a)}const Rs=(e,t,a=0,i=!1)=>({...e.berth(t,a),radius:e.ringRadius(t)*(i?Zi:1),height:.65});function zn(e,t,a){e.installations.push(t);const i=t.kind==="Shipyard"?a.rulebook.combat.shipyard:a.rulebook.combat.producer;i&&(e.combat.emplacements[t.id]={integrity:i.integrity,nextShot:e.time})}function cl(e,t,a,i,s,n="player",o=a,r){const c={id:ai(e,"base"),systemId:s.system.id,planetId:t,kind:a,owner:n,typeId:o,...r?.outerOrbit&&{outerOrbit:!0}};zn(e,c,s),r&&(e.independentProducerId=c.id),tt(a)&&(c.factory={readyAt:e.time},e.yardBatches[c.id]=[]),a==="Shipyard"||a==="ShieldGenerator"?(a==="ShieldGenerator"&&(c.shield={powered:!1}),e.yardBatches[c.id]=[]):a==="Artillery"?c.battery={chargeSeconds:0,utilization:0}:a==="Gate"&&ro(e,c,s);const l=!r&&Je(i)&&e.industrialFactions.includes(n);if(l||Lt(a)||tt(a)){const d=tt(a)?oe(a,i.industry)[0]:Lt(a)?Ut(a):"Metals";if(i.flow&&(c.ftlCargoIds=[]),e.returned[c.id]=0,l){const h=e.ships.find(g=>g.kind==="Cargo"&&g.owner===n&&g.systemFreight?.systemId===s.system.id);if(h)return c.ftlCargoId=h.id,c.ftlCargoIds=[h.id],c}const u=l||r?1:i.flow?.freightersPerProducer??1;for(let h=0;h<u;h++){const g=ai(e,"freighter"),f=Rs(s,t,2+h,c.outerOrbit);l&&Rn(e,g),c.ftlCargoId??=g,c.ftlCargoIds?.push(g);const y=l?e.installations.filter(p=>p.owner===n&&p.systemId===s.system.id&&p.id!==e.independentProducerId):[];for(const p of y)p.ftlCargoId=g,p.ftlCargoIds=[g];lo(e,{id:g,systemId:s.system.id,kind:"Cargo",owner:c.owner,integrity:s.rulebook.civilianIntegrity.Cargo,mode:"ftl",...l&&{systemFreight:{systemId:s.system.id,portId:y[0].id}},originId:c.id,home:{systemId:s.system.id,berth:f},resource:d,capacity:l?i.ftlCargoCapacity:wt(i,d,"ftl"),payload:0,stage:"docked",motion:Ms(f,e.time,0)})}}return c}function Te(e,t,a,i,s=!1,n=-1/0){const o=t/(2*i),r=a/(2*i);let c=1/0,l=-1/0,d=1/0,u=-1/0,h=-1/0,g=1/0;for(const[x,w,S]of e)c=Math.min(c,x-o*w),l=Math.max(l,x+o*w),d=Math.min(d,S-r*w),u=Math.max(u,S+r*w),h=Math.max(h,w),g=Math.min(g,w);const f=(c+l)/2,y=(d+u)/2,p=(h+g)/2,v=Math.max(n,(l-c)/(2*o),(u-d)/(2*r),h+(h-g)*.08+1e-5),m=(x,w)=>{const S=e.map(([R,I,C])=>[(R-x)*i/(v-I),(C-w)*i/(v-I)]);let M=1/0;for(let R=1;R<S.length;R++)for(let I=0;I<R;I++){const C=S[R][0]-S[I][0],L=S[R][1]-S[I][1];M=Math.min(M,C*C+L*L)}return Math.sqrt(M)},b={center:[f,p,y],distance:v-p,gap:m(f,y)};if(s){const x=Math.max(0,o*v-(l-c)/2),w=Math.max(0,r*v-(u-d)/2);for(const S of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const M=f+S*x,R=y+S*w,I=m(M,R);I>b.gap+1&&(b.center=[M,p,R],b.gap=I)}}return b}const Ii=2*Math.PI,Ln=3,Dn=2;function On(e){const t=Ii*e(),a=Ii*e(),i=2*e()-1,s=Math.sqrt(1-i*i),n=Math.sin(t),o=Math.cos(t),r=Math.sin(a),c=Math.cos(a);return[[o*c-i*n*r,s*r,-n*c-i*o*r],[s*n,i,s*o],[o*r+i*n*c,-s*c,-n*r+i*o*c]]}function yt(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}const Sa=[[1,0,0],[0,1,0],[0,0,1]];function En(e){return Math.min(Te(e,760,570,1e3).gap,Te(e,750,505,1120).gap,Te(e,670,560,840).gap)}function Ma(e,t,a=!0){const i=Q(it("chart-planes/"+t)),s=[];for(let l=1;l<e.length;l++){const d=e[l];for(let u=0;u<l;u++){const h=e[u];s.push([d[0]-h[0],d[1]-h[1],d[2]-h[2]])}}s.sort((l,d)=>yt(l,l)-yt(d,d));let n=-1,o;const r=l=>{if(a&&!s.every(h=>{const g=yt(h,l[0]),f=yt(h,l[1]),y=yt(h,l[2]);return g*g+y*y>=Ln**2&&f*f+Math.min(g*g,y*y)>=Dn**2}))return;const d=e.map(h=>[yt(h,l[0]),yt(h,l[1]),yt(h,l[2])]),u=En(d);u>n&&(n=u,o=l)};r(Sa);const c=e.length<=12?512:4096;for(let l=0;l<8192&&(l<c||!o);l++)r(On(i));for(const l of[.16,.08,.04,.02,.01])for(let d=0;o&&d<8;d++){const u=n;for(let h=0;h<3;h++)for(const g of[-1,1]){const f=(h+1)%3,y=(h+2)%3,p=o[f],v=o[y],m=Math.cos(l),b=g*Math.sin(l),x=[...o];x[f]=p.map((w,S)=>w*m+v[S]*b),x[y]=v.map((w,S)=>w*m-p[S]*b),r(x)}if(n===u)break}return o}function ul(e,t){const a=Ma(e,t);return a&&e.map(i=>[yt(i,a[0]),yt(i,a[1]),yt(i,a[2])])}function dl(e){return ht(22,110,e)}function hl(e){return 30*(e/.1)**.75}const fl=e=>1-.64*e;function Vn(e,t){return{visibility:ht(Math.max(30,.045*t),Math.max(90,.12*t),e),detail:ht(.5,1.1,e/t)}}const Bn=new D(0,1,0);class Ea{profile=co();time=new uo;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(t){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const a=(i,s,n)=>{this.smallestRadius[i]=Math.min(this.smallestRadius[i],n),this.bodyReferences.set(this.subject(i,s),{family:i,radius:n})};for(const i of t)i.planets.forEach((s,n)=>{const o=Ft(s);a("Planet",s.id,o);for(let r=0;r<Aa(s,n);r++)a("Moon",s.id+".moon."+(r+1),o*Ji(s.appearance.seed,r))});this.updateShipScale()}updateShipScale(){const{Moon:t,Planet:a}=this.profile.objects;let i=Math.min(this.smallestRadius.Moon*Math.min(t.near,t.far),this.smallestRadius.Planet*Math.min(a.near,a.far));for(const s in this.profile.overrides){const n=this.bodyReferences.get(s),o=this.profile.overrides[s].object;if(!n||!o)continue;const r=this.profile.objects[n.family];i=Math.min(i,n.radius*Math.min(o.near??r.near,o.far??r.far))}this.bodyLimit=i,this.shipScale=Math.min(1,1.9*i/ts.Capital)}subject(t,a){return"view/"+this.namespace+"/"+t+"/"+a}object(t,a){const i=this.profile.objects[t],s=a&&this.profile.overrides[this.subject(t,a)]?.object,n=s?{...i,...s}:i,o=ho(t,n.fallback);return o===n.fallback?n:{...n,fallback:o}}days(t,a,i){const s=this.time.hasIndividualClocks?this.subject(ii[t],i):void 0;return this.time.sample(t,a,s)/fo[t]}prepare(t,a,i){this.zoom=Pe(a),this.updateShipScale(),this.orbitalSpread=1-ht(Math.log(26),Math.log(320),Math.log(Math.max(1,a))),this.time.update(t,this.zoom,this.profile.curves,this.profile.overrides,i)}factor(t,a=this.zoom,i){const s=this.profile.curves[t],n=ii[t],o=n&&i&&this.profile.overrides[this.subject(n,i)]?.curves?.[t];return Pt(o?{...s,...o}:s,a)}}class pl extends Ea{constructor(t){super(),this.main=t,this.profile=t.profile,this.namespace=t.namespace}main;object(t,a){const i=super.object(t,a);return{...i,far:i.near,minimum:0,threshold:0,fallback:"model"}}days(t,a,i){return this.main.days(t,a,i)}}function fa(e,t,a){const i=t.matrixWorldInverse.elements,s=-(i[2]*e.x+i[6]*e.y+i[10]*e.z+i[14]);return 2*Math.max(t.near,s)/(Math.max(1,a)*t.projectionMatrix.elements[5])}class Wn{constructor(t,a=new Ea){this.space=t,this.settings=a,this.orbitalRotation=new vt().setFromAxisAngle(Bn,t.system.plane.node);const i=Math.cos(t.system.plane.node),s=Math.sin(t.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(i,s),v:this.orbitalOffset(-s,i)},this.light=po(this.origin,Qi(t.system.star.temperatureK)),this.baseOrbits=Pa(t.system);for(const n of t.system.planets)this.orbitSamples.set(n.id,{planet:n,day:NaN,x:0,z:0});t.system.planets.forEach((n,o)=>this.moons.set(n.id,Array.from({length:Aa(n,o)},(r,c)=>n.id+".moon."+(c+1)))),this.flightFrame={bodies:t.bodies,center:(n,o)=>{const r=this.orbitBearing(n,o*t.daysPerSecond),c=this.orbitRadius(n);return[r.x*c,0,r.z*c]},scaleAt:n=>n?this.attachmentScale(n):Pt(this.settings.object("Star",t.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new D;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Ee*this.settings.interstellarScale)}surveyCenter(){return new D(...this.space.system.position).multiplyScalar(Ee*this.settings.factor("systems",1))}updateCamera(t,a){this.camera=t,this.height=a,this.updateOrigin(),this.mix=Pe(t.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const t=16,a=this.surveyRadius/Math.cos(Math.PI/t),i=Math.max(ae(this.space.system),...this.space.system.planets.map(s=>{const n=this.settings.object("Planet",s.id),o=Math.max(this.settings.factor("naturalRings",0,s.id),this.settings.factor("naturalRings",1,s.id));return Ft(s)*Math.max(n.near,n.far)*Math.max(1,(s.appearance.rings?.outerRadius??0)*o)}));this.surveyBounds.length=0;for(let s=0;s<t;s++){const n=2*Math.PI*s/t;this.surveyBounds.push({offset:this.orbitalOffset(a*Math.cos(n),a*Math.sin(n)).toArray(),radius:i})}}placeOrbits(t,a){const i=(l,d)=>a===void 0?Math.max(this.settings.factor(l,0,d),this.settings.factor(l,1,d)):this.settings.factor(l,a,d),s=(l,d)=>{const u=this.settings.object(l,d);return a===void 0?Math.max(u.near,u.far):Pt(u,a)};let o=ae(this.space.system)*s("Star",this.space.system.star.id),r=0,c=0;for(const l of this.space.system.planets){const d=i("orbits",l.id),u=i("naturalRings",l.id);r===0&&(o+=8*d);const h=s("Planet",l.id),g=Ft(l)*h*Math.max(1,(l.appearance.rings?.outerRadius??0)*u),f=l.orbit.radiusAU,y=48*Math.log2(1+1.8*f)+210*f*t,p=Math.max(c+(y-r)*d,o+g+5*d);c=p,r=y,a!==void 0&&(this.orbits.set(l.id,p),this.planetScales.set(l.id,h),this.attachments.set(l.id,h),this.boundaryScale=p/this.baseOrbits.get(l.id)),o=p+g}return o}orbitRadius(t){return this.orbits.get(t)}get outerOrbitRadius(){const t=this.space.system.planets;return this.orbitRadius(t[t.length-1].id)}get outerOrbitPixels(){const t=this.camera?fa(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/t}get localTraffic(){const t=this.height*Math.min(1,this.camera?.aspect??1);return Vn(this.outerOrbitPixels,t)}flightDetailAt(t){const{detail:a,visibility:i}=this.localTraffic,s=t.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-a)*i*(1-ht(1,2,s))}orbitBearing(t,a){const i=this.orbitSamples.get(t),s=this.settings.days("planetOrbit",a,t);if(s!==i.day){const n=i.planet,o=es(n,s*Math.min(1,n.orbit.periodDays/40));i.day=s,i.x=Math.cos(o),i.z=Math.sin(o)}return i}centerDays(t,a){const i=this.orbitBearing(t,a),s=this.orbitRadius(t);return new D(i.x*s,0,i.z*s)}center(t,a){return this.centerDays(t,a*this.space.daysPerSecond)}spinDays(t,a){return this.settings.days("planetSpin",a,t.id)*Math.min(1,t.rotationHours/96)}orbitalOffset(t,a){return new D(t,0,a).applyQuaternion(this.orbitalRotation)}global(t){return t.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(t){return t.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(t,a,i,s,n){const o=this.camera?fa(i,this.camera,this.height):.01,r=this.camera?Pe(this.camera.position.distanceTo(i)):this.mix,c=Object.hasOwn(ts,t),l=c?a*this.settings.shipScale:a,d=this.settings.object(t,s);return n&&(t==="Fighter"||t==="Capital")&&(d.fallback==="light"||d.fallback==="icon")&&(n={detail:n.detail,visibility:1,resolveHull:!0}),si(d,l,r,o,n,c)}sizePlanet(t,a){const i=this.look("Planet",Ft(t),a,t.id),s=i.radius/Ft(t);return this.planetScales.set(t.id,s),this.attachments.set(t.id,s),i}planetScale(t){return this.planetScales.get(t)}ringMetrics(t,a,i,s=!1,n=0,o=is(a,s),r=!1,c){const l=this.space.planet(t),d=this.planetScale(t),u=this.space.ringRadius(t),h=Math.max(1.15,(l.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,t)),g=(Ft(l)*h+.15)*d,f=Math.max(g,u*d),y=f*(r?Zi:1);this.attachments.set(t,f/u);const p=Xi(l,this.spinDays(l,n*this.space.daysPerSecond))+mo(l,a),v=Math.cos(l.axialTilt),m=Math.sin(l.axialTilt),b=new D,x=new D,w=new D;let S=0,M=1/0;for(let V=0;V<o;V++){const A=p-vo(V),q=y*Math.cos(A);if(a==="Gate"?x.copy(go(u,c)).multiplyScalar(f/u).applyQuaternion(this.orbitalRotation).add(i):x.set(q*v,q*m,-y*Math.sin(A)).add(i),!this.camera){b.copy(x);break}w.copy(x).project(this.camera);const G=Math.abs(w.z)>1?1/0:Math.max(Math.abs(w.x),Math.abs(w.y));if((V===0||G<M)&&(M=G,S=V,b.copy(x)),G<=1)break}const R=this.camera?Pe(this.camera.position.distanceTo(b)):this.mix,I=this.settings.object(a,t);let C=Math.min(1,Pt(I,R),Pt(this.settings.object("Planet",t),R),Pt(this.settings.object("Moon"),R));for(const V of this.moons.get(t)??[])C=Math.min(C,Pt(this.settings.object("Moon",V),R));const P=Math.min(yo(l)*C,this.settings.smallestDisplayedBodyRadius)*bo(a,s),F=this.camera?fa(b,this.camera,this.height):.01,T=Math.max(28,2*I.minimum),z=ht(T,T*2,y/F),O=Math.min(I.threshold,Math.max(3,I.threshold*.25)),W=I.fallback==="icon"||I.fallback==="light"?I.threshold+(O-I.threshold)*z:I.threshold;return{look:si({...I,near:1,far:1,threshold:W},P,R,F,void 0,!0),world:b,sector:S,scale:y/u,moduleScale:P/y,physicalRadius:P}}attachmentScale(t){return this.attachments.get(t)??1}capitalPoint(t,a,i){const s=this.space.center(a,i),n=this.space.ringRadius(a),o=this.space.rulebook.combat.capital.range,r=Math.hypot(t[0]-s[0],t[1]-s[1],t[2]-s[2]),c=ht(n+o,n+3*o,r);if(c>=1)return this.combatPoint(t,i);const l=this.near(t,a,i);return c>0?l.lerp(this.combatPoint(t,i),c):l}combatPoint(t,a){const i=this.space.system.planets;if(!i.length)return new D(...t);const s=i.map(c=>{const l=this.space.center(c.id,a);return Math.hypot(t[0]-l[0],t[1]-l[1],t[2]-l[2])}),n=Math.max(1e-6,Math.min(...s)),o=new D;let r=0;for(let c=0;c<i.length;c++){const l=1-ht(1,1.8,s[c]/n);l&&(o.addScaledVector(this.near(t,i[c].id,a),l),r+=l)}return o.multiplyScalar(1/r)}near(t,a,i){const s=this.space.center(a,i);return new D(t[0]-s[0],t[1]-s[1],t[2]-s[2]).multiplyScalar(this.attachmentScale(a)).add(this.center(a,i))}eventPoint(t,a){let i=this.eventPoints.get(t);if(!i||i.time!==a){const s=this.closestPlanet(t,a);i={time:a,planet:s,bearing:this.center(s,a).normalize(),offset:new D(...t).sub(new D(...this.space.center(s,a)))},this.eventPoints.set(t,i)}return i.bearing.clone().multiplyScalar(this.orbitRadius(i.planet)).addScaledVector(i.offset,this.attachmentScale(i.planet))}motionSampler(t){if(t.kind!=="transfer")return i=>this.near(ie(this.space,t,i),t.kind==="orbit"?t.berth.planetId:t.to.planetId,i);const a=Is(this.flightFrame,t);return i=>new D(...a(i))}motion(t,a){return this.motionSampler(t)(a)}closestPlanet(t,a){let i=this.space.system.planets[0],s=1/0;for(const n of this.space.system.planets){const o=this.space.center(n.id,a),r=Math.hypot(t[0]-o[0],t[2]-o[2]);r<s&&(i=n,s=r)}return i.id}}class ml{constructor(t,a=new Ea){this.galaxy=t,this.settings=a;const i=/^1\.[0-6]\.\d+-strategic\d+$/.test(t.world.generator.version),s=t.world.systems.map(o=>o.position),n=i?Ma(s,t.world.seed)??Ma(s,t.world.seed,!1)??Sa:Sa;this.chartRight=new D(...n[0]),this.chartUp=new D(...n[1]),this.chartDown=new D(...n[2]),this.chartRotation=new vt().setFromRotationMatrix(new ke().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),a.namespace=JSON.stringify([t.world.systems[0].id,t.world.seed]),a.setShipReferences(t.world.systems),this.systems=new Map([...t.systems].map(([o,r])=>[o,new Wn(r,a)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new D;galaxyBounds=[];fitChart=(t,a,i)=>{if(this.framed?.width===t&&this.framed.height===a&&this.framed.focal===i)return this.framed.view;let s=-1/0;const n=[...this.systems.values()].map(p=>{const v=p.surveyCenter(),m=v.dot(this.chartUp);return s=Math.max(s,m+p.surveyRadius*i/50),[v.dot(this.chartRight),m,v.dot(this.chartDown)]}),o=Math.min(50,Math.min(t,a)*.13),r=n.length>6,c=Te(n,Math.max(1,t-2*o),Math.max(1,a-2*o),i,r,r?s:-1/0),[l,d,u]=c.center,h=this.chartRight.clone().multiplyScalar(l).addScaledVector(this.chartUp,d).addScaledVector(this.chartDown,u),g=Math.min(16,Math.max(10,c.gap-42)),f=r&&c.gap>=12?Math.max(5,(c.gap-g)/2):1/0,y={center:h.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:f};return this.framed={width:t,height:a,focal:i,view:y},y};measureFraming(){this.framed=void 0;const t=new D(1/0,1/0,1/0),a=new D(-1/0,-1/0,-1/0),i=[...this.systems.values()].map(s=>{s.measureSurvey();const n=s.surveyCenter();return t.min(n.clone().addScalar(-s.surveyRadius)),a.max(n.clone().addScalar(s.surveyRadius)),{center:n,radius:s.surveyRadius}});this.galaxyCenter.addVectors(t,a).multiplyScalar(.5),this.galaxyBounds.length=0;for(const s of i)this.galaxyBounds.push({offset:s.center.sub(this.galaxyCenter).toArray(),radius:s.radius})}system(t){return this.systems.get(t)}captureMapPoint(t,a){return this.mapPointAnchor(t,a).project}systemAtMapPoint(t,a){return this.mapPointAnchor(t,a).systemId}mapPointAnchor(t,a){const i=t.clone().divideScalar(this.settings.interstellarScale);let s,n=r=>r.copy(i).multiplyScalar(this.settings.interstellarScale),o=1/0;for(const r of this.systems.values()){const c=t.clone().sub(r.origin),l=c.lengthSq(),d=r.outerOrbitRadius**2;if(!(l>4*d)){l<=d&&l<o&&(o=l,s=r.space.system.id,n=u=>u.copy(r.origin).add(c));for(const u of r.space.system.planets){const h=r.centerDays(u.id,a).applyQuaternion(r.orbitalRotation),g=c.distanceToSquared(h);if(g>d||g>=o)continue;o=g,s=r.space.system.id;const f=c.clone().sub(h),y=h.normalize();n=p=>p.copy(r.origin).addScaledVector(y,r.orbitRadius(u.id)).add(f)}}}return{systemId:s,project:n}}prepare(t,a,i){this.settings.prepare(t,a,i);for(const s of this.systems.values())s.updateOrigin()}updateCamera(t,a){for(const i of this.systems.values())i.updateCamera(t,a)}}const qn=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,Un=`
#define FILTER_ORBITAL_SHADOWS
${cs}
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
}`;class gl{scene=new ji;medium;triangle=new Kt;gas;target=new $i(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:_i,minFilter:ee,magFilter:ee});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new ke;lastProjection=new ke;shadowTiles=new tn;warming=!1;lastTarget;layers=new Float32Array(4*ct);casters=new Float32Array(4*Jt*ct);casterTexture=new He(this.casters,Jt,ct,Gi,Ni);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*ct);dirty=!0;black=new at(197898);constructor(t){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:t},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(ct)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*ct)},uGasRadiance:{value:new Float32Array(4*ct)}},this.gas=new nt({vertexShader:qn,fragmentShader:Un,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new ke},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new Zs(0,0,0,0)},uFlashTint:{value:new at(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new xt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new ut(this.triangle,this.gas);a.frustumCulled=!1,this.scene.add(a)}setDetonation(t,a){const i=this.gas.uniforms.uFlashTint.value;a&&!i.equals(a)&&(i.copy(a),this.dirty=!0);const s=this.gas.uniforms.uDetonation.value;t&&!s.equals(t)?(s.copy(t),this.dirty=!0):!t&&s.w>0&&(s.w=0,this.dirty=!0)}setDustLanes(t){this.gas.uniforms.uDustLanes.value!==t&&(this.gas.uniforms.uDustLanes.value=t,this.dirty=!0)}setStars(t){this.stars=t.map(({position:a,frame:i})=>({position:a,frame:i,transmission:1})),this.medium.uGasStarCount.value=t.length,t.forEach(({data:a,star:i},s)=>{const n=i.luminosity,o=540*$.clamp(n**.32,.5,2.3),r=4*s;this.medium.uGasStars.value[r+3]=1/o;const{r:c,g:l,b:d}=i.color,u=.0057*$.clamp(n**.18,.62,1.65),h=it(a.id)/2**32;this.medium.uGasRadiance.value.set([u*c**1.65,u*l**1.65,u*d**1.65,h],r)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(t,a,i){const s=t.matrixWorld.elements,n=.5*a*t.projectionMatrix.elements[5];let o=!1;for(let r=0;r<this.stars.length;r++){const{frame:c,position:l}=this.stars[r],d=c.light,u=c.space.system.planets.length,h=s[12]-l.x,g=s[13]-l.y,f=s[14]-l.z,y=Math.max(t.near,Math.hypot(h,g,f)),p=h*s[8]+g*s[9]+f*s[10],v=d.uStarRadius.value,m=c.outerOrbitRadius*1.8+4*v;let b=0;if(p+m>t.near&&c.hazeTransmission>.001)for(let C=0;C<u;C++){const L=d.uPlanets.value[C];if(L.w<=0)continue;const P=Math.max(t.near,Math.hypot(L.x-s[12],L.y-s[13],L.z-s[14]));b=Math.max(b,2*n*L.w/P)}const x=2*n*c.outerOrbitRadius/y,S=(.22+.78*$.smoothstep(Math.abs(g)/y,.025,.4))*$.smoothstep(b,.65,3.5)*$.smoothstep(x,10,37),M=c.settings.orbitalSpread**2*$.smoothstep(b,4,14),R=Math.max(M,S),I=4*r;if(this.store(this.layers,I+3,R),!!R&&(o=!0,this.store(this.medium.uOrbitFill.value,r,.34+.66*M/R),this.store(this.layers,I,v),this.store(this.layers,I+1,m),this.store(this.layers,I+2,Math.max(.3,v*.22)),!!i))for(let C=0;C<Jt;C++){const L=d.uPlanets.value[C],P=4*(Jt*r+C);this.store(this.casters,P+3,C<u?L.w:0),!(C>=u||!L.w)&&(this.store(this.casters,P,L.x-l.x),this.store(this.casters,P+1,L.y-l.y),this.store(this.casters,P+2,L.z-l.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),o}store(t,a,i){const s=Math.fround(i);t[a]!==s&&(t[a]=s,t===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(t,a,i,s,n,o=!1,{width:r,height:c}=t.domElement){if(!s)return this.black;const l=this.updateOrbitalLight(a,c,n),d=n&&l,u=d||n&&this.warming,h=u?this.shadowTargets[i?1:0]:this.target,g=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),y=Math.min(1,(u?i?480:320:g)/Math.max(r,c)),p=Math.max(1,Math.round(r*y)),v=Math.max(1,Math.round(c*y));(h!==this.lastTarget||h.width!==p||h.height!==v)&&(h.setSize(p,v),this.lastTarget=h,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(p,v);const m=!this.lastView.equals(a.matrixWorld)||!this.lastProjection.equals(a.projectionMatrix);this.shadowTiles.update(a,c,this.stars,this.layers,d,this.dirty||m,o)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=d;const b=this.medium.uGasStars.value,x=a.matrixWorld.elements;for(let S=0;S<this.stars.length;S++){const M=this.stars[S],R=M.position,I=4*S,C=b[I+3];if(M.transmission!==M.frame.hazeTransmission){M.transmission=M.frame.hazeTransmission;for(let T=I;T<I+3;T++)this.medium.uGasRadiance.value[T]=this.fullRadiance[T]*M.transmission;this.dirty=!0}const L=Math.fround((R.x-x[12])*C),P=Math.fround((R.y-x[13])*C),F=Math.fround((R.z-x[14])*C);b[I]===L&&b[I+1]===P&&b[I+2]===F||(b[I]=L,b[I+1]=P,b[I+2]=F,this.dirty=!0)}const w=t.getRenderTarget();return(this.dirty||m)&&(this.gas.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.gas.uniforms.uReach.value=a.far,this.gas.uniforms.uDustTexelAngle.value=2/(v*a.projectionMatrix.elements[5]),this.lastView.copy(a.matrixWorld),this.lastProjection.copy(a.projectionMatrix),h.scissorTest&&h.scissor.set(0,0,1,1),t.setRenderTarget(h),t.render(this.scene,a),this.dirty=!1),t.setRenderTarget(w),h.texture}prepare(t,a){const i=[this.target,...this.shadowTargets];this.warming=!0;for(const s of i)s.scissorTest=!0;try{this.background(t,a,!1,!0,!1),this.background(t,a,!1,!0,!0),this.background(t,a,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const s of i)s.scissorTest=!1,s.scissor.set(0,0,s.width,s.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const t of this.shadowTargets)t.dispose()}}const Gn=`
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
}`,Nn=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,_n=[.049,.055,.072,.057,.043,.026,.056,.08],jn=4096;function yl(){return new to(1,384,192)}function Ri(e){const t=new $i(e,e/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Ki,minFilter:Ca,magFilter:ee}),a=t.clone();return a.texture.format=Yi,{terrain:t,slopes:a}}const ki="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class vl{constructor(t,a,i=1024){this.inspectionRenderer=a,this.layers=Array.from({length:ua.length*2},()=>{const s=Ri(i);return{base:s,uTerrain:{value:s.terrain.texture},uTerrainSlope:{value:s.slopes.texture}}}),this.geology=new nt({vertexShader:ki,fragmentShader:Gn,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:t},uKind:{value:0},uVariant:{value:0}}}),this.quad=new ut(new Hi(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;geology;slopes=new nt({vertexShader:ki,fragmentShader:Nn,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new ji;camera=new eo;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(t,a,i,s,n=0,o=i.terrain.height){const r=s?i.slopes:i.terrain,c=t.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(a/2),this.geology.uniforms.uVariant.value=a%2,this.slopes.uniforms.uTerrain.value=i.terrain.texture,this.quad.material=s?this.slopes:this.geology,r.scissorTest=o<r.height,r.scissor.set(0,n,r.width,o),t.setRenderTarget(r),r.texture.generateMipmaps=n+o>=r.height,t.render(this.scene,this.camera)}finally{r.texture.generateMipmaps=!0,t.setRenderTarget(c)}}compile(t){const a=t.getRenderTarget(),i=this.quad.material;try{const{base:s}=this.layers[0];for(const[n,o]of[[this.geology,s.terrain],[this.slopes,s.slopes]])this.quad.material=n,t.setRenderTarget(o),t.compile(this.scene,this.camera)}finally{this.quad.material=i,t.setRenderTarget(a)}}bake(t,a){for(const i of this.bakeLayers(t,a));}*bakeLayers(t,a){a||this.resetClose();const i=a&&this.layer(a);for(const[s,{base:n}]of this.layers.entries())i!==void 0&&i!==s||(this.paint(t,s,n,!1),this.paint(t,s,n,!0),this.resident.add(s),yield)}resetClose(){if(this.closeLayer>=0){const t=this.layers[this.closeLayer];t.uTerrain.value=t.base.terrain.texture,t.uTerrainSlope.value=t.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(t){return this.close??=Ri(Math.min(jn,t.capabilities.maxTextureSize))}*prepareRefinement(t){const a=this.closeMaps(t);for(const i of[a.terrain,a.slopes])t.initRenderTarget(i),yield}refine(t,a,i){const s=this.layer({kind:a,seed:i});this.closeLayer!==s&&(this.resetClose(),this.closeLayer=s);const n=this.closeMaps(t),o=this.layers[s];if(o.uTerrain.value===n.terrain.texture)return;const r=Math.min(64,n.terrain.height-this.row);this.paint(t,s,n,this.paintingSlopes,this.row,r),this.row+=r,!(this.row<n.terrain.height)&&(this.row=0,this.paintingSlopes&&(o.uTerrain.value=n.terrain.texture,o.uTerrainSlope.value=n.slopes.texture),this.paintingSlopes=!0)}layer(t){return ua.indexOf(t.kind)*2+(t.seed>>>4&1)}uniforms(t,a,i=!1){const s=ua.indexOf(t),n=this.layer({kind:t,seed:a});this.inspectionRenderer&&!this.resident.has(n)&&this.bake(this.inspectionRenderer,{kind:t,seed:a});const{uTerrain:o,uTerrainSlope:r}=this.layers[n];return{uKind:{value:s},uTerrain:o,uTerrainSlope:r,uMapFrame:{value:new D((a>>>8)/16777216,a&1?1:-1,((a>>>5&255)/255-.5)*.47)},uReliefScale:{value:.78},uRelief:{value:_n[s]*(i?1.38:.87+.26*((a>>>3)%127)/126)}}}dispose(){for(const{base:t}of this.layers)t.terrain.dispose(),t.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function bl(){const t=new Uint8Array(524288),a=Q(36682),i=[4,8,16,32],s=[.52,.27,.14,.07],n=l=>l*l*(3-2*l),o=i.map(l=>Float32Array.from({length:l**3},a));function r(l,d,u,h){const g=i[h],f=o[h],y=Math.floor(l),p=Math.floor(d),v=Math.floor(u),m=n(l-y),b=n(d-p),x=n(u-v);let w=0;for(let S=0;S<2;S++)for(let M=0;M<2;M++)for(let R=0;R<2;R++)w+=f[(y+R&g-1)+g*((p+M&g-1)+g*(v+S&g-1))]*(R?m:1-m)*(M?b:1-b)*(S?x:1-x);return w}for(let l=0;l<64;l++)for(let d=0;d<64;d++)for(let u=0;u<64;u++){let h=0,g=0;for(let y=0;y<4;y++){const p=i[y]/64,v=s[y],m=r(u*p,d*p,l*p,y);h+=v*m,g+=v*(1-Math.abs(2*m-1))}const f=2*(u+64*(d+64*l));t[f]=Math.round(255*h),t[f+1]=Math.round(255*g)}const c=new ao(t,64,64,64);return c.format=Yi,c.wrapS=c.wrapT=c.wrapR=Ki,c.magFilter=ee,c.minFilter=Ca,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Ia(e){return Array.isArray(e)?`[${e.map(Ia).join(",")}]`:e&&typeof e=="object"?`{${Object.entries(e).filter(([,t])=>t!==void 0).sort(([t],[a])=>t.localeCompare(a)).map(([t,a])=>`${JSON.stringify(t)}:${Ia(a)}`).join(",")}}`:JSON.stringify(e)}function $n(e){let t=2166136261;for(const a of Ia(e))t=Math.imul(t^a.charCodeAt(0),16777619);return`fnv1a-${(t>>>0).toString(16).padStart(8,"0")}`}const k=kt().finite().gt(0).max(1e8),jt=kt().finite().min(0).max(1e8),ks=_({Metals:jt,Volatiles:jt,Fissiles:jt.optional(),Crystals:jt.optional()}).strict(),N=_({cost:ks,seconds:k}).strict(),ze=_({integrity:k,range:k,damage:jt,interval:k}).strict(),Ra=ze.extend({speed:k,baseDamageVsFighters:jt.optional()}),Le=Ta().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),Hn=_({behavior:Et(qo),resource:Et(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:K("laser").nullable(),local:N,ftl:N,capitalType:Le}).strict(),Kn=_({behavior:Et(["Fighter","Capital","Cargo","Constructor"]),capabilities:Uo(Ta()).min(1),weapon:Et(["laser","plasma"]).nullable(),combat:Ra.optional(),recipe:N.optional(),integrity:k.optional()}).strict(),Yn=_({version:Ta().min(1),fixedStep:K(.05),astronomyDaysPerSecond:k,resources:Et(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:_({fighterCap:kt().int().min(0).max(256),capitalCap:kt().int().min(1).max(32),capitalAtFighterCap:gt().optional(),capitalCommissioning:_({volatiles:k,windowSeconds:k}).strict().optional(),automaticGateDefense:gt().optional(),singleSiteOrbits:K(!0).optional(),orbitalBuilderTravel:K(!0).optional(),shareInterstellarOutput:gt().optional(),industry:_({recipeUpgrades:li([K(!0),K("substitutions")]).optional(),foundryKineticShields:K(!0).optional(),energyShieldRefit:K(!0).optional(),gateScramblers:K(!0).optional(),equipment:Ko.optional(),cycleSeconds:k,stockLimit:k.int(),moduleReserve:k.int().max(32).optional(),shieldCapacity:k,fissileBreachCharges:k.int().optional(),shieldRechargeSeconds:k.optional(),shieldRepairSeconds:k.optional(),energyBeamAbsorption:k.max(1).optional(),kineticShieldRadius:k.optional(),breachSeconds:k}).strict().refine(e=>e.shieldRechargeSeconds===void 0!=(e.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:_({rangeFraction:k.lt(1),passageSeconds:k.optional(),multiFrontRadiusLy:_({three:k,four:k}).strict().optional(),crystalsPerSecond:k,capacity:k}).strict().optional(),artillery:_({rangeLy:k,multiFrontRangeLy:k,interval:k,supportCycleSeconds:k.optional(),capitalMissileInterval:k.optional(),capitalSalvo:_({rounds:kt().int().min(2),spacing:k,damageScale:k,flightScale:k}).strict().optional(),damage:k,shipDamage:k.optional(),fireControl:gt().optional(),travelFactor:k,localFlightSeconds:k.optional(),fighterScreenRange:k.optional(),defenseHits:li([K(1),K(2)]).optional(),capitalSiegeFlight:_({baseSeconds:k,speed:k}).strict().optional(),structureDefense:_({lockSeconds:k,burstSeconds:k}).strict().optional(),reloadProducers:_({Fissiles:k,Volatiles:kt().nonnegative()}).strict().optional()}).strict().refine(e=>!e.capitalSalvo||e.capitalSalvo.spacing<=(e.capitalMissileInterval??e.supportCycleSeconds??e.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:k.optional(),yardDamageControl:_({quietSeconds:k,halfLifeSeconds:k}).strict().optional(),defendAgainstCapitalShips:gt().optional(),reserveLocalOutput:gt().optional(),continuousCapitalSupply:gt().optional(),parallelFreight:gt().optional(),streamLocalFleetSupply:gt().optional(),materialDrivenFighters:gt().optional(),requireFactoryMinerals:gt().optional(),productionCosts:Ho.optional(),fighter:N,capital:N,construction:_({Mine:N,Refinery:N,Shipyard:N,Extractor:N.optional(),Artillery:N.optional(),Harvester:N.optional(),ShieldGenerator:N.optional(),Gate:N.optional(),Armory:N.optional(),Foundry:N.optional(),Assembler:N.optional()}).strict(),ftlConstruction:_({Mine:N,Refinery:N,Shipyard:N,Extractor:N.optional(),Artillery:N.optional(),Harvester:N.optional(),ShieldGenerator:N.optional(),Gate:N.optional(),Armory:N.optional(),Foundry:N.optional(),Assembler:N.optional()}).strict(),ftl:_({minimumSeconds:k,secondsPerLightYear:k,launchSeconds:k,departureSeconds:k,arrivalSeconds:k,approachSeconds:k}).strict(),ftlCargoCapacity:k,cargoCapacity:k,extractionPerSecond:ks,unloadingSeconds:jt,installationSeconds:k,flow:_({freightersPerProducer:kt().int().min(1).max(32),localDispatchSeconds:k,freightDispatchSeconds:k,freightCorridorSeconds:k,assaultDispatchSeconds:k,supplyBufferShips:kt().int().min(1).max(32)}).strict().optional()}).strict(),combat:_({fighter:Ra,capital:Ra,shipyard:ze,producer:ze.optional(),turret:ze.optional()}).strict(),traffic:_({cruiseSpeed:k,liftSeconds:k,dockingSeconds:k,idleRate:k,fighterRate:k,maneuverPace:k.optional()}).strict(),civilianIntegrity:_({Cargo:k,Constructor:k,shuttle:k.optional()}).strict(),additionalUnits:ri(Le,Kn),additionalStructures:ri(Le,Hn),capitalType:Le,behavior:_({production:K("committed-civil-defense-capital-fighter"),supply:Et(["local-first-single-remote-source","local-first-shared-streams"]),offensive:Et(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:K("continuous").optional(),builderGateRouting:K("shortcuts").optional(),trackCapitalArrivals:K(!0).optional(),capitalTargeting:K("fighters-first").optional(),finishDamagedFighters:K(!0).optional(),breakFighterScreens:K(!0).optional(),siegeFighterThreshold:kt().int().nonnegative().optional(),targeting:Et(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:K("one-sequential-queue-per-faction"),terminal:K("none")}).strict()}).strict(),Qn="ht-m9.4",Jn={version:Qn,fixedStep:.05,astronomyDaysPerSecond:Fa,resources:"Metals+Volatiles",economy:Vo,combat:Eo,traffic:{...Qe,maneuverPace:Oo},civilianIntegrity:{Cargo:ma.Cargo.integrity,Constructor:ma.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function Ze(e){if(e&&typeof e=="object"){for(const t of Object.values(e))Ze(t);Object.freeze(e)}return e}function Xn(e=Jn){const t=e&&typeof e=="object"?{...e}:e;t&&typeof t=="object"&&delete t.fingerprint;const a=Yn.safeParse(t);if(!a.success)throw new Error(`Invalid ruleset: ${a.error.issues.map(o=>`${o.path.join(".")}: ${o.message}`).join("; ")}`);const i=a.data;if(!!i.economy.flow!=(i.behavior.offensive==="staggered-stream")||!!i.economy.flow!=(i.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(i.economy.artillery&&(i.resources==="Metals+Volatiles"||!i.economy.extractionPerSecond.Fissiles||!i.combat.producer||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Artillery||!o.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(i.economy.shield&&(!i.economy.artillery||i.resources!=="Metals+Volatiles+Fissiles+Crystals"||!i.economy.extractionPerSecond.Crystals||[i.economy.construction,i.economy.ftlConstruction].some(o=>!o.Harvester||!o.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const s=ta(i),n=Ge(i);for(const o of Object.keys(i.additionalUnits))if(o in ma)throw new Error(`additionalUnits.${o}: duplicate ID`);for(const o of Object.keys(i.additionalStructures))if(o in ss)throw new Error(`additionalStructures.${o}: duplicate ID`);for(const[o,r]of Object.entries(s)){if((r.behavior==="Capital"?["local","ftl",r.weapon??"laser","siege"]:r.behavior==="Fighter"?["local",r.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(l=>!r.capabilities.includes(l)))throw new Error(`units.${o}: missing required capabilities`);if((r.behavior==="Capital"||r.behavior==="Fighter")&&(!r.combat||!r.recipe||!r.weapon))throw new Error(`units.${o}: combat settings and recipe required`);if(r.capabilities.some(l=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(l)))throw new Error(`units.${o}: no supported behavior for these capabilities`)}if(s[i.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[o,r]of Object.entries(n)){if(r.behavior==="Shipyard"&&r.weapon!=="laser"||r.behavior!=="Shipyard"&&r.weapon==="laser"&&!i.combat.producer)throw new Error(`structures.${o}.weapon: weapon incompatible with behavior`);if(s[r.capitalType]?.behavior!=="Capital")throw new Error(`structures.${o}.capitalType: reference does not exist`);if(r.resource!==(r.behavior==="Mine"?"Metals":r.behavior==="Refinery"?"Volatiles":r.behavior==="Extractor"?"Fissiles":r.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${o}.resource: output incompatible with behavior`)}if(i.combat.producer)for(const o of Object.values(s))o.behavior==="Capital"&&o.combat&&(i.combat.producer.range=Math.max(i.combat.producer.range,o.combat.range));return Ze({...i,fingerprint:$n(i)})}const Ci=new WeakMap,Pi=new WeakMap;function xl(e,t,a){return t==="Cargo"&&a==="local"?e.civilianIntegrity.shuttle??e.civilianIntegrity.Cargo:e.civilianIntegrity[t]}function ta(e){const t=Ci.get(e);if(t)return t;const a={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:e.combat.fighter,recipe:e.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",e.economy.industry?"laser":"plasma","siege"],weapon:e.economy.industry?"laser":"plasma",combat:e.combat.capital,recipe:e.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:e.civilianIntegrity.Constructor},...e.additionalUnits};return Object.isFrozen(e)&&(Ze(a),Ci.set(e,a)),a}function Ge(e){const t=Pi.get(e);if(t)return t;const a={...Object.fromEntries(Object.entries(ss).filter(([i])=>e.economy.construction[i]&&e.economy.ftlConstruction[i]).map(([i,s])=>[i,{...s,weapon:i==="Shipyard"||e.combat.producer?"laser":null,behavior:i,local:e.economy.construction[i],ftl:e.economy.ftlConstruction[i],capitalType:e.capitalType}])),...e.additionalStructures};return Object.isFrozen(e)&&(Ze(a),Pi.set(e,a)),a}const wl={resources:Wo,weapons:Bo},Ht=Xn();class Zn{constructor(t,a=Fa,i=Ht){this.system=t,this.daysPerSecond=a,this.rulebook=i,this.radii=Pa(t),this.planetsById=new Map(t.planets.map(s=>[s.id,s]));for(const s of t.planets)this.centers.set(s.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:ae(t)+.8},...t.planets.map(s=>({id:s.id,radius:this.envelope(s.id)+.5}))],this.cruiseHeight=Math.max(ae(t)+6,...t.planets.map(s=>this.envelope(s.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(t){return 1}planet(t){return this.planetsById.get(t)}envelope(t){const a=this.planet(t);return Ft(a)*Math.max(1.15,a.appearance.rings?.outerRadius??1)}ringRadius(t){return this.envelope(t)+1.35}installationSeconds(t,a){const{economy:i,traffic:s}=this.rulebook;return i.orbitalBuilderTravel&&is(a)===3?xo(i.installationSeconds,this.ringRadius(t),s.cruiseSpeed):i.installationSeconds}center(t,a){const i=this.centers.get(t);let s=i.time.indexOf(a);if(s<0){const n=es(this.planet(t),a*this.daysPerSecond),o=this.radii.get(t);s=i.next,i.next=(s+1)%i.time.length,i.time[s]=a,i.x[s]=Math.cos(n)*o,i.z[s]=Math.sin(n)*o}return[i.x[s],0,i.z[s]]}berth(t,a=0){return{planetId:t,angle:a*Math.PI/4,radius:this.ringRadius(t)+1.55,height:.9}}point(t,a){const i=this.center(t.planetId,a);return[i[0]+Math.cos(t.angle)*t.radius,t.height,i[2]+Math.sin(t.angle)*t.radius]}orient(t){const a=wo(t[0],t[2],this.system.plane),{tilt:i,node:s}=this.system.plane;return[a[0]+t[1]*Math.sin(i)*Math.sin(s),a[1]+t[1]*Math.cos(i),a[2]+t[1]*Math.sin(i)*Math.cos(s)]}}class tr{constructor(t,a=Fa,i=Ht){this.world=t,this.rulebook=i,this.systems=new Map(t.systems.map(s=>[s.id,new Zn(s,a,i)]))}world;rulebook;gateState;systems;local(t){const a=this.systems.get(t);if(!a)throw new Error("Destination system unavailable.");return a}center(t){return this.local(t).system.position.map(a=>a*Ee)}global(t,a){const i=this.local(t).orient(a),s=this.center(t);return i.map((n,o)=>n+s[o])}unorient(t,a){const i=this.local(t);return[[1,0,0],[0,1,0],[0,0,1]].map(s=>i.orient(s).reduce((n,o,r)=>n+o*a[r],0))}boundary(t){const a=this.local(t),i=Pa(a.system);return Math.max(...a.system.planets.map(s=>i.get(s.id)+a.envelope(s.id)))+18}}const Cs=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),er=(e,t)=>{const a=Cs(e,t)||1;return[(t[0]-e[0])/a,(t[1]-e[1])/a,(t[2]-e[2])/a]},De=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a];function ar(e,t){const a=e.slice(1).map((r,c)=>Cs(e[c],r)),i=a.map((r,c)=>er(e[c],e[c+1])),s=e.map((r,c)=>c===0||c===e.length-1?0:Math.max(0,Math.min(a[c-1]*.25,a[c]*.25,t(c)*.8))),n=a.reduce((r,c)=>r+c,0);function o(r){let c=Yt(r)*n;for(let l=0;l<a.length;l++){const d=a[l]-c,u=s[l+1];if(u>0&&Math.abs(d)<=u){const h=(u-d)/(2*u),g=e[l+1];return De(De(g,i[l],-u*(1-h)**2),i[l+1],u*h*h)}if(c<=a[l])return De(e[l],i[l],c);c-=a[l]}return e[e.length-1]}return{total:n,headings:i,sample:o}}const Rt=.17;function Sl(e){return e.ftlEnd-Rt*(e.ftlEnd-e.ftlStart)}function ir(e,t,a){const i=(1-Rt*(t+a)/2)/(1-Rt),s=(n,o)=>{const r=n/Rt;return o*n+(i-o)*Rt*r**3*(1-.5*r)};return e<=Rt?s(e,t):e>=1-Rt?1-s(1-e,a):s(Rt,t)+i*(e-Rt)}function sr(e,t,a,i,s){const n=ar(i,s),o=e.ftlEnd-e.ftlStart,r=n.total/o,c=(h,g,f,y,p)=>{const v=Oa(h.plane,g,h.gate,f,y),m=Math.abs(y-f),b=Math.min(v.span*.65,r*m*.175),x=h.unorient(p),w=2*b/m,S=h===a&&e.attackVelocity?ws(h.plane,h.gate,g,y,f,[-x[0]*w,-x[1]*w,-x[2]*w],e.attackVelocity):void 0;return{speed:w,sample(M){const R=F=>h.global(Xe(h.plane,F,M,e.avoidLasers?.[h===t?e.fromSystemId:e.toSystemId],h===t?e:void 0));if(S)return R(S(M));const I=Yt((M-f)/(y-f)),C=I*I,L=De(h.gate,x,(C-1)*b);if(C>=.92)return R(v.clear(L,M));const P=v.sample(M,C);return h===t&&xa(P,e.departureVelocity,M-f,m,h.plane.scaleAt(g.planetId)),C<=.42?R(v.clear(P,M)):R(v.clear(An(P,L,St((C-.42)/.5)),M))}}},l=c(t,e.from,e.start,e.ftlStart,n.headings[0]),d=n.headings.at(-1),u=c(a,e.to,e.end,e.ftlEnd,[-d[0],-d[1],-d[2]]);return h=>h<e.ftlStart?l.sample(Math.max(e.start,h)):h>=e.ftlEnd?u.sample(h):n.sample(ir((h-e.ftlStart)/o,l.speed/r,u.speed/r))}const Ps=2.65,As=e=>$.smoothstep(e,.06,.9),Ne=24,ka=new Float32Array((Ne+1)*6);for(let e=0;e<=Ne;e++){const t=1-e/Ne,a=[Ps*t,As(t),(.082+.13*Math.sin(Math.PI*t**.75))*(1-.74*t)];ka.set(a,e*6),ka.set(a,e*6+3)}function or(e){const t=new nt({uniforms:{tint:{value:e},power:{value:0},phase:{value:0},wakeDirection:{value:new D}},transparent:!0,blending:qt,depthWrite:!1,side:Ke,toneMapped:!1,vertexShader:`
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
      }`}),a=new Hi(1,1,1,Ne);a.setAttribute("jetProfile",new Ce(ka,3));const i=new ut(a,t);return i.frustumCulled=!1,i.visible=!1,i}const Tt={trailSeconds:8,arrivalFadeSeconds:8,samples:80,glowPixels:44,corePixels:8,trailPixels:2.4};function Ml(e,t){const a=$.smoothstep(t,e.start,e.ftlStart),i=$.smoothstep(t,e.ftlStart,Math.min(e.ftlStart+2,e.ftlEnd)),s=1-$.smoothstep(t,e.ftlEnd,e.end);return a*(1-.4*i)*s}function Il(e,t,a,i=e.ftlEnd,s){const{ftlStart:n,ftlEnd:o,approachStart:r}=e,c=Math.min(r,o+Tt.arrivalFadeSeconds);if(t<=n||t>=c)return[];const l=1-$.smoothstep(t,o,c),d=Math.min(t,i);if(d<=n)return[];const u=(o-n)/(Tt.samples-1);if(u<=0)return[];const h=y=>{const p=t-y,v=Math.max(0,1-p/Tt.trailSeconds)**1.5,m=.17*Math.exp(-p/(2*Tt.trailSeconds));return l*(v+(1-v)*m)},g=y=>{const p=a(y);return{position:p,strength:h(y)*(s?.(y,p)??1)}},f=[g(d)];for(let y=Math.min(Tt.samples-2,Math.ceil((d-n)/u)-1);y>=0;y--){const p=n+y*u;f.push(g(p))}return f}const Oe=14,_t=Tt.samples+Oe;class Rl{root=new ce;texture;glow;core;plume;geometry=new Kt;material=new io({vertexColors:!0,transparent:!0,opacity:.85,blending:qt,depthWrite:!1,side:Ke,toneMapped:!1});trail;positions=new Float32Array(_t*6);colors=new Float32Array(_t*6);tint;color;backward=new D;jetTurn=new vt;jetCourse=new vt;hullAft=new D;sternOffset=new D;inverse=new vt;courseRight=new D;courseUp=new D;previousSide=new D;join=new D;side=new D;nozzle=new D;edge=new D;sampleColor=new at;centers=Array.from({length:_t},()=>new D);strengths=new Float64Array(_t);constructor(t){this.color=t,this.tint=new at(t),this.plume=or(this.tint);const a=64,i=new Uint8Array(a*a*4);for(let o=0;o<a;o++)for(let r=0;r<a;r++){const c=Math.hypot((r+.5)/a*2-1,(o+.5)/a*2-1),l=(o*a+r)*4;i[l]=i[l+1]=i[l+2]=255,i[l+3]=Math.round(Math.max(0,Math.exp(-c*c*9)-Math.exp(-9))*255)}this.texture=new He(i,a,a),this.texture.magFilter=this.texture.minFilter=ee,this.texture.needsUpdate=!0,this.material.map=this.texture;const s=new Float32Array(_t*4);for(let o=0;o<_t;o++)s.set([0,.5,1,.5],o*4);this.geometry.setAttribute("uv",new Ce(s,2)),this.glow=new Za(new ti({map:this.texture,color:t,transparent:!0,depthWrite:!1,blending:qt,toneMapped:!1})),this.core=new Za(new ti({map:this.texture,color:16777215,transparent:!0,depthWrite:!1,blending:qt,toneMapped:!1})),this.geometry.setAttribute("position",new Ce(this.positions,3)),this.geometry.setAttribute("color",new Ce(this.colors,3));const n=[];for(let o=0;o<_t-1;o++)n.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);this.geometry.setIndex(n),this.trail=new ut(this.geometry,this.material),this.trail.frustumCulled=!1,this.root.add(this.trail,this.plume,this.glow,this.core)}setColor(t){this.color!==t&&(this.color=t,this.tint.set(t),this.glow.material.color.copy(this.tint))}update(t,a,i,s,n,o=1,r=1/0,c,l=0,d=!0,u=a[0]?.position??t,h=1){const g=i.matrixWorldInverse.elements,f=2/(Math.max(1,s)*i.projectionMatrix.elements[5]),y=I=>Math.max(i.near,-(g[2]*I.x+g[6]*I.y+g[10]*I.z+g[14]))*f;this.glow.position.copy(t),this.core.position.copy(t);const p=y(t),v=c&&Number.isFinite(r)?$.smoothstep(r,1,20):0,m=Number.isFinite(r)?p*r:0;if(n*=h,this.material.opacity=.85*h,this.plume.visible=v*n*o>.001,this.plume.visible&&c){this.plume.position.copy(t),this.plume.quaternion.copy(c),this.plume.scale.setScalar(m*o);const I=this.plume.material.uniforms.wakeDirection.value;this.hullAft.set(0,0,-1).applyQuaternion(c),I.copy(this.hullAft),d&&a.length>1&&(this.backward.subVectors(a[1].position,a[0].position).normalize(),this.backward.lengthSq()>0&&(this.jetCourse.setFromUnitVectors(this.hullAft,this.backward),I.applyQuaternion(this.jetTurn.identity().slerp(this.jetCourse,.68)))),this.plume.material.uniforms.power.value=v*Math.min(1,n*1.6),this.plume.material.uniforms.phase.value=l*7%(2*Math.PI)}if(this.glow.scale.setScalar(p*Math.min(o*Tt.glowPixels,2.5+r*1.15)),this.core.scale.setScalar(p*Math.min(o*Tt.corePixels,1.8+r*.45)),this.glow.material.opacity=n,this.core.material.opacity=n,this.glow.visible=this.glow.material.opacity>.001,this.core.visible=n>.001,this.trail.visible=a.length>1&&h>0,!this.trail.visible){this.geometry.setDrawRange(0,0);return}this.trail.position.setFromMatrixPosition(i.matrixWorld),this.trail.updateWorldMatrix(!0,!1),this.sternOffset.subVectors(t,u),this.hullAft.set(0,0,-1),c&&(this.sternOffset.applyQuaternion(this.inverse.copy(c).invert()),this.hullAft.applyQuaternion(c));let b=0;const x=this.plume.visible?m*o*Ps:0,w=d&&c?Math.max(m*3.2,x*1.2):0,S=(I,C,L)=>{const P=this.centers[b].copy(I);if(c?(this.courseRight.set(-this.backward.z,0,this.backward.x),this.courseRight.lengthSq()<1e-8&&this.courseRight.set(1,0,0).projectOnPlane(this.backward),this.courseRight.normalize(),this.courseUp.crossVectors(this.courseRight,this.backward),P.addScaledVector(this.courseRight,this.sternOffset.x).addScaledVector(this.courseUp,this.sternOffset.y).addScaledVector(this.backward,-this.sternOffset.z)):P.add(this.sternOffset),L<w){const F=x>0?As(L/x):0;this.join.copy(t).addScaledVector(this.hullAft,L*(1-F)),this.join.addScaledVector(this.plume.material.uniforms.wakeDirection.value,L*F),P.lerp(this.join,1-$.smoothstep(L,x,w))}this.strengths[b++]=C};let M=0,R=1;this.backward.copy(this.hullAft);for(let I=0;I<a.length;I++){const C=a[I],L=a[I+1],P=L?C.position.distanceTo(L.position):0;if(P>1e-12&&this.backward.subVectors(L.position,C.position).divideScalar(P),S(C.position,C.strength,M),L&&P>0&&w>0)for(;R<=Oe&&w*R/Oe<=M+P;){const F=w*R++/Oe,T=(F-M)/P;T>0&&T<1&&(this.nozzle.lerpVectors(C.position,L.position,T),S(this.nozzle,$.lerp(C.strength,L.strength,T),F))}M+=P}this.previousSide.setFromMatrixColumn(i.matrixWorld,0);for(let I=0;I<b;I++){const C=this.centers[I],L=this.strengths[I];this.backward.subVectors(this.centers[Math.min(b-1,I+1)],this.centers[Math.max(0,I-1)]).normalize(),this.side.subVectors(this.trail.position,C).normalize().cross(this.backward),this.side.lengthSq()<1e-8&&this.side.copy(this.previousSide).projectOnPlane(this.backward),this.side.normalize(),this.side.dot(this.previousSide)<0&&this.side.negate(),this.previousSide.copy(this.side);const P=d&&m>0?C.distanceTo(t)/m:1/0,F=m*.032*v/(1+P/8);this.side.multiplyScalar((y(C)*Tt.trailPixels+F)*2.7*o*(.12+L*.88));const T=v*.82*Math.exp(-P/2);this.sampleColor.copy(this.tint).multiplyScalar(L*(1-T));for(let z=0;z<2;z++){const O=(I*2+z)*3;this.edge.subVectors(C,this.trail.position).addScaledVector(this.side,z?1:-1).toArray(this.positions,O),this.sampleColor.toArray(this.colors,O)}}this.geometry.setDrawRange(0,(b-1)*6),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose(),this.glow.material.dispose(),this.core.material.dispose(),this.plume.geometry.dispose(),this.plume.material.dispose(),this.texture.dispose()}}const ea=e=>e==="Fighter"||e==="Capital";function nr(e,t){return!!t.industry?.recipeUpgrades&&!e.turret&&!e.subFtl&&(tt(e.kind)||e.kind==="Shipyard")}const Ai=new WeakMap;function he(e,t){let a=t&&Ai.get(t);t&&!a&&Ai.set(t,a=new Map);const i=a?.get(e);if(i)return i;const s={output:e,inputs:La[e].map(n=>[n,Da(t,e,n)])};return a?.set(e,s),s}function _e(e,t){return{output:e,inputs:Go.filter(a=>(t.cost[a]??0)>0).map(a=>[a,t.cost[a]])}}function Mt(e,t){const a=tt(e.kind)?oe(e.kind,t):[],i=e.recipeUpgrades?.learned;if(!i?.length)return a;const s=i.map(n=>n.output).filter(n=>!ea(n)&&!a.includes(n));return s.length?[...new Set([...a,...s])]:a}function Fs(e,t,a){return(tt(e.kind)&&oe(e.kind,a).includes(t)?[he(t,a)]:[]).concat(e.recipeUpgrades?.learned.filter(s=>s.output===t)??[])}function rr(e,t,a=t.capital){return[...e.kind==="Shipyard"?[_e("Fighter",t.fighter),_e("Capital",a)]:tt(e.kind)?oe(e.kind,t.industry).map(s=>he(s,t.industry)):[],...e.recipeUpgrades?.learned??[]]}const lr={Foundry:["EnergyFieldModules"],Armory:["PlasmaModules"],Assembler:["Deflectors","WeaponsSystems"],Shipyard:["WeaponsSystems","Deflectors"]},cr={Foundry:["Metals","Crystals","Volatiles"],Armory:["Fissiles","Volatiles","Metals"],Assembler:["Crystals","Metals","Volatiles","Fissiles"],Shipyard:["Metals","Volatiles"]},Fi=e=>e.output+"/"+e.inputs.map(([t,a])=>t+a).join("/"),Ts=e=>e.output+"/"+e.inputs.map(([t])=>t).sort().join("/");function Va(e,t){for(let a=e.length-1;a>0;a--){const i=Math.floor(t()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e}function ur(e,t,a,i,s){const n=[],o=ea(e.output);for(const[r,c]of e.inputs)if(!(dt(r)||c<2))for(const l of cr[t]){if(l===r)continue;const d=(a.extractionPerSecond[l]??0)/(a.extractionPerSecond[r]??0);if(!(d>0&&Number.isFinite(d)))continue;const u=o?.075+i()*.055:.23+i()*.15,h=new Map(e.inputs),g=o?1.2:1.25,f=o&&Yo(a.productionCosts)>1?1e-9:0,y=o?Math.max(1,Math.floor((h.get(l)??0)*.15)):1/0,p=Math.min(c-1,Math.floor(y/(g*d)+f),Math.max(1,Math.round(c*u)));p<1||(h.set(r,c-p),h.set(l,(h.get(l)??0)+Math.ceil((p*g+(s?c*.17:0))*d-f)),n.push({output:e.output,inputs:[...h]}))}return Va(n,i)}function dr(e,t,a,i){const s=[],n=zt(t).filter(r=>(t.extractionPerSecond[r]??0)>0&&!e.inputs.some(([c])=>c===r));for(const[r,c]of e.inputs){const l=t.extractionPerSecond[r]??0;if(!(dt(r)||l<=0))for(const d of n){let u=c;if(ea(e.output)){const y=Math.floor(c*.15);u=y?Math.min(y,Math.max(1,Math.round(c*(.08+a()*.055)))):c/10}const h=(i?1.45:1.25)+a()*.1,g=Math.ceil(u/l*t.extractionPerSecond[d]*h),f=e.inputs.map(y=>y[0]!==r?y:u===c?[d,g]:[r,c-u]);u<c&&f.push([d,g]),s.push({output:e.output,inputs:f})}}const o=new Set;return Va(s,a).filter(r=>{const c=Ts(r);return o.has(c)?!1:(o.add(c),!0)})}const Ti=new WeakMap;function kl(e,t,a,i=a.capital){if(!nr(t,a))return;const s=t.kind,n=t.recipeUpgrades?.learned??[],o=[e,t.id,t.planetId,s,...n.map(g=>g.id)].join("/"),r=Ti.get(t);if(r?.key===o&&r.rules===a&&r.capital===i)return r.value;const c=Q(it([e,t.planetId,t.id,s,"tooling"].join("/"))),l=2+Math.floor(c()*3)/2;let d;if(s==="Shipyard"){const g=5+Math.floor(c()*3);d=_e("Fighter",a.fighter).inputs.map(([f,y])=>[f,Math.ceil(y*g)])}else if(s==="Assembler"){const g=c()<.5?"Deflectors":"WeaponsSystems";d=[["Crystals",Math.ceil(Da(a.industry,"PlasmaModules","Crystals")*l)],[g,1]]}else d=he(oe(s,a.industry)[0],a.industry).inputs.map(([g,f])=>[g,Math.ceil(f*l)]);const u=[];if(n.length<2){const g=Q(it(o)),f=rr(t,a,i).filter(M=>!("id"in M)),y=a.industry?.recipeUpgrades==="substitutions",p=y?Ts:Fi,v=new Set(n.map(p)),m=(M,R)=>Va(M.map(I=>(y?dr(I,a,g,R):ur(I,s,a,g,R)).filter(L=>!v.has(p(L)))),g),b=m(f,!1),x=n.length?m(lr[s].map(M=>he(M,a.industry)),!0):[],w=[],S=M=>{const R=M.shift(),I=R?.shift();R?.length&&M.push(R),I&&w.push(I)};for(x.length&&(S(x),S(b),S(x));w.length<3&&b.length;)S(b);for(const M of w)u.push({...M,id:"recipe-"+it(o+"/"+Fi(M)).toString(36)})}const h={price:d,offers:u};return Ti.set(t,{rules:a,capital:i,key:o,value:h}),h}function se(e,t){return Math.max(0,(e.price.find(([a])=>a===t)?.[1]??0)-(e.paid[t]??0))}function zs(e,t,a,i){if(a.length<2)return a[0];const s=new Map;function n(l){const d=s.get(l);if(d)return d;let u=0,h=0,g=1/0;for(const m of e.yardBatches[t.id]??[])m.resource===l&&(u+=m.amount);const f=[],y=new Map;for(const m of e.ships)if(!(m.kind!=="Cargo"||m.resource!==l&&!m.freightLots?.some(b=>b.resource===l)||!m.assignment||m.assignment.kind==="recover"||m.owner!==t.owner&&m.assignment.kind!=="trade")&&!(m.stage==="returning"||m.stage==="docked")){if(m.assignment.yardId!==t.id){const b=y.get(m.originId);b?b.add(m.assignment.yardId):y.set(m.originId,new Set([m.assignment.yardId]));continue}if(m.stage==="outbound"||m.stage==="unloading"){const b=m.journey?.end??(m.motion.kind==="orbit"?e.time:m.motion.end);f.push({at:Math.max(0,b-e.time),units:So(m,l)})}}f.sort((m,b)=>m.at-b.at);const p=i.industry?.cycleSeconds??25;for(const m of e.installations){if(m.owner!==t.owner&&m.id!==e.independentProducerId)continue;const b=dt(l)?Mt(m,i.industry).includes(l)?1/p:0:Lt(m.kind)&&Ut(m.kind)===l?i.extractionPerSecond[l]??0:0;if(!b)continue;const x=st(e,m.systemId,t.systemId,t.owner);if(!x&&!m.ftlCargoId)continue;const w=m.id===t.id?0:x?i.flow?.localDispatchSeconds??1:i.ftl.minimumSeconds+(i.flow?.freightDispatchSeconds??0),S=b/(1+(y.get(m.id)?.size??0));h+=x?S:S*p/(p+w),g=Math.min(g,w)}const v={stock:u,shipments:f,rate:h,lead:g};return s.set(l,v),v}function o(l){let d=!0,u=0,h=0,g=0;for(const[f,y]of l.inputs){const{stock:p,shipments:v,rate:m,lead:b}=n(f);let x=Math.max(0,y-p);x>1e-8&&(d=!1);let w=x<1e-8?0:m?b+x/m:1/0;for(const S of v)x=Math.max(0,x-S.units),w=Math.min(w,x<1e-8?S.at:m?Math.max(S.at,b+x/m):1/0);Number.isFinite(w)?h=Math.max(h,w):u+=x/y,g=Math.max(g,y/Math.max(.001,p+(i.industry?.cycleSeconds??25)*m))}return[d?0:1,u,h,g]}let r=a[0],c=o(r);for(const l of a.slice(1)){const d=o(l),u=d.findIndex((h,g)=>Math.abs(h-c[g])>1e-8);u>=0&&d[u]<c[u]&&(r=l,c=d)}return r}function hr(e,t,a,i,s){const n=t.recipeUpgrades?.learned.filter(r=>r.output===a);if(!n?.length)return i;const o=zs(e,t,[_e(a,i),...n],s);return{seconds:i.seconds,cost:{Metals:0,Volatiles:0,...Object.fromEntries(o.inputs)}}}function aa(e,t,a,i){return t.recipeUpgrades?.learned.length?zs(e,t,Fs(t,a,i.industry),i):he(a,i.industry)}const ia=(e,t)=>Math.hypot(...e.map((a,i)=>a-t[i])),Ba=(e,t,a)=>a.minimumSeconds+ia(e,t)*a.secondsPerLightYear,fr=(e,t,a)=>a.launchSeconds+a.departureSeconds+Ba(e,t,a)+a.arrivalSeconds+a.approachSeconds;class pr{envelopes=[];detours=[];edges;constructor(t){for(const a of t.systems.keys()){const i=t.center(a),s=t.boundary(a);this.envelopes.push({center:i,radius:s})}}clear(t,a){const i=a[0]-t[0],s=a[1]-t[1],n=a[2]-t[2],o=Math.max(1e-9,i*i+s*s+n*n);for(const{center:r,radius:c}of this.envelopes){const l=Yt(((r[0]-t[0])*i+(r[1]-t[1])*s+(r[2]-t[2])*n)/o),d=c-1e-6,u=t[0]+i*l-r[0];if(Math.abs(u)>=d)continue;const h=t[1]+s*l-r[1];if(Math.abs(h)>=d)continue;const g=t[2]+n*l-r[2];if(!(Math.abs(g)>=d)&&!(Math.hypot(u,h,g)>=d))return!1}return!0}route(t,a){if(this.clear(t,a))return[t,a];if(!this.edges){for(const{center:l,radius:d}of this.envelopes)for(let u=0;u<3;u++)for(const h of[-1,1]){const g=[...l];g[u]+=h*d*1.8,this.detours.push(g)}this.edges=new Int8Array(this.detours.length*this.detours.length)}const i=[t,a,...this.detours],s=this.detours.length,n=this.edges,o=new Float64Array(i.length).fill(1/0),r=new Int32Array(i.length).fill(-1),c=new Uint8Array(i.length);for(o[0]=0;;){let l=-1;for(let u=0;u<i.length;u++)!c[u]&&(l<0||o[u]<o[l])&&(l=u);if(l<0||!Number.isFinite(o[l]))break;if(l===1){const u=[];for(let h=1;h>=0;h=r[h])u.unshift(i[h]);return u}c[l]=1;const d=i[l];for(let u=0;u<i.length;u++){if(c[u])continue;const h=i[u],g=o[l]+Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2]);if(g<o[u]){if(l>=2&&u>=2){const f=(l-2)*s+(u-2);if(n[f]===0&&(n[f]=this.clear(d,h)?1:-1),n[f]<0)continue}else if(!this.clear(d,h))continue;o[u]=g,r[u]=l}}}throw new Error("No open FTL corridor to the destination.")}}const zi=new WeakMap;function mr(e,t,a){let i=zi.get(e);i||(i={graph:new pr(e),corridors:new Map},zi.set(e,i));const{graph:s,corridors:n}=i,o=JSON.stringify([t,a]),r=n.get(o);if(r)return r;const c=e.center(t),l=e.center(a),d=(f,y)=>{const p=e.unorient(f,y),v=Math.hypot(...p),m=e.boundary(f)+15;return p.map(b=>b/v*m)},u=d(t,l.map((f,y)=>f-c[y])),h=d(a,c.map((f,y)=>f-l[y])),g={exit:u,entry:h,distanceLightYears:ia(c,l)/Ee,route:s.route(e.global(t,u),e.global(a,h))};return n.set(o,g),g}function gr(e,t,a,i,s,n,o,r,c=e.rulebook.traffic.cruiseSpeed){const l=Mo(e.gateState,t,a,o,{from:i,to:s});if(l?.length)return yr(e,l,i,s,n,r,!1,c)}function yr(e,t,a,i,s,n,o=!1,r=e.rulebook.traffic.cruiseSpeed){const c=t[0].pair.mouths[t[0].side].systemId,l=t[t.length-1],d=l.pair.mouths[1-l.side].systemId,u=[];let h=a,g=s;for(const{pair:p,side:v}of t){const m=p.mouths[v],b=Ue(e.local(m.systemId),h,m.berth,g,r,u.length?void 0:{departureVelocity:n});o&&oi(h,m.berth)&&(b.end=g+e.rulebook.fixedStep),b.gateAperture=u.length?"both":"to",u.push({systemId:m.systemId,motion:b}),h=p.mouths[1-v].berth,g=b.end}const f=Ue(e.local(d),h,i,g,r);o&&oi(h,i)&&(f.end=g+e.rulebook.fixedStep),f.gateAperture="from",u.push({systemId:d,motion:f});const y=u[0].motion;return{fromSystemId:c,toSystemId:d,from:a,to:i,gateLegs:u,start:s,launchEnd:s,ftlStart:y.end,ftlEnd:f.start,approachStart:f.start,end:f.end,exit:e.local(c).point(y.to,y.end),entry:e.local(d).point(h,f.start),route:[],distanceLightYears:0}}function vr(e,t,a,i,s,n,o,r,c){const l=!c?.directFtl&&gr(e,t,a,i,s,n,c?.traveler,r,c?.cruiseSpeed);if(l)return l;const d=mr(e,t,a),u=n+o.launchSeconds,h=u+o.departureSeconds,g=h+Ba(e.local(t).system.position,e.local(a).system.position,o),f=g+o.arrivalSeconds;return{fromSystemId:t,toSystemId:a,from:i,to:s,exit:[...d.exit],entry:[...d.entry],route:d.route.map(y=>[...y]),start:n,launchEnd:u,ftlStart:h,ftlEnd:g,approachStart:f,end:f+o.approachSeconds,distanceLightYears:d.distanceLightYears,...r&&{departureVelocity:r}}}function Ls(e,t){return e.gateLegs?.find(a=>t<a.motion.end)??e.gateLegs?.at(-1)}function Cl(e,t){return e.gateLegs?t<e.approachStart?"departing":"approaching":t<e.launchEnd?"launching":t<e.ftlStart?"departing":t<e.ftlEnd?"ftl":t<e.approachStart?"arriving":"approaching"}const br=(e,t)=>Math.min(...[...e.systems.keys()].map(a=>ia(t,e.center(a))-e.boundary(a))),Li=new WeakMap;function xr(e,t,a){const i=Ls(t,a);if(i)return e.global(i.systemId,ie(e.local(i.systemId),i.motion,a));let s=Li.get(e);s||Li.set(e,s=new WeakMap);let n=s.get(t);if(!n){const o=(r,c)=>({plane:e.local(r),gate:c,global:l=>e.global(r,l),unorient:l=>e.unorient(r,l)});n=sr(t,o(t.fromSystemId,t.exit),o(t.toSystemId,t.entry),t.route,r=>br(e,t.route[r])),s.set(t,n)}return n(a)}function Ds(e,t,a,i){const s=t.rulebook.economy;if(Ve(a))return dt(i)?0:Ro*wt(s,i,"local");if(s.industry&&tt(a.kind)&&e.industrialFactions.includes(a.owner)){const n=a.recipeUpgrades?.order,o=Mt(a,s.industry).flatMap(r=>Fs(a,r,s.industry)).map(r=>(r.inputs.find(([c])=>c===i)?.[1]??0)*s.industry.stockLimit);return Math.max(n?se(n,i):0,...o)}return a.kind==="Shipyard"&&e.industrialFactions.includes(a.owner)?Math.max(wt(s,i,"local"),wt(s,i,"ftl")):a.battery&&s.artillery&&!ko(a.owner)&&(i==="Fissiles"||i==="Volatiles")?No(s,s.artillery.interval)[i]:0}function wr(e,t,a,i){const s=Ds(e,t,a,i);if(s===0)return 0;if(Ve(a)){const o=(e.yardBatches[a.id]??[]).reduce((r,c)=>r+c.amount/Math.max(E,wt(t.rulebook.economy,c.resource,"local")),0);return Math.max(0,s-o*wt(t.rulebook.economy,i,"local"))}const n=e.yardBatches[a.id]?.find(o=>o.sourceId===e.independentProducerId&&o.resource===i);return Math.max(0,s-(n?.amount??0))}function Pl(e,t,a,i,s){const{home:n,resource:o}=a,r=t.rulebook.economy,c=Z(r.extractionPerSecond,o)>0?1/0:e.returned[a.originId]??0;if(c<=E)return;const l=(p,v)=>t.global(p,t.local(p).center(v,e.time)),d=l(n.systemId,n.berth.planetId),u=[];for(const p of e.installations){if(Ve(p)&&(p.systemId!==n.systemId||Io(e,a.owner,p.owner)||e.ships.some(I=>I.kind==="Cargo"&&I!==a&&I.assignment?.yardId===p.id)))continue;const m=i.get(p.id),b=wr(e,t,p,o),x=m?.fighterStock&&!p.recipeUpgrades?.order&&!p.factory&&pe(e,p.id),w=x?Math.max(0,Z(x.cost,o)-m.available[o]-m.inbound[o]):m?$t(m,o):b,S=st(e,n.systemId,p.systemId,a.owner),M=Math.min(c,b,w,wt(r,o,S?"local":"ftl"));if(M<=E)continue;const R=ia(d,l(p.systemId,p.planetId));!S&&!s.canServe(a,p)||u.push({base:p,yard:m,amount:M,local:S,distance:R})}const h=u.filter(p=>!Ve(p.base));if(h.length&&u.splice(0,u.length,...h),u.sort((p,v)=>p.distance-v.distance||p.base.id.localeCompare(v.base.id)),!r.industry)return u[0];const g=u.filter(p=>p.local),f=g.length?g:u,y=f.findIndex(p=>p.base.id===a.lastTradeReceiver);return f[y+1]??f[0]}function Os(e,t){const a=Z(e.extractionPerSecond,t);return e.flow?Math.min(a,wt(e,t,"local")/e.flow.localDispatchSeconds):e.cargoCapacity>0?a:0}function Es(e,t,a,i){let s=0;const n=a.yard.recipeUpgrades?.order;if(n&&t.industry&&(s+=se(n,i)/t.industry.cycleSeconds),a.yard.kind==="Shipyard"&&a.yard.factory&&t.industry&&(s+=qi(e,a.yard,i,t)),t.industry&&tt(a.yard.kind))return s+=qi(e,a.yard,i,t),s;if(a.yard.kind==="ShieldGenerator"&&t.shield)return i==="Crystals"&&(s+=t.shield.crystalsPerSecond),s;const o=!t.productionCosts&&e.capitalRequests[a.yard.id]?e.jobs.find(c=>c.yardId===a.yard.id&&c.kind==="Capital"&&["building","waiting"].includes(c.status)):pe(e,a.yard.id),r=a.capitalOrder?.recipe;return o?.kind==="Fighter"&&a.fighterFlow>0?s+=Z(o.cost,i)*a.fighterFlow:r?s+=Z(r.cost,i)/r.seconds:s+=o?Z(o.cost,i)/o.duration:Z(t.fighter.cost,i)/t.fighter.seconds,s}const Di=new WeakMap,pa={imports:!1,exportFraction:0,canReleaseStock:!1};function je(e,t,a,i,s){let n=Di.get(a);n||(n=new Map,Di.set(a,n));const o=i.owner+"/"+s,r=n.get(o);if(r)return r.get(i.systemId)??pa;const c=[],l=new Map;function d(v){let m=l.get(v);return m||(m=c.find(b=>st(e,v,b.system,i.owner)),m||(m={system:v,supply:0,need:0,direction:{...pa}},c.push(m)),l.set(v,m)),m}const u=dt(s);for(const v of e.installations){if(v.owner!==i.owner||v.id===e.independentProducerId)continue;const m=d(v.systemId);if(!u)Lt(v.kind)&&Ut(v.kind)===s&&(m.supply+=Os(t,s));else{for(const b of v.freightStore??[])b.resource===s&&(m.supply+=b.amount);if(v.factory&&Mt(v,t.industry).includes(s)){const b=(e.yardBatches[v.id]??[]).reduce((x,w)=>x+(w.resource===s?w.amount:0),0);m.supply+=Math.max(0,b-(a.get(v.id)?.total[s]??0)),v.factory.active===s&&m.supply++}}}if(u){for(const v of e.ships)if(!(v.kind!=="Cargo"||v.owner!==i.owner)){v.assignment?.exportFeeder&&v.resource===s&&(d(v.home.systemId).supply+=v.payload);for(const m of v.systemFreight?.pickups??[]){if(m.resource!==s)continue;const b=e.installations.find(x=>x.id===(m.pickupId??m.sourceId));b&&(d(b.systemId).supply-=m.amount)}}}for(const v of a.values()){if(v.yard.owner!==i.owner||v.total[s]<=E)continue;const m=u?Math.ceil($t(v,s)-E):Es(e,t,v,s);d(v.yard.systemId).need+=u||m>0?m:v.total[s]/(t.industry?.cycleSeconds??t.fighter.seconds)}const h=c.reduce((v,m)=>v+Math.max(0,m.supply),0),g=c.reduce((v,m)=>v+m.need,0),f=g&&h>E?Math.min(1,h/g):1,y=c.some(v=>v.need*f>Math.max(0,v.supply)+E);for(const v of c){const m=v.need*f,b=Math.max(0,v.supply)-m;v.direction.imports=b<-E,v.direction.canReleaseStock=y&&(b>E||v.need===0),b>E&&y&&(v.direction.exportFraction=b/v.supply)}const p=new Map([...l].map(([v,m])=>[v,m.direction]));return n.set(o,p),p.get(i.systemId)??pa}function Al(e,t,a,i,s,n){return i.owner===s.owner&&je(e,t,a,i,n).canReleaseStock&&je(e,t,a,s,n).imports}function $e(e,t,a,i){return e.installations.filter(s=>s.owner===a.owner&&st(e,s.systemId,a.systemId,s.owner)&&s.id!==e.independentProducerId&&fe(e,t,s,i))}const Oi=new WeakMap;function Sr(e,t,a,i,s,n,o){const r=Os(t,i);if(!n||!t.shareInterstellarOutput||!o)return n*r;let c=Oi.get(s);if(!c){c=new Map;for(const l of Object.values(e.imports)){const d=s.get(l.yardId);d&&Qt(d,l.resource)>E&&c.set(l.sourceId,(c.get(l.sourceId)??0)+1)}Oi.set(s,c)}return c.size?$e(e,t,a,i).reduce((l,d)=>l+r*o/(o+(c.get(d.id)??0)),0):n*r}function Mr(e,t,a,i,s,n){if(Je(t))return je(e,t,s,a,i).imports;if(n??=$e(e,t,a,i).length,!n)return!0;if(!t.flow)return!1;let o=0,r=0;for(const l of s.values())l.yard.owner!==a.owner||!st(e,l.yard.systemId,a.systemId,a.owner)||Qt(l,i)<=E||(r++,o+=Es(e,t,l,i));return Sr(e,t,a,i,s,n,r)+E<o}const Ei=(e,t)=>e.ftlCargoIds?e.ftlCargoIds.includes(t.id):e.ftlCargoId===t.id;function fe(e,t,a,i){return Lt(a.kind)&&Ut(a.kind)===i&&(Z(t.extractionPerSecond,i)>0||(e.returned[a.id]??0)>E)}class Ir{constructor(t,a,i){this.s=t,this.rules=a,this.galaxy=i}s;rules;galaxy;lastGates;reachable=new Map;producers=[];options=new WeakMap;refreshGates(){const t=Co(this.s);this.lastGates!==t&&(this.lastGates=t,this.reachable.clear(),this.options=new WeakMap)}canServe(t,a){if(t.home.systemId===a.systemId)return!0;this.refreshGates();const i=`${t.originId}:${a.id}`;let s=this.reachable.get(i);if(s===void 0){try{const n=Rs(this.galaxy.local(a.systemId),a.planetId,2);vr(this.galaxy,t.home.systemId,a.systemId,t.home.berth,n,0,this.rules.ftl,void 0,{traveler:t.owner}),s=!0}catch{s=!1}this.reachable.set(i,s)}return s}update(t,a){if(this.refreshGates(),this.rules.flow)return this.updateStreams(t,a);const i=this.s,s=this.rules,n=new Map(a.filter(c=>c.mode==="ftl").map(c=>[c.originId,c])),o=new Map(i.installations.map(c=>[c.id,c])),r=(c,l,d)=>{const u=c&&o.get(c.originId);return!!(c&&c.capacity>E&&u&&u.ftlCargoId===c.id&&u.owner===l.yard.owner&&!st(i,u.systemId,l.yard.systemId,u.owner)&&u.id!==i.independentProducerId&&fe(i,s,u,d)&&this.canServe(c,l.yard))};for(const[c,l]of Object.entries(i.imports)){const d=t.get(l.yardId),u=l.resource;(!d||Qt(d,u)<=E||$e(i,s,d.yard,u).length||!r(n.get(l.sourceId),d,u))&&delete i.imports[c]}for(const c of t.values())for(const l of zt(this.rules)){const d=Zt(c.yard.id,l);if(i.imports[d]||$t(c,l)<=E||$e(i,s,c.yard,l).length)continue;const u=[...n.values()].filter(f=>r(f,c,l)),h=f=>{const y=x=>fr(this.galaxy.local(f.home.systemId).system.position,this.galaxy.local(x).system.position,s.ftl),p=Z(s.extractionPerSecond,l),v=x=>p>0?x/p:0;let m=f.journey?Math.max(0,f.journey.end-i.time):0;if(f.assignment&&f.destination&&!f.journey){const x=f.stage==="docking"&&f.motion.kind!=="orbit"?f.motion.end-i.time:0,w=f.assignment.kind==="supply"?Math.max(0,f.assignment.amount-f.payload-(i.returned[f.originId]??0)):0;m=Math.max(x,v(w))+y(f.destination.systemId)}for(const x of Object.values(i.imports))if(x.sourceId===f.originId){const w=t.get(x.yardId),S=Math.min(f.capacity,$t(w,l));S>E&&(m+=y(w.yard.systemId)+v(S))}const b=[...t.values()].filter(x=>st(i,x.yard.systemId,f.home.systemId,f.owner)&&x.yard.owner===f.owner).reduce((x,w)=>x+$t(w,l),0);return Math.max(0,m)+y(c.yard.systemId)+v(Math.max(0,b+Math.min(f.capacity,$t(c,l))-(i.returned[f.originId]??0)))},g=u.map(f=>[f,h(f)]).sort((f,y)=>f[1]-y[1])[0]?.[0];g&&(i.imports[d]={yardId:c.yard.id,resource:l,sourceId:g.originId,ticket:++i.routeSequence})}return n}refreshProducers(t){let a=0,i=!1;for(const s of this.s.installations){if(!Lt(s.kind))continue;const n=Ut(s.kind);if(s.id===this.s.independentProducerId||!fe(this.s,this.rules,s,n))continue;let o;if(s.ftlCargoIds)for(const c of s.ftlCargoIds){const l=t.get(c);if(l&&(l.originId===s.id||l.systemFreight?.systemId===s.systemId)){o=l;break}}else if(s.ftlCargoId){const c=t.get(s.ftlCargoId);c&&(c.originId===s.id||c.systemFreight?.systemId===s.systemId)&&(o=c)}const r=this.producers[a];(r?.site!==s||r.id!==s.id||r.owner!==s.owner||r.system!==s.systemId||r.resource!==n||r.hull!==o)&&(this.producers[a]={site:s,id:s.id,owner:s.owner,system:s.systemId,resource:n,hull:o},i=!0),a++}(i||a!==this.producers.length)&&(this.options=new WeakMap),this.producers.length=a}streamOptions(t,a){let i=this.options.get(t);i||(i={},this.options.set(t,i));const s=i[a];if(s?.system===t.systemId&&s.owner===t.owner)return s;let n=0;const o=[];for(const d of this.producers)d.owner!==t.owner||d.resource!==a||(st(this.s,d.system,t.systemId,d.owner)?n++:d.hull&&this.canServe(d.hull,t)&&o.push(d.site));const r=this.galaxy.local(t.systemId).system.position,c=d=>Ba(this.galaxy.local(d.systemId).system.position,r,this.rules.ftl);o.sort((d,u)=>c(d)-c(u)||d.id.localeCompare(u.id));const l={owner:t.owner,system:t.systemId,locals:n,remote:o};return i[a]=l,l}updateStreams(t,a){const i=new Set,s=new Map;for(const n of a)n.mode==="ftl"&&n.capacity>E&&s.set(n.id,n);this.refreshProducers(s);for(const n of t.values())for(const o of zt(this.rules)){if(Qt(n,o)<=E)continue;const{locals:r,remote:c}=this.streamOptions(n.yard,o);if(!c.length||!Mr(this.s,this.rules,n.yard,o,t,r))continue;(Je(this.rules)?c.filter(d=>je(this.s,this.rules,t,d,o).exportFraction>0):c).forEach((d,u)=>{const h=Zt(n.yard.id,o)+(u?`:${d.id}`:"");i.add(h),this.s.imports[h]?.sourceId!==d.id&&(this.s.imports[h]={yardId:n.yard.id,resource:o,sourceId:d.id,ticket:++this.s.routeSequence})})}for(const n of Object.keys(this.s.imports))i.has(n)||delete this.s.imports[n];return s}}const Vi=new WeakMap;function Rr(e,t,a,i){let s=Vi.get(e);if(!s||s.world!==t||s.rules!==a||s.book!==i){const n=i??(a===Ht.economy?Ht:{...Ht,economy:a}),o=new tr(t,n.astronomyDaysPerSecond,n);o.gateState=e,s={world:t,rules:a,book:i,galaxy:o,routes:new Ir(e,a,o)},Vi.set(e,s)}return s}function Ot(e,t,a){const i=e.get(t);i?i.push(a):e.set(t,[a])}function kr(e,t,a,i){const{galaxy:s,routes:n}=Rr(e,t,a,i),o=new Map,r=new Map,c=new Map,l=new Set,d=new Map;for(const f of e.installations){if(f.ftlCargoId&&Ot(d,f.ftlCargoId,f),tt(f.kind)||f.factory){l.add(f.id);for(const p of Mt(f,a.industry))Ot(o,p,f);continue}if(!Lt(f.kind))continue;const y=Ut(f.kind);l.add(f.id),fe(e,a,f,y)&&Ot(o,y,f)}for(const f of Be(e)){if(f.systemFreight){for(const v of d.get(f.id)??[])Ot(r,v.id,f);for(const v of f.systemFreight.deliveries??[])Ot(c,Zt(v.yardId,v.resource),f);continue}else(f.mode==="ftl"||f.originId===e.independentProducerId)&&Ot(r,f.originId,f);if(f.payload<=E||!f.assignment||f.assignment.kind==="recover")continue;const y=f.stage==="outbound"||f.stage==="unloading",p=(f.stage==="loading"||f.stage==="docking")&&l.has(f.originId);if(y||p){Ot(c,Zt(f.assignment.yardId,f.resource),f);for(const v of f.freightLots??[])Ot(c,Zt(f.assignment.yardId,v.resource),f)}}function u(f,y,p){const v=!!y.ftlCargoId&&(r.get(y.id)??[]).some(x=>x.systemFreight&&x.capacity>E&&x.owner===f.owner&&n.canServe(x,f));if(dt(p))return!Vr(y,p,a.industry)||y.subFtl||!Mt(f,a.industry).includes(p)||f.owner!==y.owner?!1:v||st(e,f.systemId,y.systemId,f.owner)||(r.get(f.id)??[]).some(x=>Ei(f,x)&&n.canServe(x,y));if(!fe(e,a,f,p))return!1;const m=f.id===e.independentProducerId;if(m){if(Ds(e,s,y,p)<=E)return!1}else if(f.owner!==y.owner)return!1;if(!m&&y.kind==="Artillery")return p==="Fissiles"||p==="Volatiles"&&a.artillery?.reloadProducers?.Volatiles!==0;const b=st(e,f.systemId,y.systemId,f.owner);return b&&!m?wt(a,p,"local")>E:m&&wt(a,p,b?"local":"ftl")<=E?!1:!m&&v?!0:r.get(f.id)?.some(x=>x.owner!==f.owner||!x.systemFreight&&x.resource!==p||!m&&(x.capacity<=E||!Ei(f,x))||x.stage==="returning"&&x.returningViaGate&&!x.journey&&!st(e,x.systemId,x.home.systemId,x.owner)?!1:b||n.canServe(x,y))??!1}function h(f,y){return o.get(y)?.find(p=>u(p,f,y))}function g(f,y){const p=Qt(f,y);return p<=E||f.yard.shield?.standby||h(f.yard,y)||c.get(Zt(f.yard.id,y))?.some(b=>b.owner!==f.yard.owner&&b.assignment?.kind!=="trade"?!1:b.systemFreight?!!b.systemFreight.deliveries?.some(x=>x.yardId===f.yard.id&&x.resource===y&&x.amount>E):Ns(e,a,f.yard,b,f.capitalOrder?.id)?b.stage==="outbound"||b.stage==="unloading"?!0:st(e,b.home.systemId,f.yard.systemId,b.owner)||b.mode==="ftl"&&n.canServe(b,f.yard):!1)?0:p}return{canSupply:u,supplier:h,shortage:g}}function Cr(e,t,a){const i=t.rulebook.economy,s=Nr(e,i,t.rulebook),n=kr(e,t.world,i,t.rulebook),o=a.map(u=>{const h=u.factory??={readyAt:e.time},g={};h.orders=g;const f=_s(e,u.id),y={...f},p=s.get(u.id);if(u.recipeUpgrades?.learned.length)for(const v of Mt(u,i.industry))f[v]=Math.max(0,f[v]-p.total[v]);h.active&&f[h.active]++;for(const v of os)y[v]+=p.inbound[v];return{site:u,orders:g,stock:f,inputs:y,work:+!!h.active,suppliers:new Map}}),r=new Map;for(const u of o)for(const h of Mt(u.site,i.industry)){const g=r.get(h);g?g.push(u):r.set(h,[u])}const c=(u,h,g)=>{if(!dt(u))return;const f=r.get(u)?.find(y=>y.site.id===h);f&&(f.stock[u]+=g)};for(const u of e.installations)for(const h of u.freightStore??[])c(h.resource,h.sourceId,h.amount);for(const u of Be(e)){u.assignment?.exportFeeder&&c(u.resource,u.originId,u.payload);for(const h of u.systemFreight?.pickups??[])c(h.resource,h.sourceId,-h.amount)}for(const u of Be(e))if(!(u.assignment?.exportFeeder||!dt(u.resource)&&!u.freightLots?.some(g=>dt(g.resource))||(u.assignment&&s.get(u.assignment.yardId))?.yard.owner===u.owner)&&!(u.returningViaGate&&!u.journey&&!st(e,u.systemId,u.home.systemId,u.owner)))for(const g of[{resource:u.resource,sourceId:u.originId,amount:u.payload},...u.freightLots??[]]){if(!dt(g.resource)||g.amount<=E)continue;const f=r.get(g.resource)?.find(y=>y.site.id===g.sourceId&&y.site.owner===u.owner);f&&(f.stock[g.resource]+=g.amount)}function l(u,h){return u.suppliers.has(h)||u.suppliers.set(h,!!n.supplier(u.site,h)),u.suppliers.get(h)}function d(u,h,g){const f=r.get(h)?.filter(p=>n.canSupply(p.site,u,h));if(!f?.length)return;const y=p=>Number(st(e,p.site.systemId,u.systemId,p.site.owner));f.sort((p,v)=>y(v)-y(p));for(const p of f){const v=Math.min(g,Math.floor(p.stock[h]+E));if(g-=v,p.stock[h]-=v,!g)return}for(let p=0;p<g;p++){const[v]=f.map(b=>{const x=aa(e,b.site,h,i),w=x.inputs.filter(([S,M])=>b.inputs[S]<M-E);return{w:b,recipe:x,blocked:w.filter(([S])=>!l(b,S)).length,missing:w.length}}).sort((b,x)=>b.blocked-x.blocked||b.missing-x.missing||y(x.w)-y(b.w)||b.w.work-x.w.work),m=v.w;m.orders[h]=(m.orders[h]??0)+1,m.work++;for(const[b,x]of v.recipe.inputs){const w=Math.ceil(x-m.inputs[b]-E);dt(b)&&w>0&&(d(m.site,b,w),m.inputs[b]+=w),m.inputs[b]=Math.max(0,m.inputs[b]-x)}}}for(const u of s.values()){const h=u.yard.kind==="Shipyard"||u.yard.kind==="Artillery",g=u.yard.recipeUpgrades?.order;if(!(!h&&!g))for(const f of ns){const y=h?$t(u,f):se(g,f)-u.available[f]-u.inbound[f],p=Math.ceil(y-E);p>0&&d(u.yard,f,p)}}}const Re=e=>e.map(t=>Math.round(t*1e6)/1e6),Wa=Math.PI*(3-Math.sqrt(5));function Pr(e,t,a){return{...e.berth(t),angle:a*Wa,radius:e.ringRadius(t)+1.85+a%3*.38,height:1.45+a%2*.9}}function sa(e,t,a,i=a){const s=t.flight;return s?.kind!=="dogfight"?ie(e,t.motion,a):Xe(e,Ar(e,s,a,i),a,t.motion.avoidLasers)}function Ar(e,t,a,i){return Y(e.center(t.planetId,a),Y(t.offset,B(t.velocity,a-i)))}function Vs(e,t){return[-Math.sin(e.angle)*e.radius*t,0,Math.cos(e.angle)*e.radius*t]}function Bs(e,t,a,i){if(t.flight?.kind==="dogfight"&&a.planetId===t.flight.planetId)return t.flight.velocity;if(t.motion.kind==="orbit")return Vs(a,t.motion.rate);const s=.005,n=o=>j(sa(e,t,o,i),e.center(a.planetId,o));return B(j(n(i),n(i-s)),1/s)}function Ws(e,t,a,i,s,n,o,r){const c=e.center(t,i),l=r?e.point(r,i):zr(e,t,a,i),d=X(j(l,c));let u=X(j(a,l));r&&Xt(u,d)<.15&&(u=X(Y(j(u,B(d,Xt(u,d))),B(d,.65))));const h=[-u[2],0,u[0]],g=Math.sin(o*Wa)*Math.min(2,n*.12),f=Y(j(l,c),Y(B(u,.72*n),B(h,g)));return{to:{planetId:t,angle:Math.atan2(f[2],f[0]),radius:Math.hypot(f[0],f[2]),height:f[1]},velocity:B(u,-s*.65)}}function Fl(e,t,a,i,s,n){const o=Ws(e,t.to.planetId,t.entry,t.end,a,i,s,n);t.to=o.to,t.attackVelocity=o.velocity;const r=t.gateLegs?.at(-1);r&&(r.motion.to=o.to,r.motion.attackVelocity=o.velocity)}function Tl(e,t,a,i,s,n,o){const r=qs(e,t,i),c=sa(e,t,i),l=Bs(e,t,r,i),d=h=>{const{to:g,velocity:f}=Ws(e,a,c,h,s,n,t.slot,o),y=Ue(e,r,g,i,s*2.2);return y.departureVelocity=l,y.attackVelocity=f,y};let u=d(i);for(let h=0;h<3;h++)u=d(u.end);t.motion=u,t.flight={kind:"approach"}}function zl(e,t,a,i,s,n){const o=ie(e,t.motion,i),r=j(o,e.center(a,i)),c=j(ie(e,t.motion,i-.015),e.center(a,i-.015)),l=Fe(n??B(j(r,c),1/.015),s);t.flight={kind:"dogfight",planetId:a,offset:r,velocity:l,...e.rulebook.behavior.flightTiming&&{advancedAt:i},passUntil:0,passDirection:X(l),passReadyAt:i}}function Ll(e,t,a=Qe.fighterRate){e.motion.kind==="orbit"||t<e.motion.end||(e.motion=Ms(e.motion.to,e.motion.end,a),delete e.flight)}function Dl(e,t,a,i,s){if(!t.flight||t.flight.kind==="returning")return;const n=qs(e,t,i),o=Pr(e,a,t.slot);t.motion=Ue(e,n,o,i,s*2.2,{departureVelocity:Bs(e,t,n,i),arrivalVelocity:Vs(o,e.rulebook.traffic.fighterRate)}),t.flight={kind:"returning"}}function qs(e,t,a){const i=t.flight;if(!i&&t.motion.kind!=="transfer"&&!t.motion.avoidLasers?.length)return Ss(t.motion,a);let s;i?.kind==="dogfight"?s=i.planetId:t.motion.kind==="orbit"?s=t.motion.berth.planetId:s=a<(t.motion.start+t.motion.end)/2?t.motion.from.planetId:t.motion.to.planetId;const n=j(sa(e,t,a),e.center(s,a));return{planetId:s,angle:Math.atan2(n[2],n[0]),radius:Math.hypot(n[0],n[2]),height:n[1]}}function Fr(e,t){return{radius:8.2,center:[0,e.envelope(t)+1.8+8.2,0]}}function Bi(e,t,a){const i=e.slot*Wa+(e.owner==="enemy"?1.1:0),s=Math.acos(1-2*((e.slot*.381966+.19)%1)),n=[Math.cos(i),0,Math.sin(i)],o=[-Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)],r=a*ga*(e.kind==="Capital"?.22:.67)+i;return B(Y(B(n,Math.cos(r)),B(o,Math.sin(r))),t)}function Ol(e,t,a,i=0){const s=e.center(t,a),n=i>0?1/i:0,o=B(j(e.center(t,a+i),s),n),r=[{at:[0,0,0],radius:ae(e.system)+.8,drift:B(o,-1)}];for(const c of e.system.planets){if(c.id===t)continue;const l=e.center(c.id,a),d=j(B(j(e.center(c.id,a+i),l),n),o);r.push({at:l,radius:e.ringRadius(c.id)+1.2,drift:d})}return r}function El(e,t,a,i,s,n,o,r,c){const{offset:l,velocity:d,planetId:u}=a,{speed:h,range:g,aim:f,hasFired:y,station:p}=c,v=e.rulebook.traffic.maneuverPace??1,m=o*v,b=Fr(e,u),x=Y(b.center,Bi(t,b.radius,m)),w=j(i,l),S=X(d);if(y&&t.kind==="Fighter"&&o>=a.passReadyAt&&(Ct(w)<5.2||Ct(w)<9&&Xt(X(w),S)<-.2)){const T=X(j(j(x,l),B(S,Xt(j(x,l),S))));a.passDirection=Re(X(Y(S,B(T,.9)))),a.passUntil=o+(1.05+t.slot%3*.22)/(ga*v),a.passReadyAt=a.passUntil+.65/(ga*v)}const M=Ct(w),R=p?Math.max(-.45,Math.min(1,(M/g-.65)/.35)):1;let I=y&&o<a.passUntil?B(a.passDirection,h):B(X(j(f,l)),h*R);if(p&&y&&M<g){const T=X(ha([0,1,0],w));I=Y(I,B(T,(t.slot%2?-1:1)*h*.72*(1-Math.abs(R))))}for(const T of s){const z=l[0]-T[0],O=l[1]-T[1],W=l[2]-T[2];if(Math.abs(z)>=2.9||Math.abs(O)>=2.9||Math.abs(W)>=2.9)continue;const U=Math.hypot(z,O,W);if(U>.001&&U<2.9){const V=B([z,O,W],1/U);I=Y(I,B(V,(2.9-U)*4*v))}}const C=e.center(u,o),L=Y(C,l),P=[{at:C,radius:e.ringRadius(u)+1.4},...n];for(const T of P){const z=L[0]-T.at[0],O=L[1]-T.at[1],W=L[2]-T.at[2],U=d[0]-(T.drift?.[0]??0),V=d[1]-(T.drift?.[1]??0),A=d[2]-(T.drift?.[2]??0),q=T.radius+4.5+.5*(Math.abs(U)+Math.abs(V)+Math.abs(A));if(Math.abs(z)>=q||Math.abs(O)>=q||Math.abs(W)>=q)continue;const G=Math.hypot(z,O,W),H=B([z,O,W],1/(G||1)),ot=Math.min(0,U*H[0]+V*H[1]+A*H[2]),et=Math.max(0,Math.min(1,(T.radius+4.5-G-ot*.5)/4.5));if(et>0){let J=j(I,B(H,Xt(I,H)));Ct(J)<v&&(J=ha(H,X(Bi(t,1,m))));const rt=B(X(Y(X(J),B(H,.7+et))),h);I=Y(B(I,1-et),B(rt,et))}}if(!y&&t.kind==="Fighter"&&Ct(d)>h*.08){const T=X(I),z=Xt(S,T),O=Math.min(Math.PI,2.6*v*r);if(z<Math.cos(O)){let W=j(T,B(S,z));Ct(W)<1e-4&&(W=ha(S,Math.abs(S[1])<.9?[0,1,0]:[1,0,0])),I=B(Y(B(S,Math.cos(O)),B(X(W),Math.sin(O))),Ct(I))}}const F=e.rulebook.behavior.flightTiming==="continuous";if(F){const T=Math.max(0,Math.min(r,o-(a.advancedAt??o-r)));a.offset=Re(Y(l,B(d,T))),a.advancedAt=o}if(a.velocity=Fe(Y(d,Fe(j(Fe(I,h),d),h*(t.kind==="Capital"?.55:2.1)*v*r)),h),r>0)for(const T of P){const z=F?T.drift:void 0,O=C[0]-T.at[0]+a.offset[0]+r*(a.velocity[0]-(z?.[0]??0)),W=C[1]-T.at[1]+a.offset[1]+r*(a.velocity[1]-(z?.[1]??0)),U=C[2]-T.at[2]+a.offset[2]+r*(a.velocity[2]-(z?.[2]??0)),V=T.radius+.002,A=O*O+W*W+U*U;if(A>=V*V)continue;if(A<1e-12){a.velocity[1]+=V/r;continue}const q=(V/Math.sqrt(A)-1)/r;a.velocity=Y(a.velocity,[O*q,W*q,U*q])}a.velocity=Re(a.velocity),F||(a.offset=Re(Y(l,B(a.velocity,r))))}const Tr=(e,t)=>({planetId:t,angle:0,radius:e.ringRadius(t),height:1.65});function zr(e,t,a,i){const s=j(a,e.center(t,i)),n=Math.PI/5;return e.point({...Tr(e,t),angle:Math.round(Math.atan2(s[2],s[0])/n)*n,height:.55},i)}const Wi=new WeakMap;function Vl(e,t,a,i){let s=Wi.get(e);if(!s||s.time!==i){const l=[{at:[0,0,0],radius:ae(e.system)}];for(const d of e.system.planets)l.push({at:e.center(d.id,i),radius:e.envelope(d.id)});s={time:i,bodies:l},Wi.set(e,s)}const n=a[0]-t[0],o=a[1]-t[1],r=a[2]-t[2],c=n*n+o*o+r*r||1;for(const{at:l,radius:d}of s.bodies){const u=Math.max(0,Math.min(1,((l[0]-t[0])*n+(l[1]-t[1])*o+(l[2]-t[2])*r)/c)),h=t[0]+n*u-l[0],g=t[1]+o*u-l[1],f=t[2]+r*u-l[2];if(Math.abs(h)<d&&Math.abs(g)<d&&Math.abs(f)<d&&Math.hypot(h,g,f)<d)return!1}return!0}function Lr(e,t){if(!e.journey)return;const a=e.journey;if(e.kind==="Cargo")return{journey:a,freight:e.stage==="returning"?{from:e.deliveryDock,to:e.homeDock}:{from:e.homeDock,to:e.deliveryDock}};if(e.kind==="Constructor"){const i=t.orders.find(s=>s.id===e.orderId);return{journey:a,...(e.launchedAt===void 0||e.launchedAt===a.start)&&{launch:{kind:e.kind,time:a.start,slip:e.launchSlip}},...i&&i.systemId===a.toSystemId&&i.planetId===a.to.planetId&&!e.remainingJourneys?.length&&{construction:{kind:i.kind,shipId:e.id}}}}return e.kind==="Capital"&&e.repairYardId&&e.mission==="return"?{journey:a,repairArrival:!0}:e.kind==="Capital"&&e.repairCastoff?.systemId===a.fromSystemId&&e.repairCastoff.planetId===a.from.planetId&&Math.abs(a.start-e.repairCastoff.time)<1?{journey:a,launch:{kind:"Capital",time:e.repairCastoff.time}}:e.kind==="Capital"&&e.mission!=="raid"&&e.home.systemId===a.fromSystemId&&e.home.planetId===a.from.planetId?{journey:a,launch:{kind:e.kind,time:e.launchedAt,slip:e.launchSlip}}:{journey:a}}function Bl(e,t){if(e.journey)return Lr(e,t);if(e.kind==="Fighter")return;const{systemId:a,motion:i}=e;if(e.kind==="Capital"){const n=e.flight;return{systemId:a,motion:i,...n?.kind==="dogfight"&&{dogfight:{planetId:n.planetId,offset:n.offset,velocity:n.velocity,tick:t.time}},...e.mission!=="raid"&&e.home.systemId===a&&{yard:{planetId:e.home.planetId,launchedAt:e.launchedAt,slip:e.launchSlip}}}}if(e.kind==="Cargo")return e.mode==="ftl"&&e.stage!=="docked"?{systemId:a,motion:i,freight:e.stage==="unloading"?e.deliveryDock:e.homeDock,...e.stage==="docking"&&{docking:!0}}:void 0;if(e.stage!=="installing")return;const s=t.orders.find(n=>n.id===e.orderId);if(s?.travelMode==="ftl"&&s.installationStartedAt!==void 0)return{systemId:a,motion:i,site:{planetId:s.planetId,kind:s.kind,shipId:e.id,startedAt:s.installationStartedAt,duration:s.installationDuration}}}function Dr(e,t){const a=Ls(e,t);if(a)return a.systemId;if(t<e.ftlStart)return e.fromSystemId;if(t>=e.ftlEnd)return e.toSystemId}function Us(e,t){return"journey"in e&&e.journey?Dr(e.journey,t):e.systemId}const Or=(e,t)=>e.integrity>0&&(!("launchedAt"in e)||e.launchedAt===void 0||e.launchedAt<=t);function Er(e,t,a,i){const s=xr(e,t,i),n=e.center(a);return e.unorient(a,[s[0]-n[0],s[1]-n[1],s[2]-n[2]])}function Wl(e,t,a,i=a){const s=Us(t,a);if(!s)throw new Error("Ship in FTL transit. Local position unavailable.");if("journey"in t&&t.journey)return Er(e,t.journey,s,a);const n=e.local(s);return t.kind==="Fighter"||t.kind==="Capital"?sa(n,t,a,i):ie(n,t.motion,a)}function Gs(e,t){const a=e.equipment?.energyShield;return t?.shieldRepairSeconds&&a!==void 0?Math.max(0,1-a/t.shieldCapacity):0}function Vr(e,t,a){const i=e.kind;return e.recipeUpgrades?.order?.price.some(([s])=>s===t)||e.recipeUpgrades?.learned.some(s=>s.inputs.some(([n])=>n===t))?!0:t==="GateScramblers"?!!a?.gateScramblers&&i==="Shipyard":tt(i)?oe(i,a).some(s=>La[s].includes(t)):i==="Shipyard"?t!=="Deflectors"||!!(a?.foundryKineticShields||a?.shieldRepairSeconds):i==="Artillery"&&t==="WeaponsSystems"&&!a?.fissileBreachCharges}const Dt=(e,t,a)=>(e.yardBatches[t.id]??[]).reduce((i,s)=>i+(s.resource===a?s.amount:0),0);function At(e,t,a,i=1){const s=e.yardBatches[t.id];if(!s||Dt(e,t,a)<i-E)return!1;const n=jr(s,a,i);return We(e.consumed,a,n),We(e.metrics.factions[t.owner].consumed,a,n),!0}function ql(e,t,a,i,s){const n=a.equipment;if(!i?.shieldRepairSeconds||n?.energyShield===void 0||n.energyShield>=i.shieldCapacity)return;const o=xs(n.shieldKind,i),r=Gs(a,i),c=Math.min(r,s/i.shieldRepairSeconds,...o.map(([l,d])=>Dt(e,t,l)/d));if(!(c<=0)){for(const[l,d]of o)At(e,t,l,c*d);n.energyShield=r-c<1e-10?i.shieldCapacity:n.energyShield+c*i.shieldCapacity}}function Br(e,t,a){const i=a.industry,s=i.moduleReserve??i.stockLimit,n=lt();if(tt(t.kind)||t.factory)for(const o of Mt(t,i)){const r=i.moduleReserve?t.factory?.orders?.[o]??0:s-Dt(e,t,o)-+(t.factory?.active===o);if(r>0)for(const[c,l]of aa(e,t,o,a).inputs)n[c]+=Math.ceil(r)*l}return t.kind==="Shipyard"&&!t.subFtl?(n.WeaponsSystems+=s,i.foundryKineticShields?n.Deflectors+=Math.max(0,s-Dt(e,t,"EnergyShields")):n.EnergyShields+=s,i.energyBeamAbsorption&&(n.EnergyFieldModules+=s),n.PlasmaModules+=s,i.gateScramblers&&(n.GateScramblers+=s)):t.kind==="Artillery"&&!i.fissileBreachCharges&&e.industrialFactions.includes(t.owner)&&(n.WeaponsSystems=s),n}function qi(e,t,a,i){const s=i.industry;if(!tt(t.kind)&&!t.factory)return 0;const n=Mt(t,s).filter(r=>s.moduleReserve?(t.factory?.orders?.[r]??0)>0:Dt(e,t,r)<s.stockLimit),o=n.reduce((r,c)=>r+(aa(e,t,c,i).inputs.find(([l])=>l===a)?.[1]??0),0);return n.length?o/(n.length*s.cycleSeconds):0}function Wr(e,t,a){const i=Mt(t,a),s=t.factory,n=s?.lastProduct===void 0?0:i.indexOf(s.lastProduct)+1;return[...i.slice(n),...i.slice(0,n)].filter(o=>a.moduleReserve?(s?.orders?.[o]??0)>0:Dt(e,t,o)<a.stockLimit)}function qr(e,t,a){const i=a.industry,s=t.factory??={readyAt:e.time};if(s.active){if(e.time+1e-8<s.readyAt)return;_r(e.yardBatches[t.id]??=[],t.id,s.active,1),We(e.extracted,s.active,1),We(e.metrics.factions[t.owner].produced,s.active,1),s.lastProduct=s.active,delete s.active}if(!(t.kind==="Shipyard"&&pe(e,t.id)?.status==="building"))for(const n of Wr(e,t,i)){const o=s.orders?.[n]??0,{inputs:r}=aa(e,t,n,a);if(r.every(([c,l])=>Dt(e,t,c)>=l-E)){for(const[c,l]of r)At(e,t,c,l);s.orders&&o&&(s.orders[n]=o-1),s.active=n,s.readyAt=e.time+i.cycleSeconds;return}}}function Ul(e){for(const t of e.installations){const a=t.recipeUpgrades,i=a?.order;if(!(!a||!i)){for(const[s,n]of i.price){const o=Math.min(se(i,s),Dt(e,t,s));if(o>E&&At(e,t,s,o)){const r=(i.paid[s]??0)+o;i.paid[s]=n-r<=E?n:r}}i.price.some(([s])=>se(i,s)>E)||(a.learned.push(i.offer),ea(i.offer.output)||(t.factory??={readyAt:e.time}),delete a.order)}}}function Ui(e,t,a,i,s=t){const n=a.equipment;if(!n?.plasma&&At(e,t,"PlasmaModules")&&((a.equipment??={}).plasma=!0),a.kind!=="Capital")return;i.gateScramblers&&!n?.gateScrambler&&At(e,t,"GateScramblers")&&((a.equipment??={}).gateScrambler=!0),!n?.missiles&&At(e,t,"WeaponsSystems")&&((a.equipment??={}).missiles=!0);const o=n?.energyShield!==void 0;if(o&&(!i.energyShieldRefit||n.shieldKind==="energy"))return;let r;if(i.energyBeamAbsorption&&At(e,s,"EnergyFieldModules"))r="energy";else if(!o&&(At(e,t,"EnergyShields")||i.foundryKineticShields&&At(e,t,"Deflectors")))r="kinetic";else return;const c=a.equipment??={};o&&(delete c.shieldHitAt,delete c.shieldFlashAt,delete c.shieldDirection),(i.shieldRepairSeconds||i.energyShieldRefit)&&(c.shieldKind=r),c.energyShield=i.shieldCapacity}function Gl(e,t,a,i){const s=e.installations.filter(r=>(tt(r.kind)||r.factory)&&(!t.moduleReserve||e.industrialFactions.includes(r.owner))),n=new Map,o=ta(i.rulebook);for(const r of e.installations)if(r.kind==="Shipyard"&&!r.subFtl&&e.yardBatches[r.id]?.some(c=>dt(c.resource)&&(c.resource!=="Deflectors"||t.foundryKineticShields))){const c=r.owner+"/"+(t.moduleReserve?r.systemId:r.planetId),l=n.get(c);l?l.push(r):n.set(c,[r])}for(const r of e.ships){if(r.kind!=="Fighter"&&r.kind!=="Capital")continue;const c=r.equipment;if(t.shieldRechargeSeconds&&r.kind==="Capital"&&c?.energyShield!==void 0&&c.energyShield<t.shieldCapacity&&e.time-(c.shieldHitAt??0)>=t.shieldRechargeSeconds&&(c.energyShield=Math.min(t.shieldCapacity,c.energyShield+t.shieldCapacity*a/t.shieldRechargeSeconds)),!!n.size)if(t.moduleReserve){if(!Or(r,e.time))continue;const l=Us(r,e.time),d=l&&n.get(r.owner+"/"+l);if(!d)continue;const h=r.integrity>=o[r.typeId??r.kind].combat.integrity-1e-8?d:d.filter(f=>{const y=!r.journey&&!r.flight&&r.motion.kind==="orbit"&&r.motion.berth.planetId===f.planetId,p=r.kind==="Capital"&&r.stage==="repairing"&&r.repairYardId===f.id&&!r.journey;return y||p}),g=t.energyShieldRefit&&r.kind==="Capital"&&c?.shieldKind!=="energy"&&h.length>1?h.find(f=>Dt(e,f,"EnergyFieldModules")>=1-E):void 0;for(const f of h)Ui(e,f,r,t,g)}else{if(r.journey||r.flight)continue;const l=r.motion.kind==="orbit"?r.motion.berth:r.launchedAt===e.time?r.motion.from:void 0,d=l&&n.get(r.owner+"/"+l.planetId)?.at(-1);d?.systemId===r.systemId&&Ui(e,d,r,t)}}t.moduleReserve&&s.length&&Cr(e,i,s);for(const r of s)qr(e,r,i.rulebook.economy)}const Nl=e=>2*e,_l=()=>({lastProgressAt:0,sequence:0,otherOrders:{},queues:Se(()=>[]),outcomes:[],emplacements:{},effects:[],report:{losses:Se(()=>0),fighterShots:Se(()=>0),damage:Se(()=>0),cannonShots:0,structureHits:0,destroyedYards:0,capitalLosses:0,capitalShots:0}}),jl=e=>e.installations.filter(t=>t.owner!=="player"&&(t.kind==="Shipyard"||!!e.combat.emplacements[t.id])),$l=(e,t=e.systemId)=>e.ships.filter(a=>a.kind==="Fighter"&&a.systemId===t),Ur=(e,t="player")=>t==="player"?e.combat.order:e.combat.otherOrders[t];function Hl(e,t,a){t==="player"?e.combat.order=a:a?e.combat.otherOrders[t]=a:delete e.combat.otherOrders[t]}const E=1e-8,Zt=(e,t)=>`${e}:${t}`;function Gr(e,t,a,i=Ht){if(t.productionCosts){const r=pe(e,a.id);return r&&(r.status==="waiting"||r.status==="building")?{...r.cost}:jo()}const s=e.jobs.some(r=>r.yardId===a.id&&r.kind==="Fighter"&&r.status==="building"),n=Math.max(0,t.fighterCap-as(e,a.id)-Number(s)),o=lt();for(const r of zt(t))o[r]=n*Z(t.fighter.cost,r);if(e.capitalRequests[a.id]&&e.capitalRequests[a.id].count>0)for(const r of zt(t))o[r]+=Z(ta(i)[Ge(i)[a.typeId??a.kind].capitalType].recipe.cost,r)*Math.max(0,Math.min(e.capitalRequests[a.id].count,t.flow?.supplyBufferShips??1/0)-e.jobs.filter(c=>c.yardId===a.id&&c.kind==="Capital"&&c.status==="building").length);for(const r of e.orders)if(r.yardId===a.id&&(r.status==="queued"||r.status==="materials")){const c=Ge(i)[r.typeId??r.kind],l=c?c[r.travelMode]:$o(t,r.kind,r.travelMode==="ftl");for(const d of zt(t))o[d]+=Z(l.cost,d)}return t.artillery?o:{Metals:o.Metals,Volatiles:o.Volatiles}}function Ns(e,t,a,i,s){const n=i.assignment;return!n||n.exportFeeder||n.yardId!==a.id||n.kind==="recover"?!1:n.industryStock?i.owner===a.owner:n.capitalOrderId?n.capitalOrderId===s:n.kind==="trade"||n.fighterStock&&i.owner===a.owner||!t.productionCosts||n.jobId===e.activeJobs[a.id]||rs(t.productionCosts)&&i.mode==="ftl"&&i.owner===a.owner&&a.kind==="Shipyard"}function Nr(e,t,a={...Ht,economy:t},i="hull"){const s=new Map(Po(e).map(o=>{const r=pe(e,o.id),c=t.continuousCapitalSupply&&Qo(t.productionCosts)&&t.flow?Ur(e,o.owner):void 0,l=c?.mode==="ftl"&&(!r||r.kind==="Capital"&&r.offensiveId===c.id)?{id:c.id,activeHull:!!r,recipe:hr(e,o,"Capital",ta(a)[Ge(a)[o.typeId??o.kind].capitalType].recipe,t),inTransit:lt(),remotePending:lt()}:void 0;if(l&&t.capitalCommissioning){const p=l.recipe;l.recipe={...p,cost:{...p.cost,Volatiles:p.cost.Volatiles+_o(t,o,e.time)}}}l&&r?.kind==="Capital"&&o.recipeUpgrades?.learned.some(p=>p.output==="Capital")&&(l.recipe={cost:r.cost,seconds:r.duration});const d=lt(Gr(e,t,o,a)),u=zt(t),h=i==="dispatch"&&!!t.streamLocalFleetSupply&&r?.kind==="Fighter"&&u.every(p=>!d[p]||Z(t.extractionPerSecond,p)>0&&e.installations.some(v=>v.owner===o.owner&&Lt(v.kind)&&Ut(v.kind)===p)),g=h?Math.max(1,t.fighterCap-as(e,o.id)):1;if(g>1)for(const p of u)d[p]*=g;let f=0;if(h&&t.materialDrivenFighters){const p=e.installations.flatMap(m=>m.owner===o.owner&&m.id!==e.independentProducerId&&Lt(m.kind)?[{id:m.id,resource:Ut(m.kind)}]:[]),v=u.filter(m=>d[m]>0).map(m=>{const b=p.filter(M=>M.resource===m),x=b.map(M=>o.fighterSupplySeconds?.[M.id]).filter(M=>M!==void 0),w=x.length?x.reduce((M,R)=>M+R,0)/x.length:0,S=Z(r.cost,m);return{r:m,cost:S,lead:w,hullRate:b.length*Z(t.extractionPerSecond,m)/S}});v.length&&(f=Math.min(...v.map(m=>m.hullRate)));for(const{r:m,cost:b,lead:x}of v)o.lastFighterLossAt!==void 0&&e.time-o.lastFighterLossAt<=x&&(d[m]+=f*b*x*g/t.fighterCap)}const y=lt(t.productionCosts&&r?r.delivered:void 0);for(const p of e.yardBatches[o.id]??[])(!t.productionCosts||rs(t.productionCosts)||p.sourceId===e.independentProducerId)&&(y[p.resource]+=p.amount);return[o.id,{yard:o,total:d,capitalOrder:l,fighterStock:h,fighterFlow:f,repairMaterials:{},available:y,inbound:lt()}]}));if(t.shield)for(const o of e.installations){if(o.kind!=="ShieldGenerator"||Ao(o.owner))continue;const r=lt();for(const l of e.yardBatches[o.id]??[])r[l.resource]+=l.amount;const c=lt();c.Crystals=t.shield.capacity,s.set(o.id,{yard:o,total:c,available:r,inbound:lt(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry&&e.installations.some(o=>tt(o.kind)||o.factory))for(const o of e.installations){if(!tt(o.kind)&&o.kind!=="Shipyard"&&o.kind!=="Artillery"||!e.industrialFactions.includes(o.owner))continue;const r=Br(e,o,t),c=s.get(o.id);if(c){for(const l of ns)c.total[l]=r[l];if(o.factory)for(const l of zt(t))c.total[l]+=r[l]}else s.set(o.id,{yard:o,total:r,available:_s(e,o.id),inbound:lt(),capitalOrder:void 0,fighterStock:!1,fighterFlow:0,repairMaterials:{}})}if(t.industry?.shieldRepairSeconds)for(const o of e.ships){if(o.kind!=="Capital"||!o.repairYardId)continue;const r=s.get(o.repairYardId),c=Gs(o,t.industry);if(!r||r.yard.owner!==o.owner||!c)continue;const l=r.repairMaterials;for(const[d,u]of xs(o.equipment?.shieldKind,t.industry)){const h=c*u;l[d]=(l[d]??0)+h,r.total[d]+=h}}const n=new Map;for(const o of Be(e))if(o.assignment?.kind==="supply"||o.assignment?.kind==="trade"){if(o.systemFreight){for(const c of[...o.systemFreight.pickups??[],...o.systemFreight.deliveries??[]]){const l=s.get(c.yardId);!l||l.yard.owner!==o.owner||(l.inbound[c.resource]+=c.amount,i==="dispatch"&&l.capitalOrder&&(l.capitalOrder.remotePending[c.resource]+=c.amount,o.stage==="outbound"&&(l.capitalOrder.inTransit[c.resource]+=c.amount)))}continue}const r=s.get(o.assignment.yardId);if(!r||(o.assignment.shieldFuel&&(o.stage==="loading"||o.stage==="docking")&&n.set(r.yard.id,(n.get(r.yard.id)??0)+o.assignment.amount),!Ns(e,t,r.yard,o,r.capitalOrder?.id)))continue;if(o.freightLots&&o.owner===r.yard.owner)for(const c of o.freightLots)r.inbound[c.resource]+=c.amount,i==="dispatch"&&r.capitalOrder&&o.assignment.capitalOrderId&&(o.stage==="outbound"&&(r.capitalOrder.inTransit[c.resource]+=c.amount),o.stage!=="unloading"&&(r.capitalOrder.remotePending[c.resource]+=c.amount));r.inbound[o.resource]+=o.assignment.amount,i==="dispatch"&&o.assignment.capitalOrderId&&r.capitalOrder&&(o.stage==="outbound"&&(o.mode==="ftl"||t.streamLocalFleetSupply&&r.capitalOrder.activeHull)&&(r.capitalOrder.inTransit[o.resource]+=o.payload),o.mode==="ftl"&&o.stage!=="unloading"&&(r.capitalOrder.remotePending[o.resource]+=o.assignment.amount))}for(const o of s.values()){if(i==="dispatch"&&o.yard.kind==="ShieldGenerator"&&t.shield){if(o.yard.shield?.standby){o.total.Crystals=0;continue}for(const l of o.yard.shield?.freightReserve??[])o.available[l.resource]+=l.amount;if(Je(t)&&!e.installations.some(l=>l.owner===o.yard.owner&&l.kind==="Harvester"&&st(e,l.systemId,o.yard.systemId,l.owner))){o.total.Crystals=t.shield.capacity*4;continue}const r=o.available.Crystals+o.inbound.Crystals,c=o.yard.shield?.nextSupplyAt;if(c!==void 0){const l=e.time+E>=c?t.shield.capacity/2:0;o.total.Crystals=r+Math.max(0,l-(n.get(o.yard.id)??0))}}if(o.capitalOrder)for(const r of zt(t))if(i==="dispatch"){const c=o.total[r];o.total[r]+=Z(o.capitalOrder.recipe.cost,r)*t.flow.supplyBufferShips,c>0&&(o.total[r]+=Math.min(o.total[r],o.capitalOrder.inTransit[r]))}else o.inbound[r]=Math.min(o.inbound[r],Qt(o,r))}if(t.industry?.recipeUpgrades)for(const o of s.values()){const r=o.yard.recipeUpgrades?.order;if(r)for(const[c]of r.price)o.total[c]+=se(r,c)}return s}const Qt=(e,t)=>Math.max(0,e.total[t]-e.available[t]),$t=(e,t)=>Math.max(0,Qt(e,t)-e.inbound[t]);function _s(e,t){const a=lt();for(const i of e.yardBatches[t]??[])a[i.resource]+=i.amount;return a}function _r(e,t,a,i){const s=e.find(n=>n.sourceId===t&&n.resource===a);s?s.amount+=i:e.push({sourceId:t,resource:a,amount:i})}function jr(e,t,a,i){let s=a;for(const n of e){if(s<=0)break;if(n.resource!==t||i&&n.sourceId!==i)continue;const o=Math.min(n.amount,s);n.amount-=o,s-=o}for(let n=e.length-1;n>=0;n--)e[n].amount<=0&&e.splice(n,1);return a-s}function Kl(e){return e.freightLots?.length?os.filter(t=>e.resource===t&&e.payload>E||e.freightLots.some(a=>a.resource===t&&a.amount>E)):e.payload>E?[e.resource]:[]}function Yl(e,t){return e.kind==="Cargo"?e.payload>E?e.resource:"empty":e.kind==="Capital"?"Capital":t??"kit"}const Ql={...To,...Fo,empty:ni,Capital:ni,kit:"#aab7a9"},$r=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}],Jl=$r.map(e=>{const t=new Kt;t.setAttribute("position",new xt(e.positions,3)),t.setIndex(e.indices),t.computeVertexNormals();const a=t.getAttribute("normal").array;return t.dispose(),{...e,normals:a}}),Xl=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`;export{br as $,zr as A,Tr as B,Xn as C,Jn as D,La as E,Pr as F,_l as G,cl as H,yn as I,Ur as J,Ge as K,zl as L,Fn as M,Gs as N,Tl as O,ql as P,vr as Q,gr as R,Fl as S,mr as T,Dr as U,Vs as V,zn as W,tr as X,xl as Y,ml as Z,sr as _,j as a,Ss as a$,ll as a0,Tn as a1,Lr as a2,Er as a3,sa as a4,Ar as a5,fa as a6,yr as a7,hl as a8,Wn as a9,Rs as aA,Os as aB,bi as aC,Mt as aD,Da as aE,Nr as aF,Ei as aG,qi as aH,Al as aI,Zt as aJ,In as aK,ea as aL,rr as aM,$e as aN,Hl as aO,$l as aP,Ll as aQ,Vl as aR,Ol as aS,El as aT,Nl as aU,kl as aV,Ht as aW,hr as aX,Rn as aY,$t as aZ,je as a_,Yl as aa,Ql as ab,Cl as ac,Sl as ad,Il as ae,Ml as af,Tt as ag,Kl as ah,Rl as ai,pl as aj,nl as ak,rl as al,xn as am,ul as an,En as ao,gn as ap,el as aq,kr as ar,oe as as,Rr as at,se as au,aa as av,_s as aw,Ns as ax,E as ay,Wr as az,B as b,Ir as b0,Pl as b1,wr as b2,Qt as b3,Mr as b4,Sr as b5,Ul as b6,Gl as b7,$n as b8,nr as b9,wl as ba,Qn as bb,Xr as bc,al as bd,il as be,Mn as bf,Xl as bg,Jl as bh,yl as bi,bl as bj,vl as bk,gl as bl,Zr as bm,ol as bn,sl as bo,dl as bp,fl as bq,zs as br,he as bs,jl as bt,xs as bu,tl as bv,Bn as bw,Ea as bx,Zn as by,jn as bz,ha as c,Xt as d,Y as e,Ls as f,Wl as g,_r as h,Or as i,xr as j,Bl as k,Ct as l,ta as m,ia as n,Ms as o,ie as p,qs as q,Dl as r,Us as s,jr as t,X as u,Bs as v,Ue as w,Dt as x,fr as y,At as z};
