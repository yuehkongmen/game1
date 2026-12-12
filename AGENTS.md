# Notes for coding agents

- Static web build of **進擊吧！討伐針織大魔王 ｜ 巨人覺醒＋** (Three.js + cannon-es).
- **Deploy is automatic**: every push to `main` runs `.github/workflows/deploy.yml`, which publishes https://yuehkongmen.github.io/game1/ (takes about a minute). Don't commit `dist/`.
- Entry point: `index.html` -> loads `game/interface.js`, fetches 3D binary meshes (`assets/boss_sculpt.bin`, `assets/boss_head.bin`, `assets/boss_hand.bin`) into `window.titanData` alongside `game/reference.jpg`, then runs `game/main.js`.
- Local dev server: `npm run dev` (http://127.0.0.1:5173), static build: `npm run build` (`dist/`), preview: `npm run preview` (http://127.0.0.1:4173).
- **Privacy**: Do NOT open, read, upload or describe image files of real people (`game/reference.jpg`, `game/boss-preview.jpg`). Work from code only.
