import{r as U,h as ee}from"./modelUrl-8IqIUNni.js";import{l as bt,ae as da,af as fa,k as ye,V as I,M as Q,G as He,Q as fe,C as $,i as Pe,F as le,S as q,P as nt,A as Te,c as te,D as wt,_ as ma,ah as Mt,L as Ae,x as Ha,ai as Ka,aj as Qa,J as Ya,v as Za,b as _e,W as pa,a2 as va,a as Xa,ak as ga,al as ya,a6 as St,a8 as Ja,am as es,e as ts,y as as,d as ss}from"./three-B-0aonyI.js";import{ai as is,aj as os,ak as Je,al as ns,k as ae,am as xa,r as de,Y as he,an as ba,ao as Gt,v as wa,a1 as rs,ap as ls,S as Ma,a7 as cs,a2 as Wt,aq as us,z as Ge,W as hs,b as Sa,G as Ut,s as Ke,ar as Ra,as as $t,w as ds,H as fs,at as ms,O as ps,au as vs,av as gs,aw as ys,ax as xs}from"./orbitalAssembly-BP_algMy.js";import{a7 as Re,a0 as J,C as bs,y as ws,X as Rt,T as Ct,z as Ca,a8 as ut,S as Ms,Q as Ss,K as Rs,A as Pa,a9 as Ta,aa as Cs,I as Ps,o as E,l as _,_ as me,n as ue,ab as qt,N as ie,ac as Ht,O as Pt,s as Ts,ad as zs}from"./rules-B_unPnC5.js";import{productionCostsSchema as As,equipmentPricesSchema as Fs}from"./productionCosts-DSvKANwH.js";const pe=48,Ce=24,ve=8,ht=pe*Ce,Fe=256,De=ht*ve/4,za=2048,Kt=Math.ceil((De+2*za)/Fe),Ds=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${Fe},i/${Fe}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${pe}.,${Ce}.)),ivec2(0),ivec2(${pe-1},${Ce-1}));
  return (cell.y*${pe}+cell.x)*${ve/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${ve};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${De}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Is=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${ve};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${De}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${Re},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Ls=`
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
}`;class Os{data=new Float32Array(Fe*Kt*4);next=new Float32Array(this.data.length);scores=new Float32Array(ht*ve);texture=new bt(this.data,Fe,Kt,da,fa);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new ye(1,1)}};a=new I;b=new I;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,a,s,i,o,n,l){const c=this.uniforms.uHasLocalCones.value;if(!o)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,c;const r=l?3:ve;let u=n||this.lastLimit!==r;this.lastLimit=r;for(let g=0;g<s.length;g++){const x=s[g].frame.light.secondary.value;(this.stamps[g]!==x.revision||this.counts[g]!==x.count)&&(u=!0),this.stamps[g]=x.revision,this.counts[g]=x.count}if(!u)return!1;this.count=0,this.next.fill(0,0,ht*ve),this.scores.fill(0);const h=e.projectionMatrix.elements,d=e.matrixWorldInverse,p=.5*h[5]*a,y=.5*pe*h[0],f=.5*Ce*h[5],v=.5*pe*(1-h[8]),m=.5*Ce*(1-h[9]);for(let g=0;g<s.length;g++){if(i[g*4+3]<=0)continue;const{frame:x,position:S}=s[g],T=x.light.secondary.value,P=T.sunRadius,D=i[g*4+1];for(let O=0;O<T.count&&this.count<za;O++){const F=T.bodies[O],z=Math.sqrt(F.range2);this.a.set(F.x+S.x,F.y+S.y,F.z+S.z).applyMatrix4(d);const V=p*F.r/Math.max(e.near,this.a.length()-F.r),A=Q.smoothstep(V,l?.65:.33,l?1.6:1.15);if(!A)continue;const W=Math.min(z+D,F.r*z/Math.max(.001,.28*P-F.r)),j=(P+F.r)/z,G=(F.r+j*W)/Math.sqrt(Math.max(.002,1-j*j)),C=1+W/z;this.b.set(S.x+F.x*C,S.y+F.y*C,S.z+F.z*C).applyMatrix4(d);const B=-this.a.z,L=-this.b.z;if(Math.max(B+F.r,L+G)<e.near)continue;const N=this.a.x/Math.max(e.near,B),Y=this.a.y/Math.max(e.near,B),Z=this.b.x/Math.max(e.near,L),ne=this.b.y/Math.max(e.near,L),H=F.r/Math.max(.001,B-F.r),se=G/Math.max(.001,L-G),re=v+N*y,K=m+Y*f,X=v+Z*y,be=m+ne*f,tt=y*H*(1+Math.abs(N)),at=f*H*(1+Math.abs(Y)),st=y*se*(1+Math.abs(Z)),it=f*se*(1+Math.abs(ne)),At=Math.max(0,Math.floor(Math.min(re-tt,X-st)-.15)),Ft=Math.min(pe-1,Math.floor(Math.max(re+tt,X+st)+.15)),Dt=Math.max(0,Math.floor(Math.min(K-at,be-it)-.15)),It=Math.min(Ce-1,Math.floor(Math.max(K+at,be+it)+.15));if(At>Ft||Dt>It)continue;const Lt=this.count+1,Le=X-re,Oe=be-K,Ua=Math.max(.001,Le*Le+Oe*Oe),Ot=Math.max(tt,at),$a=Math.max(st,it)-Ot,qa=A*Math.min(64,V);let ot=!1;for(let ke=Dt;ke<=It;ke++)for(let Ee=At;Ee<=Ft;Ee++){const kt=Ee+.5-re,Et=ke+.5-K,Be=Q.clamp((kt*Le+Et*Oe)/Ua,0,1),Bt=kt-Be*Le,jt=Et-Be*Oe,Vt=Bt*Bt+jt*jt,Nt=Ot+Be*$a+.95;if(Vt>Nt*Nt)continue;const je=qa/(1+2*Be+Math.max(0,Math.sqrt(Vt)-.7)),ze=(ke*pe+Ee)*ve,_t=ze+r-1;if(!this.next[ze]){this.scores[ze]=je,this.next[ze]=Lt,ot=!0;continue}if(je<=this.scores[_t])continue;let ce=_t;for(;ce>ze&&je>this.scores[ce-1];)this.scores[ce]=this.scores[ce-1],this.next[ce]=this.next[ce-1],ce--;this.scores[ce]=je,this.next[ce]=Lt,ot=!0}if(!ot)continue;const we=4*(De+2*this.count++);this.next[we]=F.x,this.next[we+1]=F.y,this.next[we+2]=F.z,this.next[we+3]=F.r,this.next[we+4]=g,this.next[we+5]=A,this.next[we+6]=W}}const R=this.count>0;if(this.uniforms.uHasLocalCones.value=R,!R)return c;const M=4*(De+2*this.count);let b=M!==this.used||!c;for(let g=0;!b&&g<M;g++)b=this.next[g]!==this.data[g];return b&&(this.data.set(this.next.subarray(0,M)),this.texture.needsUpdate=!0,this.used=M),b}dispose(){this.texture.dispose()}}const Qe=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,Aa=`
precision highp sampler3D;
${is}
#ifdef FILTER_ORBITAL_SHADOWS
${Ds}
#endif
${os}
#ifdef FILTER_ORBITAL_SHADOWS
${Is}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${J}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${J}]; // RGB scattered light and a system-stable density seed
${Qe}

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

uniform vec4 uOrbitLayer[${J}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${J}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${Ls}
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
    for(int p=0;p<${Re};p++) {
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
  for (int i=0; i<${J}; i++) {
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
}`,Ie=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class $i{group=new He;dust;material;haze={value:!0};nearPan=new fe;farPan=new fe;orbitalTransmission=new ye(1,1);constructor(){const e=U(619),a=[],s=[],i=[],o=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:U(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:U(3109)}],n=new fe().setFromAxisAngle(new I(0,0,1),.42),l=new I,c=new $;for(const{count:y,isotropic:f,radius:v,depth:m,sample:R}of o)for(let M=0;M<y;M++){const b=R()*Math.PI*2,g=M<f?R()*2-1:(R()+R()+R()-1.5)*.33,x=Math.sqrt(1-g*g);l.set(Math.cos(b)*x,g,Math.sin(b)*x).multiplyScalar(v+R()*m).applyQuaternion(n),a.push(l.x,l.y,l.z);const S=R();c.setHSL(S<.12?.055+S*.35:.55+S*.15,.09+R()*.23,.62+R()*.3),s.push(c.r,c.g,c.b),i.push(1+R()**3*2.4)}const r=new Pe;r.setAttribute("position",new le(a,3)),r.setAttribute("color",new le(s,3)),r.setAttribute("aSize",new le(i,1)),this.material=new q({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Qe}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new nt(r,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const h=[],d=[];for(let y=0;y<5600;y++){const f=e()*Math.PI*2,v=300+Math.pow(e(),.65)*10800,m=(e()+e()+e()-1.5)*3300;h.push(v*Math.cos(f),m+v*.19*Math.sin(f*2),v*Math.sin(f)),d.push(.45+e()**4*3.8)}const p=new Pe;p.setAttribute("position",new le(h,3)),p.setAttribute("aSize",new le(d,1)),this.dust=new nt(p,new q({transparent:!0,depthWrite:!1,blending:Te,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Qe}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,a){const s=e.getWorldDirection(new I).cross(a),i=s.length();if(i<1e-10)return;s.divideScalar(i);const o=new fe;this.nearPan.premultiply(o.setFromAxisAngle(s,i*.06)).normalize(),this.farPan.premultiply(o.setFromAxisAngle(s,i*.022)).normalize()}update(e,a,s,i,o){const n=4800*Math.tanh(Math.log(Math.max(1,a)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-n).add(e.position),this.haze.value=o,this.material.uniforms.uDensity.value=.72+Math.min(1,a/2500)*.23,this.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uPixelRatio.value=s,this.dust.material.uniforms.uFocal.value=i*s}dispose(){this.group.traverse(e=>{e instanceof nt&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Tt=`
${Aa}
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
}`,dt=`${Tt}
void main(){projectBody(position);}`,ks=`${Tt}
uniform vec3 uMapFrame;
varying vec2 vTerrainUv;
void main() {
  vTerrainUv=vec2(uv.x+uMapFrame.x+uMapFrame.z*(uv.y-.5),.5+(uv.y-.5)*uMapFrame.y);
  projectBody(position);
}`,Qt=`${Tt}
uniform sampler2D uTerrain;
uniform vec3 uMapFrame;
uniform float uRelief;
uniform vec4 uDetailSwitches;
varying vec2 vTerrainUv;
varying vec3 vEast;
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vTerrainUv=vec2(uv.x+uMapFrame.x+uMapFrame.z*(uv.y-.5),.5+(uv.y-.5)*uMapFrame.y);
  // Only spatial frequencies carried by the mesh contribute to its silhouette.
  float h=uDetailSwitches.z*uRelief>0. ? textureLod(uTerrain,vTerrainUv,3.).r : .5;
  projectBody(position*(1.+uRelief*(2.*h-1.)));
}`,Fa=`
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
}`,Da=`
uniform sampler2D uTerrain;
uniform float uWeatherTime;
vec4 gasDeck(vec2 uv, float altitude) {
  float latitude=(uv.y-.5)*3.14159265;
  float jet=sin(12.*latitude+.90*sin(4.*latitude)+altitude*.67);
  vec2 wind=vec2((.061+.049*altitude)*jet*cos(latitude),
                 .0055*sin(5.*latitude+altitude)*cos(latitude));
  float phase=fract(uWeatherTime*.031+.23*altitude);
  uv.x+=uWeatherTime*(.00115-.00225*altitude);
  vec4 a=texture(uTerrain,uv+wind*(phase-.5));
  vec4 b=texture(uTerrain,uv+wind*(fract(phase+.5)-.5));
  return mix(a,b,abs(2.*phase-1.));
}`,Es=`
${Ie}
#define RECEIVER_CULLING
${Je}
${Fa}
${Da}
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
}`,Yt=`
precision highp sampler3D;
${Ie}
#define RECEIVER_CULLING
${Je}
${Fa}
${Da}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uCloudPhase,uSurfaceDetail,uSettled;
${ns}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
uniform vec3 uMapFrame;
uniform vec3 uSkyFill;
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
    ice=.34+.53*aux;
  } else if(uKind==4) {
    liquid=1.-pigment;
    vec3 sea=mix(uBase*.42,mix(uBase*1.5,vec3(.028,.28,.26),.47),aux*aux*aux);
    vec3 verdant=mix(vec3(.08,.16,.065),uAccent*.75,.57+.26*grain.r);
    vec3 land=mix(verdant,vec3(.45,.35,.245),smoothstep(.36,.76,feature));
    land=mix(land,vec3(.84,.86,.81),smoothstep(.69,.93,feature));
    col=mix(sea,land,pigment);
    float polar=smoothstep(.84,.95,abs(p.y)+.025*(grain.r-.5));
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
    slopeMap*=uRelief/.05;
  }
  slopeMap+=(grain-vec2(.5,.65))*(.055+.07*liquid);
  if(uKind==7) slopeMap+=.195*vec2(cos(6.283*aux),sin(6.283*aux));
  vec3 terrainNormal=normalize(n-uDetailSwitches.z*(east*slopeMap.x+north*slopeMap.y));
  vec3 toStar=uStar-vWorld,l=normalize(toStar),v=normalize(cameraPosition-vWorld);
  float mu=clamp(dot(n,v),0.,1.),solar=dot(n,l);
  float slope=dot(terrainNormal,l);
  float lit=0.;
  if(solar>-.16)
    lit=sunlight(vWorld,uStar)*ringTransmission((vWorld-vCenter)/vRadius,l,length(toStar)/vRadius,uStarRadius/length(toStar));
  float direct=pow(max(0.,slope),.73)*smoothstep(-.105,.07,solar)*lit;
  // Airless terrain gets a small exposure floor and a finite stellar terminator.
  float air=clamp(uAtmosphere,0.,1.);
  float limb=max(.001,min(.08,uStarRadius/max(length(toStar),.001)));
  float vacuumDirect=max(0.,slope)*smoothstep(-limb,limb,solar)*lit;
  vec3 light=col*(.004+uSkyFill+uStarlight*1.14*mix(vacuumDirect,direct,air));
  if((liquid>0. || ice>0.) && solar>0. && lit>0.) {
    vec3 h=normalize(v+l);
    float shine=pow(max(dot(terrainNormal,h),0.),mix(120.,280.,liquid));
    float fresnel=.07+.93*pow(1.-max(dot(v,h),0.),5.);
    light+=uStarlight*(liquid*2.5+ice*.64)*shine*(.24+fresnel)*solar*lit;
    if(uKind==3 && uSurfaceDetail>0.) {
      // Snow scatters broadly; the smoother exposed ice shelves reflect the
      // stellar disc in a tight lobe clipped by the fractured edges and shadow.
      float clearIce=(1.-feature)*(.34+.66*(1.-aux));
      vec3 sheet=normalize(mix(n,terrainNormal,.32));
      float reflection=max(0.,dot(sheet,h));
      float broad=.22*pow(reflection,27.);
      float glint=2.65*clearIce*pow(reflection,mix(140.,420.,clearIce));
      light+=uStarlight*mix(vec3(.82,.94,1.),vec3(1.),clearIce)
             *(broad+glint)*(.45+.55*fresnel)*sqrt(solar)*lit*uSurfaceDetail;
    }
  }
  if(uKind>=6 && solar>0. && lit>0.) {
    vec3 h=normalize(v+l);
    float facet=max(0.,dot(terrainNormal,h));
    if(uKind==6) {
      vec3 metal=mix(uBase,uAccent,.37+.50*feature);
      light+=uStarlight*metal*(1.8*pow(facet,19.)+3.8*aux*pow(facet,110.))*lit*solar;
    } else {
      vec3 mineral=mix(vec3(.76,.91,1.),uAccent,.29);
      light+=uStarlight*mineral*(.24*pow(facet,21.)+2.35*pow(facet,185.))*lit*solar;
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
}`,Bs=`
#define RECEIVER_CULLING
${Je}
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
}`,js=`
${Ie}
#define RECEIVER_CULLING
${Je}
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
}`,Vs=`
${Ie}
varying vec4 vGasPath;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uCool;
uniform float uTime, uSeed, uSurfaceWeight, uFocusWeight;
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
  gl_FragColor=vec4(throughGas(light,vGasPath),uSurfaceWeight*uFocusWeight);
  #include <colorspace_fragment>
}`,Ns=`
${Qe}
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
}`,_s=`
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
}`;function Gs(t){const e=U(t),a=[],s=[],i=[],o=[];for(let l=0;l<15;l++){const c=e()*2*Math.PI,r=e()*2-1,u=Math.sqrt(1-r*r),h=new I(u*Math.cos(c),r,u*Math.sin(c)),d=new I().crossVectors(h,Math.abs(r)>.9?new I(1,0,0):new I(0,1,0)).normalize();d.applyAxisAngle(h,e()*2*Math.PI);const p=new I().crossVectors(h,d),y=.045+.24*e()**2,f=.075+.18*e(),v=e()*6.28;for(let m=0;m<3;m++){const R=a.length/3,M=(m-1)*.012,b=g=>{const x=Math.sin(Math.PI*g);return h.clone().addScaledVector(d,(2*g-1)*f).addScaledVector(p,M+x*(.11*Math.sin(v+3.7*g)+.024*Math.sin(v*2+8*g)+M)).normalize().multiplyScalar(.981+(y+M)*x*(.83+.23*Math.sin(v+3.2*g)))};for(let g=0;g<=18;g++){const x=g/18,S=b(x),T=b(x+.001).sub(b(x-.001)).normalize();for(const P of[-1,1])a.push(S.x,S.y,S.z),s.push(T.x,T.y,T.z),i.push(P,x,v+m*.42,m===1?.029:.013);if(g<18){const P=R+2*g;o.push(P,P+1,P+2,P+2,P+1,P+3)}}}}const n=new Pe;return n.setAttribute("position",new le(a,3)),n.setAttribute("aTangent",new le(s,3)),n.setAttribute("aRibbon",new le(i,4)),n.setIndex(o),n}const Ws=`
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
}`,Us=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class qi{group=new He;surface;arcs;halo;color;luminosity;opticalRadius=0;uniforms;constructor(e,a,s,i,o,n,l={value:0},c={value:0}){this.color=o,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.uniforms={uNoise:{value:i},...n,uColor:{value:this.color},uCool:{value:xa(e.temperatureK*.7)},uHalo:{value:new $(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new $(16539961).lerp(new $(8433640),ae(5400,9e3,e.temperatureK))},uTime:c,uSeed:{value:ee(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uLightPhase:l,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uWeight:{value:1},uPlasma:{value:1}};const r={uniforms:this.uniforms};this.surface=new te(a,new q({...r,vertexShader:dt,fragmentShader:Vs,transparent:!0})),this.arcs=new te(Gs(ee(e.id)),new q({...r,vertexShader:Ws,fragmentShader:Us,transparent:!0,side:wt,depthWrite:!1,blending:Te,forceSinglePass:!0})),this.halo=new te(s,new q({...r,vertexShader:Ns,fragmentShader:_s,transparent:!0,depthWrite:!1,blending:Te})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,a,s,i=+(e.mode==="model"),o=2*e.radius/Math.max(e.pixels,1e-6),n=+(e.mode==="model")){if(this.uniforms.uWeight.value=i,this.group.visible=i>0,!this.group.visible)return;const l=e.naturalPixels??e.pixels,c=n*ae(9,26,l),r=Math.min(e.pixels/2,1.04+.53*this.uniforms.uFlux.value)*o;this.opticalRadius=Q.lerp(r,e.radius,c),this.group.scale.setScalar(this.opticalRadius);const u=i*n*ae(10,23,l);this.uniforms.uSurfaceWeight.value=u,this.surface.material.depthWrite=u>.99,this.surface.visible=u>.001,this.surface.rotation.y=a%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=s.plasma&&c>0&&l>25;const h=this.uniforms;h.uPoint.value=1-c,h.uExtent.value=s.bloom?3.2+6.8*(1-c):1.7,h.uPlasma.value=Number(s.plasma),h.uBloom.value=Number(s.bloom),h.uStrength.value=i*n*ae(25,65,l)}get weight(){return this.uniforms.uWeight.value}transmission(e,a,s){const i=this.uniforms;i.uBlurVariance.value=s*s,i.uExtent.value=Math.max(i.uExtent.value,3*s),i.uFocusWeight.value=a,this.surface.material.depthWrite=i.uSurfaceWeight.value*a>.99,i.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const ge=2*Math.PI,ft=5.25;function $s(t,e,a){const s=U(ee(`open-cloud:1:${t}`)),i=[...a],o=s()*ge,n=Math.cos(o),l=Math.sin(o),c=.48+s()*.5;for(;i.length<e;)for(let r=0;;r++){let u,h;if(r<32){const d=s()<.7,p=d?i[Math.floor(s()*i.length)]:[0,0,0],y=s()*ge,f=d?5.5+7*s():(10+e)*Math.sqrt(s()),v=Math.cos(y)*f,m=Math.sin(y)*f*c;u=p[0]+v*n-m*l,h=p[2]+v*l+m*n}else if(e>12){const d=(r-32)%25;u=11*(d%5-2),h=11*(Math.floor(d/5)-2)}else{const d=o+(r-32)*ge/e;u=26*Math.cos(d),h=26*Math.sin(d)}if(!(Math.hypot(u,h)>28&&(e<=12||r<32)||i.some(([d,,p])=>Math.hypot(u-d,h-p)<ft))){i.push([u,.14*(u*n+h*l)+(s()-.5)*4,h]);break}}return i}function qs(t,e){if(e>12)return Hs(t,e);const a=U(ee(`constellation:1:${t}`)),s=6.5+3*a(),i=ge*a(),o=(a()<.5?-1:1)*(.19+.12*a()),n=[ge*a(),ge*a()],l=.8+2.8*a(),c=[[-s,0,0],[s,0,0]],r=e%2?[0,3*(a()-.5),(a()<.5?-1:1)*(3+9*a())]:void 0,u=r?[...c,r]:[...c];function h(v,m,R){for(let M=0;M<9;M++){const b=R?(M/8-.5)*Math.PI:a()<.65?n[v<0?0:1]+(a()-.5)*l:a()*ge,g=R?0:m*(a()-.5)*.28,x=Math.sqrt(m*m-g*g),S=v*(s+x*Math.cos(b)),T=x*Math.sin(b);if(!(v*S<ft/2)&&u.every(([P,,D])=>Math.hypot(S-P,T-D)>=ft))return[S,g,T]}}for(;c.length+(r?1:0)<e;)for(let v=0;v<=24;v++){const m=v===24,R=m?18:c.length===2?5.8+a()*3.8:6+a()*(7+e*.48),M=h(-1,R,m),b=h(1,R,m);if(M&&b){c.push(M,b),u.push(M,b);break}if(m)throw new Error("Not enough space for the constellation.")}r&&c.push(r);const d=Math.cos(o),p=Math.sin(o),y=Math.cos(i),f=Math.sin(i);return c.map(([v,m,R])=>{const M=v*d-m*p;return[M*y-R*f,v*p+m*d,M*f+R*y]})}function Hs(t,e){const a=U(ee(`duel-outer-reach:${t}`)),s=a()*ge,i=6.5+3*a(),o=[[i,0,0],[i+6+2*a(),2*a()-1,2*a()-1]],n=[];for(const h of[7,14,21])for(const d of[-18,-9,9,18])n.push([h+a()-.5,6*a()-3,d+a()-.5]);for(;o.length<Math.floor(e/2);)o.push(n.splice(Math.floor(a()*n.length),1)[0]);const l=[],c=Math.cos(s),r=Math.sin(s),u=(h,d,p)=>[h*c-p*r,d,h*r+p*c];for(const[h,d,p]of o)l.push(u(-h,d,p),u(h,d,p));return e%2&&l.push(u(0,4*a()-2,10*a()-5)),l}const Ks="1.4.0",Qs={systemCount:8,planetsMin:5,planetsMax:8},Hi="PERSEUS-01",Me=["Asterion","Vesper","Cyrene","Solenne","Nacre","Altair","Erebus","Lysara","Orison","Meridian"],Ve=["Talassa","Ilyon","Deneb","Eos","Vela","Arden"],Zt=["Alula","Mizar","Hadar","Capella","Sargas","Sadr","Vega","Mirach"],Xt=["Cinder","Pelagos","Serein","Aureole","Nivalis","Saffron","Obsidian","Thalassa","Ivoire","Caldera","Zephyr","Solace","Rhea","Sable","Halcyon","Sirocco","Cerulea","Ashen","Boreal","Umbra","Opaline","Dune","Cirrus","Glacia","Ember"],Ys={rocky:["#8d999e","#ddd5bd","#b8cbd1"],desert:["#bd6241","#efbf83","#eab175"],volcanic:["#252632","#f47732","#e77c59"],ice:["#96c8d0","#e6e8db","#91d8ea"],ocean:["#0d4672","#728f68","#62cce7"],gas:["#bc8e62","#f4dbaf","#f9d0a0"],metallic:["#726f80","#c7a584","#9c9eac"],crystalline:["#326e78","#a6ead8","#afd3d8"]},Zs={rocky:[["#886f66","#c6afa0","#a79691"],["#56606e","#b2b9c7","#b3cad3"]],desert:[["#b78957","#ecc985","#edc188"],["#945e50","#dcc29b","#df9777"]],volcanic:[["#333247","#fa9345","#d98d68"],["#322c31","#ff7332","#d77b54"]],ice:[["#739cbc","#dae5f4","#95c8ed"],["#75afa7","#e3ece2","#a1ddd6"]],ocean:[["#225869","#849975","#81d1cd"],["#254b70","#818357","#8cbeeb"]],gas:[["#557f96","#c1d5cd","#a5d4df"],["#9c786f","#e6d3b9","#ebc3ad"]],metallic:[["#555968","#d7b78a","#a9abb1"],["#6c5655","#c9ab9b","#bcb0a3"]],crystalline:[["#554577","#d6c6f6","#abb4de"],["#32717e","#aae7e3","#a4d0de"]]},Xs=(t,e)=>e===0?Ys[t]:Zs[t][e-1],Jt=[{spectralClass:"G",massSolar:1.04,radiusSolar:1.1,temperatureK:5870,color:"#ffdfac"},{spectralClass:"A",massSolar:1.9,radiusSolar:1.7,temperatureK:8840,color:"#a8d8ff"},{spectralClass:"K",massSolar:.78,radiusSolar:.82,temperatureK:4650,color:"#ffb98e"},{spectralClass:"F",massSolar:1.3,radiusSolar:1.25,temperatureK:6710,color:"#e5edff"},{spectralClass:"M",massSolar:.46,radiusSolar:.55,temperatureK:3520,color:"#ff9b7e"}];function Ki(t,e=Qs,a="open",s,i){if(!t.trim()||t.length>100)throw new Error("The seed must contain 1 to 100 characters.");const o=bs.parse(e),n=ee(`1.0.0:${t}`),l=U(n),c=[],r=Math.floor(l()*Me.length),u=l()*Math.PI*2,h=["desert","ocean","gas","ice","volcanic","rocky"],d=Array.from({length:o.systemCount},(y,f)=>{const v=`s-${n.toString(36)}-${f}`,m=U(ee(`${v}:world`)),R=f<Me.length?Me[(r+f)%Me.length]:f<Me.length+Ve.length?Ve[(r+f-Me.length)%Ve.length]:Zt[(r+f-Me.length-Ve.length)%Zt.length],M=5.4+m()*2.2,b=i?.[f]??o.planetsMin+Math.floor(m()*(o.planetsMax-o.planetsMin+1)),g={...Jt[(f+Math.floor(n%3))%Jt.length],id:`${v}-star`,name:R},x=U(ee(`${v}:architecture`)),S=Math.floor(x()*3),T=[.24,.63,.37][S]*(1+.57*x()),P=1+Math.floor(x()*(b-1)),D=x();let O=.34+m()*.12;a!=="classic"&&(O=T);const F=Array.from({length:b},(V,A)=>{const W=h[(A+f*2)%h.length],j=U(ee(`${v}:composition:${A}`)),G=j();let C=W;a!=="classic"&&((C==="rocky"||C==="desert")&&G<.42?C="metallic":(C==="ice"||C==="ocean")&&G<.39&&(C="crystalline"));const B=ee(`${v}:surface:${A}`),L=U(B),N=Math.floor(L()*3),[Y,Z,ne]=Xs(C,N);if(A>0){const X=m(),be=S===0?1.34+X*.25:S===1?1.63+X*.24:A===P?2.35:1.43+X*.27;O*=a==="classic"?1.85+X*.25:be}const H=C==="gas"?5+m()*4:C==="rocky"?.45+m()*.45:.8+m()*1.2,se=C==="gas"&&(f%2===0||m()>.3)||C==="ice"&&m()>.8,re=!se&&(C==="rocky"&&L()<.31||C==="volcanic"&&L()<.19||C==="desert"&&A>0&&L()<.14),K=j()*.75+D*.25;return{id:`${v}-p${A}`,name:Xt[(f*5+A+n%5)%Xt.length],kind:C,...a==="classic"?{}:{moonCount:C==="gas"?Math.min(4,Math.floor(K*5.2)):K<.5?0:K<.81?1:2},radiusEarth:H,orbit:{radiusAU:O,periodDays:365.25*Math.sqrt(O**3/g.massSolar),phase:(A*2.39996+m()*.6+u)%(Math.PI*2)},rotationHours:120+m()*500,axialTilt:(m()-.5)*1.2,appearance:{seed:B,color:Y,accent:Z,atmosphereColor:ne,atmosphere:C==="ocean"?.7:C==="gas"?.45:C==="desert"?.22:C==="ice"?.16:0,rings:se?{innerRadius:1.4,outerRadius:2.3+m()*.5,color:f%2?"#91b5c5":"#d8c5a1",opacity:.7+m()*.2}:re?{innerRadius:1.34+L()*.32,outerRadius:2.06+L()*.34,color:C==="rocky"?"#b8b7c1":"#c2a08b",opacity:.52+L()*.21}:null},resources:{Metals:C==="metallic"?77+Math.round(m()*22):C==="crystalline"?40+Math.round(m()*32):C==="gas"?0:Math.round((C==="ice"||C==="ocean"?18:55)+m()*30),Volatiles:C==="metallic"?0:C==="crystalline"?38+Math.round(m()*37):C==="volcanic"||C==="rocky"?m()>.6?12:0:Math.round((C==="desert"?8:62)+m()*28)}}}),z=(f%2?1:-1)*(1.2+m()*2.5);if(f<2){const V=u+f*Math.PI/2;c.push([Math.cos(V)*M,z,Math.sin(V)*M])}return{id:v,name:R,plane:{tilt:(m()-.5)*.55,node:m()*Math.PI*2},star:g,planets:F}}),p=s??(a==="balanced"?qs(t,o.systemCount):$s(t,o.systemCount,c));return ws({schemaVersion:1,generator:{name:"hostile-universe",version:o.systemCount>12?Ks:a==="classic"?"1.2.0":"1.3.0",...o.subFtlFactions==="random"&&{subFtlRandomMin:0}},seed:t,name:"Perseus Reach",config:o,systems:d.map((y,f)=>({...y,position:p[f]}))})}const ea={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},ta={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},aa={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},sa={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function Js(t){const e=t.appearance.seed,a=e%7,s=t.kind==="gas"?a===3?aa:a===2?sa:a===4?ta:ea:t.kind==="ice"?a%3===0?ea:ta:t.kind==="rocky"||a%2===0?sa:aa,i=1024,o=new Uint8Array(i*4),n=e%997/997*Math.PI*2,l=U(e),c=Array.from({length:17},()=>({center:l(),width:.0014+.007*l(),depth:.29+.57*l()})),r=Array.from({length:5},()=>({center:l(),frequency:600+800*l(),strength:.12+.13*l()}));for(let h=0;h<i;h++){const d=(h+.5)/i,p=d+.012*Math.sin(n+d*12)*Math.sin(Math.PI*d);let y=.8+.13*Math.sin(p*97+n+1.5*Math.sin(p*28))+.07*Math.sin(p*411+2.7*Math.sin(p*59+n));for(const{center:g,frequency:x,strength:S}of r){const T=g-p;T>0&&T<.16&&(y+=S*Math.exp(-22*T)*Math.sin(x*T*(1+4*T)))}let f=1;for(const{center:g,width:x,depth:S}of c)f*=1-S*(1-Q.smoothstep(Math.abs(p-g),0,x));let v=0,m=0,R=0,M=0;for(const[g,x,S,T]of s.bands){const P=Math.min(.013,(x-g)*.27),D=S*Q.smoothstep(p,g,g+P)*(1-Q.smoothstep(p,x-P,x));v+=D,m+=D*(T>>16),R+=D*(T>>8&255),M+=D*(T&255)}const b=h*4;if(v>0){const g=.65+.36*y+.08*Math.sin(n+p*39);o[b]=Math.min(255,m/v*g),o[b+1]=Math.min(255,R/v*g),o[b+2]=Math.min(255,M/v*(g+.038*Math.sin(p*49+n))),o[b+3]=Math.round(255*Math.min(1,v*y*f))}}const u=new bt(o,i,1);return u.colorSpace=ma,u.generateMipmaps=!0,u.minFilter=Mt,u.magFilter=Ae,u.needsUpdate=!0,{texture:u,optics:new ye(s.ice,s.dust)}}const We=Math.PI*2,Ia=new I(0,1,0);function ei(t,e){const a=t.appearance.seed,s=de(t),i=Rt(t,e),o=U(a),n=[];let l=Math.max(1,t.appearance.rings?.outerRadius??0);for(let c=0;c<i;c++){const r=ba(a,c),u=1.65+o()*.8,h=.008+.032*o(),d=(l+r+u)/(1-h),p=new fe().setFromEuler(new Ha((o()-.5)*.12,o()*We,t.axialTilt,"ZYX")).multiply(new fe().setFromAxisAngle(Ia,o()*We));n.push({id:t.id+".moon."+(c+1),name:t.name+" "+["I","II","III","IV"][c],radius:s*r,orbit:d,gap:u,inner:n[c-1],plane:p,eccentricity:h,phase:o()*We,period:(t.kind==="gas"?.095:.065)*d**1.5}),l=d*(1+h)+r}return n}function La(t,e){return t.phase+We*(e%t.period/t.period)}function Oa(t,e,a,s){const i=t.settings,o=i.zoom,n=u=>u.radius*he(i.object("Moon",u.id),o),l=a.inner,c=l?Oa(t,e,l,s)*(1+l.eccentricity)+n(l):s*Math.max(1,(e.appearance.rings?.outerRadius??0)*i.factor("naturalRings",t.mix,e.id)),r=s*a.gap*i.factor("moonOrbits",o,a.id);return(c+n(a)+r)/(1-a.eccentricity)}function Qi(t,e,a,s){const i=t.settings,o=de(e)*he(i.object("Planet",e.id),i.zoom),n=Oa(t,e,a,o),l=La(a,i.days("moonOrbit",s,a.id)),c=a.eccentricity;let r=l;for(let u=0;u<2;u++)r-=(r-c*Math.sin(r)-l)/(1-c*Math.cos(r));return new I(n*(Math.cos(r)-c),0,-n*Math.sqrt(1-c*c)*Math.sin(r)).applyQuaternion(a.plane)}function Yi(t,e,a){return t.setFromAxisAngle(Ia,La(e,a)+Math.PI).premultiply(e.plane)}function Zi(t,e,a,s,i){const o=e.light,n=e.orbitRadius(t.id),l=new He,c=new He;l.add(c),a.add(l),c.rotation.z=t.axialTilt;const r=t.appearance.rings,u=r?Js(t):null,h=new ye(r?.innerRadius??0,r?.outerRadius??0),d=1+t.appearance.atmosphere*(t.kind==="desert"?.105:.071),p=new te(i.sphere,new q({vertexShader:Qt,fragmentShader:Yt,transparent:!0,uniforms:{...i.medium,uBase:{value:new $(t.appearance.color)},uAccent:{value:new $(t.appearance.accent)},...o,uReceiver:{value:s},...Gt(),...i.surfaces.uniforms(t.kind,t.appearance.seed),uGrain:{value:i.noise},uFineSurfaceLight:i.fineSurfaceLight,uCloudPhase:i.clouds,uWeatherTime:i.activity,uSurfaceDetail:{value:0},uDetailSwitches:i.detailSwitches,uSkyFill:{value:new $(0,0,0)},uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new I(-Math.sin(t.axialTilt),Math.cos(t.axialTilt),0)},uRingBounds:{value:h},uRingOpacity:{value:r?.opacity??0},uOpacity:{value:1},uAtmosphere:{value:t.appearance.atmosphere},uAtmosphereColor:{value:new $(t.appearance.atmosphereColor)}}}));c.add(p);let y=null;t.kind==="gas"&&(y=new te(i.sphere,new q({vertexShader:ks,fragmentShader:Es,transparent:!0,depthWrite:!1,uniforms:{...p.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),y.scale.setScalar(1.017),y.visible=!1,c.add(y));let f=null;t.appearance.atmosphere>0&&(f=new te(i.sphere,new q({vertexShader:dt,fragmentShader:Bs,transparent:!0,depthWrite:!1,side:Ka,blending:Te,uniforms:{...i.medium,uColor:{value:new $(t.appearance.atmosphereColor)},uShell:{value:d},uCasterMask:p.material.uniforms.uCasterMask,uNearbyCount:p.material.uniforms.uNearbyCount,uNearby:p.material.uniforms.uNearby,...o,uReceiver:{value:s},uOpacity:{value:t.appearance.atmosphere}}})),f.scale.setScalar(d),f.renderOrder=1,c.add(f));let v=null;u&&r&&(v=new te(new Qa(r.innerRadius,r.outerRadius,192),new q({vertexShader:dt,fragmentShader:js,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:wt,uniforms:{...i.medium,uColor:{value:new $(r.color)},...o,uReceiver:{value:-1},uInner:{value:r.innerRadius},uOuter:{value:r.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:p.material.uniforms.uNearbyCount,uNearby:p.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:r.opacity}}})),v.rotation.x=Math.PI/2,v.renderOrder=2,c.add(v));const m=Array.from({length:192},(b,g)=>{const x=g/192*Math.PI*2,S=n;return e.orbitalOffset(Math.cos(x)*S,Math.sin(x)*S)}),R=new Ya(new Pe().setFromPoints(m),new Za({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));a.add(R);const M=ei(t,s).map(b=>{const g=(t.appearance.seed^Math.imul(1+Math.floor(b.phase*937),2654435761))>>>0,x=new q({vertexShader:Qt,fragmentShader:Yt,transparent:!0,uniforms:{...p.material.uniforms,...i.surfaces.uniforms("rocky",g,!0),uSettled:{value:0},uBase:{value:new $("#778492")},uAccent:{value:new $("#c4c6bd")},...Gt(),uRingBounds:{value:new ye},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uOpacity:{value:1}}}),S=new te(i.moonSphere,x);return a.add(S),{data:b,mesh:S}});return{data:t,index:s,moons:M,orbitRadius:n,root:l,tilt:c,surface:p,clouds:y,atmosphere:f,rings:v,orbit:R}}function Xi(t,e,a,s,i,o){t.root.position.copy(a),t.root.scale.setScalar(s),t.surface.rotation.y=wa(t.data,e.spinDays(t.data,i)),t.surface.material.uniforms.uSurfaceDetail.value=1,t.surface.material.uniforms.uOpacity.value=1,t.surface.material.uniforms.uAtmosphere.value=o.atmosphere?t.data.appearance.atmosphere:0,t.atmosphere&&(t.atmosphere.visible=o.atmosphere,t.atmosphere.material.uniforms.uOpacity.value=t.data.appearance.atmosphere),t.clouds&&(t.clouds.visible=o.weather,t.clouds.rotation.y=t.surface.rotation.y,t.clouds.material.uniforms.uOpacity.value=1);const n=t.data.appearance.rings;if(t.rings&&n){const l=e.settings.factor("naturalRings",e.mix,t.data.id);t.rings.visible=o.rings,t.rings.scale.setScalar(l),t.surface.material.uniforms.uRingBounds.value.set(n.innerRadius*l,n.outerRadius*l),t.surface.material.uniforms.uRingOpacity.value=o.rings?n.opacity:0}}function Ji(t){t.surface.material.dispose(),t.clouds?.material.dispose();for(const e of t.moons)e.mesh.material.dispose();t.atmosphere?.material.dispose(),t.orbit.geometry.dispose(),t.orbit.material.dispose(),t.rings?.geometry.dispose(),t.rings?.material.uniforms.uRingMap.value.dispose(),t.rings?.material.dispose()}const ia={Armory:["WeaponsSystems"],Foundry:["Deflectors"],Assembler:["PlasmaModules","EnergyFieldModules","GateScramblers"]},ka=["EnergyShields","PlasmaModules"],Ea=[...ka,"EnergyFieldModules"],ti=[...Ea,"GateScramblers"],Ba=["PlasmaModules"],ai=[...Ba,"EnergyFieldModules"];function eo(t,e){return t!=="Assembler"?ia[t]:e?.foundryKineticShields?e.gateScramblers?ia.Assembler:e.energyBeamAbsorption?ai:Ba:e?.gateScramblers?ti:e?.energyBeamAbsorption?Ea:ka}const si={GateScramblers:["Deflectors","WeaponsSystems","Fissiles"],WeaponsSystems:["Fissiles","Volatiles"],Deflectors:["Metals","Crystals"],EnergyShields:["Deflectors","Fissiles"],EnergyFieldModules:["Deflectors","Crystals"],PlasmaModules:["WeaponsSystems","Crystals"]};function ii(t,e,a){return t?.equipment?.[e]?.[a]??1}const oi=t=>t==="energy"?"EnergyFieldModules":"EnergyShields";function to(t,e){if(e.foundryKineticShields&&t!=="energy")return[["Deflectors",1]];const a=oi(t);return si[a].map(s=>[s,ii(e,a,s)])}const Ye=t=>Math.min(1,Math.max(0,t)),xe=t=>{const e=Ye(t);return e*e*(3-2*e)},ao=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a],rt=(t,e)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function oa(t,e,a,s,i){const o=Math.min(1.5,s*.15);if(!e||a<=0||a>=o)return;const n=i*a*(1-a/o)**3;for(let l=0;l<3;l++)t[l]+=e[l]*n}function na(t,e,a){if(Array.isArray(e))return{center:e,radius:0,angle:0};const s=t.center(e.planetId,a),i=t.scaleAt(e.planetId);return{center:[s[0],e.height*i,s[2]],radius:e.radius*i,angle:e.angle,id:e.planetId}}function ja(t,e,a,s,i){const o=na(t,e,s),n=na(t,a,i),l=n.center[0]-o.center[0],c=n.center[2]-o.center[2],r=Math.hypot(l,c),u=Math.atan2(c,l),h=Math.cos(u),d=Math.sin(u),p=rt(o.angle,u),y=rt(n.angle,u+Math.PI),v=(Math.sign(-d*o.center[0]+h*o.center[2])||1)*(.15+.055*Math.sin(o.angle+.7*n.angle)),m=r-o.radius-n.radius,R=z=>Math.min(.46,Math.max(.055,2.5*z/Math.max(1,r))),M=R(o.radius),b=R(n.radius),g=o.id===n.id,x=z=>[z.center[0]+z.radius*Math.cos(z.angle),z.center[1],z.center[2]+z.radius*Math.sin(z.angle)],S=x(o),T=x(n),P=[0,0,0],D=t.bodies.map(({id:z,radius:V})=>{const A=V*t.scaleAt(z),W=z?t.center(z,s):P,j=z?t.center(z,i):P,G=(ne,H)=>Math.hypot(ne[0]-H[0],ne[2]-H[2])-A,C=Math.max(.02,Math.min(A,.9*G(S,W),.9*G(T,j))),B=A+C,L=(Math.sqrt(B*B+8*A*A)-B)/2,N=Math.sqrt(Math.max(0,A*A-L*L)),Y=r?Ye(((W[0]+j[0])*.5-o.center[0])*h/r+((W[2]+j[2])*.5-o.center[2])*d/r):.5,Z=Math.sign(z===o.id?S[1]:z===n.id?T[1]:S[1]+(T[1]-S[1])*Y)||1;return{id:z,r:A,edge:B,margin:C,tangent:L,height:N,sign:Z}});function O(z,V){for(const{id:A,r:W,edge:j,margin:G,tangent:C,height:B,sign:L}of D){const N=A?t.center(A,V):P,Y=z[0]-N[0],Z=z[2]-N[2],ne=Y*Y+Z*Z;if(ne>=j*j)continue;const H=Math.sqrt(ne),se=H<=C?Math.sqrt(W*W-H*H):B*((j-H)/(j-C))**2,re=L*z[1],K=Math.min(.18,se*.25);if(re>=se+K)continue;const X=Math.max(0,re),be=X<=se-K?se-X:(se+K-X)**2/(4*K);z[1]+=L*(be-Math.min(0,re)*xe((j-H)/G))}return z}function F(z,V){const A=Ye(V);if(g){const B=t.center(o.id,z),L=o.angle+rt(n.angle,o.angle)*A,N=o.radius+(n.radius-o.radius)*A;return[B[0]+N*Math.cos(L),o.center[1]+(n.center[1]-o.center[1])*A,B[2]+N*Math.sin(L)]}const W=o.radius+m*A,j=4*v*m*A*(1-A),G=[o.center[0]+h*W-d*j,o.center[1]+(n.center[1]-o.center[1])*A,o.center[2]+d*W+h*j],C=A<M?o:A>1-b?n:void 0;if(C?.id){const B=1-xe(C===o?A/M:(1-A)/b),L=(C===o?p:y)*B,N=G[0]-C.center[0],Y=G[2]-C.center[2],Z=t.center(C.id,z);G[0]=C.center[0]+N*Math.cos(L)-Y*Math.sin(L)+(Z[0]-C.center[0])*B,G[2]=C.center[2]+N*Math.sin(L)+Y*Math.cos(L)+(Z[2]-C.center[2])*B}return G}return{sample:F,clear:O,span:Math.hypot(l,n.center[1]-o.center[1],c)}}const ni=3;function Va(t,e,a,s){if(!s)return e;for(const{planetId:i,mount:o,radius:n}of s){const l=t.center(i,a),c=t.scaleAt(i),r=(o?.radius??0)*c,u=o?.angle??0,h=l[0]+r*Math.cos(u),d=l[2]+r*Math.sin(u),p=Math.hypot(e[0]-h,e[2]-d),y=(n+ni)*c;if(p>=2*y)continue;const f=l[1]+(o?.height??0)*c,v=y*(1-(p/(2*y))**2)**2,m=Math.min(0,e[1]-f)*xe(p/y-1);e[1]=Math.max(e[1],f+v+m)}return e}const Na=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ri=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Ze=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],_a=t=>Math.hypot(...t),li=t=>Ze(t,1/(_a(t)||1)),so=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],io=(t,e)=>_a(t)>e?Ze(li(t),e):t,oo=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]];function Ne(t,e,a){const s=t.scaleAt(e.planetId);return Na(t.center(e.planetId,a),[s*e.radius*Math.cos(e.angle),s*e.height,s*e.radius*Math.sin(e.angle)])}function ra(t,e,a,s){const o=Ze(ri(t.center(e.planetId,a+.02),t.center(e.planetId,a-.02)),25);return Na(o,Ze(s,t.scaleAt(e.planetId)))}function ci(t,e,a,s,i,o,n){const l=Array.isArray(e),c=l?e:Ne(t,e,s),r=Ne(t,a,i),u=l?o:ra(t,e,s,o),h=ra(t,a,i,n),d=i-s,p=ja(t,a,e,i,s);return y=>{if(y>i)return Ne(t,a,y);if(y<s&&!l)return Ne(t,e,y);const f=Ye((y-s)/d),v=xe(f),m=d*f*(1-f)**2,R=-d*f*f*(1-f),M=[0,0,0];for(let b=0;b<3;b++)M[b]=c[b]+(r[b]-c[b])*v+u[b]*m+h[b]*R;return p.clear(M,y)}}const mt=(t,e,a)=>t+(e-t)*a,ui=(t,e)=>{if(t.kind==="orbit")return{...t.berth,angle:t.berth.angle+(e-t.since)*t.rate};if(t.kind==="transfer")return t.to;const a=xe((e-t.start)/(t.end-t.start)),s=Math.atan2(Math.sin(t.to.angle-t.from.angle),Math.cos(t.to.angle-t.from.angle));return{planetId:t.to.planetId,angle:t.from.angle+s*a,radius:mt(t.from.radius,t.to.radius,a),height:mt(t.from.height,t.to.height,a)}};function no(t,e,a=Ct.idleRate){return{kind:"orbit",berth:{...t},since:e,rate:a}}function ro(t,e,a,s=Ct){const i=Math.abs(Math.atan2(Math.sin(e.angle-t.angle),Math.cos(e.angle-t.angle)));return{kind:"local",from:t,to:e,start:a,end:a+s.dockingSeconds+i*t.radius/(s.cruiseSpeed/2)}}function hi(t,e){return{cruiseSpeed:t.cruiseSpeed*(e?.72:1),dockingSeconds:t.dockingSeconds*(e?.55:1)}}function lo(t,e,a,s,i=hi(t.rulebook.traffic,t.rulebook.economy.parallelFreight).cruiseSpeed,o){let n=2*t.rulebook.traffic.liftSeconds;const l=t.point(e,s);for(let c=0;c<5;c++){const r=t.point(a,s+n);n=2*t.rulebook.traffic.liftSeconds+Math.hypot(l[0]-r[0],l[1]-r[1],l[2]-r[2])/i}return{kind:"transfer",from:e,to:a,start:s,end:s+n,...o}}function Ga(t,e){const a=(o,n)=>{if(!e.avoidLasers?.length)return o;const l=o[1];if(Va(t,o,n,e.avoidLasers),e.gateAperture){const c=Math.min(3,(e.end-e.start)/3),r=e.gateAperture==="to"?1:xe((n-e.start)/c),u=e.gateAperture==="from"?1:xe((e.end-n)/c);o[1]=mt(l,o[1],r*u)}return o};if(e.attackVelocity){const o=ci(t,e.from,e.to,e.start,e.end,e.departureVelocity??[0,0,0],e.attackVelocity);return n=>a(o(n),n)}const s=ja(t,e.from,e.to,e.start,e.end),i=e.end-e.start;return o=>{const n=s.sample(o,xe((o-e.start)/i));return oa(n,e.departureVelocity,o-e.start,i,t.scaleAt(e.from.planetId)),oa(n,e.arrivalVelocity,e.end-o,i,-t.scaleAt(e.to.planetId)),a(s.clear(n,o),o)}}const la=new WeakMap;function di(t,e,a){if(e.kind!=="transfer")return Va(t,t.point(ui(e,a),a),a,e.avoidLasers);let s=la.get(t);s||la.set(t,s=new WeakMap);let i=s.get(e);return i||s.set(e,i=Ga(t,e)),i(a)}function Ue(t,e,a,s,i=!1,o=-1/0){const n=e/(2*s),l=a/(2*s);let c=1/0,r=-1/0,u=1/0,h=-1/0,d=-1/0,p=1/0;for(const[b,g,x]of t)c=Math.min(c,b-n*g),r=Math.max(r,b+n*g),u=Math.min(u,x-l*g),h=Math.max(h,x+l*g),d=Math.max(d,g),p=Math.min(p,g);const y=(c+r)/2,f=(u+h)/2,v=(d+p)/2,m=Math.max(o,(r-c)/(2*n),(h-u)/(2*l),d+(d-p)*.08+1e-5),R=(b,g)=>{const x=t.map(([T,P,D])=>[(T-b)*s/(m-P),(D-g)*s/(m-P)]);let S=1/0;for(let T=1;T<x.length;T++)for(let P=0;P<T;P++){const D=x[T][0]-x[P][0],O=x[T][1]-x[P][1];S=Math.min(S,D*D+O*O)}return Math.sqrt(S)},M={center:[y,v,f],distance:m-v,gap:R(y,f)};if(i){const b=Math.max(0,n*m-(r-c)/2),g=Math.max(0,l*m-(h-u)/2);for(const x of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const S=y+x*b,T=f+x*g,P=R(S,T);P>M.gap+1&&(M.center=[S,v,T],M.gap=P)}}return M}const ca=2*Math.PI,fi=3,mi=2;function pi(t){const e=ca*t(),a=ca*t(),s=2*t()-1,i=Math.sqrt(1-s*s),o=Math.sin(e),n=Math.cos(e),l=Math.sin(a),c=Math.cos(a);return[[n*c-s*o*l,i*l,-o*c-s*n*l],[i*o,s,i*n],[n*l+s*o*c,-i*c,-o*l+s*n*c]]}function oe(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}const pt=[[1,0,0],[0,1,0],[0,0,1]];function vi(t){return Math.min(Ue(t,760,570,1e3).gap,Ue(t,750,505,1120).gap,Ue(t,670,560,840).gap)}function vt(t,e,a=!0){const s=U(ee("chart-planes/"+e)),i=[];for(let r=1;r<t.length;r++){const u=t[r];for(let h=0;h<r;h++){const d=t[h];i.push([u[0]-d[0],u[1]-d[1],u[2]-d[2]])}}i.sort((r,u)=>oe(r,r)-oe(u,u));let o=-1,n;const l=r=>{if(a&&!i.every(d=>{const p=oe(d,r[0]),y=oe(d,r[1]),f=oe(d,r[2]);return p*p+f*f>=fi**2&&y*y+Math.min(p*p,f*f)>=mi**2}))return;const u=t.map(d=>[oe(d,r[0]),oe(d,r[1]),oe(d,r[2])]),h=vi(u);h>o&&(o=h,n=r)};l(pt);const c=t.length<=12?512:4096;for(let r=0;r<8192&&(r<c||!n);r++)l(pi(s));for(const r of[.16,.08,.04,.02,.01])for(let u=0;n&&u<8;u++){const h=o;for(let d=0;d<3;d++)for(const p of[-1,1]){const y=(d+1)%3,f=(d+2)%3,v=n[y],m=n[f],R=Math.cos(r),M=p*Math.sin(r),b=[...n];b[y]=v.map((g,x)=>g*R+m[x]*M),b[f]=m.map((g,x)=>g*R-v[x]*M),l(b)}if(o===h)break}return n}function co(t,e){const a=vt(t,e);return a&&t.map(s=>[oe(s,a[0]),oe(s,a[1]),oe(s,a[2])])}function uo(t){return ae(22,110,t)}function ho(t){return 30*(t/.1)**.75}const fo=t=>1-.64*t;function gi(t,e){return{visibility:ae(Math.max(30,.045*e),Math.max(90,.12*e),t),detail:ae(.5,1.1,t/e)}}const yi=new I(0,1,0);class zt{profile=rs();time=new ls;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const a=(s,i,o)=>{this.smallestRadius[s]=Math.min(this.smallestRadius[s],o),this.bodyReferences.set(this.subject(s,i),{family:s,radius:o})};for(const s of e)s.planets.forEach((i,o)=>{const n=de(i);a("Planet",i.id,n);for(let l=0;l<Rt(i,o);l++)a("Moon",i.id+".moon."+(l+1),n*ba(i.appearance.seed,l))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:a}=this.profile.objects;let s=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(a.near,a.far));for(const i in this.profile.overrides){const o=this.bodyReferences.get(i),n=this.profile.overrides[i].object;if(!o||!n)continue;const l=this.profile.objects[o.family];s=Math.min(s,o.radius*Math.min(n.near??l.near,n.far??l.far))}this.bodyLimit=s,this.shipScale=Math.min(1,1.9*s/Ma.Capital)}subject(e,a){return"view/"+this.namespace+"/"+e+"/"+a}object(e,a){const s=this.profile.objects[e],i=a&&this.profile.overrides[this.subject(e,a)]?.object,o=i?{...s,...i}:s,n=cs(e,o.fallback);return n===o.fallback?o:{...o,fallback:n}}days(e,a,s){const i=this.time.hasIndividualClocks?this.subject(Wt[e],s):void 0;return this.time.sample(e,a,i)/us[e]}prepare(e,a,s){this.zoom=Ge(a),this.updateShipScale(),this.orbitalSpread=1-ae(Math.log(26),Math.log(320),Math.log(Math.max(1,a))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,s)}factor(e,a=this.zoom,s){const i=this.profile.curves[e],o=Wt[e],n=o&&s&&this.profile.overrides[this.subject(o,s)]?.curves?.[e];return he(n?{...i,...n}:i,a)}}class mo extends zt{constructor(e){super(),this.main=e,this.profile=e.profile,this.namespace=e.namespace}main;object(e,a){const s=super.object(e,a);return{...s,far:s.near,minimum:0,threshold:0,fallback:"model"}}days(e,a,s){return this.main.days(e,a,s)}}function lt(t,e,a){const s=e.matrixWorldInverse.elements,i=-(s[2]*t.x+s[6]*t.y+s[10]*t.z+s[14]);return 2*Math.max(e.near,i)/(Math.max(1,a)*e.projectionMatrix.elements[5])}class xi{constructor(e,a=new zt){this.space=e,this.settings=a,this.orbitalRotation=new fe().setFromAxisAngle(yi,e.system.plane.node),this.light=hs(this.origin,xa(e.system.star.temperatureK)),this.baseOrbits=Sa(e.system);for(const s of e.system.planets)this.orbitSamples.set(s.id,{planet:s,day:NaN,x:0,z:0});e.system.planets.forEach((s,i)=>this.moons.set(s.id,Array.from({length:Rt(s,i)},(o,n)=>s.id+".moon."+(n+1)))),this.flightFrame={bodies:e.bodies,center:(s,i)=>{const o=this.orbitBearing(s,i*e.daysPerSecond),n=this.orbitRadius(s);return[o.x*n,0,o.z*n]},scaleAt:s=>s?this.attachmentScale(s):he(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new I;orbitalRotation;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(Ut*this.settings.interstellarScale)}surveyCenter(){return new I(...this.space.system.position).multiplyScalar(Ut*this.settings.factor("systems",1))}updateCamera(e,a){this.camera=e,this.height=a,this.updateOrigin(),this.mix=Ge(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,a=this.surveyRadius/Math.cos(Math.PI/e),s=Math.max(Ke(this.space.system),...this.space.system.planets.map(i=>{const o=this.settings.object("Planet",i.id),n=Math.max(this.settings.factor("naturalRings",0,i.id),this.settings.factor("naturalRings",1,i.id));return de(i)*Math.max(o.near,o.far)*Math.max(1,(i.appearance.rings?.outerRadius??0)*n)}));this.surveyBounds.length=0;for(let i=0;i<e;i++){const o=2*Math.PI*i/e;this.surveyBounds.push({offset:this.orbitalOffset(a*Math.cos(o),a*Math.sin(o)).toArray(),radius:s})}}placeOrbits(e,a){const s=(r,u)=>a===void 0?Math.max(this.settings.factor(r,0,u),this.settings.factor(r,1,u)):this.settings.factor(r,a,u),i=(r,u)=>{const h=this.settings.object(r,u);return a===void 0?Math.max(h.near,h.far):he(h,a)};let n=Ke(this.space.system)*i("Star",this.space.system.star.id),l=0,c=0;for(const r of this.space.system.planets){const u=s("orbits",r.id),h=s("naturalRings",r.id);l===0&&(n+=8*u);const d=i("Planet",r.id),p=de(r)*d*Math.max(1,(r.appearance.rings?.outerRadius??0)*h),y=r.orbit.radiusAU,f=48*Math.log2(1+1.8*y)+210*y*e,v=Math.max(c+(f-l)*u,n+p+5*u);c=v,l=f,a!==void 0&&(this.orbits.set(r.id,v),this.planetScales.set(r.id,d),this.attachments.set(r.id,d),this.boundaryScale=v/this.baseOrbits.get(r.id)),n=v+p}return n}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?lt(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return gi(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:a,visibility:s}=this.localTraffic,i=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-a)*s*(1-ae(1,2,i))}orbitBearing(e,a){const s=this.orbitSamples.get(e),i=this.settings.days("planetOrbit",a,e);if(i!==s.day){const o=s.planet,n=Ra(o,i*Math.min(1,o.orbit.periodDays/40));s.day=i,s.x=Math.cos(n),s.z=Math.sin(n)}return s}centerDays(e,a){const s=this.orbitBearing(e,a),i=this.orbitRadius(e);return new I(s.x*i,0,s.z*i)}center(e,a){return this.centerDays(e,a*this.space.daysPerSecond)}spinDays(e,a){return this.settings.days("planetSpin",a,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,a){return new I(e,0,a).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,a,s,i,o){const n=this.camera?lt(s,this.camera,this.height):.01,l=this.camera?Ge(this.camera.position.distanceTo(s)):this.mix,c=Object.hasOwn(Ma,e),r=c?a*this.settings.shipScale:a,u=this.settings.object(e,i);return o&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")&&(o={detail:o.detail,visibility:1,resolveHull:!0}),$t(u,r,l,n,o,c)}sizePlanet(e,a){const s=this.look("Planet",de(e),a,e.id),i=s.radius/de(e);return this.planetScales.set(e.id,i),this.attachments.set(e.id,i),s}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,a,s,i=!1,o=0,n=Ca(a,i),l=!1,c){const r=this.space.planet(e),u=this.planetScale(e),h=this.space.ringRadius(e),d=Math.max(1.15,(r.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),p=(de(r)*d+.15)*u,y=Math.max(p,h*u),f=y*(l?ps:1);this.attachments.set(e,y/h);const v=wa(r,this.spinDays(r,o*this.space.daysPerSecond))+ds(r,a),m=Math.cos(r.axialTilt),R=Math.sin(r.axialTilt),M=new I,b=new I,g=new I;let x=0,S=1/0;for(let C=0;C<n;C++){const B=v-vs(C),L=f*Math.cos(B);if(a==="Gate"?b.copy(fs(h,c)).multiplyScalar(y/h).applyQuaternion(this.orbitalRotation).add(s):b.set(L*m,L*R,-f*Math.sin(B)).add(s),!this.camera){M.copy(b);break}g.copy(b).project(this.camera);const N=Math.abs(g.z)>1?1/0:Math.max(Math.abs(g.x),Math.abs(g.y));if((C===0||N<S)&&(S=N,x=C,M.copy(b)),N<=1)break}const T=this.camera?Ge(this.camera.position.distanceTo(M)):this.mix,P=this.settings.object(a,e);let D=Math.min(1,he(P,T),he(this.settings.object("Planet",e),T),he(this.settings.object("Moon"),T));for(const C of this.moons.get(e)??[])D=Math.min(D,he(this.settings.object("Moon",C),T));const F=Math.min(ms(r)*D,this.settings.smallestDisplayedBodyRadius)*gs(a,i),z=this.camera?lt(M,this.camera,this.height):.01,V=Math.max(28,2*P.minimum),A=ae(V,V*2,f/z),W=Math.min(P.threshold,Math.max(3,P.threshold*.25)),j=P.fallback==="icon"||P.fallback==="light"?P.threshold+(W-P.threshold)*A:P.threshold;return{look:$t({...P,near:1,far:1,threshold:j},F,T,z,void 0,!0),world:M,sector:x,scale:f/h,moduleScale:F/f,physicalRadius:F}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,a,s){const i=this.space.center(a,s),o=this.space.ringRadius(a),n=this.space.rulebook.combat.capital.range,l=Math.hypot(e[0]-i[0],e[1]-i[1],e[2]-i[2]),c=ae(o+n,o+3*n,l);if(c>=1)return this.combatPoint(e,s);const r=this.near(e,a,s);return c>0?r.lerp(this.combatPoint(e,s),c):r}combatPoint(e,a){const s=this.space.system.planets;if(!s.length)return new I(...e);const i=s.map(c=>{const r=this.space.center(c.id,a);return Math.hypot(e[0]-r[0],e[1]-r[1],e[2]-r[2])}),o=Math.max(1e-6,Math.min(...i)),n=new I;let l=0;for(let c=0;c<s.length;c++){const r=1-ae(1,1.8,i[c]/o);r&&(n.addScaledVector(this.near(e,s[c].id,a),r),l+=r)}return n.multiplyScalar(1/l)}near(e,a,s){const i=this.space.center(a,s);return new I(e[0]-i[0],e[1]-i[1],e[2]-i[2]).multiplyScalar(this.attachmentScale(a)).add(this.center(a,s))}eventPoint(e,a){let s=this.eventPoints.get(e);if(!s||s.time!==a){const i=this.closestPlanet(e,a);s={time:a,planet:i,bearing:this.center(i,a).normalize(),offset:new I(...e).sub(new I(...this.space.center(i,a)))},this.eventPoints.set(e,s)}return s.bearing.clone().multiplyScalar(this.orbitRadius(s.planet)).addScaledVector(s.offset,this.attachmentScale(s.planet))}motionSampler(e){if(e.kind!=="transfer")return s=>this.near(di(this.space,e,s),e.kind==="orbit"?e.berth.planetId:e.to.planetId,s);const a=Ga(this.flightFrame,e);return s=>new I(...a(s))}motion(e,a){return this.motionSampler(e)(a)}closestPlanet(e,a){let s=this.space.system.planets[0],i=1/0;for(const o of this.space.system.planets){const n=this.space.center(o.id,a),l=Math.hypot(e[0]-n[0],e[2]-n[2]);l<i&&(s=o,i=l)}return s.id}}class po{constructor(e,a=new zt){this.galaxy=e,this.settings=a;const s=/^1\.[0-6]\.\d+-strategic\d+$/.test(e.world.generator.version),i=e.world.systems.map(n=>n.position),o=s?vt(i,e.world.seed)??vt(i,e.world.seed,!1)??pt:pt;this.chartRight=new I(...o[0]),this.chartUp=new I(...o[1]),this.chartDown=new I(...o[2]),this.chartRotation=new fe().setFromRotationMatrix(new _e().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),a.namespace=JSON.stringify([e.world.systems[0].id,e.world.seed]),a.setShipReferences(e.world.systems),this.systems=new Map([...e.systems].map(([n,l])=>[n,new xi(l,a)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new I;galaxyBounds=[];fitChart=(e,a,s)=>{if(this.framed?.width===e&&this.framed.height===a&&this.framed.focal===s)return this.framed.view;let i=-1/0;const o=[...this.systems.values()].map(v=>{const m=v.surveyCenter(),R=m.dot(this.chartUp);return i=Math.max(i,R+v.surveyRadius*s/50),[m.dot(this.chartRight),R,m.dot(this.chartDown)]}),n=Math.min(50,Math.min(e,a)*.13),l=o.length>6,c=Ue(o,Math.max(1,e-2*n),Math.max(1,a-2*n),s,l,l?i:-1/0),[r,u,h]=c.center,d=this.chartRight.clone().multiplyScalar(r).addScaledVector(this.chartUp,u).addScaledVector(this.chartDown,h),p=Math.min(16,Math.max(10,c.gap-42)),y=l&&c.gap>=12?Math.max(5,(c.gap-p)/2):1/0,f={center:d.toArray(),rotation:this.chartRotation,distance:c.distance,ringRadius:y};return this.framed={width:e,height:a,focal:s,view:f},f};measureFraming(){this.framed=void 0;const e=new I(1/0,1/0,1/0),a=new I(-1/0,-1/0,-1/0),s=[...this.systems.values()].map(i=>{i.measureSurvey();const o=i.surveyCenter();return e.min(o.clone().addScalar(-i.surveyRadius)),a.max(o.clone().addScalar(i.surveyRadius)),{center:o,radius:i.surveyRadius}});this.galaxyCenter.addVectors(e,a).multiplyScalar(.5),this.galaxyBounds.length=0;for(const i of s)this.galaxyBounds.push({offset:i.center.sub(this.galaxyCenter).toArray(),radius:i.radius})}system(e){return this.systems.get(e)}captureMapPoint(e,a){return this.mapPointAnchor(e,a).project}systemAtMapPoint(e,a){return this.mapPointAnchor(e,a).systemId}mapPointAnchor(e,a){const s=e.clone().divideScalar(this.settings.interstellarScale);let i,o=l=>l.copy(s).multiplyScalar(this.settings.interstellarScale),n=1/0;for(const l of this.systems.values()){const c=e.clone().sub(l.origin),r=c.lengthSq(),u=l.outerOrbitRadius**2;if(!(r>4*u)){r<=u&&r<n&&(n=r,i=l.space.system.id,o=h=>h.copy(l.origin).add(c));for(const h of l.space.system.planets){const d=l.centerDays(h.id,a).applyQuaternion(l.orbitalRotation),p=c.distanceToSquared(d);if(p>u||p>=n)continue;n=p,i=l.space.system.id;const y=c.clone().sub(d),f=d.normalize();o=v=>v.copy(l.origin).addScaledVector(f,l.orbitRadius(h.id)).add(y)}}}return{systemId:i,project:o}}prepare(e,a,s){this.settings.prepare(e,a,s);for(const i of this.systems.values())i.updateOrigin()}updateCamera(e,a){for(const s of this.systems.values())s.updateCamera(e,a)}}const bi=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,wi=`
#define FILTER_ORBITAL_SHADOWS
${Aa}
${Ie}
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
}`;class vo{scene=new pa;medium;triangle=new Pe;gas;target=new va(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:ma,minFilter:Ae,magFilter:Ae});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new _e;lastProjection=new _e;shadowTiles=new Os;warming=!1;lastTarget;layers=new Float32Array(4*J);casters=new Float32Array(4*Re*J);casterTexture=new bt(this.casters,Re,J,da,fa);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*J);dirty=!0;black=new $(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(J)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*J)},uGasRadiance:{value:new Float32Array(4*J)}},this.gas=new q({vertexShader:bi,fragmentShader:wi,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new _e},uReach:{value:6e4},uDustLanes:{value:!0},uDetonation:{value:new Xa(0,0,0,0)},uFlashTint:{value:new $(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new le([-1,-1,0,3,-1,0,-1,3,0],3));const a=new te(this.triangle,this.gas);a.frustumCulled=!1,this.scene.add(a)}setDetonation(e,a){const s=this.gas.uniforms.uFlashTint.value;a&&!s.equals(a)&&(s.copy(a),this.dirty=!0);const i=this.gas.uniforms.uDetonation.value;e&&!i.equals(e)?(i.copy(e),this.dirty=!0):!e&&i.w>0&&(i.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:a,frame:s})=>({position:a,frame:s,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:a,star:s},i)=>{const o=s.luminosity,n=540*Q.clamp(o**.32,.5,2.3),l=4*i;this.medium.uGasStars.value[l+3]=1/n;const{r:c,g:r,b:u}=s.color,h=.0057*Q.clamp(o**.18,.62,1.65),d=ee(a.id)/2**32;this.medium.uGasRadiance.value.set([h*c**1.65,h*r**1.65,h*u**1.65,d],l)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,a,s){const i=e.matrixWorld.elements,o=.5*a*e.projectionMatrix.elements[5];let n=!1;for(let l=0;l<this.stars.length;l++){const{frame:c,position:r}=this.stars[l],u=c.light,h=c.space.system.planets.length,d=i[12]-r.x,p=i[13]-r.y,y=i[14]-r.z,f=Math.max(e.near,Math.hypot(d,p,y)),v=d*i[8]+p*i[9]+y*i[10],m=u.uStarRadius.value,R=c.outerOrbitRadius*1.8+4*m;let M=0;if(v+R>e.near&&c.hazeTransmission>.001)for(let D=0;D<h;D++){const O=u.uPlanets.value[D];if(O.w<=0)continue;const F=Math.max(e.near,Math.hypot(O.x-i[12],O.y-i[13],O.z-i[14]));M=Math.max(M,2*o*O.w/F)}const b=2*o*c.outerOrbitRadius/f,x=(.22+.78*Q.smoothstep(Math.abs(p)/f,.025,.4))*Q.smoothstep(M,.65,3.5)*Q.smoothstep(b,10,37),S=c.settings.orbitalSpread**2*Q.smoothstep(M,4,14),T=Math.max(S,x),P=4*l;if(this.store(this.layers,P+3,T),!!T&&(n=!0,this.store(this.medium.uOrbitFill.value,l,.34+.66*S/T),this.store(this.layers,P,m),this.store(this.layers,P+1,R),this.store(this.layers,P+2,Math.max(.3,m*.22)),!!s))for(let D=0;D<Re;D++){const O=u.uPlanets.value[D],F=4*(Re*l+D);this.store(this.casters,F+3,D<h?O.w:0),!(D>=h||!O.w)&&(this.store(this.casters,F,O.x-r.x),this.store(this.casters,F+1,O.y-r.y),this.store(this.casters,F+2,O.z-r.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),n}store(e,a,s){const i=Math.fround(s);e[a]!==i&&(e[a]=i,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,a,s,i,o,n=!1,{width:l,height:c}=e.domElement){if(!i)return this.black;const r=this.updateOrbitalLight(a,c,o),u=o&&r,h=u||o&&this.warming,d=h?this.shadowTargets[s?1:0]:this.target,p=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),f=Math.min(1,(h?s?480:320:p)/Math.max(l,c)),v=Math.max(1,Math.round(l*f)),m=Math.max(1,Math.round(c*f));(d!==this.lastTarget||d.width!==v||d.height!==m)&&(d.setSize(v,m),this.lastTarget=d,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(v,m);const R=!this.lastView.equals(a.matrixWorld)||!this.lastProjection.equals(a.projectionMatrix);this.shadowTiles.update(a,c,this.stars,this.layers,u,this.dirty||R,n)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const M=this.medium.uGasStars.value,b=a.matrixWorld.elements;for(let x=0;x<this.stars.length;x++){const S=this.stars[x],T=S.position,P=4*x,D=M[P+3];if(S.transmission!==S.frame.hazeTransmission){S.transmission=S.frame.hazeTransmission;for(let V=P;V<P+3;V++)this.medium.uGasRadiance.value[V]=this.fullRadiance[V]*S.transmission;this.dirty=!0}const O=Math.fround((T.x-b[12])*D),F=Math.fround((T.y-b[13])*D),z=Math.fround((T.z-b[14])*D);M[P]===O&&M[P+1]===F&&M[P+2]===z||(M[P]=O,M[P+1]=F,M[P+2]=z,this.dirty=!0)}const g=e.getRenderTarget();return(this.dirty||R)&&(this.gas.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.gas.uniforms.uReach.value=a.far,this.gas.uniforms.uDustTexelAngle.value=2/(m*a.projectionMatrix.elements[5]),this.lastView.copy(a.matrixWorld),this.lastProjection.copy(a.projectionMatrix),d.scissorTest&&d.scissor.set(0,0,1,1),e.setRenderTarget(d),e.render(this.scene,a),this.dirty=!1),e.setRenderTarget(g),d.texture}prepare(e,a){const s=[this.target,...this.shadowTargets];this.warming=!0;for(const i of s)i.scissorTest=!0;try{this.background(e,a,!1,!0,!1),this.background(e,a,!1,!0,!0),this.background(e,a,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const i of s)i.scissorTest=!1,i.scissor.set(0,0,i.width,i.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const ct=["rocky","desert","volcanic","ice","ocean","gas","metallic","crystalline"],Mi=[.06,.045,.059,.035,.029,0,.05,.062],Si=`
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
  float h=.46, pigment=plate, feature=0., secondary=fine;

  if(uKind==0) {
    vec3 c=craterField(p+offset,3.8,2.3)+.56*craterField(p+offset.zxy,8.9,9.8)
          +.25*craterField(p+offset.yxz,18.4,5.1);
    float maria=smoothstep(.48,.72,plate+.12*(warp.y-.5));
    h=.35+.26*plate+.23*spine*(1.-.68*maria)+.12*(fine-.5)-.25*c.x+.32*c.y;
    pigment=clamp(.25+.58*spine+.22*fine-.43*maria,0.,1.);
    feature=clamp(c.y+.62*c.z,0.,1.); secondary=maria;
  } else if(uKind==1) {
    float shelf=smoothstep(.39,.57,plate+.10*(folds-.5));
    float channels=1.-smoothstep(.008,.055,abs(folds-.48));
    float escarpment=smoothstep(.42,.57,plate);
    float dunes=.5+.5*sin(118.*p.y+28.*warp.x+15.*plate+2.8*sin(17.*p.x));
    h=.25+.32*escarpment+.19*spine*shelf-.15*channels*shelf+.10*dunes*(1.-.62*shelf);
    pigment=.16+.57*shelf+.22*fine; feature=channels*shelf; secondary=dunes;
  } else if(uKind==2) {
    float seam=abs(folds-.51+.09*(fine-.5));
    float molten=(1.-smoothstep(.009,.044,seam))*smoothstep(.38,.61,plate);
    float flow=(1.-smoothstep(.035,.12,seam))*smoothstep(.32,.69,plate);
    float shield=pow(smoothstep(.36,.76,plate),2.);
    h=.29+.28*shield+.27*spine+.18*(fine-.5)-.27*flow;
    pigment=.15+.69*shield+.14*fine; feature=molten; secondary=flow;
  } else if(uKind==3) {
    vec3 fault=abs(vec3(folds,heightNoise(land.yzx*2.85+.32),plate)-vec3(.53,.49,.5));
    float seam=1.-smoothstep(.006,.036,min(fault.x,1.4*fault.y));
    float shelf=smoothstep(.43,.62,plate+.10*(fine-.5));
    h=.27+.25*shelf+.19*spine+.12*fine-.19*seam;
    pigment=.15+.51*shelf+.26*warp.y; feature=seam; secondary=spine;
  } else if(uKind==4) {
    float continent=plate+.10*(folds-.5);
    float ground=smoothstep(.484,.512,continent);
    float mountain=smoothstep(.50,.65,continent)*pow(ridge(folds),4.);
    h=.27+ground*(.07+.26*smoothstep(.5,.68,continent)+.47*mountain);
    pigment=ground; feature=clamp(.25+.41*mountain+.31*fine,0.,1.);
    secondary=smoothstep(.30,.51,continent);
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
    h=.5; pigment=clamp(.13+.56*bands+.25*eddy+.08*sin(104.*y),0.,1.);
    feature=clamp(vortex*.65+wall*.4,0.,1.);
    secondary=.48+.21*sin(y*156.+grain*4.2)+.31*(eddy-.5)+.20*wall;
  } else if(uKind==6) {
    // Long interleaved ore beds, broken by reduced impact basins and their rims.
    float strike=dot(p,normalize(vec3(.72,.38,-.59)))+.34*plate+.13*folds;
    float lamina=.5+.5*sin(83.*strike+5.*plate);
    vec3 crater=craterField(p+offset,3.9,7.6)+.57*craterField(p+offset.zxy,9.1,3.8);
    float vein=1.-smoothstep(.006,.046,abs(folds-.52+.10*(fine-.5)));
    h=.37+.24*plate+.11*spine+.037*lamina-.23*crater.x+.21*crater.y;
    pigment=.16+.47*plate+.28*lamina; feature=vein;
    secondary=clamp(.20+.55*folds+.28*lamina-.45*crater.x,0.,1.);
  } else {
    vec3 parcel=p*6.2+offset+vec3(warp.x,broad.x,warp.y)*.33;
    vec4 prism=crystalField(parcel);
    float exposure=smoothstep(.35,.61,plate+.12*(folds-.5));
    float tip=clamp(1.-1.45*prism.x,0.,1.);
    float boundary=1.-smoothstep(.007,.068,prism.y);
    h=.29+.22*plate+exposure*(.38*tip+.13*prism.z)-.07*boundary;
    pigment=clamp(.06+.23*plate+exposure*(.35*prism.z+.31*tip),0.,1.);
    feature=boundary*(.23+.61*exposure);
    secondary=fract(prism.z+prism.w)*(.35+.65*exposure);
  }
  gl_FragColor=clamp(vec4(h,pigment,feature,secondary),0.,1.);
}`,Ri=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=vec2(2.5/1024.,2.5/512.);
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`;class go{constructor(e,a){this.noise=e,this.inspectionRenderer=a;for(let s=0;s<ct.length*2;s++){const i=new va(1024,512,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:ga,minFilter:Mt,magFilter:Ae});this.targets.push(i);const o=i.clone();o.texture.format=ya,this.slopes.push(o)}}noise;inspectionRenderer;targets=[];slopes=[];resident=new Set;bake(e,a){for(const s of this.bakeLayers(e,a));}*bakeLayers(e,a){const s=a&&this.layer(a.kind,a.seed),i=new q({uniforms:{uNoise:{value:this.noise},uKind:{value:0},uVariant:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Si,depthTest:!1,depthWrite:!1}),o=new St(2,2),n=new pa,l=new q({vertexShader:i.vertexShader,fragmentShader:Ri,uniforms:{uTerrain:{value:this.targets[0].texture}},depthTest:!1,depthWrite:!1}),c=new te(o,i);n.add(c);const r=new Ja,u=e.getRenderTarget();try{for(const[h,d]of this.targets.entries())s!==void 0&&h!==s||(i.uniforms.uKind.value=Math.floor(h/2),i.uniforms.uVariant.value=h%2,c.material=i,e.setRenderTarget(d),e.render(n,r),c.material=l,l.uniforms.uTerrain.value=d.texture,e.setRenderTarget(this.slopes[h]),e.render(n,r),e.setRenderTarget(u),this.resident.add(h),yield)}finally{e.setRenderTarget(u),l.dispose(),i.dispose(),o.dispose()}}layer(e,a){return ct.indexOf(e)*2+(a>>>4&1)}uniforms(e,a,s=!1){const i=ct.indexOf(e),o=this.layer(e,a);return this.inspectionRenderer&&!this.resident.has(o)&&this.bake(this.inspectionRenderer,{kind:e,seed:a}),{uKind:{value:i},uTerrain:{value:this.targets[o].texture},uTerrainSlope:{value:this.slopes[o].texture},uMapFrame:{value:new I((a>>>8)/16777216,a&1?1:-1,((a>>>5&255)/255-.5)*.47)},uRelief:{value:Mi[i]*(s?1.38:.87+.26*((a>>>3)%127)/126)}}}dispose(){for(const e of[...this.targets,...this.slopes])e.dispose()}}function yo(){const e=new Uint8Array(524288),a=U(36682),s=[4,8,16,32],i=[.52,.27,.14,.07],o=r=>r*r*(3-2*r),n=s.map(r=>Float32Array.from({length:r**3},a));function l(r,u,h,d){const p=s[d],y=n[d],f=Math.floor(r),v=Math.floor(u),m=Math.floor(h),R=o(r-f),M=o(u-v),b=o(h-m);let g=0;for(let x=0;x<2;x++)for(let S=0;S<2;S++)for(let T=0;T<2;T++)g+=y[(f+T&p-1)+p*((v+S&p-1)+p*(m+x&p-1))]*(T?R:1-R)*(S?M:1-M)*(x?b:1-b);return g}for(let r=0;r<64;r++)for(let u=0;u<64;u++)for(let h=0;h<64;h++){let d=0,p=0;for(let f=0;f<4;f++){const v=s[f]/64,m=i[f],R=l(h*v,u*v,r*v,f);d+=m*R,p+=m*(1-Math.abs(2*R-1))}const y=2*(h+64*(u+64*r));e[y]=Math.round(255*d),e[y+1]=Math.round(255*p)}const c=new es(e,64,64,64);return c.format=ya,c.wrapS=c.wrapT=c.wrapR=ga,c.magFilter=Ae,c.minFilter=Mt,c.generateMipmaps=!0,c.needsUpdate=!0,c}function gt(t){return Array.isArray(t)?`[${t.map(gt).join(",")}]`:t&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[a])=>e.localeCompare(a)).map(([e,a])=>`${JSON.stringify(e)}:${gt(a)}`).join(",")}}`:JSON.stringify(t)}function Ci(t){let e=2166136261;for(const a of gt(t))e=Math.imul(e^a.charCodeAt(0),16777619);return`fnv1a-${(e>>>0).toString(16).padStart(8,"0")}`}const w=ue().finite().gt(0).max(1e8),Se=ue().finite().min(0).max(1e8),Wa=E({Metals:Se,Volatiles:Se,Fissiles:Se.optional(),Crystals:Se.optional()}).strict(),k=E({cost:Wa,seconds:w}).strict(),$e=E({integrity:w,range:w,damage:Se,interval:w}).strict(),yt=$e.extend({speed:w,baseDamageVsFighters:Se.optional()}),qe=Pt().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),Pi=E({behavior:me(Ts),resource:me(["Metals","Volatiles","Fissiles","Crystals"]).nullable(),weapon:_("laser").nullable(),local:k,ftl:k,capitalType:qe}).strict(),Ti=E({behavior:me(["Fighter","Capital","Cargo","Constructor"]),capabilities:zs(Pt()).min(1),weapon:me(["laser","plasma"]).nullable(),combat:yt.optional(),recipe:k.optional(),integrity:w.optional()}).strict(),zi=E({version:Pt().min(1),fixedStep:_(.05),astronomyDaysPerSecond:w,resources:me(["Metals+Volatiles","Metals+Volatiles+Fissiles","Metals+Volatiles+Fissiles+Crystals"]),economy:E({fighterCap:ue().int().min(0).max(256),capitalCap:ue().int().min(1).max(32),capitalAtFighterCap:ie().optional(),capitalCommissioning:E({volatiles:w,windowSeconds:w}).strict().optional(),automaticGateDefense:ie().optional(),singleSiteOrbits:_(!0).optional(),orbitalBuilderTravel:_(!0).optional(),shareInterstellarOutput:ie().optional(),industry:E({recipeUpgrades:Ht([_(!0),_("substitutions")]).optional(),foundryKineticShields:_(!0).optional(),energyShieldRefit:_(!0).optional(),gateScramblers:_(!0).optional(),equipment:Fs.optional(),cycleSeconds:w,stockLimit:w.int(),moduleReserve:w.int().max(32).optional(),shieldCapacity:w,fissileBreachCharges:w.int().optional(),shieldRechargeSeconds:w.optional(),shieldRepairSeconds:w.optional(),energyBeamAbsorption:w.max(1).optional(),kineticShieldRadius:w.optional(),breachSeconds:w}).strict().refine(t=>t.shieldRechargeSeconds===void 0!=(t.shieldRepairSeconds===void 0),"Specify one shield maintenance rule.").optional(),shield:E({rangeFraction:w.lt(1),passageSeconds:w.optional(),multiFrontRadiusLy:E({three:w,four:w}).strict().optional(),crystalsPerSecond:w,capacity:w}).strict().optional(),artillery:E({rangeLy:w,multiFrontRangeLy:w,interval:w,supportCycleSeconds:w.optional(),capitalMissileInterval:w.optional(),capitalSalvo:E({rounds:ue().int().min(2),spacing:w,damageScale:w,flightScale:w}).strict().optional(),damage:w,shipDamage:w.optional(),fireControl:ie().optional(),travelFactor:w,localFlightSeconds:w.optional(),fighterScreenRange:w.optional(),defenseHits:Ht([_(1),_(2)]).optional(),capitalSiegeFlight:E({baseSeconds:w,speed:w}).strict().optional(),structureDefense:E({lockSeconds:w,burstSeconds:w}).strict().optional(),reloadProducers:E({Fissiles:w,Volatiles:ue().nonnegative()}).strict().optional()}).strict().refine(t=>!t.capitalSalvo||t.capitalSalvo.spacing<=(t.capitalMissileInterval??t.supportCycleSeconds??t.interval),"Salvo spacing must fit within the sustained launch interval.").optional(),capitalRepairSeconds:w.optional(),yardDamageControl:E({quietSeconds:w,halfLifeSeconds:w}).strict().optional(),defendAgainstCapitalShips:ie().optional(),reserveLocalOutput:ie().optional(),continuousCapitalSupply:ie().optional(),parallelFreight:ie().optional(),streamLocalFleetSupply:ie().optional(),materialDrivenFighters:ie().optional(),requireFactoryMinerals:ie().optional(),productionCosts:As.optional(),fighter:k,capital:k,construction:E({Mine:k,Refinery:k,Shipyard:k,Extractor:k.optional(),Artillery:k.optional(),Harvester:k.optional(),ShieldGenerator:k.optional(),Gate:k.optional(),Armory:k.optional(),Foundry:k.optional(),Assembler:k.optional()}).strict(),ftlConstruction:E({Mine:k,Refinery:k,Shipyard:k,Extractor:k.optional(),Artillery:k.optional(),Harvester:k.optional(),ShieldGenerator:k.optional(),Gate:k.optional(),Armory:k.optional(),Foundry:k.optional(),Assembler:k.optional()}).strict(),ftl:E({minimumSeconds:w,secondsPerLightYear:w,launchSeconds:w,departureSeconds:w,arrivalSeconds:w,approachSeconds:w}).strict(),ftlCargoCapacity:w,cargoCapacity:w,extractionPerSecond:Wa,unloadingSeconds:Se,installationSeconds:w,flow:E({freightersPerProducer:ue().int().min(1).max(32),localDispatchSeconds:w,freightDispatchSeconds:w,freightCorridorSeconds:w,assaultDispatchSeconds:w,supplyBufferShips:ue().int().min(1).max(32)}).strict().optional()}).strict(),combat:E({fighter:yt,capital:yt,shipyard:$e,producer:$e.optional(),turret:$e.optional()}).strict(),traffic:E({cruiseSpeed:w,liftSeconds:w,dockingSeconds:w,idleRate:w,fighterRate:w,maneuverPace:w.optional()}).strict(),civilianIntegrity:E({Cargo:w,Constructor:w,shuttle:w.optional()}).strict(),additionalUnits:qt(qe,Ti),additionalStructures:qt(qe,Pi),capitalType:qe,behavior:E({production:_("committed-civil-defense-capital-fighter"),supply:me(["local-first-single-remote-source","local-first-shared-streams"]),offensive:me(["finite-cohort-rally-then-reinforce","staggered-stream"]),flightTiming:_("continuous").optional(),builderGateRouting:_("shortcuts").optional(),trackCapitalArrivals:_(!0).optional(),capitalTargeting:_("fighters-first").optional(),finishDamagedFighters:_(!0).optional(),siegeFighterThreshold:ue().int().nonnegative().optional(),targeting:me(["explicit-structure-auto-hostile-ships","explicit-siege-prioritizes-armed-defenders"]),queue:_("one-sequential-queue-per-faction"),terminal:_("none")}).strict()}).strict(),Ai="ht-m9.4",Fi={version:Ai,fixedStep:.05,astronomyDaysPerSecond:Pa,resources:"Metals+Volatiles",economy:Rs,combat:Ss,traffic:{...Ct,maneuverPace:Ms},civilianIntegrity:{Cargo:ut.Cargo.integrity,Constructor:ut.Constructor.integrity},additionalUnits:{},additionalStructures:{},capitalType:"Capital",behavior:{production:"committed-civil-defense-capital-fighter",supply:"local-first-single-remote-source",offensive:"finite-cohort-rally-then-reinforce",flightTiming:"continuous",capitalTargeting:"fighters-first",targeting:"explicit-structure-auto-hostile-ships",queue:"one-sequential-queue-per-faction",terminal:"none"}};function et(t){if(t&&typeof t=="object"){for(const e of Object.values(t))et(e);Object.freeze(t)}return t}function Di(t=Fi){const e=t&&typeof t=="object"?{...t}:t;e&&typeof e=="object"&&delete e.fingerprint;const a=zi.safeParse(e);if(!a.success)throw new Error(`Invalid ruleset: ${a.error.issues.map(n=>`${n.path.join(".")}: ${n.message}`).join("; ")}`);const s=a.data;if(!!s.economy.flow!=(s.behavior.offensive==="staggered-stream")||!!s.economy.flow!=(s.behavior.supply==="local-first-shared-streams"))throw new Error("flow: inconsistent production and transport policy");if(s.economy.artillery&&(s.resources==="Metals+Volatiles"||!s.economy.extractionPerSecond.Fissiles||!s.combat.producer||[s.economy.construction,s.economy.ftlConstruction].some(n=>!n.Artillery||!n.Extractor)))throw new Error("Artillery requires fissile production, construction kits and installation defenses");if(s.economy.shield&&(!s.economy.artillery||s.resources!=="Metals+Volatiles+Fissiles+Crystals"||!s.economy.extractionPerSecond.Crystals||[s.economy.construction,s.economy.ftlConstruction].some(n=>!n.Harvester||!n.ShieldGenerator?.cost.Crystals)))throw new Error("A shield requires crystal production and generator kits");const i=Ii(s),o=Li(s);for(const n of Object.keys(s.additionalUnits))if(n in ut)throw new Error(`additionalUnits.${n}: duplicate ID`);for(const n of Object.keys(s.additionalStructures))if(n in Ta)throw new Error(`additionalStructures.${n}: duplicate ID`);for(const[n,l]of Object.entries(i)){if((l.behavior==="Capital"?["local","ftl",l.weapon??"laser","siege"]:l.behavior==="Fighter"?["local",l.weapon??"laser","intercept"]:["local","ftl","civilian"]).some(r=>!l.capabilities.includes(r)))throw new Error(`units.${n}: missing required capabilities`);if((l.behavior==="Capital"||l.behavior==="Fighter")&&(!l.combat||!l.recipe||!l.weapon))throw new Error(`units.${n}: combat settings and recipe required`);if(l.capabilities.some(r=>!["local","ftl","laser","plasma","siege","intercept","civilian"].includes(r)))throw new Error(`units.${n}: no supported behavior for these capabilities`)}if(i[s.capitalType]?.behavior!=="Capital")throw new Error("capitalType: capital ship reference does not exist");for(const[n,l]of Object.entries(o)){if(l.behavior==="Shipyard"&&l.weapon!=="laser"||l.behavior!=="Shipyard"&&l.weapon==="laser"&&!s.combat.producer)throw new Error(`structures.${n}.weapon: weapon incompatible with behavior`);if(i[l.capitalType]?.behavior!=="Capital")throw new Error(`structures.${n}.capitalType: reference does not exist`);if(l.resource!==(l.behavior==="Mine"?"Metals":l.behavior==="Refinery"?"Volatiles":l.behavior==="Extractor"?"Fissiles":l.behavior==="Harvester"?"Crystals":null))throw new Error(`structures.${n}.resource: output incompatible with behavior`)}if(s.combat.producer)for(const n of Object.values(i))n.behavior==="Capital"&&n.combat&&(s.combat.producer.range=Math.max(s.combat.producer.range,n.combat.range));return et({...s,fingerprint:Ci(s)})}const ua=new WeakMap,ha=new WeakMap;function xo(t,e,a){return e==="Cargo"&&a==="local"?t.civilianIntegrity.shuttle??t.civilianIntegrity.Cargo:t.civilianIntegrity[e]}function Ii(t){const e=ua.get(t);if(e)return e;const a={Fighter:{behavior:"Fighter",capabilities:["local","laser","intercept"],weapon:"laser",combat:t.combat.fighter,recipe:t.economy.fighter},Capital:{behavior:"Capital",capabilities:["local","ftl",t.economy.industry?"laser":"plasma","siege"],weapon:t.economy.industry?"laser":"plasma",combat:t.combat.capital,recipe:t.economy.capital},Cargo:{behavior:"Cargo",capabilities:["local","ftl","civilian"],weapon:null,integrity:t.civilianIntegrity.Cargo},Constructor:{behavior:"Constructor",capabilities:["local","ftl","civilian"],weapon:null,integrity:t.civilianIntegrity.Constructor},...t.additionalUnits};return Object.isFrozen(t)&&(et(a),ua.set(t,a)),a}function Li(t){const e=ha.get(t);if(e)return e;const a={...Object.fromEntries(Object.entries(Ta).filter(([s])=>t.economy.construction[s]&&t.economy.ftlConstruction[s]).map(([s,i])=>[s,{...i,weapon:s==="Shipyard"||t.combat.producer?"laser":null,behavior:s,local:t.economy.construction[s],ftl:t.economy.ftlConstruction[s],capitalType:t.capitalType}])),...t.additionalStructures};return Object.isFrozen(t)&&(et(a),ha.set(t,a)),a}const bo={resources:Ps,weapons:Cs},Oi=Di();class wo{constructor(e,a=Pa,s=Oi){this.system=e,this.daysPerSecond=a,this.rulebook=s,this.radii=Sa(e),this.planetsById=new Map(e.planets.map(i=>[i.id,i]));for(const i of e.planets)this.centers.set(i.id,{time:new Float64Array(4).fill(NaN),x:new Float64Array(4),z:new Float64Array(4),next:0});this.bodies=[{radius:Ke(e)+.8},...e.planets.map(i=>({id:i.id,radius:this.envelope(i.id)+.5}))],this.cruiseHeight=Math.max(Ke(e)+6,...e.planets.map(i=>this.envelope(i.id)+7))}system;daysPerSecond;rulebook;radii;planetsById;centers=new Map;cruiseHeight;bodies;scaleAt(e){return 1}planet(e){return this.planetsById.get(e)}envelope(e){const a=this.planet(e);return de(a)*Math.max(1.15,a.appearance.rings?.outerRadius??1)}ringRadius(e){return this.envelope(e)+1.35}installationSeconds(e,a){const{economy:s,traffic:i}=this.rulebook;return s.orbitalBuilderTravel&&Ca(a)===3?ys(s.installationSeconds,this.ringRadius(e),i.cruiseSpeed):s.installationSeconds}center(e,a){const s=this.centers.get(e);let i=s.time.indexOf(a);if(i<0){const o=Ra(this.planet(e),a*this.daysPerSecond),n=this.radii.get(e);i=s.next,s.next=(i+1)%s.time.length,s.time[i]=a,s.x[i]=Math.cos(o)*n,s.z[i]=Math.sin(o)*n}return[s.x[i],0,s.z[i]]}berth(e,a=0){return{planetId:e,angle:a*Math.PI/4,radius:this.ringRadius(e)+1.55,height:.9}}point(e,a){const s=this.center(e.planetId,a);return[s[0]+Math.cos(e.angle)*e.radius,e.height,s[2]+Math.sin(e.angle)*e.radius]}orient(e){const a=xs(e[0],e[2],this.system.plane),{tilt:s,node:i}=this.system.plane;return[a[0]+e[1]*Math.sin(s)*Math.sin(i),a[1]+e[1]*Math.cos(s),a[2]+e[1]*Math.sin(s)*Math.cos(i)]}}const ki=`
attribute vec3 aGhost;
uniform vec2 uSource, uAxis, uViewport;
uniform float uRadius;
varying vec2 vUv;
varying float vKind;
void main(){
  vec2 center=mix(uSource,uAxis,aGhost.x);
  vUv=position.xy; vKind=aGhost.z;
  gl_Position=vec4(center + position.xy*(2.*aGhost.y*uRadius/uViewport),0.,1.);
}`,Ei=`
uniform vec3 uColor;
uniform float uStrength;
varying vec2 vUv; varying float vKind;
void main(){
  float r=length(vUv);
  if(r>=1.) discard;
  float a=atan(vUv.y,vUv.x);
  float aperture=r*(.94+.06*cos(6.*a));
  float ring=exp(-90.*abs(aperture-.75));
  float soft=pow(1.-r*r,3.);
  vec3 coating=mix(vec3(.52,.78,1.),vec3(1.,.52,.29),vKind);
  gl_FragColor=vec4(mix(coating,uColor,.33),uStrength*(soft*.50+ring*.32)*(1.-smoothstep(.80,1.,r)));
  #include <colorspace_fragment>
}`;class Mo{geometry=new ts;material=new q({transparent:!0,blending:Te,depthWrite:!1,depthTest:!1,vertexShader:ki,fragmentShader:Ei,uniforms:{uSource:{value:new ye},uAxis:{value:new ye},uViewport:{value:new ye},uRadius:{value:0},uStrength:{value:0},uColor:{value:new $}}});mesh=new te(this.geometry,this.material);pendingFirstDraw=!0;constructor(){const e=new St(2,2);this.geometry.setIndex(e.index),this.geometry.setAttribute("position",e.attributes.position),this.geometry.setAttribute("aGhost",new as(new Float32Array([.52,.24,1,.82,.095,0,1.27,.48,.08,1.58,.17,1,1.83,.72,.15]),3)),this.geometry.instanceCount=5,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=9}prime(e,a){if(!this.pendingFirstDraw||(this.pendingFirstDraw=!1,this.mesh.visible))return;const s=this.material.uniforms;s.uViewport.value.set(e,a),s.uRadius.value=4,s.uStrength.value=0,this.mesh.visible=!0}restore(){this.pendingFirstDraw=!0}place(e,a,s,i,o,n,l){const c=this.material.uniforms;c.uSource.value.set(e.x,e.y),c.uAxis.value.set(-a.projectionMatrix.elements[8],-a.projectionMatrix.elements[9]),c.uStrength.value=i,c.uColor.value.copy(s),c.uRadius.value=o,c.uViewport.value.set(n,l),this.mesh.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Bi=[{name:"L01D192a",positions:[.39622,-.01549,-.65354,.31927,-.3702,-.0111,.21587,-.6263,-.34515,.63331,.15443,-.50796,.76694,-.17427,-.13554,-.13306,-.4269,-.66123,.01395,-.71185,-.25753,-.63144,-.43086,-.4063,-.03565,-.34747,.41466,-.45222,-.54492,-.08754,-.17408,-.01474,-.57509,.70087,-.45285,.37763,.23046,-.30906,.65246,.80192,-.01264,.45064,-.12449,-.30275,.69504,.57392,.58578,-.33711,.80176,.51225,.19658,.60709,.54536,.29066,.45026,.35722,.16517,-.38828,.64972,-.17595,-.41,.87906,-.09965,-.09658,.24464,.42717,.38882,.19594,.50184,.01453,.18571,.61573,-.12545,-.11559,.7471,-.94017,-.2607,-.06241,-.84165,.4331,.10106,-.98172,-.03831,.18644,-.5598,.40051,.43791,-.43981,-.01233,.44521],indices:[0,1,2,0,3,4,4,1,0,5,2,6,0,2,5,6,7,5,6,8,9,0,5,10,2,1,6,6,1,4,4,11,6,6,11,12,11,4,13,6,12,8,12,14,8,3,0,15,15,16,3,16,15,17,15,18,17,0,10,19,0,19,15,15,19,20,15,21,18,4,16,13,3,16,4,11,13,22,16,22,13,22,16,17,18,22,17,22,18,21,11,22,12,22,23,12,12,23,24,22,21,23,7,10,5,7,6,25,6,9,25,10,7,26,10,26,19,9,27,25,7,25,26,25,27,26,26,27,28,9,8,14,14,12,24,9,14,27,27,29,28,14,24,29,27,14,29,15,20,21,20,28,21,19,26,20,26,28,20,29,21,28,29,24,23,29,23,21]},{name:"L01D166a",positions:[.54099,-.07829,-.21315,.97053,-.23941,.02743,.65572,-.33193,.10526,.85168,.08295,.13321,.27887,-.24901,-.11338,.59685,-.1675,.19948,.4519,.09372,.14958,.65511,.20867,.00936,.49094,.26538,.20072,.16923,-.13618,-.34435,.12581,.20667,-.25665,.00651,-.22164,-.12867,.25867,-.29345,.13369,.34958,.11098,.23208,.07479,-.00259,.23415,.352,.25211,-.15124,.09525,.32867,-.0272,-.09509,.34819,-.20418,-.05204,.37315,.20483,-.16596,-.30921,-.13563,-.16616,-.29338,.09554,-.27962,-.02142,-.23611,-.40304,-.23318,-.19486,-.60089,-.39157,.00658,-.35304,.11585,.26494,-.25347,.35603,-.20917,-.45726,.25218,-.12864,-.50103,-.22521,-.14746,-.65124,-.33094,-.09667,-.57341,.06213,-.20834,-.76564,-.04347,.04222,-.80511,-.17918,.17131,-.61506,-.1193,.29369,-.59052,.02107,.31321],indices:[0,1,2,1,0,3,2,4,0,1,5,2,5,1,6,1,3,6,3,0,7,6,3,8,7,8,3,0,9,10,4,9,0,9,4,11,4,2,12,5,12,2,5,13,12,13,5,6,11,4,12,12,13,14,0,10,15,7,0,15,15,8,7,15,10,16,17,16,10,15,16,8,6,8,13,8,16,18,13,8,18,13,18,14,19,11,20,11,21,9,9,21,10,19,22,11,11,22,21,22,19,23,11,12,20,12,14,20,14,24,20,19,20,23,10,21,17,17,18,16,17,21,25,17,25,18,25,26,18,14,18,24,22,23,27,27,23,28,22,29,21,22,27,29,28,29,27,28,30,29,28,31,30,23,31,28,23,20,31,20,32,31,30,31,33,32,33,31,21,29,25,25,29,26,24,18,26,29,30,26,20,24,32,24,33,32,26,33,24,26,30,33]},{name:"L01D180a",positions:[-.86491,-.50065,.03566,-.95176,-.11798,-.05569,-.86972,-.08545,-.24184,-.15592,-.54652,-.16004,-.85337,-.36667,.17094,-.86647,.10899,.26845,-.72279,.24062,-.20641,-.5082,-.13396,.20237,-.21881,.18063,.33748,-.64206,-.74418,-.05174,.14584,44e-5,.34554,.1752,-.49527,.1302,-.62786,.31497,.03,-.24353,.73259,.14237,.16568,-.13925,-.22598,-.0588,.6707,-.23809,.74847,.23456,.08745,.16728,.72136,4e-4,.60369,.35368,-.29967,.26717,-.66005,-.17812,.28407,-.32736,.23504,.44315,-.12356,.36125,.19803,-.50688,.23142,.61403,-.63137,-.03457,.71595,-.54136,-.21052,.6505,-.21348,-.27795,.57395,-.47993,.23168,.73006,-.23151,.27582,.728,.42048,-.12539,.7623,.06312,-.30615,.864,-.09323,.07057],indices:[0,1,2,2,3,0,0,4,1,4,5,1,1,6,2,6,1,5,2,6,3,4,7,5,5,7,8,0,3,9,0,9,7,4,0,7,10,9,11,7,9,10,6,5,12,6,12,13,12,5,8,8,13,12,6,14,3,6,15,14,7,10,8,8,10,16,6,13,15,13,8,17,15,13,17,15,18,14,15,17,18,16,17,8,3,11,9,3,19,11,3,14,19,10,11,20,10,20,21,11,22,20,22,21,20,11,19,23,24,23,19,19,14,24,14,25,24,24,25,23,22,26,21,22,11,26,23,26,11,26,27,21,26,23,27,14,18,25,10,21,16,21,27,16,18,17,28,16,28,17,25,18,29,25,30,23,23,30,27,25,28,16,18,28,29,29,28,25,25,16,30,16,27,30]},{name:"L01D057a",positions:[-.99841,-.05509,.01174,-.75493,.07304,.14779,-.89965,.1182,-.00537,-.66493,-.17338,.13546,-.58954,.22332,.00282,-.48116,.0419,.17901,-.35038,.03784,-.27573,-.596,-.3323,-.02755,-.39861,.37554,.01411,-.50191,.17507,-.16416,-.36581,.39419,-.08147,-.21182,.39628,.13168,-.08453,.59319,.12765,.01547,.07613,.21617,.05426,.26633,-.12593,-.10898,.103,-.3601,-.45749,-.38272,.08903,-.09305,-.38743,-.08448,-.04997,-.10204,-.22155,-.23751,-.37166,.20423,.33929,-.45173,.22475,.22475,-.43825,-.1989,.13661,.07823,-.41551,.35499,-.1911,-.19787,.0876,.41296,-.04557,.13825,.49869,.23369,.21227,-.00399,.24649,.44139,.22854,.2161,.3288,-.18338,.20936,.2266,.37075,-.11549,.35016,.20239,-.25057,.39927,.39967,.19149,.38835,-.04627,.10712,.67851,.15391,-.13818,.74578,.25428,.02911,.58938,-.41712,.07977,.82981,.06396,-.04612],indices:[0,1,2,1,0,3,2,4,0,1,4,2,1,5,4,5,1,3,4,6,0,0,6,7,8,9,4,9,8,10,8,11,10,10,11,12,5,8,4,8,5,11,11,5,13,6,4,9,10,14,9,6,9,14,14,15,6,3,0,7,7,16,3,7,17,16,7,18,17,5,3,19,5,19,13,3,16,19,17,19,16,19,17,20,17,21,20,6,18,7,6,15,18,18,15,22,18,23,17,21,17,23,14,10,12,14,12,24,12,11,25,12,25,24,25,11,13,13,26,25,26,27,25,27,26,28,14,22,15,24,29,14,14,29,22,29,30,22,25,31,24,24,31,29,25,27,31,27,28,32,31,33,29,30,29,33,31,34,33,26,13,28,13,19,28,28,19,20,28,20,35,18,22,23,23,22,30,30,33,23,21,35,20,23,33,36,23,35,21,23,36,35,27,36,31,27,32,36,31,36,34,34,36,33,28,35,32,35,36,32]},{name:"L01D109a",positions:[-.67811,-.31611,.10435,-.64642,-.58442,-.01917,-.61686,-.13641,.31708,-.11732,-.71108,.10645,-.14583,-.3393,-.21656,-.507,-.18399,-.35427,-.83279,-.03336,-.04105,-.75948,.1076,.09598,-.0253,-.63766,.26684,-.12594,-.37248,.28742,-.13206,.06074,.3885,.41292,.11214,.36003,-.75658,.12273,-.2842,-.1679,-.03227,-.36546,-.49479,.32363,.21485,-.6491,.49686,.22871,-.27523,.48143,.28307,-.06448,.39676,.42281,-.3955,.39782,.05305,-.2113,.51479,.02145,.08656,.50678,.3539,.67393,.43378,.09401,-.59892,.49088,-.2638,-.21187,.36025,-.2929,.17056,.01993,-.48642,.07415,.25631,-.45372,.28939,-.59716,.06264,.45245,-.32862,.23582,.629,-.36736,-.15171,.92847,-.04038,-.20435,.45325,.2347,-.33229,.66652,-.14555,-.39909,.98786,.15533,.00316],indices:[0,1,2,3,1,4,1,0,5,6,0,2,2,7,6,1,8,9,1,3,8,1,9,2,2,9,10,9,8,11,1,5,4,6,12,0,12,5,0,12,13,5,4,5,13,6,7,12,7,2,14,7,14,15,2,10,14,14,16,15,14,17,16,18,15,16,17,10,11,10,17,14,18,16,19,17,11,20,16,17,20,20,19,16,21,19,20,7,22,12,12,22,13,7,15,22,22,15,18,18,19,22,22,23,13,13,23,24,23,25,24,22,19,23,19,21,25,23,19,25,3,26,8,3,4,26,8,26,27,8,27,11,26,28,27,27,28,29,26,4,28,4,13,24,24,28,4,24,30,31,24,31,28,28,31,29,9,11,10,20,11,21,27,32,11,27,29,32,11,32,21,24,25,30,30,29,31,21,30,25,30,21,29,21,32,29]}],So=Bi.map(t=>{const e=new Pe;e.setAttribute("position",new le(t.positions,3)),e.setIndex(t.indices),e.computeVertexNormals();const a=e.getAttribute("normal").array;return e.dispose(),{...t,normals:a}}),Ro=`
vec3 asteroidLight(float mineral, float facing, float exposure, vec3 star) {
  vec3 albedo = mix(vec3(.13,.119,.112),vec3(.265,.224,.179),mineral);
  return albedo*(.20+exposure*1.02*facing*mix(vec3(1.),star,.65));
}`,ji=2.65,Vi=t=>Q.smoothstep(t,.06,.9),Xe=24,xt=new Float32Array((Xe+1)*6);for(let t=0;t<=Xe;t++){const e=1-t/Xe,a=[ji*e,Vi(e),(.082+.13*Math.sin(Math.PI*e**.75))*(1-.74*e)];xt.set(a,t*6),xt.set(a,t*6+3)}function Co(t){const e=new q({uniforms:{tint:{value:t},power:{value:0},phase:{value:0},wakeDirection:{value:new I}},transparent:!0,blending:Te,depthWrite:!1,side:wt,toneMapped:!1,vertexShader:`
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
      }`}),a=new St(1,1,1,Xe);a.setAttribute("jetProfile",new ss(xt,3));const s=new te(a,e);return s.frustumCulled=!1,s.visible=!1,s}export{$i as $,Di as A,Qs as B,xo as C,Oi as D,ro as E,hi as F,lt as G,ho as H,Co as I,ji as J,Vi as K,wo as L,ni as M,Xi as N,mo as O,Ji as P,Xs as Q,co as R,xi as S,vi as T,Ki as U,po as V,Ks as W,ia as X,Ci as Y,bo as Z,Ai as _,io as a,Qi as a0,Yi as a1,Ro as a2,So as a3,yo as a4,go as a5,vo as a6,Mo as a7,qi as a8,Zi as a9,uo as aa,fo as ab,Hi as ac,yi as ad,zt as ae,Ze as b,Na as c,_a as d,so as e,eo as f,oo as g,Va as h,ja as i,ci as j,oa as k,ui as l,ao as m,Ye as n,no as o,di as p,xe as q,ii as r,ri as s,lo as t,li as u,si as v,Ii as w,to as x,Li as y,Fi as z};
