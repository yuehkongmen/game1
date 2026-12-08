import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GameWorld, createIrimoyaRoofGeometry } from './world.js';
import { buildFarMountains } from './daylight.js';

// 台北市 stage: a blue-hour Taipei block around a civic plaza. Shophouses with vertical neon signs, a temple, a night
// market lane, a park, an elevated MRT line with trains, parked scooters and taxis that spells can blow around
// (R puts them back), office towers around the edge and Taipei 101 on the skyline.
//
// Layout (metres, the arena is ±82): plaza r < 26, ring road 26-33, avenues along x = 0 and z = 0 (|x|,|z| < 7),
// side streets at x = ±56 and z = ±56, inner blocks between them, office towers beyond.

const PLAZA_R = 26;
const RING_OUT = 33;
const AVE = 7;
const SIDE = 56;
const SIDE_W = 5;

const SIGN_TEXTS = ['珍珠奶茶', '雞排', '滷肉飯', '牛肉麵', '豆花', '臭豆腐', '鹽酥雞', '火鍋', '刈包', '蚵仔煎', '小籠包', '早餐',
  '卡拉OK', '眼鏡', '補習班', '按摩', '網咖', '診所', '旅社', '書局', '咖啡', '水煎包', '剉冰', '麵線', '便當', '鍋貼', '藥局', '當舖'];
const SIGN_COLORS = ['#d91e36', '#1d4ed8', '#0f8a4a', '#7c2bd9', '#e2681b', '#0c8aa6', '#c21875', '#b8860b'];

let cache = null;
function shared(mobile) {
  if (cache) return cache;
  cache = {
    facades: [0, 1, 2, 3].map((i) => facadeTexture(i)),
    shop: [0, 1, 2].map((i) => shopTexture(i)),
    ground: groundTexture(mobile ? 1024 : 2048),
    signs: new Map(),
    trainTex: trainTexture(),
  };
  return cache;
}

// ---------------------------------------------------------------- textures
function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// office tower: glass / concrete grid, some windows lit (map + matching emissive map)
function facadeTexture(variant) {
  const W = 256;
  const H = 512;
  const r = rand(17 + variant * 101);
  const base = ['#2b3448', '#3a3f4f', '#24303a', '#463c45'][variant];
  const make = (emissive) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = emissive ? '#000' : base;
    g.fillRect(0, 0, W, H);
    const cols = 8;
    const rows = 16;
    const cw = W / cols;
    const rh = H / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const lit = r() < 0.3;
        const warm = r() < 0.7;
        const col = lit ? (warm ? `hsl(${38 + r() * 14},${70 + r() * 20}%,${62 + r() * 14}%)` : `hsl(${195 + r() * 20},60%,${72 + r() * 10}%)`) : '#121823';
        if (emissive && !lit) continue;
        g.fillStyle = col;
        g.fillRect(x * cw + 3, y * rh + 4, cw - 6, rh - 7);
      }
    }
    if (!emissive) {
      g.fillStyle = 'rgba(255,255,255,0.06)';
      for (let x = 0; x <= cols; x++) g.fillRect(x * cw - 1, 0, 2, H);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  };
  return { map: make(false), emissive: make(true) };
}

// shophouse: tiled walls, iron-grille windows, dark arcade at street level
function shopTexture(variant) {
  const W = 256;
  const H = 256;
  const r = rand(5 + variant * 37);
  const tile = ['#cfc6b4', '#b9c2c6', '#d8cdb8'][variant];
  const make = (emissive) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = emissive ? '#000' : tile;
    g.fillRect(0, 0, W, H);
    if (!emissive) {
      g.strokeStyle = 'rgba(0,0,0,0.08)';
      for (let y = 0; y < H; y += 8) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(W, y);
        g.stroke();
      }
    }
    // 4 floors x 3 windows per texture tile
    for (let f = 0; f < 4; f++) {
      for (let k = 0; k < 3; k++) {
        const x = 16 + k * 80;
        const y = 14 + f * 62;
        const lit = r() < 0.55;
        if (emissive) {
          if (!lit) continue;
          g.fillStyle = `hsl(${35 + r() * 15},80%,${60 + r() * 15}%)`;
          g.fillRect(x, y, 60, 38);
          continue;
        }
        g.fillStyle = lit ? `hsl(${35 + r() * 15},75%,${62 + r() * 12}%)` : '#1a1f29';
        g.fillRect(x, y, 60, 38);
        g.strokeStyle = '#3b3f45';
        g.lineWidth = 2;
        for (let b = 0; b <= 6; b++) {
          g.beginPath();
          g.moveTo(x - 2 + b * 10.6, y - 3);
          g.lineTo(x - 2 + b * 10.6, y + 41);
          g.stroke();
        }
        g.fillStyle = '#8b9096';
        g.fillRect(x + 44, y + 40, 18, 9); // air-con box
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  };
  return { map: make(false), emissive: make(true) };
}

