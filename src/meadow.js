import * as THREE from 'three';
import { createParticleSprite } from './textures.js';
import { DAYLIGHT, SUN_DIR, SUN_COLOR } from './daylight.js';

// "Waking the meadow": a painted, wind-swept grass field inside the ramparts.
//  - a dense grass patch (tens of thousands of blades) that follows the camera, wrapping blades around a grid so
//    the area in view is always lush, plus a coarser field that covers the rest of the meadow out to the walls
//  - blades are lit by the sun (with shadows from the town), glow when back-lit, roll in gusts of wind that sweep
//    across the field, bend away from the hero and grow in when a battle starts
//  - wildflowers in patches and drifting pollen (fireflies with ?sky=dusk)
// Where grass may grow comes from a small mask texture (no grass on the plaza stones, inside buildings, walls or
// on the supply shrines).

const NOISE_GLSL = `
  float gHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float gNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), u.x),
               mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
`;

const PALETTES = {
  day: {
    a: 0x3d7a2c, // deep meadow green
    b: 0x6fa83f, // sunny green
    c: 0x9cc45a, // light yellow-green
    dry: 0xc8b65e, // dry golden patches
    tip: 0xe4eca0,
    root: 0x1c3a18,
    turf: ['#335f27', 60, 110],
    flowers: [0xe8432e, 0xe8432e, 0xf4f0e2, 0xf3cf3c, 0x7c93e6, 0xf29bc4],
  },
  dusk: {
    a: 0x1c3d26,
    b: 0x2f5e35,
    c: 0x4f7d48,
    dry: 0x6b6a45,
    tip: 0x8fb87a,
    root: 0x0b1a10,
    turf: ['#1f3a2a', 40, 80],
    flowers: [0xffb3de, 0xfff0a0, 0xffffff, 0xc9b6ff, 0x9fe8ff, 0xffc98a],
  },
};

let shared = null;
function getShared() {
  if (shared) return shared;
  shared = {
    blade: createBladeGeometry(4),
    flower: createFlowerGeometry(),
    glowTex: createParticleSprite('glow'),
  };
  return shared;
}

