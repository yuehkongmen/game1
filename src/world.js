import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  createStoneTexture,
  createWallTexture,
  createRoofTexture,
  createGroundTexture,
  createSurveyBannerTexture,
  createParticleSprite,
  createWisteriaFoliageTexture,
} from './textures.js';
import {
  ANIME_SUN_DIR,
  createAnimeMaterial,
  addAnimeOutline,
} from './animeShader.js';
import { DAYLIGHT, buildPaintedDaySky, adaptWorldToDay } from './daylight.js';

// Sculpted 4-Way Curved Irimoya / Hip-and-Gable Traditional Kawara Roof (upturned corner eaves & concave tile sweep!)
export function createIrimoyaRoofGeometry(width, height, depth) {
  const segX = 18;
  const segZ = 18;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ;
    const dz = Math.abs(vz - 0.5) * 2.0; // 0 at center -> 1 at front/back eaves

    for (let ix = 0; ix <= segX; ix++) {
      const ux = ix / segX;
      const dx = Math.abs(ux - 0.5) * 2.0; // 0 at center -> 1 at left/right eaves

      // Hip-and-gable blend: central ridge spans middle 45% of depth, then sweeps down on all 4 sides!
      const ridgeSpan = Math.max(0, (dz - 0.42) / 0.58);
      const radialEdge = Math.min(1.0, Math.max(dx, ridgeSpan));
      const slope = Math.pow(Math.max(0.0, 1.0 - radialEdge), 1.42);

      // Iconic Japanese temple/castle upturned corner Sori (飛簷翹角!)
      const cornerDist = dx * dz;
      const cornerLift = Math.pow(cornerDist, 2.2) * height * 0.48;

      const x = (ux - 0.5) * width * (1.0 + cornerDist * 0.06);
      const z = (vz - 0.5) * depth * (1.0 + cornerDist * 0.06);
      const y = slope * height + cornerLift;

      positions.push(x, y, z);
      uvs.push(ux * 2.5, vz * 2.5);
    }
  }

  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + segX + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Sculpted Bulging Wooden Sake/Supply Barrel via LatheGeometry (ZERO sharp cylinders/cubes!)
function createSculptedBarrelGeometry(r = 0.78, h = 1.72) {
  const pts = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t - 0.5) * h;
    const bulge = 1.0 - Math.pow((t - 0.5) * 2.0, 2) * 0.18;
    pts.push(new THREE.Vector2(r * bulge, y));
  }
  return new THREE.LatheGeometry(pts, 20);
}

// Smooth Organically Displaced River Boulder (smooth rounded stone, NOT faceted Dodecahedron!)
function createSmoothBoulderGeometry(radius = 1.0, seed = 1.0) {
  const geo = new THREE.SphereGeometry(radius, 22, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = 1.0
      + Math.sin(x * 2.3 + seed) * 0.14
      + Math.cos(y * 3.1 + seed * 1.7) * 0.10
      + Math.sin(z * 2.7 - seed) * 0.12;
    pos.setXYZ(i, x * n * 1.15, y * n * 0.72, z * n);
  }
  geo.computeVertexNormals();
  return geo;
}

export class GameWorld {
  constructor(scene, physicsWorld) {
    this.scene = scene;
    this.world = physicsWorld;

    this.grappleTargets = [];
    this.dynamicBodies = [];
    this.supplyStations = [];
    this.banners = [];
    this.lanterns = [];
    this.foliageCards = [];
    this.clouds = [];
    this.godRays = [];
    this.arenaRadius = 82;

    this.groundMat = new CANNON.Material('ground');
    this.crateMat = new CANNON.Material('crate');
    this.playerMat = new CANNON.Material('player');

    this.world.addContactMaterial(
      new CANNON.ContactMaterial(this.groundMat, this.crateMat, {
        friction: 0.55,
        restitution: 0.18,
      })
    );
    this.world.addContactMaterial(
      new CANNON.ContactMaterial(this.crateMat, this.crateMat, {
        friction: 0.5,
        restitution: 0.2,
      })
    );
    this.world.addContactMaterial(
      new CANNON.ContactMaterial(this.groundMat, this.playerMat, {
        friction: 0.05,
        restitution: 0.0,
      })
    );

    this.stoneTex = createStoneTexture();
    this.wallTex = createWallTexture();
    this.roofTex = createRoofTexture();
    this.groundTex = createGroundTexture();
    this.bannerTex = createSurveyBannerTexture();
    // sharper ground / walls / roofs at grazing angles
    for (const t of [this.groundTex, this.wallTex, this.roofTex]) if (t && t.map) t.map.anisotropy = 8;
    // Ensure wisteria foliage texture exists cleanly
    this.wisteriaTex = typeof createWisteriaFoliageTexture === 'function'
      ? createWisteriaFoliageTexture()
      : createParticleSprite('petal');

    this._buildStage();
    // remember where every loose prop started, for R (reset the town)
    for (const item of this.dynamicBodies) {
      item.home = item.body.position.clone();
      item.homeQ = item.body.quaternion.clone();
    }
  }

