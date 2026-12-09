import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './style.css';
import { sound } from './audio.js';
import { GameWorld } from './world.js';
import { TitanBoss } from './boss.js';
import { Player } from './player.js';
import { VFXSystem, WeaponSystem, WEAPONS, LOADOUTS } from './weapons.js';
import { loadSculptGeometry } from './animeShader.js';
import { SpellSystem, SPELLS } from './magic.js';
import { Meadow } from './meadow.js';
import { TouchControls, detectTouchMode, enterFullscreen, toggleFullscreen, isStandalone } from './touch.js';
import { Spellbook } from './spellbook.js';
import { DAYLIGHT, SUN_DIR, SUN_COLOR } from './daylight.js';
import { StoryDirector, getStoryProgress } from './story.js';
import { TaipeiWorld } from './taipei.js';
import { TIERS } from './magic.js';
import { setupViewport, ensureRoom } from './viewport.js';
import { addUltraPasses } from './ultra.js';
import { CoverBackground, COVER_PALETTES } from './coverBg.js';

// Stage: 草原小鎮 (meadow) or 台北市 (taipei); remembered, ?map=taipei forces it. Story mode always uses the meadow.
const MAP_KEY = 'titanBoss.map';
let selectedMap = (() => {
  const q = new URLSearchParams(location.search).get('map');
  let saved = null;
  try {
    saved = localStorage.getItem(MAP_KEY);
  } catch {
    /* private mode */
  }
  return (q || saved) === 'taipei' ? 'taipei' : 'meadow';
})();
let currentMap = 'meadow';
let touchShieldHeld = false;
let mouseAttackHeld = false; // left button held: auto weapons (魔法彈) keep firing

// Phones / tablets get on-screen controls, a lighter renderer and grapple aim assist (?touch=1 / ?touch=0 forces it)
const touchMode = detectTouchMode();
// Picture quality, chosen on the title (stored) or forced with ?quality=low|high|ultra
//  low   流暢: lighter grass field, no MSAA, 1x resolution (slow laptops / old phones)
//  high  標準: the default
//  ultra 極致: ambient occlusion, sun shafts, 8x MSAA, 4K shadows, denser grass, sharper resolution (strong GPUs)
const QUALITY_KEY = 'titanBoss.quality';
const QUALITIES = ['low', 'high', 'ultra'];
let quality = (() => {
  const q = new URLSearchParams(location.search).get('quality');
  if (QUALITIES.includes(q)) return q;
  try {
    const saved = localStorage.getItem(QUALITY_KEY);
    if (QUALITIES.includes(saved)) return saved;
  } catch {
    /* private mode */
  }
  return 'high';
})();
let lowQuality = quality === 'low';
// ?msaa=0 turns multisampling off (software-GL test runs render MSAA targets black)
const noMSAA = new URLSearchParams(location.search).get('msaa') === '0';
// phones get the lighter world and grass unless 極致 is picked
const liteScene = () => lowQuality || (touchMode && quality !== 'ultra');
if (touchMode) document.body.classList.add('touch');
if (isStandalone()) document.body.classList.add('standalone');
// no page zoom on phones; iPhone Safari: a swipe folds the toolbar away before battle
setupViewport({ touch: touchMode });

// DOM References
const canvas = document.getElementById('game-canvas');
const hudEl = document.getElementById('hud');
const startScreen = document.getElementById('start-screen');
const pauseScreen = document.getElementById('pause-screen');
const endScreen = document.getElementById('end-screen');
const worldOverlay = document.getElementById('world-overlay');
const napeIndicator = document.getElementById('nape-indicator');
const speedLines = document.getElementById('speed-lines');
const damageVignette = document.getElementById('damage-vignette');

const bossHpFill = document.getElementById('boss-hp-fill');
const bossHpText = document.getElementById('boss-hp-text');
const bossStaggerFill = document.getElementById('boss-stagger-fill');
const bossPhaseBadge = document.getElementById('boss-phase-badge');
const bossAvatarWrap = document.getElementById('boss-avatar-wrap');
const bossAlert = document.getElementById('boss-alert');

const crosshair = document.getElementById('crosshair');
const chLabel = document.getElementById('ch-label');
const speedValEl = document.getElementById('speed-val');
const speedMultEl = document.getElementById('speed-mult');
const playerHpFill = document.getElementById('player-hp-fill');
const playerHpText = document.getElementById('player-hp-text');
const playerGasFill = document.getElementById('player-gas-fill');
const playerGasText = document.getElementById('player-gas-text');
const playerManaFill = document.getElementById('player-mana-fill');
const playerManaText = document.getElementById('player-mana-text');
const manaTrack = document.getElementById('mana-track');
const weaponBarEl = document.getElementById('weapon-bar');
const tierBadge = document.createElement('div');
tierBadge.id = 'tier-badge';
tierBadge.textContent = '階 Ⅰ';
weaponBarEl.parentElement.appendChild(tierBadge);
const toastArea = document.getElementById('toast-area');

// Renderer & Camera
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
// Resolution: start sharp (up to 2x on any screen) and let the frame-rate governor below step it down if needed
let MAX_PR = 1;
let MIN_PR = 1;
let currentPR = 1;
function setPixelLimits() {
  const dpr = window.devicePixelRatio || 1;
  if (quality === 'low') {
    MAX_PR = 1;
  } else if (quality === 'ultra') {
    // 極致 also supersamples plain 1x desktop screens
    MAX_PR = Math.min(Math.max(dpr, touchMode ? 1 : 1.5), 2);
  } else {
    MAX_PR = Math.min(dpr, 2);
  }
  MIN_PR = Math.min(MAX_PR, touchMode && quality !== 'ultra' ? 0.85 : 1);
  if (!touchMode) currentPR = MAX_PR;
  else currentPR = Math.min(MAX_PR, quality === 'ultra' ? 1.75 : 1.25);
}
setPixelLimits();
renderer.setPixelRatio(currentPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = DAYLIGHT ? 1.0 : 1.08;

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.2, 480);

// Environment reflection map (PMREM) for crisp metallic glasses, blades & glossy boots
const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);

// Game State
let scene, physWorld, gameWorld, vfx, boss, player, weapons, magic, meadow, composer, animeFilmPass;
let ultraFx = null; // 極致 passes (ambient occlusion, sun shafts)
let gameState = 'title'; // title | playing | paused | book | victory | defeat
let activeSlot = 0; // hotbar: weapon slots first (1-4), then spells (5-9)
let touchAttackHeld = false;
let touch = null; // TouchControls (phones only)
// A quick tap can start and end between two frames on a slow phone, so the game would never see the button down:
// such releases wait until one game update has run with the button held.
let frameNo = 0;
const pendingReleases = [];
function releaseAfterUpdate(downFrame, fn) {
  if (frameNo - downFrame < 2) pendingReleases.push({ at: downFrame + 2, fn });
  else fn();
}
const touchDownFrame = {};
let currentDifficulty = 'normal';

