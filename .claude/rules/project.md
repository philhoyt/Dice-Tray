---
paths:
  - "**/*.{js,jsx,ts,tsx,svelte,vue,css,scss,json}"
  - "package.json"
---
# Project: Dice Tray

- Stack: Create React App (react-scripts 5) + React 18, JavaScript
- Package manager: npm (`.npmrc` sets `legacy-peer-deps=true`: CRA pins ESLint 8 as a peer)
- Backend: none (static site; roll history in localStorage)
- Physics: matter-js (`src/utils/`)
- Dev server: `npm start` on port 3000
- Deploy: GitHub Pages via `npm run deploy` (gh-pages, CNAME dice-tray.com)
- Entry: `src/index.js`