  // the castle town in the meadow (TaipeiWorld overrides this)
  _buildStage() {
    if (DAYLIGHT) {
      this.daySky = buildPaintedDaySky(this.scene);
    } else {
      this._buildUfotableTwilightSkyAndMoon();
      this._buildAnimeCumulusClouds();
    }
    this._buildVolumetricMoonRays();
    this._buildWisteriaPetalsAndEmbers();
    this._buildGround();
    this._buildCastleRamparts();
    this._buildCityDistrict();
    this._buildOrganicWisteriaAndLanternPlaza();
    this._buildSculptedDynamicProps();
    this._buildWisteriaSupplyShrines();
    if (DAYLIGHT) adaptWorldToDay(this, this.scene);
  }

  // R: every knocked-over prop back where it started
  resetDynamics(vfx) {
    for (const item of this.dynamicBodies) {
      if (!item.home) continue;
      if (vfx && item.body.position.distanceTo(item.home) > 0.6) {
        vfx.spawnHitBurst(new THREE.Vector3(item.body.position.x, item.body.position.y, item.body.position.z), 0xbfe8ff, 6);
      }
      item.body.position.copy(item.home);
      item.body.quaternion.copy(item.homeQ);
      item.body.velocity.set(0, 0, 0);
      item.body.angularVelocity.set(0, 0, 0);
      item.body.sleep && item.body.wakeUp();
    }
  }

