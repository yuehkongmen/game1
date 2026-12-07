import * as THREE from 'three';
import { createAnimeMaterial, addAnimeOutline } from './animeShader.js';

// ---------------------------------------------------------------------------------------------------------------
// 台積電隊長 (TSMC Captain): playable hero model + his throwable silicon-wafer shield
// ---------------------------------------------------------------------------------------------------------------

let waferTex = null;

// Polished 300 mm wafer: iridescent die grid, scribe lines, edge exclusion ring, orientation notch and a chip emblem
function createWaferTexture() {
  if (waferTex) return waferTex;
  const S = 1024, C = S / 2, R = S * 0.49;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');

  // mirror-silver base
  const base = g.createRadialGradient(C * 0.8, C * 0.7, R * 0.05, C, C, R);
  base.addColorStop(0, '#f4f7ff');
  base.addColorStop(0.55, '#b9c3d6');
  base.addColorStop(1, '#7f8aa3');
  g.fillStyle = base;
  g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.fill();

  // die grid with thin-film interference colours (hue drifts across the wafer)
  const N = 22, cell = (R * 2) / N, inner = R * 0.94;
  g.save();
  g.beginPath(); g.arc(C, C, inner, 0, Math.PI * 2); g.clip();
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x0 = C - R + i * cell, y0 = C - R + j * cell;
    const cx = x0 + cell / 2 - C, cy = y0 + cell / 2 - C;
    // whole dies only (partial dies at the rim stay bare silicon)
    const far = Math.max(Math.hypot(x0 - C, y0 - C), Math.hypot(x0 + cell - C, y0 - C),
      Math.hypot(x0 - C, y0 + cell - C), Math.hypot(x0 + cell - C, y0 + cell - C));
    if (far > inner) continue;
    const hue = (205 + 120 * Math.sin(Math.atan2(cy, cx) * 1.5 + Math.hypot(cx, cy) / R * 2.4)) % 360;
    const grd = g.createLinearGradient(x0, y0, x0 + cell, y0 + cell);
    grd.addColorStop(0, `hsl(${hue}, 42%, 78%)`);
    grd.addColorStop(1, `hsl(${(hue + 50) % 360}, 48%, 63%)`);
    g.fillStyle = grd;
    g.fillRect(x0 + 2, y0 + 2, cell - 4, cell - 4);
    // tiny circuit pattern inside each die
    g.strokeStyle = 'rgba(255,255,255,0.4)';
    g.lineWidth = 1;
    g.strokeRect(x0 + cell * 0.25, y0 + cell * 0.25, cell * 0.5, cell * 0.5);
    g.beginPath();
    g.moveTo(x0 + cell * 0.25, y0 + cell * 0.5); g.lineTo(x0 + cell * 0.08, y0 + cell * 0.5);
    g.moveTo(x0 + cell * 0.5, y0 + cell * 0.75); g.lineTo(x0 + cell * 0.5, y0 + cell * 0.92);
    g.stroke();
  }
  g.restore();

  // red accent ring + white emblem disc
  g.lineWidth = S * 0.022;
  g.strokeStyle = '#d7192a';
  g.beginPath(); g.arc(C, C, R * 0.36, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#f6f7fb';
  g.beginPath(); g.arc(C, C, R * 0.33, 0, Math.PI * 2); g.fill();

  // microchip emblem
  const chip = R * 0.34;
  g.fillStyle = '#9aa4b8';
  for (let k = 0; k < 5; k++) {
    const o = -chip / 2 + chip * (0.14 + k * 0.18);
    g.fillRect(C + o, C - chip * 0.78, chip * 0.08, chip * 0.2);
    g.fillRect(C + o, C + chip * 0.58, chip * 0.08, chip * 0.2);
    g.fillRect(C - chip * 0.78, C + o, chip * 0.2, chip * 0.08);
    g.fillRect(C + chip * 0.58, C + o, chip * 0.2, chip * 0.08);
  }
  g.fillStyle = '#1b2442';
  g.fillRect(C - chip * 0.6, C - chip * 0.6, chip * 1.2, chip * 1.2);
  g.strokeStyle = '#d7192a';
  g.lineWidth = S * 0.006;
  g.strokeRect(C - chip * 0.5, C - chip * 0.5, chip, chip);
  g.fillStyle = '#ffffff';
  g.font = `900 ${Math.round(chip * 0.34)}px "Arial Black", Arial, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('TSMC', C, C + chip * 0.02);

  // orientation notch at 6 o'clock
  g.fillStyle = '#3a4152';
  g.beginPath();
  g.moveTo(C - S * 0.018, C + R);
  g.lineTo(C, C + R - S * 0.03);
  g.lineTo(C + S * 0.018, C + R);
  g.closePath(); g.fill();

  waferTex = new THREE.CanvasTexture(cv);
  waferTex.colorSpace = THREE.SRGBColorSpace;
  waferTex.anisotropy = 8;
  return waferTex;
}

// Round shield, front face +z, radius `r`
export function createWaferShield(r = 0.46) {
  const grp = new THREE.Group();
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(r, 64),
    new THREE.MeshStandardMaterial({
      map: createWaferTexture(),
      metalness: 0.75,
      roughness: 0.22,
      emissive: 0x1a1f33,
      emissiveIntensity: 0.25,
    })
  );
  face.position.z = 0.032;
  grp.add(face);

  const metal = new THREE.MeshStandardMaterial({ color: 0xc9d0de, metalness: 0.9, roughness: 0.28 });
  const back = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ color: 0x39404f, metalness: 0.7, roughness: 0.45 }));
  back.rotation.y = Math.PI;
  back.position.z = -0.032;
  grp.add(back);

  const edge = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.064, 64, 1, true), metal);
  edge.rotation.x = Math.PI / 2;
  grp.add(edge);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.026, 8, 64), metal);
  rim.position.z = 0.03;
  grp.add(rim);

  const grip = new THREE.Mesh(new THREE.BoxGeometry(r * 0.9, 0.06, 0.06), new THREE.MeshStandardMaterial({ color: 0x20242e, roughness: 0.7 }));
  grip.position.z = -0.08;
  grp.add(grip);

  grp.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return grp;
}

// Static hero mesh (vertex-coloured, baked by scripts/build_captain.py). Model front faces -z (player forward).
export function createCaptainMesh(geo) {
  const mat = createAnimeMaterial({
    color: 0xffffff,
    // photo-derived colours are already dark (navy suit): a light shadow tint keeps his face readable on the
    // shadow side (front view / facing away from the sun)
    shadowTint: 0xa8a4c4,
    rimColor: 0xffb266,
    coolRimColor: 0x7ac4ff,
    rimStrength: 0.5,
    useZoneColor: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  addAnimeOutline(mesh, 0.012, 0x0c0a14);

  // hand tips = the sideways extremes of the A-pose arms (for the held shield / weapon anchors)
  const p = geo.attributes.position;
  let left = null, right = null;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (!left || x < left.x) left = new THREE.Vector3(x, y, z);
    if (!right || x > right.x) right = new THREE.Vector3(x, y, z);
  }
  geo.computeBoundingBox();
  return { mesh, leftHand: left, rightHand: right, bbox: geo.boundingBox.clone() };
}