// 台積電隊長 is an unlockable hero: beat the boss on 魔王降臨 (nightmare) once, remembered in localStorage
const CAPTAIN_UNLOCK_KEY = 'titanBoss.captainUnlocked';
function isCaptainUnlocked() {
  try { return localStorage.getItem(CAPTAIN_UNLOCK_KEY) === '1'; } catch { return false; }
}
function setCaptainUnlocked(v) {
  try {
    if (v) localStorage.setItem(CAPTAIN_UNLOCK_KEY, '1');
    else localStorage.removeItem(CAPTAIN_UNLOCK_KEY);
  } catch { /* storage blocked: unlock lasts for this page only */ }
  refreshHeroLock(v);
}
const CAPTAIN_INFO = { name: '台積電隊長', desc: '丟出晶圓盾牌・彈射回旋', avatar: './assets/captain_avatar.png' };
function refreshHeroLock(unlocked = isCaptainUnlocked()) {
  const opt = document.getElementById('hero-opt-captain');
  if (!opt) return;
  const input = opt.querySelector('input');
  opt.classList.toggle('locked', !unlocked);
  input.disabled = !unlocked;
  opt.title = unlocked ? '' : '擊敗「魔王降臨」難度的大魔王即可解鎖';
  // keep the hero secret until unlocked: no name, no portrait request
  const icon = opt.querySelector('.hero-icon, img');
  if (unlocked && icon.tagName !== 'IMG') {
    const img = document.createElement('img');
    img.src = CAPTAIN_INFO.avatar;
    img.alt = CAPTAIN_INFO.name;
    icon.replaceWith(img);
  } else if (!unlocked && icon.tagName === 'IMG') {
    const q = document.createElement('span');
    q.className = 'hero-icon hero-mystery';
    q.textContent = '？';
    icon.replaceWith(q);
  }
  opt.querySelector('.hero-name').textContent = unlocked ? CAPTAIN_INFO.name : '？？？';
  opt.querySelector('.hero-desc').textContent = unlocked ? CAPTAIN_INFO.desc : '';
  if (!unlocked && input.checked) document.querySelector('input[name="hero"][value="scout"]').checked = true;
}
refreshHeroLock();
// Dev-only inspection hook (stripped from production builds)
if (import.meta.env.DEV) {
  window.__game = {
    get quality() { return quality; },
    get cover() { return cover; },
    get ultraFx() { return ultraFx; },
    get pixelRatio() { return currentPR; },
    get boss() { return boss; },
    get composer() { return composer; },
    get player() { return player; },
    get weapons() { return weapons; },
    get magic() { return magic; },
    get meadow() { return meadow; },
    get activeSlot() { return activeSlot; },
    selectSlot(i) { selectSlot(i); },
    get vfx() { return vfx; },
    get world() { return gameWorld; },
    get gameWorld() { return gameWorld; },
    get story() { return story; },
    get state() { return gameState; },
    camera,
    setState(s) { gameState = s; },
    unlockCaptain() { setCaptainUnlocked(true); },
    lockCaptain() { setCaptainUnlocked(false); },
    finish(v) { finishGame(v); },
  };
}
let clock = new THREE.Clock();
let elapsedPlayTime = 0;
let totalHits = 0;
let maxSingleHit = 0;
let cameraShake = 0;
let hitStopTimer = 0;
let impactFlash = 0;
let lastPlayerHp = 100;
let lastBossPhase = 1;
let lastBossStaggered = false;
let endDelayTimer = 0;

// Custom Anime Film Color-Grading + Vignette + Sakuga Chromatic Impact Shader
const AnimeFilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uImpact: { value: 0.0 },
    uDay: { value: 0.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uImpact;
    uniform float uDay;
    varying vec2 vUv;

    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir);

      // Subtle radial chromatic aberration that spikes dramatically on CRIT / Explosion impacts!
      float ca = 0.0012 + uImpact * 0.014;
      vec2 off = dir * ca;
      float r = texture2D(tDiffuse, vUv + off).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - off).b;
      vec3 col = clamp(vec3(r, g, b), vec3(0.0), vec3(12.0));

      // Anime Blu-ray warm golden-hour vibrancy & crisp contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = max(mix(vec3(luma), col, mix(1.16, 1.08, uDay)), vec3(0.0));
      col *= mix(vec3(1.03, 1.005, 0.98), vec3(1.02, 1.01, 0.985), uDay);
      // daylight: safe filmic roll-off so HDR attack flashes never invert or go negative
      col = mix(smoothstep(vec3(-0.02), vec3(1.02), col), col / (1.0 + 0.06 * col) + 0.012, uDay);

      // Brief high-contrast sakuga impact luminance flash on CRIT!
      col += vec3(0.26, 0.22, 0.14) * uImpact * uImpact;

      // Soft cinematic anime film edge vignette
      float vig = smoothstep(0.95, 0.38, dist);
      col *= mix(mix(0.76, 0.88, uDay), 1.0, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

// Hotbar: the hero's 4 weapons (keys 1-4) followed by the 5 spells (keys 5-9)
const WEAPON_ICONS = { blades: '⚔️', spear: '🔱', cannon: '💥', cryo: '❄️', shield: '🛡️', bolt: '🍰', beam: '⚡' };
function hotbarSlots() {
  const wl = weapons ? weapons.list : WEAPONS;
  const out = wl.map((w, i) => ({
    slot: i,
    kind: 'weapon',
    key: String(i + 1),
    icon: WEAPON_ICONS[w.type] || '⚔️',
    name: w.name,
    color: w.color,
    desc: w.desc,
  }));
  (isMage() ? [] : SPELLS).forEach((s, j) => out.push({
    slot: wl.length + j,
    kind: 'spell',
    key: String(wl.length + j + 1),
    icon: s.icon,
    name: s.name,
    color: s.color,
    cost: s.cost,
    tap: s.tap,
    charge: s.charge,
  }));
  return out;
}

const weaponSlotEls = [];
function buildWeaponBar() {
  weaponBarEl.innerHTML = '';
  weaponSlotEls.length = 0;
  for (const s of hotbarSlots()) {
    const slot = document.createElement('div');
    slot.className = `weapon-slot ${s.kind === 'spell' ? 'spell-slot' : ''}`;
    slot.style.setProperty('--w-color', s.color);
    slot.title = s.name;
    slot.innerHTML = `
      <div class="w-top">
        <span class="w-key">${s.key}</span>
        <span class="w-ammo">${s.kind === 'spell' ? `MP ${s.cost}` : '∞'}</span>
      </div>
      <div class="w-name"><span class="w-icon">${s.icon}</span><span class="w-label">${s.name}</span></div>
      <div class="w-reload-track"><div class="w-reload-fill"></div></div>
    `;
    // tap / click a slot to equip it (phones have no number keys)
    slot.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (gameState === 'playing') selectSlot(s.slot);
    });
    weaponBarEl.appendChild(slot);
    weaponSlotEls.push({
      el: slot,
      ammoEl: slot.querySelector('.w-ammo'),
      reloadEl: slot.querySelector('.w-reload-fill'),
    });
  }
}
buildWeaponBar();

function isSpellSlot() {
  return !!weapons && activeSlot >= weapons.list.length;
}

// 發福莉蓮 has only her three skills: no spells, wires, shield or tiers
function isMage() {
  return !!player && player.heroType === 'mage';
}

