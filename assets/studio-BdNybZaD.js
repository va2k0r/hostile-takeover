const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./segugio-C69CIWB5.js","./three-yVuF7QFE.js","./RoomEnvironment-BGwkIJ6B.js","./worksCatalog-BmsWEu3T.js","./factions-5CJdxnGX.js","./identity-BueWskFF.js","./random-fbURcrJ2.js","./schema-DbK63DfB.js"])))=>i.map(i=>d[i]);
import{_ as $}from"./preload-helper-PPVm8Dsz.js";import{l as N,a4 as J,S as K,M as Z,V as O,a as ee,a5 as L,$ as te,O as oe,Q as ie,t as ae}from"./three-yVuF7QFE.js";const z="./assets/ship-voxel/";async function re(t){const o=await fetch(z+t+"-hull.bin.gz");if(!o.ok)throw new Error("Impossibile caricare il volume");let i=await o.arrayBuffer();const c=new Uint8Array(i);if(c[0]===31&&c[1]===139){const u=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));i=await new Response(u).arrayBuffer()}const r=new DataView(i);if(r.getUint32(0)!==1213486641)throw new Error("Formato del volume sconosciuto");const s=u=>r.getUint32(4+u*4,!0),I=new O(s(0),s(1),s(2)),S=s(3),g=s(4),v=new Uint16Array(i,28,S*3),y=new Int8Array(i,28+v.byteLength,S*3),e=y.byteOffset+y.byteLength,a=new Uint32Array(g*6);for(let u=0;u<g;u++){const h=e+u*16,j=r.getUint32(h,!0),G=r.getUint32(h+4,!0),Y=r.getUint32(h+8,!0),X=r.getUint32(h+12,!0),m=u*6;a[m]=j,a[m+1]=G,a[m+2]=Y,a[m+3]=j,a[m+4]=Y,a[m+5]=X}const l=new ee;return l.setAttribute("position",new L(v,3)),l.setAttribute("normal",new L(y,3,!0)),l.setIndex(new L(a,1)),l.computeBoundingSphere(),{geometry:l,dimensions:I,occupied:s(5)}}const ne=`
  uniform vec3 grid;
  varying vec3 uvw, smoothN, worldP;
  void main() {
    uvw = position / grid;
    smoothN = normal;
    worldP = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(worldP, 1.);
  }`,se=`
  uniform sampler2D skin;
  uniform vec3 grid;
  uniform bool clay;
  #ifdef OBLIQUE
  uniform sampler2D obliqueSkin;
  uniform vec3 photoRight[4], photoUp[4];
  #endif
  varying vec3 uvw, smoothN, worldP;
  vec4 plate(vec2 uv, vec2 cell) {
    vec2 inset = vec2(1./768., 1./384.);
    return texture2D(skin, (cell + clamp(uv, inset, 1. - inset)) / vec2(2., 3.));
  }
  float visibility(float alpha, float depth, float size) {
    float gap = abs((alpha * 255. - 32.) / 223. - depth) * size;
    return mix(.035, 1., 1. - smoothstep(4., 29., gap));
  }
  void main() {
    vec3 n = normalize(smoothN);
    vec3 face = normalize(cross(dFdx(worldP), dFdy(worldP)));
    vec3 eye = normalize(cameraPosition - worldP);
    if (clay) {
      vec3 light = normalize(vec3(-.5, 1., .48));
      float shape = max(0., dot(n, light));
      float stepLight = max(0., dot(face, light));
      gl_FragColor = vec4(vec3(.33,.40,.39) * (.44 + .90 * shape + .12 * stepLight), 1.);
      return;
    }
    vec4 xx = plate(vec2(uvw.z, 1. - uvw.y), vec2(float(n.x > 0.), 2.));
    vec4 yy = plate(uvw.xz, vec2(float(n.y < 0.), 0.));
    vec4 zz = plate(vec2(uvw.x, 1. - uvw.y), vec2(float(n.z < 0.), 1.));
    vec3 w = pow(abs(n), vec3(3.4)) + .0001;
    w *= vec3(visibility(xx.a, uvw.x, grid.x), visibility(yy.a, uvw.y, grid.y),
              visibility(zz.a, uvw.z, grid.z));
    // At inspection angles that coincide with a source plate, favour that actual
    // image on the first visible surface. Oblique views stay mapped to the hull.
    vec3 axial = pow(abs(eye), vec3(20.)) * 3.;
    vec4 ex = plate(vec2(uvw.z, 1. - uvw.y), vec2(float(eye.x > 0.), 2.));
    vec4 ey = plate(uvw.xz, vec2(float(eye.y < 0.), 0.));
    vec4 ez = plate(vec2(uvw.x, 1. - uvw.y), vec2(float(eye.z < 0.), 1.));
    axial *= vec3(visibility(ex.a, uvw.x, grid.x), visibility(ey.a, uvw.y, grid.y),
                  visibility(ez.a, uvw.z, grid.z));
    vec3 colour = xx.rgb*w.x + yy.rgb*w.y + zz.rgb*w.z
                + ex.rgb*axial.x + ey.rgb*axial.y + ez.rgb*axial.z;
    colour /= max(.0001, dot(w + axial, vec3(1.)));
    #ifdef OBLIQUE
    // Each extra photograph contributes only to its own visible surface. Never
    // project the lit forward pod onto the hull hiding behind it in that photo.
    vec3 local = (uvw - .5) * grid;
    vec3 sum = vec3(0.);
    float total = 0.;
    for (int i = 0; i < 4; i++) {
      vec3 forward = cross(photoRight[i], photoUp[i]);
      vec2 uv = vec2(dot(local, photoRight[i]), -dot(local, photoUp[i])) / vec2(768.,512.) + .5;
      vec2 cell = vec2(float(i % 2), float(i / 2));
      vec4 photo = texture2D(obliqueSkin, (cell + clamp(uv,.002,.998)) * .5);
      float depth = (photo.a * 255. - 144.) / .28;
      float visible = 1. - smoothstep(4., 13., abs(depth - dot(local, forward)));
      float weight = visible * smoothstep(.03, .44, dot(n,forward))
          * pow(max(0., dot(eye,forward)), 5.);
      sum += photo.rgb * weight;
      total += weight;
    }
    colour = mix(colour, sum / max(.0001, total), min(.91,total));
    #endif
    gl_FragColor = vec4(colour, 1.);
  }`;async function le(){const[t,o]=await Promise.all([new N().loadAsync(z+"segugio-oblique.webp"),fetch(z+"segugio-cameras.json")]);if(!o.ok)throw new Error("Impossibile caricare le inquadrature");const i=await o.json();return t.flipY=!1,t.anisotropy=4,{obliqueSkin:{value:t},photoRight:{value:i.map(c=>new O().fromArray(c.right))},photoUp:{value:i.map(c=>new O().fromArray(c.up))}}}async function ce(t="morsa"){const[o,i,c]=await Promise.all([re(t),new N().loadAsync(z+t+"-skin.webp"),t==="segugio"?le():void 0]);i.flipY=!1,i.wrapS=i.wrapT=J,i.anisotropy=4;const r=new K({uniforms:{skin:{value:i},grid:{value:o.dimensions},clay:{value:!1},...c},defines:c?{OBLIQUE:1}:{},vertexShader:ne,fragmentShader:se}),s=new Z(o.geometry,r);return s.position.copy(o.dimensions).multiplyScalar(-.5),{...o,mesh:s}}const f=t=>document.getElementById(t),n=f("view"),B=f("status"),x=f("reference"),U=f("compare"),E=f("rotate"),_=f("clay"),V=Array.from(document.querySelectorAll("[data-angle]")),C=[...V,E,_],D=x?.querySelector("img"),T=n.hasAttribute("data-pair"),F=()=>x?.hidden===!1,Q={quarter:[-.66,.64],top:[0,Math.PI/2-1e-4],side:[0,0],stern:[Math.PI/2,0],belly:[0,-Math.PI/2+1e-4]};let[A,w]=Q.quarter,k=1,b=!1,H=0,p=!0,d;function M(t,o){t.setAttribute("aria-pressed",String(o))}function W(t){V.forEach(o=>M(o,o.dataset.angle===t))}function P(){b=!1,M(E,!1)}function R(t,o){A+=t,w=Math.max(-Math.PI/2+1e-4,Math.min(Math.PI/2-1e-4,w+o)),W(),p=!0}function q(t){k=Math.max(.45,Math.min(2.4,k*t)),p=!0}async function ue(){C.forEach(e=>e.disabled=!0);const t=new te,o=new oe(-1,1,1,-1,1,12e3),i=new ie({antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setClearColor(0,0),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.append(i.domElement);const[c,r]=await Promise.all([ce(T?"segugio":"morsa"),T?$(()=>import("./segugio-C69CIWB5.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(async e=>(e.lightHangar(t,i),(await e.loadSegugio()).body)):void 0]),{mesh:s,dimensions:I,occupied:S}=c;t.add(s);const g=r?new ae({color:9675936,roughness:.8}):void 0;r&&(t.add(r),i.setScissorTest(!0));const v=f("resolution");v&&(v.textContent=I.toArray().join(" × ")+" · 1 px",v.title=S.toLocaleString("it-IT")+" voxel occupati"),B.hidden=!0,n.dataset.ready="true",C.forEach(e=>e.disabled=F());function y(){const e=n.clientWidth,a=Math.max(1,n.clientHeight),l=r?Math.floor(e/2):e;if(!l)return;const u=l/a,h=Math.max(r?390:460,(r?765:986)/u)*k;o.top=h/2,o.bottom=-o.top,o.right=o.top*u,o.left=-o.right,o.updateProjectionMatrix(),o.position.set(Math.sin(A)*Math.cos(w),Math.sin(w),Math.cos(A)*Math.cos(w)).multiplyScalar(6200),o.lookAt(0,0,0),r&&(r.visible=!0,s.visible=!1,i.setScissor(0,0,l,a),i.setViewport(0,0,l,a),i.render(t,o),r.visible=!1,s.visible=!0,i.setScissor(e-l,0,l,a),i.setViewport(e-l,0,l,a)),i.render(t,o),p=!1}new ResizeObserver(()=>{i.setSize(n.clientWidth,n.clientHeight,!1),p=!0}).observe(n),i.setAnimationLoop(e=>{const a=Math.min(.05,(e-H)/1e3);H=e,!(document.hidden||F())&&(b&&!d&&R(a*.105,0),p&&y())}),V.forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.angle;[A,w]=Q[a],k=1,P(),W(a),p=!0})),E.onclick=()=>{b=!b,M(E,b)},_.onclick=()=>{const e=s.material.uniforms.clay;e.value=!e.value,M(_,e.value),g&&(t.overrideMaterial=e.value?g:null);const a=f("format");a&&(a.textContent=e.value?"Geometria senza texture":"Volume a voxel"),p=!0},n.addEventListener("contextmenu",e=>e.preventDefault()),n.addEventListener("pointerdown",e=>{e.button!==0&&e.button!==2||(e.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(e.pointerId),d={id:e.pointerId,x:e.clientX,y:e.clientY},P())}),n.addEventListener("pointermove",e=>{!d||d.id!==e.pointerId||(R((d.x-e.clientX)*.007,(e.clientY-d.y)*.006),d.x=e.clientX,d.y=e.clientY)}),n.addEventListener("lostpointercapture",()=>{d=void 0}),n.addEventListener("wheel",e=>{e.preventDefault(),q(Math.exp(Math.sign(e.deltaY)*.085))},{passive:!1}),n.addEventListener("keydown",e=>{const a={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};if(a[e.key])P(),R(...a[e.key]);else if(e.key==="+"||e.key==="=")q(.9);else if(e.key==="-")q(1.1);else return;e.preventDefault()})}U&&x&&D&&(U.onclick=()=>{const t=x.hidden;t&&!D.getAttribute("src")&&(D.src=z+"morsa-study.webp"),x.hidden=!t,n.hidden=t,P(),M(U,t),C.forEach(o=>o.disabled=t||n.dataset.ready!=="true"),p=!0});ue().catch(t=>{B.hidden=!1,B.textContent=T?"Impossibile caricare il confronto 3D. Ricarica per riprovare.":"Il volume 3D non è disponibile. Puoi aprire il riferimento 2D.",console.error(t)});
