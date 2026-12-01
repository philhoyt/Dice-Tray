import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// CRA keeps JSX in .js files; tell the transformer to parse them as JSX.
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ })],
  oxc: { include: /src\/.*\.jsx?$/, exclude: [], lang: 'jsx' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
    exclude: ['e2e/**', 'node_modules/**', 'dist/**', 'build/**', '.claude/**'],
  },
});