// unit blade: x across (-0.5..0.5), y along (0 root -> 1 tip), tapering to a point
function createBladeGeometry(segs) {
  const pos = [];
  const idx = [];
  for (let s = 0; s < segs; s++) {
    const t = s / segs;
    const w = 1 - t * 0.82;
    pos.push(-0.5 * w, t, 0, 0.5 * w, t, 0);
  }
  pos.push(0, 1, 0);
  for (let s = 0; s < segs - 1; s++) {
    const a = s * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const last = (segs - 1) * 2;
  idx.push(last, last + 1, segs * 2);
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  return geo;
}

// five-petal flower head (flat, facing up), ~1 unit across
function createFlowerGeometry() {
  const pos = [0, 0.04, 0];
  const idx = [];
  const petals = 5;
  for (let i = 0; i < petals; i++) {
    const a0 = (i / petals) * Math.PI * 2;
    const a1 = a0 + Math.PI / petals;
    const a2 = a0 + (Math.PI * 2) / petals;
    const k = pos.length / 3;
    pos.push(Math.cos(a0) * 0.18, 0.02, Math.sin(a0) * 0.18);
    pos.push(Math.cos(a1) * 0.5, -0.04, Math.sin(a1) * 0.5);
    pos.push(Math.cos(a2) * 0.18, 0.02, Math.sin(a2) * 0.18);
    idx.push(0, k, k + 1, 0, k + 1, k + 2);
  }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  return geo;
}

function createTurfTexture(pal) {
  const [base, lo, hi] = pal.turf;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const g = lo + Math.random() * (hi - lo);
    ctx.fillStyle = `rgba(${(g * 0.55) | 0},${g | 0},${(g * 0.42) | 0},${0.25 + Math.random() * 0.4})`;
    ctx.fillRect(x, y, 1 + Math.random() * 2, 2 + Math.random() * 5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Lambert (sun, sky light, shadows, fog) with the blade built in the vertex shader
function createGrassMaterial(uniforms, flower) {
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec2 aOffset;
        attribute vec4 aRand;
        ${flower ? 'attribute vec3 aColor;' : ''}
        uniform float uTime;
        uniform float uGrow;
        uniform vec3 uPlayer;
        uniform vec2 uCenter;
        uniform float uPatch;
        uniform vec2 uFade;
        uniform float uFadeFar;
        uniform sampler2D uMask;
        uniform vec3 uMaskBounds;
        uniform vec2 uWind;
        uniform vec3 uSunDir;
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform vec3 uColC;
        uniform vec3 uColDry;
        uniform vec3 uColTip;
        uniform vec3 uColRoot;
        varying vec3 vGrassCol;
        varying float vSunGlow;
        ${NOISE_GLSL}`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `
        vec2 wxz = aOffset;
        if (uPatch > 0.0) wxz = aOffset + floor((uCenter - aOffset) / uPatch + 0.5) * uPatch;
        float mask = texture2D(uMask, (wxz - uMaskBounds.xy) / uMaskBounds.z).r;
        float dist = length(wxz - uCenter);
        float fade = uFadeFar > 0.5
          ? smoothstep(uFade.x, uFade.y, dist)
          : 1.0 - smoothstep(uFade.x, uFade.y, dist);
        float seed = aRand.w;
        float grow = clamp(uGrow * 1.7 - seed * 0.7, 0.0, 1.0);
        grow = grow * grow * (3.0 - 2.0 * grow);
        float hgt = aRand.y * mask * fade * grow;

        float ang = aRand.x;
        vec2 fdir = vec2(cos(ang), sin(ang));
        vec2 side = vec2(-fdir.y, fdir.x);

        // big rolling gusts sweeping across the field + small per-blade flutter
        float gust = gNoise(wxz * 0.045 - uWind * uTime * 0.32);
        float ripple = gNoise(wxz * 0.16 + vec2(uTime * 0.55, -uTime * 0.37));
        vec2 lean = fdir * (0.12 + seed * 0.22)
                  + uWind * (gust * gust * 1.15 + ripple * 0.18)
                  + vec2(sin(uTime * 2.3 + seed * 17.0), cos(uTime * 1.9 + seed * 11.0)) * 0.05;
        vec2 toP = wxz - uPlayer.xz;
        float dP = length(toP);
        float push = (1.0 - smoothstep(0.0, 1.9, dP)) * (1.0 - smoothstep(1.4, 2.8, uPlayer.y));
        lean += (toP / max(dP, 0.001)) * push * 1.5;
        float leanLen = min(length(lean), 1.4);

        ${flower ? `
        float t = 1.0;
        float tt = 1.0;
        vec2 tipXZ = lean * hgt;
        float tipY = hgt * (1.0 - 0.28 * leanLen);
        float fs = aRand.z * min(1.0, mask * 2.0) * fade * grow;
        vec3 head = vec3(position.x * fdir.x - position.z * fdir.y, position.y, position.x * fdir.y + position.z * fdir.x) * fs;
        vec3 gWorld = vec3(wxz.x + tipXZ.x, tipY + 0.02, wxz.y + tipXZ.y) + head;
        vec3 objectNormal = vec3(0.0, 1.0, 0.0);
        vGrassCol = aColor;
        ` : `
        float t = position.y;
        float tt = t * t;
        vec2 dispXZ = lean * tt * hgt;
        float yy = t * hgt * (1.0 - 0.28 * leanLen * tt);
        float wid = aRand.z;
        vec3 gWorld = vec3(wxz.x + side.x * position.x * wid + dispXZ.x, yy, wxz.y + side.y * position.x * wid + dispXZ.y);
        // rounded blade normal, tipped towards the sky so the field reads as one sunlit surface
        vec3 bn = normalize(vec3(fdir.x, 0.0, fdir.y) + vec3(side.x, 0.0, side.y) * position.x * 1.6);
        vec3 objectNormal = normalize(mix(bn, vec3(0.0, 1.0, 0.0), 0.6));

        float n1 = gNoise(wxz * 0.028 + 7.0);
        float n2 = gNoise(wxz * 0.11 - 3.0);
        float n3 = gNoise(wxz * 0.017 + 31.0);
        vec3 c = mix(uColA, uColB, smoothstep(0.25, 0.75, n1));
        c = mix(c, uColC, smoothstep(0.55, 0.85, n2) * 0.65);
        c = mix(c, uColDry, smoothstep(0.6, 0.88, n3) * 0.75);
        c *= 0.86 + 0.28 * seed;
        vec3 tipC = mix(c, uColTip, 0.45);
        vGrassCol = mix(uColRoot * 1.4, c, smoothstep(0.0, 0.42, t));
        vGrassCol = mix(vGrassCol, tipC, smoothstep(0.55, 1.0, t));
        `}
        // back-lit glow when looking towards the sun through the blades
        vSunGlow = pow(max(dot(normalize(gWorld - cameraPosition), normalize(uSunDir)), 0.0), 3.0) * tt;
        `
      )
      .replace('#include <begin_vertex>', 'vec3 transformed = gWorld;');

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunCol;
        uniform float uGlow;
        varying vec3 vGrassCol;
        varying float vSunGlow;`
      )
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= vGrassCol;')
      // both faces of a blade share the sky-tipped normal (no dark back faces)
      .replace(
        '#include <normal_fragment_begin>',
        `float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
        vec3 normal = normalize(vNormal);
        vec3 nonPerturbedNormal = normal;`
      )
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight += vGrassCol * uSunCol * vSunGlow * uGlow;
        #include <opaque_fragment>`
      );
  };
  mat.customProgramCacheKey = () => (flower ? 'meadow-flower-v2' : 'meadow-grass-v2');
  return mat;
}

