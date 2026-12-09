import * as THREE from 'three';
import { ANIME_SUN_DIR } from './animeShader.js';

// "Painted summer day" look (the Small Magic meadow direction): sunlit sky with painted clouds, warm sun +
// sky light, blue-gold haze, far mountains. The original ufotable twilight stays available with ?sky=dusk.
export const DAYLIGHT = (new URLSearchParams(location.search).get('sky') || '').toLowerCase() !== 'dusk';

export const SUN_DIR = ANIME_SUN_DIR.clone();
export const SUN_COLOR = new THREE.Color(0xfff0d6);
export const HAZE_COLOR = new THREE.Color(0xc4dcef);

const NOISE_GLSL = `
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = m * p;
      a *= 0.5;
    }
    return v;
  }
`;

export function buildPaintedDaySky(scene) {
  scene.background = new THREE.Color(0xa9d3f2);
  scene.fog = new THREE.FogExp2(HAZE_COLOR, 0.0015);

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: SUN_DIR.clone() },
      uTime: { value: 0 },
      uHorizon: { value: new THREE.Color(0xeaf0e6) },
      uMid: { value: new THREE.Color(0x82bbef) },
      uZenith: { value: new THREE.Color(0x347bd4) },
      uSun: { value: new THREE.Color(0xfff3d6) },
      uCloudLit: { value: new THREE.Color(0xfffcf4) },
      uCloudShade: { value: new THREE.Color(0xa9b4d6) },
      uCloudWarm: { value: new THREE.Color(0xffe2b8) },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(wp.xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform vec3 uHorizon;
      uniform vec3 uMid;
      uniform vec3 uZenith;
      uniform vec3 uSun;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      uniform vec3 uCloudWarm;
      varying vec3 vDir;
      ${NOISE_GLSL}

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 sky = mix(uHorizon, uMid, smoothstep(-0.02, 0.28, h));
        sky = mix(sky, uZenith, smoothstep(0.22, 0.8, h));

        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        sky += uSun * (pow(max(sd, 0.0001), 6.0) * 0.22 + pow(max(sd, 0.0001), 48.0) * 0.55);

        // painted cumulus: domain-warped fbm on a sky dome, soft painted edge, lit tops / lavender bottoms
        if (h > -0.02) {
          vec2 uv = d.xz / (h + 0.18) * 1.35;
          uv += vec2(uTime * 0.006, uTime * 0.002);
          vec2 warp = vec2(fbm(uv * 0.55 + 3.1), fbm(uv * 0.55 - 1.7));
          float n = fbm(uv * 0.9 + warp * 1.1);
          float cover = smoothstep(0.47, 0.6, n);
          vec2 toSun = normalize(uSunDir.xz + vec2(1e-4)) * 0.22;
          float n2 = fbm(uv * 0.9 + warp * 1.1 + toSun);
          float lit = clamp((n - n2) * 5.0 + 0.55, 0.0, 1.0);
          vec3 cloud = mix(uCloudShade, uCloudLit, lit);
          cloud = mix(cloud, uCloudWarm, pow(max(sd, 0.0001), 4.0) * 0.45 * lit);
          float band = smoothstep(0.0, 0.1, h) * (1.0 - 0.5 * smoothstep(0.6, 0.98, h));
          sky = mix(sky, cloud, cover * band);
        }

        float disc = smoothstep(0.99935, 0.99965, sd);
        sky = mix(sky, uSun * 3.2, disc);
        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(380, 48, 32), skyMat);
  sky.renderOrder = -10;
  scene.add(sky);

  // sun + sky light
  const hemi = new THREE.HemisphereLight(0xd3e8ff, 0x6f8c4f, 1.1);
  hemi.position.set(0, 90, 0);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(SUN_COLOR, 2.5);
  sun.position.copy(SUN_DIR).multiplyScalar(155);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 15;
  sun.shadow.camera.far = 310;
  const d = 105;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 3;
  scene.add(sun);

  const bounce = new THREE.DirectionalLight(0xffe2bd, 0.35);
  bounce.position.set(-75, 30, -60);
  scene.add(bounce);

  buildFarMountains(scene);
  return { skyMat };
}

// two painted rings of hills/mountains beyond the ramparts (seen when swinging high)
// rings: [[radius, baseH, amp, footColor, peakColor, litColor, seed], ...] (defaults: the sunny day hills)
export function buildFarMountains(scene, rings = null) {
  const sunXZ = new THREE.Vector2(SUN_DIR.x, SUN_DIR.z).normalize();
  const ring = (radius, baseH, amp, foot, peak, lit, seed, segs = 320) => {
    const pos = [];
    const col = [];
    const idx = [];
    const cFoot = new THREE.Color(foot);
    const cPeak = new THREE.Color(peak);
    const cLit = new THREE.Color(lit);
    const rows = 4;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ridge =
        baseH +
        amp *
          (0.55 * Math.pow(Math.abs(Math.sin(a * 2.0 + seed)), 1.4) +
            0.3 * Math.abs(Math.sin(a * 5.3 + seed * 2.1)) +
            0.15 * Math.abs(Math.sin(a * 13.7 + seed * 3.7)));
      const facing = Math.cos(a) * sunXZ.x + Math.sin(a) * sunXZ.y; // slopes facing the sun read lighter
      for (let r = 0; r <= rows; r++) {
        const t = r / rows;
        const rr = radius + (1 - t) * 18;
        pos.push(Math.cos(a) * rr, -12 + (ridge + 12) * t, Math.sin(a) * rr);
        const c = cFoot.clone().lerp(cPeak, Math.pow(t, 1.6));
        c.lerp(cLit, Math.max(0, -facing) * 0.35 * t);
        col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < segs; i++) {
      for (let r = 0; r < rows; r++) {
        const a = i * (rows + 1) + r;
        const b = a + rows + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    scene.add(mesh);
  };
  for (const r of rings || [
    [330, 70, 120, 0x9db8c9, 0xdbe7ef, 0xf3eee2, 0.7],
    [215, 18, 46, 0x5f8a58, 0x9bbd84, 0xd5e0a2, 2.3],
  ]) ring(...r);
}

// Day-time pass over what GameWorld built for twilight: lighter painted shadows on the cel shader, lanterns that
// no longer blaze, embers and moon rays traded for soft sun shafts.
export function adaptWorldToDay(world, scene) {
  const white = new THREE.Color(0xffffff);
  const daySky = new THREE.Color(0xc9d4f0);
  const seen = new Set();
  scene.traverse((o) => {
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      if (seen.has(m)) continue;
      seen.add(m);
      const u = m.uniforms;
      if (u && u.uShadowTint) {
        // twilight purples -> airy daylight blue-lavender shadows
        u.uShadowTint.value.lerp(daySky, 0.55);
        if (u.uCoolRimColor) u.uCoolRimColor.value.lerp(white, 0.35);
      }
      if (m.isMeshStandardMaterial && m.emissiveIntensity > 1.2) m.emissiveIntensity *= 0.45;
    }
  });
  if (world.emberField) world.emberField.pts.visible = false;
  if (world.petalField) world.petalField.pts.material.opacity = 0.55;
  // the moon-ray planes read as glitches against a bright sky
  for (const gr of world.godRays) gr.mesh.visible = false;
}