function selectSlot(i) {
  if (!weapons || !magic) return;
  const n = weapons.list.length + (isMage() ? 0 : SPELLS.length);
  i = ((i % n) + n) % n;
  activeSlot = i;
  const wn = weapons.list.length;
  if (i < wn) {
    magic.setActive(false);
    weapons.selectWeapon(i);
  } else {
    magic.select(i - wn);
    magic.setActive(true);
    player.setEquippedWeapon(-1); // hands free for the spell orb
  }
  if (touch) {
    const s = hotbarSlots()[i];
    touch.setAttackLabel(s.icon, s.kind === 'spell' ? '施法' : '攻擊', s.color);
  }
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastArea.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function addCameraShake(amt) {
  cameraShake = Math.min(1.6, Math.max(cameraShake, amt));
}

function spawnDamagePopup(worldPos, dmg, isCrit, label) {
  story.onDamage(dmg, isCrit, label);
  if (dmg <= 0) return;
  totalHits++;
  if (dmg > maxSingleHit) maxSingleHit = dmg;

  const proj = worldPos.clone().project(camera);
  if (proj.z > 1) return;
  const x = (proj.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-proj.y * 0.5 + 0.5) * window.innerHeight;

  const el = document.createElement('div');
  el.className = `dmg-popup ${isCrit ? 'crit' : 'normal'}`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `${isCrit ? '💥 ' : ''}${dmg}${label ? `<span class="dmg-sub">${label}</span>` : ''}`;
  worldOverlay.appendChild(el);
  setTimeout(() => el.remove(), 960);
}

let bossSculptGeo = null;
let heroSculptGeo = null;
let captainSculptGeo = null; // 台積電隊長 (optional asset: falls back to the scout hero if missing)

function initBattle(difficulty = 'normal', heroType = 'scout', map = selectedMap) {
  currentMap = map;
  const night = map === 'taipei' || !DAYLIGHT;
  renderer.toneMappingExposure = night ? 1.08 : 1.0;
  scene = new THREE.Scene();
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.45;

  physWorld = new CANNON.World({
    gravity: new CANNON.Vec3(0, -24, 0),
  });
  physWorld.broadphase = new CANNON.SAPBroadphase(physWorld);
  physWorld.allowSleep = true;

  vfx = new VFXSystem(scene);
  gameWorld = map === 'taipei'
    ? new TaipeiWorld(scene, physWorld, { mobile: liteScene() })
    : new GameWorld(scene, physWorld);
  boss = new TitanBoss(scene, physWorld, gameWorld, vfx, bossSculptGeo, difficulty);

  player = new Player(scene, physWorld, gameWorld, boss, vfx, heroSculptGeo, () => {
    weapons.refillAllAmmo();
    magic.refill();
    showToast('⚡ 補給完成！瓦斯・彈藥・魔力全滿 +30 HP');
    story.onSupply();
  }, heroType, captainSculptGeo);
  player.aimAssist = touchMode;
  player.damageFilter = (amount, knock) => (magic ? magic.filterDamage(amount, knock) : { amount, knock, blocked: false });

  weapons = new WeaponSystem(
    scene,
    physWorld,
    gameWorld,
    boss,
    vfx,
    spawnDamagePopup,
    addCameraShake,
    (idx) => player.setEquippedWeapon(idx),
    (strength) => {
      impactFlash = Math.min(1.0, Math.max(impactFlash, strength));
      if (strength >= 0.85) hitStopTimer = 0.048; // 48ms sakuga CRIT hit-stop!
    },
    LOADOUTS[player.heroType]
  );

  magic = new SpellSystem({
    scene,
    gameWorld,
    boss,
    vfx,
    player,
    onDamagePopup: spawnDamagePopup,
    onCameraShake: addCameraShake,
    onImpact: (strength) => {
      impactFlash = Math.min(1.0, Math.max(impactFlash, strength));
      if (strength >= 0.85) hitStopTimer = 0.048;
    },
  });

  magic.onCast = (id, level) => story.onCast(id, level);
  magic.onSpellImpact = (kind, point, obj) => story.onSpellImpact(kind, point, obj);
  magic.extraTargets = story.extraTargets;

  // "Waking the meadow": grass, flowers and fireflies grow in around the town
  meadow = map === 'taipei'
    ? new Meadow(scene, gameWorld, { mobile: liteScene(), maskFn: (x, z) => gameWorld.grassMask(x, z), turf: false, night: true })
    : new Meadow(scene, gameWorld, { mobile: liteScene(), dense: quality === 'ultra' && !touchMode ? 1.5 : 1 });
  meadow.setPixelRatio(renderer.getPixelRatio());
  meadow.wake();

  // shadow map: phones half size, 極致 4K (2K on phones)
  const shadowSize = quality === 'ultra' ? (touchMode ? 2048 : 4096) : touchMode ? 1024 : 0;
  if (shadowSize) {
    scene.traverse((o) => {
      if (o.isDirectionalLight && o.castShadow) o.shadow.mapSize.set(shadowSize, shadowSize);
    });
  }

  // hero-dependent HUD: the mage's bar is flight mana, she has no spells / wires / shield / tiers
  const mageHero = player.heroType === 'mage';
  document.body.classList.toggle('hero-mage', mageHero);
  const gasLabel = document.getElementById('gas-label');
  if (gasLabel) gasLabel.textContent = mageHero ? '飛行魔力' : '立體機動瓦斯';
  if (touch) touch.setMageMode(mageHero);

  // Rebuild weapon labels if updated
  buildWeaponBar();
  selectSlot(0);

  // Cinematic Anime Post-Processing Pipeline: Bloom + Anime Color Grade / Chromatic Impact + ACES Output
  if (composer) composer.dispose();
  if (ultraFx) ultraFx.dispose();
  ultraFx = null;
  const ultra = quality === 'ultra';
  // 4x MSAA on the scene buffer: smooth edges on grass blades, rooftops and wires (post passes skip the canvas AA)
  // (極致 draws the scene into its own 8x MSAA target with depth instead)
  const sceneRT = new THREE.WebGLRenderTarget(
    Math.floor(window.innerWidth * currentPR),
    Math.floor(window.innerHeight * currentPR),
    { type: THREE.HalfFloatType, samples: ultra || lowQuality || touchMode || noMSAA ? 0 : 4 }
  );
  composer = new EffectComposer(renderer, sceneRT);
  if (ultra) {
    ultraFx = addUltraPasses(composer, {
      scene,
      camera,
      renderer,
      touch: touchMode,
      msaa: !noMSAA,
      sunDir: night ? null : SUN_DIR,
      sunColor: SUN_COLOR,
    });
  } else {
    composer.addPass(new RenderPass(scene, camera));
  }
  const bloomPass = !night
    ? new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.32, 0.6, 1.25)
    : new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.42, 0.55, 1.12);
  composer.addPass(bloomPass);
  animeFilmPass = new ShaderPass(AnimeFilmShader);
  animeFilmPass.uniforms.uDay.value = night ? 0 : 1;
  composer.addPass(animeFilmPass);
  composer.addPass(new OutputPass());
  // Pre-compile scene & pooled VFX shaders once so the first attack has zero stutter
  renderer.compile(scene, camera);

  elapsedPlayTime = 0;
  totalHits = 0;
  maxSingleHit = 0;
  cameraShake = 0;
  hitStopTimer = 0;
  impactFlash = 0;
  lastPlayerHp = player.hp;
  lastBossPhase = 1;
  lastBossStaggered = false;
  endDelayTimer = 0;
}

// Start stays disabled until the meshes are in (avoids a dead click on slow connections)
const btnStart = document.getElementById('btn-start');
const btnStory = document.getElementById('btn-story');
const chaptersEl = document.getElementById('story-chapters');
btnStory.textContent = '喚醒草原・載入巨人中…';

