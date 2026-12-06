import"./modulepreload-polyfill-B5Qt9EMX.js";import{l as G,a4 as H,S as X,M as _,V as Q,a as $,a5 as E,$ as J,O as K,Q as Z}from"./three-yVuF7QFE.js";const U="./assets/ship-voxel/";async function ee(){const a=await fetch(U+"morsa-hull.bin.gz");if(!a.ok)throw new Error("Impossibile caricare il volume");let t=await a.arrayBuffer();const n=new Uint8Array(t);if(n[0]===31&&n[1]===139){const l=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));t=await new Response(l).arrayBuffer()}const r=new DataView(t);if(r.getUint32(0)!==1213486641)throw new Error("Formato del volume sconosciuto");const c=l=>r.getUint32(4+l*4,!0),k=new Q(c(0),c(1),c(2)),m=c(3),x=c(4),e=new Uint16Array(t,28,m*3),o=new Int8Array(t,28+e.byteLength,m*3),j=o.byteOffset+o.byteLength,p=new Uint32Array(x*6);for(let l=0;l<x;l++){const b=j+l*16,O=r.getUint32(b,!0),N=r.getUint32(b+4,!0),q=r.getUint32(b+8,!0),W=r.getUint32(b+12,!0),v=l*6;p[v]=O,p[v+1]=N,p[v+2]=q,p[v+3]=O,p[v+4]=q,p[v+5]=W}const h=new $;return h.setAttribute("position",new E(e,3)),h.setAttribute("normal",new E(o,3,!0)),h.setIndex(new E(p,1)),h.computeBoundingSphere(),{geometry:h,dimensions:k,occupied:c(5)}}const te=`
  uniform vec3 grid;
  varying vec3 uvw, smoothN, worldP;
  void main() {
    uvw = position / grid;
    smoothN = normal;
    worldP = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(worldP, 1.);
  }`,ae=`
  uniform sampler2D skin;
  uniform vec3 grid;
  uniform bool clay;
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
    gl_FragColor = vec4(colour / max(.0001, dot(w + axial, vec3(1.))), 1.);
  }`;async function ie(){const[a,t]=await Promise.all([ee(),new G().loadAsync(U+"morsa-skin.webp")]);t.flipY=!1,t.wrapS=t.wrapT=H,t.anisotropy=4;const n=new X({uniforms:{skin:{value:t},grid:{value:a.dimensions},clay:{value:!1}},vertexShader:te,fragmentShader:ae}),r=new _(a.geometry,n);return r.position.copy(a.dimensions).multiplyScalar(-.5),{...a,mesh:r}}const d=a=>document.getElementById(a),i=d("view"),I=d("status"),y=d("reference"),R=d("compare"),A=d("rotate"),D=d("clay"),B=Array.from(document.querySelectorAll("[data-angle]")),C=[...B,A,D],T=y.querySelector("img"),V={quarter:[-.66,.64],top:[0,Math.PI/2-1e-4],side:[0,0],stern:[Math.PI/2,0]};let[z,f]=V.quarter,P=1,w=!1,F=0,u=!0,s;function g(a,t){a.setAttribute("aria-pressed",String(t))}function Y(a){B.forEach(t=>g(t,t.dataset.angle===a))}function M(){w=!1,g(A,!1)}function S(a,t){z+=a,f=Math.max(-Math.PI/2+1e-4,Math.min(Math.PI/2-1e-4,f+t)),Y(),u=!0}function L(a){P=Math.max(.45,Math.min(2.4,P*a)),u=!0}async function oe(){C.forEach(e=>e.disabled=!0);const a=new J,t=new K(-1,1,1,-1,1,12e3),n=new Z({antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.append(n.domElement);const{mesh:r,dimensions:c,occupied:k}=await ie();a.add(r);const m=d("resolution");m.textContent=c.toArray().join(" × ")+" · 1 px",m.title=k.toLocaleString("it-IT")+" voxel occupati",I.hidden=!0,i.dataset.ready="true",C.forEach(e=>e.disabled=!y.hidden);function x(){const e=i.clientWidth/Math.max(1,i.clientHeight),o=Math.max(460,986/e)*P;t.top=o/2,t.bottom=-t.top,t.right=t.top*e,t.left=-t.right,t.updateProjectionMatrix(),t.position.set(Math.sin(z)*Math.cos(f),Math.sin(f),Math.cos(z)*Math.cos(f)).multiplyScalar(6200),t.lookAt(0,0,0),n.render(a,t),u=!1}new ResizeObserver(()=>{n.setSize(i.clientWidth,i.clientHeight,!1),u=!0}).observe(i),n.setAnimationLoop(e=>{const o=Math.min(.05,(e-F)/1e3);F=e,!(document.hidden||!y.hidden)&&(w&&!s&&S(o*.105,0),u&&x())}),B.forEach(e=>e.addEventListener("click",()=>{const o=e.dataset.angle;[z,f]=V[o],P=1,M(),Y(o),u=!0})),A.onclick=()=>{w=!w,g(A,w)},D.onclick=()=>{const e=r.material.uniforms.clay;e.value=!e.value,g(D,e.value),d("format").textContent=e.value?"Geometria senza texture":"Volume a voxel",u=!0},i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("pointerdown",e=>{e.button!==0&&e.button!==2||(e.preventDefault(),i.focus({preventScroll:!0}),i.setPointerCapture(e.pointerId),s={id:e.pointerId,x:e.clientX,y:e.clientY},M())}),i.addEventListener("pointermove",e=>{!s||s.id!==e.pointerId||(S((s.x-e.clientX)*.007,(e.clientY-s.y)*.006),s.x=e.clientX,s.y=e.clientY)}),i.addEventListener("lostpointercapture",()=>{s=void 0}),i.addEventListener("wheel",e=>{e.preventDefault(),L(Math.exp(Math.sign(e.deltaY)*.085))},{passive:!1}),i.addEventListener("keydown",e=>{const o={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};if(o[e.key])M(),S(...o[e.key]);else if(e.key==="+"||e.key==="=")L(.9);else if(e.key==="-")L(1.1);else return;e.preventDefault()})}R.onclick=()=>{const a=y.hidden;a&&!T.getAttribute("src")&&(T.src=U+"morsa-study.webp"),y.hidden=!a,i.hidden=a,M(),g(R,a),C.forEach(t=>t.disabled=a||i.dataset.ready!=="true"),u=!0};oe().catch(a=>{I.hidden=!1,I.textContent="Il volume 3D non è disponibile. Puoi aprire il riferimento 2D.",console.error(a)});
