import * as THREE from 'three';
import { ANIME_SUN_DIR, ANIME_WARM_DIR } from './animeShader.js';

// Shared lighting model for the realistic head / hands / hair. Uses the same key + warm-fill directions as the
// cel-shaded world so everything sits in one light, but with soft physically-inspired falloff instead of bands.
const LIGHT_PARS = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uWarmDir;
  uniform vec3 uEmissive;
  uniform float uEmissiveIntensity;
  vec3 ambientLight(vec3 N) {
    vec3 sky = vec3(0.60, 0.65, 0.82);
    vec3 ground = vec3(0.40, 0.31, 0.30);
    return mix(ground, sky, N.y * 0.5 + 0.5);
  }
`;

const VERT = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  attribute vec4 aZoneColor;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vObjPos;
  varying vec4 vZone;
  varying vec3 vStrandW;
  #ifdef USE_DETAIL
  attribute vec2 aUv2;
  attribute vec4 tangent;
  varying vec2 vUv2;
  varying vec4 vTangentW;
  #endif
  void main() {
    vUv = uv;
    #ifdef USE_DETAIL
    vUv2 = aUv2;
    vTangentW = vec4(normalize(mat3(modelMatrix) * tangent.xyz), tangent.w);
    #endif
    // Hair strand direction: outward from the crown whorl (head-local), in world space
    vStrandW = normalize(mat3(modelMatrix) * (position - vec3(0.0, 0.7, -0.45)));
    vZone = aZoneColor;
    vObjPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

// Skin: colour alpha = photo mask (1 = use the face photo), colour rgb = baked ambient occlusion
export function createRealSkinMaterial({ map = null, skin = new THREE.Color(0.7, 0.45, 0.35), detailMap = null, detailStrength = 0.7, hairMask = false } = {}) {
  return new THREE.ShaderMaterial({
    fog: true,
    defines: detailMap ? { USE_DETAIL: '' } : {},
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uMap: { value: map },
        uHasMap: { value: map ? 1.0 : 0.0 },
        uDetailMap: { value: detailMap },
        uDetailStrength: { value: detailStrength },
        uHairMask: { value: hairMask ? 1.0 : 0.0 },
        uSkin: { value: skin.clone() },
        uSunDir: { value: ANIME_SUN_DIR.clone() },
        uWarmDir: { value: ANIME_WARM_DIR.clone() },
        uEmissive: { value: new THREE.Color(0x000000) },
        uEmissiveIntensity: { value: 0.0 },
      },
    ]),
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform float uHairMask;
      uniform vec3 uSkin;
      ${LIGHT_PARS}
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZone;
      varying vec3 vObjPos;
      #ifdef USE_DETAIL
      uniform sampler2D uDetailMap;
      uniform float uDetailStrength;
      varying vec2 vUv2;
      varying vec4 vTangentW;
      #endif

      float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vnoise(vec3 x) {
        vec3 i = floor(x), f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }

      void main() {
        float w = uHasMap > 0.5 ? vZone.a : 0.0;
        float ao = vZone.r;
        vec3 photo = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uSkin;
        // Living skin where the photo does not reach: blotchy redness + fine pores (object space, so it sticks)
        float blotch = vnoise(vObjPos * 2.3) * 0.6 + vnoise(vObjPos * 5.1) * 0.4;
        float pores = vnoise(vObjPos * 38.0);
        vec3 skinVar = uSkin * (0.93 + 0.1 * blotch + 0.05 * (pores - 0.5));
        skinVar = mix(skinVar, skinVar * vec3(1.06, 0.93, 0.9), smoothstep(0.55, 0.8, blotch) * 0.6);
        vec3 albedo = mix(skinVar, photo * (1.0 + 0.04 * (pores - 0.5)), w);
        // Scalp under the buzz cut (vZone.g = hair density, generated head only): dark stubble where the photo does not reach
        float hairD = uHairMask * vZone.g * (1.0 - w);
        vec3 stubble = mix(uSkin * 0.42, vec3(0.032, 0.029, 0.03), smoothstep(0.15, 0.8, vZone.g)) * (0.85 + 0.3 * pores);
        albedo = mix(albedo, stubble, smoothstep(0.0, 0.35, hairD));

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        #ifdef USE_DETAIL
        {
          // Scanned skin detail (pores, creases); faded over the photo's eyes so lid creases don't fight them
          vec3 tn = texture2D(uDetailMap, vUv2).xyz * 2.0 - 1.0;
          vec2 eo = vec2(abs(vObjPos.x) - 0.6, (vObjPos.y - 0.07) * 1.5);
          float k = uDetailStrength * smoothstep(0.2, 0.34, length(eo))
                  * smoothstep(-2.6, -2.0, vObjPos.y) * (1.0 - 0.7 * smoothstep(-0.2, -0.8, vObjPos.z) * smoothstep(-0.3, -1.0, vObjPos.y));
          tn.xy *= k;
          vec3 Tw = normalize(vTangentW.xyz - N * dot(N, vTangentW.xyz));
          vec3 Bw = cross(N, Tw) * vTangentW.w;
          N = normalize(Tw * tn.x + Bw * tn.y + N * tn.z);
        }
        #endif
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 Wd = normalize(uWarmDir);
        float ndl = dot(N, L);
        float ndv = clamp(dot(N, V), 0.0, 1.0);

        // Wrapped diffuse + warm subsurface bleed at the terminator
        float diff = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
        float sss = smoothstep(-0.5, 0.05, ndl) * (1.0 - smoothstep(0.05, 0.55, ndl));
        float fill = clamp(dot(N, Wd) * 0.5 + 0.5, 0.0, 1.0);

        vec3 light = vec3(1.0, 0.97, 0.93) * diff * 0.72
                   + ambientLight(N) * 0.42 * ao
                   + vec3(1.0, 0.8, 0.62) * fill * 0.12;
        // The photo already carries real light and shadow: preserve facial likeness cleanly under 3D light
        vec3 flatLight = vec3(0.99) * mix(1.0, ao, 0.45) * (0.88 + 0.12 * diff);
        light = mix(light, flatLight, w * 0.56);
        // photo eyes over the scan's closed lids: shade them flat (the lid slit must not draw a line across the iris)
        float eyeK = smoothstep(0.16, 0.36, length(vec2(abs(vObjPos.x) - 0.6, (vObjPos.y - 0.07) * 1.5)));
        light = mix(light, vec3(0.97), (1.0 - eyeK) * w);

        vec3 col = albedo * light;
        col += albedo * vec3(0.55, 0.13, 0.07) * sss * 0.3 * (1.0 - w * 0.6);

        // Soft dielectric sheen (oily T-zone / lips catch light)
        vec3 H = normalize(L + V);
        float fres = 0.04 + 0.96 * pow(max(1.0 - ndv, 0.0001), 5.0);
        float spec = pow(max(dot(N, H), 0.0), 42.0) * (0.55 + 0.9 * pores);
        // no sheen on the photo's eyes: the scan's closed lids would catch it as a white streak across the iris
        col += vec3(1.0, 0.95, 0.9) * spec * (0.07 + fres * 0.25) * ao * mix(0.05, 1.0, max(eyeK, 1.0 - w));

        // Faint scene rim so the head still belongs to the anime world
        float rim = pow(max(1.0 - ndv, 0.0001), 3.0);
        col += vec3(1.0, 0.75, 0.5) * rim * fill * 0.1 * ao;

        // The game's anime grade boosts saturation (x1.16) and warmth; pre-compensate so skin stays natural
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 0.84) * vec3(0.97, 1.0, 1.035);

        col += uEmissive * uEmissiveIntensity;
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `,
  });
}

