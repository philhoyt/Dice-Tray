---
paths:
  - "**/*.{js,jsx,ts,tsx,svelte,vue,css,scss,json}"
  - "package.json"
---
# Project: Dice Tray

- Stack: Vite 8 (`@vitejs/plugin-react`) + React 18, JavaScript (JSX in `.jsx`)
- Package manager: npm
- Backend: none (static site; roll history in localStorage)
- Physics: matter-js (`src/utils/`)
- Dev server: `npm start` on port 3000
- Deploy: GitHub Pages via `npm run deploy` (gh-pages, CNAME dice-tray.com)
- Entry: `index.html` → `src/index.jsx`; static files in `public/`; build output `build/`
