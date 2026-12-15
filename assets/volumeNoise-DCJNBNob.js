import{r as H,h as Te}from"./random-fbURcrJ2.js";import{D as $e,aO as Ct,aP as At,b as le,V as P,p as O,G as ze,a7 as _,C as D,a as ce,F as N,S as k,ao as Be,A as Pe,M as G,a9 as Ot,m as Dt,s as He,r as ee,ap as Zt,az as Jt,ay as ea,ar as ta,an as aa,a8 as we,$ as kt,W as Ft,a6 as ia,K as sa,P as oa,aE as ra,aQ as na,q as Ke,aR as It,aF as la}from"./three-yVuF7QFE.js";import{z as A,a0 as Et,A as j,B as Bt,a1 as ca,G as mt,E as pt,a2 as ua,C as ha,a3 as da}from"./stellarLight-DP4L9PA9.js";import{L as fa,M as ma,N as Ce,O as pa,q as V,P as Wt,Q as vt,v as va,R as ga,S as Gt,D as ya,w as gt,T as xa,z as Se,n as ba,U as yt,i as wa,W as Sa,X as Ma,Y as Ra}from"./visualScale-U_gwS5mb.js";import{G as Z,M as I,p as Xe,H as Ta,E as Ve}from"./schema-bgddYg6Q.js";import{g as za}from"./worksCatalog-lqxGny5P.js";import"./productionCosts-ClloEXYo.js";import{j as Pa}from"./rules-CmmRlXCe.js";import{p as La,bt as Ca}from"./ftlCargo-xGpHVEd4.js";const U=48,J=24,$=8,Ne=U*J,ue=256,he=Ne*$/4,qt=2048,xt=Math.ceil((he+2*qt)/ue),Aa=`
uniform sampler2D uShadowTiles;
uniform bool uHasLocalCones;
uniform vec2 uShadowViewport;
vec4 shadowTexel(int i){return texelFetch(uShadowTiles,ivec2(i%${ue},i/${ue}),0);}
int firstShadowTexel(){
  ivec2 cell=clamp(ivec2(gl_FragCoord.xy/uShadowViewport*vec2(${U}.,${J}.)),ivec2(0),ivec2(${U-1},${J-1}));
  return (cell.y*${U}+cell.x)*${$/4};
}
float priorLocalLight(vec3 p,float rs,int host,int tile,int earlier){
  float before=1.;vec4 ids=vec4(0.);
  for(int i=0;i<${$};i++){
    if(i>=earlier) break;
    if((i&3)==0)ids=shadowTexel(tile+i/4);
    int k=${he}+2*(int(ids[i&3])-1);
    vec4 meta=shadowTexel(k+1);if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    if(dot(p-b.xyz,b.xyz)>meta.z*length(b.xyz))continue;
    before=min(before,mix(1.,sourceVisibility(p,vec3(0.),rs,b),meta.y));
    if(before<=0.) break;
  }
  return before;
}
`,Oa=`
float localConeLoss(int host,vec4 layer,vec3 start,vec3 ray,float span,float mid,float halfChord,float texel,bool diffuse) {
  int tile=firstShadowTexel(); vec4 ids=vec4(0.);
  float lost=0.;
  for(int j=0;j<${$};j++){
    if((j&3)==0) ids=shadowTexel(tile+j/4);
    int id=int(ids[j&3]); if(id==0) break;
    int k=${he}+2*(id-1);
    vec4 meta=shadowTexel(k+1);
    if(int(meta.x)!=host) continue;
    vec4 b=shadowTexel(k);
    float high=smoothstep(.42,1.6,(abs(b.y)+.35*b.w)/layer.z);
    float weight=diffuse ? high : 1.;
    if(weight>0.)lost+=meta.y*weight*blockedColumn(start,ray,span,mid,halfChord,host,${Z},layer.x,texel,b,meta.z,tile,j);
  }
  return lost;
 }
`,Da=`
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
}`;class ka{data=new Float32Array(ue*xt*4);next=new Float32Array(this.data.length);scores=new Float32Array(Ne*$);texture=new $e(this.data,ue,xt,Ct,At);uniforms={uShadowTiles:{value:this.texture},uHasLocalCones:{value:!1},uShadowViewport:{value:new le(1,1)}};a=new P;b=new P;used=0;lastLimit=0;stamps=[];counts=[];count=0;constructor(){this.texture.name="Orbital shadow tiles",this.texture.generateMipmaps=!1,this.texture.needsUpdate=!0}update(e,t,a,i,s,n,r){const l=this.uniforms.uHasLocalCones.value;if(!s)return this.count=0,this.lastLimit=0,this.uniforms.uHasLocalCones.value=!1,l;const c=r?3:$;let u=n||this.lastLimit!==c;this.lastLimit=c;for(let m=0;m<a.length;m++){const v=a[m].frame.light.secondary.value;(this.stamps[m]!==v.revision||this.counts[m]!==v.count)&&(u=!0),this.stamps[m]=v.revision,this.counts[m]=v.count}if(!u)return!1;this.count=0,this.next.fill(0,0,Ne*$),this.scores.fill(0);const h=e.projectionMatrix.elements,f=e.matrixWorldInverse,d=.5*h[5]*t,y=.5*U*h[0],g=.5*J*h[5],p=.5*U*(1-h[8]),b=.5*J*(1-h[9]);for(let m=0;m<a.length;m++){if(i[m*4+3]<=0)continue;const{frame:v,position:x}=a[m],R=v.light.secondary.value,S=R.sunRadius,z=i[m*4+1];for(let C=0;C<R.count&&this.count<qt;C++){const L=R.bodies[C],E=Math.sqrt(L.range2);this.a.set(L.x+x.x,L.y+x.y,L.z+x.z).applyMatrix4(f);const W=d*L.r/Math.max(e.near,this.a.length()-L.r),X=O.smoothstep(W,r?.65:.33,r?1.6:1.15);if(!X)continue;const te=Math.min(E+z,L.r*E/Math.max(.001,.28*S-L.r)),ae=(S+L.r)/E,Q=(L.r+ae*te)/Math.sqrt(Math.max(.002,1-ae*ae)),ie=1+te/E;this.b.set(x.x+L.x*ie,x.y+L.y*ie,x.z+L.z*ie).applyMatrix4(f);const se=-this.a.z,F=-this.b.z;if(Math.max(se+L.r,F+Q)<e.near)continue;const oe=this.a.x/Math.max(e.near,se),re=this.a.y/Math.max(e.near,se),Y=this.b.x/Math.max(e.near,F),Ze=this.b.y/Math.max(e.near,F),Je=L.r/Math.max(.001,se-L.r),et=Q/Math.max(.001,F-Q),fe=p+oe*y,me=b+re*g,Ae=p+Y*y,Oe=b+Ze*g,De=y*Je*(1+Math.abs(oe)),ke=g*Je*(1+Math.abs(re)),Fe=y*et*(1+Math.abs(Y)),Ie=g*et*(1+Math.abs(Ze)),tt=Math.max(0,Math.floor(Math.min(fe-De,Ae-Fe)-.15)),at=Math.min(U-1,Math.floor(Math.max(fe+De,Ae+Fe)+.15)),it=Math.max(0,Math.floor(Math.min(me-ke,Oe-Ie)-.15)),st=Math.min(J-1,Math.floor(Math.max(me+ke,Oe+Ie)+.15));if(tt>at||it>st)continue;const ot=this.count+1,pe=Ae-fe,ve=Oe-me,Xt=Math.max(.001,pe*pe+ve*ve),rt=Math.max(De,ke),Qt=Math.max(Fe,Ie)-rt,Yt=X*Math.min(64,W);let Ee=!1;for(let ge=it;ge<=st;ge++)for(let ye=tt;ye<=at;ye++){const nt=ye+.5-fe,lt=ge+.5-me,xe=O.clamp((nt*pe+lt*ve)/Xt,0,1),ct=nt-xe*pe,ut=lt-xe*ve,ht=ct*ct+ut*ut,dt=rt+xe*Qt+.95;if(ht>dt*dt)continue;const be=Yt/(1+2*xe+Math.max(0,Math.sqrt(ht)-.7)),ne=(ge*U+ye)*$,ft=ne+c-1;if(!this.next[ne]){this.scores[ne]=be,this.next[ne]=ot,Ee=!0;continue}if(be<=this.scores[ft])continue;let q=ft;for(;q>ne&&be>this.scores[q-1];)this.scores[q]=this.scores[q-1],this.next[q]=this.next[q-1],q--;this.scores[q]=be,this.next[q]=ot,Ee=!0}if(!Ee)continue;const K=4*(he+2*this.count++);this.next[K]=L.x,this.next[K+1]=L.y,this.next[K+2]=L.z,this.next[K+3]=L.r,this.next[K+4]=m,this.next[K+5]=X,this.next[K+6]=te}}const M=this.count>0;if(this.uniforms.uHasLocalCones.value=M,!M)return l;const T=4*(he+2*this.count);let w=T!==this.used||!l;for(let m=0;!w&&m<T;m++)w=this.next[m]!==this.data[m];return w&&(this.data.set(this.next.subarray(0,T)),this.texture.needsUpdate=!0,this.used=T),w}dispose(){this.texture.dispose()}}const Le=`
float gasExtinction(float distanceToEye) {
  return .36*(1.-exp(-distanceToEye/7800.));
}`,Vt=`
precision highp sampler3D;
${fa}
#ifdef FILTER_ORBITAL_SHADOWS
${Aa}
#endif
${ma}
#ifdef FILTER_ORBITAL_SHADOWS
${Oa}
#endif
uniform sampler3D uMediumNoise;
uniform int uGasStarCount;
uniform vec4 uGasStars[${I}]; // Eye-to-star offsets in light radii, and inverse radius
uniform vec4 uGasRadiance[${I}]; // RGB scattered light and a system-stable density seed
${Le}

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

uniform vec4 uOrbitLayer[${I}]; // sun radius, dust disc radius, half-height, local detail
uniform float uOrbitFill[${I}];
float columnPrimitive(float u) {
  float u2=u*u;
  return u*(1.+u2*(-2./3.+u2*.2));
}

#ifdef FILTER_ORBITAL_SHADOWS
${Da}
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
    for(int p=0;p<${Z};p++) {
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
  for (int i=0; i<${I}; i++) {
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
}`,de=`
vec3 throughGas(vec3 incoming, vec4 path) {
  return incoming*path.a+path.rgb;
}`;class xi{group=new ze;dust;material;haze={value:!0};nearPan=new _;farPan=new _;orbitalTransmission=new le(1,1);constructor(){const e=H(619),t=[],a=[],i=[],s=[{count:4200,isotropic:1601,radius:12e3,depth:16e3,sample:e},{count:5800,isotropic:3600,radius:8e3,depth:4e3,sample:H(1979)},{count:800,isotropic:340,radius:1e4,depth:1e4,sample:H(3109)}],n=new _().setFromAxisAngle(new P(0,0,1),.42),r=new P,l=new D;for(const{count:y,isotropic:g,radius:p,depth:b,sample:M}of s)for(let T=0;T<y;T++){const w=M()*Math.PI*2,m=T<g?M()*2-1:(M()+M()+M()-1.5)*.33,v=Math.sqrt(1-m*m);r.set(Math.cos(w)*v,m,Math.sin(w)*v).multiplyScalar(p+M()*b).applyQuaternion(n),t.push(r.x,r.y,r.z);const x=M();l.setHSL(x<.12?.055+x*.35:.55+x*.15,.09+M()*.23,.62+M()*.3),a.push(l.r,l.g,l.b),i.push(1+M()**3*2.4)}const c=new ce;c.setAttribute("position",new N(t,3)),c.setAttribute("color",new N(a,3)),c.setAttribute("aSize",new N(i,1)),this.material=new k({uniforms:{uDensity:{value:.4},uPixelRatio:{value:1},uHaze:this.haze,uOrbitalSky:{value:this.orbitalTransmission},uNearPan:{value:this.nearPan},uFarPan:{value:this.farPan}},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`${Le}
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
        }`,fragmentShader:"varying vec4 vColor; uniform float uDensity; void main(){float d=length(gl_PointCoord-.5); float a=1.-smoothstep(.05,.5,d); gl_FragColor=vec4(vColor.rgb,vColor.a*a*uDensity);}"});const u=new Be(c,this.material);u.frustumCulled=!1,this.group.renderOrder=-1,this.group.add(u);const h=[],f=[];for(let y=0;y<5600;y++){const g=e()*Math.PI*2,p=300+Math.pow(e(),.65)*10800,b=(e()+e()+e()-1.5)*3300;h.push(p*Math.cos(g),b+p*.19*Math.sin(g*2),p*Math.sin(g)),f.push(.45+e()**4*3.8)}const d=new ce;d.setAttribute("position",new N(h,3)),d.setAttribute("aSize",new N(f,1)),this.dust=new Be(d,new k({transparent:!0,depthWrite:!1,blending:Pe,uniforms:{uFocal:{value:1},uPixelRatio:{value:1},uHaze:this.haze},vertexShader:`${Le}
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
        void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.54,.67,.77,(1.-smoothstep(.05,.5,d))*vLight*.62);}`})),this.dust.renderOrder=-.85}resetPan(){this.nearPan.identity(),this.farPan.identity()}pan(e,t){const a=e.getWorldDirection(new P).cross(t),i=a.length();if(i<1e-10)return;a.divideScalar(i);const s=new _;this.nearPan.premultiply(s.setFromAxisAngle(a,i*.06)).normalize(),this.farPan.premultiply(s.setFromAxisAngle(a,i*.022)).normalize()}update(e,t,a,i,s){const n=4800*Math.tanh(Math.log(Math.max(1,t)/500)/4);this.group.position.setFromMatrixColumn(e.matrixWorld,2).multiplyScalar(-n).add(e.position),this.haze.value=s,this.material.uniforms.uDensity.value=.72+Math.min(1,t/2500)*.23,this.material.uniforms.uPixelRatio.value=a,this.dust.material.uniforms.uPixelRatio.value=a,this.dust.material.uniforms.uFocal.value=i*a}dispose(){this.group.traverse(e=>{e instanceof Be&&e.geometry.dispose()}),this.material.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose()}}const Fa=`
vec3 planetIconLight(vec4 terrain,int kind,vec3 base,vec3 accent,float air,bool lava,vec3 n,vec3 eye,vec3 sun) {
    float incidence=dot(n,sun), mu=max(dot(n,eye),0.);
    vec3 albedo=mix(base,accent,clamp(.24+.78*terrain.g,0.,1.));
    float specular=.035, heat=0.;
    if(kind==5) {
      // The deep atmospheric deck carries the giant's actual belts and vortices.
      albedo=mix(base,accent,smoothstep(.22,.72,terrain.g))*(.60+.68*terrain.a);
    } else if(kind==4) {
      albedo=mix(mix(base,vec3(.025,.20,.33),.45),accent,smoothstep(.16,.76,terrain.g));
      albedo=mix(albedo,vec3(.82,.88,.92),smoothstep(.72,.93,terrain.a));
      specular+=.36*(1.-terrain.g);
    } else if(kind==2) {
      heat=lava ? terrain.b : 0.;
      albedo=mix(base,accent,.13+.25*terrain.a);
    } else if(kind==3 || kind==7) {
      albedo=mix(albedo,vec3(.82,.91,.98),.47*terrain.a);
      specular=.32;
    } else {
      albedo*=.64+.65*terrain.r+.24*terrain.b;
      if(kind==6) specular=.28;
    }
    float day=smoothstep(-.36,.95,incidence);
    vec3 light=albedo*(.27+1.05*day)+vec3(.72,.095,.014)*heat*heat;
    vec3 rim=mix(accent,vec3(.60,.78,.97),.38);
    light+=rim*pow(1.-mu,2.4)*(.12+.46*air)*(.32+.68*day);
    light+=vec3(.94,.96,1.)*specular*day*pow(max(dot(n,normalize(sun+eye)),0.),12.);
    return light;
}`,Ia=`
uniform float uMeshSegments;
varying vec3 vLocalStarlight;
float terrainDaylight(vec3 ray,vec3 radial,float receiver,float solar,float disc,float amplitude) {
  float coreRatio=min(1.,(1.-amplitude)/receiver);
  float horizon=-sqrt(max(0.,1.-coreRatio*coreRatio));
  float cosElevation=sqrt(max(0.,1.-solar*solar));
  float center=solar*sqrt(1.-disc*disc), halfWidth=disc*cosElevation;
  float upperLimb=solar>0. && cosElevation<disc ? 1. : center+halfWidth;
  float lowerLimb=solar<0. && cosElevation<disc ? -1. : center-halfWidth;
  if(upperLimb<=horizon) return 0.;
  if(solar>.99999) return 1.;
  vec3 light=normalize(ray);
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
}`,Nt=`
${Vt}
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
}`,je=`${Nt}
#ifdef ORBITAL_ATMOSPHERE
varying vec3 vShellEye;
#endif
void main(){
  projectBody(position);
  #ifdef ORBITAL_ATMOSPHERE
    vShellEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  #endif
}`,Qe=`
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
}`,jt=`
uniform vec3 uMapFrame;
vec2 terrainUV(vec2 sphereUV) {
  return vec2(sphereUV.x+uMapFrame.x+uMapFrame.z*(sphereUV.y-.5),.5+(sphereUV.y-.5)*uMapFrame.y);
}`,_t=`
#define HEIGHT_PASS
${Nt}
${Qe}
${jt}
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
}`,Ea=`${_t}
void main() { projectBody(reliefVertex(1.)); }`,bt=`${_t}
uniform vec3 uStar;
varying vec3 vEast,vLocalStarlight;
#ifdef ORBITAL_EXPOSURE
uniform vec3 uRakingLight;
varying vec3 vLocalRake;
#endif
void main() {
  vEast=mat3(modelMatrix)*vec3(position.z,0.,-position.x);
  vec3 vertex=reliefVertex(0.);
  projectBody(vertex);
  if(uKind!=5) vLocal=vertex;
  vLocalStarlight=(uStar-vWorld)*mat3(modelMatrix)/vRadius;
  #ifdef ORBITAL_EXPOSURE
    vLocalRake=uRakingLight*mat3(modelMatrix)/vRadius;
  #endif
}`,Ut=`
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
}`,Ba=`
${de}
#define RECEIVER_CULLING
${Ce}
${Ut}
${Qe}
uniform vec3 uBase,uAccent,uStar,uStarlight;
uniform float uOpacity,uCloudShell;
#ifdef ORBITAL_EXPOSURE
uniform vec3 uRakingLight;
#endif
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
  #ifdef ORBITAL_EXPOSURE
    // Derive the visible cloud-top normal from this same advected deck.
    vec3 dx=dFdx(vWorld)/vRadius, dy=dFdy(vWorld)/vRadius;
    vec3 north=cross(dy,n), east=cross(n,dx);
    float det=dot(dx,north), top=.016*(cloud.r+.3*wisps);
    vec3 crest=normalize(max(abs(det),1.e-12)*n-sign(det)*(north*dFdx(top)+east*dFdy(top)));
    float bank=max(dot(crest,uRakingLight),0.)*smoothstep(-.085,.09,dot(n,uRakingLight));
  #endif
  if(alpha<.006) discard;
  // The dilute upper clouds reveal the deeper deck between streaks.
  vec3 tint=mix(mix(uBase,uAccent,.63),vec3(.91,.91,.86),.42+.33*wisps);
  float day=smoothstep(-.06,.12,solar)*sqrt(max(solar,0.));
  float radius=vRadius/uCloudShell, distanceToStar=distance(uStar,vWorld);
  float light=day*sunlight(vWorld,uStar)*ringTransmission(
    (vWorld-vCenter)/radius,l,distanceToStar/radius,uStarRadius/distanceToStar);
  vec3 radiance=tint*(.008+light*uStarlight*1.17);
  #ifdef ORBITAL_EXPOSURE
    radiance+=tint*.38*bank;
  #endif
  gl_FragColor=vec4(throughGas(radiance,vGasPath),uOpacity*alpha);
  #include <colorspace_fragment>
}`,wt=`
precision highp sampler3D;
uniform float uIconMix;
${Fa}
${za}
${de}
#define RECEIVER_CULLING
${Ce}
${Ut}
${Qe}
uniform sampler3D uGrain;
uniform vec3 uBase,uAccent,uStar,uStarlight,uAtmosphereColor;
uniform float uOpacity,uAtmosphere,uRelief,uReliefScale,uCloudPhase,uSurfaceDetail,uSettled;
${pa}
uniform vec4 uDetailSwitches,uBlast; uniform vec3 uBlastTint;
uniform int uKind;
varying vec3 vLocal,vNormal,vWorld,vCenter;
varying vec2 vTerrainUv;
varying float vRadius;
varying vec4 vGasPath;

varying vec3 vEast;
${jt}
${Ia}
uniform sampler2D uTerrainSlope;
#ifdef ORBITAL_EXPOSURE
uniform vec3 uRakingLight;
varying vec3 vLocalRake;
#endif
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
    #ifdef ORBITAL_EXPOSURE
      // At orbital scale the shelves, estuaries and outcrops break up the broad terrain map.
      vec2 outcrop=texture(uGrain,p*17.3+.21*grain.grg).rg;
      float coast=smoothstep(.22,.78,pigment+.27*(grain.r-.5)+.12*(outcrop.r-.5));
      float shoal=smoothstep(.40,.44,aux)*(1.-coast);
      sea=mix(sea,vec3(.09,.31,.29),.43*shoal);
      float rock=smoothstep(.45,.65,feature+.27*(grain.g-.65));
      land*=1.+(.27+.67*rock)*(outcrop.r-.5);
      col=mix(sea,land,coast);
      liquid=1.-coast;
    #else
      col=mix(sea,land,pigment);
    #endif
    float polar=smoothstep(.45,.97,aux);
    ice=polar; liquid*=(1.-polar); col=mix(col,vec3(.73,.83,.82),polar);
    vec2 currents=texture(uGrain,p*1.17+vec3(uCloudPhase,.281,.71)).rg;
    float weather=texture(uGrain,p*2.63+vec3(.38*currents.y,.27*currents.x,uCloudPhase)).r;
    float weatherField=.58*weather+.42*currents.x;
    #ifdef ORBITAL_EXPOSURE
      // Resolve smaller cloud banks within the seeded weather pattern in close photographs.
      vec2 billows=texture(uGrain,p*9.7+.29*currents.xyx+vec3(uCloudPhase)).rg;
      float wisps=texture(uGrain,p*29.+vec3(billows,.23)).r;
      weatherField+=.25*(billows.r-.5)+.12*(wisps-.5);
    #endif
    cloud=uDetailSwitches.x*smoothstep(.51,.69,weatherField);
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
  if(terrainWeight>0.) terrainDay=terrainDaylight(vLocalStarlight,p,length(vLocal),solar,stellarDisc,uRelief*uReliefScale);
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
    // A low secondary source shares the azimuth of the photographed sun. A crater wall
    // can catch this light while the adjacent floor lies below the local terrain horizon.
    float elevation=dot(n,uRakingLight);
    float facing=max(dot(terrainNormal,uRakingLight),0.);
    float visible=smoothstep(-.075,.075,elevation);
    if(terrainWeight>0. && facing>0. && elevation>-.5)
      visible=mix(visible,terrainDaylight(vLocalRake,p,length(vLocal),elevation,.055,uRelief*uReliefScale),terrainWeight);
    vec3 tint=mix(vec3(.92,.96,1.),uStarlight,.28);
    vec3 bounce=sqrt(max(col,vec3(0.)))*.023*(.55+.45*max(dot(terrainNormal,v),0.));
    light+=(bounce+col*tint*.62*facing*visible)*skyView;
  #endif
  // Grazing starlight catches terrain, cloud tops and minerals differently.
  // The actual stellar visibility and relief horizon still mask the bright limb.
  vec2 shoulder=orbitalGrazing(terrainNormal,v,l);
  float brightRim=shoulder.x*surfaceLight*smoothstep(-.055,.16,solar);
  vec3 rockTint=mix(col,vec3(.55,.53,.49),.17+.18*ice);
  light+=uStarlight*(brightRim*rockTint*(.57+.55*ice+.36*liquid+.20*cloud));
  #ifndef ORBITAL_EXPOSURE
    float phaseFill=smoothstep(-.88,-.03,solar)*(1.-smoothstep(.18,.76,solar));
    light+=col*vec3(.18,.225,.28)*shoulder.y*phaseFill*skyView*(.64+.36*terrainDay);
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
    #ifdef ORBITAL_EXPOSURE
      // Broken threads along the hottest flow margins, surrounded by cooler red lava.
      float thread=1.-smoothstep(.035,.115,abs(molten-.84));
      float exposed=thread*smoothstep(.72,.93,aux)*smoothstep(.40,.64,grain.r);
      light+=ember*(.13*aux*aux+.46*heat*heat)
            +vec3(1.,.82,.50)*(1.25*exposed);
    #else
      light+=ember*(.22*aux*aux+.27*heat)
            +mix(vec3(1.,.17,.016),vec3(1.,.80,.32),heat*heat)*(1.9*heat);
    #endif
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
  light=throughGas(light,vGasPath);
  if(uIconMix>0.) {
    vec3 icon=planetIconLight(textureLod(uTerrain,vTerrainUv,4.),uKind,uBase,uAccent,uAtmosphere,
      uDetailSwitches.y>.5,normalize(vNormal),normalize(cameraPosition-vWorld),normalize(uStar-vCenter));
    light=mix(light,icon,uIconMix);
  }
  gl_FragColor=vec4(light,uOpacity);
  #include <colorspace_fragment>
}`,Wa=`
#define RECEIVER_CULLING
${Ce}
uniform vec3 uColor,uStar,uStarlight;
uniform float uOpacity,uShell;
#ifdef ORBITAL_ATMOSPHERE
varying vec3 vShellEye,vLocal;
#endif
varying vec3 vWorld,vCenter;
varying float vRadius;
varying vec4 vGasPath;
void main() {
  vec3 v=normalize(cameraPosition-vWorld);
  vec3 fromCenter=(vWorld-vCenter)/vRadius;
  vec3 tangent=fromCenter-v*dot(fromCenter,v);
  float b=length(tangent);
  float impact=b*uShell;
  #ifdef ORBITAL_ATMOSPHERE
    // Trace the oblate shell in its own coordinates; a spherical altitude clamps
    // the flattened gas-giant limb to a solid stripe.
    vec3 shellRay=normalize(vLocal-vShellEye);
    impact=uShell*length(vShellEye-shellRay*dot(vShellEye,shellRay));
  #endif
  if(impact<.925) discard;
  float altitude=clamp((impact-1.)/(uShell-1.),0.,1.);
  float column=exp(-3.6*altitude)*(1.-smoothstep(.63,1.,altitude));
  vec3 n=tangent/max(b,.001), l=normalize(uStar-vWorld);
  float solar=dot(n,l), twilight=exp(-9.*abs(solar+.015));
  float day=smoothstep(-.16,.33,solar);
  float forward=pow(max(dot(-l,v),0.),5.);
  vec3 spectrum=mix(uColor,vec3(1.,.42,.16),twilight*.63)*(.49+.51*uStarlight);
  float strata=1.+.16*cos(altitude*24.)*smoothstep(0.,.25,altitude);
  float density=column*strata*(.55+1.02*forward)*(day+.23*twilight)*uOpacity;
  #ifdef ORBITAL_ATMOSPHERE
    vec3 eye=normalize(cameraPosition-vCenter);
    vec3 bearing=l-eye*dot(eye,l);
    float sunward=max(dot(n,bearing)/max(length(bearing),.001),0.);
    density*=smoothstep(.97,1.,impact)*(.18+.82*pow(sunward,5.));
  #endif
  gl_FragColor=vec4(spectrum*vGasPath.a,density*sunlight(vWorld,uStar));
  #include <colorspace_fragment>
}`,Ga=`
${de}
#define RECEIVER_CULLING
${Ce}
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
}`;function bi(o){return A(22,110,o)}function qa(o){return 30*(o/.1)**.75}const wi=o=>1-.64*o;function Va(o,e){return{visibility:A(Math.max(30,.045*e),Math.max(90,.12*e),o),detail:A(.5,1.1,o/e),tacticalMagnification:A(.16,.38,o/e)*Math.max(1,Math.min(1.45,Math.sqrt(e/1080)))}}const Na=`
${de}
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
}`,ja=`
${Le}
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
}`,_a=`
varying float vTransmission;
precision highp sampler3D;
uniform sampler3D uNoise;
uniform vec3 uColor, uGas, uHalo;
uniform float uTime,uSeed,uBloom,uPlasma,uVisible,uPoint,uFlux,uExtent,uWeight,uBlurVariance,uChartGlint;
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
    if(uChartGlint>0.) {
      vec2 axis=abs(vPoint);
      float rays=exp(-9.*min(axis.x,axis.y))*exp(-1.35*limb);
      light+=uVisible*uHalo*uChartGlint*.38*rays*smoothstep(.86,1.05,r);
    }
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
}`;function Ua(o){const e=H(o),t=[],a=[],i=[],s=[];for(let r=0;r<15;r++){const l=e()*2*Math.PI,c=e()*2-1,u=Math.sqrt(1-c*c),h=new P(u*Math.cos(l),c,u*Math.sin(l)),f=new P().crossVectors(h,Math.abs(c)>.9?new P(1,0,0):new P(0,1,0)).normalize();f.applyAxisAngle(h,e()*2*Math.PI);const d=new P().crossVectors(h,f),y=.045+.24*e()**2,g=.075+.18*e(),p=e()*6.28;for(let b=0;b<3;b++){const M=t.length/3,T=(b-1)*.012,w=m=>{const v=Math.sin(Math.PI*m);return h.clone().addScaledVector(f,(2*m-1)*g).addScaledVector(d,T+v*(.11*Math.sin(p+3.7*m)+.024*Math.sin(p*2+8*m)+T)).normalize().multiplyScalar(.981+(y+T)*v*(.83+.23*Math.sin(p+3.2*m)))};for(let m=0;m<=18;m++){const v=m/18,x=w(v),R=w(v+.001).sub(w(v-.001)).normalize();for(const S of[-1,1])t.push(x.x,x.y,x.z),a.push(R.x,R.y,R.z),i.push(S,v,p+b*.42,b===1?.029:.013);if(m<18){const S=M+2*m;s.push(S,S+1,S+2,S+2,S+1,S+3)}}}}const n=new ce;return n.setAttribute("position",new N(t,3)),n.setAttribute("aTangent",new N(a,3)),n.setAttribute("aRibbon",new N(i,4)),n.setIndex(s),n}const $a=`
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
}`,Ha=`
uniform vec3 uGas,uColor; uniform float uTime,uStrength,uFocusWeight;
varying vec3 vRibbon; varying float vLimb;
void main(){
  float w=max(0.,1.-vRibbon.x*vRibbon.x);
  float flow=.5+.5*sin(12.*vRibbon.y-3.85*uTime+vRibbon.z+.8*sin(vRibbon.y*16.+vRibbon.z));
  vec3 col=mix(uGas,uColor,.32*flow);
  gl_FragColor=vec4(col,w*w*vLimb*uStrength*uFocusWeight*(.09+.39*flow*flow));
  #include <colorspace_fragment>
}`;class Si{group=new ze;surface;arcs;halo;color;luminosity;surveyCorePixels;opticalRadius=0;uniforms;constructor(e,t,a,i,s,n,r={value:0},l={value:0}){this.color=s,this.luminosity=e.radiusSolar**2*(e.temperatureK/5772)**4,this.surveyCorePixels=2.8+1.9*Math.sqrt(e.radiusSolar),this.uniforms={uNoise:{value:i},...n,uColor:{value:this.color},uCool:{value:Et(e.temperatureK*.7)},uHalo:{value:new D(this.color.r**2.7,this.color.g**2.7,this.color.b**2.7)},uGas:{value:new D(16539961).lerp(new D(8433640),A(5400,9e3,e.temperatureK))},uTime:l,uSeed:{value:Te(e.id)%3571/317},uBloom:{value:1},uPoint:{value:0},uChartGlint:{value:0},uLightPhase:r,uVisible:{value:1},uFocusWeight:{value:1},uBlurVariance:{value:0},uFlux:{value:.57+.4*Math.min(2,this.luminosity**.22)},uExtent:{value:1},uStrength:{value:1},uSurfaceWeight:{value:1},uRadiance:{value:1},uWeight:{value:1},uPlasma:{value:1}};const c={uniforms:this.uniforms};this.surface=new G(t,new k({...c,vertexShader:je,fragmentShader:Na,transparent:!0})),this.arcs=new G(Ua(Te(e.id)),new k({...c,vertexShader:$a,fragmentShader:Ha,transparent:!0,side:Ot,depthWrite:!1,blending:Pe,forceSinglePass:!0})),this.halo=new G(a,new k({...c,vertexShader:ja,fragmentShader:_a,transparent:!0,depthWrite:!1,blending:Pe})),this.halo.frustumCulled=!1,this.halo.renderOrder=2,this.arcs.renderOrder=1,this.group.add(this.surface,this.arcs,this.halo)}update(e,t,a,i=+(e.mode==="model"),s=2*e.radius/Math.max(e.pixels,1e-6),n=+(e.mode==="model"),r){if(this.uniforms.uWeight.value=i,this.group.visible=i>0,!this.group.visible)return;const l=e.naturalPixels??e.pixels,c=r!==void 0,u=c?1:n*A(9,26,l);if(r!==void 0){const d=Math.min(this.surveyCorePixels,Math.max(2.4,.137*Math.min(r,qa(1/s)))),y=e.radius/s,g=y<2*d?d+y*y/(4*d):y;this.opticalRadius=g*s}else{const d=Math.min(e.pixels/2,1.5+1.48*this.uniforms.uFlux.value)*s;this.opticalRadius=O.lerp(d,e.radius,u)}this.group.scale.setScalar(this.opticalRadius);const h=c?i:i*n*A(10,23,l);this.uniforms.uSurfaceWeight.value=h,this.surface.material.depthWrite=h>.99,this.surface.visible=h>.001,this.surface.rotation.y=t%24*Math.PI/12,this.arcs.rotation.y=this.surface.rotation.y,this.arcs.visible=a.plasma&&u>0&&l>25;const f=this.uniforms;f.uPoint.value=1-u,f.uChartGlint.value=c?1-A(4,16,l):0,f.uExtent.value=a.bloom?3.2+6.8*(1-u):1.7,f.uPlasma.value=Number(a.plasma),f.uBloom.value=Number(a.bloom),f.uStrength.value=i*n*A(25,65,l)}photograph(e,t){this.group.scale.setScalar(e),this.opticalRadius=e,this.halo.visible=!1,this.surface.material.transparent=!1,this.surface.material.depthWrite=!0,this.arcs.visible=!0,this.uniforms.uStrength.value=1,this.uniforms.uRadiance.value=t}get weight(){return this.uniforms.uWeight.value}transmission(e,t,a){const i=this.uniforms;i.uBlurVariance.value=a*a,i.uExtent.value=Math.max(i.uExtent.value,3*a),i.uFocusWeight.value=t,this.surface.material.depthWrite=i.uSurfaceWeight.value*t>.99,i.uVisible.value=e}dispose(){this.arcs.geometry.dispose(),this.arcs.material.dispose(),this.halo.material.dispose(),this.surface.material.dispose()}}const St={ice:.92,dust:.19,bands:[[.015,.145,.23,9667984],[.14,.32,.62,12499916],[.322,.583,.96,16769980],[.59,.633,.34,11706015],[.682,.858,.72,13097439],[.869,.963,.47,15324599],[.98,.995,.22,16771279]]},Mt={ice:.78,dust:.3,bands:[[.045,.18,.15,10141128],[.235,.339,.65,13294556],[.345,.41,.27,10986939],[.605,.675,.74,14345707],[.76,.787,.36,10336712],[.91,.936,.41,14274260]]},Rt={ice:.19,dust:.93,bands:[[.035,.57,.1,12034190],[.36,.56,.23,13283738],[.58,.747,.38,13476990],[.79,.857,.22,12820623],[.9,.98,.085,12428707]]},Tt={ice:.36,dust:.49,bands:[[.08,.103,.35,9867677],[.3,.346,.59,11314597],[.411,.426,.39,13874848],[.64,.683,.77,13813419],[.79,.818,.32,10990773],[.932,.948,.42,13876894]]};function Ka(o){const e=o.appearance.seed,t=e%7,a=o.kind==="gas"?t===3?Rt:t===2?Tt:t===4?Mt:St:o.kind==="ice"?t%3===0?St:Mt:o.kind==="rocky"||t%2===0?Tt:Rt,i=1024,s=new Uint8Array(i*4),n=e%997/997*Math.PI*2,r=H(e),l=Array.from({length:17},()=>({center:r(),width:.0014+.007*r(),depth:.29+.57*r()})),c=Array.from({length:5},()=>({center:r(),frequency:600+800*r(),strength:.12+.13*r()}));for(let h=0;h<i;h++){const f=(h+.5)/i,d=f+.012*Math.sin(n+f*12)*Math.sin(Math.PI*f);let y=.8+.13*Math.sin(d*97+n+1.5*Math.sin(d*28))+.07*Math.sin(d*411+2.7*Math.sin(d*59+n));for(const{center:m,frequency:v,strength:x}of c){const R=m-d;R>0&&R<.16&&(y+=x*Math.exp(-22*R)*Math.sin(v*R*(1+4*R)))}let g=1;for(const{center:m,width:v,depth:x}of l)g*=1-x*(1-O.smoothstep(Math.abs(d-m),0,v));let p=0,b=0,M=0,T=0;for(const[m,v,x,R]of a.bands){const S=Math.min(.013,(v-m)*.27),z=x*O.smoothstep(d,m,m+S)*(1-O.smoothstep(d,v-S,v));p+=z,b+=z*(R>>16),M+=z*(R>>8&255),T+=z*(R&255)}const w=h*4;if(p>0){const m=.65+.36*y+.08*Math.sin(n+d*39);s[w]=Math.min(255,b/p*m),s[w+1]=Math.min(255,M/p*m),s[w+2]=Math.min(255,T/p*(m+.038*Math.sin(d*49+n))),s[w+3]=Math.round(255*Math.min(1,p*y*g))}}const u=new $e(s,i,1);return u.colorSpace=Dt,u.generateMipmaps=!0,u.minFilter=He,u.magFilter=ee,u.needsUpdate=!0,{texture:u,optics:new le(a.ice,a.dust)}}const Me=Math.PI*2,$t=new P(0,1,0);function Xa(o,e){const t=o.appearance.seed,a=j(o),i=Xe(o,e),s=H(t),n=[];let r=Math.max(1,o.appearance.rings?.outerRadius??0);for(let l=0;l<i;l++){const c=Wt(t,l),u=1.65+s()*.8,h=.008+.032*s(),f=(r+c+u)/(1-h),d=new _().setFromEuler(new Zt((s()-.5)*.12,s()*Me,o.axialTilt,"ZYX")).multiply(new _().setFromAxisAngle($t,s()*Me));n.push({id:o.id+".moon."+(l+1),name:o.name+" "+["I","II","III","IV"][l],radius:a*c,orbit:f,gap:u,inner:n[l-1],plane:d,eccentricity:h,phase:s()*Me,period:(o.kind==="gas"?.095:.065)*f**1.5}),r=f*(1+h)+c}return n}function Ht(o,e){return o.phase+Me*(e%o.period/o.period)}function Kt(o,e,t,a){const i=o.settings,s=i.zoom,n=u=>u.radius*V(i.object("Moon",u.id),s),r=t.inner,l=r?Kt(o,e,r,a)*(1+r.eccentricity)+n(r):a*Math.max(1,(e.appearance.rings?.outerRadius??0)*i.factor("naturalRings",o.mix,e.id)),c=a*t.gap*i.factor("moonOrbits",s,t.id);return(l+n(t)+c)/(1-t.eccentricity)}function Mi(o,e,t,a){const i=o.settings,s=j(e)*V(i.object("Planet",e.id),i.zoom),n=Kt(o,e,t,s),r=Ht(t,i.days("moonOrbit",a,t.id)),l=t.eccentricity;let c=r;for(let u=0;u<2;u++)c-=(c-l*Math.sin(c)-r)/(1-l*Math.cos(c));return new P(n*(Math.cos(c)-l),0,-n*Math.sqrt(1-l*l)*Math.sin(c)).applyQuaternion(t.plane)}function Ri(o,e,t){return o.setFromAxisAngle($t,Ht(e,t)+Math.PI).premultiply(e.plane)}function Ti(o,e,t,a,i){const s=e.light,n=e.orbitRadius(o.id),r=new ze,l=new ze;r.add(l),t.add(r),l.rotation.z=o.axialTilt;const c=o.appearance.rings,u=c?Ka(o):null,h=new le(c?.innerRadius??0,c?.outerRadius??0),f=1+o.appearance.atmosphere*(o.kind==="desert"?.105:.071),d=new G(i.sphere,new k({vertexShader:bt,fragmentShader:wt,transparent:!0,uniforms:{...i.medium,uBase:{value:new D(o.appearance.color)},uAccent:{value:new D(o.appearance.accent)},...s,uReceiver:{value:a},...vt(),...i.surfaces.uniforms(o.kind,o.appearance.seed),uGrain:{value:i.noise},uFineSurfaceLight:i.fineSurfaceLight,uCloudPhase:i.clouds,uWeatherTime:i.activity,uSurfaceDetail:{value:0},uMeshSegments:{value:i.sphere.parameters.widthSegments},uDetailSwitches:i.detailSwitches,uSettled:{value:0},uRingMap:{value:u?.texture??null},uCasterMask:{value:0},uRingNormal:{value:new P(-Math.sin(o.axialTilt),Math.cos(o.axialTilt),0)},uRingBounds:{value:h},uRingOpacity:{value:c?.opacity??0},uIconMix:{value:0},uOpacity:{value:1},uAtmosphere:{value:o.appearance.atmosphere},uAtmosphereColor:{value:new D(o.appearance.atmosphereColor)}}}));l.add(d);let y=null;o.kind==="gas"&&(y=new G(i.sphere,new k({vertexShader:Ea,fragmentShader:Ba,transparent:!0,depthWrite:!1,uniforms:{...d.material.uniforms,uCloudShell:{value:1.017},uOpacity:{value:0}}})),y.scale.setScalar(1.017),y.visible=!1,l.add(y));let g=null;o.appearance.atmosphere>0&&(g=new G(i.sphere,new k({vertexShader:je,fragmentShader:Wa,transparent:!0,depthWrite:!1,side:Jt,blending:Pe,uniforms:{...i.medium,uColor:{value:new D(o.appearance.atmosphereColor)},uShell:{value:f},uCasterMask:d.material.uniforms.uCasterMask,uNearbyCount:d.material.uniforms.uNearbyCount,uNearby:d.material.uniforms.uNearby,...s,uReceiver:{value:a},uOpacity:{value:o.appearance.atmosphere}}})),g.scale.setScalar(f),o.kind==="gas"&&(g.scale.y*=.955),g.renderOrder=1,l.add(g));let p=null;u&&c&&(p=new G(new ea(c.innerRadius,c.outerRadius,192),new k({vertexShader:je,fragmentShader:Ga,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Ot,uniforms:{...i.medium,uColor:{value:new D(c.color)},...s,uReceiver:{value:-1},uInner:{value:c.innerRadius},uOuter:{value:c.outerRadius},uRingMap:{value:u.texture},uCasterMask:{value:0},uNearbyCount:d.material.uniforms.uNearbyCount,uNearby:d.material.uniforms.uNearby,uOptics:{value:u.optics},uOpacity:{value:c.opacity}}})),p.rotation.x=Math.PI/2,p.renderOrder=2,l.add(p));const b=Array.from({length:192},(w,m)=>{const v=m/192*Math.PI*2,x=n;return e.orbitalOffset(Math.cos(v)*x,Math.sin(v)*x)}),M=new ta(new ce().setFromPoints(b),new aa({color:8894150,transparent:!0,opacity:.18,depthWrite:!1}));t.add(M);const T=Xa(o,a).map(w=>{const m=(o.appearance.seed^Math.imul(1+Math.floor(w.phase*937),2654435761))>>>0,v=new k({vertexShader:bt,fragmentShader:wt,transparent:!0,uniforms:{...d.material.uniforms,...i.surfaces.uniforms("rocky",m,!0),uMeshSegments:{value:i.moonSphere.parameters.widthSegments},uSettled:{value:0},uBase:{value:new D("#778492")},uAccent:{value:new D("#c4c6bd")},...vt(),uRingBounds:{value:new le},uReceiver:{value:-1},uCasterMask:{value:0},uAtmosphere:{value:0},uIconMix:{value:0},uOpacity:{value:1}}}),x=new G(i.moonSphere,v);return t.add(x),{data:w,mesh:x}});return{data:o,index:a,moons:T,orbitRadius:n,root:r,tilt:l,surface:d,clouds:y,atmosphere:g,rings:p,orbit:M}}function Qa(o,e,t,a){const i=e/Math.max(1,t);o.uReliefScale.value=.78+.1*O.smoothstep(i,.35,1.65),o.uMeshSegments.value=O.clamp(e*.32,12,a)}function zi(o,e,t,a){o.surface.geometry=e,Qa(o.surface.material.uniforms,t,a,e.parameters.widthSegments),o.clouds&&(o.clouds.geometry=e)}function Pi(o,e,t,a,i,s){o.root.position.copy(t),o.root.scale.setScalar(a),o.surface.rotation.y=Bt(o.data,e.spinDays(o.data,i)),o.surface.material.uniforms.uIconMix.value=0,o.surface.material.uniforms.uSurfaceDetail.value=1,o.surface.material.uniforms.uOpacity.value=1,o.surface.material.uniforms.uAtmosphere.value=s.atmosphere?o.data.appearance.atmosphere:0,o.atmosphere&&(o.atmosphere.visible=s.atmosphere,o.atmosphere.material.uniforms.uOpacity.value=o.data.appearance.atmosphere),o.clouds&&(o.clouds.visible=s.weather,o.clouds.rotation.y=o.surface.rotation.y,o.clouds.material.uniforms.uOpacity.value=1);const n=o.data.appearance.rings;if(o.rings&&n){const r=e.settings.factor("naturalRings",e.mix,o.data.id);o.rings.visible=s.rings,o.rings.scale.setScalar(r),o.surface.material.uniforms.uRingBounds.value.set(n.innerRadius*r,n.outerRadius*r),o.surface.material.uniforms.uRingOpacity.value=s.rings?n.opacity:0}}function Li(o){o.surface.material.dispose(),o.clouds?.material.dispose();for(const e of o.moons)e.mesh.material.dispose();o.atmosphere?.material.dispose(),o.orbit.geometry.dispose(),o.orbit.material.dispose(),o.rings?.geometry.dispose(),o.rings?.material.uniforms.uRingMap.value.dispose(),o.rings?.material.dispose()}function Re(o,e,t,a,i=!1,s=-1/0){const n=e/(2*a),r=t/(2*a);let l=1/0,c=-1/0,u=1/0,h=-1/0,f=-1/0,d=1/0;for(const[w,m,v]of o)l=Math.min(l,w-n*m),c=Math.max(c,w+n*m),u=Math.min(u,v-r*m),h=Math.max(h,v+r*m),f=Math.max(f,m),d=Math.min(d,m);const y=(l+c)/2,g=(u+h)/2,p=(f+d)/2,b=Math.max(s,(c-l)/(2*n),(h-u)/(2*r),f+(f-d)*.08+1e-5),M=(w,m)=>{const v=o.map(([R,S,z])=>[(R-w)*a/(b-S),(z-m)*a/(b-S)]);let x=1/0;for(let R=1;R<v.length;R++)for(let S=0;S<R;S++){const z=v[R][0]-v[S][0],C=v[R][1]-v[S][1];x=Math.min(x,z*z+C*C)}return Math.sqrt(x)},T={center:[y,p,g],distance:b-p,gap:M(y,g)};if(i){const w=Math.max(0,n*b-(c-l)/2),m=Math.max(0,r*b-(h-u)/2);for(const v of[.25,-.25,.5,-.5,.75,-.75,1,-1]){const x=y+v*w,R=g+v*m,S=M(x,R);S>T.gap+1&&(T.center=[x,p,R],T.gap=S)}}return T}const zt=2*Math.PI,Ya=3,Za=2;function Ja(o){const e=zt*o(),t=zt*o(),a=2*o()-1,i=Math.sqrt(1-a*a),s=Math.sin(e),n=Math.cos(e),r=Math.sin(t),l=Math.cos(t);return[[n*l-a*s*r,i*r,-s*l-a*n*r],[i*s,a,i*n],[n*r+a*s*l,-i*l,-s*r+a*n*l]]}function B(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}const _e=[[1,0,0],[0,1,0],[0,0,1]];function ei(o){return Math.min(Re(o,760,570,1e3).gap,Re(o,750,505,1120).gap,Re(o,670,560,840).gap)}function Ue(o,e,t=!0,a){const i=H(Te("chart-planes/"+e)),s=[];for(let u=1;u<o.length;u++){const h=o[u];for(let f=0;f<u;f++){const d=o[f];s.push([h[0]-d[0],h[1]-d[1],h[2]-d[2]])}}s.sort((u,h)=>B(u,u)-B(h,h));let n=-1,r;const l=u=>{if(t&&!s.every(d=>{const y=B(d,u[0]),g=B(d,u[1]),p=B(d,u[2]);return y*y+p*p>=Ya**2&&g*g+Math.min(y*y,p*p)>=Za**2}))return;const h=o.map(d=>[B(d,u[0]),B(d,u[1]),B(d,u[2])]);if(a&&!a(h))return;const f=ei(h);f>n&&(n=f,r=u)};l(_e);const c=o.length<=12?512:4096;for(let u=0;u<8192&&(u<c||!r);u++)l(Ja(i));for(const u of[.16,.08,.04,.02,.01])for(let h=0;r&&h<8;h++){const f=n;for(let d=0;d<3;d++)for(const y of[-1,1]){const g=(d+1)%3,p=(d+2)%3,b=r[g],M=r[p],T=Math.cos(u),w=y*Math.sin(u),m=[...r];m[g]=b.map((v,x)=>v*T+M[x]*w),m[p]=M.map((v,x)=>v*T-b[x]*w),l(m)}if(n===f)break}return r}function Ci(o,e){const t=Ue(o,e,!0,a=>{const i=a.map(s=>s[1]);return Math.max(...i)-Math.min(...i)>5&&a.every(s=>s.every(n=>Math.abs(n)<=Ta))});return t&&o.map(a=>[B(a,t[0]),B(a,t[1]),B(a,t[2])])}const ti=new P(0,1,0);class Ye{profile=va();time=new ga;zoom=0;orbitalSpread=0;get interstellarScale(){return this.factor("systems")*(1+4*this.orbitalSpread)}namespace="";bodyReferences=new Map;smallestRadius={Moon:1/0,Planet:1/0};shipScale=1;bodyLimit=1/0;get smallestDisplayedBodyRadius(){return this.bodyLimit}setShipReferences(e){this.bodyReferences.clear(),this.smallestRadius={Moon:1/0,Planet:1/0};const t=(a,i,s)=>{this.smallestRadius[a]=Math.min(this.smallestRadius[a],s),this.bodyReferences.set(this.subject(a,i),{family:a,radius:s})};for(const a of e)a.planets.forEach((i,s)=>{const n=j(i);t("Planet",i.id,n);for(let r=0;r<Xe(i,s);r++)t("Moon",i.id+".moon."+(r+1),n*Wt(i.appearance.seed,r))});this.updateShipScale()}updateShipScale(){const{Moon:e,Planet:t}=this.profile.objects;let a=Math.min(this.smallestRadius.Moon*Math.min(e.near,e.far),this.smallestRadius.Planet*Math.min(t.near,t.far));for(const i in this.profile.overrides){const s=this.bodyReferences.get(i),n=this.profile.overrides[i].object;if(!s||!n)continue;const r=this.profile.objects[s.family];a=Math.min(a,s.radius*Math.min(n.near??r.near,n.far??r.far))}this.bodyLimit=a,this.shipScale=Math.min(1,1.9*a/Gt.Capital)}subject(e,t){return"view/"+this.namespace+"/"+e+"/"+t}object(e,t){const a=this.profile.objects[e],i=t&&this.profile.overrides[this.subject(e,t)]?.object,s=i?{...a,...i}:a,n=ya(e,s.fallback);return n===s.fallback?s:{...s,fallback:n}}days(e,t,a){const i=this.time.hasIndividualClocks?this.subject(gt[e],a):void 0;return this.time.sample(e,t,i)/xa[e]}prepare(e,t,a,i=1){this.zoom=Se(t),this.updateShipScale(),this.orbitalSpread=1-A(Math.log(26),Math.log(320),Math.log(Math.max(1,t))),this.time.update(e,this.zoom,this.profile.curves,this.profile.overrides,a,i)}factor(e,t=this.zoom,a){const i=this.profile.curves[e],s=gt[e],n=s&&a&&this.profile.overrides[this.subject(s,a)]?.curves?.[e];return V(n?{...i,...n}:i,t)}}class Ai extends Ye{constructor(e){super(),this.main=e,this.profile=e.profile,this.namespace=e.namespace}main;object(e,t){const a=super.object(e,t);return{...a,far:a.near,minimum:0,threshold:0,fallback:"model"}}days(e,t,a){return this.main.days(e,t,a)}}function We(o,e,t){const a=e.matrixWorldInverse.elements,i=-(a[2]*o.x+a[6]*o.y+a[10]*o.z+a[14]);return 2*Math.max(e.near,i)/(Math.max(1,t)*e.projectionMatrix.elements[5])}class ai{constructor(e,t=new Ye){this.space=e,this.settings=t,this.orbitalRotation=new _().setFromAxisAngle(ti,e.system.plane.node);const a=Math.cos(e.system.plane.node),i=Math.sin(e.system.plane.node);this.chartOrbitAxes={u:this.orbitalOffset(a,i),v:this.orbitalOffset(-i,a)},this.light=ba(this.origin,Et(e.system.star.temperatureK)),this.baseOrbits=ca(e.system);for(const s of e.system.planets)this.orbitSamples.set(s.id,{planet:s,day:NaN,x:0,z:0});e.system.planets.forEach((s,n)=>this.moons.set(s.id,Array.from({length:Xe(s,n)},(r,l)=>s.id+".moon."+(l+1)))),this.flightFrame={bodies:e.bodies,center:(s,n)=>{const r=this.orbitBearing(s,n*e.daysPerSecond),l=this.orbitRadius(s);return[r.x*l,0,r.z*l]},scaleAt:s=>s?this.attachmentScale(s):V(this.settings.object("Star",e.system.star.id),this.mix)},this.measureSurvey(),this.updateOrigin(),this.layout()}space;settings;origin=new P;orbitalRotation;chartOrbitAxes;light;flightFrame;baseOrbits;orbits=new Map;orbitSamples=new Map;attachments=new Map;eventPoints=new WeakMap;moons=new Map;planetScales=new Map;camera;height=1;surveyRadius=0;hazeTransmission=1;surveyBounds=[];mix=0;boundaryScale=1;updateOrigin(){this.origin.set(...this.space.system.position).multiplyScalar(mt*this.settings.interstellarScale)}surveyCenter(){return new P(...this.space.system.position).multiplyScalar(mt*this.settings.factor("systems",1))}updateCamera(e,t){this.camera=e,this.height=t,this.updateOrigin(),this.mix=Se(e.position.distanceTo(this.origin)),this.layout()}layout(){this.placeOrbits(this.settings.orbitalSpread,this.settings.zoom)}measureSurvey(){this.surveyRadius=this.placeOrbits(0);const e=16,t=this.surveyRadius/Math.cos(Math.PI/e),a=Math.max(pt(this.space.system),...this.space.system.planets.map(i=>{const s=this.settings.object("Planet",i.id),n=Math.max(this.settings.factor("naturalRings",0,i.id),this.settings.factor("naturalRings",1,i.id));return j(i)*Math.max(s.near,s.far)*Math.max(1,(i.appearance.rings?.outerRadius??0)*n)}));this.surveyBounds.length=0;for(let i=0;i<e;i++){const s=2*Math.PI*i/e;this.surveyBounds.push({offset:this.orbitalOffset(t*Math.cos(s),t*Math.sin(s)).toArray(),radius:a})}}placeOrbits(e,t){const a=(c,u)=>t===void 0?Math.max(this.settings.factor(c,0,u),this.settings.factor(c,1,u)):this.settings.factor(c,t,u),i=(c,u)=>{const h=this.settings.object(c,u);return t===void 0?Math.max(h.near,h.far):V(h,t)};let n=pt(this.space.system)*i("Star",this.space.system.star.id),r=0,l=0;for(const c of this.space.system.planets){const u=a("orbits",c.id),h=a("naturalRings",c.id);r===0&&(n+=8*u);const f=i("Planet",c.id),d=j(c)*f*Math.max(1,(c.appearance.rings?.outerRadius??0)*h),y=c.orbit.radiusAU,g=48*Math.log2(1+1.8*y)+210*y*e,p=Math.max(l+(g-r)*u,n+d+5*u);l=p,r=g,t!==void 0&&(this.orbits.set(c.id,p),this.planetScales.set(c.id,f),this.attachments.set(c.id,f),this.boundaryScale=p/this.baseOrbits.get(c.id)),n=p+d}return n}orbitRadius(e){return this.orbits.get(e)}get outerOrbitRadius(){const e=this.space.system.planets;return this.orbitRadius(e[e.length-1].id)}get outerOrbitPixels(){const e=this.camera?We(this.origin,this.camera,this.height):.01;return this.outerOrbitRadius/e}get localTraffic(){const e=this.height*Math.min(1,this.camera?.aspect??1);return Va(this.outerOrbitPixels,e)}flightDetailAt(e){const{detail:t,visibility:a}=this.localTraffic,i=e.distanceTo(this.origin)/this.outerOrbitRadius;return 1-(1-t)*a*(1-A(1,2,i))}orbitBearing(e,t){const a=this.orbitSamples.get(e),i=this.settings.days("planetOrbit",t,e);if(i!==a.day){const s=a.planet,n=ua(s,i*Math.min(1,s.orbit.periodDays/40));a.day=i,a.x=Math.cos(n),a.z=Math.sin(n)}return a}centerDays(e,t){const a=this.orbitBearing(e,t),i=this.orbitRadius(e);return new P(a.x*i,0,a.z*i)}center(e,t){return this.centerDays(e,t*this.space.daysPerSecond)}spinDays(e,t){return this.settings.days("planetSpin",t,e.id)*Math.min(1,e.rotationHours/96)}orbitalOffset(e,t){return new P(e,0,t).applyQuaternion(this.orbitalRotation)}global(e){return e.clone().applyQuaternion(this.orbitalRotation).add(this.origin)}local(e){return e.clone().sub(this.origin).applyQuaternion(this.orbitalRotation.clone().invert())}look(e,t,a,i,s){const n=this.camera?We(a,this.camera,this.height):.01,r=this.camera?Se(this.camera.position.distanceTo(a)):this.mix,l=Object.hasOwn(Gt,e),c=l?t*this.settings.shipScale:t,u=this.settings.object(e,i);if(s&&(e==="Fighter"||e==="Capital")&&(u.fallback==="light"||u.fallback==="icon")){const h=s.tacticalMagnification??0;s={...s,visibility:1,resolveHull:!0,tacticalRadius:h*(e==="Fighter"?4.5:8)}}return yt(u,c,r,n,s,l)}sizePlanet(e,t){const a=this.look("Planet",j(e),t,e.id);if(a.mode==="model"&&a.naturalPixels&&a.naturalPixels<44){const s=A(2.5,8,a.naturalPixels),n=A(38,135,this.outerOrbitPixels),r=1+1.2*s*n*(1-A(9,44,a.naturalPixels));a.radius*=r,a.pixels*=r}const i=a.radius/j(e);return this.planetScales.set(e.id,i),this.attachments.set(e.id,i),a}planetScale(e){return this.planetScales.get(e)}ringMetrics(e,t,a,i=!1,s=0,n=Pa(t,i),r=!1,l,c=!1){const u=this.space.planet(e),h=this.planetScale(e),f=this.space.ringRadius(e),d=Math.max(1.15,(u.appearance.rings?.outerRadius??0)*this.settings.factor("naturalRings",this.mix,e)),y=(j(u)*d+.15)*h,g=Math.max(y,f*h),p=g*(r?da:1);this.attachments.set(e,g/f);const b=Bt(u,this.spinDays(u,s*this.space.daysPerSecond))+ha(u,t),M=Math.cos(u.axialTilt),T=Math.sin(u.axialTilt),w=new P,m=new P,v=new P;let x=0,R=1/0;for(let F=0;F<n;F++){const oe=b-Ma(F),re=p*Math.cos(oe);if(t==="Gate"?m.copy(wa(f,l)).multiplyScalar(g/f).applyQuaternion(this.orbitalRotation).add(a):m.set(re*M,re*T,-p*Math.sin(oe)).add(a),!this.camera){w.copy(m);break}v.copy(m).project(this.camera);const Y=Math.abs(v.z)>1?1/0:Math.max(Math.abs(v.x),Math.abs(v.y));if((F===0||Y<R)&&(R=Y,x=F,w.copy(m)),Y<=1)break}const S=this.camera?Se(this.camera.position.distanceTo(w)):this.mix,z=this.settings.object(t,e);let C=Math.min(1,V(z,S),V(this.settings.object("Planet",e),S),V(this.settings.object("Moon"),S));for(const F of this.moons.get(e)??[])C=Math.min(C,V(this.settings.object("Moon",F),S));const E=Math.min(Sa(u)*C,this.settings.smallestDisplayedBodyRadius)*Ra(t,i),W=this.camera?We(w,this.camera,this.height):.01,X=Math.max(28,2*z.minimum),te=A(X,X*2,p/W),ae=Math.min(z.threshold,Math.max(3,z.threshold*.25)),Q=z.fallback==="icon"||z.fallback==="light"?z.threshold+(ae-z.threshold)*te:z.threshold,ie=c&&z.fallback==="icon"?Math.min(Q,2.8):Q;return{look:yt({...z,near:1,far:1,threshold:ie},E,S,W,void 0,!0),world:w,sector:x,scale:p/f,moduleScale:E/p,physicalRadius:E}}attachmentScale(e){return this.attachments.get(e)??1}capitalPoint(e,t,a){const i=this.space.center(t,a),s=this.space.ringRadius(t),n=this.space.rulebook.combat.capital.range,r=Math.hypot(e[0]-i[0],e[1]-i[1],e[2]-i[2]),l=A(s+n,s+3*n,r);if(l>=1)return this.combatPoint(e,a);const c=this.near(e,t,a);return l>0?c.lerp(this.combatPoint(e,a),l):c}combatPoint(e,t){const a=this.space.system.planets;if(!a.length)return new P(...e);const i=a.map(l=>{const c=this.space.center(l.id,t);return Math.hypot(e[0]-c[0],e[1]-c[1],e[2]-c[2])}),s=Math.max(1e-6,Math.min(...i)),n=new P;let r=0;for(let l=0;l<a.length;l++){const c=1-A(1,1.8,i[l]/s);c&&(n.addScaledVector(this.near(e,a[l].id,t),c),r+=c)}return n.multiplyScalar(1/r)}near(e,t,a){const i=this.space.center(t,a);return new P(e[0]-i[0],e[1]-i[1],e[2]-i[2]).multiplyScalar(this.attachmentScale(t)).add(this.center(t,a))}eventPoint(e,t){let a=this.eventPoints.get(e);if(!a||a.time!==t){const i=this.closestPlanet(e,t);a={time:t,planet:i,bearing:this.center(i,t).normalize(),offset:new P(...e).sub(new P(...this.space.center(i,t)))},this.eventPoints.set(e,a)}return a.bearing.clone().multiplyScalar(this.orbitRadius(a.planet)).addScaledVector(a.offset,this.attachmentScale(a.planet))}motionSampler(e){if(e.kind!=="transfer")return a=>this.near(La(this.space,e,a),e.kind==="orbit"?e.berth.planetId:e.to.planetId,a);const t=Ca(this.flightFrame,e);return a=>new P(...t(a))}motion(e,t){return this.motionSampler(e)(t)}closestPlanet(e,t){let a=this.space.system.planets[0],i=1/0;for(const s of this.space.system.planets){const n=this.space.center(s.id,t),r=Math.hypot(e[0]-n[0],e[2]-n[2]);r<i&&(a=s,i=r)}return a.id}}class Oi{constructor(e,t=new Ye){this.galaxy=e,this.settings=t;const a=/^1\.[0-6]\.\d+-strategic\d+$/.test(e.world.generator.version),i=e.world.systems.map(n=>n.position),s=a?Ue(i,e.world.seed)??Ue(i,e.world.seed,!1)??_e:_e;this.chartRight=new P(...s[0]),this.chartUp=new P(...s[1]),this.chartDown=new P(...s[2]),this.chartRotation=new _().setFromRotationMatrix(new we().makeBasis(this.chartRight,this.chartDown.clone().negate(),this.chartUp)),t.namespace=JSON.stringify([e.world.systems[0].id,e.world.seed]),t.setShipReferences(e.world.systems),this.systems=new Map([...e.systems].map(([n,r])=>[n,new ai(r,t)])),this.measureFraming()}galaxy;settings;systems;chartRight;chartDown;chartUp;chartRotation;framed;galaxyCenter=new P;galaxyBounds=[];fitChart=(e,t,a)=>{if(this.framed?.width===e&&this.framed.height===t&&this.framed.focal===a)return this.framed.view;let i=-1/0;const s=[...this.systems.values()].map(p=>{const b=p.surveyCenter(),M=b.dot(this.chartUp);return i=Math.max(i,M+p.surveyRadius*a/50),[b.dot(this.chartRight),M,b.dot(this.chartDown)]}),n=Math.min(50,Math.min(e,t)*.13),r=s.length>6,l=Re(s,Math.max(1,e-2*n),Math.max(1,t-2*n),a,r,r?i:-1/0),[c,u,h]=l.center,f=this.chartRight.clone().multiplyScalar(c).addScaledVector(this.chartUp,u).addScaledVector(this.chartDown,h),d=Math.min(16,Math.max(10,l.gap-42)),y=r&&l.gap>=12?Math.max(5,(l.gap-d)/2):1/0,g={center:f.toArray(),rotation:this.chartRotation,distance:l.distance,ringRadius:y};return this.framed={width:e,height:t,focal:a,view:g},g};measureFraming(){this.framed=void 0;const e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0),a=[...this.systems.values()].map(i=>{i.measureSurvey();const s=i.surveyCenter();return e.min(s.clone().addScalar(-i.surveyRadius)),t.max(s.clone().addScalar(i.surveyRadius)),{center:s,radius:i.surveyRadius}});this.galaxyCenter.addVectors(e,t).multiplyScalar(.5),this.galaxyBounds.length=0;for(const i of a)this.galaxyBounds.push({offset:i.center.sub(this.galaxyCenter).toArray(),radius:i.radius})}system(e){return this.systems.get(e)}captureMapPoint(e,t){return this.mapPointAnchor(e,t).project}systemAtMapPoint(e,t){return this.mapPointAnchor(e,t).systemId}mapPointAnchor(e,t){const a=e.clone().divideScalar(this.settings.interstellarScale);let i,s=r=>r.copy(a).multiplyScalar(this.settings.interstellarScale),n=1/0;for(const r of this.systems.values()){const l=e.clone().sub(r.origin),c=l.lengthSq(),u=r.outerOrbitRadius**2;if(!(c>4*u)){c<=u&&c<n&&(n=c,i=r.space.system.id,s=h=>h.copy(r.origin).add(l));for(const h of r.space.system.planets){const f=r.centerDays(h.id,t).applyQuaternion(r.orbitalRotation),d=l.distanceToSquared(f);if(d>u||d>=n)continue;n=d,i=r.space.system.id;const y=l.clone().sub(f),g=f.normalize();s=p=>p.copy(r.origin).addScaledVector(g,r.orbitRadius(h.id)).add(y)}}}return{systemId:i,project:s}}prepare(e,t,a,i=1){this.settings.prepare(e,t,a,i);for(const s of this.systems.values())s.updateOrigin()}updateCamera(e,t){for(const a of this.systems.values())a.updateCamera(e,t)}}const ii=`
uniform mat4 uInverseProjection;
varying vec3 vRay;
void main() {
  vec4 eye = uInverseProjection * vec4(position.xy,-1.,1.);
  vRay = transpose(mat3(viewMatrix))*eye.xyz;
  gl_Position = vec4(position.xy,0.,1.);
}`,si=`
#define FILTER_ORBITAL_SHADOWS
${Vt}
${de}
uniform vec3 uBlack;
uniform bool uDustLanes;
uniform vec4 uDetonation; uniform vec3 uFlashTint;
uniform float uReach;
uniform float uSurvey;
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
  vec3 sky=(.0030+.0175*band*(.24+.76*dust))*tint*lanes;
  if(uSurvey>0.) {
    // Two distant sheets of cirrus. A dolly crosses the nearer filaments
    // against the deeper light, including when looking down on the chart.
    vec3 farLayer=ray+cameraPosition/310000.;
    vec3 nearLayer=ray+cameraPosition/125000.;
    vec2 broad=textureLod(uMediumNoise,farLayer*.86+vec3(.69,.31,.16),1.).rg;
    vec3 grain=nearLayer*vec3(2.4,1.3,1.8)+broad.r*.28;
    vec2 folds=textureLod(uMediumNoise,grain,1.).rg;
    float thread=textureLod(uMediumNoise,grain*2.7+folds.g*.21,1.).r;
    float latitude=dot(farLayer,vec3(.54,.075,-.838))+.36*(broad.g-.50);
    float ridge=exp(-19.*latitude*latitude);
    float dustLane=abs(latitude+.12*(folds.g-.5)+.07*(thread-.5));
    float shadow=uDustLanes ? .32+.68*smoothstep(.008,.074,dustLane) : 1.;
    float lit= smoothstep(.34,.72,.44*broad.r+.38*folds.r+.18*thread);
    vec3 scatter=mix(vec3(.23,.44,.67),vec3(.76,.44,.28),smoothstep(.41,.65,.82*broad.r+.18*folds.r));
    sky+=uSurvey*ridge*shadow*scatter*(.007+.103*lit*lit);
  }
  return sky;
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
}`;class Di{scene=new kt;medium;triangle=new ce;gas;target=new Ft(1,1,{depthBuffer:!1,stencilBuffer:!1,colorSpace:Dt,minFilter:ee,magFilter:ee});shadowTargets=[this.target.clone(),this.target.clone()];lastView=new we;lastProjection=new we;shadowTiles=new ka;warming=!1;lastTarget;layers=new Float32Array(4*I);casters=new Float32Array(4*Z*I);casterTexture=new $e(this.casters,Z,I,Ct,At);castersDirty=!0;stars=[];fullRadiance=new Float32Array(4*I);dirty=!0;black=new D(197898);constructor(e){this.casterTexture.name="Host-relative planetary shadow spheres",this.medium={uMediumNoise:{value:e},uOrbitLayer:{value:this.layers},uOrbitFill:{value:new Float32Array(I)},uCastVolumeShadows:{value:!1},uGasPlanets:{value:this.casterTexture},uMediumEnabled:{value:!0},uGasStarCount:{value:0},uGasStars:{value:new Float32Array(4*I)},uGasRadiance:{value:new Float32Array(4*I)}},this.gas=new k({vertexShader:ii,fragmentShader:si,depthTest:!1,depthWrite:!1,uniforms:{...this.medium,...this.shadowTiles.uniforms,uBlack:{value:this.black},uInverseProjection:{value:new we},uReach:{value:6e4},uSurvey:{value:0},uDustLanes:{value:!0},uDetonation:{value:new ia(0,0,0,0)},uFlashTint:{value:new D(1,.4,.13)},uDustTexelAngle:{value:0}}}),this.triangle.setAttribute("position",new N([-1,-1,0,3,-1,0,-1,3,0],3));const t=new G(this.triangle,this.gas);t.frustumCulled=!1,this.scene.add(t)}setDetonation(e,t){const a=this.gas.uniforms.uFlashTint.value;t&&!a.equals(t)&&(a.copy(t),this.dirty=!0);const i=this.gas.uniforms.uDetonation.value;e&&!i.equals(e)?(i.copy(e),this.dirty=!0):!e&&i.w>0&&(i.w=0,this.dirty=!0)}setDustLanes(e){this.gas.uniforms.uDustLanes.value!==e&&(this.gas.uniforms.uDustLanes.value=e,this.dirty=!0)}setSurvey(e){this.gas.uniforms.uSurvey.value!==e&&(this.gas.uniforms.uSurvey.value=e,this.dirty=!0)}setStars(e){this.stars=e.map(({position:t,frame:a})=>({position:t,frame:a,transmission:1})),this.medium.uGasStarCount.value=e.length,e.forEach(({data:t,star:a},i)=>{const s=a.luminosity,n=540*O.clamp(s**.32,.5,2.3),r=4*i;this.medium.uGasStars.value[r+3]=1/n;const{r:l,g:c,b:u}=a.color,h=.0057*O.clamp(s**.18,.62,1.65),f=Te(t.id)/2**32;this.medium.uGasRadiance.value.set([h*l**1.65,h*c**1.65,h*u**1.65,f],r)}),this.fullRadiance.set(this.medium.uGasRadiance.value),this.dirty=!0}updateOrbitalLight(e,t,a){const i=e.matrixWorld.elements,s=.5*t*e.projectionMatrix.elements[5];let n=!1;for(let r=0;r<this.stars.length;r++){const{frame:l,position:c}=this.stars[r],u=l.light,h=l.space.system.planets.length,f=i[12]-c.x,d=i[13]-c.y,y=i[14]-c.z,g=Math.max(e.near,Math.hypot(f,d,y)),p=f*i[8]+d*i[9]+y*i[10],b=u.uStarRadius.value,M=l.outerOrbitRadius*1.8+4*b;let T=0;if(p+M>e.near&&l.hazeTransmission>.001)for(let z=0;z<h;z++){const C=u.uPlanets.value[z];if(C.w<=0)continue;const L=Math.max(e.near,Math.hypot(C.x-i[12],C.y-i[13],C.z-i[14]));T=Math.max(T,2*s*C.w/L)}const w=2*s*l.outerOrbitRadius/g,v=(.22+.78*O.smoothstep(Math.abs(d)/g,.025,.4))*O.smoothstep(T,.65,3.5)*O.smoothstep(w,10,37),x=l.settings.orbitalSpread**2*O.smoothstep(T,4,14),R=Math.max(x,v),S=4*r;if(this.store(this.layers,S+3,R),!!R&&(n=!0,this.store(this.medium.uOrbitFill.value,r,.34+.66*x/R),this.store(this.layers,S,b),this.store(this.layers,S+1,M),this.store(this.layers,S+2,Math.max(.3,b*.22)),!!a))for(let z=0;z<Z;z++){const C=u.uPlanets.value[z],L=4*(Z*r+z);this.store(this.casters,L+3,z<h?C.w:0),!(z>=h||!C.w)&&(this.store(this.casters,L,C.x-c.x),this.store(this.casters,L+1,C.y-c.y),this.store(this.casters,L+2,C.z-c.z))}}return this.castersDirty&&(this.casterTexture.needsUpdate=!0,this.castersDirty=!1),n}store(e,t,a){const i=Math.fround(a);e[t]!==i&&(e[t]=i,e===this.casters&&(this.castersDirty=!0),this.dirty=!0)}background(e,t,a,i,s,n=!1,{width:r,height:l}=e.domElement){if(!i)return this.black;const c=this.updateOrbitalLight(t,l,s),u=s&&c,h=u||s&&this.warming,f=h?this.shadowTargets[a?1:0]:this.target,d=Math.round(256*Math.min(1,Math.sqrt(12/Math.max(1,this.stars.length)))),g=Math.min(1,(h?a?480:320:d)/Math.max(r,l)),p=Math.max(1,Math.round(r*g)),b=Math.max(1,Math.round(l*g));(f!==this.lastTarget||f.width!==p||f.height!==b)&&(f.setSize(p,b),this.lastTarget=f,this.dirty=!0),this.shadowTiles.uniforms.uShadowViewport.value.set(p,b);const M=!this.lastView.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix);this.shadowTiles.update(t,l,this.stars,this.layers,u,this.dirty||M,n)&&(this.dirty=!0),this.medium.uCastVolumeShadows.value=u;const T=this.medium.uGasStars.value,w=t.matrixWorld.elements;for(let v=0;v<this.stars.length;v++){const x=this.stars[v],R=x.position,S=4*v,z=T[S+3];if(x.transmission!==x.frame.hazeTransmission){x.transmission=x.frame.hazeTransmission;for(let W=S;W<S+3;W++)this.medium.uGasRadiance.value[W]=this.fullRadiance[W]*x.transmission;this.dirty=!0}const C=Math.fround((R.x-w[12])*z),L=Math.fround((R.y-w[13])*z),E=Math.fround((R.z-w[14])*z);T[S]===C&&T[S+1]===L&&T[S+2]===E||(T[S]=C,T[S+1]=L,T[S+2]=E,this.dirty=!0)}const m=e.getRenderTarget();return(this.dirty||M)&&(this.gas.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.gas.uniforms.uReach.value=t.far,this.gas.uniforms.uDustTexelAngle.value=2/(b*t.projectionMatrix.elements[5]),this.lastView.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),f.scissorTest&&f.scissor.set(0,0,1,1),e.setRenderTarget(f),e.render(this.scene,t),this.dirty=!1),e.setRenderTarget(m),f.texture}prepare(e,t){const a=[this.target,...this.shadowTargets];this.warming=!0;for(const i of a)i.scissorTest=!0;try{this.background(e,t,!1,!0,!1),this.background(e,t,!1,!0,!0),this.background(e,t,!0,!0,!0)}finally{this.warming=!1,this.dirty=!0;for(const i of a)i.scissorTest=!1,i.scissor.set(0,0,i.width,i.height)}}invalidate(){this.dirty=!0}dispose(){this.shadowTiles.dispose(),this.casterTexture.dispose(),this.gas.dispose(),this.triangle.dispose(),this.target.dispose();for(const e of this.shadowTargets)e.dispose()}}const oi=`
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
}`,ri=`
uniform sampler2D uTerrain;
varying vec2 vUv;
void main() {
  vec2 d=max(2.5/vec2(textureSize(uTerrain,0)),vec2(.00078,.00156));
  float lat=(vUv.y-.5)*3.14159265;
  float x=(texture2D(uTerrain,vUv+vec2(d.x,0.)).r-texture2D(uTerrain,vUv-vec2(d.x,0.)).r)/max(.055,cos(lat));
  float y=texture2D(uTerrain,vUv+vec2(0.,d.y)).r-texture2D(uTerrain,vUv-vec2(0.,d.y)).r;
  vec2 slopes=.05*vec2(x/(6.2831853*d.x),y/(3.14159265*d.y));
  gl_FragColor=vec4(clamp(.5+.40*slopes,0.,1.),0.,1.);
}`,ni=[.049,.055,.072,.057,.043,.026,.056,.08];function Ge(o,e){return Ve.indexOf(o)*2+(e>>>4&1)}function li(o){return new P((o>>>8)/16777216,o&1?1:-1,((o>>>5&255)/255-.5)*.47)}const qe=4,ci=4096;function ki(){return new sa(1,384,192)}function Pt(o){const e=new Ft(o,o/2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,wrapS:Ke,minFilter:He,magFilter:ee}),t=e.clone();return t.texture.format=It,{terrain:e,slopes:t}}const Lt="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";class Fi{constructor(e,t,a=1024){this.inspectionRenderer=t,this.layers=Array.from({length:Ve.length*2},()=>{const i=Pt(a);return{base:i,uTerrain:{value:i.terrain.texture},uTerrainSlope:{value:i.slopes.texture}}}),this.geology=new k({vertexShader:Lt,fragmentShader:oi,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:e},uKind:{value:0},uVariant:{value:0}}}),this.quad=new G(new oa(2,2),this.geology),this.scene.add(this.quad)}inspectionRenderer;layers;resident=new Set;iconAtlas;geology;slopes=new k({vertexShader:Lt,fragmentShader:ri,uniforms:{uTerrain:{value:null}},depthTest:!1,depthWrite:!1});scene=new kt;camera=new ra;quad;close;closeLayer=-1;row=0;paintingSlopes=!1;paint(e,t,a,i,s=0,n=a.terrain.height){const r=i?a.slopes:a.terrain,l=e.getRenderTarget();try{this.geology.uniforms.uKind.value=Math.floor(t/2),this.geology.uniforms.uVariant.value=t%2,this.slopes.uniforms.uTerrain.value=a.terrain.texture,this.quad.material=i?this.slopes:this.geology,r.scissorTest=n<r.height,r.scissor.set(0,s,r.width,n),e.setRenderTarget(r),r.texture.generateMipmaps=s+n>=r.height,e.render(this.scene,this.camera)}finally{r.texture.generateMipmaps=!0,e.setRenderTarget(l)}}compile(e){const t=e.getRenderTarget(),a=this.quad.material;try{const{base:i}=this.layers[0];for(const[s,n]of[[this.geology,i.terrain],[this.slopes,i.slopes]])this.quad.material=s,e.setRenderTarget(n),e.compile(this.scene,this.camera)}finally{this.quad.material=a,e.setRenderTarget(t)}}bake(e,t){for(const a of this.bakeLayers(e,t));}enableIconAtlas(){if(!this.iconAtlas){const{width:e,height:t}=this.layers[0].base.terrain;this.iconAtlas=new na(null,e>>qe,t>>qe,this.layers.length),this.iconAtlas.wrapS=Ke,this.iconAtlas.minFilter=this.iconAtlas.magFilter=ee,this.iconAtlas.needsUpdate=!0}return this.iconAtlas}*bakeLayers(e,t){t||this.resetClose();const a=t&&Ge(t.kind,t.seed);for(const[i,{base:s}]of this.layers.entries())a!==void 0&&a!==i||(this.paint(e,i,s,!1),this.paint(e,i,s,!0),this.iconAtlas&&e.copyTextureToTexture(s.terrain.texture,this.iconAtlas,null,new P(0,0,i),qe),this.resident.add(i),yield)}resetClose(){if(this.closeLayer>=0){const e=this.layers[this.closeLayer];e.uTerrain.value=e.base.terrain.texture,e.uTerrainSlope.value=e.base.slopes.texture}this.closeLayer=-1,this.row=0,this.paintingSlopes=!1}closeMaps(e){return this.close??=Pt(Math.min(ci,e.capabilities.maxTextureSize))}*prepareRefinement(e){const t=this.closeMaps(e);for(const a of[t.terrain,t.slopes])e.initRenderTarget(a),yield}refine(e,t,a){const i=Ge(t,a);this.closeLayer!==i&&(this.resetClose(),this.closeLayer=i);const s=this.closeMaps(e),n=this.layers[i];if(n.uTerrain.value===s.terrain.texture)return;const r=Math.min(64,s.terrain.height-this.row);this.paint(e,i,s,this.paintingSlopes,this.row,r),this.row+=r,!(this.row<s.terrain.height)&&(this.row=0,this.paintingSlopes&&(n.uTerrain.value=s.terrain.texture,n.uTerrainSlope.value=s.slopes.texture),this.paintingSlopes=!0)}uniforms(e,t,a=!1){const i=Ve.indexOf(e),s=Ge(e,t);this.inspectionRenderer&&!this.resident.has(s)&&this.bake(this.inspectionRenderer,{kind:e,seed:t});const{uTerrain:n,uTerrainSlope:r}=this.layers[s];return{uKind:{value:i},uTerrain:n,uTerrainSlope:r,uMapFrame:{value:li(t)},uReliefScale:{value:.78},uRelief:{value:ni[i]*(a?1.38:.87+.26*((t>>>3)%127)/126)}}}dispose(){this.iconAtlas?.dispose();for(const{base:e}of this.layers)e.terrain.dispose(),e.slopes.dispose();this.close?.terrain.dispose(),this.close?.slopes.dispose(),this.quad.geometry.dispose(),this.geology.dispose(),this.slopes.dispose()}}function Ii(){const e=new Uint8Array(524288),t=H(36682),a=[4,8,16,32],i=[.52,.27,.14,.07],s=c=>c*c*(3-2*c),n=a.map(c=>Float32Array.from({length:c**3},t));function r(c,u,h,f){const d=a[f],y=n[f],g=Math.floor(c),p=Math.floor(u),b=Math.floor(h),M=s(c-g),T=s(u-p),w=s(h-b);let m=0;for(let v=0;v<2;v++)for(let x=0;x<2;x++)for(let R=0;R<2;R++)m+=y[(g+R&d-1)+d*((p+x&d-1)+d*(b+v&d-1))]*(R?M:1-M)*(x?T:1-T)*(v?w:1-w);return m}for(let c=0;c<64;c++)for(let u=0;u<64;u++)for(let h=0;h<64;h++){let f=0,d=0;for(let g=0;g<4;g++){const p=a[g]/64,b=i[g],M=r(h*p,u*p,c*p,g);f+=b*M,d+=b*(1-Math.abs(2*M-1))}const y=2*(h+64*(u+64*c));e[y]=Math.round(255*f),e[y+1]=Math.round(255*d)}const l=new la(e,64,64,64);return l.format=It,l.wrapS=l.wrapT=l.wrapR=Ke,l.magFilter=ee,l.minFilter=He,l.generateMipmaps=!0,l.needsUpdate=!0,l}export{Di as N,Ai as O,ai as S,Oi as V,Pi as a,xi as b,ei as c,Li as d,Ri as e,Qa as f,li as g,ki as h,Ii as i,Fi as j,Si as k,zi as l,Mi as m,Ti as n,qa as o,Fa as p,bi as q,wi as r,Ci as s,Ge as t,We as u,ti as v,Ye as w,ci as x};