// story mode entry: the button continues from the first chapter not yet cleared, the chips pick one
const CHAPTER_NAMES = ['草原甦醒', '小小魔法', '針織大魔王'];
function refreshStoryUI() {
  const done = getStoryProgress();
  const next = done >= 3 ? 1 : done + 1;
  if (!btnStory.disabled) {
    btnStory.textContent = done === 0 ? '📖 故事模式' : done >= 3 ? '📖 故事模式（已完結 ✓）' : `📖 繼續故事：第${next}章`;
  }
  btnStory.dataset.chapter = String(next);
  chaptersEl.innerHTML = CHAPTER_NAMES.map((name, i) => {
    const n = i + 1;
    const open = n <= done + 1;
    const cleared = n <= done;
    return `<button class="chapter-chip${cleared ? ' cleared' : ''}" data-ch="${n}" ${open ? '' : 'disabled'}>
      <small>第${n}章</small>${open ? name : '🔒 ？？？'}${cleared ? ' ✓' : ''}</button>`;
  }).join('');
}
// stage picker: rebuilds the title backdrop so the choice is visible straight away
const mapRow = document.getElementById('map-row');
function refreshMapUI() {
  for (const b of mapRow.querySelectorAll('.map-chip')) b.classList.toggle('active', b.dataset.map === selectedMap);
}
mapRow.addEventListener('click', (e) => {
  const chip = e.target.closest('.map-chip');
  if (!chip || chip.dataset.map === selectedMap) return;
  selectedMap = chip.dataset.map;
  try {
    localStorage.setItem(MAP_KEY, selectedMap);
  } catch {
    /* private mode */
  }
  refreshMapUI();
  if (cover) cover.setPalette(COVER_PALETTES[selectedMap] || COVER_PALETTES.meadow);
  if (bossSculptGeo && gameState === 'title') initBattle('normal', 'scout', selectedMap);
});
refreshMapUI();

// Title cover: a slow fluid gradient behind fluted glass, tinted per stage (?cover=0 keeps the 3D town behind the title)
const cover =
  new URLSearchParams(location.search).get('cover') !== '0'
    ? new CoverBackground({ palette: COVER_PALETTES[selectedMap] || COVER_PALETTES.meadow })
    : null;
if (cover) {
  cover.mount(document.body, startScreen);
  if (gameState === 'title') cover.start();
}

// Picture quality chips: the title backdrop is rebuilt at once so the difference shows straight away
const qualityRow = document.getElementById('quality-row');
const qualityNote = document.getElementById('quality-note');
const QUALITY_NOTES = {
  low: '較省電，適合較舊的手機或筆電',
  high: '預設畫質',
  ultra: touchMode
    ? '環境光遮蔽・陽光光束・更細的陰影與更密的草；手機會較耗電、發熱'
    : '環境光遮蔽・陽光光束・8× 抗鋸齒・4K 陰影・1.5 倍草地；需要較好的顯示卡',
};
function refreshQualityUI() {
  for (const b of qualityRow.querySelectorAll('.map-chip')) b.classList.toggle('active', b.dataset.q === quality);
  qualityNote.textContent = QUALITY_NOTES[quality];
}
qualityRow.addEventListener('click', (e) => {
  const chip = e.target.closest('.map-chip');
  if (!chip || chip.dataset.q === quality) return;
  quality = chip.dataset.q;
  lowQuality = quality === 'low';
  try {
    localStorage.setItem(QUALITY_KEY, quality);
  } catch {
    /* private mode */
  }
  refreshQualityUI();
  setPixelLimits();
  setRenderScale(currentPR);
  perf.cooldown = 2;
  if (bossSculptGeo && gameState === 'title') initBattle('normal', 'scout', selectedMap);
});
refreshQualityUI();

chaptersEl.addEventListener('click', (e) => {
  const chip = e.target.closest('.chapter-chip');
  if (chip && !chip.disabled && !btnStory.disabled) startGame({ mode: 'story', chapter: Number(chip.dataset.ch) });
});
refreshStoryUI();

// Preload high-poly seamless SDF-sculpted Boss & Hero meshes, then initialize live 3D Title backdrop!
Promise.all([
  loadSculptGeometry('./assets/boss_sculpt.bin'),
  loadSculptGeometry('./assets/hero_sculpt.bin'),
  loadSculptGeometry('./assets/boss_head.bin'),
  loadSculptGeometry('./assets/boss_hair.bin'),
  loadSculptGeometry('./assets/boss_hand.bin'),
  loadSculptGeometry('./assets/captain.bin').catch(() => null),
]).then(([bGeo, hGeo, headGeo, hairGeo, handGeo, capGeo]) => {
  bossSculptGeo = { body: bGeo, head: headGeo, hair: hairGeo, hand: handGeo };
  heroSculptGeo = hGeo;
  captainSculptGeo = capGeo;
  initBattle('normal', 'scout', selectedMap);
  animate();
  btnStart.disabled = false;
  btnStory.disabled = false;
  refreshStoryUI();
}).catch((err) => {
  console.error(err);
  btnStory.textContent = '模型載入失敗，請重新整理頁面';
});

function requestLock() {
  if (touchMode || !canvas.requestPointerLock) return;
  try {
    const res = canvas.requestPointerLock();
    if (res && typeof res.catch === 'function') {
      res.catch(() => {});
    }
  } catch {
    // Pointer lock may be unavailable in embedded/sandboxed contexts; fallback controls stay active
  }
}

let lastStart = { mode: 'quick', chapter: 3 };
function startGame(opts) {
  if (!bossSculptGeo) return;
  sound.init(); // inside the tap, before any swipe prompt (iOS only unlocks audio on a tap)
  ensureRoom(() => launchGame(opts));
}

function launchGame(opts) {
  const run = opts && opts.mode ? opts : lastStart;
  lastStart = run;
  sound.init();
  const diffInput = document.querySelector('input[name="difficulty"]:checked');
  const difficulty = diffInput ? diffInput.value : 'normal';
  const heroInput = document.querySelector('input[name="hero"]:checked');
  let heroType = heroInput ? heroInput.value : 'scout';
  if (heroType === 'captain' && !isCaptainUnlocked()) heroType = 'scout';
  if (heroType === 'mage' && run.mode === 'story') {
    heroType = 'scout'; // the story's lessons use wires and spells
    showToast('📖 故事模式使用調查兵團精銳；發福莉蓮請用「直接討伐」');
  }
  currentDifficulty = difficulty;
  initBattle(difficulty, heroType, run.mode === 'story' ? 'meadow' : selectedMap);

  startScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  spellbook.close();
  hudEl.classList.remove('hidden');
  document.body.classList.add('in-game');
  setGameState('playing');
  clock.getDelta();
  if (touchMode) {
    touch.reset();
    // full screen + landscape where the browser allows it (Android Chrome, iPad); iPhone needs the home-screen icon
    if (!isStandalone()) enterFullscreen();
  }
  if (run.mode === 'story') {
    story.startStory(run.chapter || 1);
  } else {
    story.startQuick();
    if (touchMode) {
      showToast('🌱 草原甦醒了！準心對準高塔或巨人，按「左鉤／右鉤」飛躍！');
    } else {
      requestLock();
      showToast('🌱 草原甦醒了！鎖定高塔或巨人按「右鍵」飛躍，5–9 施放魔法！');
    }
  }
}

