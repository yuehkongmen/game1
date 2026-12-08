import * as THREE from 'three';
import { createParticleSprite } from './textures.js';

// "Waking the meadow": wind-swept grass tufts, wildflowers and fireflies around the town. The grass grows in when
// a battle starts and bends away from the hero. Everything is instanced, so it is a handful of draw calls; the
// counts drop on phones (see quality).

let shared = null;
function getShared() {
  if (shared) return shared;
  shared = {
    tuftGeo: createTuftGeometry(),
    flowerGeo: createFlowerGeometry(),
    meadowTex: createMeadowGroundTexture(),
    glowTex: createParticleSprite('glow'),
  };
  return shared;
}

// three crossed, slightly bent blades; uv.y = height fraction (0 root -> 1 tip), used by the wind shader
function createTuftGeometry() {
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const base = new THREE.Color(0x0e2218);
  const tip = new THREE.Color(0x6a9656);
  const segs = 3;
  for (let b = 0; b < 3; b++) {
    const ang = (b / 3) * Math.PI + (b * 0.37);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const lean = 0.12 + b * 0.05;
    const start = positions.length / 3;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const w = 0.07 * (1 - t * 0.85);
      const bend = lean * t * t;
      for (const side of [-1, 1]) {
        const x = side * w;
        const z = bend;
        positions.push(x * ca - z * sa + (b - 1) * 0.06, t, x * sa + z * ca);
        uvs.push(side < 0 ? 0 : 1, t);
        const c = base.clone().lerp(tip, Math.pow(t, 0.8));
        colors.push(c.r, c.g, c.b);
      }
    }
    for (let s = 0; s < segs; s++) {
      const a = start + s * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

// five-petal flower head facing up (uv.y = 1 everywhere so it sways with the grass tips)
function createFlowerGeometry() {
  const positions = [0, 0.02, 0];
  const uvs = [0.5, 1];
  const colors = [1.0, 0.92, 0.55];
  const indices = [];
  const petals = 5;
  for (let i = 0; i < petals; i++) {
    const a0 = (i / petals) * Math.PI * 2;
    const a1 = a0 + (Math.PI * 2) / petals * 0.5;
    const a2 = a0 + (Math.PI * 2) / petals;
    const r = 1;
    const idx = positions.length / 3;
    positions.push(Math.cos(a0) * r * 0.35, 0, Math.sin(a0) * r * 0.35);
    positions.push(Math.cos(a1) * r, -0.08, Math.sin(a1) * r);
    positions.push(Math.cos(a2) * r * 0.35, 0, Math.sin(a2) * r * 0.35);
    for (let k = 0; k < 3; k++) {
      uvs.push(0.5, 1);
      colors.push(1, 1, 1);
    }
    indices.push(0, idx, idx + 1, 0, idx + 1, idx + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.scale(0.11, 0.11, 0.11);
  return geo;
}

function createMeadowGroundTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1f3a2a';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const g = 50 + Math.random() * 50;
    ctx.fillStyle = `rgba(${g * 0.55 | 0},${g | 0},${g * 0.6 | 0},${0.25 + Math.random() * 0.4})`;
    ctx.fillRect(x, y, 1 + Math.random() * 2, 2 + Math.random() * 5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// wind, grow-in and hero push, added to MeshBasicMaterial so fog / tone mapping keep working
function patchWind(material, uniforms) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uGrow;
        uniform vec3 uPlayer;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 ipos = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
        #else
          vec2 ipos = vec2(0.0);
        #endif
        float seed = fract(sin(dot(ipos, vec2(12.9898, 78.233))) * 43758.5453);
        float grow = clamp(uGrow * 1.7 - seed * 0.7, 0.0, 1.0);
        transformed.y *= grow * grow * (3.0 - 2.0 * grow);`
      )
      .replace(
        '#include <project_vertex>',
        `vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        float hh = uv.y * uv.y;
        float wv = sin(uTime * 1.6 + ipos.x * 0.18 + ipos.y * 0.11) * 0.55
                 + sin(uTime * 2.9 + ipos.x * 0.37 - ipos.y * 0.29) * 0.25;
        mvPosition.x += wv * hh * 0.26;
        mvPosition.z += wv * hh * 0.15;
        vec2 toP = ipos - uPlayer.xz;
        float dP = length(toP);
        float push = (1.0 - smoothstep(0.0, 2.6, dP)) * hh * (1.0 - smoothstep(1.6, 3.2, uPlayer.y));
        mvPosition.xz += (toP / max(dP, 0.001)) * push * 0.6;
        mvPosition.y -= push * 0.3;
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`
      );
  };
  material.customProgramCacheKey = () => 'meadow-wind';
}

export class Meadow {
  constructor(scene, gameWorld, { mobile = false } = {}) {
    this.scene = scene;
    const S = getShared();
    this.uniforms = {
      uTime: { value: 0 },
      uGrow: { value: 0 },
      uPlayer: { value: new THREE.Vector3(0, -100, 0) },
    };
    this.growTarget = 0;

    const R = gameWorld.arenaRadius - 1.5;
    const blockers = this._collectBlockers(gameWorld);
    const free = (x, z, pad = 0.4) => {
      if (Math.abs(x) > R || Math.abs(z) > R) return false;
      for (const b of blockers) {
        if (x > b.minX - pad && x < b.maxX + pad && z > b.minZ - pad && z < b.maxZ + pad) return false;
      }
      for (const s of gameWorld.supplyStations) {
        if (Math.hypot(x - s.pos.x, z - s.pos.z) < 2.8) return false;
      }
      return true;
    };

    // meadow turf ring outside the stone plaza
    const ringGeo = new THREE.RingGeometry(35.4, R * Math.SQRT2 + 2, 96, 6);
    const pos = ringGeo.attributes.position;
    const uv = ringGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 7, pos.getY(i) / 7);
    const turf = new THREE.Mesh(
      ringGeo,
      new THREE.MeshStandardMaterial({
        map: S.meadowTex,
        roughness: 1,
        metalness: 0,
        color: 0xb8c8b0,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4,
      })
    );
    turf.rotation.x = -Math.PI / 2;
    turf.position.y = 0.02;
    turf.receiveShadow = true;
    scene.add(turf);

    // grass: dense outside the plaza (r > 36), sparse tufts between the plaza rings
    const tuftCount = mobile ? 5200 : 15000;
    const grassMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    patchWind(grassMat, this.uniforms);
    const grass = new THREE.InstancedMesh(S.tuftGeo, grassMat, tuftCount);
    grass.frustumCulled = false;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3();
    const p = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();
    let n = 0;
    let guard = 0;
    while (n < tuftCount && guard++ < tuftCount * 6) {
      const inner = Math.random() < 0.1;
      let x;
      let z;
      if (inner) {
        const a = Math.random() * Math.PI * 2;
        const r = 13.5 + Math.random() * 20;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if ((r > 23.6 && r < 25.6)) continue;
      } else {
        x = (Math.random() * 2 - 1) * R;
        z = (Math.random() * 2 - 1) * R;
        if (Math.hypot(x, z) < 36) continue;
      }
      if (!free(x, z)) continue;
      const h = (inner ? 0.35 : 0.55) + Math.random() * (inner ? 0.3 : 0.6);
      p.set(x, 0, z);
      q.setFromAxisAngle(up, Math.random() * Math.PI * 2);
      sc.set(0.8 + Math.random() * 0.5, h, 0.8 + Math.random() * 0.5);
      m.compose(p, q, sc);
      grass.setMatrixAt(n, m);
      // near-white tint: the blade's own root->tip gradient sets the colour, this only varies it a little
      col.setHSL(0.2 + Math.random() * 0.14, 0.3, 0.72 + Math.random() * 0.22);
      grass.setColorAt(n, col);
      n++;
    }
    grass.count = n;
    scene.add(grass);
    this.grass = grass;

    // wildflowers (pastel heads that glow faintly at night)
    const flowerCount = mobile ? 520 : 1500;
    const flowerMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    patchWind(flowerMat, this.uniforms);
    const flowers = new THREE.InstancedMesh(S.flowerGeo, flowerMat, flowerCount);
    flowers.frustumCulled = false;
    const palette = [0xffb3de, 0xfff0a0, 0xffffff, 0xc9b6ff, 0x9fe8ff, 0xffc98a];
    n = 0;
    guard = 0;
    while (n < flowerCount && guard++ < flowerCount * 8) {
      // flowers come in little patches
      const a = Math.random() * Math.PI * 2;
      const r = 38 + Math.random() * (R * 1.2 - 38);
      const cx = Math.cos(a) * r;
      const cz = Math.sin(a) * r;
      const patch = 3 + Math.floor(Math.random() * 7);
      const hue = palette[Math.floor(Math.random() * palette.length)];
      for (let k = 0; k < patch && n < flowerCount; k++) {
        const x = cx + (Math.random() - 0.5) * 3.5;
        const z = cz + (Math.random() - 0.5) * 3.5;
        if (!free(x, z)) continue;
        p.set(x, 0.45 + Math.random() * 0.45, z);
        q.setFromEuler(new THREE.Euler((Math.random() - 0.5) * 0.5, Math.random() * 6.28, (Math.random() - 0.5) * 0.5));
        const s = 0.8 + Math.random() * 0.6;
        sc.set(s, s, s);
        m.compose(p, q, sc);
        flowers.setMatrixAt(n, m);
        col.setHex(hue).multiplyScalar(1.15);
        flowers.setColorAt(n, col);
        n++;
      }
    }
    flowers.count = n;
    scene.add(flowers);
    this.flowers = flowers;

    // fireflies: drift and blink entirely on the GPU
    const flyCount = mobile ? 150 : 340;
    const fpos = new Float32Array(flyCount * 3);
    const fphase = new Float32Array(flyCount);
    for (let i = 0; i < flyCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 14 + Math.random() * (R - 14);
      fpos[i * 3] = Math.cos(a) * r;
      fpos[i * 3 + 1] = 0.6 + Math.random() * 3.8;
      fpos[i * 3 + 2] = Math.sin(a) * r;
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
        uTime: this.uniforms.uTime,
        uWake: this.uniforms.uGrow,
        uSize: { value: mobile ? 26 : 30 },
        uPixelRatio: { value: 1 },
        map: { value: S.glowTex },
        uColor: { value: new THREE.Color(0xdfff8a).multiplyScalar(1.6) },
      },
      vertexShader: `
        attribute float aPhase;
        uniform float uTime;
        uniform float uWake;
        uniform float uSize;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * 0.55 + aPhase * 6.28) * 1.8;
          p.z += cos(uTime * 0.47 + aPhase * 4.1) * 1.8;
          p.y += sin(uTime * 0.9 + aPhase * 9.0) * 0.7;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.5 + 0.5 * sin(uTime * 2.3 + aPhase * 40.0);
          vAlpha = (0.2 + 0.8 * tw * tw) * clamp(uWake * 1.4 - 0.3, 0.0, 1.0);
          // near the camera: cap the size and fade out instead of filling the screen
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

  // axis-aligned footprints of buildings / walls / roofs that reach the ground
  _collectBlockers(gameWorld) {
    const out = [];
    const box = new THREE.Box3();
    for (const obj of gameWorld.grappleTargets) {
      box.setFromObject(obj);
      if (box.isEmpty() || box.min.y > 1.2) continue;
      out.push({ minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z });
    }
    return out;
  }

  setPixelRatio(pr) {
    this.flyMat.uniforms.uPixelRatio.value = pr;
  }

  wake(instant = false) {
    this.growTarget = 1;
    if (instant) this.uniforms.uGrow.value = 1;
  }

  update(dt, time, playerPos) {
    this.uniforms.uTime.value = time;
    const g = this.uniforms.uGrow;
    if (g.value < this.growTarget) g.value = Math.min(this.growTarget, g.value + dt / 2.4);
    if (playerPos) this.uniforms.uPlayer.value.copy(playerPos);
  }
}
