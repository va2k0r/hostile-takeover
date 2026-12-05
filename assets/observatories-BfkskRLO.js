import{r as B}from"./random-fbURcrJ2.js";import{t as f,$ as C,C as u,b6 as G,a1 as g,a2 as N,a3 as W,G as w,a as D,F as P,an as I,b7 as L,M as p,P as V,S as h,V as $,K as k,A as j,ay as O,J as M,w as H}from"./three-CAf6gxW1.js";const z={salvage:{rock:12878164,deep:4728353,vapor:15311980,glow:16758376,fills:7847129,side:1},inspector:{rock:8228747,deep:2571082,vapor:10078936,glow:14150127,fills:14586456,side:-1},quarantine:{rock:12702949,deep:3758967,vapor:8243199,glow:9754623,fills:16757633,side:-1}},F=`
  varying vec3 localDirection;
  varying vec3 worldNormal;
  varying vec3 worldPoint;
  void main() {
    localDirection = normalize(position);
    worldNormal = normalize(mat3(modelMatrix) * normal);
    worldPoint = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.);
  }
`,A=`
  float randomField(vec3 p) {
    p = fract(p * .3183099 + vec3(.19, .37, .7)) * 17.;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(mix(randomField(i), randomField(i + vec3(1,0,0)), f.x),
      mix(randomField(i + vec3(0,1,0)), randomField(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(randomField(i + vec3(0,0,1)), randomField(i + vec3(1,0,1)), f.x),
      mix(randomField(i + vec3(0,1,1)), randomField(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float terrain(vec3 p) {
    float sum = 0., amplitude = .55;
    for (int i = 0; i < 6; i++) {
      sum += amplitude * noise(p);
      p = (p.yzx * 2.11 + vec3(1.7, 4.6, 8.3));
      amplitude *= .48;
    }
    return sum;
  }
`,J=`
  varying vec3 localDirection;
  varying vec3 worldNormal;
  varying vec3 worldPoint;
  uniform vec3 sunlight;
  uniform vec3 stone;
  uniform vec3 basalt;
  uniform vec3 atmosphere;
  uniform float worldSeed;
  uniform float iceWorld;
  ${A}
  void main() {
    vec3 p = normalize(localDirection), n = normalize(worldNormal), eye = normalize(cameraPosition - worldPoint);
    vec3 q = p * vec3(4.5, 6., 4.5) + worldSeed;
    float land = terrain(q + 1.9 * terrain(q * .55));
    float bed = terrain(q * 3.2 + land * 3.5);
    float fine = terrain(q * 13. + bed * 3.);
    float cracks = 1. - smoothstep(.015, .07, abs(terrain(q * 2.7 + 4. * bed) - .55));
    float bands = sin(p.y * 47. + land * 16. + bed * 2.) * .5 + .5;
    float raised = mix(.2 * bands, .21 * (1. - cracks), iceWorld);
    vec3 color = mix(basalt, stone, smoothstep(.26, .85, land * .79 + bed * .22 + raised));
    color *= .72 + fine * .49;
    float ozone = pow(1. - max(0., dot(n, eye)), 4.7);
    float day = smoothstep(-.19, .89, dot(n, sunlight));
    float polar = smoothstep(.62, .99, abs(p.y + .13 * land));
    float frost = max(iceWorld * .57, .12) * polar;
    color = mix(color, vec3(.57, .75, .83), frost);
    float cloud = smoothstep(.57, .82, terrain(q * vec3(1.4, 3.1, 1.2) + vec3(bed * 2., 12., 3.)));
    color = mix(color, atmosphere * (.52 + fine * .35), cloud * (.24 + .42 * iceWorld));
    gl_FragColor = vec4(color * (.032 + 1.85 * day) + atmosphere * ozone * (.03 + .48 * day), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,K=`
  varying vec3 worldNormal;
  varying vec3 worldPoint;
  uniform vec3 atmosphere;
  uniform vec3 sunlight;
  void main() {
    vec3 eye = normalize(cameraPosition - worldPoint), n = normalize(worldNormal);
    float path = pow(1. - abs(dot(n, eye)), 7.);
    float sun = smoothstep(-.3, .72, dot(n, sunlight));
    gl_FragColor = vec4(atmosphere * path * (.06 + 1.5 * sun), path * (.14 + .5 * sun));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function E(e,c){const{rock:o,deep:t,vapor:i,side:r}=z[e],a=e==="quarantine"?4.55:e==="salvage"?5.65:3.56,n={sunlight:{value:new $(e==="salvage"?-.73:-.53,.58,.25).normalize()},stone:{value:new u(o)},basalt:{value:new u(t)},atmosphere:{value:new u(i)},worldSeed:{value:c*2.4+(e==="salvage"?1:7)},iceWorld:{value:e==="quarantine"?1:0}},s=new p(new k(a,128,84),new h({uniforms:n,vertexShader:F,fragmentShader:J}));s.position.set(r*(a*.98+.56),e==="inspector"?3.7:3.25,-15.7),s.rotation.z=.33-.12*c;const d=new p(new k(a*1.026,100,64),new h({uniforms:n,vertexShader:F,fragmentShader:K,side:O,transparent:!0,depthWrite:!1,blending:j}));return s.add(d),s}function Q(e,c){const o=B(e),t=new w,i=[],r=[],a=new u(c);for(let d=0;d<1600;d++){i.push((o()-.5)*92,(o()-.5)*71,-31-o()*31);const v=.15+o()**3*.74;r.push(v*(a.r*.36+.64),v*(a.g*.36+.64),v*(a.b*.36+.64))}const n=new D;n.setAttribute("position",new P(i,3)),n.setAttribute("color",new P(r,3)),t.add(new I(n,new L({vertexColors:!0,size:.073,sizeAttenuation:!0,transparent:!0,opacity:.73,depthWrite:!1})));const s=new p(new V(125,96),new h({uniforms:{tint:{value:a},salt:{value:e*.011}},vertexShader:"varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
      varying vec2 q; uniform vec3 tint; uniform float salt;
      ${A}
      void main() {
        vec3 p = vec3((q.x - .5) * 11., (q.y - .5) * 7., salt);
        float bank = terrain(p + terrain(p * 1.2));
        float veil = exp(-8. * pow(q.y - .62 + .64 * (q.x - .5), 2.));
        gl_FragColor = vec4(vec3(.003, .005, .008) + tint * .028 * veil * pow(bank, 2.), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return s.position.z=-66,t.add(s),t}const m=new f({color:3950412,metalness:.67,roughness:.64}),y=new f({color:9209216,metalness:.58,roughness:.77}),R=new f({color:5326906,metalness:.57,roughness:.76}),x=new f({color:1712936,metalness:.6,roughness:.69}),b=new f({color:13015147,emissive:16753763,emissiveIntensity:2.5,roughness:.35}),_=new f({color:12180459,emissive:7653887,emissiveIntensity:2.6,roughness:.38});function l(e,c,o,t,i,r,a,n){const s=new p(new H(r,a,n),c);return s.position.set(o,t,i),e.add(s),s}function T(){const e=new w;l(e,m,0,0,0,4.5,.325,.52),l(e,y,-1.72,.165,0,1.4,.57,.82),l(e,x,-2.29,.25,0,.34,.27,.73);for(let o=0;o<7;o++)l(e,_,-2.469,.27,(o-3)*.084,.025,.04,.058);for(const o of[-.49,.49]){for(let r=0;r<4;r++){const a=-1.06+r*.663;l(e,r%2?R:y,a,-.02,o,.6,.48,.44);for(let n=0;n<5;n++)l(e,m,a-.264+n*.122,.007,o,.027,.525,.48);l(e,b,a,-.233,1.51*o,.055,.061,.041)}const t=new p(new M(.194,.275,.81,12),m);t.rotation.z=Math.PI/2,t.position.set(1.76,-.04,o),e.add(t);const i=new p(new M(.168,.18,.076,15),_);i.rotation.z=Math.PI/2,i.position.set(2.193,-.04,o),e.add(i)}const c=l(e,m,-1.22,.58,-.2,.04,.36,.04);return c.rotation.z=-.25,l(e,b,-1.18,.765,-.2,.07,.047,.058),e}function U(e,c){const o=new w;for(const t of[-1,1]){l(o,x,t*1.39,.03,0,.38,6.35,.37);for(let i=0;i<7;i++){const r=-2.85+.935*i;l(o,m,t*1.31,r,.05,.6,.17,.53);const a=l(o,y,t*.99,r+.42,.038,.046,.94,.036);a.rotation.z=t*(i%2?.5:-.5),i%2===0&&l(o,b,t*1.16,r+.17,.345,.1,.063,.02)}}l(o,m,0,3.02,.08,3.15,.41,.6);for(let t=0;t<8;t++)l(o,x,-.99+t*.278,3.01,.42,.16,.26,.07);return o.position.set(e==="inspector"?4.85:e==="salvage"?-3.72:3.91,.21,-6.73),o.rotation.set(.19,e==="salvage"?.4:-.31,e==="inspector"?-.28-c*.016:.33),e==="quarantine"&&(o.scale.set(.74,1.15,.75),o.position.z=-9),o}function X(e,c,o=!0){const t=c%6,i=new w,r=Q(951+t*98,z[e].vapor);i.add(r,E(e,t)),o&&i.add(U(e,t));const a=T(),n=e==="salvage"?[3.05,3.17,-11.42]:e==="inspector"?[2.91,2.18,-5.81]:[-3.35,2.59,-12.06];return a.position.set(...n),a.position.y+=(t-2.5)*.089,a.rotation.set(-.19,e==="inspector"?-.8:-.55,.28+t*.027),a.scale.setScalar(e==="inspector"?.72:.38),o&&i.add(a),{backdrop:i,animate(s){a.position.x=n[0]+.24*Math.sin(s*.08)}}}function ee(e,c){const o=new C,{glow:t,fills:i}=z[e];o.background=new u(263689);const{backdrop:r,animate:a}=X(e,c);o.add(r);const n=new G(e==="quarantine"?12377599:16766641,32,19,.68,.69,2);n.position.set(-3.2,4.5,4.3),n.target.position.set(0,.3,0),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=1.5,n.shadow.camera.far=15,n.shadow.bias=-12e-5,n.shadow.normalBias=.018;const s=new g(t,e==="quarantine"?2.85:2.26);s.position.set(e==="quarantine"?-3.5:3.4,2.6,-2.1);const d=new g(i,.62);d.position.set(3.3,-.55,2.5);const v=new N(13161698,5256235,.44),q=new W(i,4.15,8,2);q.position.set(1.8,.38,.9);const S=new g(12041667,.6);return S.position.set(-1.3,3.4,6),o.add(n,n.target,s,d,v,q,S),{scene:o,animate:a}}export{E as a,X as b,ee as m,Q as o};