function signTexture(text, color, vertical) {
  const key = `${text}|${color}|${vertical}`;
  if (cache.signs.has(key)) return cache.signs.get(key);
  const c = document.createElement('canvas');
  c.width = vertical ? 128 : 512;
  c.height = vertical ? 512 : 128;
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#fff6d0';
  g.lineWidth = 8;
  g.strokeRect(8, 8, c.width - 16, c.height - 16);
  g.fillStyle = '#fffbe8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const chars = [...text];
  if (vertical) {
    const step = Math.min(108, 470 / chars.length);
    g.font = `900 ${Math.floor(step * 0.86)}px "Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif`;
    chars.forEach((ch, i) => g.fillText(ch, 64, 256 - (step * (chars.length - 1)) / 2 + i * step));
  } else {
    g.font = `900 84px "Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif`;
    g.fillText(text, 256, 68);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.signs.set(key, t);
  return t;
}

function trainTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#e9edf0';
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#8a5a2b';
  g.fillRect(0, 92, 512, 14);
  g.fillStyle = '#1f6fb5';
  g.fillRect(0, 106, 512, 8);
  for (let i = 0; i < 8; i++) {
    g.fillStyle = '#ffe9b8';
    g.fillRect(14 + i * 62, 26, 46, 44);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// the whole street plan painted on one ground texture (220 m square)
function groundTexture(N) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d');
  const S = N / 220; // px per metre
  const X = (m) => (m + 110) * S;
  // blocks (sidewalk paving)
  g.fillStyle = '#6f6a66';
  g.fillRect(0, 0, N, N);
  const r = rand(3);
  for (let i = 0; i < N * 3; i++) {
    g.fillStyle = `rgba(${150 + r() * 40},${145 + r() * 35},${140 + r() * 30},0.12)`;
    g.fillRect(r() * N, r() * N, 2 + r() * 3, 2 + r() * 3);
  }
  // asphalt roads
  const asphalt = '#2f3238';
  g.fillStyle = asphalt;
  g.fillRect(X(-AVE), 0, AVE * 2 * S, N);
  g.fillRect(0, X(-AVE), N, AVE * 2 * S);
  for (const v of [-SIDE, SIDE]) {
    g.fillRect(X(v - SIDE_W), 0, SIDE_W * 2 * S, N);
    g.fillRect(0, X(v - SIDE_W), N, SIDE_W * 2 * S);
  }
  g.beginPath();
  g.arc(X(0), X(0), RING_OUT * S, 0, Math.PI * 2);
  g.fill();
  // lane markings
  g.strokeStyle = 'rgba(240,240,230,0.75)';
  g.lineWidth = Math.max(1, 0.18 * S);
  g.setLineDash([3 * S, 3 * S]);
  for (const v of [0]) {
    g.beginPath();
    g.moveTo(X(v), 0);
    g.lineTo(X(v), X(-RING_OUT));
    g.moveTo(X(v), X(RING_OUT));
    g.lineTo(X(v), N);
    g.moveTo(0, X(v));
    g.lineTo(X(-RING_OUT), X(v));
    g.moveTo(X(RING_OUT), X(v));
    g.lineTo(N, X(v));
    g.stroke();
  }
  g.beginPath();
  g.arc(X(0), X(0), (PLAZA_R + RING_OUT) * 0.5 * S, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  // double yellow centre lines on the side streets
  g.strokeStyle = 'rgba(240,200,60,0.8)';
  for (const v of [-SIDE, SIDE]) {
    g.beginPath();
    g.moveTo(X(v), 0);
    g.lineTo(X(v), N);
    g.moveTo(0, X(v));
    g.lineTo(N, X(v));
    g.stroke();
  }
  // zebra crossings where the avenues meet the ring road
  g.fillStyle = 'rgba(245,245,235,0.85)';
  for (const [ax, az, horiz] of [[0, -RING_OUT - 2, true], [0, RING_OUT + 2, true], [-RING_OUT - 2, 0, false], [RING_OUT + 2, 0, false]]) {
    for (let k = -6; k <= 6; k++) {
      if (horiz) g.fillRect(X(ax + k * 1.0 - 0.3), X(az - 1.6), 0.6 * S, 3.2 * S);
      else g.fillRect(X(ax - 1.6), X(az + k * 1.0 - 0.3), 3.2 * S, 0.6 * S);
    }
  }
  // plaza: radial granite tiles
  g.fillStyle = '#8d8a86';
  g.beginPath();
  g.arc(X(0), X(0), PLAZA_R * S, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(40,40,46,0.35)';
  g.lineWidth = Math.max(1, 0.08 * S);
  for (let rr = 3; rr < PLAZA_R; rr += 3) {
    g.beginPath();
    g.arc(X(0), X(0), rr * S, 0, Math.PI * 2);
    g.stroke();
  }
  for (let a = 0; a < 48; a++) {
    const ang = (a / 48) * Math.PI * 2;
    g.beginPath();
    g.moveTo(X(Math.cos(ang) * 3), X(Math.sin(ang) * 3));
    g.lineTo(X(Math.cos(ang) * PLAZA_R), X(Math.sin(ang) * PLAZA_R));
    g.stroke();
  }
  g.strokeStyle = '#c9b27a';
  g.lineWidth = 0.5 * S;
  g.beginPath();
  g.arc(X(0), X(0), (PLAZA_R - 0.5) * S, 0, Math.PI * 2);
  g.stroke();
  // park lawn (south-west inner block)
  g.fillStyle = '#2f4a2c';
  g.fillRect(X(-SIDE + SIDE_W), X(AVE), (SIDE - SIDE_W - AVE) * S, (SIDE - SIDE_W - AVE) * S);
  g.fillStyle = asphalt;
  g.beginPath();
  g.arc(X(0), X(0), RING_OUT * S, Math.PI * 0.5, Math.PI);
  g.lineTo(X(0), X(0));
  g.fill();
  g.fillStyle = '#8d8a86';
  g.beginPath();
  g.arc(X(0), X(0), PLAZA_R * S, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------------------------------------------------------------- merged props
function coloredGeo(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const arr = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < arr.length; i += 3) {
    arr[i] = c.r;
    arr[i + 1] = c.g;
    arr[i + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function part(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = coloredGeo(geo, color);
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  return g;
}

let scooterGeos = null;
function scooterGeometry(i) {
  if (!scooterGeos) {
    const colors = [0xd9d9d9, 0x2c62c9, 0xc9302c, 0x1d1d1f, 0xf0c419, 0x4fa36b, 0xe58fb0];
    scooterGeos = colors.map((col) => {
      const wheel = new THREE.CylinderGeometry(0.28, 0.28, 0.16, 14);
      return mergeGeometries([
        part(new THREE.BoxGeometry(0.46, 0.42, 1.15), col, 0, 0.5, 0),
        part(new THREE.BoxGeometry(0.44, 0.16, 0.72), 0x1b1b1d, 0, 0.78, 0.16),
        part(new THREE.BoxGeometry(0.5, 0.75, 0.2), col, 0, 0.72, -0.62, -0.15),
        part(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 6), 0x333333, 0, 1.18, -0.68, 0, 0, Math.PI / 2),
        part(new THREE.BoxGeometry(0.2, 0.14, 0.08), 0xfff4c0, 0, 1.02, -0.74),
        part(wheel, 0x111111, 0, 0.28, -0.6, 0, 0, Math.PI / 2),
        part(wheel, 0x111111, 0, 0.28, 0.55, 0, 0, Math.PI / 2),
        part(new THREE.BoxGeometry(0.38, 0.06, 0.5), 0x2a2a2a, 0, 0.32, 0),
      ]);
    });
  }
  return scooterGeos[i % scooterGeos.length];
}

let taxiGeo = null;
function taxiGeometry() {
  if (!taxiGeo) {
    const wheel = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 16);
    taxiGeo = mergeGeometries([
      part(new THREE.BoxGeometry(1.8, 0.62, 4.3), 0xf2c21b, 0, 0.62, 0),
      part(new THREE.BoxGeometry(1.6, 0.6, 2.2), 0xf2c21b, 0, 1.2, 0.15),
      part(new THREE.BoxGeometry(1.62, 0.46, 2.0), 0x23303d, 0, 1.22, 0.15),
      part(new THREE.BoxGeometry(0.62, 0.18, 0.3), 0xffffff, 0, 1.6, 0.2),
      part(new THREE.BoxGeometry(1.5, 0.16, 0.06), 0xfff4c0, 0, 0.7, -2.16),
      part(new THREE.BoxGeometry(1.5, 0.14, 0.06), 0xd0202a, 0, 0.72, 2.16),
      ...[[-0.86, -1.35], [0.86, -1.35], [-0.86, 1.35], [0.86, 1.35]].map(([x, z]) => part(wheel, 0x111111, x, 0.36, z, 0, 0, Math.PI / 2)),
    ]);
  }
  return taxiGeo;
}

let treeGeo = null;
function treeGeometry() {
  if (!treeGeo) {
    treeGeo = mergeGeometries([
      part(new THREE.CylinderGeometry(0.22, 0.32, 3.2, 8), 0x5a3a25, 0, 1.6, 0),
      part(new THREE.IcosahedronGeometry(1.9, 1), 0x2f6b35, 0, 4.2, 0),
      part(new THREE.IcosahedronGeometry(1.5, 1), 0x3d8442, 0.9, 5.0, 0.4),
      part(new THREE.IcosahedronGeometry(1.4, 1), 0x2a5e31, -0.8, 4.9, -0.5),
    ]);
  }
  return treeGeo;
}

// ---------------------------------------------------------------- world
export class TaipeiWorld extends GameWorld {
  constructor(scene, physicsWorld, { mobile = false } = {}) {
    // GameWorld's constructor calls _buildStage, which needs these first
    TaipeiWorld._pendingMobile = mobile;
    super(scene, physicsWorld);
  }

  _buildStage() {
    this.mobile = TaipeiWorld._pendingMobile;
    this.isCity = true;
    this.trains = [];
    this.neon = [];
    this.lights101 = [];
    this.S = shared(this.mobile);
    this.vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 });

    // blue-hour sky from the town's twilight, with lighter haze so the skyline carries
    this._buildUfotableTwilightSkyAndMoon();
    this.scene.fog = new THREE.FogExp2(0x2a2c52, 0.0019);
    buildFarMountains(this.scene, [
      [300, 40, 70, 0x1a2140, 0x2e3866, 0x46548a, 1.3],
    ]);

    this._ground();
    this._plaza();
    this._officeRing();
    this._shophouseBlocks();
    this._temple(-30, -30);
    this._nightMarket();
    this._park();
    this._mrt();
    this._streetLamps();
    this._vehicles();
    this._taipei101(-46, -178);
    this._skyline();
    this._buildWisteriaSupplyShrines([
      new THREE.Vector3(18, 0, 18),
      new THREE.Vector3(-18, 0, 18),
      new THREE.Vector3(18, 0, -18),
      new THREE.Vector3(-18, 0, -18),
    ]);
  }

  // grass only grows in the park block and the plaza's planter ring
  grassMask(x, z) {
    if (x < -AVE - 1 && x > -SIDE + SIDE_W + 1 && z > AVE + 1 && z < SIDE - SIDE_W - 1 && Math.hypot(x, z) > RING_OUT + 2) return 1;
    return 0;
  }

  _staticBox(mesh, w, h, d, x, y, z, grapple = true) {
    const body = new CANNON.Body({ mass: 0, material: this.groundMat, shape: new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)) });
    body.position.set(x, y, z);
    if (mesh.rotation.y) body.quaternion.setFromEuler(0, mesh.rotation.y, 0);
    this.world.addBody(body);
    if (grapple) this.grappleTargets.push(mesh);
  }

  _ground() {
    const mat = new THREE.MeshStandardMaterial({ map: this.S.ground, roughness: 0.82, metalness: 0.05 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    // dark asphalt beyond the playable square
    const outer = new THREE.Mesh(new THREE.RingGeometry(100, 420, 64), new THREE.MeshStandardMaterial({ color: 0x22252b, roughness: 0.9 }));
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.05;
    this.scene.add(outer);
    const body = new CANNON.Body({ mass: 0, material: this.groundMat, shape: new CANNON.Plane() });
    body.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    this.world.addBody(body);
  }

  _plaza() {
    // low granite rim + planters around the plaza
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xa7a29a, roughness: 0.7 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(PLAZA_R, 0.25, 6, 96), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.15;
    this.scene.add(rim);
    // central fountain with a ring of jets
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.6, 0.7, 40), rimMat);
    basin.position.y = 0.35;
    basin.receiveShadow = true;
    this.scene.add(basin);
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(4.9, 40),
      new THREE.MeshStandardMaterial({ color: 0x2b6f9a, roughness: 0.08, metalness: 0.3, emissive: 0x0b3355, emissiveIntensity: 0.6 })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.62;
    this.scene.add(water);
    this.jets = [];
    const jetMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xbfe8ff).multiplyScalar(1.3), transparent: true, opacity: 0.55, depthWrite: false });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 2.4, 6), jetMat);
      jet.position.set(Math.cos(a) * 3.6, 1.8, Math.sin(a) * 3.6);
      this.scene.add(jet);
      this.jets.push({ mesh: jet, phase: i });
    }
  }

  _tower(x, z, w, d, h, variant) {
    const f = this.S.facades[variant % this.S.facades.length];
    const map = f.map.clone();
    const em = f.emissive.clone();
    map.needsUpdate = em.needsUpdate = true;
    // one texture tile = 8 window bays x 16 floors (about 13 m x 52 m)
    map.repeat.set(Math.max(1, Math.round(w / 13)), Math.max(1, Math.round(h / 52)));
    em.repeat.copy(map.repeat);
    const side = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.85, roughness: 0.45, metalness: 0.35 });
    const roof = new THREE.MeshStandardMaterial({ color: 0x2a2e36, roughness: 0.8 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, roof, roof, side, side]);
    mesh.position.set(x, h / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    this._staticBox(mesh, w, h, d, x, h / 2, z);
    // rooftop: water tank / mechanical box and a red aviation light
    const top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, 2.2, d * 0.4), roof);
    top.position.set(x + w * 0.15, h + 1.1, z - d * 0.1);
    this.scene.add(top);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a2a).multiplyScalar(2) }));
    beacon.position.set(x, h + 2.6, z);
    this.scene.add(beacon);
    this.neon.push({ mesh: beacon, base: 2, phase: x * 0.3, blink: true });
  }

  // edge of the arena: office towers (also the visual wall)
  _officeRing() {
    const r = rand(77);
    const lim = 82;
    let v = 0;
    for (const side of [0, 1, 2, 3]) {
      for (let t = -lim + 6; t < lim - 4; ) {
        const w = 12 + Math.floor(r() * 10);
        const d = 12 + Math.floor(r() * 8);
        const h = 38 + Math.floor(r() * 58);
        const c = t + w / 2;
        // keep the avenues and side streets open as vistas
        const gaps = [0, -SIDE, SIDE];
        const blocked = gaps.some((gp) => Math.abs(c - gp) < (gp === 0 ? AVE + w / 2 + 1 : SIDE_W + w / 2 + 1));
        if (!blocked) {
          const off = lim + d / 2 - 4;
          const [x, z] = side === 0 ? [c, -off] : side === 1 ? [c, off] : side === 2 ? [-off, c] : [off, c];
          this._tower(x, z, w, d, h, v++);
        }
        t += w + 2 + r() * 3;
      }
    }
  }

  _shophouse(x, z, w, d, h, faceAngle, variant, signs = true) {
    const t = this.S.shop[variant % this.S.shop.length];
    const map = t.map.clone();
    const em = t.emissive.clone();
    map.needsUpdate = em.needsUpdate = true;
    map.repeat.set(Math.max(1, Math.round(w / 7)), Math.max(1, Math.round((h - 4) / 13)));
    em.repeat.copy(map.repeat);
    const wall = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 1.0, roughness: 0.75 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x5b5f66, roughness: 0.9 });
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = faceAngle;
    // upper floors overhang a dark arcade (騎樓) at street level
    const upper = new THREE.Mesh(new THREE.BoxGeometry(w, h - 4, d), [wall, wall, roofMat, roofMat, wall, wall]);
    upper.position.y = 4 + (h - 4) / 2;
    upper.castShadow = true;
    upper.receiveShadow = true;
    g.add(upper);
    const arcade = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.2, 4, d - 3),
      new THREE.MeshStandardMaterial({ color: 0x2a2421, emissive: 0xffc777, emissiveIntensity: 0.35, roughness: 0.9 })
    );
    arcade.position.set(0, 2, -1.5);
    g.add(arcade);
    for (const sx of [-w / 2 + 0.3, w / 2 - 0.3]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 0.5), new THREE.MeshStandardMaterial({ color: 0x9a8f80 }));
      col.position.set(sx, 2, d / 2 - 0.3);
      g.add(col);
    }
    // rooftop iron shed (頂樓加蓋), very Taipei
    if (h > 14) {
      const shed = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 2.4, d * 0.6), new THREE.MeshStandardMaterial({ color: 0x5d7f9e, roughness: 0.6, metalness: 0.4 }));
      shed.position.set(0, h + 1.2, -d * 0.1);
      g.add(shed);
    }
    if (signs) {
      const r = rand(Math.floor(Math.abs(x * 13 + z * 7)) + 3);
      const n = 1 + Math.floor(r() * 2);
      for (let k = 0; k < n; k++) {
        const text = SIGN_TEXTS[Math.floor(r() * SIGN_TEXTS.length)];
        const color = SIGN_COLORS[Math.floor(r() * SIGN_COLORS.length)];
        const sh = 3.6 + Math.min(4, [...text].length) * 0.7;
        const tex = signTexture(text, color, true);
        const face = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.5, 1.5, 1.5) });
        const edge = new THREE.MeshBasicMaterial({ color: 0x15161a });
        const sign = new THREE.Mesh(new THREE.BoxGeometry(0.3, sh, 1.25), [face, face, edge, edge, edge, edge]);
        const sx = (k === 0 ? -1 : 1) * (w / 2 - 0.9);
        sign.position.set(sx, 5.2 + sh / 2 + r() * Math.max(0, h - sh - 7), d / 2 + 0.7);
        g.add(sign);
        this.neon.push({ mesh: sign, mats: [face], base: 1.5, phase: r() * 10, blink: r() < 0.12 });
      }
      // horizontal shop sign over the arcade
      const text = SIGN_TEXTS[Math.floor(r() * SIGN_TEXTS.length)];
      const htex = signTexture(text, SIGN_COLORS[Math.floor(r() * SIGN_COLORS.length)], false);
      const hs = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w - 1, 6), 1.4), new THREE.MeshBasicMaterial({ map: htex, color: new THREE.Color(1.25, 1.25, 1.25) }));
      hs.position.set(0, 3.4, d / 2 + 0.02);
      g.add(hs);
    }
    this.scene.add(g);
    // physics + grapple on the main volume (world-space box, axis aligned because blocks face the axes)
    const along = Math.abs(Math.sin(faceAngle)) > 0.5;
    const bw = along ? d : w;
    const bd = along ? w : d;
    const body = new CANNON.Body({ mass: 0, material: this.groundMat, shape: new CANNON.Box(new CANNON.Vec3(bw / 2, h / 2, bd / 2)) });
    body.position.set(x, h / 2, z);
    this.world.addBody(body);
    this.grappleTargets.push(upper);
  }

  // inner blocks filled with rows of shophouses (alleys between rows); every row faces a street
  _shophouseBlocks() {
    const r = rand(9);
    let v = 0;
    const inner0 = AVE + 2;
    const inner1 = SIDE - SIDE_W - 1.5;
    const clearOf = (x, z, w, d) => {
      // all four corners outside the ring road + sidewalk
      for (const [cx, cz] of [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x - w / 2, z + d / 2], [x + w / 2, z + d / 2]]) {
        if (Math.hypot(cx, cz) < RING_OUT + 4) return false;
      }
      return true;
    };
    const place = (qx, qz, skip) => {
      // rows run along x; three rows per block, alternately facing the avenue side and the side street
      const rowsZ = [inner0 + 5.5, inner0 + 19, inner1 - 5.5];
      rowsZ.forEach((rz, ri) => {
        for (let t = inner0; t < inner1 - 3; ) {
          const w = 7 + Math.floor(r() * 4);
          const d = 11;
          const h = 12 + Math.floor(r() * 12);
          const x = qx * (t + w / 2);
          const z = qz * rz;
          const facesAvenue = ri !== 2;
          const face = facesAvenue ? (qz > 0 ? Math.PI : 0) : (qz > 0 ? 0 : Math.PI);
          if (!skip(x, z) && clearOf(x, z, w, d)) this._shophouse(x, z, w, d, h, face, v++);
          t += w + 0.3;
        }
      });
    };
    // north-east and north-west (temple sits in the NW courtyard), south-east (night market lane inside)
    place(1, -1, () => false);
    place(-1, -1, (x, z) => x > -46 && x < -14 && z > -46 && z < -14);
    // south-east: leave the night-market lane (z ≈ 34) open
    place(1, 1, (x, z) => x > 30 && Math.abs(z - 34) < 7);
  }

  _temple(cx, cz) {
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = Math.PI / 4; // faces the plaza
    const stone = new THREE.MeshStandardMaterial({ color: 0x9b958c, roughness: 0.85 });
    const red = new THREE.MeshStandardMaterial({ color: 0xb3242a, roughness: 0.6 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe8dcc4, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.55, metalness: 0.1 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xffc94a, emissive: 0xffa31a, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.35 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(20, 1.2, 15), stone);
    base.position.y = 0.6;
    g.add(base);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(15, 7, 10), wallMat);
    hall.position.y = 4.7;
    hall.castShadow = true;
    g.add(hall);
    for (let i = 0; i < 6; i++) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 7, 12), red);
      col.position.set(-7 + i * 2.8, 4.7, 6);
      g.add(col);
    }
    const roof = new THREE.Mesh(createIrimoyaRoofGeometry(19, 5.2, 14), roofMat);
    roof.position.y = 8.2;
    roof.castShadow = true;
    g.add(roof);
    const roof2 = new THREE.Mesh(createIrimoyaRoofGeometry(11, 3.4, 7), roofMat);
    roof2.position.y = 12.6;
    g.add(roof2);
    // swallowtail ridge: a curve whose ends sweep up and split
    const ridge = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.5, 3.2, 0), new THREE.Vector3(-5.5, 1.2, 0), new THREE.Vector3(0, 0.9, 0),
      new THREE.Vector3(5.5, 1.2, 0), new THREE.Vector3(7.5, 3.2, 0),
    ]);
    const ridgeMesh = new THREE.Mesh(new THREE.TubeGeometry(ridge, 40, 0.32, 8), roofMat);
    ridgeMesh.position.y = 15.6;
    g.add(ridgeMesh);
    for (const sx of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.8, 8), roofMat);
      tail.position.set(sx * 7.9, 19.4, 0);
      tail.rotation.z = -sx * 0.6;
      g.add(tail);
    }
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12), gold);
    pearl.position.y = 17.4;
    g.add(pearl);
    // lantern pair and incense burner
    for (const sx of [-1, 1]) {
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3a2a).multiplyScalar(1.6) }));
      lan.scale.y = 1.25;
      lan.position.set(sx * 4.5, 6.4, 6.9);
      g.add(lan);
    }
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.8, 1.6, 12), gold);
    burner.position.set(0, 2.0, 10.5);
    g.add(burner);
    this.scene.add(g);
    g.updateMatrixWorld(true);
    for (const m of [hall, roof, roof2]) this.grappleTargets.push(m);
    const body = new CANNON.Body({ mass: 0, material: this.groundMat, shape: new CANNON.Box(new CANNON.Vec3(7.5, 5.5, 5)) });
    body.position.set(cx, 5.5, cz);
    body.quaternion.setFromEuler(0, Math.PI / 4, 0);
    this.world.addBody(body);
  }

  // night market lane inside the south-east block: stalls, canopies, a string of red lanterns
  _nightMarket() {
    const z = 34;
    const x0 = 38;
    const x1 = SIDE - SIDE_W - 2;
    const canopyCols = [0xd62f2f, 0x2f6fd6, 0xf2a71b, 0x2fa36b];
    const counter = new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.8 });
    const r = rand(41);
    for (const side of [-1, 1]) {
      for (let x = x0; x < x1; x += 3.4) {
        const g = new THREE.Group();
        g.position.set(x, 0, z + side * 3.2);
        const c = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 1.4), counter);
        c.position.y = 0.5;
        g.add(c);
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(3.1, 0.12, 2.2),
          new THREE.MeshStandardMaterial({ color: canopyCols[Math.floor(r() * canopyCols.length)], emissive: 0x331100, emissiveIntensity: 0.4 })
        );
        canopy.position.set(0, 2.5, -side * 0.2);
        canopy.rotation.x = side * 0.12;
        g.add(canopy);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe2a0).multiplyScalar(2.2) }));
        bulb.position.set(0, 2.25, 0);
        g.add(bulb);
        const text = SIGN_TEXTS[Math.floor(r() * 12)];
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: signTexture(text, SIGN_COLORS[Math.floor(r() * 4)], false), color: new THREE.Color(1.3, 1.3, 1.3) }));
        sign.position.set(0, 1.35, -side * 0.75);
        sign.rotation.y = side > 0 ? Math.PI : 0;
        g.add(sign);
        this.scene.add(g);
      }
    }
    // lantern string overhead
    const lanMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3326).multiplyScalar(1.7) });
    const n = Math.floor((x1 - x0) / 1.6);
    const lan = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 10, 8), lanMat, n);
    const m = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 1.6;
      m.makeScale(1, 1.25, 1).setPosition(x, 4.6 - Math.sin((i / n) * Math.PI * 6) * 0.25, z);
      lan.setMatrixAt(i, m);
    }
    this.scene.add(lan);
    const arch = new THREE.Mesh(new THREE.PlaneGeometry(10, 2), new THREE.MeshBasicMaterial({ map: signTexture('觀光夜市', '#b3122a', false), color: new THREE.Color(1.5, 1.5, 1.5), side: THREE.DoubleSide }));
    arch.position.set(x0 - 2.5, 6, z);
    arch.rotation.y = Math.PI / 2;
    this.scene.add(arch);
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), new THREE.MeshStandardMaterial({ color: 0xb3122a }));
      post.position.set(x0 - 2.5, 3.5, z + s * 5);
      this.scene.add(post);
    }
  }

  _park() {
    const geo = treeGeometry();
    const r = rand(23);
    const spots = [];
    for (let i = 0; i < 26; i++) {
      const x = -(AVE + 4 + r() * (SIDE - SIDE_W - AVE - 8));
      const z = AVE + 4 + r() * (SIDE - SIDE_W - AVE - 8);
      if (Math.hypot(x, z) < RING_OUT + 5) continue;
      if (spots.some(([sx, sz]) => Math.hypot(sx - x, sz - z) < 5)) continue;
      spots.push([x, z]);
    }
    // street trees along the avenues too
    for (let t = RING_OUT + 6; t < 76; t += 9) {
      for (const s of [-1, 1]) {
        spots.push([s * (AVE + 1.2), t], [s * (AVE + 1.2), -t], [t, s * (AVE + 1.2)], [-t, s * (AVE + 1.2)]);
      }
    }
    for (const [x, z] of spots) {
      const tree = new THREE.Mesh(geo, this.vcMat);
      tree.position.set(x, 0, z);
      tree.rotation.y = r() * 6.28;
      const s = 0.85 + r() * 0.4;
      tree.scale.setScalar(s);
      tree.castShadow = true;
      this.scene.add(tree);
      // canopies are good anchors for a quick swing
      tree.userData.isTree = true;
      this.grappleTargets.push(tree);
    }
  }

  // 文湖線-style elevated line along the north side street, two trains passing
  _mrt() {
    const z = -SIDE;
    const y = 11;
    const concrete = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.85 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(320, 1.4, 8), concrete);
    deck.position.set(0, y, z);
    deck.castShadow = true;
    deck.receiveShadow = true;
    this.scene.add(deck);
    this._staticBox(deck, 320, 1.4, 8, 0, y, z);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(320, 0.7, 0.4), concrete);
      rail.position.set(0, y + 1.05, z + s * 3.8);
      this.scene.add(rail);
    }
    for (let x = -144; x <= 144; x += 18) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.25, y - 0.7, 14), concrete);
      pillar.position.set(x, (y - 0.7) / 2, z);
      pillar.castShadow = true;
      this.scene.add(pillar);
      if (Math.abs(x) < 82) {
        this.grappleTargets.push(pillar);
        const b = new CANNON.Body({ mass: 0, material: this.groundMat, shape: new CANNON.Cylinder(1.1, 1.1, y - 0.7, 10) });
        b.position.set(x, (y - 0.7) / 2, z);
        this.world.addBody(b);
      }
    }
    const carMat = new THREE.MeshStandardMaterial({ map: this.S.trainTex, roughness: 0.4, metalness: 0.3, emissive: 0xffffff, emissiveMap: this.S.trainTex, emissiveIntensity: 0.25 });
    for (const [lane, dir, offset] of [[-1.9, 1, 0], [1.9, -1, 170]]) {
      const train = new THREE.Group();
      for (let c = 0; c < 4; c++) {
        const car = new THREE.Mesh(new THREE.BoxGeometry(12.5, 3.2, 2.9), carMat);
        car.position.set(c * 13 - 19.5, 0, 0);
        car.castShadow = true;
        train.add(car);
      }
      train.position.set(0, y + 2.4, z + lane);
      this.scene.add(train);
      this.trains.push({ mesh: train, dir, offset });
    }
  }

  _streetLamps() {
    const poles = [];
    for (let t = RING_OUT + 4; t < 80; t += 12) {
      for (const s of [-1, 1]) poles.push([s * (AVE + 0.4), t], [s * (AVE + 0.4), -t], [t, s * (AVE + 0.4)], [-t, s * (AVE + 0.4)]);
    }
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2 + 0.2;
      poles.push([Math.cos(ang) * (RING_OUT + 0.6), Math.sin(ang) * (RING_OUT + 0.6)]);
    }
    const poleGeo = mergeGeometries([
      part(new THREE.CylinderGeometry(0.09, 0.13, 7, 8), 0x3b4048, 0, 3.5, 0),
      part(new THREE.BoxGeometry(0.12, 0.12, 1.6), 0x3b4048, 0, 6.95, 0.7),
    ]);
    const poleMesh = new THREE.InstancedMesh(poleGeo, this.vcMat, poles.length);
    const headMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe1a8).multiplyScalar(2.6) }), poles.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    poles.forEach(([x, z], i) => {
      // arm points at the road centre
      const ang = Math.atan2(-x, -z);
      q.setFromEuler(new THREE.Euler(0, ang, 0));
      m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, 1, 1));
      poleMesh.setMatrixAt(i, m);
      const head = new THREE.Vector3(0, 6.75, 1.45).applyQuaternion(q).add(new THREE.Vector3(x, 0, z));
      m.compose(head, new THREE.Quaternion(), new THREE.Vector3(1, 0.6, 1));
      headMesh.setMatrixAt(i, m);
    });
    poleMesh.castShadow = true;
    this.scene.add(poleMesh, headMesh);
  }

  // parked scooters and taxis: loose props that spells and explosions throw around (R resets them)
  _vehicles() {
    const r = rand(55);
    const spots = [];
    for (let t = RING_OUT + 5; t < 76; t += 1.05) {
      if (r() < 0.25) continue;
      spots.push([AVE - 0.8, t, 0], [-(AVE - 0.8), -t, 0], [t, -(AVE - 0.8), Math.PI / 2]);
    }
    const max = this.mobile ? 36 : 70;
    const pick = spots.sort(() => r() - 0.5).slice(0, max);
    pick.forEach(([x, z, rot], i) => {
      const mesh = new THREE.Mesh(scooterGeometry(i), this.vcMat);
      mesh.castShadow = true;
      mesh.position.set(x, 0, z);
      this.scene.add(mesh);
      // geometry origin is at the wheels' contact plane; the body is centred 0.6 m up
      const body = new CANNON.Body({
        mass: 95,
        material: this.crateMat,
        shape: new CANNON.Box(new CANNON.Vec3(0.26, 0.6, 0.8)),
        linearDamping: 0.2,
        angularDamping: 0.35,
      });
      body.position.set(x, 0.6, z);
      body.quaternion.setFromEuler(0, rot + Math.PI / 2 + (r() - 0.5) * 0.2, 0);
      this.world.addBody(body);
      this.dynamicBodies.push({ mesh, body, offset: new THREE.Vector3(0, -0.6, 0) });
    });
    const taxis = [[AVE - 3, 46, 0], [-(AVE - 3), -52, Math.PI], [46, -(AVE - 3), Math.PI / 2], [-50, AVE - 3, -Math.PI / 2], [SIDE + 2, 30, 0], [-SIDE - 2, -30, Math.PI]];
    for (const [x, z, rot] of taxis) {
      const mesh = new THREE.Mesh(taxiGeometry(), this.vcMat);
      mesh.castShadow = true;
      this.scene.add(mesh);
      const body = new CANNON.Body({
        mass: 1100,
        material: this.crateMat,
        shape: new CANNON.Box(new CANNON.Vec3(0.9, 0.8, 2.15)),
        linearDamping: 0.15,
        angularDamping: 0.3,
      });
      body.position.set(x, 0.8, z);
      body.quaternion.setFromEuler(0, rot, 0);
      this.world.addBody(body);
      this.dynamicBodies.push({ mesh, body, offset: new THREE.Vector3(0, -0.8, 0) });
    }
  }

  // Taipei 101 on the skyline: eight flared bamboo-joint segments, lit edges
  _taipei101(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const glass = new THREE.MeshStandardMaterial({ color: 0x3f7f78, roughness: 0.25, metalness: 0.55, emissive: 0x0d2b2a, emissiveIntensity: 0.6 });
    const sq = (top, bottom, h) => {
      const geo = new THREE.CylinderGeometry(top, bottom, h, 4, 1);
      geo.rotateY(Math.PI / 4);
      return geo;
    };
    const podium = new THREE.Mesh(new THREE.BoxGeometry(46, 14, 36), new THREE.MeshStandardMaterial({ color: 0x4a5058, roughness: 0.6 }));
    podium.position.y = 7;
    g.add(podium);
    const base = new THREE.Mesh(sq(15, 19, 46), glass);
    base.position.y = 23;
    g.add(base);
    const colors = [0xff5a5a, 0xffa13d, 0xffe14a, 0x5dff7a, 0x4ad8ff, 0x5a7dff, 0xb85aff, 0xff5ad1];
    let y = 46;
    const segH = 17;
    for (let i = 0; i < 8; i++) {
      const seg = new THREE.Mesh(sq(17.5, 13.5, segH), glass);
      seg.position.y = y + segH / 2;
      g.add(seg);
      const strip = new THREE.Mesh(
        new THREE.TorusGeometry(17.4, 0.35, 4, 4),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(colors[i]).multiplyScalar(2.2) })
      );
      strip.rotation.x = Math.PI / 2;
      strip.rotation.z = Math.PI / 4;
      strip.position.y = y + segH - 0.2;
      g.add(strip);
      this.lights101.push({ mesh: strip, i });
      y += segH;
    }
    for (const [t, b, h] of [[9, 11, 8], [7, 8.5, 7], [5.5, 6.5, 6]]) {
      const s = new THREE.Mesh(sq(t, b, h), glass);
      s.position.y = y + h / 2;
      g.add(s);
      y += h;
    }
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 1.6, 34, 8), new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.8, roughness: 0.3 }));
    spire.position.y = y + 17;
    g.add(spire);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3) }));
    tip.position.y = y + 34;
    g.add(tip);
    this.scene.add(g);
  }

  // distant city: instanced towers with lit windows between the arena and the mountains
  _skyline() {
    const count = this.mobile ? 110 : 220;
    const f = this.S.facades[1];
    const tex = f.emissive.clone();
    tex.needsUpdate = true;
    tex.repeat.set(2, 3);
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(0.9, 0.85, 0.8) });
    const base = new THREE.MeshBasicMaterial({ color: 0x1a1d2a });
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const lit = new THREE.InstancedMesh(geo, [mat, mat, base, base, mat, mat], count);
    const m = new THREE.Matrix4();
    const r = rand(99);
    let n = 0;
    for (let i = 0; i < count * 3 && n < count; i++) {
      const a = r() * Math.PI * 2;
      const d = 118 + r() * 140;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (Math.hypot(x + 46, z + 178) < 40) continue; // keep 101 clear
      const w = 10 + r() * 16;
      const h = 22 + Math.pow(r(), 1.6) * 110;
      m.compose(new THREE.Vector3(x, h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r() * 3, 0)), new THREE.Vector3(w, h, 10 + r() * 14));
      lit.setMatrixAt(n++, m);
    }
    lit.count = n;
    this.scene.add(lit);
  }

  update(dt, time, player) {
    super.update(dt, time, player);
    // the dynamic props in the city are drawn from their wheels, the physics box sits higher
    for (const item of this.dynamicBodies) {
      if (item.offset) {
        const o = item.offset.clone().applyQuaternion(item.mesh.quaternion);
        item.mesh.position.add(o);
      }
    }
    for (const t of this.trains) {
      const span = 340;
      t.mesh.position.x = (((time * 15 * t.dir + t.offset) % span) + span) % span - span / 2;
    }
    for (const n of this.neon) {
      if (!n.blink) continue;
      const on = Math.sin(time * 3 + n.phase) > -0.6 || Math.sin(time * 23 + n.phase) > 0.2;
      if (n.mats) for (const mt of n.mats) mt.color.setScalar(on ? n.base : 0.35);
      else n.mesh.material.color.setRGB(on ? 2 : 0.3, on ? 0.2 : 0.05, on ? 0.2 : 0.05);
    }
    // Taipei 101's segments run a slow colour chase
    for (const l of this.lights101) {
      const k = 0.6 + 0.4 * Math.sin(time * 1.4 - l.i * 0.7);
      l.mesh.material.color.setHSL(((l.i / 8 + time * 0.03) % 1), 0.85, 0.55).multiplyScalar(1.4 + k * 1.2);
    }
    if (this.jets) {
      for (const j of this.jets) {
        const s = 0.75 + 0.35 * Math.abs(Math.sin(time * 2.2 + j.phase));
        j.mesh.scale.set(1, s, 1);
        j.mesh.position.y = 0.6 + 1.2 * s;
      }
    }
  }
}