function backToTitle() {
  story.mode = 'off';
  story.hideAll();
  story.dialogue.finish();
  if (document.pointerLockElement) document.exitPointerLock();
  pauseScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  spellbook.close();
  hudEl.classList.add('hidden');
  document.body.classList.remove('in-game', 'cutscene');
  sound.setGasJet(false);
  initBattle('normal', 'scout', selectedMap);
  gameState = 'title';
  refreshStoryUI();
  startScreen.classList.remove('hidden');
}

function setGameState(s) {
  gameState = s;
  document.body.classList.toggle('cutscene', s === 'cutscene');
}

// Story: cutscenes, chapter objectives, battle one-liners, endings
const story = new StoryDirector(
  {
    get scene() { return scene; },
    get camera() { return camera; },
    get boss() { return boss; },
    get player() { return player; },
    get magic() { return magic; },
    get gameWorld() { return gameWorld; },
    get vfx() { return vfx; },
    isTouch: touchMode,
    setState: (s) => setGameState(s),
    getState: () => gameState,
    lockPointer: () => {
      clock.getDelta();
      requestLock();
    },
    unlockPointer: () => {
      if (document.pointerLockElement) document.exitPointerLock();
    },
    clearInput: () => clearPlayerInput(),
    resetStats: () => {
      elapsedPlayTime = 0;
      totalHits = 0;
      maxSingleHit = 0;
    },
    refillPlayer: () => {
      if (!player) return;
      player.hp = player.maxHp;
      player.gas = player.maxGas;
      if (magic) magic.refill();
    },
  },
  hudEl
);

function pauseGame() {
  if (gameState !== 'playing') return;
  gameState = 'paused';
  sound.setGasJet(false);
  clearPlayerInput();
  pauseScreen.classList.remove('hidden');
  if (document.pointerLockElement) document.exitPointerLock();
}

function resumeGame() {
  if (gameState !== 'paused') return;
  ensureRoom(() => {
    if (gameState === 'paused') unpause();
  });
}

function unpause() {
  pauseScreen.classList.add('hidden');
  gameState = 'playing';
  clock.getDelta();
  requestLock();
}

// Tab / 📖 book of spells: the game is frozen while it is open
const spellbook = new Spellbook({
  onPick: (slot) => closeBook(slot),
  onClose: () => closeBook(),
  onTier: (i) => magic && magic.setTier(i),
});

function changeTier(d) {
  if (!magic || isMage()) return;
  const t = magic.setTier(magic.tier + d);
  showToast(`🔮 法術階級 ${t.name}（${t.label}）：威力 ×${t.power}・魔力 ×${t.cost}`);
}

function openBook() {
  if (gameState !== 'playing') return;
  if (isMage()) {
    showToast('🍰 發福莉蓮只用三個技能：發福魔彈・飛行・佐爾特拉胖');
    return;
  }
  gameState = 'book';
  sound.setGasJet(false);
  clearPlayerInput();
  if (document.pointerLockElement) document.exitPointerLock();
  spellbook.open(hotbarSlots(), activeSlot, magic.mana, {
    title: currentMap === 'taipei' ? '都市魔導書' : '法術書',
    tiers: TIERS,
    tier: magic.tier,
  });
}

function closeBook(slot) {
  if (gameState !== 'book') return;
  if (slot !== undefined) selectSlot(slot);
  spellbook.close();
  gameState = 'playing';
  clock.getDelta();
  requestLock();
}

function finishGame(isVictory) {
  gameState = isVictory ? 'victory' : 'defeat';
  if (document.pointerLockElement) document.exitPointerLock();
  sound.setGasJet(false);
  clearPlayerInput();
  document.body.classList.remove('in-game');

  const badge = document.getElementById('end-badge');
  const title = document.getElementById('end-title');
  const desc = document.getElementById('end-desc');
  const statsEl = document.getElementById('end-stats');

  const unlockEl = document.getElementById('end-unlock');
  unlockEl.classList.add('hidden');

  const storyRun = story.mode === 'story';
  if (isVictory) {
    badge.textContent = 'VICTORY';
    badge.className = 'end-badge';
    title.textContent = storyRun ? '故事完結！草原恢復了夏天' : '大魔王討伐成功！';
    desc.textContent = storyRun
      ? '針織大魔王縮水成了一件 S 號毛衣，現在是苔蘚爺爺的棉被。'
      : '後頸已被精準貫穿，32 公尺針織大魔王化作蒸氣倒下！人類獲得了勝利！';
    if (currentDifficulty === 'nightmare' && !isCaptainUnlocked()) {
      setCaptainUnlocked(true);
      document.querySelector('input[name="hero"][value="captain"]').checked = true;
      unlockEl.innerHTML = `
        <img src="${CAPTAIN_INFO.avatar}" alt="${CAPTAIN_INFO.name}" />
        <div><b>新角色解鎖：${CAPTAIN_INFO.name}！</b><small>已自動選用，按「再戰一場」就能丟出晶圓盾牌</small></div>`;
      unlockEl.classList.remove('hidden');
      title.textContent = '魔王降臨・討伐成功！';
    }
  } else {
    badge.textContent = 'DEFEAT';
    badge.className = 'end-badge defeat';
    title.textContent = storyRun ? '你被織成了毛衣...' : '討伐失敗...';
    desc.textContent = storyRun
      ? '先砍腳踝讓他跪下，再打後頸的洗標。記得用 🌸 花之癒和綠色補給站。'
      : '大魔王的壓倒性力量將你擊飛！利用綠色補給箱與冰爆彈再試一次！';
  }

  const mins = Math.floor(elapsedPlayTime / 60);
  const secs = Math.floor(elapsedPlayTime % 60).toString().padStart(2, '0');
  statsEl.innerHTML = `
    <div class="stat-box"><div class="sv">${mins}:${secs}</div><div class="sl">戰鬥時間</div></div>
    <div class="stat-box"><div class="sv">${maxSingleHit}</div><div class="sl">最高單擊傷害</div></div>
    <div class="stat-box"><div class="sv">${totalHits}</div><div class="sl">總命中次數</div></div>
  `;
  story.hideAll();
  if (story.mode === 'story') hudEl.classList.add('hidden'); // the ending dialogue gets the screen to itself
  story.playEnding(isVictory, currentDifficulty, () => endScreen.classList.remove('hidden'));
}

// Button Bindings
document.getElementById('btn-start').addEventListener('click', () => startGame({ mode: 'quick', chapter: 3 }));
btnStory.addEventListener('click', () => startGame({ mode: 'story', chapter: Number(btnStory.dataset.chapter) || 1 }));
document.getElementById('btn-restart').addEventListener('click', () => startGame());
document.getElementById('btn-restart-pause').addEventListener('click', () => startGame());
document.getElementById('btn-title').addEventListener('click', backToTitle);
document.getElementById('btn-title-pause').addEventListener('click', backToTitle);
document.getElementById('btn-resume').addEventListener('click', resumeGame);

// Forget held keys/buttons. Their keyup/mouseup can be missed (pause, alt-tab), and the wires are held only while
// their key/button is down: drop them too, or the player hangs on a wire that no release can let go of.
function clearPlayerInput() {
  touchAttackHeld = false;
  mouseAttackHeld = false;
  touchShieldHeld = false;
  if (magic) magic.shieldHeld = false;
  pendingReleases.length = 0;
  if (touch) touch.reset();
  if (magic) magic.cancel();
  if (!player) return;
  player.keys = {};
  player.mouseRight = false;
  player.touchMove.x = 0;
  player.touchMove.y = 0;
  player.releaseHook(0);
  player.releaseHook(1);
}