export class Meadow {
  // maskFn(x, z) -> 0..1: where grass may grow (default: the meadow ring and plaza tufts); turf: paint the turf ring;
  // night: dusk palette and fireflies regardless of the global sky
  constructor(scene, gameWorld, { mobile = false, maskFn = null, turf = true, night = !DAYLIGHT, dense = 1 } = {}) {
    this.scene = scene;
    const S = getShared();
    const pal = night ? PALETTES.dusk : PALETTES.day;
    this.maskFn = maskFn;
    const R = gameWorld.arenaRadius - 0.6;
    this.R = R;

    this.mask = this._buildMask(gameWorld, R);
    const col = (hex) => new THREE.Color(hex);
    const base = {
      uTime: { value: 0 },
      uGrow: { value: 0 },
      uPlayer: { value: new THREE.Vector3(0, -100, 0) },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uMask: { value: this.mask.tex },
      uMaskBounds: { value: new THREE.Vector3(-this.mask.half, -this.mask.half, this.mask.half * 2) },
      uWind: { value: new THREE.Vector2(0.85, 0.35).normalize() },
      uSunDir: { value: SUN_DIR.clone() },
      uSunCol: { value: night ? new THREE.Color(0x9fb8ff) : SUN_COLOR.clone() },
      uGlow: { value: night ? 0.35 : 0.85 },
      uColA: { value: col(pal.a) },
      uColB: { value: col(pal.b) },
      uColC: { value: col(pal.c) },
      uColDry: { value: col(pal.dry) },
      uColTip: { value: col(pal.tip) },
      uColRoot: { value: col(pal.root) },
    };
    this.shared = base;

    // painted turf under the grass, outside the stone plaza
    if (turf) this._buildTurf(pal, R);

    // 1) dense patch around the camera
    const patch = mobile ? 36 : 56;
    const nearCount = Math.round((mobile ? 14000 : 64000) * dense);
    this.patchSize = patch;
    this.nearUniforms = {
      ...base,
      uPatch: { value: patch },
      uFade: { value: new THREE.Vector2(patch * 0.34, patch * 0.5) },
      uFadeFar: { value: 0 },
    };
    this.near = this._grassMesh(S.blade, nearCount, this.nearUniforms, (i, n, out) => {
      const g = Math.ceil(Math.sqrt(n));
      const gx = i % g;
      const gz = Math.floor(i / g);
      out.x = ((gx + Math.random()) / g) * patch;
      out.z = ((gz + Math.random()) / g) * patch;
      out.h = 0.42 + Math.pow(Math.random(), 1.3) * 0.62;
      out.w = 0.07 + Math.random() * 0.05;
      return true;
    });

    // 2) coarser field everywhere else (blades are wider so the far meadow still reads as full)
    const farCount = Math.round((mobile ? 8000 : 56000) * dense);
    this.farUniforms = {
      ...base,
      uPatch: { value: 0 },
      uFade: { value: new THREE.Vector2(patch * 0.24, patch * 0.42) },
      uFadeFar: { value: 1 },
    };
    this.far = this._grassMesh(S.blade, farCount, this.farUniforms, (i, n, out) => {
      for (let k = 0; k < 12; k++) {
        const x = (Math.random() * 2 - 1) * R;
        const z = (Math.random() * 2 - 1) * R;
        if (this._maskAt(x, z) < 0.3) continue;
        out.x = x;
        out.z = z;
        out.h = 0.55 + Math.random() * 0.55;
        out.w = 0.14 + Math.random() * 0.08;
        return true;
      }
      return false;
    });

    // 3) wildflowers in patches (everywhere, not wrapped)
    const flowerCount = Math.round((mobile ? 900 : 4200) * dense);
    const palette = pal.flowers.map((h) => new THREE.Color(h));
    this.flowerUniforms = {
      ...base,
      uPatch: { value: 0 },
      uFade: { value: new THREE.Vector2(-2, -1) }, // never faded
      uFadeFar: { value: 1 },
    };
    this.flowers = this._flowerMesh(S.flower, flowerCount, palette, R);

    // 4) pollen motes by day, fireflies at dusk (all on the GPU)
    const flyCount = mobile ? 120 : 360;
    const fpos = new Float32Array(flyCount * 3);
    const fphase = new Float32Array(flyCount);
    for (let i = 0; i < flyCount; i++) {
      let x = 0;
      let z = 0;
      for (let k = 0; k < 30; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = 14 + Math.random() * (R - 14);
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (!this.maskFn || this._maskAt(x, z) > 0.5) break;
      }
      fpos[i * 3] = x;
      fpos[i * 3 + 1] = 0.6 + Math.random() * (night ? 3.8 : 6);
      fpos[i * 3 + 2] = z;
      fphase[i] = Math.random();
    }
    const fgeo = new THREE.BufferGeometry();
    fgeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3));
    fgeo.setAttribute('aPhase', new THREE.BufferAttribute(fphase, 1));
    this.flyMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: base.uTime,
        uWake: base.uGrow,
        uSize: { value: night ? 26 : 14 },
        uPixelRatio: { value: 1 },
        map: { value: S.glowTex },
        uColor: { value: night ? new THREE.Color(0xdfff8a).multiplyScalar(1.6) : new THREE.Color(0xfff6d8).multiplyScalar(0.7) },
        uTwinkle: { value: night ? 1.0 : 0.35 },
        uDrift: { value: maskFn ? 0 : 1 },
      },
      vertexShader: `
        attribute float aPhase;
        uniform float uTime;
        uniform float uWake;
        uniform float uSize;
        uniform float uPixelRatio;
        uniform float uTwinkle;
        uniform float uDrift;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.55 + aPhase * 6.28) * 1.8 + uTime * 0.35 * uDrift;
          p.z += cos(uTime * 0.47 + aPhase * 4.1) * 1.8;
          p.x = mod(p.x + 90.0, 180.0) - 90.0;
          p.y += sin(uTime * 0.9 + aPhase * 9.0) * 0.7;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.5 + 0.5 * sin(uTime * 2.3 + aPhase * 40.0);
          vAlpha = mix(1.0, 0.2 + 0.8 * tw * tw, uTwinkle) * clamp(uWake * 1.4 - 0.3, 0.0, 1.0);
          vAlpha *= smoothstep(1.5, 5.0, -mv.z);
          gl_PointSize = min(uSize * uPixelRatio * (8.0 / max(1.0, -mv.z)), 20.0 * uPixelRatio);
        }
      `,
      fragmentShader: `
        uniform sampler2D map;
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          vec4 t = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(uColor * t.rgb, t.a * vAlpha);
        }
      `,
    });
    this.fireflies = new THREE.Points(fgeo, this.flyMat);
    this.fireflies.frustumCulled = false;
    scene.add(this.fireflies);
  }

  _buildTurf(pal, R) {
    const ringGeo = new THREE.RingGeometry(35.4, R * Math.SQRT2 + 2, 96, 6);
    const rp = ringGeo.attributes.position;
    const ruv = ringGeo.attributes.uv;
    for (let i = 0; i < rp.count; i++) ruv.setXY(i, rp.getX(i) / 7, rp.getY(i) / 7);
    const turf = new THREE.Mesh(
      ringGeo,
      new THREE.MeshLambertMaterial({
        map: createTurfTexture(pal),
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4,
      })
    );
    turf.rotation.x = -Math.PI / 2;
    turf.position.y = 0.02;
    turf.receiveShadow = true;
    this.scene.add(turf);
  }

  // R channel: 1 = meadow, ~0.35 = sparse tufts between the plaza rings, 0 = stone / buildings / shrines
  _buildMask(gameWorld, R) {
    const N = 256;
    const half = R + 2;
    const texel = (half * 2) / N;
    const data = new Float32Array(N * N);
    const blockers = [];
    const box = new THREE.Box3();
    for (const obj of gameWorld.grappleTargets) {
      box.setFromObject(obj);
      if (box.isEmpty() || box.min.y > 1.2) continue;
      blockers.push([box.min.x - 0.5, box.max.x + 0.5, box.min.z - 0.5, box.max.z + 0.5]);
    }
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = -half + (i + 0.5) * texel;
        const z = -half + (j + 0.5) * texel;
        const r = Math.hypot(x, z);
        let v = 0;
        if (Math.abs(x) < R && Math.abs(z) < R) {
          if (this.maskFn) v = this.maskFn(x, z);
          else if (r > 35.6) v = 1;
          else if (r > 13.6 && !(r > 23.4 && r < 25.8)) v = 0.35;
        }
        if (v > 0) {
          for (const b of blockers) {
            if (x > b[0] && x < b[1] && z > b[2] && z < b[3]) {
              v = 0;
              break;
            }
          }
        }
        if (v > 0) {
          for (const s of gameWorld.supplyStations) {
            if (Math.hypot(x - s.pos.x, z - s.pos.z) < 3.0) {
              v = 0;
              break;
            }
          }
        }
        data[j * N + i] = v;
      }
    }
    // soften the edges so blades shrink towards walls instead of stopping in a hard line
    const blurred = new Float32Array(N * N);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        let sum = 0;
        let cnt = 0;
        for (let dj = -1; dj <= 1; dj++) {
          for (let di = -1; di <= 1; di++) {
            const ii = i + di;
            const jj = j + dj;
            if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue;
            sum += data[jj * N + ii];
            cnt++;
          }
        }
        blurred[j * N + i] = Math.min(data[j * N + i], sum / cnt) * 0.5 + (sum / cnt) * 0.5;
      }
    }
    const bytes = new Uint8Array(N * N * 4);
    for (let k = 0; k < N * N; k++) {
      const b = Math.round(blurred[k] * 255);
      bytes[k * 4] = b;
      bytes[k * 4 + 1] = b;
      bytes[k * 4 + 2] = b;
      bytes[k * 4 + 3] = 255;
    }
    const tex = new THREE.DataTexture(bytes, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return { tex, data: blurred, N, half, texel };
  }

  _maskAt(x, z) {
    const { data, N, half, texel } = this.mask;
    const i = Math.floor((x + half) / texel);
    const j = Math.floor((z + half) / texel);
    if (i < 0 || j < 0 || i >= N || j >= N) return 0;
    return data[j * N + i];
  }

  _grassMesh(bladeGeo, count, uniforms, place) {
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = bladeGeo.index;
    geo.setAttribute('position', bladeGeo.attributes.position);
    const off = new Float32Array(count * 2);
    const rnd = new Float32Array(count * 4);
    const o = {};
    let n = 0;
    for (let i = 0; i < count; i++) {
      if (!place(i, count, o)) continue;
      off[n * 2] = o.x;
      off[n * 2 + 1] = o.z;
      rnd[n * 4] = Math.random() * Math.PI * 2;
      rnd[n * 4 + 1] = o.h;
      rnd[n * 4 + 2] = o.w;
      rnd[n * 4 + 3] = Math.random();
      n++;
    }
    // shuffle, so lowering instanceCount (setDensity) thins the field evenly instead of cutting rows off
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      for (const [arr, k] of [[off, 2], [rnd, 4]]) {
        for (let c = 0; c < k; c++) {
          const t = arr[i * k + c];
          arr[i * k + c] = arr[j * k + c];
          arr[j * k + c] = t;
        }
      }
    }
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(off, 2));
    geo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rnd, 4));
    geo.instanceCount = n;
    geo.userData.fullCount = n;
    const mesh = new THREE.Mesh(geo, createGrassMaterial(uniforms, false));
    mesh.frustumCulled = false;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    return mesh;
  }

  _flowerMesh(flowerGeo, count, palette, R) {
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = flowerGeo.index;
    geo.setAttribute('position', flowerGeo.attributes.position);
    const off = new Float32Array(count * 2);
    const rnd = new Float32Array(count * 4);
    const cols = new Float32Array(count * 3);
    let n = 0;
    let guard = 0;
    while (n < count && guard++ < count * 6) {
      const cx = (Math.random() * 2 - 1) * R;
      const cz = (Math.random() * 2 - 1) * R;
      if (this._maskAt(cx, cz) < 0.9) continue;
      const c = palette[Math.floor(Math.random() * palette.length)];
      const patch = 4 + Math.floor(Math.random() * 10);
      for (let k = 0; k < patch && n < count; k++) {
        const x = cx + (Math.random() - 0.5) * 4.5;
        const z = cz + (Math.random() - 0.5) * 4.5;
        if (this._maskAt(x, z) < 0.6) continue;
        off[n * 2] = x;
        off[n * 2 + 1] = z;
        rnd[n * 4] = Math.random() * Math.PI * 2;
        rnd[n * 4 + 1] = 0.5 + Math.random() * 0.5;
        rnd[n * 4 + 2] = 0.16 + Math.random() * 0.1;
        rnd[n * 4 + 3] = Math.random();
        const v = 0.9 + Math.random() * 0.2;
        cols[n * 3] = c.r * v;
        cols[n * 3 + 1] = c.g * v;
        cols[n * 3 + 2] = c.b * v;
        n++;
      }
    }
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(off, 2));
    geo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rnd, 4));
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(cols, 3));
    geo.instanceCount = n;
    const mesh = new THREE.Mesh(geo, createGrassMaterial(this.flowerUniforms, true));
    mesh.frustumCulled = false;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    return mesh;
  }

  // 0.3..1: share of grass blades drawn (the frame-rate governor lowers it on slow phones)
  setDensity(f) {
    this.density = f;
    for (const m of [this.near, this.far]) {
      const g = m.geometry;
      g.instanceCount = Math.max(1, Math.floor(g.userData.fullCount * f));
    }
  }

  setPixelRatio(pr) {
    this.flyMat.uniforms.uPixelRatio.value = pr;
  }

  wake(instant = false) {
    this.growTarget = 1;
    if (instant) this.shared.uGrow.value = 1;
  }

  // camera: the dense patch is centred a little ahead of it, so most blades land in view
  update(dt, time, playerPos, camera) {
    const u = this.shared;
    u.uTime.value = time;
    if (u.uGrow.value < (this.growTarget || 0)) u.uGrow.value = Math.min(this.growTarget, u.uGrow.value + dt / 2.4);
    if (playerPos) u.uPlayer.value.copy(playerPos);
    if (camera) {
      const fwd = new THREE.Vector3();
      camera.getWorldDirection(fwd);
      fwd.y = 0;
      if (fwd.lengthSq() > 1e-6) fwd.normalize();
      u.uCenter.value.set(camera.position.x + fwd.x * this.patchSize * 0.28, camera.position.z + fwd.z * this.patchSize * 0.28);
    }
  }
}