// Hair: colour rgb = AO, alpha = strand density (0 at the hairline -> scalp shows through)
export function createRealHairMaterial({ map = null, hairColor = new THREE.Color(0.028, 0.024, 0.024), skin = new THREE.Color(0.7, 0.45, 0.35) } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uMap: { value: map },
        uHairColor: { value: hairColor.clone() },
        uSkin: { value: skin.clone() },
        uSunDir: { value: ANIME_SUN_DIR.clone() },
        uWarmDir: { value: ANIME_WARM_DIR.clone() },
        uEmissive: { value: new THREE.Color(0x000000) },
        uEmissiveIntensity: { value: 0.0 },
      },
    ]),
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      // Kept for the material API; the long UV strands are unsuitable for a buzz cut.
      uniform sampler2D uMap;
      uniform vec3 uHairColor;
      uniform vec3 uSkin;
      ${LIGHT_PARS}
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vObjPos;
      varying vec4 vZone;
      varying vec3 vStrandW;

      float hairHash(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float hairNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hairHash(i), hairHash(i + vec3(1, 0, 0)), f.x),
              mix(hairHash(i + vec3(0, 1, 0)), hairHash(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hairHash(i + vec3(0, 0, 1)), hairHash(i + vec3(1, 0, 1)), f.x),
              mix(hairHash(i + vec3(0, 1, 1)), hairHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }

      void main() {
        float ao = clamp(vZone.r, 0.0, 1.0);
        float variation = hairNoise(vObjPos * 6.0);
        float density = clamp(vZone.a, 0.0, 1.0);
        // Preserve zero density at the boundary; irregularity grows inside the baked fade.
        density = clamp(density + (variation - 0.5) * 0.22 * density * (1.0 - density), 0.0, 1.0);
        float coverage = 0.99 * smoothstep(0.0, 0.48, density);
        float edge = smoothstep(0.0, 0.10, density);

        // Isotropic, head-local stipple: a cell is about 0.7 mm (1 unit = 50 mm).
        vec3 p = vObjPos * 72.0;
        float grain = hairNoise(p);
        // Approximate the noise CDF so the density controls the proportion of fibres.
        float rank = smoothstep(0.08, 0.92, grain);
        float aa = clamp(0.5 * fwidth(rank), 0.025, 0.25);
        float speckle = smoothstep(1.0 - coverage - aa, 1.0 - coverage + aa, rank);
        float footprint = max(length(dFdx(p)), length(dFdy(p)));
        float detail = 1.0 - smoothstep(0.35, 1.25, footprint);
        // Subpixel fibres converge to average coverage instead of sparkling in motion.
        float fibres = mix(coverage, speckle, detail) * edge;
        float shade = mix(0.5, grain, detail);

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 Wd = normalize(uWarmDir);
        float ndl = dot(N, L);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float diff = clamp((ndl + 0.35) / 1.35, 0.0, 1.0);
        float fill = clamp(dot(N, Wd) * 0.5 + 0.5, 0.0, 1.0);
        vec3 light = vec3(1.0, 0.97, 0.93) * diff * 0.72
                   + ambientLight(N) * 0.48 * ao
                   + vec3(1.0, 0.8, 0.62) * fill * 0.10;

        vec3 hair = uHairColor * vec3(0.96, 0.95, 0.97)
                  * (0.80 + 0.28 * shade + 0.16 * variation);
        vec3 hairLit = hair * light;

        // Broad, low-energy anisotropy; a vanishing crown tangent remains finite.
        vec3 tangent = vStrandW - N * dot(N, vStrandW);
        float tangentLength2 = dot(tangent, tangent);
        vec3 T = tangent * inversesqrt(max(tangentLength2, 0.0001));
        vec3 halfVector = L + V;
        vec3 H = halfVector * inversesqrt(max(dot(halfVector, halfVector), 0.0001));
        float th = dot(T, H);
        float anisotropy = 1.0 - 0.55 * th * th * smoothstep(0.0001, 0.02, tangentLength2);
        float sheen = pow(max(dot(N, H), 0.0), 3.0) * anisotropy
                    * smoothstep(-0.1, 0.4, ndl) * ao;
        hairLit += vec3(0.85, 0.82, 0.78) * sheen * 0.035 * (0.7 + 0.3 * shade);
        float fuzz = pow(max(1.0 - ndv, 0.0001), 6.0) * (0.35 + 0.65 * fill) * ao;
        hairLit += uHairColor * fuzz * 0.28;

        // A thin cool stubble tint between fibres, strongest through the skin fade.
        float skinLuma = dot(uSkin, vec3(0.299, 0.587, 0.114));
        vec3 scalp = mix(uSkin, skinLuma * vec3(0.64, 0.72, 0.82), 0.38);
        // gaps inside the cut show scalp shadowed by the surrounding fibres (dark), only the fade shows bare skin
        float under = smoothstep(0.35, 0.85, density);
        scalp = mix(scalp, hair * 1.8 + scalp * 0.12, under);
        float scalpAlpha = mix(0.22 * smoothstep(0.0, 0.35, density), 0.9, under) * (1.0 - fibres);
        float hairWeight = fibres * 0.96;
        float scalpWeight = scalpAlpha; // scalpAlpha already covers only the gaps (1 - fibres)
        float alpha = hairWeight + scalpWeight;
        // Mix in premultiplied space, then return straight alpha for normal blending.
        vec3 col = (hairLit * hairWeight + scalp * light * scalpWeight) / max(alpha, 0.0001);

        // Match the skin's compensation for the game's saturation/warmth grade.
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 0.84) * vec3(0.97, 1.0, 1.035);
        col += uEmissive * uEmissiveIntensity;
        gl_FragColor = vec4(col, alpha);
        #include <fog_fragment>
      }
    `,
  });
}
