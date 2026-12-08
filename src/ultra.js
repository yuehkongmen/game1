// 極致畫質 (ultra quality) post-processing:
//  - the scene is drawn into its own MSAA target that keeps a depth texture
//  - GTAO ambient occlusion (half resolution, normals rebuilt from depth so the GPU grass is included)
//  - sun shafts on sunny maps: light leaking past towers, trees, the giant and the far hills
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js';

// Renders the scene (MSAA) into a target with a depth texture, then copies the colour into the composer buffer.
class SceneDepthPass extends Pass {
  constructor(scene, camera, samples) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.needsSwap = false;
    const depthTexture = new THREE.DepthTexture(1, 1);
    depthTexture.type = THREE.UnsignedIntType;
    this.target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples, depthTexture });
    const mat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(CopyShader.uniforms),
      vertexShader: CopyShader.vertexShader,
      fragmentShader: CopyShader.fragmentShader,
      depthTest: false,
      depthWrite: false,
    });
    mat.uniforms.tDiffuse.value = this.target.texture;
    this.copy = new FullScreenQuad(mat);
  }

  get depthTexture() {
    return this.target.depthTexture;
  }

  setSize(w, h) {
    this.target.setSize(w, h);
  }

  render(renderer, writeBuffer, readBuffer) {
    renderer.setRenderTarget(this.target);
    renderer.clear();
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    this.copy.render(renderer);
  }

  dispose() {
    this.target.depthTexture.dispose();
    this.target.dispose();
    this.copy.material.dispose();
    this.copy.dispose();
  }
}

// GTAO fed with the scene pass's depth, computed at a fraction of the screen resolution
class SoftAOPass extends GTAOPass {
  constructor(scene, camera, depthTexture, resScale) {
    super(scene, camera, 2, 2); // builds a tiny normal/depth target we never draw into
    this.setGBuffer(depthTexture); // read the scene pass's depth; normals are rebuilt from it
    this.resScale = resScale;
  }

  setSize(w, h) {
    w = Math.max(1, Math.floor(w * this.resScale));
    h = Math.max(1, Math.floor(h * this.resScale));
    this.width = w;
    this.height = h;
    this.gtaoRenderTarget.setSize(w, h);
    this.pdRenderTarget.setSize(w, h);
    this.gtaoMaterial.uniforms.resolution.value.set(w, h);
    this.pdMaterial.uniforms.resolution.value.set(w, h);
  }

  dispose() {
    this.gtaoNoiseTexture.dispose();
    this.pdNoiseTexture.dispose();
    this.gtaoRenderTarget.dispose();
    this.pdRenderTarget.dispose();
    this.normalRenderTarget.dispose();
    this.normalMaterial.dispose();
    this.depthRenderMaterial.dispose();
    this.gtaoMaterial.dispose();
    this.pdMaterial.dispose();
    this.blendMaterial.dispose();
    this.copyMaterial.dispose();
    this.fsQuad.dispose();
  }
}

const SunShaftShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uSun: { value: new THREE.Vector2(0.5, 0.8) },
    uStrength: { value: 0 },
    uColor: { value: new THREE.Color(1.0, 0.86, 0.62) },
    uAspect: { value: 1.6 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uSun;
    uniform float uStrength;
    uniform vec3 uColor;
    uniform float uAspect;
    varying vec2 vUv;
    #define STEPS 40

    // 1 where the open sky shows (the sky dome writes no depth)
    float sky(vec2 uv) {
      return step(0.99999, texture2D(tDepth, clamp(uv, vec2(0.001), vec2(0.999))).x);
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uStrength <= 0.0) {
        gl_FragColor = base;
        return;
      }
      vec2 toSun = uSun - vUv;
      float dist = length(toSun * vec2(uAspect, 1.0));
      vec2 stepv = toSun * (0.9 / float(STEPS));
      float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      vec2 uv = vUv + stepv * jitter;
      float lit = 0.0;
      float w = 1.0;
      float wsum = 0.0;
      for (int i = 0; i < STEPS; i++) {
        lit += sky(uv) * w;
        wsum += w;
        w *= 0.955;
        uv += stepv;
      }
      lit /= wsum;
      float glow = exp(-dist * 3.4) * 0.7 + exp(-dist * 10.0) * 0.45;
      // soft, a touch stronger where the pixel itself is in shade (that is where a beam reads as a beam)
      float own = sky(vUv);
      vec3 add = uColor * lit * glow * uStrength * mix(1.0, 0.55, own);
      gl_FragColor = vec4(base.rgb + add, base.a);
    }
  `,
};

class SunShaftPass extends ShaderPass {
  constructor(camera, depthTexture, sunDir, color, strength) {
    super(SunShaftShader);
    this.camera = camera;
    this.sunDir = sunDir.clone().normalize();
    this.strength = strength;
    this.uniforms.tDepth.value = depthTexture;
    this.uniforms.uColor.value.copy(color);
    this._p = new THREE.Vector3();
    this._f = new THREE.Vector3();
  }

  render(renderer, writeBuffer, readBuffer, dt, mask) {
    const cam = this.camera;
    cam.getWorldDirection(this._f);
    const facing = this._f.dot(this.sunDir);
    this._p.copy(cam.position).addScaledVector(this.sunDir, 400).project(cam);
    const u = this.uniforms;
    u.uSun.value.set(this._p.x * 0.5 + 0.5, this._p.y * 0.5 + 0.5);
    u.uAspect.value = cam.aspect;
    u.uStrength.value = this.strength * THREE.MathUtils.smoothstep(facing, 0.05, 0.45);
    super.render(renderer, writeBuffer, readBuffer, dt, mask);
  }
}

// Builds the ultra passes onto a fresh composer. opts: { scene, camera, renderer, sunDir, sunColor, touch, msaa }
export function addUltraPasses(composer, { scene, camera, renderer, sunDir = null, sunColor = null, touch = false, msaa = true }) {
  const maxSamples = renderer.capabilities.maxSamples || 4;
  const scenePass = new SceneDepthPass(scene, camera, msaa ? Math.min(touch ? 4 : 8, maxSamples) : 0);
  composer.addPass(scenePass);

  const ao = new SoftAOPass(scene, camera, scenePass.depthTexture, touch ? 0.5 : 0.6);
  ao.updateGtaoMaterial({
    radius: 2.4,
    distanceExponent: 1.6,
    thickness: 2.0,
    scale: 1.0,
    samples: touch ? 8 : 16,
    distanceFallOff: 1.0,
    screenSpaceRadius: false,
  });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: touch ? 8 : 16 });
  ao.blendIntensity = 0.62;
  composer.addPass(ao);

  let shafts = null;
  if (sunDir) {
    shafts = new SunShaftPass(camera, scenePass.depthTexture, sunDir, sunColor || new THREE.Color(1, 0.86, 0.62), 0.3);
    composer.addPass(shafts);
  }

  // sharpest texture filtering the GPU offers on every textured surface
  const aniso = renderer.capabilities.getMaxAnisotropy();
  scene.traverse((o) => {
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) {
      for (const k of ['map', 'emissiveMap', 'normalMap', 'roughnessMap']) {
        const t = m[k];
        if (t && t.isTexture && t.anisotropy < aniso) {
          t.anisotropy = aniso;
          t.needsUpdate = true;
        }
      }
    }
  });

  return {
    scenePass,
    ao,
    shafts,
    dispose() {
      scenePass.dispose();
      ao.dispose();
      if (shafts) shafts.material.dispose();
    },
  };
}
