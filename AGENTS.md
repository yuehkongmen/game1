# Notes for coding agents

- Static web build of **進擊吧！討伐針織大魔王 ｜ 巨人覺醒＋** (Three.js + cannon-es).
- **Deploy is automatic**: every push to `main` runs `.github/workflows/deploy.yml`, which publishes https://yuehkongmen.github.io/game1/ (takes about a minute). Don't commit `dist/`.
- Entry point: `index.html` -> loads `game/interface.js`, fetches 3D binary meshes (`assets/boss_sculpt.bin`, `assets/boss_head.bin`, `assets/boss_hand.bin`) into `window.titanData` alongside `game/reference.jpg`, then runs `game/main.js`.
- Local dev server: `npm run dev` (http://127.0.0.1:5173), static build: `npm run build` (`dist/`), preview: `npm run preview` (http://127.0.0.1:4173).
- **Privacy**: Do NOT open, read, upload or describe image files of real people (`game/reference.jpg`, `game/boss-preview.jpg`). Work from code only.
- **Stage art switch** (`game/realism.js`, loaded before `game/main.js`): `SceneArt.mount()` is called once in the battle builder and adds a second, physically based set of art beside the original stage. 原版 / 擬真 is stored in localStorage `titanBoss.sceneArt` (`?scene=original|real`), switched from settings, the pause menu or the O key. The original stage code in `main.js` is untouched: the hall switch flips `material.visible` (never `object.visible`, cutscenes own that), and the night-city edits are shader branches on one `uReal` uniform.
  - First stage in 擬真 is **霧杉古殿, an original design**. It reads the original collision boxes, so keep both layouts in step. Keep its look its own; do not restyle it after an existing film, game or anime set.
  - City edits are text replacements on the existing shaders (`CITY_EDITS`, `FLOOR_EDITS`). If you change one of those shader lines, update its anchor too, otherwise the edit is silently skipped.