// Pointer Lock handling
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement !== canvas && gameState === 'playing') pauseGame();
});
// phone locked / app switched / tab hidden
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseGame();
});

// On-screen controls (phones / tablets)
if (touchMode) {
  touch = new TouchControls(hudEl, {
    move: (x, y) => {
      if (!player) return;
      player.touchMove.x = gameState === 'playing' ? x : 0;
      player.touchMove.y = gameState === 'playing' ? y : 0;
    },
    look: (dx, dy) => {
      if (gameState !== 'playing' || !player) return;
      player.yaw -= dx;
      player.pitch = THREE.MathUtils.clamp(player.pitch - dy, -1.15, 1.25);
    },
    attack: (down) => {
      if (gameState !== 'playing' || !player) {
        touchAttackHeld = false;
        return;
      }
      touchAttackHeld = down;
      if (down) {
        if (isSpellSlot()) magic.press();
        else weapons.fire(player, camera);
      } else if (magic.charging) {
        magic.release(camera);
      }
    },
    jump: (down) => {
      if (!player) return;
      if (down && gameState === 'playing') {
        player.keys.Space = true;
        touchDownFrame.jump = frameNo;
      } else {
        releaseAfterUpdate(touchDownFrame.jump ?? -9, () => { if (player) player.keys.Space = false; });
      }
    },
    hook: (slot, down) => {
      if (!player) return;
      if (isMage()) {
        if (down && gameState === 'playing') weapons.fireWeapon(1, player, camera); // 佐爾特拉胖
        return;
      }
      if (down && gameState === 'playing') {
        if (!player.shootHook(slot, camera)) sound.playBeep(300);
      } else {
        player.releaseHook(slot);
      }
    },
    shift: (down) => {
      if (!player) return;
      if (down && gameState === 'playing') {
        player.keys.ShiftLeft = true;
        touchDownFrame.shift = frameNo;
      } else {
        releaseAfterUpdate(touchDownFrame.shift ?? -9, () => { if (player) player.keys.ShiftLeft = false; });
      }
    },
    pause: () => pauseGame(),
    book: () => openBook(),
    view: () => {
      if (gameState === 'playing') showToast(`🎥 ${player.cycleView()}`);
    },
    fullscreen: () => toggleFullscreen(),
    shield: (down) => {
      touchShieldHeld = down && gameState === 'playing';
    },
    tier: () => {
      if (gameState === 'playing') changeTier(magic.tier >= TIERS.length - 1 ? -(TIERS.length - 1) : 1);
    },
  });
}
// Window lost focus (also without pointer lock, e.g. the drag-to-look fallback): no keyup will arrive
window.addEventListener('blur', () => {
  isFallbackDragging = false;
  clearPlayerInput();
  sound.setGasJet(false);
});

// Input Events
let isFallbackDragging = false;
let lastPointerX = 0;
let lastPointerY = 0;

window.addEventListener('keydown', (e) => {
  if (story.dialogue.isOpen) {
    if (['Space', 'Enter', 'NumpadEnter', 'KeyZ', 'KeyE', 'KeyF'].includes(e.code)) {
      e.preventDefault();
      if (!e.repeat) story.dialogue.advance();
    } else if (e.code === 'Escape') {
      story.dialogue.finish();
    } else if (e.code === 'Tab') {
      e.preventDefault();
    }
    return;
  }
  if (e.code === 'Tab') {
    e.preventDefault();
    if (e.repeat) return;
    if (gameState === 'playing') openBook();
    else if (gameState === 'book') closeBook();
    return;
  }
  if (gameState === 'book') {
    if (e.code === 'Escape' || e.code === 'KeyP') closeBook();
    const n = /^Digit([1-9])$/.exec(e.code);
    if (n) closeBook(Number(n[1]) - 1);
    return;
  }
  if (e.code === 'KeyP' || (e.code === 'Escape' && document.pointerLockElement !== canvas)) {
    if (gameState === 'playing') {
      pauseGame();
      return;
    } else if (gameState === 'paused') {
      resumeGame();
      return;
    }
  }

  if (gameState !== 'playing') return;
  player.keys[e.code] = true;

  const digit = /^Digit([1-9])$/.exec(e.code);
  if (digit && Number(digit[1]) <= hotbarSlots().length) selectSlot(Number(digit[1]) - 1);

  if (e.code === 'KeyV' && !e.repeat) showToast(`🎥 ${player.cycleView()}`);
  if (e.code === 'KeyZ' && !e.repeat) changeTier(-1);
  if (e.code === 'KeyX' && !e.repeat) changeTier(1);
  if (e.code === 'KeyR' && !e.repeat) {
    gameWorld.resetDynamics(vfx);
    showToast(currentMap === 'taipei' ? '🏙️ 城市已重置：機車和計程車回到原位' : '🏡 小鎮已重置');
  }
  if (e.code === 'KeyH' && !e.repeat) {
    hudEl.classList.toggle('help-hidden');
    showToast(hudEl.classList.contains('help-hidden') ? '說明已隱藏（H 再次顯示）' : '說明已顯示');
  }

  // Dual ODM Wires: Q (left wire) and E (right wire)
  if ((e.code === 'KeyQ' || e.code === 'KeyE') && !e.repeat && isMage()) {
    weapons.fireWeapon(1, player, camera); // 佐爾特拉胖
  } else {
    if (e.code === 'KeyQ' && !e.repeat) player.shootHook(0, camera);
    if (e.code === 'KeyE' && !e.repeat) player.shootHook(1, camera);
  }
  if (e.code === 'KeyM') {
    sound.muted = !sound.muted;
    showToast(sound.muted ? '🔇 音效已靜音' : '🔊 音效已開啟');
  }
});

window.addEventListener('keyup', (e) => {
  if (!player) return;
  player.keys[e.code] = false;
  if (e.code === 'KeyQ') player.releaseHook(0);
  if (e.code === 'KeyE') player.releaseHook(1);
});

window.addEventListener('mousemove', (e) => {
  if (gameState !== 'playing') return;
  const sens = 0.0022;
  if (document.pointerLockElement === canvas) {
    player.yaw -= e.movementX * sens;
    player.pitch = THREE.MathUtils.clamp(player.pitch - e.movementY * sens, -1.15, 1.25);
  } else if (isFallbackDragging) {
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    player.yaw -= dx * 0.0045;
    player.pitch = THREE.MathUtils.clamp(player.pitch - dy * 0.0045, -1.15, 1.25);
  }
});

window.addEventListener('mousedown', (e) => {
  if (gameState !== 'playing') return;
  if (e.target !== canvas) return;

  if (document.pointerLockElement !== canvas) {
    requestLock();
  }

  if (e.button === 0) {
    if (isSpellSlot()) magic.press(); // charge while held, cast on release
    else weapons.fire(player, camera);
    mouseAttackHeld = true;
    isFallbackDragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  } else if (e.button === 2) {
    if (isMage()) {
      weapons.fireWeapon(1, player, camera); // 佐爾特拉胖
      return;
    }
    player.mouseRight = true;
    player.shootHook(1, camera);
  }
});

window.addEventListener('mouseup', (e) => {
  isFallbackDragging = false;
  if (e.button === 0) mouseAttackHeld = false;
  if (!player) return;
  if (e.button === 0 && magic && magic.charging) {
    if (gameState === 'playing') magic.release(camera);
    else magic.cancel();
  }
  if (e.button === 2) {
    player.mouseRight = false;
    player.releaseHook(1);
  }
});

