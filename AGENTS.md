# Notes for coding agents (Claude Code, Codex etc.)

- Three.js + cannon-es + Vite browser game. Dev server: `npm run dev` (http://127.0.0.1:5173), build: `npm run build`.
- **Deploy is automatic**: every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes
  https://yuehkongmen.github.io/game1/ (takes about a minute). Don't commit `dist/`.
- **This repository is public.** Never add photos of real people, design sheets, or anything derived from them
  other than the runtime assets already here. No tokens, keys or personal paths in commits.
- **Privacy: do NOT open, read, upload or describe these image files of real people**: `public/assets/boss_avatar.png`,
  `boss_cutout.png`, `boss_face_hd.png`, `boss_head_wrap.png`, `captain_avatar.png`. Work from code only.
- Meshes in `public/assets/*.bin` (boss body/head/hair/hand, hero, 台積電隊長 captain) are baked offline on the owner's PC
  (Hunyuan3D pipeline, not in this repo). Treat them as generated data: never edit by hand; new bakes are copied in.
  Format (read by `loadSculptGeometry` in `src/animeShader.js`): u32 magic 0x4d455348, nVerts, nIdx, then per vertex
  f32 pos×3, normal×3, uv×2, zone colour×4 (linear), then u32 indices.
- Code map: `src/main.js` (game loop, title/end screens, hero unlock), `src/boss.js` (boss AI; `nightmare` difficulty adds
  concurrent eye lasers + yarn-bomb volleys), `src/player.js` (movement, grapples, hold-C front camera),
  `src/weapons.js` (weapons; captain loadout = wafer shield `type: 'shield'`), `src/captain.js` (captain mesh + shield),
  `src/world.js` (town), `src/animeShader.js` (toon shading, mesh loader).
- Later additions: `src/magic.js` (spells 5-9, charge casting), `src/spellbook.js` (Tab book), `src/meadow.js` (GPU grass /
  flowers / pollen, camera-following dense patch + mask), `src/daylight.js` (painted day sky/lights; `?sky=dusk` keeps the
  twilight), `src/touch.js` (phone controls), `src/story.js` + `src/storyScript.js` (story mode: cutscenes, chapters,
  battle one-liners, endings; all story text lives in storyScript.js). Story progress: localStorage `titanBoss.storyProgress`.
- `src/taipei.js`: 台北市 stage (`TaipeiWorld extends GameWorld`, overrides `_buildStage`; selected on the title, stored in
  localStorage `titanBoss.map`, `?map=taipei`). Story mode always uses the meadow town. Loose props (`dynamicBodies`) remember
  their start (`home`) for R / `resetDynamics()`. City Mage controls: Shift / air double-Space = blink (`player.blink`),
  F = mana shield (`magic.filterDamage` via `player.damageFilter`), Z / X = spell tiers (`TIERS` in magic.js).
- `src/viewport.js`: phone browser chrome. Blocks Safari pinch / double-tap zoom (a zoomed page pushed the thumb buttons
  off-screen), shows a pinch-back note if it zooms anyway. iPhone (no full-screen API, not home-screen): `html.swipe-fs`
  makes the page scroll a little (game layers are `position: fixed`) and `ensureRoom()` asks for one swipe up before
  start / resume so Safari folds its toolbar. `?bars=1` forces the prompt for testing.
- Picture quality (title chips 流暢 / 標準 / 極致, localStorage `titanBoss.quality`, `?quality=low|high|ultra`): `quality` in
  main.js sets pixel-ratio limits, MSAA, shadow map size, grass density and governor thresholds. 極致 adds `src/ultra.js`
  (scene drawn into its own MSAA target with a depth texture, half-res GTAO with normals rebuilt from depth, sun shafts on
  sunny maps). Headless swiftshader renders MSAA targets badly: test with `?msaa=0`.
- Title cover (`src/coverBg.js`): own WebGL canvas `#cover-bg` behind the title card. Three FBM layers with two domain-warping
  stages under 12 fluted-glass strips (per-strip sideways sampling offset), ~30 fps, still frame under reduced motion, solid
  colour without WebGL. Palette follows the stage chip (`COVER_PALETTES`). While it shows, the 3D town is built but not drawn
  (`animate()` returns early). `?cover=0` brings back the orbiting 3D backdrop.
- 星見魔導士 (`src/mage.js`, hero value `mage`): an original mage, NOT modelled on any existing character (the owner asked
  for a known anime character; keep her original in look, palette and names). Exactly three skills: 魔法彈 (`bolt`, slot 1,
  hold to auto-fire), 星隕光束 (`beam`, slot 2 / right click / Q / E / phone 光束 button: 0.8 s channel, pierces every boss
  part on the line, 10 s recharge via the ammo system) and flight (`player._mageMove`: Space rises, move follows the camera,
  Shift boosts, drains the gas bar shown as 飛行魔力). No wires, blink, spells 5-9, shield, tiers or spellbook for her
  (`isMage()` guards in main.js, `body.hero-mage` CSS). Story mode switches her to the corps hero.
- 台積電隊長 is a hidden hero: unlocked by beating the boss on 魔王降臨 (nightmare), stored in localStorage
  `titanBoss.captainUnlocked`. While locked the title screen must not show his name or portrait.
- Keep changes small and focused; another agent may be editing the repo.
