import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as ze,O as st,a as it,F as Re,S as V,U as oe,b as C,W as X,H as K,N as at,T as ot,C as re,V as O,A as rt,c as nt,R as lt,d as ct,e as ut,L as ht,f as ft,g as dt,h as Ge,i as mt,j as pt,k as gt,l as vt,m as ce,n as Ve,o as bt,p as Y,D as Mt,q as xt,r as wt,s as Tt,G as Qe,t as qe,u as Ct,E as yt,v as St,w as pe,x as He,y as _t,z as Pt,I as kt,P as Rt,J as At,K as je,Q as Et,X as Dt,Y as Ft,Z as Bt,_ as Ut,$ as It,a0 as Ae}from"./three-Bp1qk1QN.js";import{R as Nt}from"./RoomEnvironment-Dkjzm_8Z.js";import{c as Ee,d as Ot,p as Lt}from"./selection-Clv-lRba.js";import{r as We}from"./random-fbURcrJ2.js";import{m as zt}from"./observatories-B7_u9INT.js";import{m as Gt,a as Vt,l as Qt}from"./studio-Hdieb1Vk.js";const ae={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class H{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qt=new st(-1,1,1,-1,0,1);class Ht extends it{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}}const jt=new Ht;class be{constructor(e){this._mesh=new ze(jt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $e extends H{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof V?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=oe.clone(e.uniforms),this.material=new V({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new be(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class De extends H{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Wt extends H{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class $t{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new C);this._width=a.width,this._height=a.height,t=new X(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:K}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $e(ae),this.copyPass.material.blending=at,this.timer=new ot}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let s=0,o=this.passes.length;s<o;s++){const n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),n.needsSwap){if(a){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}De!==void 0&&(n instanceof De?a=!0:n instanceof Wt&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xt extends H{constructor(e,t,a=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new re}render(e,t,a){const s=e.autoClear;e.autoClear=!1;let o,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=s}}const Kt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class q extends H{constructor(e,t=1,a,s){super(),this.strength=t,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new C(e.x,e.y):new C(256,256),this.clearColor=new re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new X(o,n,{type:K}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const m=new X(o,n,{type:K});m.texture.name="UnrealBloomPass.h"+c,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const d=new X(o,n,{type:K});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),n=Math.round(n/2)}const r=Kt;this.highPassUniforms=oe.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new V({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new C(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oe.clone(ae.uniforms),this.blendMaterial=new V({uniforms:this.copyUniforms,vertexShader:ae.vertexShader,fragmentShader:ae.fragmentShader,premultipliedAlpha:!0,blending:rt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new re,this._oldClearAlpha=1,this._basic=new nt,this._fsQuad=new be(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(a,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,s),this.renderTargetsVertical[o].setSize(a,s),this.separableBlurMaterials[o].uniforms.invSize.value=new C(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,t,a,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=q.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=q.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){const t=[],a=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new V({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new V({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}q.BlurDirectionX=new C(1,0);q.BlurDirectionY=new C(0,1);const J={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Yt extends H{constructor(){super(),this.isOutputPass=!0,this.uniforms=oe.clone(J.uniforms),this.material=new lt({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this._fsQuad=new be(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ht?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ft?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ge?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Me={valved:{label:"Valved body",substrate:"Biological"},segmented:{label:"Segmented body",substrate:"Biological"},radial:{label:"Radial body",substrate:"Biological"},graft:{label:"Grafted radial body",substrate:"Biomechanical"},optic:{label:"Wide optic",substrate:"Mechanical"},scanner:{label:"Survey head",substrate:"Mechanical"}},Xe={pressure:"Pressure suit",workframe:"Work frame",coat:"Duty coat",sealed:"Quarantine suit"},Ke={recovery:"Salvage mount",tether:"Tether winch",ledger:"Manifest reader",gauge:"Seal gauge",filter:"Twin scrubbers",supply:"Reserve air manifold"},xe={umber:{label:"Oxide",color:8211255},mineral:{label:"Mineral",color:9212290},bone:{label:"Bone enamel",color:11905425},ocean:{label:"Petrol",color:5008498}},Fe=["salvage","inspector","quarantine"],Z={salvage:{title:"Salvage Pilot",location:"Kiln Reach · Salvage orbit",story:"The salvage pilot opens a channel from the night side of Kiln Reach.",head:["valved","segmented","radial","optic"],torso:["pressure","workframe"],instrument:["recovery","tether"]},inspector:{title:"Berth Inspector",location:"Splice Yard · Impound anchorage",story:"One pressure seal stands between the detained freighter and its release order.",head:["valved","segmented","radial","optic","scanner"],torso:["coat","workframe"],instrument:["ledger","gauge"]},quarantine:{title:"Quarantine Envoy",location:"Veil Anchorage · Cold transfer",story:"The station has sealed its atmosphere. The envoy brings a separate circuit to the meeting.",head:["valved","segmented","radial","graft","scanner"],torso:["sealed","coat"],instrument:["filter","supply"]}},ee=(i,e,t,a)=>({key:i,label:e,options:t.map(s=>({id:s,label:a[s]}))}),Zt=Object.fromEntries(Object.entries(Me).map(([i,e])=>[i,e.label])),Jt=Object.fromEntries(Object.entries(xe).map(([i,e])=>[i,e.label]));function es(i){const e=Z[i];return[ee("head","Head",e.head,Zt),ee("torso","Torso",e.torso,Xe),ee("instrument","Equipment",e.instrument,Ke),ee("finish","Finish",Object.keys(xe),Jt)]}const ne=i=>Me[i.head].substrate,ts=i=>xe[i.finish].color,Ye=i=>`${Me[i.head].label} / ${Xe[i.torso]} / ${Ke[i.instrument]}`;function ss(i,e,t,a){const s=es(i),o=Ee(s),n=Ee(s.slice(0,-1));for(let r=0;r<o;r++){const l=Ot(`${i}/${e}`,r,o);if(a!==void 0&&l%n===a%n)continue;const h=Lt(s,l);if(ne(h)==="Mechanical"===t)return{index:l,recipe:h}}throw new Error(`Missing compatible portrait parts for ${i}`)}const g=256,W=i=>Math.min(1,Math.max(0,i));function fe(i,e){const t=Float32Array.from({length:e*e},i),a=(s,o)=>t[o%e*e+s%e];return(s,o)=>{const n=s*e,r=o*e,l=Math.floor(n),h=Math.floor(r),c=n-l,m=r-h,d=c*c*(3-2*c),f=m*m*(3-2*m);return Y.lerp(Y.lerp(a(l,h),a(l+1,h),d),Y.lerp(a(l,h+1),a(l+1,h+1),d),f)}}function te(i,e=bt){const t=new Mt(i,g,g);return t.colorSpace=e,t.wrapS=t.wrapT=xt,t.magFilter=wt,t.minFilter=Tt,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function is(i,e){const t=We(e),a=fe(t,7),s=fe(t,24),o=fe(t,96),n=new Float32Array(g*g),r=new Uint8Array(n.length*4),l=new Uint8Array(r.length),h=new Uint8Array(r.length),c=new Uint8Array(r.length);for(let d=0;d<g;d++)for(let f=0;f<g;f++){const p=f/g,v=d/g,b=d*g+f,R=4*b,_=a(p,v),M=s(p,v),E=o(p,v),j=Math.sin(Math.PI*2*(v*34+.5*_+.25*M)),U=Math.pow(E,7),D=Math.max(0,1-17*Math.abs(M-.52))*_,L=Math.pow(Math.max(0,j),14)*Math.max(0,.8-M),u=Math.cos(2*Math.PI*(p*93+v*31))*Math.cos(2*Math.PI*(v*88-p*22)),P={skin:.65*_+.2*M+.1*E-.22*U-.12*D,ceramic:.35*_+.22*M+.11*E-.29*D-.18*U,metal:.12*_+.055*M+.07*E-.18*L,rubber:.38*_+.12*E+.1*j+.18*M,cloth:.12*_+.07*M+.095*u}[i];n[b]=P;const w=i==="metal"?L*.25:i==="rubber"?0:D*-.22,T=W(.56+.25*_+.16*M+.095*E+w+(i==="cloth"?.063*u:0)),x=W(.62+.18*M+.12*U-.35*L+.16*D);r.set([255*T,255*T*(.94+.06*_),255*T*(.9+.09*M),255],R),l.set([255*x,255*x,255*x,255],R),c.set([255*W(P),255*W(P),255*W(P),255],R)}const m=(d,f)=>n[(f+g)%g*g+(d+g)%g];for(let d=0;d<g;d++)for(let f=0;f<g;f++){const p=(m(f-1,d)-m(f+1,d))*2.7,v=(m(f,d-1)-m(f,d+1))*2.7,b=Math.hypot(p,v,1);h.set([127.5+127.5*p/b,127.5+127.5*v/b,127.5+127.5/b,255],4*(d*g+f))}return{map:te(r,ce),roughnessMap:te(l),normalMap:te(h),bumpMap:te(c)}}class as{finishes=new Map;dermis;async loadDermis(){try{const e=new vt,t="./assets/contact-layers/",[a,s]=await Promise.all([e.loadAsync(`${t}dermis-albedo.webp`),e.loadAsync(`${t}dermis-height.webp`)]);a.colorSpace=ce,a.anisotropy=4,s.anisotropy=4,this.dermis={map:a,bumpMap:s}}catch{}}make(e,t,a={}){let s=this.finishes.get(e);s||(s=is(e,46789+12345*this.finishes.size),this.finishes.set(e,s));const{normalMap:o,bumpMap:n,...r}=s;return new Ve({...r,color:t,roughness:e==="skin"?1:e==="metal"?.64:.83,metalness:e==="skin"?0:e==="metal"?.71:.04,...e==="skin"?{bumpMap:n,...this.dermis,bumpScale:.026,specularIntensity:.22}:{normalMap:o,normalScale:new C(.28,.28)},...a})}}function A(i,e){const t=new Qe;return t.position.set(...e),i.add(t),t}function S(i,e,t,a=[0,0,0]){const s=new ze(e,t);return s.position.set(...a),s.castShadow=s.receiveShadow=!0,i.add(s),s}function de(i,e,t,a,s,o=0){const n=new je(1,84,56),r=n.getAttribute("position");for(let l=0;l<r.count;l++){const h=r.getX(l),c=r.getY(l),m=r.getZ(l),d=Math.sin(4*h+3*m+o)*Math.sin(5.5*c-2*m)+.4*Math.cos(9*h-5*c+o),f=Math.sin(24*h+17*c+9*m)*Math.cos(13*h-23*m+o),p=1+s*(d+.22*f);r.setXYZ(l,a[0]*h*p,a[1]*c*p,a[2]*m*p)}return n.computeVertexNormals(),S(i,n,e,t)}function y(i,e,t,a,s,o){const n=new Ct;n.moveTo(...t[0]),t.slice(1).forEach(l=>n.lineTo(...l)),n.closePath();const r=new yt(n,{depth:s,bevelSegments:3,steps:1,bevelSize:o,bevelThickness:o});return S(i,r,e,a)}function Q(i,e,t,a,s){const o=new _t(t.map(r=>new O(...r)));if(S(i,new Pt(o,54,a,10),e),!s)return;const n=new He(a*1.12,a*.19,8,18);for(let r=1;r<s.count;r++){const l=r/s.count,h=S(i,n,s.material);h.position.copy(o.getPointAt(l)),h.quaternion.setFromUnitVectors(new O(0,0,1),o.getTangentAt(l))}}function B(i,e,t,a,s,o){return S(i,new He(a,s,12,72,o),e,t)}function k(i,e,t,a,s,o=48){const n=new At(a,a,s,o);return n.rotateX(Math.PI/2),S(i,n,e,t)}function le(i,e,t,a=1){k(i,e,t,.039*a,.022*a,6)}function se(i,e,t,a,s="#d2bd94"){const o=document.createElement("canvas");o.width=256,o.height=96;const n=o.getContext("2d");n.fillStyle=s,n.fillRect(1,2,252,3),n.font="bold 49px monospace",n.textBaseline="middle",n.fillText(e,3,54,247),n.globalCompositeOperation="destination-out";const r=We(e.charCodeAt(0)*7651+e.length);for(let c=0;c<145;c++)n.fillRect(r()*256,r()*96,1+r()*6,1+r()*1.8);const l=new kt(o);l.colorSpace=ce;const h=S(i,new Rt(a,a*.375),new qe({map:l,transparent:!0,depthWrite:!1,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1}),t);return h.castShadow=!1,h}function os(i,e){const t=ts(e);return{shell:i.make("ceramic",t,{roughness:.88,clearcoat:.12}),outer:i.make("cloth",6844523,{roughness:1,metalness:0,sheen:.19,sheenRoughness:.75}),lining:i.make("cloth",3159606,{roughness:1,metalness:0}),dark:i.make("rubber",2698541,{roughness:.93,metalness:0}),alloy:i.make("metal",6449507),blackened:i.make("metal",3950410,{roughness:.76}),nickel:i.make("metal",10721921,{roughness:.65}),stencil:i.make("ceramic",11499327,{roughness:.95}),indicator:new qe({color:13281649,emissive:16755287,emissiveIntensity:1.65,roughness:.52})}}const me=[[-.54,-.23],[-.46,.21],[-.16,.37],[.43,.23],[.59,.015],[.44,-.235],[.02,-.37]],we=[[-.5,-.28],[-.47,.28],[-.25,.39],[.41,.32],[.51,.1],[.43,-.32],[-.15,-.4]];function Be(i,e,t,a,s){const o=B(i,e,[0,t,.125],a,s);return o.rotation.x=Math.PI/2-.14,o.scale.y=.77,o}function rs(i,e,t){const a=t==="workframe",s=t==="sealed",o=t==="coat"?1.15:t==="pressure"?1.31:1.22;if(de(i,a?e.lining:e.outer,[0,-.96,-.03],[o,1.03,.55],.042),de(i,e.lining,[0,-.064,.06],[.52,.39,.44],.037),t!=="coat"){const r=Be(i,a||s?e.blackened:e.lining,-.09,s?.65:.55,s?.069:.078),l=Be(i,a?e.nickel:e.blackened,r.position.y+.049,s?.638:.54,.023);if(l.rotation.x-=s?.14:0,s){const h=B(i,e.shell,[0,.17,-.11],.618,.07,Math.PI*.99);h.scale.set(1,.49,1),h.rotation.set(.13,0,-.19);for(const c of[-1,1])Q(i,e.nickel,[[c*.51,.27,-.08],[c*.65,.12,.02],[c*.63,-.14,.2]],.041)}}for(const r of[-1,1]){const l=A(i,[r*.81,-.48,.035]);if(l.rotation.set(-.22,r*.25,r*-.22),a){y(l,e.blackened,me,[0,-.03,-.08],.35,.074),y(l,e.shell,me.map(([c,m])=>[c*.88,m*.81]),[0,-.006,.31],.07,.038);for(let c=0;c<4;c++)le(l,e.nickel,[-.23+c*.155,-.085,.415],.52)}else if(de(l,e.outer,[0,0,0],[.51,.4,.44],.039,r*3),t!=="coat"){y(l,e.shell,me.map(([c,m])=>[c*.86,m*.62]),[r*.1,.063,.427],.055,.052);for(const c of[-.24,.24])le(l,e.blackened,[c+r*.1,.104,.538],.5)}const h=t==="coat"?e.shell:e.lining;if(Q(i,h,[[r*.46,0,.3],[r*.42,-.36,.51],[r*.38,-.66,.559],[r*.54,-1.06,.497],[r*.58,-1.65,.34]],t==="coat"?.019:.033),t==="coat"){const c=A(i,[r*.27,-.109,.335]);c.rotation.set(.12,r*.14,r*.26),y(c,e.outer,[[-.14,-.25],[-.11,.26],[.07,.19],[.145,.055],[.071,-.31]],[0,0,0],.039,.026)}}const n=A(i,[0,-.78,.489]);if(s||a)y(n,e.blackened,we,[0,-.11,0],.102,.055);else{Q(n,e.lining,[[-.13,.315,.049],[-.1,.079,.091],[-.1,-.28,.1],[-.15,-.59,.011]],.027);for(let r=0;r<7;r++)S(n,new pe(.061,.016,.018),e.nickel,[-.107,.052-.049*r,.121])}return n}function Ue(i,e,t,a){const s=A(i,e);k(s,a.blackened,[0,0,-.006],t*1.23,.052),B(s,a.nickel,[0,0,.023],t*1.05,.025);const o=new Ve({color:1122080,metalness:.34,roughness:.17,clearcoat:.91,iridescence:.36,iridescenceIOR:1.53}),n=new je(t,56,20,0,Math.PI*2,0,Math.PI/2);n.rotateX(Math.PI/2).scale(1,1,.24),S(s,n,o,[0,0,.02]);const r=B(s,a.indicator,[0,0,.039],t*.57,.009,Math.PI*1.52);return r.rotation.z=.42,B(s,o,[0,0,.061],t*.32,.015),s}const ns=[[-.76,-.11],[-.65,.25],[-.25,.48],[.39,.44],[.73,.22],[.61,-.08],[.31,-.12]],Ie=[[-.68,-.29],[-.6,.12],[-.28,.39],[.31,.34],[.66,.14],[.62,-.22],[.31,-.4],[-.28,-.41]];function ls(i,e,t,a){y(i,e.blackened,Ie,[0,-.026,-.26],.65,.088),y(i,e.shell,ns,[0,.215,.275],t?.115:.207,.041);const s=A(i,[-a*.308,-.014,.473]);if(s.rotation.y=-a*.12,t){y(i,e.blackened,Ie.map(([o,n])=>[.77*o,.48*n]),[0,-.016,.406],.073,.045);for(let o=0;o<3;o++)Ue(i,[-.32+o*.32,-.008+.045*(o%2),.523],o===1?.103:.076,e);y(i,e.nickel,[[-.28,-.02],[.27,-.02],[.28,.017],[-.28,.017]],[0,.147,.51],.012,.008)}else{const o=Ue(i,[a*.236,.013,.522],.22,e);o.rotation.y=a*.099,k(s,e.blackened,[0,0,.016],.164,.075,12),B(s,e.nickel,[0,0,.076],.121,.028);for(let n=0;n<11;n++){const r=2*Math.PI*n/11;k(s,n%3?e.nickel:e.indicator,[.091*Math.cos(r),.091*Math.sin(r),.091],.013,.014,8)}k(s,e.dark,[0,0,.084],.066,.025),k(s,e.nickel,[0,0,.105],.039,.015,8)}y(i,e.nickel,[[-.42,-.064],[.31,-.069],[.406,.02],[.24,.073],[-.29,.068]],[0,-.29,.419],.082,.026);for(let o=0;o<4;o++)le(i,e.blackened,[-.36+.23*o,.405,t?.425:.531],.65);return Q(i,e.blackened,[[-.43,.5,-.03],[-.49,.69,-.13],[-.55,.91,-.13]],.038),k(i,e.indicator,[-.55,.914,-.103],.034,.051,14),o=>{e.indicator.emissiveIntensity=1.32+.3*Math.sin(o*1.07)}}function Ne(i,e,t,a,s,o){const n=A(i,[s*.77,-.387,.564]);switch(n.rotation.set(-.13,s*.23,-s*.16),a.instrument){case"recovery":{const r=y(n,t.nickel,[[-.24,-.12],[-.204,.146],[.128,.163],[.244,.067],[.18,-.127]],[0,.052,-.012],.079,.014);r.rotation.z=s*.21,se(n,"LOT 0"+o,[-.024,.061,.098],.34,"#302d27");for(const l of[-.17,.14])le(n,t.blackened,[l,.135,.099],.56);break}case"tether":k(n,t.blackened,[0,.053,.029],.233,.14,14);for(let r=0;r<4;r++)B(n,t.nickel,[0,.053,.11+r*.012],.171+r*.005,.013);k(n,t.stencil,[0,.053,.167],.101,.057,9),Q(i,t.blackened,[[s*.77,-.347,.721],[s*.61,-.58,.662],[s*.41,-.83,.655],[s*.56,-1.33,.515]],.041);break;case"ledger":case"gauge":if(y(n,t.blackened,we.map(([r,l])=>[r*.71,l*.54]),[0,-.017,.009],.093,.032),a.instrument==="ledger"){for(let r=0;r<8;r++)S(n,new pe(.039,.019,.011),r%3?t.nickel:t.indicator,[-.15+r*.044,-.068,.14]);se(n,"HOLD "+o,[-.004,.06,.147],.38)}else{k(n,t.nickel,[-.095,.005,.149],.114,.044),k(n,t.dark,[-.095,.005,.177],.092,.021);const r=S(n,new pe(.079,.011,.013),t.indicator,[-.111,.018,.194]);r.rotation.z=-.7-o*.12,se(n,"SEAL",[.14,.003,.144],.16)}break;case"filter":case"supply":{const r=a.instrument==="filter";for(const l of r?[-.14,.108]:[0]){const h=r?.101:.164;S(n,new St(h,.28,12,24),t.blackened,[l,.01,.02]);for(let c=-2;c<3;c++){const m=B(n,c===1?t.stencil:t.nickel,[l,.033+c*.092,.02],h*1.02,.016);m.rotation.x=Math.PI/2}}Q(i,t.dark,[[s*.71,-.51,.606],[s*.44,-.75,.645],[s*-.15,-.58,.638],[s*-.46,-.217,.391]],.064,{count:24,material:t.blackened});break}}se(e,"HT "+(27+o),[-s*.14,-.212,.188],.28)}function cs(i,e,t,a,s){const o=new Qe,n=os(t,i),r=e%2?-1:1,l=i.head;if(l!=="optic"&&l!=="scanner"){const f=Gt(Vt(l==="graft"?"radial":l,s),l==="graft"?"Biomechanical":"Biological",a);o.add(f.root),f.root.position.y=.38;const p=A(f.root,[0,-.78,.09]);p.scale.setScalar(.54);const v=i.torso==="workframe"?n.alloy:i.torso==="coat"?n.outer:n.shell;return y(p,v,we,[r*.55,-.33,.43],.08,.031),Ne(p,p,n,i,r,1+e%8),{root:o,animate(b,R){f.focus(R)}}}const h=rs(o,n,i.torso);Ne(o,h,n,i,r,1+e%8);const c=A(o,[0,.284,.031]),m=A(c,[r*.037,.394,.057]),d=ls(m,n,l==="scanner",r);return{root:o,animate(f){m.rotation.set(.013*Math.sin(f*.62),.022*Math.sin(f*.44),r*.043+.014*Math.sin(f*.57)),d(f)}}}const Ze=document.querySelector("#portraits"),ge=document.querySelector("#status"),ve=document.querySelector("#inspection"),ie=document.querySelector("#inspection-stage"),us=document.querySelector("#inspection-title"),hs=document.querySelector("#inspection-caption"),$=matchMedia("(prefers-reduced-motion: reduce)");function fs(){const i="hostile-takeover.portrait-studio.sitting.v3";let e=[];try{e=(sessionStorage.getItem(i)??"").split(",")}catch{}const[t,a]=crypto.getRandomValues(new Uint32Array(2)),s=Fe.map((o,n)=>({role:o,seed:a+"/"+o,...ss(o,String(a),n===t%Fe.length,Number.parseInt(e[n],10))}));try{sessionStorage.setItem(i,s.map(o=>o.index).join(","))}catch{}return s}function ds(i,e,t){const a=document.createElement("article"),s=Z[i];return a.className="portrait",a.dataset.role=i,a.dataset.assembly=String(e),a.dataset.substrate=ne(t),a.innerHTML=`<figure class="plate"><div class="stage"></div><figcaption class="location">${s.location}</figcaption>
    <button type="button" aria-label="Inspect ${s.title}">Inspect <span aria-hidden="true">↗</span></button></figure>
    <div class="portrait-heading"><h2>${s.title}</h2><span class="substrate">${ne(t)}</span></div>
    <p class="story">${s.story}</p><p class="assembly">${Ye(t)}</p>`,Ze.append(a),{stage:a.querySelector(".stage"),open:a.querySelector("button")}}const Je=fs().map(i=>({...i,...ds(i.role,i.index,i.recipe)}));document.querySelector("#new-sitting").onclick=()=>location.reload();document.querySelector("#close").onclick=()=>ve.close();function Oe(i,e){const t={x:0,y:0,inside:!1};return i.addEventListener("pointermove",a=>{if(a.pointerType!=="mouse")return;const s=i.getBoundingClientRect();t.x=2*(a.clientX-s.left)/s.width-1,t.y=1-2*(a.clientY-s.top)/s.height,t.inside=!0,e()}),i.addEventListener("pointerleave",()=>{t.x=t.y=0,t.inside=!1,e()}),t}function Le(i,e){const t=document.createElement("canvas");return t.setAttribute("role","img"),t.setAttribute("aria-label",e),i.append(t),{canvas:t,brush:t.getContext("2d",{alpha:!1})}}class ms extends $e{constructor(){super({uniforms:{tDiffuse:{value:null},tDepth:{value:null},frame:{value:new C},focus:{value:5}},vertexShader:"varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
        #include <packing>
        uniform sampler2D tDiffuse, tDepth;
        uniform vec2 frame;
        uniform float focus;
        varying vec2 q;
        void main() {
          float z = -perspectiveDepthToViewZ(texture2D(tDepth, q).r, .17, 100.);
          float blur = clamp(abs(z - focus) * .68 - .37, 0., 4.5);
          vec3 tone = .44 * texture2D(tDiffuse, q).rgb;
          for (int i = 0; i < 8; i++) {
            float angle = 6.2831853 * float(i) / 8.;
            tone += .07 * texture2D(tDiffuse, q + vec2(cos(angle), sin(angle)) * blur / frame).rgb;
          }
          float lens = 1. - .29 * smoothstep(.29, .73, length((q - .5) * vec2(.93, 1.)));
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5;
          gl_FragColor = vec4(max(vec3(0.), tone * lens + grain * .016 * sqrt(max(tone, .024))), 1.);
        }
      `})}render(e,t,a,s,o){this.uniforms.tDepth.value=a.depthTexture,this.uniforms.frame.value.set(a.width,a.height),super.render(e,t,a,s,o)}}async function ps(){const i=new as,e=await Qt(),t=new Et({alpha:!1,antialias:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Dt,t.toneMapping=Ge,t.toneMappingExposure=1.13,t.outputColorSpace=ce;const a=new Ft(t),s=new Nt,o=a.fromScene(s,.055,.1,100);s.dispose(),a.dispose();const n=new X(1,1,{type:K,samples:2,depthTexture:new Bt(1,1,Ut)}),r=new $t(t,n),l=new Xt(new It,new Ae),h=new ms,c=new q(new C(1,1),.33,.57,.81),m=new Yt;r.addPass(l),r.addPass(h),r.addPass(c),r.addPass(m);const d=Je.map(u=>{const P=cs(u.recipe,u.index,i,e,u.seed),{scene:w,animate:T}=zt(u.role,u.index);w.environment=o.texture,w.environmentIntensity=ne(u.recipe)==="Mechanical"?.36:.32,w.add(P.root);const x=Oe(u.stage,()=>{F.repaint=!0}),ue=new Ae(34,1,.17,100),F={...u,scene:w,camera:ue,subject:P,animate:T,pointer:x,repaint:!0,x:0,y:0,view:Le(u.stage,`${Z[u.role].title} in its orbital setting`)};return F});let f;const p=Le(ie,"Enlarged 3D portrait"),v=Oe(ie,()=>{b=!0});let b=!1;for(const u of d)u.open.onclick=()=>{f=u,us.textContent=Z[u.role].title,hs.textContent=Ye(u.recipe),p.canvas.setAttribute("aria-label",`${Z[u.role].title} in its orbital setting`),v.x=v.y=0,b=!0,ve.showModal()};ve.addEventListener("close",()=>{f&&(f.repaint=!0),f=void 0});const R=new ResizeObserver(()=>{for(const u of d)u.repaint=!0;b=!0});R.observe(Ze),R.observe(ie);const _=performance.now();function M(u,P,w){const T=w?ie:u.stage,x=w?v:u.pointer,{brush:ue,canvas:F}=w?p:u.view,et=Math.min(devicePixelRatio,w?1.75:1.5),Te=Math.min(et,(w?1240:830)/T.clientHeight),z=Math.max(2,Math.round(T.clientWidth*Te)),G=Math.max(2,Math.round(T.clientHeight*Te));(t.domElement.width!==z||t.domElement.height!==G)&&(t.setSize(z,G,!1),r.setSize(z,G)),(F.width!==z||F.height!==G)&&(F.width=z,F.height=G);const{camera:I,subject:Ce,scene:tt,index:ye,role:N}=u,Se=(N==="salvage"?-.59:N==="inspector"?.72:-.52)+(ye%3-1)*.22,he=$.matches?0:(P-_)/1e3;u.x=Y.lerp(u.x,x.x,.17),u.y=Y.lerp(u.y,x.y,.17);const _e=$.matches?0:u.x,Pe=$.matches?0:u.y;I.aspect=z/G,I.fov=N==="inspector"?33:34.6;const ke=N==="salvage"?5.48:N==="inspector"?5.65:5.4;I.position.set(Se+_e*.61,.41+Pe*.37+.045*(ye%3),ke),I.lookAt(N==="salvage"?.26:N==="inspector"?.28:-.23,.42,0),I.updateProjectionMatrix(),Ce.root.rotation.set(.03-Pe*.05,Se*.56+_e*.22+.02*Math.sin(he*.65),-.021),Ce.animate(he,I),u.animate(he),l.scene=tt,l.camera=I,h.uniforms.focus.value=ke-.55,r.render(),ue.drawImage(t.domElement,0,0),F.dataset.rendered="true"}let E=0,j=-1/0,U=!1,D=0;function L(u){if(D=requestAnimationFrame(L),!(u-j<1e3/30||document.hidden||U)){if(f){if($.matches&&!b)return;M(f,u,!0),b=!1}else{const P=d.find(x=>x.pointer.inside),T=d.find(x=>x.repaint)??P??d[E++%d.length];if($.matches&&!T.repaint)return;M(T,u,!1),T.repaint=!1,d.every(x=>x.view.canvas.dataset.rendered)&&(ge.textContent="")}j=u}}t.domElement.addEventListener("webglcontextlost",u=>{u.preventDefault(),U=!0,ge.textContent="The 3D renderer was interrupted. Waiting for the graphics context…"}),t.domElement.addEventListener("webglcontextrestored",()=>{U=!1;for(const u of d)u.repaint=!0;b=!0}),window.addEventListener("pagehide",u=>{u.persisted||(cancelAnimationFrame(D),R.disconnect(),o.dispose(),r.dispose(),h.dispose(),c.dispose(),m.dispose(),t.dispose())},{once:!0}),D=requestAnimationFrame(L)}ps().catch(i=>{console.error(i),ge.textContent="A WebGL 2 graphics context is required for these portraits.";for(const e of Je)e.open.disabled=!0});
