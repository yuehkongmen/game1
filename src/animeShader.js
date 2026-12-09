import * as THREE from 'three';

export const ANIME_SUN_DIR = new THREE.Vector3(0.52, 0.56, 0.65).normalize();
export const ANIME_WARM_DIR = new THREE.Vector3(-0.62, 0.28, 0.73).normalize();

// Fast binary loader for our ZBrush-style Surface-Nets + Taubin smoothed organic meshes (.bin)
export async function loadSculptGeometry(url) {
  const res = await fetch(url);
  const buf = await res.arrayBuffer();
  const dv = new DataView(buf);
  const magic = dv.getUint32(0, true);
  const hasSkin = magic === 0x534b494e; // 'SKIN'
  const hasDetail = magic === 0x3248534d; // 'MSH2': + second UV set and tangents (scanned head detail normal map)
  const nVerts = dv.getUint32(4, true);
  const nIndices = dv.getUint32(8, true);

  let off = 12;
  const positions = new Float32Array(buf, off, nVerts * 3); off += nVerts * 12;
  const normals   = new Float32Array(buf, off, nVerts * 3); off += nVerts * 12;
  const uvs       = new Float32Array(buf, off, nVerts * 2); off += nVerts * 8;
  const zoneCols  = new Float32Array(buf, off, nVerts * 4); off += nVerts * 16;

  let skinIndices = null;
  let skinWeights = null;
  if (hasSkin) {
    skinIndices = new Uint16Array(buf, off, nVerts * 4);
    off += nVerts * 8;
    off += (4 - (off % 4)) % 4;
    skinWeights = new Float32Array(buf, off, nVerts * 4);
    off += nVerts * 16;
  }
  let uv2 = null;
  let tangents = null;
  if (hasDetail) {
    uv2 = new Float32Array(buf, off, nVerts * 2); off += nVerts * 8;
    tangents = new Float32Array(buf, off, nVerts * 4); off += nVerts * 16;
  }
  const indices = new Uint32Array(buf, off, nIndices);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('aZoneColor', new THREE.BufferAttribute(zoneCols, 4));
  if (hasSkin) {
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(skinIndices, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(skinWeights, 4));
  }
  if (hasDetail) {
    geo.setAttribute('aUv2', new THREE.BufferAttribute(uv2, 2));
    geo.setAttribute('tangent', new THREE.BufferAttribute(tangents, 4));
  }
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

// ufotable Sumi-e Cel-Shading Material with full GPU THREE.SkinnedMesh support + Seamless Zone Blending + Alpha Cutout!
export function createAnimeMaterial({
  color = 0xffffff,
  map = null,
  shadowTint = 0x454266,
  rimColor = 0xffa855,
  coolRimColor = 0x7ec8ff,
  rimPower = 3.0,
  rimStrength = 0.72,
  emissive = 0x000000,
  emissiveIntensity = 0.0,
  skinSoftness = false,
  hairSheen = false,
  useZoneColor = false,
  alphaCutout = 0.0,
  inkCrease = 0.24,
  side = THREE.FrontSide,
  ribIntensity = 0.0,
  ribFreq = 48.0,
} = {}) {
  return new THREE.ShaderMaterial({
    side,
    fog: true,
    transparent: false,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uColor: { value: new THREE.Color(color) },
        uMap: { value: map },
        uHasMap: { value: map ? 1.0 : 0.0 },
        uSunDir: { value: ANIME_SUN_DIR.clone() },
        uWarmDir: { value: ANIME_WARM_DIR.clone() },
        uShadowTint: { value: new THREE.Color(shadowTint) },
        uRimColor: { value: new THREE.Color(rimColor) },
        uCoolRimColor: { value: new THREE.Color(coolRimColor) },
        uRimPower: { value: rimPower },
        uRimStrength: { value: rimStrength },
        uEmissive: { value: new THREE.Color(emissive) },
        uEmissiveIntensity: { value: emissiveIntensity },
        uSkinSoftness: { value: skinSoftness ? 1.0 : 0.0 },
        uHairSheen: { value: hairSheen ? 1.0 : 0.0 },
        uUseZoneColor: { value: useZoneColor ? 1.0 : 0.0 },
        uAlphaCutout: { value: alphaCutout },
        uInkCrease: { value: inkCrease },
        uRibIntensity: { value: ribIntensity },
        uRibFreq: { value: ribFreq },
      },
    ]),
    vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      #include <fog_pars_vertex>
      attribute vec4 aZoneColor;
      uniform float uUseZoneColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZoneColor;

      void main() {
        vUv = uv;
        vZoneColor = uUseZoneColor > 0.5 ? aZoneColor : vec4(1.0, 1.0, 1.0, 1.0);

        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>

        #include <begin_vertex>
        #include <skinning_vertex>

        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * objectNormal);

        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uSunDir;
      uniform vec3 uWarmDir;
      uniform vec3 uShadowTint;
      uniform vec3 uRimColor;
      uniform vec3 uCoolRimColor;
      uniform float uRimPower;
      uniform float uRimStrength;
      uniform vec3 uEmissive;
      uniform float uEmissiveIntensity;
      uniform float uSkinSoftness;
      uniform float uHairSheen;
      uniform float uUseZoneColor;
      uniform float uAlphaCutout;
      uniform float uInkCrease;
      uniform float uRibIntensity;
      uniform float uRibFreq;

      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec4 vZoneColor;

      void main() {
        vec4 texCol = uHasMap > 0.5 ? texture2D(uMap, vUv) : vec4(1.0);
        if (uAlphaCutout > 0.01 && texCol.a < uAlphaCutout) discard;

        // vZoneColor.a = knitMask (1.0 uses knit texture, 0.0 uses smooth vertex zone color for hands/legs/boots!)
        vec3 surfTex = mix(vec3(1.0), texCol.rgb, vZoneColor.a);
        vec3 base = surfTex * vZoneColor.rgb * uColor;

        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 W = normalize(uWarmDir);

        float rib = 0.0;
        if (uRibIntensity > 0.001) {
          rib = -cos(vUv.x * 6.283185 * uRibFreq) * uRibIntensity * vZoneColor.a;
          // Fade the ribs out once they get finer than a couple of pixels (no moire at distance)
          rib *= 1.0 - smoothstep(0.22, 0.55, fwidth(vUv.x * uRibFreq));
        }

        float ndl = dot(N, L) + rib * 0.28;
        float ndv = max(dot(N, V), 0.0);

        float lit1, lit2, subBand;
        if (uSkinSoftness > 0.5) {
          lit1 = smoothstep(-0.28, 0.14, ndl);
          lit2 = smoothstep(0.48, 0.72, ndl);
          subBand = smoothstep(-0.28, -0.02, ndl) * (1.0 - smoothstep(-0.02, 0.18, ndl));
        } else {
          lit1 = smoothstep(-0.06, 0.04, ndl);
          lit2 = smoothstep(0.52, 0.62, ndl);
          subBand = smoothstep(-0.08, -0.01, ndl) * (1.0 - smoothstep(-0.01, 0.06, ndl));
        }

        vec3 shadowCol = base * mix(uShadowTint, vec3(0.84, 0.78, 0.86), uSkinSoftness * 0.62);
        vec3 midCol = base * vec3(1.03, 1.00, 0.98);
        vec3 hiCol = base * vec3(1.15, 1.11, 1.06);

        vec3 col = mix(shadowCol, midCol, lit1);
        col = mix(col, hiCol, lit2 * 0.5);

        col += base * vec3(0.26, 0.08, 0.06) * subBand * (0.55 + uSkinSoftness * 0.45);
        col *= (1.0 + rib * 0.24);

        if (uHairSheen > 0.5) {
          vec3 H = normalize(L + V);
          float spec = smoothstep(0.88, 0.95, dot(N, H));
          col += vec3(0.32, 0.38, 0.55) * spec * 0.4 * (0.6 + 0.4 * texCol.r);
        }

        float fresnel = smoothstep(0.32, 0.88, pow(max(1.0 - ndv, 0.0001), uRimPower * 0.72));
        float warmSide = clamp(dot(N, W) * 0.5 + 0.5, 0.0, 1.0);
        float coolSide = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
        col += uRimColor * fresnel * warmSide * uRimStrength * 0.78;
        col += uCoolRimColor * fresnel * coolSide * uRimStrength * 0.52;

        float inkEdge = smoothstep(0.18, 0.03, ndv) * uInkCrease * (1.0 - uSkinSoftness * 0.5);
        col = mix(col, col * 0.22, inkEdge);

        col += uEmissive * uEmissiveIntensity;

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `,
  });
}

// GPU-Skinned & Static Inverted-Hull Sumi-e Ink Outline!
export function addAnimeOutline(mesh, thickness = 0.035, color = 0x110d18) {
  const outlineMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      uThickness: { value: thickness },
      uColor: { value: new THREE.Color(color) },
    },
    vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      uniform float uThickness;
      void main() {
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        float nLen = length(objectNormal);
        vec3 safeN = nLen > 1e-5 ? objectNormal / nLen : vec3(0.0);
        transformed += safeN * uThickness;
        #include <skinning_vertex>
        #include <project_vertex>
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `,
  });

  if (mesh.isSkinnedMesh) {
    const outline = new THREE.SkinnedMesh(mesh.geometry, outlineMat);
    outline.name = '__anime_outline__';
    outline.renderOrder = -1;
    outline.frustumCulled = false;
    outline.bind(mesh.skeleton, mesh.bindMatrix);
    mesh.parent.add(outline);
    return outline;
  }

  const outline = new THREE.Mesh(mesh.geometry, outlineMat);
  outline.name = '__anime_outline__';
  outline.renderOrder = -1;
  mesh.add(outline);
  return outline;
}