window.addEventListener('wheel', (e) => {
  if (gameState !== 'playing') return;
  const dir = Math.sign(e.deltaY);
  if (dir) selectSlot(activeSlot + dir);
});

window.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) composer.setSize(window.innerWidth, window.innerHeight);
});

// HUD Update
function updateHUD(dt) {
  // Boss bars
  const hpPct = (boss.hp / boss.maxHp) * 100;
  bossHpFill.style.width = `${hpPct}%`;
  bossHpText.textContent = `${Math.ceil(boss.hp)} / ${boss.maxHp}`;
  bossStaggerFill.style.width = `${(boss.stagger / boss.maxStagger) * 100}%`;

  if (boss.phase === 2 && lastBossPhase === 1) {
    lastBossPhase = 2;
    bossPhaseBadge.textContent = 'PHASE 2 眼鏡覺醒!';
    bossPhaseBadge.classList.add('phase2');
    bossAvatarWrap.classList.add('rage');
    showToast('🔥 大魔王進入第二階段！小心紅色眼鏡雷射！');
  }

  if (boss.state === 'stagger' && !lastBossStaggered) {
    lastBossStaggered = true;
    showToast('💥 大魔王失衡單膝跪地！快用鉤索飛去砍後頸！');
  } else if (boss.state !== 'stagger') {
    lastBossStaggered = false;
  }

  // Boss Action Alerts
  if (boss.state === 'stagger') {
    bossAlert.classList.remove('hidden');
    bossAlert.textContent = `⭐ 大魔王跪地硬直中！剩餘 ${boss.stateTimer.toFixed(1)}s — 直攻發光後頸！`;
  } else if (boss.state === 'telegraph') {
    bossAlert.classList.remove('hidden');
    const names = {
      stomp: '⚠️ 大魔王抬腳震地重踏！快往空中飛躍閃避！',
      sweep: '⚠️ 巨掌橫掃來襲！拉高高度或向後拉線！',
      slam: '⚠️ 雙掌重擊鎖定地面！遠離紅色警戒圈！',
      laser: '🔴 眼鏡充能中！準備橫向高速擺盪閃避死光！',
    };
    bossAlert.textContent = names[boss.attackType] || '⚠️ 大魔王即將攻擊！';
  } else if (boss.slowTimer > 0) {
    bossAlert.classList.remove('hidden');
    bossAlert.textContent = `❄️ 冰爆凍結緩速中 (${boss.slowTimer.toFixed(1)}s)`;
  } else {
    bossAlert.classList.add('hidden');
  }

  // Crosshair aim state
  const aim = player.checkAimTarget(camera);
  crosshair.classList.remove('grapple-ready', 'boss-target', 'nape-lock');
  if (aim.inRange) {
    if (aim.bossPart === 'nape') {
      crosshair.classList.add('nape-lock');
      chLabel.textContent = `後頸弱點 ${Math.round(aim.distance)}m ${isMage() ? '[佐爾特拉胖！]' : '[右鍵抓取]'}`;
    } else if (aim.isBoss) {
      crosshair.classList.add('boss-target');
      const partLabels = { head: '眼鏡頭部', leg: '腳踝(易倒地)', torso: '巨人軀幹', arm: '手臂', hand: '巨掌' };
      chLabel.textContent = `${partLabels[aim.bossPart] || '巨人'} ${Math.round(aim.distance)}m`;
    } else if (isMage()) {
      chLabel.textContent = ''; // no wires: walls and roofs are not targets
    } else {
      crosshair.classList.add('grapple-ready');
      chLabel.textContent = `鉤索錨點 ${Math.round(aim.distance)}m`;
    }
  } else {
    chLabel.textContent = '';
  }

  // 3D-to-2D Nape Weakspot Marker (only appears when flanking behind or above the Boss so front view of face stays clean!)
  if (!boss.isDead) {
    const napePos = boss.getNapeWorldPos();
    const bossFwd = new THREE.Vector3(Math.sin(boss.yaw), 0, Math.cos(boss.yaw));
    const toCam = new THREE.Vector3().subVectors(camera.position, boss.root.position).normalize();
    const isBehindOrHigh = bossFwd.dot(toCam) < 0.25 || camera.position.y > 22 || boss.state === 'stagger';
    const proj = napePos.clone().project(camera);
    if (isBehindOrHigh && proj.z < 1 && proj.x > -1 && proj.x < 1 && proj.y > -1 && proj.y < 1) {
      napeIndicator.classList.remove('hidden');
      napeIndicator.style.left = `${(proj.x * 0.5 + 0.5) * window.innerWidth}px`;
      napeIndicator.style.top = `${(-proj.y * 0.5 + 0.5) * window.innerHeight}px`;
    } else {
      napeIndicator.classList.add('hidden');
    }
  } else {
    napeIndicator.classList.add('hidden');
  }

  // Player Vitals & Speedometer
  const spd = player.getSpeed();
  const kmh = Math.round(spd * 3.6);
  const mult = (1 + (spd * 11.5) / 135).toFixed(1);
  speedValEl.textContent = kmh;
  speedMultEl.textContent = isMage() ? (player.flying ? '飛行中' : '步行') : `雙刃 x${mult}`;
  speedLines.style.opacity = Math.max(0, Math.min(0.85, (kmh - 62) / 65));

  playerHpFill.style.width = `${(player.hp / player.maxHp) * 100}%`;
  playerHpText.textContent = Math.ceil(player.hp);
  playerGasFill.style.width = `${(player.gas / player.maxGas) * 100}%`;
  playerGasText.textContent = `${Math.round(player.gas)}%`;
  playerManaFill.style.width = `${(magic.mana / magic.maxMana) * 100}%`;
  playerManaText.textContent = Math.floor(magic.mana);
  manaTrack.classList.toggle('fizzle', magic.fizzleTimer > 0);
  manaTrack.classList.toggle('shielding', magic.shieldOn);
  tierBadge.textContent = `階 ${magic.tierInfo.name}`;
  tierBadge.dataset.tier = String(magic.tier);

  // spell charge ring around the crosshair (and on the phone attack button)
  const charge = magic.charging ? Math.max(0.04, magic.chargeLevel) : 0;
  crosshair.style.setProperty('--charge', `${Math.round(charge * 360)}deg`);
  crosshair.style.setProperty('--charge-color', magic.spell.color);
  crosshair.classList.toggle('charging', magic.charging);
  crosshair.classList.toggle('charged', magic.charging && magic.chargeLevel >= 1);
  if (touch) {
    touch.setCharge(charge);
    if (!isMage()) touch.setShiftLabel(player.hasActiveHook());
    touch.setTier(magic.tierInfo.name);
  }

  if (player.hp < lastPlayerHp) {
    damageVignette.style.opacity = '1';
    setTimeout(() => { damageVignette.style.opacity = '0'; }, 260);
  }
  lastPlayerHp = player.hp;

  // Spell slots: mana cost, cooldown sweep, dimmed when the mana isn't there
  const wn = weapons.list.length;
  for (let j = 0; j < SPELLS.length; j++) {
    const sp = SPELLS[j];
    const slot = weaponSlotEls[wn + j];
    if (!slot) continue;
    slot.el.classList.toggle('active', activeSlot === wn + j);
    slot.el.classList.toggle('no-mana', magic.mana < sp.cost);
    const cd = magic.cooldowns[j];
    slot.reloadEl.style.width = cd > 0 ? `${(1 - cd / sp.cooldown) * 100}%` : '100%';
  }

  // Weapon slots
  for (let i = 0; i < weapons.list.length; i++) {
    const w = weapons.list[i];
    const slot = weaponSlotEls[i];
    slot.el.classList.toggle('active', activeSlot === i);
    if (w.type === 'shield') slot.ammoEl.textContent = player.shieldInHand ? '∞' : '↺';
    else slot.ammoEl.textContent = w.maxAmmo === Infinity ? '∞' : `${weapons.ammo[i]}/${w.maxAmmo}`;
    if (w.maxAmmo !== Infinity && weapons.ammo[i] < w.maxAmmo) {
      slot.reloadEl.style.width = `${(weapons.reloadTimers[i] / w.reloadTime) * 100}%`;
    } else {
      slot.reloadEl.style.width = '100%';
    }
  }
}