  _buildUfotableTwilightSkyAndMoon() {
    this.scene.background = new THREE.Color(0x1f2242);
    this.scene.fog = new THREE.FogExp2(0x28294c, 0.0030);

    const skyGeo = new THREE.SphereGeometry(380, 40, 28);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        moonDir: { value: ANIME_SUN_DIR.clone() },
        zenithColor: { value: new THREE.Color(0x0b0e26) },
        midSkyColor: { value: new THREE.Color(0x222c5e) },
        twilightViolet: { value: new THREE.Color(0x5c3668) },
        horizonGlow: { value: new THREE.Color(0xc85a48) },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 moonDir;
        uniform vec3 zenithColor;
        uniform vec3 midSkyColor;
        uniform vec3 twilightViolet;
        uniform vec3 horizonGlow;
        varying vec3 vDir;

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
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 sky = mix(horizonGlow, twilightViolet, smoothstep(0.0, 0.14, h));
          sky = mix(sky, midSkyColor, smoothstep(0.12, 0.44, h));
          sky = mix(sky, zenithColor, smoothstep(0.38, 0.92, h));

          if (h > 0.25) {
            vec2 suv = floor(vDir.xz / (vDir.y + 0.15) * 95.0);
            float star = step(0.992, hash(suv));
            sky += vec3(0.85, 0.92, 1.0) * star * smoothstep(0.25, 0.65, h) * 0.85;
          }

          float moonDot = max(dot(vDir, moonDir), 0.0);
          sky += vec3(0.42, 0.62, 1.0) * pow(max(moonDot, 0.0001), 9.0) * 0.48;
          float moonDisc = smoothstep(0.9935, 0.9948, moonDot);
          float crater = noise(vDir.xy * 36.0) * 0.12;
          sky = mix(sky, vec3(1.0, 0.98, 0.90) * (1.08 - crater), moonDisc);

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));

    const hemi = new THREE.HemisphereLight(0xc8dcff, 0x5c3c48, 1.15);
    hemi.position.set(0, 90, 0);
    this.scene.add(hemi);

    const moonLight = new THREE.DirectionalLight(0xdceaff, 1.75);
    moonLight.position.copy(ANIME_SUN_DIR).multiplyScalar(155);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.width = 2048;
    moonLight.shadow.mapSize.height = 2048;
    moonLight.shadow.camera.near = 15;
    moonLight.shadow.camera.far = 310;
    const d = 105;
    moonLight.shadow.camera.left = -d;
    moonLight.shadow.camera.right = d;
    moonLight.shadow.camera.top = d;
    moonLight.shadow.camera.bottom = -d;
    moonLight.shadow.bias = -0.0004;
    moonLight.shadow.normalBias = 0.04;
    this.scene.add(moonLight);

    const warmFill = new THREE.DirectionalLight(0xff9e55, 0.95);
    warmFill.position.set(-75, 38, 65);
    this.scene.add(warmFill);
  }

  _buildAnimeCumulusClouds() {
    const mistTex = createParticleSprite('smoke');
    const clusterCount = 16;
    for (let i = 0; i < clusterCount; i++) {
      const a = (i / clusterCount) * Math.PI * 2 + Math.random() * 0.25;
      const dist = 165 + Math.random() * 65;
      const group = new THREE.Group();
      group.position.set(
        Math.cos(a) * dist,
        62 + Math.random() * 38,
        Math.sin(a) * dist
      );

      for (let p = 0; p < 4; p++) {
        const mat = new THREE.SpriteMaterial({
          map: mistTex,
          color: p === 0 ? 0x6b78b4 : 0x3b4278,
          transparent: true,
          opacity: 0.32,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(mat);
        sp.scale.set(58 + Math.random() * 28, 22 + Math.random() * 12, 1);
        sp.position.set((p - 1.5) * 18, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 10);
        group.add(sp);
      }
      this.scene.add(group);
      this.clouds.push({ group, angle: a, dist, speed: 0.004 + Math.random() * 0.005 });
    }
  }

  _buildVolumetricMoonRays() {
    const rayMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(0x99ccff) },
        uOpacity: { value: 0.08 },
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
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float edgeX = sin(vUv.x * 3.14159265);
          float fadeY = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.2, vUv.y);
          float alpha = pow(max(edgeX, 0.0001), 1.8) * fadeY * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });

    const rayGeo = new THREE.PlaneGeometry(18, 125);
    const rayPositions = [
      [25, 42, 18],
      [-18, 46, 5],
      [10, 44, -22],
      [-32, 42, -14],
      [38, 45, -18],
    ];

    for (let i = 0; i < rayPositions.length; i++) {
      const m = new THREE.Mesh(rayGeo, rayMat.clone());
      m.position.set(...rayPositions[i]);
      m.rotation.z = 0.52;
      m.rotation.y = 0.45 + i * 0.2;
      this.scene.add(m);
      this.godRays.push({ mesh: m, phase: i * 1.1 });
    }
  }

  _buildWisteriaPetalsAndEmbers() {
    const createField = (count, mode, color, size, speedSign) => {
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 145;
        positions[i * 3 + 1] = 1 + Math.random() * 40;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 145;
        speeds[i] = (0.8 + Math.random() * 1.8) * speedSign;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        map: createParticleSprite(mode),
        color,
        size,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pts = new THREE.Points(geo, mat);
      this.scene.add(pts);
      return { pts, speeds };
    };

    this.emberField = createField(220, 'glow', 0xffaa44, 0.78, 1.0);
    this.petalField = createField(200, 'petal', 0xdca8ff, 0.95, -0.85);
  }

  _buildGround() {
    const geo = new THREE.PlaneGeometry(220, 220);
    const mat = new THREE.MeshStandardMaterial({
      map: this.groundTex.map,
      roughness: 0.85,
      metalness: 0.08,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    const body = new CANNON.Body({
      mass: 0,
      material: this.groundMat,
      shape: new CANNON.Plane(),
    });
    body.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(body);

    const stoneTrimMat = new THREE.MeshStandardMaterial({
      color: 0x525470,
      roughness: 0.8,
    });
    for (const [rIn, rOut] of [[12, 13.0], [24, 25.2], [34, 34.6]]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(rIn, rOut, 64), stoneTrimMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.04;
      ring.receiveShadow = true;
      this.scene.add(ring);
    }
  }

  // Curved Sloped Japanese Castle Ishigaki Ramparts + White Plaster Parapet + Tiled Coping (NO flat Lego brick wall!)
  _buildCastleRamparts() {
    const ishigakiMat = createAnimeMaterial({
      map: this.wallTex.map,
      shadowTint: 0x1e1c34,
      rimColor: 0xff9955,
      coolRimColor: 0x8cc8ff,
      rimStrength: 0.42,
    });
    const plasterMat = createAnimeMaterial({
      color: 0xdad4c8,
      shadowTint: 0x4e4e72,
      rimColor: 0xffb877,
      coolRimColor: 0x99d4ff,
      rimStrength: 0.45,
    });
    const roofMat = createAnimeMaterial({
      map: this.roofTex.map,
      shadowTint: 0x16192c,
      rimColor: 0xffaa5c,
      coolRimColor: 0x99d4ff,
      rimStrength: 0.62,
      side: THREE.DoubleSide,
    });
    const woodMat = createAnimeMaterial({
      color: 0x3b2318,
      shadowTint: 0x180e14,
      rimStrength: 0.4,
    });
    const bannerMat = createAnimeMaterial({
      map: this.bannerTex,
      shadowTint: 0x1d3438,
      rimColor: 0xffc878,
      rimStrength: 0.5,
      side: THREE.DoubleSide,
    });

    const R = this.arenaRadius;
    const wallHeight = 52;
    const wallThick = 8;
    const len = R * 2 + wallThick;

    // Physics colliders for the 4 outer ramparts
    const specs = [
      { pos: [0, wallHeight / 2, -R - wallThick / 2], size: [len, wallHeight, wallThick], rotY: 0 },
      { pos: [0, wallHeight / 2, R + wallThick / 2], size: [len, wallHeight, wallThick], rotY: Math.PI },
      { pos: [-R - wallThick / 2, wallHeight / 2, 0], size: [wallThick, wallHeight, len], rotY: Math.PI / 2 },
      { pos: [R + wallThick / 2, wallHeight / 2, 0], size: [wallThick, wallHeight, len], rotY: -Math.PI / 2 },
    ];

    for (const s of specs) {
      const body = new CANNON.Body({
        mass: 0,
        material: this.groundMat,
        shape: new CANNON.Box(new CANNON.Vec3(s.size[0] / 2, s.size[1] / 2, s.size[2] / 2)),
      });
      body.position.set(...s.pos);
      this.world.addBody(body);

      // Sloped trapezoidal Ishigaki lower rampart (0..34m) + White Shikkui upper castle wall (34..48m) + Curved Kawara Roof Coping!
      const wallGroup = new THREE.Group();
      wallGroup.position.set(s.pos[0], 0, s.pos[2]);
      wallGroup.rotation.y = s.rotY;

      const span = len;
      const rampartGeo = new THREE.CylinderGeometry(7.2, 11.8, 36, 4, 1);
      rampartGeo.rotateY(Math.PI / 4);
      rampartGeo.scale(span / 10.0, 1, 1);
      const rampart = new THREE.Mesh(rampartGeo, ishigakiMat);
      rampart.position.y = 18;
      rampart.receiveShadow = true;
      rampart.userData.grappleable = true;
      wallGroup.add(rampart);
      this.grappleTargets.push(rampart);

      const upperPlaster = new THREE.Mesh(new THREE.BoxGeometry(span, 11, 8.5), plasterMat);
      upperPlaster.position.y = 41.5;
      upperPlaster.userData.grappleable = true;
      wallGroup.add(upperPlaster);
      this.grappleTargets.push(upperPlaster);

      // Timber beam bands along the white castle parapet
      const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 0.2, 1.1, 8.9), woodMat);
      beam.position.y = 36.2;
      wallGroup.add(beam);

      // Curved Kawara roof coping crowning the entire castle wall!
      const wallCapRoof = new THREE.Mesh(createIrimoyaRoofGeometry(12.5, 4.2, span + 2), roofMat);
      wallCapRoof.rotation.y = Math.PI / 2;
      wallCapRoof.position.y = 47.0;
      wallCapRoof.userData.grappleable = true;
      wallGroup.add(wallCapRoof);
      this.grappleTargets.push(wallCapRoof);

      this.scene.add(wallGroup);
    }

    // Round Cylindrical Timber Watch-Turrets & Swaying Banners along Ramparts (NO square BoxGeometry columns!)
    for (let i = -2; i <= 2; i++) {
      const offset = i * 30;
      const coords = [
        { p: [offset, 0, -R + 2.5], ry: 0 },
        { p: [offset, 0, R - 2.5], ry: Math.PI },
        { p: [-R + 2.5, 0, offset], ry: Math.PI / 2 },
        { p: [R - 2.5, 0, offset], ry: -Math.PI / 2 },
      ];
      for (const c of coords) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.2, 46, 16), woodMat);
        col.position.set(c.p[0], 23, c.p[2]);
        col.castShadow = true;
        col.userData.grappleable = true;
        addAnimeOutline(col, 0.06, 0x10080c);
        this.scene.add(col);
        this.grappleTargets.push(col);

        if (Math.abs(i) === 1) {
          const bGeo = new THREE.PlaneGeometry(4.2, 12.0, 4, 10);
          const banner = new THREE.Mesh(bGeo, bannerMat);
          const fwd = new THREE.Vector3(Math.sin(c.ry), 0, Math.cos(c.ry));
          banner.position.set(c.p[0] + fwd.x * 2.1, 33, c.p[2] + fwd.z * 2.1);
          banner.rotation.y = c.ry;
          this.scene.add(banner);
          this.banners.push({
            mesh: banner,
            basePos: bGeo.attributes.position.array.slice(),
            phase: Math.random() * 6,
          });
        }
      }
    }
  }

  // Multi-Tiered Timber Pavilion with Round Cylindrical Columns (丸柱), 4-Way Curved Irimoya Roofs & Baluster Verandas!
  _addBuilding(x, z, w, h, d, isTower = false) {
    const map = this.stoneTex.map.clone();
    map.needsUpdate = true;
    map.repeat.set(Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 7)));

    const bodyMat = createAnimeMaterial({
      map,
      shadowTint: 0x3b3552,
      rimColor: 0xffaa55,
      coolRimColor: 0x8cc8ff,
      rimStrength: 0.45,
    });
    const woodMat = createAnimeMaterial({
      color: 0x42261a,
      shadowTint: 0x1c1016,
      rimColor: 0xffaa55,
      rimStrength: 0.45,
    });
    const stoneBaseMat = createAnimeMaterial({
      color: 0x565672,
      shadowTint: 0x26243a,
      rimStrength: 0.35,
    });
    const roofMat = createAnimeMaterial({
      map: this.roofTex.map,
      shadowTint: 0x16192c,
      rimColor: 0xffaa5c,
      coolRimColor: 0x99d4ff,
      rimStrength: 0.62,
      side: THREE.DoubleSide,
    });

    // Recessed core shoji wall
    const core = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, h, d - 0.5), bodyMat);
    core.position.set(x, h / 2, z);
    core.castShadow = true;
    core.receiveShadow = true;
    core.userData.grappleable = true;
    this.scene.add(core);
    this.grappleTargets.push(core);

    // 3D Round Cylindrical Keyaki Corner & Bay Columns (eliminates sharp cube corners!)
    const colPositions = [
      [-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2],
      [0, -d / 2], [0, d / 2], [-w / 2, 0], [w / 2, 0],
    ];
    for (const [cx, cz] of colPositions) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, h + 0.2, 12), woodMat);
      pillar.position.set(x + cx, h / 2, z + cz);
      pillar.castShadow = true;
      addAnimeOutline(pillar, 0.03, 0x10080c);
      this.scene.add(pillar);
    }

    // Sloped Rounded Stone Foundation Plinth
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(w + 1.8, 2.6, d + 1.8, 3, 0.35), stoneBaseMat);
    plinth.position.set(x, 1.3, z);
    plinth.receiveShadow = true;
    addAnimeOutline(plinth, 0.05, 0x100c18);
    this.scene.add(plinth);

    // Mid-story 4-Way Curved Skirt Roof + Open Wooden Veranda Posts!
    const midY = Math.min(h - 4.2, 9.5);
    const skirtRoof = new THREE.Mesh(
      createIrimoyaRoofGeometry(w + 4.0, 2.4, d + 4.0),
      roofMat
    );
    skirtRoof.position.set(x, midY, z);
    addAnimeOutline(skirtRoof, 0.06, 0x0c0e1a);
    this.scene.add(skirtRoof);

    const deck = new THREE.Mesh(new RoundedBoxGeometry(w + 2.4, 0.38, d + 2.4, 2, 0.12), woodMat);
    deck.position.set(x, midY + 2.2, z);
    this.scene.add(deck);

    // Open handrail top bar supported by corner posts (NOT a solid box!)
    const railTop = new THREE.Mesh(new THREE.TorusGeometry(Math.max(w, d) * 0.56, 0.10, 6, 4), woodMat);
    railTop.rotation.x = Math.PI / 2;
    railTop.rotation.z = Math.PI / 4;
    railTop.scale.set((w + 2.2) / Math.max(w, d), (d + 2.2) / Math.max(w, d), 1);
    railTop.position.set(x, midY + 3.15, z);
    this.scene.add(railTop);

    // Swaying round glowing Chochin paper lanterns under the upturned corner eaves!
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xff5533,
      emissive: 0xff6b22,
      emissiveIntensity: 2.2,
      roughness: 0.3,
    });
    for (const [cx, cz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const lx = x + cx * (w * 0.5 + 1.5);
      const lz = z + cz * (d * 0.5 + 1.5);
      const chochin = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), lanternMat);
      chochin.scale.set(0.85, 1.25, 0.85);
      chochin.position.set(lx, midY - 0.35, lz);
      this.scene.add(chochin);
      this.lanterns.push({ mesh: chochin, baseX: lx, phase: lx * 0.3 + lz * 0.2 });
    }

    const physBody = new CANNON.Body({
      mass: 0,
      material: this.groundMat,
      shape: new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)),
    });
    physBody.position.set(x, h / 2, z);
    this.world.addBody(physBody);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffe074,
      emissive: 0xffaa22,
      emissiveIntensity: 1.8,
      metalness: 0.8,
      roughness: 0.2,
    });

    if (isTower) {
      for (let tier = 0; tier < 2; tier++) {
        const scale = 1.0 - tier * 0.24;
        const ty = h + tier * 5.6;
        const tierCore = new THREE.Mesh(new THREE.BoxGeometry((w - 0.4) * scale, 5.2, (d - 0.4) * scale), bodyMat);
        tierCore.position.set(x, ty + 2.6, z);
        tierCore.userData.grappleable = true;
        this.scene.add(tierCore);
        this.grappleTargets.push(tierCore);

        const tierRoof = new THREE.Mesh(
          createIrimoyaRoofGeometry((w + 4.8) * scale, 4.0, (d + 4.8) * scale),
          roofMat
        );
        tierRoof.position.set(x, ty + 4.8, z);
        tierRoof.userData.grappleable = true;
        addAnimeOutline(tierRoof, 0.07, 0x0c0e1a);
        this.scene.add(tierRoof);
        this.grappleTargets.push(tierRoof);
      }

      // Ornate Sorin Pagoda Ringed Spire!
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 6.6, 12), goldMat);
      spire.position.set(x, h + 16.8, z);
      this.scene.add(spire);
      for (let r = 0; r < 5; r++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42 - r * 0.05, 0.04, 6, 16), goldMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(x, h + 14.8 + r * 0.85, z);
        this.scene.add(ring);
      }
    } else {
      const roofH = Math.min(w, d) * 0.46;
      const roof = new THREE.Mesh(
        createIrimoyaRoofGeometry(w + 4.2, roofH, d + 4.2),
        roofMat
      );
      roof.position.set(x, h - 0.1, z);
      roof.castShadow = true;
      roof.receiveShadow = true;
      roof.userData.grappleable = true;
      addAnimeOutline(roof, 0.08, 0x0c0e1a);
      this.scene.add(roof);
      this.grappleTargets.push(roof);

      // Cylindrical golden ridge beam + Shachihoko finials!
      const spanAlongX = w >= d;
      const ridgeLen = (spanAlongX ? w : d) * 0.52;
      const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, ridgeLen, 12), goldMat);
      ridge.rotation.z = spanAlongX ? Math.PI / 2 : 0;
      ridge.rotation.x = spanAlongX ? 0 : Math.PI / 2;
      ridge.position.set(x, h + roofH + 0.05, z);
      this.scene.add(ridge);
    }
  }

  _buildCityDistrict() {
    const towerDist = 46;
    const towerSpots = [
      [towerDist, towerDist],
      [-towerDist, towerDist],
      [towerDist, -towerDist],
      [-towerDist, -towerDist],
    ];
    for (const [tx, tz] of towerSpots) {
      this._addBuilding(tx, tz, 9.5, 28, 9.5, true);
    }

    const buildings = [
      [0, -52, 16, 18, 12],
      [26, -54, 14, 22, 12],
      [-26, -54, 14, 20, 12],
      [0, 56, 16, 17, 12],
      [25, 56, 13, 23, 11],
      [-25, 56, 13, 19, 11],
      [54, 0, 12, 24, 16],
      [56, 24, 12, 17, 13],
      [56, -24, 12, 20, 13],
      [-54, 0, 12, 22, 16],
      [-56, 24, 12, 18, 13],
      [-56, -24, 12, 21, 13],
      [68, 66, 11, 24, 11, true],
      [-68, 66, 11, 24, 11, true],
      [68, -66, 11, 24, 11, true],
      [-68, -66, 11, 24, 11, true],
    ];

    for (const b of buildings) {
      this._addBuilding(b[0], b[1], b[2], b[3], b[4], !!b[5]);
    }
  }

  // Gnarled Organic TubeGeometry Wisteria Trees + Painterly Alpha-Cutout Blossom Curtains! (ZERO spheres/cones!)
  _buildOrganicWisteriaAndLanternPlaza() {
    // 1. Carved Japanese Stone Lanterns (石燈籠) & Crimson Chochin Posts
    const stoneLanternMat = createAnimeMaterial({ color: 0x6e708e, shadowTint: 0x2e2e4c, rimStrength: 0.45 });
    const lanternGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe49e,
      emissive: 0xff8c28,
      emissiveIntensity: 2.6,
      roughness: 0.2,
    });

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const lx = Math.cos(a) * 35;
      const lz = Math.sin(a) * 35;

      const toro = new THREE.Group();
      toro.position.set(lx, 0, lz);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 0.65, 8), stoneLanternMat);
      base.position.y = 0.32;
      toro.add(base);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 2.8, 12), stoneLanternMat);
      shaft.position.y = 2.0;
      addAnimeOutline(shaft, 0.03, 0x161424);
      toro.add(shaft);

      const platform = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.42, 0.35, 6), stoneLanternMat);
      platform.position.y = 3.55;
      toro.add(platform);

      const firebox = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.85, 6), lanternGlowMat);
      firebox.position.y = 4.15;
      toro.add(firebox);

      const kasaRoof = new THREE.Mesh(createIrimoyaRoofGeometry(2.2, 0.85, 2.2), stoneLanternMat);
      kasaRoof.position.y = 4.55;
      addAnimeOutline(kasaRoof, 0.035, 0x161424);
      toro.add(kasaRoof);

      this.scene.add(toro);
    }

    // 2. Organic Curving Spline Wisteria Trees + Painterly Alpha-Cutout Hanging Raceme Curtains!
    const barkMat = createAnimeMaterial({ color: 0x3d2828, shadowTint: 0x1a1018, rimStrength: 0.35 });
    const wisteriaCardMat = new THREE.MeshBasicMaterial({
      map: this.wisteriaTex,
      transparent: true,
      alphaTest: 0.18,
      side: THREE.DoubleSide,
      depthWrite: true,
    });

    const cardGeo = new THREE.PlaneGeometry(4.4, 3.8, 3, 3);
    // Curve the foliage curtain slightly for rich 3D volume!
    const cPos = cardGeo.attributes.position;
    for (let k = 0; k < cPos.count; k++) {
      const cx = cPos.getX(k);
      cPos.setZ(k, Math.cos(cx * 0.6) * 0.45);
    }
    cardGeo.computeVertexNormals();

    const treeCoords = [
      [34, 34], [-34, 34], [34, -34], [-34, -34],
      [42, 16], [-42, 16], [42, -16], [-42, -16],
      [16, 44], [-16, 44], [16, -44], [-16, -44],
    ];

    for (let idx = 0; idx < treeCoords.length; idx++) {
      const [tx, tz] = treeCoords[idx];
      const g = new THREE.Group();
      g.position.set(tx, 0, tz);
      g.rotation.y = idx * 1.3;

      const h = 6.2 + (idx % 3) * 0.9;
      // Gnarled S-curved main trunk via TubeGeometry!
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.45, h * 0.35, -0.25),
        new THREE.Vector3(-0.35, h * 0.72, 0.30),
        new THREE.Vector3(0.10, h, 0.05),
      ]);
      const trunkGeo = new THREE.TubeGeometry(trunkCurve, 14, 0.36, 10, false);
      const trunk = new THREE.Mesh(trunkGeo, barkMat);
      trunk.castShadow = true;
      addAnimeOutline(trunk, 0.035, 0x120a12);
      g.add(trunk);

      // 5 Spreading Curved Boughs + Crossed Botanical Wisteria Blossom Curtains!
      for (let b = 0; b < 5; b++) {
        const ba = (b / 5) * Math.PI * 2;
        const bx = Math.cos(ba) * 2.8;
        const bz = Math.sin(ba) * 2.8;
        const boughCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.1, h * 0.88, 0.05),
          new THREE.Vector3(bx * 0.55, h + 1.1, bz * 0.55),
          new THREE.Vector3(bx, h + 0.65, bz),
        ]);
        const bough = new THREE.Mesh(new THREE.TubeGeometry(boughCurve, 10, 0.16, 8, false), barkMat);
        g.add(bough);

        // Hang crossed painterly Wisteria flower curtains from each bough!
        for (let cr = 0; cr < 2; cr++) {
          const card = new THREE.Mesh(cardGeo, wisteriaCardMat);
          card.position.set(bx * 0.78, h - 0.55, bz * 0.78);
          card.rotation.y = ba + cr * (Math.PI * 0.5);
          g.add(card);
          this.foliageCards.push({ mesh: card, baseRotZ: 0, phase: idx + b * 1.4 + cr });
        }
      }

      // Crown center blossom curtains
      for (let c = 0; c < 3; c++) {
        const topCard = new THREE.Mesh(cardGeo, wisteriaCardMat);
        topCard.position.set(0, h + 0.15, 0);
        topCard.rotation.y = (c / 3) * Math.PI;
        g.add(topCard);
        this.foliageCards.push({ mesh: topCard, baseRotZ: 0, phase: idx + c });
      }

      this.scene.add(g);
    }
  }

  // ZERO BoxGeometry cubes! Uses Sculpted Rounded Barrels & Smooth Organic River Boulders!
  _buildSculptedDynamicProps() {
    const barrelWoodMat = createAnimeMaterial({ color: 0x7c4c2e, shadowTint: 0x361e26, rimStrength: 0.42 });
    const ropeHoopMat = createAnimeMaterial({ color: 0x241c26, shadowTint: 0x100c14, rimStrength: 0.3 });
    const boulderMat = createAnimeMaterial({ color: 0x5c607e, shadowTint: 0x262844, rimStrength: 0.42 });
    const barrelGeo = createSculptedBarrelGeometry(0.76, 1.68);

    const makeBarrelMesh = () => {
      const grp = new THREE.Group();
      const core = new THREE.Mesh(barrelGeo, barrelWoodMat);
      core.castShadow = true;
      core.receiveShadow = true;
      addAnimeOutline(core, 0.032, 0x160c10);
      grp.add(core);
      for (const hy of [-0.45, 0.45]) {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.045, 6, 20), ropeHoopMat);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.y = hy;
        grp.add(hoop);
      }
      return grp;
    };

    const clusterCoords = [
      [20, 22], [-20, 19], [24, -18], [-22, -24],
      [34, 8], [-34, -8], [14, 38], [-14, -38],
    ];
    for (const [cx, cz] of clusterCoords) {
      for (let i = 0; i < 3; i++) {
        const ox = cx + (i - 1) * 1.65;
        const oz = cz + (i % 2) * 1.1;
        const y = 0.86;
        const mesh = makeBarrelMesh();
        mesh.position.set(ox, y, oz);
        this.scene.add(mesh);

        const body = new CANNON.Body({
          mass: 16,
          material: this.crateMat,
          shape: new CANNON.Cylinder(0.76, 0.76, 1.68, 10),
          linearDamping: 0.15,
          angularDamping: 0.25,
        });
        body.position.set(ox, y, oz);
        this.world.addBody(body);
        this.dynamicBodies.push({ mesh, body });
      }
    }

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2 + 0.35;
      const dist = 24 + (i % 3) * 5;
      let x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      // Keep central duel lane (|x| < 11) completely clear of boulders for clean framing!
      if (Math.abs(x) < 11) x = (x >= 0 ? 1 : -1) * (12 + (i % 4) * 2);
      const rad = 0.72 + (i % 3) * 0.22;

      const mesh = new THREE.Mesh(createSmoothBoulderGeometry(rad, i * 2.1 + 1.0), boulderMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(x, rad * 0.7, z);
      addAnimeOutline(mesh, 0.035, 0x141424);
      this.scene.add(mesh);

      const body = new CANNON.Body({
        mass: 35,
        material: this.crateMat,
        shape: new CANNON.Sphere(rad * 0.82),
        linearDamping: 0.2,
        angularDamping: 0.3,
      });
      body.position.set(x, rad * 0.7, z);
      this.world.addBody(body);
      this.dynamicBodies.push({ mesh, body });
    }
  }

  // Ornate Wisteria Corps Supply Shrines (round wooden dais + floating crystal lantern — ZERO green boxes/cones!)
  _buildWisteriaSupplyShrines(spots = [
    new THREE.Vector3(24, 0, 34),
    new THREE.Vector3(-24, 0, 34),
    new THREE.Vector3(34, 0, -24),
    new THREE.Vector3(-34, 0, -24),
  ]) {
    const woodMat = createAnimeMaterial({ color: 0x3b241c, shadowTint: 0x1a0e12, rimStrength: 0.4 });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x7effcc,
      emissive: 0x22e699,
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x62ffba,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
    });

    for (const pos of spots) {
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.75, 0.45, 18), woodMat);
      dais.position.set(pos.x, 0.22, pos.z);
      addAnimeOutline(dais, 0.035, 0x10080c);
      this.scene.add(dais);

      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 1), crystalMat.clone());
      crystal.scale.set(0.75, 1.35, 0.75);
      crystal.position.set(pos.x, 1.65, pos.z);
      this.scene.add(crystal);

      const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.55, 32), ringMat.clone());
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x, 0.08, pos.z);
      this.scene.add(ring);

      this.supplyStations.push({
        pos: pos.clone().setY(1.2),
        mesh: crystal,
        ring,
        cooldown: 0,
      });
    }
  }

  applyExplosionImpulse(center, radius, strength) {
    const c = new CANNON.Vec3(center.x, center.y, center.z);
    for (const item of this.dynamicBodies) {
      const diff = item.body.position.vsub(c);
      const dist = diff.length();
      if (dist < radius && dist > 0.05) {
        const falloff = 1 - dist / radius;
        diff.normalize();
        diff.y += 0.65;
        diff.normalize();
        const impulse = diff.scale(strength * falloff * item.body.mass * 0.45);
        item.body.wakeUp();
        item.body.applyImpulse(impulse);
      }
    }
  }

  update(dt, time, player) {
    if (this.daySky) this.daySky.skyMat.uniforms.uTime.value = time;
    for (const field of [this.emberField, this.petalField]) {
      if (!field) continue;
      const posAttr = field.pts.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < field.speeds.length; i++) {
        arr[i * 3 + 1] += field.speeds[i] * dt;
        arr[i * 3] += Math.sin(time * 0.8 + i) * 0.65 * dt;
        arr[i * 3 + 2] += Math.cos(time * 0.7 + i) * 0.45 * dt;
        if (arr[i * 3 + 1] > 42) arr[i * 3 + 1] = 1.0;
        if (arr[i * 3 + 1] < 0.5) arr[i * 3 + 1] = 40.0;
      }
      posAttr.needsUpdate = true;
    }

    for (const cl of this.clouds) {
      cl.angle += cl.speed * dt;
      cl.group.position.x = Math.cos(cl.angle) * cl.dist;
      cl.group.position.z = Math.sin(cl.angle) * cl.dist;
    }

    for (const gr of this.godRays) {
      gr.mesh.material.uniforms.uOpacity.value = 0.065 + Math.sin(time * 0.8 + gr.phase) * 0.025;
    }

    for (const ln of this.lanterns) {
      ln.mesh.position.x = ln.baseX + Math.sin(time * 2.2 + ln.phase) * 0.08;
    }

    // Gentle night breeze sway on Wisteria flower curtains!
    for (const fc of this.foliageCards) {
      fc.mesh.rotation.z = Math.sin(time * 1.6 + fc.phase) * 0.055;
    }

    for (const b of this.banners) {
      const attr = b.mesh.geometry.attributes.position;
      const arr = attr.array;
      const base = b.basePos;
      for (let i = 0; i < attr.count; i++) {
        const by = base[i * 3 + 1];
        const flex = Math.max(0, (6.0 - by) / 12.0);
        arr[i * 3 + 2] = base[i * 3 + 2] + Math.sin(time * 3.4 + b.phase + by * 0.45) * 0.72 * flex;
      }
      attr.needsUpdate = true;
    }

    for (const item of this.dynamicBodies) {
      item.mesh.position.copy(item.body.position);
      item.mesh.quaternion.copy(item.body.quaternion);
    }

    for (const s of this.supplyStations) {
      s.mesh.rotation.y = time * 1.8;
      s.mesh.position.y = 1.65 + Math.sin(time * 3.0) * 0.18;
      if (s.cooldown > 0) {
        s.cooldown = Math.max(0, s.cooldown - dt);
        s.ring.material.opacity = 0.14;
        s.mesh.material.emissiveIntensity = 0.25;
      } else {
        s.ring.material.opacity = 0.55 + Math.sin(time * 4) * 0.22;
        s.ring.scale.setScalar(1 + Math.sin(time * 3) * 0.07);
        s.mesh.material.emissiveIntensity = 2.0;

        if (player && player.getPosition().distanceTo(s.pos) < 4.2) {
          s.cooldown = 16;
          player.refillFromSupply();
        }
      }
    }
  }
}
