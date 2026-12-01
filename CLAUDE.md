# Dice Tray — working agreements

Dice Tray is a free browser dice roller for tabletop RPG players: pick dice, add a modifier, roll normal/advantage/disadvantage, and watch matter-js physics tumble the results. It is a static Create React App site served on GitHub Pages at dice-tray.com. See [README.md](README.md).

## Commands

- `npm start` — dev server on port 3000
- `npm run check` — lint, format, duplication, tests. Runs before every commit.
- `npm run build` — production build into `build/`
- `npm run test:e2e` — Playwright smoke tests (own dev server on port 4317)
- `npm run deploy` — build and publish to GitHub Pages

## Working agreements

- `npm run check` passes before every commit; the commit hook enforces it.
- Formatting is Prettier's job and style is ESLint's job; fix what they report.
- Logic ships with a colocated `*.test.js`; presentation code does not need one.
- Architectural choices get a short entry in `docs/DECISIONS.md` (context, decision, consequences).
- Configs are `.mjs` (`eslint.config.mjs`, `vitest.config.mjs`, `playwright.config.mjs`): adding `"type": "module"` to package.json would make CRA's webpack require file extensions on every import.

## Invariants