// Frame-rate governor: drop the render resolution in 0.15 steps when a battle runs below ~45 fps, raise it again
// when there is headroom (never above 2x or the screen's own density)
const perf = { frames: 0, t0: performance.now(), cooldown: 0 };
function setRenderScale(pr) {
  currentPR = pr;
  renderer.setPixelRatio(pr);
  if (composer) composer.setPixelRatio(pr);
  if (meadow) meadow.setPixelRatio(pr);
}
function governResolution() {
  perf.frames++;
  const now = performance.now();
  const span = now - perf.t0;
  if (span < 1500) return;
  const fps = (perf.frames * 1000) / span;
  perf.frames = 0;
  perf.t0 = now;
  if (gameState !== 'playing' || document.hidden) return;
  if (perf.cooldown > 0) {
    perf.cooldown--;
    return;
  }
  const density = meadow ? meadow.density ?? 1 : 1;
  // 極致 accepts a lower frame rate before it gives up sharpness
  const slow = quality === 'ultra' ? 32 : 45;
  const thin = quality === 'ultra' ? 28 : 40;
  const fast = quality === 'ultra' ? 50 : 58;
  if (fps < slow && currentPR > MIN_PR + 0.01) {
    setRenderScale(Math.max(MIN_PR, +(currentPR - 0.15).toFixed(2)));
    perf.cooldown = 1;
  } else if (fps < thin && meadow && density > 0.31) {
    // resolution is already at its floor: thin the grass instead
    meadow.setDensity(Math.max(0.3, density * 0.7));
    perf.cooldown = 1;
  } else if (fps > fast && meadow && density < 0.99) {
    meadow.setDensity(Math.min(1, density / 0.7));
    perf.cooldown = 3;
  } else if (fps > fast && currentPR < MAX_PR - 0.01) {
    setRenderScale(Math.min(MAX_PR, +(currentPR + 0.15).toFixed(2)));
    perf.cooldown = 3;
  }
}

// Main Animation Loop
let totalTime = 0;
function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, clock.getDelta());
  totalTime += rawDt;
  frameNo++;
  for (let i = pendingReleases.length - 1; i >= 0; i--) {
    if (pendingReleases[i].at <= frameNo) {
      pendingReleases[i].fn();
      pendingReleases.splice(i, 1);
    }
  }
  governResolution();

  // the title cover replaces the 3D backdrop while the title shows (the town stays built for a quick start)
  if (cover) {
    if (gameState === 'title') cover.start();
    else cover.stop();
    if (cover.running) return;
  }

  if (gameState === 'title') {
    // Dramatic orbital hero camera looking up at the 32m Giant Boss!
    const angle = totalTime * 0.22;
    const rad = 34;
    camera.position.set(
      boss.root.position.x + Math.sin(angle) * rad,
      15 + Math.sin(totalTime * 0.5) * 3,
      boss.root.position.z + Math.cos(angle) * rad
    );
    camera.lookAt(boss.root.position.x, 18, boss.root.position.z);
    boss.update(rawDt, totalTime, null, null);
    gameWorld.update(rawDt, totalTime, null);
    meadow.update(rawDt, totalTime, null, camera);
    composer.render();
    return;
  }

  if (gameState === 'playing') {
    // Decay sakuga chromatic impact flash
    impactFlash = Math.max(0, impactFlash - rawDt * 4.5);
    if (animeFilmPass) animeFilmPass.uniforms.uImpact.value = impactFlash;

    // 48ms anime CRIT hit-stop freeze frame!
    if (hitStopTimer > 0) {
      hitStopTimer -= rawDt;
      composer.render();
      return;
    }

    // Keyboard camera turn fallback (Arrow keys)
    const keyTurn = 2.1 * rawDt;
    if (player.keys['ArrowLeft']) player.yaw += keyTurn;
    if (player.keys['ArrowRight']) player.yaw -= keyTurn;
    if (player.keys['ArrowUp']) player.pitch = THREE.MathUtils.clamp(player.pitch + keyTurn * 0.7, -1.15, 1.25);
    if (player.keys['ArrowDown']) player.pitch = THREE.MathUtils.clamp(player.pitch - keyTurn * 0.7, -1.15, 1.25);

    // Slow motion dramatic finish when Boss is dying!
    const timeScale = boss.isDead ? 0.42 : 1.0;
    const dt = rawDt * timeScale;
    elapsedPlayTime += rawDt;

    physWorld.step(1 / 60, dt, 3);
    gameWorld.update(dt, totalTime, player);
    // tutorial chapters: the boss naps (no target, no attacks)
    if (story.bossAsleep) boss.update(dt, totalTime, null, null);
    else boss.update(dt, totalTime, player, addCameraShake);
    story.update(dt);
    magic.shieldHeld = !isMage() && (!!player.keys.KeyF || touchShieldHeld);
    player.update(dt, totalTime, camera, cameraShake);
    // phones: holding the attack button keeps swinging / firing (the weapon cooldown sets the pace)
    if (touchAttackHeld && !isSpellSlot()) weapons.fire(player, camera);
    else if (mouseAttackHeld && !isSpellSlot() && weapons.list[weapons.currentWeapon].auto) weapons.fire(player, camera);
    weapons.update(dt);
    magic.update(dt, camera);
    meadow.update(dt, totalTime, player.getPosition(), camera);
    vfx.update(dt);

    cameraShake = Math.max(0, cameraShake - rawDt * 2.4);
    updateHUD(rawDt);

    if (boss.isDead) {
      endDelayTimer += rawDt;
      if (endDelayTimer > 3.2) {
        finishGame(true);
      }
    } else if (player.isDead) {
      endDelayTimer += rawDt;
      if (endDelayTimer > 1.4) {
        finishGame(false);
      }
    }
  } else if (gameState === 'cutscene') {
    story.updateCutscene(rawDt);
    gameWorld.update(rawDt, totalTime, null);
    boss.update(rawDt, totalTime, null, null);
    meadow.update(rawDt, totalTime, player.getPosition(), camera);
    vfx.update(rawDt);
  } else if (gameState === 'victory' || gameState === 'defeat') {
    story.dialogue.update(rawDt);
    const dt = rawDt * 0.5;
    vfx.update(dt);
    boss.update(dt, totalTime, player, () => {});
    meadow.update(dt, totalTime, player.getPosition(), camera);
  }

  composer.render();
}