// ufotable "Breathing Style (呼吸法)" Ukiyo-e Elemental Trail Ribbon!
export class MotionRibbon {
  constructor(scene, maxSegments = 28, width = 0.45, color = 0x38d6ff, opacity = 0.92) {
    this.scene = scene;
    this.maxSegments = maxSegments;
    this.width = width;
    this.points = [];

    const vertCount = maxSegments * 2;
    this.positions = new Float32Array(vertCount * 3);
    this.uvs = new Float32Array(vertCount * 2);
    const indices = [];
    for (let i = 0; i < maxSegments - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute('uv', new THREE.BufferAttribute(this.uvs, 2));
    this.geo.setIndex(indices);

    this.mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uSecondary: { value: new THREE.Color(0x0d58b8) },
        uOpacity: { value: opacity },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uSecondary;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          float along = vUv.x;
          float across = abs(vUv.y - 0.5) * 2.0;

          float n = noise(vec2(along * 7.0 - uTime * 9.0, vUv.y * 4.5)) * 0.65
                  + noise(vec2(along * 15.0 - uTime * 16.0, vUv.y * 9.0)) * 0.35;

          float waveEdge = across + (n - 0.5) * 0.52 * (1.2 - along * 0.4);
          if (waveEdge > 0.95) discard;

          vec3 col = mix(uSecondary, uColor, smoothstep(0.75, 0.25, waveEdge));
          float foam = smoothstep(0.32, 0.06, waveEdge) + smoothstep(0.84, 0.94, waveEdge) * 0.85;
          col = mix(col, vec3(1.0, 0.99, 0.95), clamp(foam, 0.0, 1.0));
          float inkBorder = smoothstep(0.86, 0.95, waveEdge);
          col = mix(col, vec3(0.06, 0.05, 0.10), inkBorder * 0.85);

          float alpha = smoothstep(0.0, 0.22, along) * (1.0 - smoothstep(0.88, 0.96, waveEdge)) * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }

  setColor(primaryHex, secondaryHex = 0x104ea8) {
    this.mat.uniforms.uColor.value.setHex(primaryHex);
    this.mat.uniforms.uSecondary.value.setHex(secondaryHex);
  }

  pushPoint(pos, sideDir, active = true, time = 0) {
    this.mat.uniforms.uTime.value = time;
    if (active) {
      this.points.unshift({
        pos: pos.clone(),
        side: sideDir.clone().normalize(),
      });
      if (this.points.length > this.maxSegments) {
        this.points.pop();
      }
    } else if (this.points.length > 0) {
      this.points.pop();
    }

    const n = this.points.length;
    if (n < 2) {
      this.mesh.visible = false;
      return;
    }
    this.mesh.visible = true;

    for (let i = 0; i < this.maxSegments; i++) {
      const idx = Math.min(i, n - 1);
      const pt = this.points[idx];
      const t = i < n ? 1.0 - idx / Math.max(1, n - 1) : 0.0;
      const halfW = this.width * 0.5 * (0.25 + 0.75 * Math.sin(t * Math.PI * 0.85));

      const pA = pt.pos.clone().addScaledVector(pt.side, halfW);
      const pB = pt.pos.clone().addScaledVector(pt.side, -halfW);

      const vi = i * 2;
      this.positions[vi * 3] = pA.x;
      this.positions[vi * 3 + 1] = pA.y;
      this.positions[vi * 3 + 2] = pA.z;
      this.positions[(vi + 1) * 3] = pB.x;
      this.positions[(vi + 1) * 3 + 1] = pB.y;
      this.positions[(vi + 1) * 3 + 2] = pB.z;

      this.uvs[vi * 2] = t;
      this.uvs[vi * 2 + 1] = 0.0;
      this.uvs[(vi + 1) * 2] = t;
      this.uvs[(vi + 1) * 2 + 1] = 1.0;
    }

    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.uv.needsUpdate = true;
  }
}
